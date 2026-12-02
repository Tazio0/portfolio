/* Small, framework-free version of the Scramble Text treatment for the intro. */
(() => {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  // Build the 4×4 Bayer masks once; each level reveals one more square.
  const masks = Array.from({ length: 17 }, (_, level) => {
    const squares = bayer.map((threshold, index) => {
      if (threshold >= level) return '';
      const x = index % 4;
      const y = Math.floor(index / 4);
      return '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="white"/>';
    }).join('');
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4">' + squares + '</svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  });

  function initialise(element) {
    if (element.dataset.scrambleReady === 'true') return;
    const original = element.textContent || '';
    const characters = Array.from(original);
    const glyphPool = characters.filter(character => !/\s/.test(character));
    if (!original || !glyphPool.length) return;

    const mode = element.dataset.scrambleMode || 'dither';
    const duration = Math.max(120, Number(element.dataset.scrambleDuration) || 520);
    const stagger = Math.max(0, Number(element.dataset.scrambleStagger) || 34);
    const delay = Math.max(0, Number(element.dataset.scrambleDelay) || 0);
    const rate = Math.max(4, Number(element.dataset.scrambleRate) || 20);
    const accent = element.dataset.scrambleColor || 'var(--taupe)';
    element.style.setProperty('--scramble-accent', accent);

    const fragment = document.createDocumentFragment();
    const slots = characters.map((character, index) => {
      const slot = document.createElement('span');
      slot.className = 'scramble-slot';

      const real = document.createElement('span');
      real.className = 'scramble-real';
      real.textContent = character === ' ' ? '\u00a0' : character;

      const effect = document.createElement('span');
      effect.className = 'scramble-effect';
      effect.setAttribute('aria-hidden', 'true');

      const block = document.createElement('span');
      block.className = 'scramble-block';

      const glyph = document.createElement('span');
      glyph.className = 'scramble-glyph';
      glyph.textContent = character === ' ' ? '\u00a0' : character;

      effect.append(block, glyph);
      slot.append(real, effect);
      fragment.append(slot);

      return {
        character, index, real, effect, block, glyph,
        lastGlyphAt: -Infinity,
        maskLevel: -1
      };
    });

    element.replaceChildren(fragment);
    element.dataset.scrambleReady = 'true';
    element.setAttribute('aria-label', original);
    element.classList.add('scramble-text');

    let running = false;
    function play() {
      if (running) return;
      if (reducedMotion) {
        slots.forEach(slot => { slot.real.style.opacity = '1'; slot.effect.hidden = true; });
        return;
      }

      running = true;
      element.classList.add('is-scrambling');
      slots.forEach(slot => {
        const whitespace = /\s/.test(slot.character);
        slot.real.style.opacity = whitespace ? '1' : '0';
        slot.effect.hidden = whitespace;
        slot.block.style.opacity = '0';
        slot.glyph.style.opacity = '0';
        slot.lastGlyphAt = -Infinity;
        slot.maskLevel = -1;
      });

      const startedAt = performance.now() + delay;
      const glyphInterval = 1000 / rate;

      function frame(now) {
        let finished = true;

        slots.forEach(slot => {
          if (/\s/.test(slot.character)) return;
          const localTime = now - startedAt - slot.index * stagger;

          if (localTime < 0) {
            finished = false;
            return;
          }

          if (localTime >= duration) {
            slot.real.style.opacity = '1';
            slot.effect.hidden = true;
            return;
          }

          finished = false;
          slot.effect.hidden = false;
          const progress = Math.max(0, localTime / duration);

          if (mode !== 'glyphs') {
            const level = Math.min(16, Math.round(Math.min(1, progress / 0.46) * 16));
            if (level !== slot.maskLevel) {
              const mask = masks[level];
              slot.block.style.maskImage = mask;
              slot.block.style.webkitMaskImage = mask;
              slot.maskLevel = level;
            }
            slot.block.style.opacity = progress < 0.52
              ? String(1 - Math.max(0, (progress - 0.34) / 0.18))
              : '0';
          }

          if (mode !== 'blocks' && progress >= (mode === 'dither' ? 0.2 : 0)) {
            if (now - slot.lastGlyphAt >= glyphInterval) {
              const next = Math.floor(Math.random() * glyphPool.length);
              slot.glyph.textContent = glyphPool[next];
              slot.lastGlyphAt = now;
            }
            slot.glyph.style.opacity = progress < 0.74
              ? '1'
              : String(Math.max(0, 1 - (progress - 0.74) / 0.26));
          }

          const settle = Math.max(0, (progress - 0.76) / 0.24);
          slot.real.style.opacity = String(settle);
        });

        if (finished) {
          running = false;
          element.classList.remove('is-scrambling');
          element.classList.add('is-scrambled');
          return;
        }
        requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
    }

    const trigger = element.dataset.scrambleTrigger || 'in-view';
    if (trigger === 'mount') {
      play();
    } else if (trigger === 'hover') {
      const target = element.closest('a,button') || element;
      target.addEventListener('pointerenter', play);
      target.addEventListener('focusin', play);
    } else if (trigger === 'in-view' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          play();
        }
      }, { threshold: 0.2 });
      observer.observe(element);
    } else {
      play();
    }
  }

  document.querySelectorAll('[data-scramble-trigger], [data-scramble]').forEach(initialise);
})();
