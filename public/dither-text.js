/* DitherText for the static portfolio, adapted from OpenCore's MIT-licensed dithercn component.
   The heading remains real, selectable HTML text; only its clipped fill is drawn to a tiny canvas. */
(() => {
  const reducedQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const clamp01 = value => Math.min(1, Math.max(0, value));
  const modulo = (value, base) => ((value % base) + base) % base;
  const smooth = value => value * value * (3 - 2 * value);

  // Build the same 4×4 Bayer threshold matrix used by the reference component.
  function bayerRanks(size) {
    const ranks = new Uint8Array(size * size);
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        let rank = 0;
        for (let bit = 1; bit < size; bit *= 2) {
          const xb = Math.floor(x / bit) % 2;
          const yb = Math.floor(y / bit) % 2;
          rank = rank * 4 + 2 * ((xb + yb) % 2) + yb;
        }
        ranks[y * size + x] = rank;
      }
    }
    return ranks;
  }
  const MATRIX_SIZE = 4;
  const ranks = bayerRanks(MATRIX_SIZE);
  const thresholds = Float32Array.from(ranks, rank => (rank + .5) / 16);

  // Smooth value noise and four octaves of it create the drifting noise fill.
  const hash = (x, y) => {
    const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return value - Math.floor(value);
  };
  const valueNoise = (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = smooth(x - ix), fy = smooth(y - iy);
    const a = hash(ix, iy), b = hash(ix + 1, iy);
    const c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
  const fbm = (x, y) =>
    valueNoise(x, y) * .5333 +
    valueNoise(x * 2.03 + 17.1, y * 2.03 + 9.2) * .2667 +
    valueNoise(x * 4.01 + 3.7, y * 4.01 + 31.4) * .1333 +
    valueNoise(x * 8.05 + 41.3, y * 8.05 + 5.9) * .0667;

  function vector(direction) {
    const angles = {down:180, left:270, right:90, up:0};
    const radians = ((typeof direction === "number" ? direction : (angles[direction] ?? 180)) * Math.PI) / 180;
    return {dx:Math.sin(radians), dy:-Math.cos(radians)};
  }

  function resolveColor(color, host) {
    const probe = document.createElement("span");
    probe.style.color = color;
    probe.style.display = "none";
    host.append(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d", {willReadFrequently:true});
    if (!context) return [43/255,39/255,35/255,1];
    context.fillStyle = computed;
    context.fillRect(0,0,1,1);
    const data = context.getImageData(0,0,1,1).data;
    return [data[0]/255,data[1]/255,data[2]/255,data[3]/255];
  }

  function toneAt(fill, dx, dy, scale, from, to, u, v, aspect, time) {
    const px = (u - .5) * aspect;
    const py = v - .5;
    if (fill === "noise") {
      const noise = fbm(px * scale - time * .09 * dx, py * scale - time * .09 * dy);
      return from + (to - from) * clamp01((noise - .22) / .56);
    }
    const extent = Math.abs(dx) * aspect * .5 + Math.abs(dy) * .5;
    const drift = fbm(px * 1.6 + time * .07, py * 1.6 - time * .04) - .5;
    const position = clamp01((px * dx + py * dy) / (2 * extent) + .5 + drift * .28);
    return from + (to - from) * position;
  }

  function makeImageData(context, size, settings, ink, time) {
    const {width,height,bleedX,bleedY,cell,boxCols,boxRows,leadCols,leadRows} = size;
    const cols = leadCols * 2 + Math.ceil(boxCols);
    const rows = leadRows * 2 + Math.ceil(boxRows);
    const image = context.createImageData(cols, rows);
    const data = image.data;
    const gapOpacity = settings.fill === "dotted" || settings.fill === "hatched" ? .2 : 0;
    const gap = [ink[0],ink[1],ink[2],ink[3] * gapOpacity];
    const {dx,dy} = vector(settings.direction);
    const aspect = boxCols / boxRows;
    const ox = Math.round(-dx * time * 2);
    const oy = Math.round(-dy * time * 2);

    for (let y = 0; y < rows; y += 1) {
      const by = y - leadRows;
      const v = (by + .5) / boxRows;
      for (let x = 0; x < cols; x += 1) {
        const bx = x - leadCols;
        let pick = ink;
        if (settings.fill === "dotted" || settings.fill === "hatched") {
          const dot = settings.fill === "dotted"
            ? modulo(by + oy,2) === 0 && modulo(bx + ox + (by + oy) / 2,2) === 0
            : modulo(bx + ox + by + oy,4) === 3;
          pick = dot ? ink : gap;
        } else if (settings.fill !== "solid") {
          const tone = toneAt(settings.fill,dx,dy,settings.scale,settings.from,settings.to,(bx + .5) / boxCols,v,aspect,time);
          const threshold = thresholds[modulo(by,MATRIX_SIZE) * MATRIX_SIZE + modulo(bx,MATRIX_SIZE)] ?? .5;
          pick = tone > threshold ? ink : gap;
        }
        const offset = (y * cols + x) * 4;
        data[offset] = Math.round(pick[0] * 255);
        data[offset + 1] = Math.round(pick[1] * 255);
        data[offset + 2] = Math.round(pick[2] * 255);
        data[offset + 3] = Math.round(pick[3] * 255);
      }
    }
    return {image,cols,rows};
  }

  function mount(root) {
    if (root.dataset.ditherReady === "true") return;
    const text = root.textContent || "";
    if (!text.trim()) return;
    const paint = document.createElement("span");
    paint.className = "dither-text-paint";
    paint.textContent = text;
    root.replaceChildren(paint);
    root.dataset.ditherReady = "true";
    root.dataset.state = "fallback";
    root.style.setProperty("--dither-text-ink",root.dataset.ditherColor || "var(--ink)");
    const settings = {
      fill:root.dataset.ditherFill || "gradient",
      direction:root.dataset.ditherDirection || "down",
      scale:Number(root.dataset.ditherScale) || 2.6,
      from:Number(root.dataset.ditherFrom) || 1,
      to:root.dataset.ditherTo === undefined ? .4 : Number(root.dataset.ditherTo),
      cell:Number(root.dataset.ditherCell) || 3,
      speed:Number(root.dataset.ditherSpeed) || 1,
      bloom:root.dataset.ditherBloom || "off"
    };
    const ink = resolveColor(root.dataset.ditherColor || "var(--ink)",root);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d",{willReadFrequently:true});
    if (!context) return;

    let width = 0, height = 0, bleedX = 0, bleedY = 0, cell = settings.cell;
    let boxCols = 0, boxRows = 0, leadCols = 0, leadRows = 0;
    let time = 0, lastTick = 0, lastDraw = -Infinity, frame = 0;
    let inView = false, visible = document.visibilityState !== "hidden";
    let destroyed = false, busy = false, queued = null, shown = null;

    const bloom = settings.bloom === "high" ? 18 : settings.bloom === "low" ? 10 : 0;
    if (bloom) root.style.filter = `drop-shadow(0 0 ${Math.round(bloom/3)}px color-mix(in oklab, var(--dither-text-ink) 42%, transparent)) drop-shadow(0 0 ${bloom}px color-mix(in oklab, var(--dither-text-ink) 30%, transparent))`;

    function measure() {
      const computed = getComputedStyle(paint);
      const fontSize = Number.parseFloat(computed.fontSize) || 48;
      bleedX = Number.parseFloat(computed.paddingLeft) || fontSize * .3;
      bleedY = Number.parseFloat(computed.paddingTop) || fontSize * .3;
      if (!root.dataset.ditherCell) cell = Math.max(2,Math.round(fontSize/24));
      width = paint.offsetWidth;
      height = paint.offsetHeight;
      boxCols = (width - 2 * bleedX) / cell;
      boxRows = (height - 2 * bleedY) / cell;
      leadCols = Math.ceil(bleedX / cell);
      leadRows = Math.ceil(bleedY / cell);
      if (boxCols > 0 && boxRows > 0) draw(time);
    }

    async function flushFrames() {
      if (busy || destroyed) return;
      busy = true;
      while (queued && !destroyed) {
        const next = queued;
        queued = null;
        const image = new Image();
        image.src = next.url;
        try {
          if (image.decode) await image.decode();
          else await new Promise((resolve,reject) => {image.onload=resolve;image.onerror=reject;});
        } catch {}
        if (destroyed) break;
        shown = image;
        paint.style.backgroundImage = `url("${next.url}")`;
        paint.style.backgroundSize = next.size;
        paint.style.backgroundPosition = next.position;
        root.dataset.state = "ready";
      }
      busy = false;
    }

    function draw(atTime) {
      if (destroyed || boxCols <= 0 || boxRows <= 0) return;
      const {image,cols,rows} = makeImageData(context,{width,height,bleedX,bleedY,cell,boxCols,boxRows,leadCols,leadRows},settings,ink,atTime);
      if (canvas.width !== cols || canvas.height !== rows) {
        canvas.width = cols;
        canvas.height = rows;
      }
      context.putImageData(image,0,0);
      queued = {
        url:canvas.toDataURL("image/png"),
        size:`${cols * cell}px ${rows * cell}px`,
        position:`${bleedX - leadCols * cell}px ${bleedY - leadRows * cell}px`
      };
      flushFrames();
    }

    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTick = 0;
    }
    function tick(now) {
      if (!visible || !inView || document.visibilityState === "hidden" || reducedQuery?.matches || settings.speed === 0) {
        stop();
        return;
      }
      frame = requestAnimationFrame(tick);
      if (lastTick) time += Math.min((now - lastTick) / 1000,.1);
      lastTick = now;
      if (now - lastDraw >= 1000/12 - 2) {
        lastDraw = now;
        draw(time * settings.speed);
      }
    }
    function updateMotion() {
      if (!visible || !inView || reducedQuery?.matches || settings.speed === 0) {
        stop();
        if (reducedQuery?.matches || settings.speed === 0) draw(0);
        return;
      }
      if (!frame) frame = requestAnimationFrame(tick);
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(paint);
    const intersectionObserver = "IntersectionObserver" in window
      ? new IntersectionObserver(entries => {
          inView = Boolean(entries[0]?.isIntersecting);
          updateMotion();
        },{rootMargin:"120px"})
      : null;
    if (intersectionObserver) intersectionObserver.observe(root);
    else inView = true;
    const onVisibility = () => {visible = document.visibilityState !== "hidden";updateMotion();};
    const onReducedMotion = () => updateMotion();
    document.addEventListener("visibilitychange",onVisibility);
    reducedQuery?.addEventListener?.("change",onReducedMotion);

    measure();
    updateMotion();

    // Keep the text and canvas in sync when the heading's font or width changes.
    root._ditherCleanup = () => {
      destroyed = true;
      stop();
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener("visibilitychange",onVisibility);
      reducedQuery?.removeEventListener?.("change",onReducedMotion);
      queued = null;
      shown = null;
    };
  }

  document.querySelectorAll("[data-dither-text]").forEach(mount);
})();
