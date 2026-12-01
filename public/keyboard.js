      const KEYBOARD_ROWS = [
        // Row 0: ESC + F1..F12 + DEL + [Rotary Knob at col 14..16]
        [
          { code: 'Escape', label: 'ESC', w: 1, tone: 'dark' },
          { code: 'F1', label: 'F1', w: 1, tone: 'light' },
          { code: 'F2', label: 'F2', w: 1, tone: 'light' },
          { code: 'F3', label: 'F3', w: 1, tone: 'light' },
          { code: 'F4', label: 'F4', w: 1, tone: 'light' },
          { code: 'F5', label: 'F5', w: 1, tone: 'mid' },
          { code: 'F6', label: 'F6', w: 1, tone: 'mid' },
          { code: 'F7', label: 'F7', w: 1, tone: 'mid' },
          { code: 'F8', label: 'F8', w: 1, tone: 'mid' },
          { code: 'F9', label: 'F9', w: 1, tone: 'light' },
          { code: 'F10', label: 'F10', w: 1, tone: 'light' },
          { code: 'F11', label: 'F11', w: 1, tone: 'light' },
          { code: 'F12', label: 'F12', w: 1, tone: 'light' },
          { code: 'Delete', label: 'DEL', w: 1, tone: 'mid' },
          { code: 'Knob', label: 'KNOB', w: 2, isKnob: true }
        ],
        // Row 1: ~ 1..0 - = BACKSPACE HOME (16u)
        [
          { code: 'Backquote', label: '~', sub: '`', w: 1, tone: 'mid' },
          { code: 'Digit1', label: '1', sub: '!', w: 1, tone: 'light' },
          { code: 'Digit2', label: '2', sub: '@', w: 1, tone: 'light' },
          { code: 'Digit3', label: '3', sub: '#', w: 1, tone: 'light' },
          { code: 'Digit4', label: '4', sub: '$', w: 1, tone: 'light' },
          { code: 'Digit5', label: '5', sub: '%', w: 1, tone: 'light' },
          { code: 'Digit6', label: '6', sub: '^', w: 1, tone: 'light' },
          { code: 'Digit7', label: '7', sub: '&', w: 1, tone: 'light' },
          { code: 'Digit8', label: '8', sub: '*', w: 1, tone: 'light' },
          { code: 'Digit9', label: '9', sub: '(', w: 1, tone: 'light' },
          { code: 'Digit0', label: '0', sub: ')', w: 1, tone: 'light' },
          { code: 'Minus', label: '-', sub: '_', w: 1, tone: 'light' },
          { code: 'Equal', label: '=', sub: '+', w: 1, tone: 'light' },
          { code: 'Backspace', label: 'BACKSPACE', w: 2, tone: 'mid', stab: true },
          { code: 'Home', label: 'HOME', w: 1, tone: 'mid' }
        ],
        // Row 2: TAB Q..P [ ] \ PGUP (16u)
        [
          { code: 'Tab', label: 'TAB', w: 1.5, tone: 'mid' },
          { code: 'KeyQ', label: 'Q', w: 1, tone: 'light' },
          { code: 'KeyW', label: 'W', w: 1, tone: 'light' },
          { code: 'KeyE', label: 'E', w: 1, tone: 'light' },
          { code: 'KeyR', label: 'R', w: 1, tone: 'light' },
          { code: 'KeyT', label: 'T', w: 1, tone: 'light' },
          { code: 'KeyY', label: 'Y', w: 1, tone: 'light' },
          { code: 'KeyU', label: 'U', w: 1, tone: 'light' },
          { code: 'KeyI', label: 'I', w: 1, tone: 'light' },
          { code: 'KeyO', label: 'O', w: 1, tone: 'light' },
          { code: 'KeyP', label: 'P', w: 1, tone: 'light' },
          { code: 'BracketLeft', label: '[', sub: '{', w: 1, tone: 'light' },
          { code: 'BracketRight', label: ']', sub: '}', w: 1, tone: 'light' },
          { code: 'Backslash', label: '\\', sub: '|', w: 1.5, tone: 'light' },
          { code: 'PageUp', label: 'PGUP', w: 1, tone: 'mid' }
        ],
        // Row 3: CAPS A..L ; ' ENTER PGDN (16u)
        [
          { code: 'CapsLock', label: 'CAPS', w: 1.75, tone: 'mid' },
          { code: 'KeyA', label: 'A', w: 1, tone: 'light' },
          { code: 'KeyS', label: 'S', w: 1, tone: 'light' },
          { code: 'KeyD', label: 'D', w: 1, tone: 'light' },
          { code: 'KeyF', label: 'F', w: 1, tone: 'light' },
          { code: 'KeyG', label: 'G', w: 1, tone: 'light' },
          { code: 'KeyH', label: 'H', w: 1, tone: 'light' },
          { code: 'KeyJ', label: 'J', w: 1, tone: 'light' },
          { code: 'KeyK', label: 'K', w: 1, tone: 'light' },
          { code: 'KeyL', label: 'L', w: 1, tone: 'light' },
          { code: 'Semicolon', label: ';', sub: ':', w: 1, tone: 'light' },
          { code: 'Quote', label: "'", sub: '"', w: 1, tone: 'light' },
          { code: 'Enter', label: 'ENTER', w: 2.25, tone: 'dark', stab: true },
          { code: 'PageDown', label: 'PGDN', w: 1, tone: 'mid' }
        ],
        // Row 4: SHIFT Z..M , . / SHIFT UP [Status Matrix] (16u)
        [
          { code: 'ShiftLeft', label: 'SHIFT', w: 2.25, tone: 'mid', stab: true },
          { code: 'KeyZ', label: 'Z', w: 1, tone: 'light' },
          { code: 'KeyX', label: 'X', w: 1, tone: 'light' },
          { code: 'KeyC', label: 'C', w: 1, tone: 'light' },
          { code: 'KeyV', label: 'V', w: 1, tone: 'light' },
          { code: 'KeyB', label: 'B', w: 1, tone: 'light' },
          { code: 'KeyN', label: 'N', w: 1, tone: 'light' },
          { code: 'KeyM', label: 'M', w: 1, tone: 'light' },
          { code: 'Comma', label: ',', sub: '<', w: 1, tone: 'light' },
          { code: 'Period', label: '.', sub: '>', w: 1, tone: 'light' },
          { code: 'Slash', label: '/', sub: '?', w: 1, tone: 'light' },
          { code: 'ShiftRight', label: 'SHIFT', w: 1.75, tone: 'mid' },
          { code: 'ArrowUp', label: '↑', w: 1, tone: 'mid' },
          { code: 'StatusDisplay', label: '', w: 1, isSpacer: true }
        ],
        // Row 5: CTRL OPT CMD SPACE CMD FN LEFT DOWN RIGHT (16u)
        [
          { code: 'ControlLeft', label: 'CTRL', w: 1.25, tone: 'mid' },
          { code: 'AltLeft', label: 'OPT', w: 1.25, tone: 'mid' },
          { code: 'MetaLeft', label: 'CMD', w: 1.25, tone: 'mid' },
          { code: 'Space', label: '', w: 6.25, tone: 'dark', stab: true },
          { code: 'MetaRight', label: 'CMD', w: 1.5, tone: 'mid' },
          { code: 'ContextMenu', label: 'FN', w: 1.5, tone: 'mid' },
          { code: 'ArrowLeft', label: '←', w: 1, tone: 'mid' },
          { code: 'ArrowDown', label: '↓', w: 1, tone: 'mid' },
          { code: 'ArrowRight', label: '→', w: 1, tone: 'mid' }
        ]
      ];

      // Precompute physical coordinates (mm) for all 81 keys + rotary knob
      const PITCH = 19.05;
      const KEY_LAYOUT = [];
      // Visual project-key accents. Extend this set when adding portfolio projects.
      const PROJECT_ACCENT_KEYS = new Set(Object.keys(PROJECTS));
      let knobPosition = { x: 138.0, z: -47.6 };

      KEYBOARD_ROWS.forEach((row, rowIdx) => {
        let cursorU = 0;
        const z = (rowIdx - 2.5) * PITCH;
        row.forEach((item) => {
          const x = (cursorU + item.w * 0.5 - 8.0) * PITCH;
          if (item.isKnob) {
            knobPosition = { x, z };
          } else if (!item.isSpacer) {
            KEY_LAYOUT.push({
              ...item,
              tone: PROJECT_ACCENT_KEYS.has(item.code) ? 'dark' : (item.tone === 'dark' ? 'mid' : item.tone),
              row: rowIdx,
              x,
              z,
              widthMm: item.w * PITCH - 1.2,
              depthMm: PITCH - 1.2
            });
          }
          cursorU += item.w;
        });
      });

      // ------------------------------------------------------------------------
      // 3. WEB AUDIO MECHANICAL SWITCH & ROTARY DETENT SYNTHESIZER
      // ------------------------------------------------------------------------

function start3D(){
      class KeyboardAudio {
        constructor() {
          this.ctx = null;
          this.enabled = true;
        }
        ensureContext() {
          if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
        }
        playKeystroke(isSpacebar = false) {
          if (!this.enabled) return;
          try {
            this.ensureContext();
            if (!this.ctx) return;
            const now = this.ctx.currentTime;

            // Crisp top-out / bottom-out transient noise burst
            const dur = isSpacebar ? 0.026 : 0.018;
            const bufferSize = Math.floor(this.ctx.sampleRate * dur);
            const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
              const env = Math.pow(1 - i / bufferSize, 2.5);
              data[i] = (Math.random() * 2 - 1) * env;
            }

            const noise = this.ctx.createBufferSource();
            noise.buffer = buffer;

            const filter = this.ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(
              (isSpacebar ? 1550 : 2250) + (Math.random() * 240 - 120),
              now
            );
            filter.Q.setValueAtTime(2.8, now);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(isSpacebar ? 0.22 : 0.16, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(this.ctx.destination);
            noise.start(now);

            // Warm Poron-dampened PBT thock resonance
            const osc = this.ctx.createOscillator();
            const oscGain = this.ctx.createGain();
            osc.type = 'triangle';
            const baseFreq = isSpacebar ? 132 : 185 + (Math.random() * 24 - 12);
            osc.frequency.setValueAtTime(baseFreq, now);
            osc.frequency.exponentialRampToValueAtTime(54, now + 0.038);

            oscGain.gain.setValueAtTime(isSpacebar ? 0.2 : 0.14, now);
            oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

            osc.connect(oscGain);
            oscGain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.042);
          } catch (_) {
            // Audio optional
          }
        }
        playDetent() {
          if (!this.enabled) return;
          try {
            this.ensureContext();
            if (!this.ctx) return;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1150, now);
            osc.frequency.exponentialRampToValueAtTime(340, now + 0.015);
            gain.gain.setValueAtTime(0.11, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.016);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.018);
          } catch (_) {
            // Audio optional
          }
        }
      }

      const audio = new KeyboardAudio();

      // ------------------------------------------------------------------------
      // 4. THREE.JS SCENE, CAMERA & CAD RENDERING SETUP
      // ------------------------------------------------------------------------
      const container = $('stage'); const stage=container;
      const scene = new THREE.Scene();

      // Low-FOV Architectural Perspective Camera
      const camera = new THREE.PerspectiveCamera(
        34,
        1,
        1,
        3000
      );

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(1,1,false);
      renderer.outputEncoding = THREE.sRGBEncoding;
      container.prepend(renderer.domElement);const canvas=renderer.domElement;

      // Studio CAD Lighting (clean separation of every bevel, keycap dish & rib)
      const hemiLight = new THREE.HemisphereLight(0xffffff, 0xbba791, 0.74);
      hemiLight.position.set(0, 300, 0);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 0.46);
      keyLight.position.set(-180, 320, 220);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xf4e9db, 0.28);
      fillLight.position.set(240, -180, -200);
      scene.add(fillLight);

      // ------------------------------------------------------------------------
      // 5. CAD MESH & EDGE-LINE FACTORY
      // ------------------------------------------------------------------------
      const hitMeshes = [];
      const keyHitMeshes = [];

      function createPartController(id, assembledY, explodedY, detailScale) {
        const group = new THREE.Group();
        group.userData.partId = id;
        return {
          id,
          group,
          assembledY,
          explodedY,
          detailScale,
          opacity: 1,
          targetOpacity: 1,
          hovered: false,
          meshes: [],
          lines: [],
          addCadMesh(geometry, opts = {}) {
            const baseHex = opts.color !== undefined ? opts.color : 0xd9c9b7;
            const hoverHex = opts.hoverColor !== undefined ? opts.hoverColor : 0xb9a58f;
            const lineHex = opts.lineColor !== undefined ? opts.lineColor : 0x483c32;
            const threshold = opts.edgeThreshold !== undefined ? opts.edgeThreshold : 24;
            const baseOpacity = opts.opacity !== undefined ? opts.opacity : 1;

            const mat = new THREE.MeshStandardMaterial({
              color: baseHex,
              roughness: opts.roughness !== undefined ? opts.roughness : 0.86,
              metalness: opts.metalness !== undefined ? opts.metalness : 0.04,
              map: opts.map || null,
              transparent: true,
              opacity: baseOpacity,
              depthWrite: opts.depthWrite !== undefined ? opts.depthWrite : baseOpacity >= 0.95,
              polygonOffset: true,
              polygonOffsetFactor: 1,
              polygonOffsetUnits: 1
            });

            const mesh = new THREE.Mesh(geometry, mat);
            if (opts.position) mesh.position.set(...opts.position);
            if (opts.rotation) mesh.rotation.set(...opts.rotation);
            mesh.userData.partId = id;
            if (opts.keyData) mesh.userData.keyData = opts.keyData;

            const parentObj = opts.parent || group;
            parentObj.add(mesh);

            if (opts.raycast !== false) {
              hitMeshes.push(mesh);
            }
            if (opts.keyData) {
              keyHitMeshes.push(mesh);
            }

            this.meshes.push({
              mesh,
              mat,
              baseColor: new THREE.Color(baseHex),
              hoverColor: new THREE.Color(hoverHex),
              baseOpacity
            });

            if (opts.edges !== false) {
              const edgesGeo = new THREE.EdgesGeometry(geometry, threshold);
              const lineMat = new THREE.LineBasicMaterial({
                color: lineHex,
                transparent: true,
                opacity: baseOpacity * (opts.lineOpacity !== undefined ? opts.lineOpacity : 1)
              });
              const lineSeg = new THREE.LineSegments(edgesGeo, lineMat);
              if (opts.position) lineSeg.position.set(...opts.position);
              if (opts.rotation) lineSeg.rotation.set(...opts.rotation);
              parentObj.add(lineSeg);
              this.lines.push({
                lineSeg,
                lineMat,
                baseOpacity: baseOpacity * (opts.lineOpacity !== undefined ? opts.lineOpacity : 1)
              });
            }

            return mesh;
          },
          updateVisuals() {
            const vis = this.opacity > 0.015;
            this.group.visible = vis;
            if (!vis) return;
            for (let i = 0; i < this.meshes.length; i++) {
              const item = this.meshes[i];
              item.mat.opacity = this.opacity * item.baseOpacity;
              item.mat.color.lerp(this.hovered ? item.hoverColor : item.baseColor, 0.22);
            }
            for (let i = 0; i < this.lines.length; i++) {
              const item = this.lines[i];
              item.lineMat.opacity = this.opacity * item.baseOpacity;
            }
          }
        };
      }

      // Rounded Rectangle 2D Shape
      function createRoundedRectShape(w, h, r) {
        const shape = new THREE.Shape();
        const x = -w / 2;
        const y = -h / 2;
        const rad = Math.min(r, w / 2, h / 2);
        shape.moveTo(x + rad, y);
        shape.lineTo(x + w - rad, y);
        shape.quadraticCurveTo(x + w, y, x + w, y + rad);
        shape.lineTo(x + w, y + h - rad);
        shape.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
        shape.lineTo(x + rad, y + h);
        shape.quadraticCurveTo(x, y + h, x, y + h - rad);
        shape.lineTo(x, y + rad);
        shape.quadraticCurveTo(x, y, x + rad, y);
        return shape;
      }

      // Rounded Box Extruded Centered on Y
      function createRoundedBoxGeo(w, d, height, radius, bevel = 0) {
        const shape = createRoundedRectShape(w, d, radius);
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth: height,
          bevelEnabled: bevel > 0,
          bevelThickness: bevel,
          bevelSize: bevel,
          bevelSegments: 2,
          curveSegments: 10
        });
        geo.rotateX(-Math.PI / 2);
        geo.translate(0, -height / 2, 0);
        return geo;
      }

      // ------------------------------------------------------------------------
      // 6. PROCEDURAL MONOCHROME KEYCAP & ENGRAVING TEXTURE GENERATORS
      // ------------------------------------------------------------------------
      const keycapTextureCache = new Map();

      function getKeycapTexture(keyItem) {
        const cacheKey = `${chromaMode}|${keyItem.code}|${keyItem.tone}|${keyItem.label}|${keyItem.sub || ''}|${keyItem.w}`;
        if (keycapTextureCache.has(cacheKey)) return keycapTextureCache.get(cacheKey);

        const aspect = Math.max(1, keyItem.w);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(256 * Math.min(aspect, 2.5));
        canvas.height = 256;
        const ctx = canvas.getContext('2d');

        // Warm portfolio keycap palette. Only selected repo letters use the deep accent.
        let bgHex = '#D9C6B0';
        let fgHex = '#2B2723';
        if (keyItem.tone === 'mid') {
          bgHex = '#BFAC95';
        } else if (keyItem.tone === 'dark') {
          bgHex = '#786452';
          fgHex = '#FFF9F0';
        }


        if(chromaMode){const ref=referenceKeyPalette(keyItem);bgHex=ref.bg;fgHex=ref.fg;}
        ctx.fillStyle = bgHex;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Subtle finger dish shading
        const grad = ctx.createRadialGradient(
          canvas.width * 0.5,
          canvas.height * 0.5,
          20,
          canvas.width * 0.5,
          canvas.height * 0.5,
          canvas.width * 0.58
        );
        grad.addColorStop(0, 'rgba(0,0,0,0.035)');
        grad.addColorStop(1, 'rgba(255,255,255,0.04)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = fgHex;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (keyItem.sub) {
          // Dual-legend key (e.g. ! / 1)
          ctx.font = '600 44px "IBM Plex Mono", sans-serif';
          ctx.fillText(keyItem.sub, canvas.width * 0.5, canvas.height * 0.34);
          ctx.font = '600 48px "IBM Plex Mono", sans-serif';
          ctx.fillText(keyItem.label, canvas.width * 0.5, canvas.height * 0.68);
        } else if (keyItem.label) {
          const project=PROJECTS[keyItem.code];
          if(project){ctx.font='600 70px monospace';ctx.fillText(keyItem.label,canvas.width*.5,canvas.height*.37);ctx.font='600 23px monospace';ctx.fillText(project.name.toUpperCase(),canvas.width*.5,canvas.height*.72,canvas.width*.82);if(chromaMode)ctx.fillRect(canvas.width*.12,canvas.height*.13,12,12);}else{
          const isLong = keyItem.label.length > 2;
          const fontSize = isLong ? 34 : 62;
          ctx.font = `600 ${fontSize}px "IBM Plex Mono", sans-serif`;
          ctx.fillText(keyItem.label, canvas.width * 0.5, canvas.height * 0.5);}
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 4;
        keycapTextureCache.set(cacheKey, tex);
        return tex;
      }

      // Procedural Monochrome Underside Engraving Texture (KICK75 + 8-Bit Landscape Frieze)
      function createUndersideEngravingTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#d9c7b1';
        ctx.fillRect(0, 0, 1024, 512);

        // Recessed upper plate band
        ctx.fillStyle = '#c7b49d';
        ctx.fillRect(0, 0, 1024, 210);

        // Embossed KICK75 center wordmark
        ctx.fillStyle = '#af9a86';
        ctx.font = '600 46px "IBM Plex Mono", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KICK75', 512, 128);

        // Retro 8-bit side-scrolling pixel horizon frieze across middle strip
        ctx.fillStyle = '#8b7663';
        const stripY = 258;
        // Ground blocks
        for (let x = 48; x < 976; x += 14) {
          ctx.fillRect(x, stripY, 11, 10);
          ctx.fillRect(x, stripY + 13, 11, 8);
        }
        // Pixel towers, clouds, hearts & sprites
        const drawPixelBlock = (px, py, pw, ph) => {
          ctx.fillRect(px, stripY - py - ph, pw, ph);
        };
        // Left hearts & pixel character
        drawPixelBlock(72, 26, 20, 18);
        drawPixelBlock(110, 42, 34, 8);
        // Warp pipes & platforms
        drawPixelBlock(235, 10, 26, 32);
        drawPixelBlock(231, 42, 34, 10);
        drawPixelBlock(310, 28, 22, 22);
        drawPixelBlock(420, 46, 56, 10);
        drawPixelBlock(545, 10, 26, 44);
        drawPixelBlock(541, 54, 34, 10);
        // Pixel clouds
        ctx.fillStyle = '#9e8975';
        drawPixelBlock(180, 68, 48, 12);
        drawPixelBlock(365, 74, 62, 14);
        drawPixelBlock(640, 70, 54, 12);
        drawPixelBlock(815, 66, 48, 12);

        // Right flagpole & castle silhouette
        ctx.fillStyle = '#887361';
        drawPixelBlock(735, 10, 6, 76);
        drawPixelBlock(712, 62, 23, 16);
        drawPixelBlock(875, 10, 44, 34);
        drawPixelBlock(885, 44, 24, 16);

        const tex = new THREE.CanvasTexture(canvas);
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 4;
        return tex;
      }

      // ------------------------------------------------------------------------
      // 7. BUILD ALL 7 KICK75 KEYBOARD ASSEMBLIES
      // ------------------------------------------------------------------------
      const OUTER_W = 322.0;
      const OUTER_D = 134.0;
      const CORNER_R = 13.5;

      const parts = {};
      const assemblyRoot = new THREE.Group();
      scene.add(assemblyRoot);

      // --- 7.1 BOTTOM CHASSIS (Ribbed Underside, KICK75 Emblem, Kickstands & Dongle Bay) ---
      const bottomCase = createPartController('bottomCase', 0.0, -78.0, 0.96);
      {
        // Main rounded tub shell (14 mm tall)
        const tubGeo = createRoundedBoxGeo(OUTER_W, OUTER_D, 14.0, CORNER_R, 0.8);
        bottomCase.addCadMesh(tubGeo, {
          position: [0, 0, 0],
          color: 0xbfac95,
          hoverColor: 0xb8a48e,
          edgeThreshold: 26
        });

        // Inner hollow cavity wall lip (visible in Exploded & Detail Views)
        const rimOuter = createRoundedRectShape(OUTER_W - 2, OUTER_D - 2, CORNER_R - 0.5);
        const rimInner = createRoundedRectShape(OUTER_W - 14, OUTER_D - 14, CORNER_R - 4);
        rimOuter.holes.push(rimInner);
        const rimGeo = new THREE.ExtrudeGeometry(rimOuter, { depth: 3.2, bevelEnabled: false });
        rimGeo.rotateX(-Math.PI / 2);
        rimGeo.translate(0, 7.0, 0);
        bottomCase.addCadMesh(rimGeo, {
          color: 0xc9b6a0,
          hoverColor: 0xb4a08b,
          raycast: false
        });

        // Internal acoustic stiffening ribs inside floor
        const innerRibGeo = new THREE.BoxGeometry(OUTER_W - 26, 2.2, 1.4);
        for (let r = -2; r <= 2; r++) {
          bottomCase.addCadMesh(innerRibGeo, {
            position: [0, 7.2, r * 20],
            color: 0xbeab94,
            raycast: false
          });
        }

        // Underside Engraved KICK75 + 8-Bit Landscape Plate (as seen in image_f98d82.jpg)
        const underTex = createUndersideEngravingTexture();
        const underPlateGeo = new THREE.PlaneGeometry(OUTER_W - 24, OUTER_D - 14);
        underPlateGeo.rotateX(Math.PI / 2);
        bottomCase.underMesh=bottomCase.addCadMesh(underPlateGeo, {
          position: [0, -7.85, 0],
          color: 0xffffff,
          hoverColor: 0xcfbca5,
          map: underTex,
          edges: false,
          raycast: false
        });

        // Hidden manufacturer engraving, visible only from the underside.
        const eggCanvas=document.createElement('canvas');eggCanvas.width=1024;eggCanvas.height=256;
        const ec=eggCanvas.getContext('2d');ec.fillStyle='#bfac95';ec.fillRect(0,0,1024,256);ec.strokeStyle='#8c7764';ec.lineWidth=5;ec.strokeRect(10,10,1004,236);ec.strokeStyle='#d9c6b0';ec.strokeRect(16,16,992,224);ec.textAlign='center';ec.textBaseline='middle';ec.fillStyle='#65574b';ec.font='500 30px monospace';ec.fillText("MANUFACTURER'S NOTE",512,55);ec.fillStyle='#2b2723';ec.font='600 49px monospace';ec.fillText('IT WORKS ON MY MACHINE.',512,128);ec.fillStyle='#65574b';ec.font='500 25px monospace';ec.fillText('CLICK TO INSPECT',512,201);
        const eggTex=new THREE.CanvasTexture(eggCanvas);eggTex.encoding=THREE.sRGBEncoding;eggTex.anisotropy=4;
        const eggGeo=new THREE.PlaneGeometry(105,26.25);eggGeo.rotateX(Math.PI/2);
        const eggMesh=new THREE.Mesh(eggGeo,new THREE.MeshBasicMaterial({map:eggTex,side:THREE.FrontSide}));eggMesh.position.set(0,-7.93,-34);eggMesh.name='manufacturer-note';bottomCase.group.add(eggMesh);bottomCase.secretMesh=eggMesh;

        // Underside Horizontal Acoustic Ribs (front half & side cheeks, matching image_f98d82.jpg)
        const frontRibGeo = new THREE.BoxGeometry(OUTER_W - 34, 1.2, 2.2);
        for (let i = 0; i < 8; i++) {
          bottomCase.addCadMesh(frontRibGeo, {
            position: [0, -8.1, 20 + i * 5.2],
            color: 0xcfbca5,
            hoverColor: 0xb5a18c,
            raycast: false
          });
        }

        // Side Cheek Vertical Grooves (Left & Right rear corners)
        const cheekRibGeo = new THREE.BoxGeometry(18.0, 1.2, 2.2);
        for (let i = 0; i < 6; i++) {
          bottomCase.addCadMesh(cheekRibGeo, {
            position: [-OUTER_W / 2 + 16, -8.1, -52 + i * 5.0],
            color: 0xcfbca5,
            raycast: false
          });
          bottomCase.addCadMesh(cheekRibGeo, {
            position: [OUTER_W / 2 - 16, -8.1, -52 + i * 5.0],
            color: 0xcfbca5,
            raycast: false
          });
        }

        // Dual Flip-Out Kickstand Feet Assemblies on Underside Rear Corners
        const footFrameGeo = createRoundedBoxGeo(34.0, 22.0, 2.2, 2.5);
        const footPadGeo = createRoundedBoxGeo(30.0, 5.5, 2.8, 1.4);
        [-114, 114].forEach((fx) => {
          bottomCase.addCadMesh(footFrameGeo, {
            position: [fx, -8.2, -38.0],
            color: 0xbeab94,
            hoverColor: 0xb19d88
          });
          // High-contrast monochrome grip strip along kickstand hinge
          bottomCase.addCadMesh(footPadGeo, {
            position: [fx, -8.6, -48.5],
            color: 0x58493d,
            hoverColor: 0x363029
          });
          // Front lower rubber anti-slip feet
          bottomCase.addCadMesh(footPadGeo, {
            position: [fx, -8.6, 54.0],
            color: 0x58493d,
            hoverColor: 0x363029,
            raycast: false
          });
        });

        // Rear Magnetic 2.4GHz Dongle Storage Bay Bumper (monochrome dark charcoal)
        const dongleBayGeo = createRoundedBoxGeo(96.0, 8.5, 6.2, 2.2);
        bottomCase.addCadMesh(dongleBayGeo, {
          position: [-26.0, -4.8, -64.5],
          color: 0x57483c,
          hoverColor: 0x38302a
        });

        // Front-Left & Front-Right Bottom Diffuser Trim Strips
        const trimGeo = createRoundedBoxGeo(22.0, 3.0, 2.4, 1.0);
        bottomCase.addCadMesh(trimGeo, {
          position: [-OUTER_W / 2 + 18, 6.8, OUTER_D / 2 - 1.5],
          color: 0x615143,
          raycast: false
        });
        bottomCase.addCadMesh(trimGeo, {
          position: [OUTER_W / 2 - 18, 6.8, OUTER_D / 2 - 1.5],
          color: 0x615143,
          raycast: false
        });
      }
      parts.bottomCase = bottomCase;
      assemblyRoot.add(bottomCase.group);

      // --- 7.2 TRI-MODE HOT-SWAP PCB (With Rear WIN|MAC & OFF|WIRED|WIRELESS Sliders) ---
      const pcb = createPartController('pcb', 9.2, -52.0, 0.96);
      {
        const pcbW = OUTER_W - 14.0;
        const pcbD = OUTER_D - 14.0;
        const pcbGeo = createRoundedBoxGeo(pcbW, pcbD, 1.6, 9.0);
        pcb.addCadMesh(pcbGeo, {
          color: 0xd9c6b0,
          hoverColor: 0xb8a48e,
          edgeThreshold: 26
        });

        // Merged Hot-Swap Socket Footprints + Diodes for all 81 keys (single draw call!)
        const padBoxes = [];
        const diodeBoxes = [];
        KEY_LAYOUT.forEach((k) => {
          // Left & right hot-swap pads
          const p1 = new THREE.BoxGeometry(2.6, 0.35, 2.2);
          p1.translate(k.x - 3.8, 0.95, k.z - 2.6);
          padBoxes.push(p1);

          const p2 = new THREE.BoxGeometry(2.6, 0.35, 2.2);
          p2.translate(k.x + 2.6, 0.95, k.z - 4.8);
          padBoxes.push(p2);

          // Center stem pole hole marker
          const cHole = new THREE.CylinderGeometry(1.7, 1.7, 0.3, 10);
          cHole.translate(k.x, 0.9, k.z);
          padBoxes.push(cHole);

          // SMD Diode
          const d = new THREE.BoxGeometry(1.8, 0.55, 1.0);
          d.translate(k.x + 5.2, 1.05, k.z - 3.6);
          diodeBoxes.push(d);
        });

        // Merge pad geometries cleanly
        const mergeSimpleGeos = (geos) => {
          let totalVerts = 0;
          geos.forEach((g) => (totalVerts += g.attributes.position.count));
          const posArr = new Float32Array(totalVerts * 3);
          const normArr = new Float32Array(totalVerts * 3);
          const idxArr = [];
          let vOffset = 0;
          geos.forEach((g) => {
            posArr.set(g.attributes.position.array, vOffset * 3);
            normArr.set(g.attributes.normal.array, vOffset * 3);
            if (g.index) {
              const arr = g.index.array;
              for (let i = 0; i < arr.length; i++) idxArr.push(arr[i] + vOffset);
            } else {
              for (let i = 0; i < g.attributes.position.count; i++) idxArr.push(i + vOffset);
            }
            vOffset += g.attributes.position.count;
          });
          const merged = new THREE.BufferGeometry();
          merged.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
          merged.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
          merged.setIndex(idxArr);
          return merged;
        };

        pcb.addCadMesh(mergeSimpleGeos(padBoxes), {
          color: 0xbba791,
          edges: false,
          raycast: false
        });
        pcb.addCadMesh(mergeSimpleGeos(diodeBoxes), {
          color: 0x6c5a4c,
          edges: false,
          raycast: false
        });

        // ARM Cortex-M4 MCU & Wireless Transceiver Shield
        const mcuGeo = new THREE.BoxGeometry(12.0, 1.4, 12.0);
        pcb.addCadMesh(mcuGeo, {
          position: [0, 1.4, 9.5],
          color: 0x55473b,
          hoverColor: 0x39312a
        });

        const rfShieldGeo = new THREE.BoxGeometry(18.0, 1.8, 14.0);
        pcb.addCadMesh(rfShieldGeo, {
          position: [-38.0, 1.6, -24.0],
          color: 0xbca892,
          hoverColor: 0xaf9a86
        });

        // Rear Edge USB-C Port & Physical Slide Switches (WIN|MAC & OFF|WIRED|WIRELESS, image_f98dbd.jpg)
        const usbGeo = createRoundedBoxGeo(9.2, 7.6, 3.4, 1.2);
        pcb.addCadMesh(usbGeo, {
          position: [-108.0, 2.2, -61.5],
          color: 0xb4a08b,
          hoverColor: 0xa6907d
        });

        // WIN | MAC Slide Switch Housing + Knob
        const sliderHousingGeo = createRoundedBoxGeo(16.0, 6.5, 4.4, 1.8);
        const sliderKnobGeo = new THREE.CylinderGeometry(2.4, 2.4, 4.2, 16);
        sliderKnobGeo.rotateX(Math.PI / 2);

        pcb.addCadMesh(sliderHousingGeo, {
          position: [95.0, 2.4, -61.5],
          color: 0xb9a58f,
          raycast: false
        });
        pcb.addCadMesh(sliderKnobGeo, {
          position: [92.5, 2.4, -64.2],
          color: 0x504237,
          hoverColor: 0x2b2723
        });

        // OFF | WIRED | WIRELESS Slide Switch Housing + Knob
        pcb.addCadMesh(sliderHousingGeo, {
          position: [56.0, 2.4, -61.5],
          color: 0xb9a58f,
          raycast: false
        });
        pcb.addCadMesh(sliderKnobGeo, {
          position: [58.5, 2.4, -64.2],
          color: 0x504237,
          hoverColor: 0x2b2723
        });
      }
      parts.pcb = pcb;
      assemblyRoot.add(pcb.group);

      // --- 7.3 PORON DAMPENING FOAM & 4 STABILIZERS ---
      const foam = createPartController('foam', 11.4, -26.0, 0.96);
      {
        const foamW = OUTER_W - 18.0;
        const foamD = OUTER_D - 18.0;
        const foamShape = createRoundedRectShape(foamW, foamD, 8.0);

        // Punch cutouts for switches in the Poron sheet
        KEY_LAYOUT.forEach((k) => {
          const hole = new THREE.Path();
          const s = 6.6;
          hole.moveTo(k.x - s, k.z - s);
          hole.lineTo(k.x + s, k.z - s);
          hole.lineTo(k.x + s, k.z + s);
          hole.lineTo(k.x - s, k.z + s);
          hole.closePath();
          foamShape.holes.push(hole);
        });

        const foamGeo = new THREE.ExtrudeGeometry(foamShape, {
          depth: 2.2,
          bevelEnabled: false
        });
        foamGeo.rotateX(-Math.PI / 2);
        foamGeo.translate(0, -1.1, 0);
        foam.addCadMesh(foamGeo, {
          color: 0xc7b49d,
          hoverColor: 0xb39e8a,
          edgeThreshold: 28
        });

        // 4 Stabilizer Housings & Stainless Wire Bars (Backspace, Enter, LShift, 6.25u Space)
        const stabHousingGeo = new THREE.BoxGeometry(6.6, 5.2, 13.4);
        KEY_LAYOUT.filter((k) => k.stab).forEach((k) => {
          const span = k.code === 'Space' ? 50.0 : 11.9;
          [-span, span].forEach((offsetX) => {
            foam.addCadMesh(stabHousingGeo, {
              position: [k.x + offsetX, 1.8, k.z],
              color: 0x5e4e41,
              hoverColor: 0x39312a
            });
          });
          // Steel stabilizer balance wire
          const wireGeo = new THREE.BoxGeometry(span * 2, 1.1, 1.1);
          foam.addCadMesh(wireGeo, {
            position: [k.x, 1.4, k.z + (k.code === 'Space' ? 7.2 : -7.2)],
            color: 0xae9985,
            raycast: false
          });
        });
      }
      parts.foam = foam;
      assemblyRoot.add(foam.group);

      // --- 7.4 GASKET SWITCH PLATE ---
      const plate = createPartController('plate', 13.6, 0.0, 0.96);
      {
        const plateW = OUTER_W - 16.0;
        const plateD = OUTER_D - 16.0;
        const plateShape = createRoundedRectShape(plateW, plateD, 8.5);

        // 81 square 14×14 mm switch cutouts + rotary encoder hole
        KEY_LAYOUT.forEach((k) => {
          const hole = new THREE.Path();
          const s = 7.0;
          hole.moveTo(k.x - s, k.z - s);
          hole.lineTo(k.x + s, k.z - s);
          hole.lineTo(k.x + s, k.z + s);
          hole.lineTo(k.x - s, k.z + s);
          hole.closePath();
          plateShape.holes.push(hole);
        });

        const knobHole = new THREE.Path();
        knobHole.absarc(knobPosition.x, knobPosition.z, 7.2, 0, Math.PI * 2, true);
        plateShape.holes.push(knobHole);

        const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
          depth: 1.5,
          bevelEnabled: false
        });
        plateGeo.rotateX(-Math.PI / 2);
        plateGeo.translate(0, -0.75, 0);
        plate.addCadMesh(plateGeo, {
          color: 0xd9caba,
          hoverColor: 0xbaa690,
          edgeThreshold: 26
        });

        // 10 Perimeter Silicone Gasket Socks / Tabs
        const gasketTabGeo = createRoundedBoxGeo(14.0, 4.2, 2.6, 1.0);
        [-115, -58, 0, 58, 115].forEach((gx) => {
          plate.addCadMesh(gasketTabGeo, {
            position: [gx, 0, -plateD / 2 - 1.6],
            color: 0x675648,
            hoverColor: 0x3e362e
          });
          plate.addCadMesh(gasketTabGeo, {
            position: [gx, 0, plateD / 2 + 1.6],
            color: 0x675648,
            hoverColor: 0x3e362e
          });
        });
      }
      parts.plate = plate;
      assemblyRoot.add(plate.group);

// Magnetic Jade: exterior tessellated directly from the supplied STEP solid.
const jadeData={"bottomHousing":{"v":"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KOes+70JKOeu+/X6KOeu+70JKOew+/X6KOew+70JKOey+/X6KOey+70JKOe0+/X6KOe0+70JKOd+ATH7KOd+AYAJKefY9cvrKefY9ZbwKefY9WsPKefY9TYUK+cl98TrK+cl92QPK+eU+/L6K+eU+78JLOd/9sbrLOd/9mYPLOcl957wLOcl9z4ULed/9pvwLed/9jsUMOd9++36MOd9+8UJMufM96TwMufM910POOdm++X6OOdm+80JOefkDML4POf0+hP5PudZ+9/6PudZ+9MJSefM97LrSefM908USudE+9L6SudE+98JV+fkDM34WOfy+h35WOcy+8X6WOcy++0JZ+ci+7b6Z+ci+/wJbefY9azrbefY9bXwbefY9UwPbefY9VUUc+fw+iT5dufkDNX4d+fM98Lwd+fM9z8PeecT+6T6eecT+w4KjucF+476jucF+yMKj+fM95frj+fM92oUj+fv+in5kufkDNn4n+fv+ir5pef6+nj6pef6+joKr+fv+ir5r+fkDNr4tefY9ZXrtefY9czwtefY9TUPtefY9WwUuucl943ruucl9y0Pu+d/9pDru+d/9jAPu+cl99Twu+cl93QUvOd/9tHwvOd/9nEUvufy+l/6vufy+lIKv+fM99jwv+fM9ykP1+ft+kb61+ft+msK2OfM94Pr2OfM930U8Ofs+i368Ofs+oUK+ufs+mQL+uft+nkL+ufw+o8L+uf2+qML+uf++rcL+ucI+8oL+ucU+9wL+uch++wL+ucx+/sL+udC+wgM+udU+xQM+udn+x0M+ud7+yQM+ueQ+ykM+uel+ywM/Odu9wb8/OfM9wb8/+fY9YXr/+fY9dzw/+fY9SUP/+fY9XwUAOjM95H8Aehu96X8AejM92v7A+iN98L8A+it98L8Buhu9zT7B+hu9+f8COiN9x/7COit9x/7CejM9+bwCejM9xj7CejM9xsPCuil+ysMDujM9xr9Dujs+mILD+hu9x/9E+jM99H6Fejy+pELFuhu98T6FujM90H9GOiN90f9GOit90f9GegE+8ELGeik+yoMG+hu91P9IOgj++sLIejM95X6Iejs+lsLIujM92r9I+hu9476I+jM93jrI+jM94kUJehu93H9JuhM+wsMJ+jy+o0LKuiN93X6Kuit93X6LOjM9276Lehu94L9LejM94L9MOh4+x4MMejs+lILNOhu91r6Nejy+ocLNuij+yQMN+jM91H6Oehu95b9OejM95b9Pegj++QLPujs+kgLPuh5+xsMQejy+oILROjM9zb6Rehu9zb6Rehu96H9RejM96H9SOgE+7MLSujY9X7rSujY9ePwSujY9R4PSujY9YMUT+js+jMLUOjy+ngLUeh/9nvrUeh/9hsPUegl93jrUegl9xgPUuij+xwMU+h/9ubwU+h/9oYUU+gl9+nwU+gl94kUU+hu96n9VOhu9x36VOjM9+zwVOjM9xz6VOjM96r9VOjM9xUPWegj+9oLWujs+hsLWujy+nALXujs+kH5Xujs+k35Xujs+gALXujt+jb5Xujv+ir5Yeh5+xEMZOhu9wf6ZOhu97D9ZOjM9wf6ZuhM+/kLZ+jy+mQLaejM97H9bujM93TrbujM94wUcOh5+woMcegE+5oLceii+xAMc+jw+ir5c+gj+80LdOjM9/b5dOjt+k35dOjt+gALdOjy+lQLeOhu97T9eehu9/H5eejM97T9fOjv+j75feiN97T9feit97T9fejy+kQLfeh5+wQMhejy+jILh+jM9+X5iOjz+ir5iejx+k35iejx+gALiujy+iALiuii+wMMjOgj+7wLjuhu97X9k+hu99v5lOjM97b9lOgE+3gLlejY9X/rlejY9eLwlejY9R8PlejY9YIUmuj3+jH5nOh5+/ILnej5+ir5nuj2+k35nuj2+gALn+jM9+rwn+jM9xcPoOhM+9YLougj+6kLouii+/MLpejM9875qOh5++oLqui4CCENqujkDG8NregE+08LsOhu97T9sOgB+yr5suhu98X5suj++k35suj++gALs+h5++ILtegj+5MLtugB+0D5uOii++ILuejM93nruejM97T9uejM94gUuugE+yELveh5+9kLw+gL+yr5xegJ+035xegJ+wALxugj+3oLyei3CB8NyejkDG4NzOiN97T5zOit97T5zeii+88Lz+hM+6cL0OgR+zX51OgW+yr51Ogj+2AL1uhu96/91uh5+78L1+gV+0351+gV+wAL3ugj+0UL3+h5+7QL4OjY9Yjr4OjY9dnw4OjY9SgP4OjY9XkU4Oij+7kL5Ohu96X55egj+ygL5egk+yn55+jM96T55+i3CBsN5+jkDGkN6Ogj+0L56Ogj+0356Ogj+wAL6Ogm+y756Oh6+6kL6eh/9obr6eh/9iYP6ugl94Pr6ugl9yMP6ujM9+Dw6ujM9yAP6+h/9trw6+h/9noU6+gl993w6+gl930U8eij+6ML8uhM+24L8+jM96r98+gz+yn59eiN96r99eit96r99+gz+0359+gz+wAL++h6+4oL/Og6+zz5AOlE+yn5AOmk+4sLAel6+34LA+nM9/rnA+nM94brA+nM93sUA+nM9wYYBOlE+035BOlE+wALBOnkDBLpBOnkDDnqBOnkDMgVBOnkDO4WBelM+y0LBem2CBMNBenkDGENB+l6+3ELCemADILiCemADBLpCemADO4WCemADH8dC+lW+yn5DOl6+2QLDelT+0b5DelV+zn5DelZ+yz5Deml+3ELD+lW+035D+lW+wALEulu96P9FOlp+yj5Ful6+0ILGOlq+035GOlq+wALGOmm+1YLGulv+0T5Gulx+zv5Gul0+zP5Gul4+yv5G+l9+yj5H+l/+035H+l/+wALH+mn+zoLIOmS+yf5IumL+0r5IumM+0b5IumN+0L5IumP+z75IumS+zr5Iumn+yf5Ium2CAgNIunkDFYNI+mV+zb5I+mY+zT5I+mc+zH5I+mh+zD5I+ml+y/5JOmU+035JOmU+wALJOmo+zT5JOmo+x4LJOn+AHMUJemo+0D5Jump+035Jump+wALKenY9ZnrKenY9cjwKenY9TkPKenY9WgUKulu95P7Kulu9/n7KunM95P7KunM9/n7K+nM9yD8K+nlApDrLOlu90z7LOlu9yv8LOmN9yv8Lulu90D8LunM90L8LunM93AULum5A5nkLum5A2cbL+nM9yT7MOmN9xn7Melu91P8MemN91P8Mulu9xD7MunM91z8M+nM987wM+nM9zIPM+lGBcLoM+lGBYjrM+lGBYIUM+lGBT8XM+lgCYLiM+lgCZnkM+lgCc3oM+lgCTQXM+lgCWcbM+lgCX8dNOnM95PrNunM9/b6Oelu92/8OenM92/8POlu99r6POmN93X8POm893X8Pum3CPoMPunkDEgNQOlu93X5QOl+93n8QOmt93n8QOnM98v6QulgCZnkQulgCa/oQulgCVIXQulgCWcbROmN97/6ROnM95X9Relu9338Rulu97n6SenM96/6SenM93/8SelK/hv5Sum893/8S+mN93/8UOlu96D6VenM95f6V+nM94L8WOlu95T6WOnM92IUWOns+p/rWOnD/p/rWOll/xb5WOll/0YLWOlz/1wLWOmF/2gLWOmd/3ULWOnJ/4YLWOmAALgLWOlsAhYMWOlGBSDqWOlGBYjrWOlGBYIUWOlGBeAVWOm3COkMWOmmDCDqWOmqDOAVWOnkDDnqWOnkDNr4WOnkDDcNWOnkDMgVWenPDHEbWenkDH/kWenkDDvoWenkDMUXWenkDIIbWuml94L8WumTDLPkWumdDFIbWumwDKTkWum5DGIbWunLDJPkW+lhDD0bW+l1DL7kW+l/DEYbXOlu94L8XOkhDMzkXOkhDDUbXOk8DMrkXOlBDDgbXOlWDMbkX+ns+l0UZOlu94T6ZOnM94T6ZOns+qPrZenM96TraenM94L8bumN94L8b+ns+qjrcOlu94L8cenY9bLrcenY9a/wcenY9VIPcenY9U8Uc+lu93T6d+nM93D6eumN91r5eumt91r5eunM97XweunM91r5eunM90wPe+l/9rPre+l/9lMPe+ns+q3rfOl/9q3wfOl/9k0UfOkl97DrfOkl91APfOkUBevkfOkUBV7ofOkUBSDqfOkUBeAVfOkUBaIXfOkUBRYbfekl97Dwfekl91AUfunM94D8gOnM91IUhelu92X6h+lu9378j+nM9136lOnM97jrlemN91n6oulu93f8oulu93b9ounM93f8ounM93b9p+lu9076rOnM90v6semqAgsbsumqAvbktOnY9dLrtOnY9Y7wtOnY9XIPtOnY9S4UvenM95TwvenM920PwunnAf4aw+nM9zEUw+nnAQPlyelu9zj5zunM9zj60unM99nr0ukmAd4a1OkmASPl3ulu9zD63umN9zD64ulpAKsa5elpAFbl6ukQAOAV7ekMACDq9OnY9frr9OnY9Wfw9OnY9ZoP9OnY9QcU/enM92vw/enM95UP/+l/9v7r/+l/9p4PAOp/9mLwAOp/9gIUAeol9/zrAeol95wPAerM9wkUAuol92TwAuol9wQUAurM9yD6BOpu9zP7BOpu9179BOrM9zP7BOrM9179DOrM9wHsGero/coWGero/d0ZHern/STmHern/TbpIeqx/eEWIeqx/cwZJeqw/TXmJeqw/R/pL+p7/fgWL+p7/boZMOrY9SnsMOrY9TjwMOrY9ckPMOrY9dgTM+p6/UfmM+p6/QjpOOrM9z3wOOrM98QPO+rM99oTPupu9wj6PurM9wj6QurM9y7sQ+pH/Q4XQ+pH/aoZRupG/VfmRupG/fLoXOoV/SMXXOoV/ZoZYOoV/WfmYOoV/d3oY+pu9/v5Y+rM9/v5ZurY9V3sZurY9QPwZurY9f0PZurY9aMTberM9wjwberM9/kPb+pu9/f4b+rM9/f4b+rM96YTcOp/9mXscOp/9gUQcep/9vvvcep/9psTcuol92Pscuol9wMQc+ol9/3vc+ol950TdOrM92Dse+rn/DcXe+rn/IsZf+rn/Hbmf+rn/MrogOpu9zH9gOrM9zH9lerY9ZjslerY9cnvlerY9TgQlerY9WkTm+rA/H4ZnerM983vnerM9zMQnurM92wTn+q8/EkXn+rA/IPmoOrM95fso+q8/Lfouupu99/5u+qh/HQZv+rY9dfsv+rY9Yrvv+rY9XcQv+rY9SoTv+qg/I3mw+qa/FgXxOr09YHvxOr09SETxuoK9uLsxuoK9oIQxup59oPvxup59iMTxurq9obvxurq9iYTxurr9trsxurr9noQxupb99bsxupb93YQxurM99LsxurM947vxurM93IQxurM9y4Tx+oI9n7vx+oI9h4Tx+qZ/Kno0uqN99j50uqt99j50urM99j53upu99X53uqE/GsZ3+rY9Rft3+rY9Urv3+rY9bcQ3+rY9eoS4eqE/Jbm5eoK9iHt5eoK9j/v5eoK9sEQ5eoK9t8S5up+/GQX6up9/J3o7upu99767upu9wr87urM99767urM9wr8+erY9Vvt+erY9Qbv+erY9fsQ+erY9aYS/eoK9mLt/eoK9v7u/eoK9gIR/eoK9p4S/erM98/5/upu98/5A+tq/GMZB+tq/J7mCOvM9//7Cetu9/77DOvY9aHtDOvY9cDuDOvY9UERDOvY9WASDOtl/G4XDusK9qXtDusK9rruDusK9kURDusK9loSEOtl/JLoEevM98L4FuuN9/f7F+vY9ejtF+vY9XnuF+vY9YgRF+vY9RkSGesK9urtGesK9nXuGesK9ooRGesK9hUSGetu98z5GuvM98z5G+vY9TDuG+vY9dARHOsK9jDuHOsK9tARIOtu9/H7IOuN98z5IOut98z5IOvM9/L7KutU/FsZK+vM98z5LutU/KXmMetu9+r8M+tu9835NOtQ/HcXNetu9+L7NevM9+L7N+tP/InoOeuN99/7OevM9875Q+vM99b7Rutu99P7T+tu99f5T+vM99f5U+tC/FYZVetu98L7VevM98L7V+ud99/5V+tC/KvmXes+/H8XXutu9+r5XuvM97T7X+tu97P7YOtu96z4YOuN96z4YOut96z4YOvM9+/5Yes+/ILoZOtu9/n5ZuvM96L7Z+tu96D7aOuN9wL6autu9wv6auuN99H8auut99H8auvM9wr6auvM99H8a+uN95P7bevM94v7butu94T7cOtu9yj6cevM9y/6cuvM93D7dOtu92L7dutu91j6duuN91j6d+uN90X7d+vM90X7eOtu9zr7eevM93j6e+tu99f6e+vM99f6fusz/FEZgusz/LDmiOsw/IUXjOsw/HzolOvM96H4quso/E0Zreso/LPmtOsm/IkXuOsm/Hjou+tu95r4vOtu96f8w+vM96P81ush/EsZ2ush/Lbm3evM95b44Osh/IsX4+sh/HXo7+tu95X48esf/EsZ9Osf/Lbm+uvM94H8BOyN95X4BOyt95X4BuzM95X4Cexu93f8CuyN93b8Cuyt93b8C+wf/IwXC+wf/EoZD+xu95X4D+wf/LfmD+wf/HXoHOzM92j8IezM95f4K+xu95n4MOxu91j8NezM95v4O+xu9534O+zM9078RuzM90P8R+xu90H8SOxu96P4SOzM96L4UOzM9zf8Vexu9zH8Xexu97L4XezM97L4YOxu9yH8YOzM9yH8aexu9w/8a+zM98T4bOxu98b4buzM9wb8cuxu9/v7d+zM99r4euxu9+D4euzM9+b7gexu99L7guzM9/T4hexu9/34hezM98P7h+yN9wT5h+yt9wT5iOyN97b7iOyt97b7i+zM9xL5kexu9yv5kexu95D7kuzM94z7luzM90L5nOzM90X7n+xu94H5oexu9xn7oeyN9435oeyN9xn7oeyt9435oeyt9xn7oezM9435puzM99L6p+xu99/5qexu90z6qezM90z6APAf/LfmAPAf/HXoA/Af/IwXA/Af/EoZHvAf/EsZLPAh/HXoMvAh/LbmNfAh/IsXOPAh/EsZV/Am/HjoY/Ap/LPmZfAo/E0ZZ/Ap/IgXg/Aw/HzokfAz/FEZlPA1/K/mmPA1/IMXrvA+/ILou/BC/FYZw/BG/Krmx/BG/HsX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0f9E+roY2P/M9zvp2P/M98UW2v9M68zq2v9M64Tt2v9M63wS2v9M6zQV3v9m8HAQ4f/M95Hv4f/M93AQ5f9p8JHv5v9G+kfn7/9r8G4Q9f9H+roY9v/M95Pv9v/M924QAABM68rqAABM64btAABM63oSAABM6zYVAADP7mPpAADP7p4WAAAY8F3pAAAY8KQWAABs8JPvAABs8G0QAABh8VfpAABh8aoWAACp8lHpAACp8q8WAADy80zpAADy87UWAAA79UbpAAA79bsWAACD9kDpAACD9sEWAADM90bnAADM97oYCgDM95PvCgDM924QCgBH+kbnEQBr8JPvEQBr8G4QGgBG+roYHwDM95HvHwDM93AQIgBm8JDvIgBm8HAQJgBM68zqJgBM64TtJgBM63wSJgBM6zQVKADM9zvpKADM98UWLwBE+kfnMgBf8I3vMgBf8HQQMwDM943vMwDM93QQPwBC+rkYQgBV8IfvQgBV8HkQQwDM9wnxQwDM9/gORACI+iHxRACI+uAORQDP7mbpRQDP7psWRgDM94bvRgDM93sQSwBM69PqSwBM637tSwBM64MSSwBM6y4VUgBH8IHvUgBH8IAQVAA9+knnWQDM933vWQDM94MQYwA18HfvYwA18IoQYwA5+rYYZACU7FLqZACU7P/tZACU7AISZACU7K8VagDM93PvagDM944QcABM693qcABM63TtcABM640ScABM6yQVdAAd8GzvdAAd8JUQdwDM90TpdwDM970WeAAz+kznewDM92fvewDM95oQfwDc7dHpfwDc7YDufwDc7YERfwDc7TAWgQC1+AzxgQC1+PUOggCe+RTxggCe+e0OhgD+71zvhgD+76QQhwAt+rMYiADM907niADM97MYiQDP7nDpiQDP7pEWigDM91jvigDM96gQjgAY8GvpjgAY8JYWjwBh8WXpjwBh8ZsWkACp8mDpkACp8qEWkQDy81rpkQDy86cWkgA79VTpkgA79awWkwBM6+vqkwBM62btkwBM65sSkwBM6xYVkwCD9k/pkwCD9rIWlADd703vlADd77QQlwDM90nvlwDM97gQmwAk7wDvmwAk7wERoAC77z3voAC778QQoAAj+lHnogDM9zjvogDM98kQrADM9ybvrADM99sQrAAd+q8YsAB27x3vsAB27+QQtABM6/zqtABM61Tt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","i":"nQeeB6IHoQedB6IHZgedB6EHaAdmB6EHLAouC2YKLApMCy4LLAqBC0wLLAqaC4ELLAqeC5oLLAqqC54LLAq2C6oLLArOC7YLLArWC84LLArcC9YL4gvcCywK5gviCywK5QvmCywKnQcsCi0KnQctCp4HngadB2YHigadB54GZQadB4oGOQadB2UGMQadBzkGJQadBzEGFwadByUG/wWdBxcG+QWdB/8F8wWdB/kFKwrhC+ULKwrbC+ELKwrVC9sLKwrNC9ULKwq1C80LKwqpC7ULKwqdC6kLKwqZC50LKwqAC5kLKwpLC4ALKwotC0sLKwplCi0LKwrlCywK6wWdB/MF5QWdB+sF5AWdB+UFnAfkBeoFnAcrCiwKnAedB+QFnAcsCp0H8gWcB+oFmwcqCisKmwcrCpwHnQZlB5wH+AWcB/IFiQadBpwH/gWcB/gFZAaJBpwHFgacB/4FOAZkBpwHJAacBxYGMAY4BpwHMAacByQGogctCjEKogeeBy0KaAehB6IHoAZoB6IHLwaMBqAGLwagBqIHZwaMBi8GLgY7BmcGLgZnBi8GMwY7Bi4GIwYzBi4GJwYzBiMGAwYnBiMGdwRYBbEFdwSxBWgEhQRYBXcElARYBYUEGQYnBgMGnwRYBZQErwW8Bb0FrwW9BbAFpQRYBZ8E9wUZBgMGngRYBaUEkwRYBZ4EhARYBZMEAQYZBvcFdgRYBYQEWgRYBXYE6QUBBvcF+wUBBukF4QX7BekF9QX7BeEF3QX1BeEF7QX1Bd0F2QXnBe0F2QXtBd0F2AXnBdkF2AXmBecF2AXsBeYF2AXZBa4FnwegB2cHnwafB2cH3AX0BewF3AXsBdgF4AX6BfQF4AX0BdwF6AUABvoF6AX6BeAFrQXYBa4F9gUABugF9gUYBgAGAgYYBvYFAgYmBhgGLQY6BjIGLQZmBjoGIgYmBgIGIgYtBjIGIgYyBiYGLAZmBi0GLAaLBmYGLAafBosGLAafB58GdQRXBWcEgwRXBXUEkgRXBYMEnQRXBZIEpARXBZ0EnARXBaQEkQRXBZwEggRXBZEEdASqBVcFdARXBYIEWQSqBXQEWAVXBasFWAWrBawFWAWsBa0FWAWtBa4FWAWuBa8FWAWvBbAFWAWwBbEFqgWrBVcFqwW6BawFrAW6BbsFZgdoB6AGngagBowGngZmB6AGigaMBmcGigaeBowGZQZnBjsGZQaKBmcGOQY7BjMGOQZlBjsGMQYzBicGMQY5BjMGJQYnBhkGJQYxBicGFwYZBgEGFwYlBhkG/wUBBvsF/wUXBgEG+QX7BfUF+QX/BfsF8wX1Be0F8wX5BfUF6wXzBe0F6wXtBecF5QXrBecF5QXnBeYF5AXlBeYF5AXmBewF6gXsBfQF6gXkBewF8gX0BfoF8gXqBfQF+AX6BQAG+AXyBfoF/gUABhgG/gX4BQAGFgYYBiYGFgb+BRgGJAYmBjIGJAYWBiYGMAYyBjoGMAYkBjIGOAY6BmYGOAYwBjoGZAZmBosGZAY4BmYGiQaLBp8GiQZkBosGnQafBmcHnQaJBp8GZQedBmcHKgovCisKLgovCioKKwovCmcKKwpnCmUKZQpnCi8LLQsvC00LLQtlCi8LSwtNC4ILSwstC00LgAuCC5sLgAtLC4ILmQubC58LmQuAC5sLnQufC6sLnQuZC58LqQurC7cLqQudC6sLtQu3C88LtQupC7cLzQvPC9cLzQu1C88L1QvXC90L1QvNC9cL2wvdC+ML2wvVC90L4QvbC+ML4QvjC+cL5QvhC+cL5QvnC+gL5gvlC+gL5gvoC+QL4gvmC+QL4gvkC94L3AveC9gL3AviC94L1gvYC9AL1gvcC9gLzgvQC7gLzgvWC9ALtgu4C6wLtgvOC7gLqgusC6ALqgu2C6wLngugC5wLnguqC6ALmgucC4MLmgueC5wLgQuDC04LgQuaC4MLTAtOCzALTAuBC04LLgswC2gKLgtMCzALZgouC2gKMAosCmYKMApmCmgKLAoxCi0KMAoxCiwKZQdnB6AHZQegB5wHnwecB6AHnwebB5wHmwcuCioKmwefBy4KqAtzDGoMpAuoC2oMvAUrBi8GvAXHBSsGrwXHBbwFuAW8BS8GuAWkC2oMuAUxCqQLuAWiBzEKuAUvBqIHLwYrBioGLgYvBioG3wXVBdkF3wXhBekF3wXdBeEF3wXZBd0F3wXXBdUF3wXbBdcF3wXjBdsF7wXpBfcF7wXxBeMF7wXfBekF7wXjBd8FBQYjBi4GBQYDBiMGBQb3BQMGBQYuBioGBQb9BfEFBQYbBv0FBQYqBhsGBQbxBe8FBQbvBfcFrgXZBdUFrgXVBcYFxwWuBcYFrwWuBccFvQW8BbgFuQW9BbgFGAxrDG4MvQUYDAwMvQUMDMgFsAW9BcgFuQUYDL0FuQVrDBgMwAWwBcgFwAXIBckFsQXABcEFsQWwBcAFXgSxBcEFXgTBBWYEXASxBV4EaASxBVwEcgRYBFQEcgRoBFgEdwRoBHIEgQR3BHIEhQR3BIEEjwSFBIEElASFBI8EmwSUBI8EnwSUBJsEowSfBJsEpQSfBKMEngSjBJoEngSlBKMEkwSaBI4EkwSeBJoEhASOBIAEhASTBI4EdgSABHEEdgSEBIAEWgRxBFMEWgR2BHEEVQViBGUEVQVgBGIEWAVaBGAEWAVgBFUFVwVYBVUFVwVVBVQFXQRXBVQFXQRUBWQEWwRXBV0EZwRXBVsEcARXBFIEcARnBFcEdQRnBHAEfwR1BHAEgwR1BH8EjQSDBH8EkgSDBI0EmQSSBI0EnQSSBJkEogSdBJkEpASdBKIEnASiBJgEnASkBKIEkQSYBIwEkQScBJgEggSMBH4EggSRBIwEdAR+BG8EdASCBH4EWQRvBFEEWQR0BG8EvgVhBGMEvgVfBGEEqgVZBF8EqgVfBL4FqgW+Bb8FwwW/BcIFqwW/BcMFqwWqBb8FugWrBcMFCwy6BcMFFwy2BboFFwy6BQsMaAwXDG0MaAy2BRcMuwW6BbYFtwW7BbYFuwXEBawFKAbEBbsFLAa7BbcFLAYoBrsFaQylC6ELaQxyDKULaQwsBrcFaQyfBywGaQwuCp8HaQyhCy4KrQWsBcQFrQXEBcUFrQXFBdQF2AWtBdQFBAYpBi0GBAYCBvYFBAYiBgIGBAYtBiIGBAYaBikGBAb8BRoGBAbwBfwF7gX2BegF7gXiBfAF7gUEBvYF7gXwBQQG3gXcBdgF3gXgBdwF3gXoBeAF3gXYBdQF3gXaBeIF3gXWBdoF3gXUBdYF3gXiBe4F3gXuBegFLAYtBikGLAYpBigGoAuuC6MLrAvMC64LrAuuC6ALnAugC6MLuAvaC8wLuAvMC6wLgwujC6QLgwucC6ML0AvqC9oL0AvaC7gLTguDC6QL2AvwC+oL2AvqC9ALMAtOC6QLMQowC6QL3gvyC/AL3gvwC9gLaAowCzEKMApoCjEK5Av2C/IL5AvyC94L6Av5C/YL6Av2C+QL5wv5C+gL5wv1C/kL4wv1C+cL4wvxC/UL3QvxC+ML7wvxC90L1wvvC90L6QvvC9cLzwvpC9cL2QvpC88LtwvZC88LywvZC7cLqwvLC7cLrQvLC6sLnwutC6sLogutC58LmwuiC58LgguiC5sLoQuiC4ILTQuhC4ILLwuhC00LLgpnCi8KLgovC2cKLgqhCy8LpAujC6cLpAunC6gLuQumC6ULcgzfC9MLcgzTC7kLcgy5C6UL7QvfC3IM8wvtC3IM+gvzC3IM/Qv6C3IM/wv9C3IMqAunC7oLcwy6C9QLcwzUC+ALcwzgC+4LcwzuC/QLcwz0C/sLcwz7C/4Lcwz+C/8Lcwz/C3IMcwyoC7oLdAxtDGwMaQxoDG0McgxtDHQMcgxpDG0MbgxrDGoMcwxuDGoMdQxvDG4MdQxuDHMMdQxyDHQMdQxzDHIMuAVqDGsMuAVrDLkF1wXGBdUF2wXGBdcFxwXbBeMFxwXjBfEFxwXGBdsF/QXHBfEFGwbHBf0FKwYbBioGKwbHBRsGnAwzDTQNGQycDDQNbwycDBkMGAxuDG8MGAxvDBkMEAwZDBEMDAwQDA0MGAwQDAwMGAwZDBAMpAaYBsgFlAbIBZgGEwekBsgFiAbJBcgFiAbIBZQGawcTB8gFewbJBYgGrwdrB8gFAwivB8gFWAgDCMgFwQhYCMgFDAxUCzoLDAw6CzYLDAw2CyoLDAwqC7wKDAy8CmMKDAxjCh8KDAwfCsoJDAzKCXUJDAx1CQsJDAwLCcEIDAzBCMgFDQxiC1QLDQxUCwwMyQV7BoEGwAXJBYEGEQwcDB0M7gqSCtwKxgrcCpIK/gqSCu4KqgrGCpIKBAsdDJIKBAuSCv4KnAqqCpIKDgsdDAQLlAqcCpIKFgsRDB0MFgsdDA4LiAqUCpIKHgsRDBYLdAqICpIKJgsRDB4LIwpEClMKIwpTClkKIwpZCmwKIwpsCnQKIwp0CpIK+AkjCpIK1An4CZIK1AmSCjcKlQk3CuwJlQnUCTcKcQmVCewJcQnsCZMJ7AoKCwIL7AoCC/oK7Ar6CugK7AroCtIKKQmTCTkJKQlxCZMJ+QoKC+wK+QoQCwoL/wg5Ce8I/wgpCTkJzAj/CO8IzAjvCJIIogiSCDoIogjMCJIIXgsRDCYLXgsmCyULXgslCxoLXgsaCxALXgv5CvgKXgv4CvAKXgsQDBEMXgsQC/kK2gpeC/AKXAg6COEHXAiiCDoItgpeC9oKOAjhB5cHOAhcCOEHmgpQC14LmgpeC7YK/QeXBz0H/Qc4CJcHgAo4C1ALgApQC5oK1Af9Bz0HWwo4C4AKqgfUBz0HNAs4C1sKOQo0C1sKeweNB6oHdgd7B6oHYgd2B6oHWgeqBz0HWgdiB6oHRwdaBz0HOwdHBz0HKAs5CiEKKAs0CzkKMwc7Bz0HJAczBz0HCAckBz0H8wYIBz0H4wbzBj0H0QbjBj0HygbRBj0HsAooCyEKsAohCvAJYQrwCcgJYQqwCvAJYwmLCWUJWgmLCWMJ4gb8BusG4gbrBtgG4gbYBswG4gbMBsUGWAmLCVoJHArICYsJHAphCsgJHApYCVEJHApRCT0JHAqLCVgJ1wbiBsUG1wbFBr4Gxgk9CSwJxgksCSEJxgkcCj0JQgh0CHAIQghwCG0IQghtCGcIcwkhCRgJcwkYCQ8JcwkPCQQJcwnGCSEJCQlzCQQJCQkECfcICQn3CPEIwwjxCNkIwwjZCNMIwwjTCMgIwwgJCfEIWgjDCMgIWgjICL0IWgi9CLMIWgizCKoIBwhaCKoIBwiqCJ8IBwifCI4IsQd0CEIIsQdCCAUIsQeOCHsIsQd7CHQIsQcHCI4IgQY1BxsHgQYbB/gGgQb4Bt8GgQbfBtYGgQbWBtcGgQa+BrYGgQa2BqwGgQasBq0GgQbXBr4GcQexBwUIcQcFCN0HjgY1B4EGjgZPBzUHHwfdB6wHHwdxB90HlgZzB08HlgZPB44GpgasB5UHpgYfB6wHmgZzB5YGmgaVB3MHmgamBpUHqQXKBj0HqQWyBroGqQW6BsMGqQXDBsoGqAWyBqkFqAWtBrIGwQWBBq0GwQWtBqgFwAWBBsEFZgSoBUoEZgTBBagFqAXUA+kDqAXpAwIEqAUCBB0EqAUdBDMEqAUzBEoERQRaBFMESQRlBGIEWARGBFQEaARGBFgENQQtBBcENQRFBC0ENQRaBEUENQRgBFoE/QP4A+QD/QMXBPgD/QM1BBcEOQQwBEkEOQQcBDAEOQRgBDUEOQRJBGIEOQRiBGAExQP9A+QDxQO7A0YDxQPkA7sDAQT7AxwEAQTnA/sDAQQ1BP0DAQQcBDkEAQQ5BDUE8ALFA0YD8ALhAq0C8AJGA+ECygPDA+cDygNdA8MDygP9A8UDygPnAwEEygMBBP0DbwLwAq0CbwJqAi0CbwKtAmoC8gL0Al0D8gK1AvQC8gLFA/AC8gLKA8UD8gJdA8oDCwJvAi0CCwIGAvEBCwItAgYCcQJ8ArUCcQI6AnwCcQLwAm8CcQLyAvACcQK1AvIC1gELAvEB1gHPAbQB1gHxAc8BCQJxAm8CCQITAjoCCQL2ARMCCQJvAgsCCQI6AnECngHWAbQBngGYAXYBngG0AZgB0gH2AQkC0gELAtYB0gEJAgsC0gHeAfYB0gG5Ad4BZQGeAXYBZQFoAVABZQF2AWgBlAHWAZ4BlAGlAbkBlAF5AaUBlAHSAdYBlAG5AdIBPAFlAVABPAFAASoBPAFQAUABYQFtAXkBYQFUAW0BYQGeAWUBYQGUAZ4BYQF5AZQBFQE8ASoBFQEcAQsBFQEqARwBNgFUAWEBNgFDAVQBNgEmAUMBNgFlATwBNgFhAWUB/QAFAQwB/QALAQUB/QAVAQsBEAEmATYBEAEXASYBEAEBARcBEAE2ATwBEAE8ARUBGQH9AAwBGQEdASsBGQEMAR0B+wAVAf0A+wAQARUB+wABARAB+wD2AAEB+wD5APYAPQEZASsBPQFBAVEBPQErAUEBEQH5APsAEQEHAfkAEQEfAQcBEQH7AP0AEQH9ABkBawE9AVEBawFpAXcBawFRAWkBNwEZAT0BNwE9AWsBNwEfAREBNwERARkBNwEvAR8BNwFHAS8BoAFrAXcBoAGZAbUBoAF3AZkBYwE3AWsBYwFHATcBYwFbAUcBYwFxAVsB2gGgAbUB2gHQAfIB2gG1AdABmwFrAaABmwFjAWsBmwGGAXEBmwGqAYYBmwG9AaoBmwFxAWMBDwLaAfIBDwIHAi4CDwLyAQcC2AHmAb0B2AH8AeYB2AG9AZsB2AGbAaAB2AGgAdoBdAIPAi4CdAJrAq4CdAIuAmsCDQIXAvwBDQJOAhcCDQLYAdoBDQIPAnQCDQLaAQ8CDQL8AdgB9gLiAkcD9gKuAuIC9gJ0Aq4CdgKNAk4CdgLJAo0CdgJOAg0CdgINAnQCyAP2AkcDyAO8A+UDyANHA7wD+AJ2AnQC+AJTAwgD+AJ0AvYC+ALJAnYC+AIIA8kC/wPIA+UD/wP5AxgE/wPlA/kD0gP2AsgD0gPpA9QD0gPIA/8D0gPUA4YD0gOGA1MD0gNTA/gC0gP4AvYCNwRoBFwENwRcBF4ENwRGBGgENwT/AxgENwQuBEYENwQYBC4EBATSA/8DBAQCBOkDBAQdBAIEBAT/AzcEBATpA9IDOwReBGYEOwQzBB0EOwRKBDMEOwRmBEoEOwQEBDcEOwQ3BF4EOwQdBAQEVARGBC4E4gK8A0cDmwSPBIEEmwSBBHIEBwJrAi4CgASOBJoEcQSaBKMEcQSjBJsEcQRyBFQEcQSABJoEcQSbBHIEmQHQAbUBdwHQAZkBFwRTBHEEFwQtBEUEFwRFBFME5AMuBBgE5AMXBHEE5AMYBPkD5AP4AxcE5ANUBC4E5ANxBFQEQQF3AWkBQQFpAVEBRgP5A+UDRgPlA7wDRgO7A+QDRgO8A+ICRgPkA/kDHQFBASsBBQEdAQwBagLiAq4CagKuAmsCagKtAuECagLhAkYDagJGA+ICHAEFAQsBBgJqAmsCBgItAmoCBgJrAgcCzwHxAQYCUAEFARwBUAEcASoBUAEqAUABtAEHAvIBtAHyAdABtAEGAgcCtAHPAQYCaAEdAQUBaAFBAR0BaAEFAVABdgHQAXcBdgF3AUEBdgGYAbQBdgFBAWgBdgG0AdAByQIIAwkDjQLJAgkDTgIJA7ABTgKNAgkDFwJOArAB/AEXArABrwG9AeYBrwHmAfwBrwH8AbABSQRVBWUEqgGvAYoBqgG9Aa8BqgGKAXsBMARVBUkEhgF7AXMBhgFzAW8BhgFvAV8BhgGqAXsBVQGGAV8BHARVBTAEcQFVAUsBcQFLATkBcQGGAVUBLQFxATkBIwFxAS0B+wNVBRwEEwFbAXEBEwFxASMBAwFbARMB9wBbAQMB5wNVBfsD8wBbAfcA8ABbAfMA8ABHAVsB7gBHAfAALwFHAe4AHwEvAe4ABwEfAe4A+QAHAe4A9gD5AO4A7QDnA8MD7QDDA10D7QBdA/QC7QD0ArUC7QC1AnwC7QB8AjoC7QA6AhMC7QATAvYB7QD2Ad4B7QDeAbkB7QC5AaUB7QClAXkB7QB5AW0B7QBtAVQB7QBUAUMB7QBDASYB7QAmARcB7QAXAQEB7QBVBecDBgVVBQUFCgVVBQYF/wQFBVUFDwVVBQoF8wT/BFUFEwVVBQ8F6gTzBFUFFwVVBRMFGwVVBRcFzwRVBe0AzwTqBFUFIwVVBRsFQgTPBO0ACQRCBO0AyATABLsEyAS7BLUE0QTIBLUEegPdAwkEegMJBO0A+wJ6A+0AyAL7Au0AqQLIAu0AmQKpAu0AiwKZAu0A3AMJBN0DewKLAu0AZgJ7Au0AXgJmAu0AfATRBLUEfATcBN4EfATeBNoEfATaBNUEfATVBNEEfAS1BLEEfASxBKkEfASpBIoEfASKBH0EVgJeAu0AawOEA34D1ATcBHwEWwPTA7UDWwO1A4QDWwOEA2sDUgPcA9MDUgPTA1sDTAPcA1IDSwPcA0wDSwMIBNwDtAS4BMUEqwS0BMUEqwTFBM4EoQSrBM4EhgShBM4EhgTOBNQESgMIBEsDbASGBNQEbATUBHwEKgRsBHwEVgMIBEoDHwQqBHwEaQMIBFYDBQQfBHwEBQR8BAgEdAMIBGkD7AMFBAgEfQMIBHQD3wPsAwgE1wPfAwgEgwMIBH0DvgPXAwgEsgMIBIMDsgO+AwgEVAUjBSUFVAUlBS0FVAUtBTAFVAUwBSwFVAUsBSQFVAUkBSAFVAUgBRkFVAUZBRUFVAUVBREFVAURBQ0FVAUNBQkFVAVVBSMF7ABWAu0A7ACIAnoC7AB6AmMC7ABjAlwC7ABcAlQC7ABUAkkC7ABJAj8C7ADnArkC7AA/AjkC7AC5AqAC7AA5AjEC7ACgApMC7AAxAioC7ACTAogC7ABLAlYC7ABCAksC7AA8AkIC7AAvAjwC7AAqAi8CLwQJBQMFLwRUBQkFGwQDBQAFGwQvBAMFSARUBS8E+gMABfYE+gMbBAAFZARUBUgE5gP2BO0E5gP6A/YEwQPtBOMEwQPmA+0EXAPjBJYEXAPBA+ME8wKWBDIE8wJcA5YEtALzAjIEeQK0AjIEeQIyBMIDOAJ5AsIDOALCA+cCOALnAuwAEgI4AuwA9QESAuwA3QH1AewAuAHdAewApAG4AewAeAGkAewAbAF4AewAUwFsAewAQgFTAewAJQFCAewAFgElAewAAAEWAewArgH7AeUBrgHlAbwBrgG8AakBiQGuAakB6wD4APUA6wBGAS4B6wAuAR4B6wAeAQYB6wAGAfgA7wBGAesA7wBaAUYBegGJAakBegGpAYUB8gBaAe8AcgF6AYUB9ABaAfIAbgFyAYUBAgFaAfQAXgFuAYUBEgFaAQIBUgFeAYUBUgGFAXABIgFaARIBIgFwAVoBSgFSAXABLAFwASIBOAFKAXABOAFwASwBBgMHA8cCBgPHAowCBgOMAk0CrQEGA00CrQH7Aa4BrQFNAhYCrQEWAvsB7gDtAPYA9gDtAAEB7ADrAPUA7AD1AAABCAQJBNwDQwRZBFEETQRjBGEEVwREBFIEZwREBFcENAQrBBUENARDBCsENARZBEMENARfBFkE/AP2A+ID/AMVBPYD/AM0BBUEOARNBGEEOAQ8BE0EOAQgBDwEOARhBF8EOARfBDQExAP8A+IDxAO5A0QDxAPiA7kDAAQ0BPwDAAQKBCAEAATtAwoEAAQ4BDQEAAQgBDgE7wLEA0QD7wLfAqsC7wJEA98CyQPtAwAEyQMABPwDyQNoA7QDyQO0A9gDyQPYA+0DyQP8A8QDbgLvAqsCbgJoAisCbgKrAmgC8QLHAgcD8QLJA8QD8QJoA8kD8QIHA2gD8QLEA+8CCgJuAisCCgIEAu8BCgIrAgQCcAKMAscCcAJNAowCcALxAu8CcALHAvECcALvAm4C1QEKAu8B1QHNAbIB1QHvAc0BCAIWAk0CCAL7ARYCCAJNAnACCAJwAm4CCAJuAgoCnQHVAbIBnQGWAXQBnQGyAZYB0QHlAfsB0QG8AeUB0QEKAtUB0QEIAgoC0QH7AQgCZAGdAXQBZAFmAU4BZAF0AWYBkwGpAbwBkwGFAakBkwFwAYUBkwG8AdEBkwHVAZ0BkwHRAdUBOgFkAU4BOgE+ASgBOgFOAT4BYAGTAZ0BYAFaAXABYAFGAVoBYAGdAWQBYAFwAZMBFAEaAQkBFAEoARoBFAE6ASgBNAE6ARQBNAFgAWQBNAEuAUYBNAEeAS4BNAFGAWABNAFkAToB/AAUAQkB/AAEAQoB/AAJAQQBDgEeATQBDgEGAR4BDgH4AAYBDgE0ARQBGAEbASkBGAEKARsBGAH8AAoB+gAUAfwA+gAOARQB+gD4AA4B+gD8ABgB+gD1APgA+gAAAfUAOwEYASkBOwE/AU8BOwEpAT8BDwEWAQABDwElARYBDwEAAfoADwH6ABgBagE7AU8BagFnAXUBagFPAWcBNQElAQ8BNQEYATsBNQFCASUBNQFTAUIBNQEPARgBnwFqAXUBnwGXAbMBnwF1AZcBYgFsAVMBYgF4AWwBYgE1ATsBYgFTATUBYgFqAZ8BYgE7AWoB2QGfAbMB2QHOAfAB2QGzAc4BmgF4AWIBmgGkAXgBmgG4AaQBmgFiAZ8BDgLZAfABDgIFAiwCDgLwAQUC1wGaAZ8B1wHdAbgB1wH1Ad0B1wHZAQ4C1wGfAdkB1wG4AZoBcwJpAqwCcwIsAmkCcwIOAiwCDAL1AdcBDAISAvUBDAI4AhICDALXAQ4C9QLgAkUD9QKsAuAC9QJzAqwCdQJzAvUCdQJ5AjgCdQK0AnkCdQIMAg4CdQI4AgwCdQIOAnMCxwO6A+MDxwNFA7oDxwP1AkUD9wLzArQC9wJcA/MC9wK0AnUC9wJ1AvUC/gPHA+MD/gP3AxYE/gPjA/cD0QP1AscD0QNcA/cC0QPBA1wD0QPmA8ED0QP3AvUCNgRnBFsENgRbBF0ENgT+AxYENgREBGcENgQsBEQENgQWBCwEAwTRA8cDAwTHA/4DAwTmA9EDAwT6A+YDAwQbBPoDOgRdBGQEOgT+AzYEOgQ2BF0EOgQvBBsEOgRIBC8EOgQbBAMEOgRkBEgEOgQDBP4D9wMsBBYEUgREBCwERQPjA7oDjQR/BHAEjQRwBFIErAJFA+ACogSZBI0EzgEFAvABUQRvBH4EUQR+BIwEUQSMBJgEUQSYBKIEUQRSBCwEUQSiBI0EUQSNBFIEFQQrBEMEFQRDBFEEZwHOAbMBZwGzAZcBZwGXAXUB9gMVBFEEuQNRBCwEuQP2A1EEuQPiA/YDuQMsBPcDKQFnAU8BKQFPAT8B3wL3A+MD3wK5A/cD3wJEA7kDqwLfAuMDqwLjA0UDqwJFA6wCBAEpARsBBAEbAQoBKwKsAmkCKwJpAiwCKwKrAqwCKwJoAqsC7wEEAisCTgEoAT4BsgHvASsCsgErAiwCsgHNAe8BZgEpAQQBZgFnASkBZgEEAQkBZgEJARoBZgEaASgBZgEoAU4BlgEFAs4BlgEsAgUClgGyASwCdAHOAWcBdAGWAc4BdAFnAWYBGgwbDA4MXQsODA8MOAozCycLWgo3CzMLWgozCzgKIAonC68KIAo4CicLfwpPCzcLfwo3C1oK7wmvCmAK7wkgCq8KmQpPC38KmQpdC08LxwnvCWAKxwlgChsKtQpdC5kKignHCRsKPAkbCsUJKwk8CcUJUAkbCjwJIAkrCcUJIAnFCXIJVwkbClAJVwmKCRsKFwkgCXIJWQmKCVcJDgkXCXIJYgmKCVkJAwlyCQgJAwkOCXIJ2QpdC7UKZAmKCWIJ9ggDCQgJ8Aj2CAgJ2AjwCAgJ2AgICcII7wpdC9kK0gjYCMIIxwjCCFkIxwjSCMIIvAjHCFkI9wpdC+8Ksgi8CFkIqQhZCAYIqQiyCFkIngipCAYI9gpdC/cKjQgGCLAHjQieCAYIegiNCLAHcwh6CLAH5wrrCtEK9QrrCucKAQvrCvUKCQv2CusKCQvrCgELDwtdC/YKDwv2CgkLGQtdCw8LJAtdCxkLQQhmCGwIQQhsCG8IQQhvCHMIQQhzCLAHIwtdCyQLIwsODF0LHQsODCMLFQsaDA4MFQsODB0LDQsaDBULBAiwB3AHBAhBCLAHAwsaDA0L3AdwBx4H3AcECHAHqwfcBx4HqwceB6UGlAerB6UGmQaUB6UGIgpzCmsKIgprClgKIgpYClIKIgpSCkMKcgeUB5kGlQZyB5kGlQZOB3IHjQZOB5UGjQY0B04HkQoaDAMLkQpzCiIKkQoiCvcJkQr3CdMJkQoDC/0KkQr9Cu0KkQrtCtsKkQrbCsUKkQrFCqkKkQqpCpsKkQqbCpMKkQqTCocKkQqHCnMKgAY0B40GgAb3BhoHgAYaBzQHNgqRCtMJNgrTCZQJ3gb3BoAG1QbeBoAG6wk2CpQJ6wmUCXAJ1AbVBoAGkglwCSgJkgnrCXAJ6gb7BuEG0wbqBuEGywbTBuEGxAbLBuEGxAbhBtQGvQbEBtQGvQbUBoAGegepB4wHtQa9BoAGOAkoCf4IOAmSCSgJdQepB3oHqwa1BoAGYQepB3UHqgarBoAGWQepB2EH7gg4Cf4I7gj+CMsIkQjuCMsIkQjLCKEIOQiRCKEIOQihCFsI4Ac5CFsI4AdbCDcIlgfgBzcIlgc3CPwHPAepB1kHPAf8B9MHPAfTB6kHPAdZB0YHPAdGBzoHPAc6BzIHPAcyByMHPAeWB/wHPAcjBwcHPAcHB/IGPAfyBuAGPAfgBtAGPAfQBskGvgWABr8FvgWqBoAGpwWxBqoGpwWqBr4FpgXJBsIGpgXCBrkGpgW5BrEGpgU8B8kGpgWxBqcFTQSnBWME2AOnBe0D7QOnBQoECgSnBSAEIASnBTwEPASnBU0EvgVjBKcFgAZ6BsIFgAbCBb8FhwbDBcIFhwbCBXoGkwbDBYcGlwbDBZMGowbDBZcGEgfDBaMGagfDBRIHrgfDBWoHAgjDBa4HVwjDBQIICgxTC2ELCwx0CckJCwzJCR4KCwweCmIKCwxiCrsKCwy7CikLCwwpCzULCww1CzkLCww5C1MLCwxTCwoMCwzDBcAIwAjDBVcICwzACAoJCwwKCXQJDwwXDAsMDwwLDAoMFgwPDA4MFgwXDA8MmwwxDTINbAxtDBcMFgybDGwMFgxsDBcMFgwxDZsMtgVoDGkMtgVpDLcFGgbEBSgGKQYaBigG/AXEBRoG8AXEBfwF4gXEBfAF2gXFBcQF2gXEBeIF1gXFBdoF1AXFBdYFoQulC6YLoguhC6YL0gunC6ML0gvMC9oL0guuC8wL0gujC64L0gu6C6cL0gvUC7oL0gvgC9QL7AvqC/AL7AvaC+oL7AvuC+AL7Av0C+4L7AvgC9IL7AvSC9oL+AvyC/YL+AvwC/IL+Av7C/QL+Av+C/sL+AvsC/AL+Av0C+wL/Av5C/UL/Av2C/kL/Av/C/4L/Av9C/8L/Av4C/YL/Av+C/gL9wvxC+8L9wv1C/EL9wv6C/0L9wvzC/oL9wv9C/wL9wv8C/UL6wvpC9kL6wvvC+kL6wvtC/ML6wvfC+0L6wv3C+8L6wvzC/cL0QutC6IL0QvLC60L0QvZC8sL0QuiC6YL0QvTC98L0Qu5C9ML0QumC7kL0QvfC+sL0QvrC9kLmwydDHQMbAybDHQMIQykBaUFIAykBSEMtwOzA4cDxgOwA6QFxgOHA7ADxgO3A4cDdQykBSAMngx1DCAMBQ2eDAYNowXGA6QFowWkBXUMdAyjBXUMHwyiBaMFHwyjBXQMnQwfDHQMHgyiBR8MAw2dDAQNIAwGDZ4MAw0fDJ0MnAxvDHUMnAx1DJ4Mpw03DTMNBQ2cDJ4MBQ0zDZwMBQ2nDTMN0Q0FDQoN0Q2nDQUN2A3RDQoNIA0oDRwNIA0cDRsNOA0oDSANNA0gDR8NNA04DSANNw00DTMNNw04DTQNBg0fDQ0NHAwGDSAMHAw0DQYNGQwcDBEMGQw0DRwMNA0fDQYNXgtiCw0MXgsNDBAMPAs4CzQLPAtQCzgLPAteC1ALQgtiC14LQgteCzwLQgtUC2ILQgs6C1QLQgs2CzoLLAs8CzQLLAsoC7AKLAs0CygLMgsqCzYLMgu8CioLMgs8CywLMgs2C0ILMgtCCzwLegphChwKegqwCmEKegosC7AKfApjCrwKfAofCmMKfAosC3oKfAoyCywLfAq8CjIL5Al6ChwK5AnGCXMJ5AkcCsYJ5gnKCR8K5gl1CcoJ5gkfCnwK5gl8CnoK5gl6CuQJMgkJCcMIMglzCQkJMgnkCXMJNAkLCXUJNAnBCAsJNAnkCTIJNAl1CeYJNAnmCeQJmQjDCFoImQgyCcMIlwjBCDQJlwg0CTIJlwhYCMEIlwgyCZkI6QcHCLEH6QdaCAcI6QeZCFoI5wdYCJcI5weZCOkH5weXCJkI5wcDCFgI5wevBwMIWAdxBx8HWAexB3EHWAfpB7EHUwevB+cHUwdrB68HUwcTB2sHUwfpB1gHUwfnB+kHogamBpoGogZTB1gHogYfB6YGogZYBx8HnAZTB6IGnAakBhMHnAaYBqQGnAYTB1MHkgaOBoEGkgaWBo4GkgaaBpYGkgaiBpoGkAaBBnsGkAacBqIGkAaYBpwGkAaiBpIGkAaUBpgGkAaIBpQGkAZ7BogGkAaSBoEGmAekB40HkweYB40Hdwd7B3YHdweNB3sHdweTB40HYAdiB1oHYAd2B2IHYAd3B3YHVAdaB0cHVAdgB1oHQwdHBzsHQwdUB0cHNgc7BzMHNgdDBzsHLgczByQHLgc2BzMHIAckBwgHIAcuByQHBgcgBwgH9AYIB/MG9AYGBwgH5wbzBuMG5wb0BvMG2gbnBuMG2gbjBtEGzwbaBtEGzwbRBsoGyAbPBsoGyAbKBsMGwQbIBsMGuwbDBroGuwbBBsMGswa6BrIGswa7BroGqQayBq0GqQazBrIGpwatBqwGpwapBq0GsAasBrYGsAanBqwGuAa2Br4GuAawBrYGxgbFBswGxga+BsUGxga4Br4G0gbYBusG0gbMBtgG0gbGBswG+QbrBvwG+QbSBusGKQf5BvwG3wekB8AH3wfAB+UH3wflBwkINggJCDwINgg8CFYINgjfBwkIjAg2CFYIjAhWCJAIjAiQCL8I2wekB98H4Qi/CN8I4QjfCA0J4QiMCL8IMwjbB98HMwjfBzYIPwkNCTsJPwk7CXcJPwnhCA0Jigg2CIwIiggzCDYI2QeNB6QH2QekB9sHlwl3CZEJlwmRCcQJlwk/CXcJ5QiKCIwI5QiMCOEIMQjbBzMIMQjZB9sH7gnECeoJ7gnqCQsK7gkLCikK7gmXCcQJQQnlCOEIQQnhCD8JiAgzCIoIiAgxCDMI1weNB9kHmglBCT8Jmgk/CZcJ5wiICIoI5wiKCOUIKwjXB9kHKwjZBzEI8gmaCZcJ8gmXCe4J8gnuCSkKQwnnCOUIQwnlCEEJhggrCDEIhggxCIgI0geNB9cHnAlDCUEJnAlBCZoJ6QiICOcI6QiGCIgIKQjSB9cHKQjXBysI9AmaCfIJ9AkpCkQK9AnyCSkK9AmcCZoJRQnnCEMJRQnpCOcIhAgrCIYIhAgpCCsIzAeqB40HzAfUB6oHzAf9B9QHzAeNB9IHoglFCUMJoglDCZwJ6wiECIYI6wiGCOkIJwg4CP0HJwhcCDgIJwjSBykIJwjMB9IHJwj9B8wH9gn0CUQK9gmcCfQJ9gmiCZwJRwnpCEUJRwnrCOkIgggpCIQIggiiCFwIggjMCKIIgghcCCcIgggnCCkIpAlFCaIJpAlHCUUJ7Qj/CMwI7QiECOsI7QjMCIII7QiCCIQI7QjrCEcJ+wmkCaIJ+wn2CUQK+wmiCfYJTQkpCf8ITQlxCSkJTQn/CO0ITQntCEcJpgmVCXEJpgnUCZUJpglxCU0JpglHCaQJpglNCUcJAQr4CdQJAQojCvgJAQpECiMKAQr7CUQKAQrUCaYJAQqkCfsJAQqmCaQJ1ArSCugK1AqmCtIK/Ar6CgIL/AroCvoK/ArUCugKCAsKCxALCAsCCwoLCAv8CgILFAsQCxoLFAsICxALHAsaCyULHAsUCxoLIAslCyYLIAscCyULIgsmCx4LIgsgCyYLGAseCxYLGAsiCx4LEgsWCw4LEgsYCxYLDAsSCw4LBgsMCw4LBgsOCwQLAAsGCwQLAAsEC/4K9Ar+Cu4K9AoAC/4K5AruCtwK5Ar0Cu4K1grcCsYK1grkCtwKyArWCsYKrgrGCqoKrgrICsYKoAqqCpwKoAquCqoKmAqcCpQKmAqgCpwKigqUCogKigqYCpQKdgqICnQKdgqKCogKbgpsClkKbgp0CmwKbgp2CnQKVwpTCkQKVwpZClMKVwpuClkKOwpXCkQKNQo7CkQKKQo1CkQKygrCCsEKygq4CsIKygqmCrgKxAq0CqQKxArBCrQKxArKCsEKngqWCoQKngqkCpYKngrECqQKzgqmCsoKeAqECmoKeAqeCoQKzArKCsQKzArOCsoKQgpNCjMKQgpqCk0KQgp4CmoKogrMCsQKogrECp4K2ArSCqYK2AqmCs4KAwoPCukJAwozCg8KAwpCCjMKfgqiCp4KfgqeCngK0ArOCswK0ArYCs4KsAmJCWsJsAnCCYkJsAnpCcIJsAkDCukJRgp4CkIKRgp+CngKqArMCqIKqArQCswK4ArSCtgKBQpGCkIKBQpCCgMKggqiCn4KggqoCqIK3grgCtgK3grYCtAKswkFCgMKswmwCWsJswkDCrAJSAqCCn4KSAp+CkYKrArQCqgKrAreCtAK5grSCuAK5grgCt4KBwpGCgUKBwpICkYKhgqoCoIKhgqsCqgK4grmCt4KtgmzCWsJtglrCWUJtgkFCrMJtgkHCgUKSwqGCoIKSwqCCkgKsgreCqwKsgriCt4K8grsCtIK8gr5CuwK8gr4CvkK8grSCuYKCQpLCkgKCQpICgcKjAqsCoYKjAqyCqwK6grwCvgK6graCvAK6gr4CvIK6grmCuIK6gryCuYKuAkJCgcKuAkHCrYJuAm2CWUJUQqGCksKUQqMCoYKugq2CtoKugqaCrYKugriCrIKugrqCuIKugraCuoKDQpLCgkKDQpRCksKkAqACpoKkAqaCroKkAqyCowKkAqMClEKkAq6CrIKugm4CWUJugkJCrgJugkNCgkKVQpbCoAKVQo5ClsKVQqACpAKVQqQClEKEQohCjkKEQrwCSEKEQpRCg0KEQo5ClUKEQpVClEKvAnICfAJvAmLCcgJvAllCYsJvAnwCREKvAm6CWUJvAkNCroJvAkRCg0KYwhiCGcIZAhnCG0IZAhjCGcIbghtCHAIbghkCG0IdQh0CHsIdQhwCHQIdQhuCHAIfAh7CI4IfAh1CHsIlQiOCJ8IlQh8CI4IowifCKoIowiVCJ8IsAiqCLMIsAijCKoItgizCL0ItgiwCLMIxAi9CMgIxAi2CL0IyQjECMgI0QjJCMgI0QjICNMI1gjRCNMI1gjTCNkI4wjWCNkI4wjZCPEI9AjjCPEI9AjxCPcI+Qj0CPcI+Qj3CAQJAgn5CAQJBwkCCQQJBwkECQ8JFQkHCQ8JFQkPCRgJGgkVCRgJGgkYCSEJJwkaCSEJJwkhCSwJNgksCT0JNgknCSwJTwk9CVEJTwk2CT0JVQlYCVoJVQlRCVgJVQlPCVEJXQlaCWMJXQlVCVoJZwljCWUJZwldCWMJaQlnCWUJawlpCWUJHAhiCEQIHAhECAsIHAgLCOQHygfkB74Hyge+B5oHygccCOQHiweaB4EHiweBB2QHiwfKB5oHGghiCBwIVgdkB0sHVgeLB2QHyAcaCBwIyAccCMoHMQdLBzkHMQc5BysHMQdWB0sHiAfIB8oHiAfKB4sHFwhnCGIIFwhiCBoICgcrBxkHCgcZBw0HCgcxBysHUQeLB1YHUQeIB4sHxgcXCBoIxgcaCMgHBQcNBw4HBQcOBxcHBQcXBykHBQcKBw0HLQdWBzEHLQdRB1YHhgfIB4gHhgfGB8gHFQhnCBcIFQgXCMYHAwctBzEHAwcxBwoHTQeGB4gHTQeIB1EHxAcVCMYHAAcDBwoHAAcFBykHAAcKBwUHJwdRBy0HJwdNB1EHgwfGB4YHgwfEB8YHEwhnCBUI/gYnBy0H/gYtBwMHSQeDB4YHSQeGB00HwgcVCMQHwgcTCBUI9gYpB/wG9gb+BgMH9gYDBwAH9gYABykHIgdNBycHIgdJB00HfQfCB8QHfQfEB4MHEQhCCGcIEQgFCEIIEQjdBwUIEQhnCBMI8QYnB/4G8QYiBycHRQeDB0kHRQd9B4MHvAesB90HvAeVB6wHvAfdBxEIvAcTCMIHvAcRCBMI7wb2BvwG7wbxBv4G7wb+BvYGHQdJByIHHQdFB0kHeQdzB5UHeQdPB3MHeQe8B8IHeQfCB30HeQeVB7wH7QYdByIH7QYiB/EGPwc1B08HPwd5B30HPwd9B0UHPwdPB3kH6QbvBvwG6QbxBu8G6QbtBvEGFQcbBzUHFQf4BhsHFQdFBx0HFQc1Bz8HFQc/B0UH5QbfBvgG5QbWBt8G5QYdB+0G5QYVBx0H5Qb4BhUH3QbXBtYG3QbiBtcG3Qb8BuIG3QbpBvwG3QbWBuUG3QbtBukG3QblBu0GsgsjDLQLsgsdDCMM4QmyC7QJmAm0CbILggmYCbIL+QmyC+EJeQmCCbILHQqyC/kJWwl5CbILQAqyCx0KZAqyC0AKkgodDLILkgqyC2QKIQY9B4QHIQaEB7oHIQa6B+oHIQbqBx0IIQYdCEUIIQZFCFQIIQZUCHYIIQYdBqEFqQUhBqEFqQU9ByEGIQbXCLIL1wj1CLIL9QgFCbILBQkbCbILGwk3CbILNwlbCbILIQbKCNcIIQa1CMoIIQagCLUIIQZ2CKAInwWbBZoFoQWbBZ8FngWhBZ8FpQWhBZ4FqQWhBaUFqAWlBaQFqAWpBaUF1AOoBaQF1AOkBbADJwwqDCsMIwwmDCcMIwwnDCsMIQwmDCMMHAwgDCEMHQwcDCEMHQwhDCMMhAc9B5cHugeXB+EHugeEB5cH6gfhBzoI6ge6B+EHHQjqBzoIRQg6CJIIRQgdCDoIVAhFCJIIdghUCJIIoAh2CJIItQiSCO8ItQigCJIIygi1CO8I1wjKCO8I9QjXCO8IBQn1CO8IGwnvCDkJGwkFCe8INwkbCTkJWwk3CTkJeQlbCTkJggk5CZMJggl5CTkJmAmCCZMJtAmYCZMJ4QmTCewJ4Qm0CZMJ+QnhCewJHQr5CewJQAodCuwJQArsCTcKZApACjcKkgpkCjcKhgPUA7ADUwOwA0ADUwOGA7ADCANTA0ADeANhA3cDQANgA2EDVQNAA2EDVQNhA3gDCQMIA0ADCQNAA1UDsAFVA6IBsAEJA1UDjQGiAY4BrwGwAaIBrwGiAY0BXQGNAUkBigGvAV0BrwGNAV0BewGKAV0BewFdAU0BcwFNAUUBcwFFATEBcwF7AU0BbwExASEBbwFzATEBXwEhAf8AXwFvASEBVQH/AOkAVQFfAf8ASwHpAOYASwFVAekAOQHmAOAAOQFLAeYALQHgAMgALQE5AeAAIwHIAJkAIwEtAcgAEwGZAJMAEwEjAZkAAwGTAJEAAwETAZMA9wCRAI4A9wADAZEA8wD3AI4A8ACOAIsA8ADzAI4A7gCLAIkA7gDwAIsAvwC5AOwAtgDrAOwAtgDsALkAxgC/AOwAswDrALYAqwDrALMAzwDGAOwAqQDrAKsAywDPAOwApgDrAKkA3ADLAOwAowCEAOsAowDrAKYA2ADcAOwA0ADYAOwAmgCEAKMA0QDQAOwA0gDRAOwA0wDSAOwA2QDTAOwA3QDZAOwAzADdAOwAwQDMAOwAvQDBAOwAhQCEAJoAuwC9AOwAugC7AOwAsgC6AOwAsACyAOwA7QCwAOwAwAC3AO0AtQDtALcAxQDAAO0AsQCsALAAsQCwAO0AsQDtALUAwgDFAO0AzQDCAO0AqACqAKwAqACsALEAyQDNAO0ApQCnAKoApQCqAKgAogCfAKcAogCnAKUA2gDJAO0AoACcAJ8AoACfAKIA1gDaAO0AnQCGAJwAnQCcAKAA1ADWAO0A1QDUAO0A1wDVAO0A2wDXAO0AygDbAO0AzgDKAO0AwwDOAO0AxADDAO0AvgDEAO0AhwCGAJ0AuAC+AO0A7gC4AO0A7gC0ALgA7gCvALQA7gCtAK8A7gCkAK0A7gChAKQAiQCeAKEAiQCbAJ4AiQCIAJsAiQChAO4AXAGJAXoBTAF6AXIBTAFcAXoBRAFMAXIBMAFyAW4BMAFEAXIBIAFuAV4BIAEwAW4B/gBeAVIB/gAgAV4B6ABSAUoB6AD+AFIB5QBKATgB5QDoAEoB3wA4ASwB3wDlADgBxwAsASIBxwDfACwBmAAiARIBmADHACIBkgASAQIBkgCYABIBkAACAfQAkACSAAIBjQD0APIAjQDyAO8AjQCQAPQAigDvAOsAigCNAO8AhACKAOsAXAFIAYwBrgGJAVwBjAGuAVwBoQGMAYsBrgGMAaEBrQGuAaEBoQEGA60BoQFUAwYDXgNUA3UDXgN1A3YDTQNeA18DTQNUA14DBgNUA00DBwMGA00DMQI0AikCMQIpAioCSQJMAkECSQJBAj8CXAJkAlkCYwJ4AmQCYwJkAlwCegKGAngCegJ4AmMCiAKGAnoCNgJBAjQCNgI0AjECNgI/AkECNwI5Aj8CNwIxAjkCNwI/AjYCNwI2AjECUgJZAkwCUgJMAkkCUgJcAlkCUwJUAlwCUwJJAlQCUwJSAkkCUwJcAlICVgJVAl0CVgJPAlUCVgJdAl4CSwJPAlYCPAI1Aj4CKQIwAi8CKgIpAi8CQwJHAk8CQwI+AkcCQwJPAksCRAJLAkICRAJCAjwCRAI+AkMCRAI8Aj4CRAJDAksCMgIwAjUCMgIvAjACMwI8Ai8CMwIvAjICMwIyAjUCMwI1AjwCegPbA90DegMgA9sDqQK+AsgCewJ3AocCZgJlAncCZgJ3AnsCXgJdAmUCXgJlAmYC/QLZAiAD/QK+AtkC/QIgA3oD/QLIAr4C/gL7AsgC/gJ6A/sC/gLIAv0C/gL9AnoDmwKnAr4CmwKXAqcCmwKHApcCnAKLAnsCnAKZAosCnAKpApkCnAK+AqkCnAKHApsCnAJ7AocCnAKbAr4C2wPaA9wD2wPcA90DgQOqA3sDtgO4A6oDtgPWA7gDtgPaA9YDtgPcA9oDtgPTA9wDtgOqA4EDcgN7A2oDcgOBA3sDbQNqA2sDbQNzA4EDbQNyA2oDbQOBA3IDbgNrA34DbgNtA2sDbgNzA20DgAN+A4QDgANzA24DgANuA34DoQO1A9MDoQOEA7UDoQPTA7YDoQO2A4EDoQOBA3MDoQOAA4QDoQNzA4ADUANJA0sDUANPA0kDUANRA08DUANMA1IDUANLA0wDWQNYA1EDWQNqA1gDWQNrA2oDWQNbA2sDWQNSA1sDWQNRA1ADWQNQA1IDSQNIA0oDSQNKA0sDsgOFA7EDgwOCA4UDgwOFA7IDSgNIA04DSgNOA1YDeQN8A4IDeQNsA3wDeQN0A2kDeQN9A3QDeQODA30DeQOCA4MDeQNpA2wDVwNaA2wDVwNOA1oDVwNpA1YDVwNsA2kDVwNWA04DBQQeBB8EsgOxA70DsgO9A74D8QPwAx4E8QPeA/AD8QPsA98D8QMFBOwD8QMeBAUE2QPVA94D2QO9A9UD2QPXA74D2QPfA9cD2QPxA98D2QO+A70D2QPeA/EDHgQpBCoEHgQqBB8EtAS3BLgEtASuBLcEpwSgBK4EpwSHBKAEpwSuBLQEqAShBIYEqASrBKEEqAS0BKsEqASnBLQEagRtBIcEagRPBG0EagQpBE8EagSHBKcEawQqBCkEawRsBCoEawSGBGwEawSnBKgEawQpBGoEawRqBKcEawSoBIYE3ATdBN4E2ATXBN0E2ATTBNcE2ATcBNQE2ATdBNwEygTLBNMEygTHBMsEygS/BMcEygTOBMUEygTUBM4EygTYBNQEygTTBNgEvAS3BL8EvAS4BLcEvATFBLgEvAS/BMoEvATKBMUEwAS6BLsEwATBBLoE0ATJBMEE0ATSBMkE0ATWBNIE0ATRBNUE0ATIBNEE0ATABMgE0ATBBMAE2QTbBNYE2QTdBNsE2QTeBN0E2QTaBN4E2QTVBNoE2QTWBNAE2QTQBNUElwR7BH0ElwSLBHsElwSmBIsElwSKBKkElwR9BIoEswSwBKYEswS2BLAEswS6BLYEswS7BLoEswS1BLsEswSxBLUEswSpBLEEswSmBJcEswSXBKkEewR6BHwEewR8BH0ECAR8BHoEBgQIBHoEBgQHBAkEBgQJBAgEQQQJBAcEQQRCBAkEDwULBQ4FCgUHBQsFCgULBQ8FBgUHBQoFBQUCBQcFBQUHBQYF/wQCBQUFQgRBBK0EQgStBM8E+AT3BAIF+ATpBPcE+ATzBOoE+ATqBOkE+QT/BPME+QT4BAIF+QTzBPgE+QQCBf8EzAStBOkEzQTqBM8EzQStBMwEzQTMBOkEzQTpBOoEzQTPBK0ELQUvBTAFLQUnBS8FIwUiBSUFFwUUBRgFEwUQBRQFEwUUBRcFDwUOBRAFDwUQBRMFKQUiBScFKQUnBS0FKQUlBSIFKwUtBSUFKwUlBSkFKwUpBS0FHgUYBSIFHwUbBRcFHwUjBRsFHwUiBSMFHwUYBR4FHwUXBRgFHwUeBSIFEQUMBQ0FEQUSBQwFFQUWBRIFFQUSBREFMAUvBS4FHAUaBRYFHAUhBRoFHQUgBSQFHQUZBSAFHQUVBRkFHQUcBRYFHQUWBRUFHQUhBRwFHQUkBSEFKAUmBSEFKAUuBSYFKAUhBSQFKgUsBTAFKgUkBSwFKgUuBSgFKgUoBSQFKgUwBS4FlgQxBDIElgTCBDEE7QTwBOgE7QToBOMEAwUEBQEFAwUBBQAFCQUIBQQFCQUEBQMFDQUMBQgFDQUIBQkFwwToBMIEwwTCBJYEwwTjBOgExASWBOMExATjBMMExATDBJYE9AT8BPAE9AQBBfwE9ATwBO0E9AQABQEF9QT2BAAF9QTtBPYE9QT0BO0E9QQABfQEkwKGAogCkwKYAoYCoAKoApgCoAKYApMCuQLAAqgCuQKoAqACcQPkAucCwgNxA+cCMgQxBOsDMgTrA8ID0gLkAsAC0gLnAuQC0wK5AucC0wLSAsAC0wLnAtIC0wLAArkCvwPrA3EDwAPrA78DwAO/A3EDwAPCA+sDwANxA8IDBwNNA4gDhwMHA4gDaAMHA4cDtAOHA7MDtAOzA7cDtAO3A8YDtANoA4cD2AO0A8YDNAooCkMKOgo0CkMKVgpSClgKVgpDClIKVgo6CkMKbQprCnMKbQpYCmsKbQpWClgKdQpzCocKdQptCnMKiQqHCpMKiQp1CocKlwqTCpsKlwqJCpMKnwqbCqkKnwqXCpsKrQqpCsUKrQqfCqkKxwqtCsUK1QrFCtsK1QrHCsUK4wrbCu0K4wrVCtsK8wrjCu0K8wrtCv0K/wrzCv0K/wr9CgMLBQv/CgMLBQsDCw0LCwsFCw0LEQsLCw0LEQsNCxULFwsRCxULFwsVCx0LIQsXCx0LIQsdCyMLHwshCyMLHwsjCyQLGwsfCyQLGwskCxkLEwsZCw8LEwsbCxkLBwsJCwELBwsPCwkLBwsTCw8L+wr1CucK+woBC/UK+woHCwEL0wrnCtEK0wr7CucKpQrTCtEK7QkoCgoK7QkKCucJ7QnnCcMJlgnDCZAJlgmQCXYJlgntCcMJPgl2CToJPgk6CQwJPgmWCXYJ8QkoCu0J4AgMCd4I4AjeCL4I4Ag+CQwJmQntCZYJmQnxCe0Jiwi+CI8IiwiPCFUIiwjgCL4IQAmZCZYJQAmWCT4J8wlDCigK8wkoCvEJNQhVCDsINQg7CAgINQiLCFUI5Ag+CeAI5AhACT4JmwnzCfEJmwnxCZkJ3gcICOIH3gfiB78H3ge/B6MH3gc1CAgIiQjgCIsIiQjkCOAIQgmbCZkJQgmZCUAJ9QlDCvMJMgiJCIsIMgiLCDUI5ghCCUAJ5ghACeQIoQnzCZsJoQn1CfMJ2gcyCDUI2gfeB6MH2gc1CN4HhwjmCOQIhwjkCIkIRAmbCUIJRAmhCZsJ+glDCvUJMAiHCIkIMAiJCDII6AhCCeYI6AhECUIJown1CaEJown6CfUJ2AejB4wH2AfaB6MH2AcwCDII2AcyCNoHhQjoCOYIhQjmCIcIRgmjCaEJRgmhCUQJAAoiCkMKAAr3CSIKAArTCfcJAApDCvoJKgiFCIcIKgiHCDAI6ghECegI6ghGCUQJpQmUCdMJpQlwCZQJpQnTCQAKpQn6CaMJpQmjCUYJpQkACvoJ1gfYB4wH1gcwCNgH1gcqCDAIgwjoCIUIgwjqCOgITAkoCXAJTAn+CCgJTAlwCaUJTAmlCUYJKAiFCCoIKAiDCIUI7AjLCP4I7Aj+CEwJ7AhGCeoI7AhMCUYJ0QcqCNYH0QfWB4wH0QcoCCoIgQihCMsIgQhbCKEIgQjLCOwIgQjqCIMIgQjsCOoIJgg3CFsIJgj8BzcIJgiDCCgIJghbCIEIJggoCNEHJgiBCIMIywfTB/wHywepB9MHyweMB6kHywcmCNEHywfRB4wHywf8ByYIAQcoB/sGAQf7BuoG2wbqBtMG2wYBB+oGzQbLBsQGzQbTBssGzQbbBtMGvwbEBr0GvwbNBsQGtwa9BrUGtwa/Br0Grga1BqsGrga3BrUGqAarBqoGqAauBqsGrwaqBrEGrwaoBqoGtAaxBrkGtAavBrEGvAa5BsIGvAa0BrkGwAa8BsIGxwbABsIGxwbCBskGzgbHBskGzgbJBtAG2QbQBuAG2QbOBtAG5gbgBvIG5gbZBuAG+gbyBgcH+gbmBvIGDwcHByMHDwf6BgcHJQcPByMHLwcjBzIHLwclByMHNwcyBzoHNwcvBzIHQgdGB1kHQgc6B0YHQgc3BzoHWwdZB2EHWwdCB1kHdAd1B3oHdAdhB3UHdAdbB2EHiQd6B4wHiQd0B3oHoweJB4wHBAcoBxYHBAcWBwsHBAcLBwwHCQcMBxgHCQcYByoHCQcEBwwHMAcqBzgHMAc4B0oHMAcJByoH/wYoBwQHVQdKB2MHVQcwB0oHAgf/BgQHAgcEBwkHigdjB4AHigeAB5kHigdVB2MHLAcCBwkHLAcJBzAH9Qb7BigH9QYoB/8GyQeZB70HyQe9B+MHyQeKB5kHUAcwB1UHUAcsBzAH/Qb/BgIH/Qb1Bv8GGwjjBwoIGwgKCEMIGwhDCGEIGwjJB+MHhwdQB1UHhwdVB4oHJgf9BgIHJgcCBywH7gb7BvUGxweHB4oHxweKB8kHxwfJBxsITAcmBywHTAcsB1AH8AbuBvUG8Ab1Bv0GGQjHBxsIGQgbCGEIhQdMB1AHhQeHB8cHhQdQB4cHIQfwBv0GIQf9BiYH6Ab7Bu4GxQeFB8cHSAcmB0wHSAchByYH7AboBu4G7AbuBvAGFgjHBxkIFggZCGEIFgjFB8cHFghhCGYIggdMB4UHggdIB0wHHAfsBvAGHAfwBiEHHAchB0gH3AbhBvsG3AbUBuEG3AbVBtQG3Ab7BugGwweFB8UHwweCB4UHRAccB0gH5AbeBtUG5Ab3Bt4G5AboBuwG5AbVBtwG5AbcBugGFAjFBxYIFAgWCGYIFAjDB8UHfAdIB4IHfAdEB0gHFAcaB/cGFAc0BxoHFAfkBuwGFAfsBhwHFAf3BuQGwQd8B4IHwQeCB8MHPgdOBzQHPgccB0QHPgc0BxQHPgcUBxwHEggUCGYIEgjDBxQIEgjBB8MHeAdyB04HeAeUB3IHeAdEB3wHeAc+B0QHeAdOBz4HuwerB5QHuwfcB6sHuweUB3gHuwd8B8EHuwd4B3wHEAgECNwHEAhBCAQIEAhmCEEIEAjcB7sHEAgSCGYIEAi7B8EHEAjBBxIIaAlqCWQJZglkCWIJZgloCWQJXAliCVkJXAlmCWIJVAlXCVAJVAlZCVcJVAlcCVkJTglQCTwJTglUCVAJNQk8CSsJNQlOCTwJJgkrCSAJJgk1CSsJGQkgCRcJGQkmCSAJFAkXCQ4JFAkZCRcJBgkOCQMJBgkUCQ4JAQkGCQMJ+AgBCQMJ+AgDCfYI8wj4CPYI8wj2CPAI4gjzCPAI4gjwCNgI1AjiCNgI1AjYCNIIxgjUCNIIxgjHCLwIxgjSCMcIuwjGCLwItAi7CLwItAi8CLIIrwi0CLIIrwiyCKkIpAipCJ4IpAivCKkIlAieCI0IlAikCJ4IeQh6CHMIeQiNCHoIeQiUCI0IcghvCGwIcghzCG8Icgh5CHMIZQhsCGYIZQhyCGwIYQhlCGYIrwlqCYgJrwmICcEJrwnBCegJAgroCQ4KAgoOCjIKAgqvCegJQQoyCkwKQQpMCmkKQQoCCjIKsglqCa8JdwppCoMKdwpBCmkKBAqyCa8JBAqvCQIKnQqDCpUKnQqVCqMKnQp3CoMKRQoECgIKRQoCCkEKtQlkCWoJtQlqCbIJwwqjCrMKwwqzCsAKwwqdCqMKfQpBCncKfQpFCkEKBgqyCQQKBgq1CbIJyQrACr8KyQq/CrcKyQq3CqUKyQrDCsAKoQp9CncKoQp3Cp0KRwoGCgQKRwoECkUKtwlkCbUJywqhCp0KywqdCsMKgQpHCkUKgQp9CqEKgQpFCn0KCAq3CbUJCAq1CQYKzQrLCsMKzQrJCqUKzQrDCskKpwqBCqEKSgoICgYKSgoGCkcKuQm3CQgKuQlkCbcJzwqnCqEKzwqhCssKhQpHCoEKhQpKCkcKDAq5CQgK1wrLCs0K1wrPCssK1wqlCtEK1wrNCqUKqwqBCqcKqwqFCoEKUAoMCggKUAoICkoKuwmKCWQJuwnHCYoJuwnvCccJuwlkCbkJ3QqrCqcK3QqnCs8KiwpQCkoKiwpKCoUKEAogCu8JEAo4CiAKEAq5CQwKEArvCbsJEAq7CbkJ3wrPCtcK3wrXCtEK3wrdCs8KsQqFCqsKsQqLCoUKVApaCjgKVAp/CloKVAoMClAKVAoQCgwKVAo4ChAK4QqrCt0K4QqxCqsKjwqZCn8KjwpUClAKjwp/ClQKjwpQCosK5QrfCtEK5QrdCt8K5QrhCt0KuQq1CpkKuQrZCrUKuQqLCrEKuQqZCo8KuQqxCuEKuQqPCosK6QrvCtkK6Qr3Cu8K6QrZCrkK6Qq5CuEK8Qr2CvcK8QrrCvYK8QrRCusK8QrlCtEK8QrhCuUK8QrpCuEK8Qr3CukKowXYA8YDpwXYA6MFnAWZBZgFoAWdBZwFoAWcBZgFogWdBaAFpwWjBaIFpgWnBaIFpgWiBaAFIgwaDK8LkQqvCxoMSQqvC5EKEgqvC0kK4gmvCxIKsQmvC+IJhwmvC7EJeAmvC4cJVgmvC3gJswsiDK8LHgZxCFMIHgZTCEoIHgZKCDQIHgY0CBgIHgYYCOsHHgbrB9UHHgbVB60HHgatB44HHgaOB2kHHgZpBzwHpgUeBjwHoAUcBh4GoAUeBqYFrwvyCB4G8gjVCB4G1QjFCB4GxQixCB4GsQiTCB4GkwhxCB4GrwsACfIIrwsWCQAJrwsqCRYJrwtWCSoJlgdpB44Hlgc8B2kH4AfVB+sH4AetB9UH4AeOB60H4AeWB44HOQg0CEoIOQgYCDQIOQjrBxgIOQjgB+sHkQiTCLEIkQhxCJMIkQhTCHEIkQhKCFMIkQg5CEoI7ggACRYJ7gjyCAAJ7gjVCPII7gjFCNUI7gixCMUI7giRCLEIOAl4CYcJOAlWCXgJOAkqCVYJOAkWCSoJOAnuCBYJkgmxCeIJkgmHCbEJkgk4CYcJ6wniCRIK6wmSCeIJNgrrCRIKNgoSCkkKkQo2CkkKJAwoDCkMIgwoDCQMJQwiDCQMHgwiDCUMGgwiDB4MGwweDB8MGwwaDB4MFgwODBsMAw0bDB8MAw0MDR4NMQ0bDAMNMQ0WDBsMHg0xDQMNCgxhC10LDwwKDF0LkQaVBpkGkQaNBpUGkQaABo0GjwZ6BoAGjwaHBnoGjwaTBocGjwaXBpMGjwaABpEGoQaRBpkGoQalBh4HoQaZBqUGmwajBpcGmwYSB6MGmwaRBqEGmwaPBpEGmwaXBo8GVwdwB7AHVwceB3AHVwehBh4HUgebBqEGUgehBlcHUgdqBxIHUgeuB2oHUgcSB5sG6AcGCFkI6AewBwYI6AdXB7AH5gcCCK4H5gdXCAII5gdSB1cH5gdXB+gH5geuB1IHmAjCCAgJmAhZCMIImAjoB1kIlgjACFcIlgjoB5gIlghXCOYHlgjmB+gHMQkICXIJMQmYCAgJMwmWCJgIMwkKCcAIMwl0CQoJMwnACJYIMwmYCDEJ4wnFCRsK4wlyCcUJ4wkxCXIJ5Ql0CTMJ5QnJCXQJ5QkeCskJ5QkxCeMJ5QkzCTEJeQpgCq8KeQobCmAKeQrlCeMJeQrjCRsKewrlCXkKewoeCuUJewpiCh4Kewq7CmIKKwsnCzMLKwuvCicLKwt5Cq8KMQspC7sKMQs1CykLMQt7CnkKMQu7CnsKMQt5CisLOwtPC10LOws3C08LOwszCzcLOwsrCzMLQQs1CzELQQtdC2ELQQsxCysLQQsrCzsLQQs7C10LQQs5CzULQQtTCzkLQQthC1MLGQ0dDRoNJw0dDRkNMQ0eDR0NMQ02DTINNQ0dDScNNQ0xDR0NNQ02DTENMg02DaYNBA2mDdANBA0yDaYNmwwyDQQNBw3QDdMNBw0EDdANnQybDAQNlgOSA5EDmAOSA5YDiQOHA4gDiQOIA5IDmQOJA5IDmQOSA5gDsAOJA4oDsAOOA48DsAONA44DsAOMA40DsAOLA4wDsAOKA4sDsAOHA4kDkwOQA5UDkwOPA5ADkwOwA48DlwOVA5oDlwOUA5MDlwOTA5UDmwOXA5oDnQWWA5EDzgWWA50FJQyiBR4MJQydBaIFBAzRBc4FBAydBSUMBAzOBZ0FAQzRBQQMEw0lDAsNEw0EDCUMBw0DDQQNDA0HDQgNEw0LDQwNDw0VDRMNDw0TDQwNFg0VDQ8NEA0MDQgNEA0PDQwNAw0HDQwNCg0FDQYNDQ0JDQoNEQ0JDQ0NEg0RDQ0NFA0NDQ4NFA0SDQ0NGA0XDRINGA0SDRQNDQ0KDQYNngWUA5cDzwWeBZcDJgwhDKUFJgylBZ4FBQzPBdIFBQwmDJ4FBQyeBc8FAgwFDNIFFA0ODSYMFA0mDAUMOQ0IDQcN0w05DQcN2g3UDdkN2g3VDdQN1w3WDdsN3A3XDdsNCg0JDToN2A0KDToN0w3UDTkN1w3YDTkNOQ3YDToN1w05DdYN1g05DdUN1Q05DdQN9g0CDgMO6A0CDvYN1w3nDegN4w32DfcN4w3oDfYN5A34DfkN2A3jDeQN2A3XDegN2A3oDeMN0g3RDdgN0g3YDeQN+Q3SDeQNpw3RDdINqA2nDdINpA2aDZgNpA2fDZoNpA2gDZ8NqA1iDVkNqA12DWINqA14DXYNqA16DXgNqA1+DXoNqA2GDX4NqA2KDYYNqA2QDYoNqA2VDZANqA2YDZUNqA2kDZgNVg2oDVkNUw1UDTgNUw2oDVYNNw2nDagNNw1TDTgNNw2oDVMNOA1YDSgNOA1UDVgNWA1fDSUNKA0lDRwNKA1YDSUNJQ0kDRsNHA0lDRsNKgwbDSQNFAwqDCQNFQwrDCoMFQwqDBQMwgsVDMELwgsrDBUMGw0nDCANGw0qDCcMDg0NDR8NIA0ODR8NJwwmDA4NJwwODSAN4wiVCKMI4wh8CJUI4wh1CHwIsAjjCKMI0QjWCOMItgjjCLAIyQjRCOMIxAjjCLYIxAjJCOMIVAfGBmAHVAe4BsYGQwe4BlQHNge4BkMHNgewBrgGLgewBjYHLgenBrAG2gbIBsEG2gbPBsgGIAenBi4HIAepBqcG5wbaBsEG5wbBBrsGBgepBiAHBgezBqkG9AbnBrsG9AazBgYH9Aa7BrMGrQi5CKcIrQjPCLkIrQjcCM8IXwitCKcIXwh/CGoIXwinCH8ILghfCGoILghRCE0ILghqCFEInAjcCK0InAjjCNwI8gcuCE0I8gc/CCQI8gdNCD8ISAhECGIISAgLCEQISAhiCJwISAitCF8ISAicCK0IzwfyByQIzwcgCA4IzwckCCAI7gfkBwsI7ge+B+QH7gdfCC4I7gcLCEgI7gdICF8ItAfPBw4ItAcACPoHtAcOCAAIeAicCGIIeAhuCHUIeAhkCG4IeAhjCGQIeAhiCGMIeAh1COMIeAjjCJwIuAeaB74HuAeBB5oHuAfuBy4IuAe+B+4HuAcuCPIHpwf6B/YHpwe0B/oHkQdkB4EHkQdLB2QHkQc5B0sHkQe4B/IHkQfyB88HkQeBB7gHqAenB/YHqAf3B/sHqAf2B/cHbgc5B5EHbgcrBzkHbgcZBysHbgeRB88HbgfPB7QHtQcBCA8ItQf7BwEItQeoB/sHXgcNBxkHXgcOBw0HXgcZB24HXge0B6cHXgduB7QH0Ae1Bw8I0AchCCUI0AcPCCEIXwcXBw4HXwenB6gHXwcpBxcHXwdeB6cHXwcOB14H8wfQByUI8wdACE4I8wclCEAIbwdfB6gHbweoB7UHbwcpB18HLwhSCGsILwhOCFIILwjzB04IkgdvB7UHkge1B9AHkgcpB28HYAiACKgIYAhrCIAIYAgvCGsIuQekB5IHuQeSB9AHuQfQB/MHrgjQCN0Irgi6CNAIrgioCLoIrghgCKgIrgjdCN8IEQf5BikHEQfSBvkG7wekB7kH7wcvCGAI7wfzBy8I7we5B/MH7wfAB6QH7wflB8AH7wcJCOUHQQfSBhEHQQcRBykHQQeSB6QHQQcpB5IHQQdgB8YGQQfGBtIGQQd3B2AHSQjvB2AISQg8CAkISQhWCDwISQgJCO8Hfwd3B0EHfwdBB6QHfweTB3cHfweYB5MHfwekB5gHnQhgCK4InQiQCFYInQi/CJAInQjfCL8InQhWCEkInQiuCN8InQhJCGAICAt2Cm4KFAt2CggLFAuYCooKFAuKCnYKHAuYChQLHAugCpgKBgsAC/QKIAugChwLIAuuCqAKDAsGC/QKDAv0CuQKIguuCiALIgvICq4KEgsMC+QKEgvkCtYKGAvICiILGAsSC9YKGAvWCsgK4wj0CPkI4wj5CAIJ4wgCCQcJ4wgHCRUJ4wgVCRoJ4wgaCScJ4wgnCTYJ4wg2CU8J4whPCVUJHwnfCN0IHwkTCSUJHwn9CBMJHwndCP0IbwkfCSUJbwlLCWEJbwklCUsJoAl9CYEJoAlhCX0JoAlvCWEJMAkNCd8IMAk7CQ0JMAl3CTsJMAnfCB8J3AmPCaoJ3AmBCY8J3AmgCYEJhgmRCXcJhgnECZEJhgkwCR8Jhgl3CTAJhgkfCW8J/wmuCcAJ/wmqCa4J/wncCaoJ4AnqCcQJ4AkLCuoJ4AkpCgsK4AmGCW8J4AnECYYJ4AlvCaAJGgrOCdIJGgrACc4JGgr/CcAJFgrgCaAJFgopCuAJFgqgCdwJJwrYCdcJJwrSCdgJJwoaCtIJPwopChYKPwoWCtwJPwrcCf8JJgrXCdEJJgonCtcJXwoaCicKXwr/CRoKXwqmCj8KXwo/Cv8JGQrNCb8JGQrRCc0JGQomCtEJTwpXCjsKTwo7CjUKTwo1CikKcgqmCl8KcgpfCicKcgrCCrgKcgq4CqYK/gkZCr8J/gmtCakJ/gm/Ca0JjgoIC24KjgopCj8KjgpPCikKjgpXCk8Kjgo/CqYKjgr8CggLjgpuClcKcQonCiYKcQomChkKcQrCCnIKcQq0CsEKcQpyCicKcQrBCsIK2wn+CakJ2wmOCYAJ2wmpCY4Jvgr8Co4KvgqOCqYKvgqmCtQKvgrUCvwKXgq0CnEKXgqWCqQKXgqkCrQKXgpxChkKnwl8CWAJnwmACXwJnwnbCYAJPgpeChkKPgpNCmoKPgoZCv4JPgpqCoQKPgqECpYKPgqWCl4KbglKCSQJbglgCUoJbgmfCWAJFQo+Cv4JFQr+CdsJFQrbCZ8JFQpNCj4KFQoPCjMKFQozCk0KHgluCSQJHgn8CNwIHgkSCfwIHgkkCRIJ3wkVCp8J3wnCCekJ3wnpCQ8K3wkPChUKhQnfCZ8JhQnCCd8JhQlrCYkJhQmJCcIJhQmfCW4JLwmFCW4JLwncCOMILwkeCdwILwluCR4JLwlrCYUJUwkvCeMIUwlrCS8JUwlVCV0JUwldCWcJUwlnCWkJUwlpCWsJUwnjCFUJDAYIBgkGEwYIBgwGEAYMBg0GEAYTBgwGHQYQBhEGHQYTBhAGIAYTBh0GIQYgBh0GoQURBpsFoQUdBhEGIwwrDMILtAsjDMILtAuxC7ILvguxC7QLxQvJC74LygvJC8ULwQu+C7QLwQvFC74LwgvBC7QLxgvFC8ELIAYhBrILIAayC7ELlANgA5MDlAOeBZ8FYQOUA58FYQNgA5QDYQOaBXcDYQOfBZoFtQURBhAGtQW0BZoFmwW1BZoFZQOaBbQFdwOaBWUDZgN4A3cDZgN3A2UDmwURBrUFQAOTA2ADsAOTA0ADZgOiAVUDZgNVA3gDjgGiAWYDWABpAGoABgBpAFgAWQAGAFgAbABZAGsAbAAGAFkAjgFJAY0BjgEyAUkBjgEkATIBjgFmA2cDBwAIASQBBwDqAAgBBwDkAOoABwDeAOQABwCuAN4ABwCUAK4ABwCMAJQABwB7AIwABwBzAHsABwBxAHMABwBvAHEABwBuAG8ABwBsAG4ABwAGAGwABwAkAY4BlwCOAWcDDQAHAI4BXgCOAZcAEQANAI4BWgCOAV4AFQARAI4BRACOAVoAGgAVAI4BPgCOAUQAHgAaAI4BOgCOAT4AIgAeAI4BNgCOAToALAAiAI4BMgCOATYAMgAsAI4BXQFJATIBTQEyASQBTQFdATIBRQEkAQgBRQFNASQBMQEIAeoAMQFFAQgBIQHqAOQAIQExAeoA/wDkAN4A/wAhAeQA6QDeAK4A6QD/AN4A5gCuAJQA5gDpAK4A4ACUAIwA4ADmAJQAyADgAIwAmQCMAHsAmQB7AHMAmQDIAIwAkwBzAHEAkwCZAHMAkQBxAG8AkQCTAHEAjgBvAG4AjgCRAG8AiwBuAGwAiwCOAG4AiQCLAGwAgALQANEAgALRAIEC/wHYANAA/wHQAIAC/QHYAP8BAgKAAoMCAgL/AYAC8wHcANgA8wHYAP0B6gHcAPMBhAICAoMC4gHLANwA4gHcAOoBwAHPAMsAwAHLAOIBvgHPAMABugHGAM8AugHPAL4BtwHGALoBsQG/AMYAsQHGALcBqwG5AL8AqwG/ALEBqAG2ALkAqAG5AKsBpgGzALYApgG2AKgBowGrALMAowGzAKYBlQGpAKsAlQGrAKMBkgGmAKkAkgGpAJUBkQGjAKYAkQGmAJIBkAGaAKMAkAGjAJEBGgI9AkoCGgJKAlgCGgJYAmACggJgAmwCggJsAn4CggIaAmACGQIaAoIC1QAaAhkC1ADVABkCGAIZAoIC0QDSABgC0QAYAoECgQIYAoIC0wAYAtIA0wAUAhgC2QAQAhQC2QAUAtMA3QAQAtkAzAAAAhACzAAQAt0AwQD5AQACwQAAAswAvQD3AfkBvQD5AcEAuwDtAfcBuwD3Ab0AugDrAe0BugDtAbsAsgDnAesBsgDrAboAsADjAecBsADnAbIArADfAeMBrADjAbAAqgDbAd8BqgDfAawApwDTAdsBpwDbAaoAnwDBAdMBnwDTAacAnADBAZ8AnADJAccBnADHAcUBnADFAcMBnADDAcEBhgDJAZwAywHJAYYAfADLAYYALwDLAXwAYABWAcsBYADLAS8AggCHAIMAeQCCAHoAgQCCAHkAhgCBAIAAhgCHAIEAgQCHAIIAhwB9AIMAfACGAIAAzAFZAWMAMADMAWMAfQDMATAAhwDKAcwBhwDMAX0AnQDCAcQBnQDEAcYBnQDGAcgBnQDIAcoBnQDKAYcAoADCAZ0AoADUAcIBogDcAdQBogDUAaAApQDcAaIAqADgAdwBqADcAaUAsQDoAeQBsQDkAeABsQDgAagAtQDsAegBtQDoAbEAtwDuAewBtwDsAbUAwAD4Ae4BwADuAbcAxQD6AfgBxQD4AcAAwgABAvoBwgD6AcUAzQABAsIAyQARAgECyQABAs0A2gAVAhEC2gARAskA1gAZAhUC1gAVAtoA1AAZAtYAKAKeAJsAJwKhAJ4AJwKeACgCJgKkAKEAJgKhACcCJQKtAKQAJQKkACYCJAKvAK0AJAKtACUCIwK0AK8AIwKvACQCIgK4ALQAIgK0ACMCIQK+ALgAIQK4ACICIALEAL4AIAK+ACECHwLDAMQAHwLEACACHgLOAMMAHgLDAB8CHQLKAM4AHQLOAB4CHALbAMoAHALKAB0CGwLXANsAGwLbABwCGgLVANcAGgLXABsCiAAoApsAuwIoAogAaQC8ArsCaQC7AogATABpAAYATAC8AmkAUAC8AkwACgBMAAYAeABsAGsAiQBsAHgAdwBqAGkAiAB4AHcAiAB3AGkAiACJAHgAdgCFAGgAdgBoAGcAdQBmAGUAhAB2AHUAhACFAHYAhAB1AGUAhQCaAJABiAGFAJABhAGFAIgBgQGFAIQBCQAFAGgAfgEJAGgAfgFoAHwBhQCBAWgAgQF8AWgAigCEAGUAigBlAG0AjQBtAHAAjQCKAG0AkABwAHIAkACNAHAAkgByAHQAkgCQAHIAmAB0AH4AmACSAHQAxwB+AI8AxwCYAH4A3wCPAJUA3wDHAI8A5QCVALwA5QDfAJUA6AC8AOEA6ADlALwA/gDhAOcA/gDoAOEAIAHnAPEAIAH+AOcAMAHxAA0BMAEgAfEARAENAScBRAEwAQ0BTAEnATMBTAFEAScBXAEzAUgBXAFMATMBiwFiA2MDiwGWAGIDiwFbAF8AiwFfAJYARQBbAIsBPwBFAIsBOwA/AIsBNwA7AIsBMwA3AIsBLQAzAIsBJQAtAIsBHwAlAIsBGwAfAIsBFwAbAIsBEwAXAIsBDwATAIsBBAAPAIsBSAGLAYwBMwGLAUgBJwEEAIsBJwGLATMBDQEEACcB8QAEAA0B5wAEAPEA4QAEAOcAvAAEAOEAlQAEALwAjwAEAJUAfgAEAI8AdAAEAH4AcgAEAHQAcAAEAHIAbQAEAHAAZQAEAG0AVgBlAGYAVgAEAGUAaABXAGcABQBWAFcABQAEAFYABQBXAGgAVANjA3UDoQGLAWMDoQFjA1QDsgUPBg4GmAWyBQ4GmQWzBbIFmQWyBZgFdgN1A2MDZAOZBXYDZAN2A2MDZAOzBZkFXgOZBZwFdgOZBV4DkQNeA5wFkQOcBZ0FXwORA5IDXwNeA5EDTQNfA5IDkgOIA00DsQPkAr0DsQPAAuQC1QO9A+QC1QPkAnEDhQPAArEDhQOYAqgChQOoAsACggOYAoUDggNkAngCggN4AoYCggOGApgC3gPVA3EDfANkAoIDfANZAmQC8APeA3ED8ANxA+sDbANZAnwDbANBAkwCbANMAlkCWgNBAmwDWgM0AkECHgTwA+sDKQTrAzEEKQQeBOsDTgM0AloDTwQpBDEEbQRPBDEESAMpAjQCSAM0Ak4DhwRtBDEEoAQxBMIEoASHBDEErgSgBMIEDAUEBQgFSQMpAkgDtwTCBOgEtwSuBMIEEgX8BAEFEgUBBQQFEgUEBQwFTwMpAkkDFgXwBPwEFgX8BBIFUQMwAikCUQMpAk8DGgXwBBYFWAMwAlEDagMwAlgDagM+AjUCagM1AjACIQW/BLcEIQXwBBoFIQXoBPAEIQW3BOgEewM+AmoDdwJlAl0CdwJdAlUChwJ3AlUCJgXHBL8EJgW/BCEFlwJVAk8ClwKHAlUCpwKXAk8CpwJPAkcCvgJHAj4CvgKnAkcCLgXTBMsELgXLBMcELgXHBCYF2QI+AnsD2QK+Aj4CIAN7A6oDIAPZAnsDLwXdBNcELwXXBNMELwXTBC4FewQGBHoE2wOqA7gD2wO4A9YD2wPWA9oD2wMgA6oDJwXbBN0EJwXdBC8FrQRBBHsErQR7BIsEIgXSBNYEIgXWBNsEIgXbBCcFGAXJBNIEGAXSBCIF6QSmBLAE6QSwBLYE6QStBIsE6QSLBKYEFAXJBBgFEAXJBBQF9wS2BLoE9wS6BMEE9wTpBLYEDgXJBBAFCwXBBMkECwXJBA4FAgX3BMEEBwXBBAsFBwUCBcEEBwQGBEEEQQQGBHsE4gg1CSYJ4ghOCTUJ4ghUCU4JGQniCCYJ+AjzCOIIFAniCBkJAQn4COIIBgniCBQJBgkBCeIIdQoTCwcLdQoHC20KiQoTC3UKlwoTC4kKlwobCxMLnwobC5cKnwofCxsL8woFCwsL8wr/CgULrQofC58KrQohCx8L4woLCxEL4wrzCgsLxwohC60KxwoXCyEL1QoRCxcL1QoXC8cK1QrjChELHQkRCSMJHQn7CBEJHQnbCPsIbQlJCV8JbQkjCUkJbQkdCSMJngltCV8Jngl7CX8JnglfCXsJLgniCNsILgnbCB0J2gmNCagJ2gl/CY0J2gmeCX8JhAkdCW0JhAlqCS4JhAkuCR0JhAmICWoJhAnBCYgJ/QnaCagJ/QmsCb4J/QmoCawJ3gltCZ4J3gmECW0J3gnoCcEJ3gkOCugJ3gnBCYQJGArMCdAJGAq+CcwJGAr9Cb4JUglUCeIIUglcCVQJUglmCVwJUgloCWYJUglqCWgJUgkuCWoJUgniCC4JFAqeCdoJFAoOCt4JFAreCZ4JFAoyCg4KFApMCjIKJQoYCtAJJQrQCdYJPQraCf0JPQpMChQKPQoUCtoJPQppCkwKPQqDCmkKPQqVCoMKJArVCc8JJArWCdUJJAolCtYJXQoYCiUKXQr9CRgKXQqVCj0KXQo9Cv0JXQqjCpUKXQqzCqMKFwrLCb0JFwrPCcsJFwokCs8JcAqzCl0KcApdCiUKcArACrMKcAq/CsAK/AmrCacJ/Am9CasJ/AkXCr0Jbwq/CnAKbwolCiQKbwpwCiUKbwq3Cr8KbwqlCrcK2QmMCX4J2QmnCYwJ2Qn8CacJXAqlCm8KXApvCiQKXAokChcKnQl6CV4JnQl+CXoJnQnZCX4JPAoXCvwJPAqlClwKPApcChcKbAlICSIJbAleCUgJbAmdCV4JEwo8CvwJEwr8CdkJEwooCjwKHAn6CNoIHAkQCfoIHAkiCRAJHAnaCN4IHAlsCSIJvQrTCqUKvQr7CtMK3QkoChMK3QkKCigK3QnnCQoK3QkTCtkJ3QnDCecJ3QnZCZ0JjQq9CqUKjQr7Cr0KjQo8CigKjQoHC/sKjQqlCjwKjQptCgcLjQpWCm0KgwmdCWwJgwndCZ0JgwmQCcMJgwnDCd0Jgwl2CZAJTgqNCigKTgo6ClYKTgo0CjoKTgooCjQKTgpWCo0KLQl2CYMJLQlsCRwJLQk6CXYJLQkcCd4ILQkMCToJLQneCAwJLQmDCWwJvwZCB1sHvwZbB80GtwY3B0IHtwZCB78GrgY3B7cGrgYvBzcHxwbOBtkGqAYvB64GqAYlBy8HwAbHBtkGwAbZBuYGrwYlB6gGrwYPByUHvAbABuYGvAbmBvoGtAb6Bg8HtAYPB68GtAa8BvoG4giUCHkI4gikCJQI4givCKQI4gi0CK8I4gi7CLQI4gjGCLsI4gjUCMYIqwjeCNoIqwi3CKUIqwjNCLcIqwjaCM0IXQh9CGgIXQilCH0IXQirCKUILAhdCGgILAhPCEsILAhoCE8Imgi+CN4ImgiPCL4ImghVCI8ImgjeCKsI8AcsCEsI8Ac9CCII8AdLCD0IRgiaCKsIRgirCF0IRgg7CFUIRggICDsIRghVCJoIzQfwByIIzQceCAwIzQciCB4I7AdGCF0I7AcICEYI7AfiBwgI7Ae/B+IH7AejB78H7AddCCwIsgfNBwwIsgf+B/gHsgcMCP4HtgfsBywItgejB+wHtgcsCPAHpQf0B/UHpQf4B/QHpQeyB/gHjwejB7YHjwe2B/AHjwfwB80HpgelB/UHpgf1B/kHbAfNB7IHbAePB80HbAcoB48HswemB/kHswf/Bw0Iswf5B/8HfgeJB6MHfgd0B4kHXAcWBygHXAcLBxYHXAeyB6UHXAcoB2wHXAdsB7IHzgezBw0IzgcfCCMIzgcNCB8IQAdbB3QHQAd+B6MHQAd0B34HQAfbBs0GQAejB48HQAePBygHQAfNBlsHXQcMBwsHXQcYBwwHXQcLB1wHXQdcB6UHXQelB6YH8QfOByMI8Qc+CEwI8QcjCD4IEAfbBkAHEAdABygHEAcBB9sGEAcoBwEHbQcqBxgHbQc4ByoHbQemB7MHbQddB6YHbQcYB10HLQjxB0wILQhQCGkILQhMCFAIkAdKBzgHkAdjB0oHkAeAB2MHkAc4B20HkAezB84HkAdtB7MHXgh+CKYIXghpCH4IXggtCGkItweZB4AHtwe9B5kHtweQB84HtweAB5AHtwfOB/EHrAheCKYIrAjOCNsIrAi4CM4IrAimCLgI7Qe9B7cH7QfjB70H7QcKCOMH7QfxBy0I7Qe3B/EHRwgKCO0HRwhDCAoIRwhhCEMIRwjtBy0IRwheCKwIRwgtCF4ImwhHCKwImwisCNsImwhhCEcImwjbCOIIdwjiCHkIdwhhCJsIdwibCOIIdwhlCGEIdwhyCGUIdwh5CHIIoAWYBQ4GHAagBQ4GswuvC7ALwAu/C7MLvQuzC7ALvQvAC7MLxAvDC8ALxAvAC70LyAvHC8QLyAvEC70LIgyzC78LIgy/CygMCwYPBgoGBwYLBgYGEgYPBgsGEgYLBgcGHAYOBg8GHAYPBhIGHwYeBhwGHwYcBhIGHwawC68LHgYfBq8LHg0LDR0NDA0LDR4NJAwdDQsNJQwkDAsNJAwaDR0NKQwaDSQMGg0iDRkNIw0iDRoNKQwjDRoNKQwoDBIMEwwpDBIMvwsSDCgMwAsSDL8LEwwjDSkMVw0iDVwNJw0ZDSINJw0iDVcNVw1RDTUNJw1XDTUNnQ2hDaMNnQ2jDaUNmQ2dDaUNlg2ZDaUNkQ2WDaUNjQ2RDaUNiA2NDaUNfw2IDaUNew1/DaUNeQ17DaUNNg2lDaYNdw15DaUNZQ13DaUNWg1lDaUNVQ1aDaUNUg2lDTYNUg1VDaUNNQ1RDVINNQ1SDTYNAQ71DQAO4Q3yDfMN4g30DfUN0w3hDeIN0w3PDeEN0A3PDdMN5Q31DQEO5Q3iDfUN5Q3TDeIN1A3lDeYN1A3TDeUNzw3yDeENpg3PDdANpg2lDc8NlwMOA2UDmwMOA5cDtAWXA2UDzwWXA7QFDgNRAA8DUABRAA4DvAJQAA4D0QIOA5sD0QK8Ag4D6QLRApsDEgPpApsDNgMSA5sDcAM2A5sDmgNwA5sDbwOaA5UDbwNwA5oDNQM2A3ADNQNwA28DEQMSAzYDEQM2AzUD6ALpAhID6AISAxED0ALRAukC0ALpAugCuwK8AtECuwLRAtACuwI7AigC0AJGAjsC0AI7ArsC6AJbAkYC6AJGAtACEQNyAlsCEQNbAugCNQOQAnICNQNyAhEDbwO4AqUCbwOlApACbwOQAjUDlQPUAsYClQPGArgClQO4Am8DkAMEA/kCkAP5AuMCkAPjAtQCkAPUApUDHQMEA5ADjwMlAx0DjwMdA5ADjgMtAyUDjgMlA48DjQM/Ay0DjQMtA44DjAM/A40DiwM/A4wDQwM/A4sDigNDA4sDfwNDA4oDfwNCA0MDiQN/A4oDzAKxAr8CIQMDAxgDIQP8AgMDLgMhAyoDLgPmAvwCLgPXAuYCLgPMAtcCLgOhArECLgORAqECLgOEApECLgOxAswCLgP8AiEDNAMCAoQCNAOEAi4DfwMCAjQDiQMCAn8DmQMDAokDAwICAokDAwKAAYIBAwKCAYMBAwKDAYcBAwKHAY8BAwKPAZwBAwKcAacBAwKnAawBAwKsAbYBAwK2AbsBAwK7Ab8BAwK/AeEBAwLhAekBAwLpAfQBAwL0Af4BfwGAAQMCmQN/AQMCDQNOAE8ADQNPAH8BmAMNA38BmAN/AZkDDANOAA0DlgOzBWQDlgPOBbMFDQOYA5YDDQOWA2QDEw0uDSMNFQ0uDRMNEwwTDSMNBAwTDRMMBAwADAEMBAwHDAAMEwwGDAcMEwwSDAYMEwwHDAQMBwbQBdEFBwbRBRQGBgbQBQcGAQy7CxQGAQzIC7sLAQwUBtEFAAzHC8gLAAzICwEM0AXOBdEFywXOBdAFswXOBcsFygWzBcsFsgWzBcoFQQ0QDQgNQQ0IDTkNEA1JDQ8NEA1KDUkNQQ0ADkoNQQ1KDRANAQ4ADkENQg0BDkENTQ0WDQ8NSQ1NDQ8NTQ1ODRYOLg0VDRYNLg0WDU0NFQ4tDS4NFQ5NDRYOFQ4uDU0NFA0UDCQNFA0FDBQMLw0YDRQNLw0UDSQNFw0YDS8NGA4vDTANUA0XDS8NUA0vDRgOFw5PDVANFw5QDRgOEg1QDUwNFw1QDRINRA1LDQMORA0DDgIORA0CDkMNEQ1MDUsNEQ1LDUQNEg1MDRENCQ0RDUQNOg0JDUQNAwwFDAIMCAwFDAMMFAwFDAgMCQwUDAgMFQwUDAkMCAbSBdMFCAbTBQkGFQbSBQgGAwzJC8oLAgy8C8kLAgzJCwMMAgzSBRUGAgwVBrwLzwXTBdIFzwXMBdMFtAXNBcwFtAW1Bc0FtAXMBc8FQA1EDUMNQA06DUQNPA1ADT8NPA06DUANPQ1CDUENPQ07DT4NOQ07DT0NOQ09DUENOg08DTkNPA07DTkN5w39DYUN5w1ADv0NSA3nDYUN3A1ADucN1w3cDecN2w1ADtwN2w0/DkAO4A3bDdYNPw7bDeANGw4/DuAN4A3VDd8N1g3VDeANPg4aDt8N2g3fDdUN2g0+Dt8N2g09Dj4O2Q09DtoN5g3ZDdQN5g09DtkN+g09DuYNgg3mDUUNgg36DeYNSA3oDecNSA1ADegNPw1IDUcNPw1ADUgNQw3oDUANQw0CDugNAw5LDU8NEw4wDvYNEw72DQMOFw4DDk8NFw4TDgMOKg4wDhMODw72DTAO9w32DQ8OMQ4PDjAOEA4PDjEO+Q34DRAO8Q35DRAO7g3xDRAO7A0QDjEO7A3uDRAO6g3sDTEO3g3qDTEOzA0xDl8OzA3eDTEOxg3MDV8OYA6cDasNYA6rDa8NYA6vDbQNYA60DbkNYA65Db0NYA69DcYNYA7GDV8OXw2MDZMNXw2TDZwNXw1eDYwNXw1gDlkOXw1ZDlUOXw1VDlEOXw1RDk0OXw1NDkkOXw1JDkMOXw1DDjsOXw07DjcOXw03DjMOXw0zDicOXw0nDiMOXw0jDh0OXw2cDWAOBg5fDR0O/w1fDQYOwQ1fDf8NJg0lDV8NJg1fDcENCw73DQ8O4w33DQsOCw7kDeMNDA7kDQsO+A0MDhAO+A3kDQwOjA19DYcNkw2HDY4Nkw2MDYcNnA2ODZQNnA2TDY4Nqw2UDZ4Nqw2cDZQNrw2eDakNrw2rDZ4NtA2pDa0NtA2vDakNuQ2tDbENuQ20Da0NvQ2xDbYNvQ25DbENxg22DboNxg29DbYNzA26Db4NzA3GDboN3g2+DcMN3g3MDb4N6g3DDccN6g3eDcMN7A3HDckN7A3qDccN7g3JDc4N7g3sDckN8Q3ODdIN8Q3uDc4N+Q3xDdINpA3SDc4NpA2oDdINoA3ODckNoA2kDc4Nnw3JDccNnw2gDckNmg2fDccNmA3HDcMNmA2aDccNlQ3DDb4NlQ2YDcMNkA2+DboNkA2VDb4Nig26DbYNig2QDboNhg22DbENhg2KDbYNfg2xDa0Nfg2GDbENeg2tDakNeg1+Da0NeA2pDZ4NeA16DakNdg2eDZQNdg14DZ4NYg2UDY4NYg12DZQNWQ2ODYcNWQ1iDY4NVg2HDX0NVg1ZDYcNWA1eDV8NUw1eDVgNVA1TDVgNfQ2MDV4NVg19DVMNUw19DV4NCQzBCxUMCQzGC8ELKw0vDSQNMA0vDSsNJQ0rDSQNLA0lDSYNLA0rDSUN3QjYCdIJ3QjSCc4J3QjOCcAJ3QjACa4J3QiuCaoJ3QiqCY8J3QiPCYEJ3QiBCX0J3Qh9CWEJ3QhhCUsJ3QhLCSUJ3QglCRMJ3QgTCf0IgAi6CKgIUgiACGsIIQhACCUI3Aj8CBIJ3AgSCSQJ3AgkCUoJ3AhKCWAJ3AhgCXwJ3Ah8CYAJ3AiACY4J3AiOCakJ3AipCa0J3AitCb8J3Ai/Cc0J3AjNCdEJ3AjRCdcJ3AjXCdgJ3AjYCd0I9gcBCPsH9gf7B/cHuQjdCNAIuQjPCNwIuQjcCN0IDgj2B/oHDgj6BwAIDggBCPYHagjQCLoIagh/CKcIaginCLkIagi5CNAIPwggCCQITQi6CIAITQhSCE4ITQhOCEAITQghCA8ITQgPCAEITQiACFIITQgOCCAITQhRCGoITQhACCEITQggCD8ITQgBCA4ITQhqCLoIIAaxC74LEwYgBr4LFQa+C7wLFQYTBr4LCAYTBhUG0wUMBgkG0wXMBQwGDQbMBc0FDAbMBQ0GEAbNBbUFDQbNBRAGCQzFC8YLCAzFCwkMxQsIDAMMygvFCwMMvgvJC7wLFwNnA2YDFgNmA2UDFgMXA2YDDgMPAxYDDgMWA2UDZwPjAJcAFwPjAGcDDgAHAA0ADgALAAcAEgANABEAEgAOAA0AFgARABUAFgASABEAGQAVABoAGQAWABUAHQAaAB4AHQAZABoAIQAeACIAIQAdAB4AKwAiACwAKwAhACIAMQAsADIAMQArACwANQAyADYANQAxADIAOQA2ADoAOQA1ADYAPQA6AD4APQA5ADoAQwA+AEQAQwA9AD4ASQBEAFoASQBDAEQAXQBaAF4AXQBJAFoAfwBeAJcAfwBdAF4A4wB/AJcABwAKAAYACwAKAAcAVABYAGoAdwBUAGoAWQBUAFUAWQBYAFQAVQBrAFkAeABrAFUA/wECAgMC/wEDAv4B/QH+AfQB/QH/Af4B8wH0AekB8wH9AfQB6gHzAekB4gHpAeEB4gHqAekBwAHhAb8BwAHiAeEBvgG/AbsBvgHAAb8BugG7AbYBugG+AbsBtwG6AbYBsQG2AawBsQG3AbYBqwGsAacBqwGxAawBqAGrAacBpgGoAacBowGnAZwBowGmAacBlQGjAZwBkgGVAZwBkQGSAZwBkAGRAZwBkAGcAY8BiAGPAYcBiAGQAY8BhAGIAYcBhAGHAYMBgQGEAYMBgQGDAYIBfAGBAYIBfAGCAYABlAKAAoECkQKDAoACkQKEAoMCkQKAApQCvwKyAsECvwKxArICmgKUAqICmgKhApECmgKRApQCmgKiAqECrwKiArICrwKxAqECrwKhAqICrwKyArECxQLBAs0CxQLMAr8CxQK/AsECxQLNAswC1gLNAtsC1gLXAswC1gLMAs0C1gLbAtcC6gLbAusC6gLrAv8C6gLmAtcC6gLXAtsC7QL8AuYC7QLmAuoC7QLqAvwCAgP/AgoDAgMDA/wCAgPqAv8CAgP8AuoCGgMKAx4DGgMeAyMDGgMCAwoDGwMYAwMDGwMCAxoDGwMDAwIDHAMhAxgDHAMYAxsDJgMaAyMDJgMjAysDJgMbAxoDJwMhAxwDJwMcAxsDJwMbAyYDLwMrAzwDLwMmAysDKAMhAycDMAM8A0IDMAMmAy8DMAMvAzwDMAMnAyYDKQMqAyEDKQMhAygDMQMoAycDMQMnAzADMQMwA0IDMgMoAzEDMgMpAygDMgMxA0IDMwNCA0IDMwMqAykDMwMpAzIDMwMyA0IDNwMzA0IDNwMqAzMDNwMuAyoDOAMuAzcDOAM3A0IDOQM4A0IDOQMuAzgDOgNCA0EDOgM5A0IDOgM0Ay4DOgMuAzkDOwNBAz4DOwM+AzQDOwM6A0EDOwM0AzoDyAHHAckByAHFAccByAHJAcoBxgHDAcUBxgHFAcgBxAHBAcMBxAHDAcYBwgHTAcEBwgHBAcQB1AHbAdMB1AHTAcIB3AHfAdsB3AHbAdQB4AHjAd8B4AHfAdwB5AHnAeMB5AHjAeAB6AHrAecB6AHnAeQB7AHtAesB7AHrAegB7gH3Ae0B7gHtAewB+AH5AfcB+AH3Ae4B+gEAAvkB+gH5AfgBAQIQAgACAQIAAvoBEQIUAhACEQIQAgECFQIUAhECFQIYAhQCGQIYAhUCJwIoAjsCRgInAjsCPQIaAhsCPQM/A0MDggJ+ApUCUAIiAiMCUAIjAiQCUAIkAiUCRQIeAh8CRQIfAiACEAMkAx8DEAMfAwsDEAMLAwADygLcAs4CygLOAsICygLCArMCVwJGAlsCVwIlAiYCVwImAicCVwInAkYCVwJQAiUCYQJbAnICYQKJAlACYQJQAlcCYQJXAlsChQJyApAChQKJAmEChQJhAnICjgKFApACjgKJAoUCngKQAqUCngKOApACngKJAo4CsAKlArgCsAKeAqUCsAKJAp4CsAK2AokCSAIgAiECSAIhAiICSAJFAiACSAIiAlACugKwArgCugK2ArACwwK2AroCwwK4AsYCwwK6ArgCywLGAtQCywLVArYCywK2AsMCywLDAsYCXwJQAokCXwJIAlACXwJFAkgCXwJnAkUC2gLUAuMC2gLVAssC2gLLAtQCfQJfAokCfQJnAl8C3gLaAuMC3gLVAtoC7gLjAvkC7gLeAuMC7gLVAt4CkgKPAmcCkgJ9AokCkgJnAn0CkgKJArYCAQP5AgQDAQP6AtUCAQPuAvkCAQPVAu4CBQMEAx0DBQMBAwQDBQP6AgEDQAI9AhsCQAIbAhwCQAIcAh0CQAIdAh4CQAIeAkUCpgKPApICpgKSArYCEwMFAx0DEwP6AgUDGQMdAyUDGQMQA/oCGQMTAx0DGQP6AhMDUQJKAj0CUQI9AkACUQJFAmcCUQJAAkUCtwK2AtUCtwKmArYCtwKqAo8CtwKPAqYCIgMtAz8DIgMlAy0DIgMkAxADIgM/Az0DIgM9AywDIgMsAyQDIgMZAyUDIgMQAxkDWgJRAmcCWgJKAlECxAKqArcCxAK3AtUCYgJaAmcCYgJKAloCYgJYAkoCYgJnAo8CzwLVAvoCzwLEAtUCzwK9AqoCzwKqAsQCbQJYAmICbQJiAo8C2ALPAvoC2AK9As8CfwJtAo8CfwJgAlgCfwJYAm0C3QL6AhAD3QK9AtgC3QLYAvoC3QLKAr0CigJ/Ao8CigJgAn8CigJsAmACigKPAqoC5QLcAsoC5QLKAt0C5QLdAhAD5QIAA+wC5QLsAtwC5QIQAwADlgJsAooClgKKAqoCnQKqAr0CnQJsApYCnQKWAqoCnwJsAp0CnwJ+AmwCnwKdAr0CnwK9AsoCpAJ+Ap8CpAKfAsoCpAKzAqMCpAKjApUCpAKVAn4CpALKArMCQgM9A0MDPAMsAz0DPAM9A0IDKwMkAywDKwMsAzwDIwMfAyQDIwMkAysDHgMLAx8DHgMfAyMDCgMAAwsDCgMLAx4D/wLsAgAD/wIAAwoD6wLcAuwC6wLsAv8C2wLOAtwC2wLcAusCzQLCAs4CzQLOAtsCwQKzAsICwQLCAs0CsgKjArMCsgKzAsECogKVAqMCogKjArIClAKCApUClAKVAqICgQKCApQCJwAvAHwAgAAnAHwARwBhAGAARwBgAC8AKAAvACcAKABHAC8AYQBWAWAAYQBXAVYBywFWAVcBWAFBAEIAWAFXAUEAWAHLAVcBzAFYAVkBzAHLAVgByQHLAcwByQHMAcoBfQAwACoAgwB9ACoAggAqACkAgwAqAIIAegCCACkASAB6ACkASAAkACMASAAjAEcASABHAHkAegBIAHkAeQBHACgAgQB5ACgAgQAoACcAgQAnAIAAYwBYAWIAYwBZAVgBYwBiAEgAMABIACkAMABjAEgAKgAwACkATQALAA4ATQAOABIATQASABYATQAWABkATQAZAB0ATQAdACEATQAhACsATQArADEATQAxADUATQA1ADkATQA5AD0ATQA9AEMATQBDAEkATQBJAF0ATQBdAH8ATQB/AOMAFgPjABcDFgNNAOMACgALAE0ATAAKAE0ATQBRAFAATQBQAEwAVQB3AHgAVAB3AFUAUwBnAFcAdgBnAFMAUwB1AHYAUgB1AFMAUgBWAGYAdQBSAGYAfwF+AYABfQF+AX8BfAGAAX4BfgFLAAkAfQFLAH4BSgAJAEsACAAJAEoADAAIAEoAEAAMAEoAFAAQAEoAGAAUAEoAHAAYAEoAIAAcAEoAJgAgAEoALgAmAEoANAAuAEoAOAA0AEoAPAA4AEoAQAA8AEoARgBAAEoAXABGAEoAZABcAEoA4gBKABUD4gBkAEoAFAPiABUDCQAEAAUACQAIAAQAZADiAJYAZACWAF8AXABfAFsAXABkAF8ARgBbAEUARgBcAFsAQABFAD8AQABGAEUAPAA/ADsAPABAAD8AOAA7ADcAOAA8ADsANAA3ADMANAA4ADcALgAzAC0ALgA0ADMAJgAtACUAJgAuAC0AIAAlAB8AIAAmACUAHAAfABsAHAAgAB8AGAAbABcAGAAcABsAFAAXABMAFAAYABcAEAATAA8AEAAUABMADAAPAAQADAAQAA8ACAAMAAQAlgAUA2ID4gAUA5YAFQMNA2QDDAMNAxUDYwMVA2QDFANjA2IDFAMVA2MDVwBSAFMAVwBWAFIAygUKBg8GygUPBrIFzgjWCdAJzgjQCcwJzgjMCb4Jzgi+CawJzgisCagJzgioCY0JzgiNCX8Jzgh/CXsJzgh7CV8JzghfCUkJzghJCSMJzggjCREJzggRCfsIzgj7CNsIUAh+CGkIDQgjCB8I/wcjCA0IzQjaCPoIzQj6CBAJzQgQCSIJzQgiCUgJzQhICV4JzQheCXoJzQh6CX4JzQh+CYwJzQiMCacJzQinCasJzQirCb0JzQi9CcsJzQjLCc8JzQjPCdUJzQjVCdYJzQjWCc4IfQjOCLgIfQilCLcIfQi3CM0IfQjNCM4IHgj+BwwIIgj0B/gHIgj4B/4HIgj+Bx4ISwh9CLgISwh+CFAISwj0ByIISwi4CKYISwimCH4ISwgjCP8HSwhQCEwISwhMCD4ISwg+CCMISwj/B/kHSwj5B/UHSwj1B/QHSwgiCD0ISwhPCGgISwhoCH0IFAa7C70LEga9C7ALEgYUBr0LHwYSBrALyAu9C7sLAAzEC8cLAAwHDMQLBwzDC8QLBgzDCwcMwAsGDBIMwwsGDMALCgbLBQsGCgbKBcsFCwbLBdAFBgYLBtAFFAYSBgcGKQ0hDSINKg0iDSMNKg0pDSINLg0tDSoNLg0qDSMNXA3ADQQOXA0EDggOXA0IDh4OXA0eDiQOXA0kDiwOXA0sDjQOXA00DjgOXA04DjwOXA08DkYOXA1GDkoOXA1KDk4OXA1ODlIOXA1SDlcOXA1XDloOXA1aDl0OIQ3ADVwNIg0hDVwNxQ1dDl4OxQ28DV0OuA1dDrwNyw1eDi4Oyw3FDV4Osw1dDrgN3Q3LDS4Org1dDrMN6Q3dDS4Oqg1dDq4N6w3pDS4Omw1cDV0Omw1dDqoNkg1cDZsNDQ7rDS4ODQ7tDesNDQ7wDe0N8g3wDQ0Oiw1cDZIN8w3yDQ0OXQ1cDYsNDg4NDi4OLw4ODi4O9Q30DQ4O9Q0ODi8OXQ1XDVwNUg1RDVcNUg1XDV0NfA1dDYsNVQ1SDXwNUg1dDXwNWg1VDXwNWg18DYkNZQ2JDY8NZQ2PDZcNZQ1aDYkNdw2XDaINdw1lDZcNeQ2iDawNeQ13DaINew2sDbANew15DawNfw2wDbINfw17DbANiA2yDbcNiA1/DbINjQ23DbsNjQ2IDbcNkQ27Db8NkQ2NDbsNlg2/DcQNlg2RDb8NmQ3EDcgNmQ2WDcQNnQ3IDcoNnQ2ZDcgNoQ3KDc0NoQ2dDcoNow2hDc0NpQ3NDc8NpQ2jDc0NPg1GDUUN5Q1FDeYNPQ0+DUUNPQ1FDeUNfA2LDZINiQ2SDZsNiQ18DZINjw2bDaoNjw2JDZsNlw2qDa4Nlw2PDaoNog2uDbMNog2XDa4NrA2zDbgNrA2iDbMNsA24DbwNsA2sDbgNsg28DcUNsg2wDbwNtw3FDcsNtw2yDcUNuw23DcsNvw3LDd0Nvw3dDekNvw27DcsNxA3pDesNxA2/DekNyA3rDe0NyA3EDesNyg3tDfANyg3IDe0NzQ3wDfINzQ3KDfANzw3NDfINDQ4JDvMN8w0JDuENCg7iDeENCg7hDQkOCg4ODvQN4g0KDvQNAA5ODUoNFg5ODQAOEg4WDgAO9Q0SDgAOLw4pDhIOLw4SDvUN5Q0BDkINPQ3lDUINTQAWAw8DUQBNAA8DfwNBA0IDfwM+A0EDfwM0Az4DfwFPAEsAfwFLAH0BSwBOAEoASwBPAE4ADAMVA0oADANKAE4ATg1NDUkNSg1ODUkNEQ4qDS0NFQ4RDi0NFg4RDhUOEg4RDhYOTA1PDUsNUA1PDUwNFw4YDhQOEw4XDhQOMA0UDhgOMA0rDRQOPA0/DUcNRg2CDUUNgA2DDYINgA2CDUYNOw2ADUYNgQ2ADTsNhQ2EDYENRw2FDYENSA2FDUcNPA2BDTsNPA1HDYENRg0+DTsNGw78Df0NGw79DUAOPw4bDkAOhQ39DfwNhQ38DYQNGg5EDkUOGg5FDhsOGg4bDuAN3w0aDuAN+g37DRoOPQ4aDj4OPQ76DRoO+w36DYINgw37DYINKg4xDjAOKw4xDioOKw0sDbUNFA61Df4NFA7+DQcOFA4HDhwOFA4cDiIOFA4iDiYOFA4mDjIOFA4yDjYOFA42DjoOFA46DkIOFA5CDkgOFA5IDkwOFA5MDlAOFA5QDlQOFA5UDlgOFA5YDlwOFA5cDmQOFA4rDbUNYw4rDhQOYw4UDmQOKg4TDisOEw4UDisODw4MDgsOEA4MDg8OYw5fDjEOKw5jDjEOXw5kDmAOYw5kDl8O/g21DcEN/g3BDf8NBw7/DQYOBw7+Df8NHA4GDh0OHA4HDgYOIg4dDiMOIg4cDh0OJg4jDicOJg4iDiMOMg4nDjMOMg4mDicONg4zDjcONg4yDjMOOg43DjsOOg42DjcOQg47DkMOQg46DjsOSA5DDkkOSA5CDkMOTA5JDk0OTA5IDkkOUA5NDlEOUA5MDk0OVA5RDlUOVA5QDlEOWA5VDlkOWA5UDlUOXA5ZDmAOXA5YDlkOZA5cDmAOtQ0sDSYNtQ0mDcENIwACAEEAIwAAAAIARwAjAGEAVwEjAEEAVwFhACMAAgBCAEEAAgADAEIAJAADAAEAJABiAFgBJABIAGIAQgAkAFgBQgADACQAIwAkAAEAAAAjAAEAKA4SDikOEQ4oDmIOYQ4RDmIOwg0pDSoNwg0qDREO7w3CDREOWw4RDmEOBQ7vDREOVg4RDlsOGQ4FDhEOUw4RDlYOHw4ZDhEOTw4RDlMOJQ4fDhEOSw4RDk8OLQ4lDhEORw4RDksONQ4tDhEOQQ4RDkcOOQ41DhEOOQ4RDkEOEQ4SDigOKQ3ADSENKQ3CDcANWw5hDl0OWw5dDloOVg5XDlIOVg5aDlcOVg5bDloOUw5WDlIOTw5SDk4OTw5TDlIOSw5ODkoOSw5PDk4ORw5KDkYORw5LDkoOQQ5GDjwOQQ5HDkYOOQ48DjgOOQ5BDjwONQ44DjQONQ45DjgOLQ40DiwOLQ41DjQOJQ4sDiQOJQ4tDiwOHw4kDh4OHw4lDiQOGQ4eDggOGQ4fDh4OBQ4IDgQOBQ4ZDggO7w0EDsAN7w0FDgQOwg3vDcANYQ5iDl4OYQ5eDl0OLg5eDmIOLg5iDigOKQ4vDi4OKQ4uDigODg4JDg0ODg4KDgkORQ78DRsORQ6EDfwNIQ6EDUUOaA5FDmYOaA4hDkUOgQ2EDSEOgA0hDiAOgA2BDSEOZw5EDiAOgw0gDkQOZQ5EDmcO+w2DDUQOGg77DUQOIA6DDYANRA5mDkUOZQ5mDkQOAAABAAMAAgAAAAMAZw5oDmYOZQ5nDmYOZw4hDmgOIA4hDmcOcg1jDWwNbA1tDXINbA1oDW0NbA1nDWgNYw1nDWwNaw1jDXINaQ1oDWcNaQ1nDWMNaQ1jDWsNcA1yDW0NcA1tDWgNcA1oDWkNcA1pDWsNcA1rDXINYA1bDW8NZg1gDW8Nbg1mDW8Nbw11DXQNcQ1vDXQNbg1vDXENbw1bDWENbw1hDXUNZg1uDXENcw1xDXQNcw1gDWYNcw1mDXENag10DXUNag11DWENZA1hDVsNZA1bDWANZA1qDWENZA1zDXQNZA1gDXMNZA10DWoNAQ1CDC8MAQ3vDEIMOgxCDEMMLww6DDwMLww8DDYMLww2DDgMLww4DDIMLwwyDDQMLww0DCwMLwwsDDAMLwxCDDoM7wzuDEEM7wxBDEIMAQ0CDf0MAQ39DPsMAQ37DPkMAQ35DPcMAQ33DPUMAQ31DPMMAQ3zDPIM7wzyDPAM7wwBDfIMAQ0wDAINAQ0vDDAMTAxCDEEMRQxDDEIMRwxCDEwMRwxFDEIMSQxHDEwMSwxMDFAMSwxJDEwMUQxLDFAM6gxDDEUM8Aw6DEMM8AxDDOoM8gw6DPAMLAwCDTAMLAz9DAINNAz7DP0MNAz9DCwMMgz5DPsMMgz7DDQMOAz3DPkMOAz5DDIMNgz1DPcMNgz3DDgMPAzzDPUMPAz1DDYMOgzyDPMMOgzzDDwM7gziDEwM7gxMDEEM5AzgDN8M5AzfDOIM5gzkDOIM7wziDO4M6AziDO8M6AzmDOIM6gzoDO8M8AzqDO8MUwxRDFAMUwxQDFUMVwxVDFkMVwxTDFUMWwxZDF0MWwxXDFkMXwxdDGEMXwxbDF0MYwxhDGUMYwxfDGEMZwxlDHEMZwxjDGUMdwxxDHkMdwxnDHEMewx5DH0Mewx3DHkMfwx9DIEMfwx7DH0MgwyBDIUMgwx/DIEMhwyFDIkMhwyDDIUMiwyJDI0MiwyHDIkMjwyNDJEMjwyLDI0MlAyRDJUMlAyPDJEMmgyVDJkMmgyUDJUMmQxVDFAMmQxZDFUMmQxdDFkMmQxhDF0MmQxlDGEMmQxxDGUMmQx5DHEMmQx9DHkMmQyBDH0MmQyFDIEMmQyJDIUMmQyNDIkMmQyRDI0MmQyVDJEMTAyZDFAMqgymDKEMrgyqDKEMsgyuDKEMtgyyDKEMugy2DKEMvgy6DKEMwgy+DKEMxgzCDKEMywzGDKEMzwzLDKEM0wzPDKEM1wzTDKEM2wzXDKEM3wzbDKEM4gyhDJkM4gyZDEwM4gzfDKEMSQxLDOQMSQzkDOYMRwzmDOgMRwxJDOYMRQzoDOoMRQxHDOgMmgxLDFEMmgyPDJQMmgyLDI8MmgyHDIsMmgyDDIcMmgx/DIMMmgx7DH8Mmgx3DHsMmgxnDHcMmgxjDGcMmgxfDGMMmgxbDF8MmgxXDFsMmgxTDFcMmgxRDFMMogzkDEsMogxLDJoM4AzkDKIMqAyiDKQM3AzgDKIMrAyiDKgM2AzcDKIMsAyiDKwM1AzYDKIMtAyiDLAMuAyiDLQM0AzUDKIMvAyiDLgMzAzQDKIMwAyiDLwMyAzMDKIMxAyiDMAMxAzIDKIM2wzfDOAM2wzgDNwM1wzcDNgM1wzbDNwM0wzYDNQM0wzXDNgMzwzUDNAMzwzTDNQMywzQDMwMywzMDMgMywzPDNAMxgzIDMQMxgzLDMgMwgzEDMAMwgzGDMQMvgzADLwMvgzCDMAMugy8DLgMugy+DLwMtgy4DLQMtgy6DLgMsgy0DLAMsgy2DLQMrgywDKwMrgyyDLAMqgysDKgMqgyuDKwMpgyoDKQMpgyqDKgMoQykDKIMoQymDKQMogyaDJkMoQyiDJkMlAuQC48LkguQC5QLlwuUC48LmAuUC5cLeAtwC3QLfAtwC3gLhAtwC3wLiAtwC4QLjAtwC4gLkAtwC4wLXQZwC5ALVwZbBl0GUwZXBl0GTwZTBl0GSwZPBl0GRwZLBl0GQwZdBpALQwZHBl0GPwaQC5ILPwZDBpALPwaSC5QLPQY/BpQLNwaUC5gLNwY9BpQLmAs2BjcGlws2BpgLjws2BpcLhwuPC4sLfwuPC4cLdwt/C3sLdwuPC38LcwuPC3cLZgtzC24LZgtuC2oLYAtzC2YLUgtgC1gLUguPC3MLUgtzC2ALPwtSC0gLPwuPC1ILQgY/C4UGQgY2Bo8LQgaPCz8LfgZCBoUGeAZCBn4GSgZGBkIGdAZCBngGTgZKBkIGbwZCBnQGUgZOBkIGawZCBm8GVgZSBkIGYwZCBmsGWgZWBkIGXwZCBmMGXwZaBkIGjwuQC4wLiwuMC4gLiwuPC4wLhwuIC4QLhwuLC4gLfwuEC3wLfwuHC4QLewt8C3gLewt/C3wLdwt4C3QLdwt7C3gLcwt0C3ALcwt3C3QLbgtwC2wLbgtzC3ALagtsC2gLagtuC2wLZgtoC2QLZgtqC2gLYAtkC1wLYAtmC2QLWgtgC1wLWAtgC1oLVgtYC1oLUgtYC1YLSgtSC1YLSAtKC0YLSAtSC0oLRAtIC0YLPwtEC0ALPwtIC0QLPQY3BjYGQgY9BjYGQwY/Bj0GQwY9BkIGRwZDBkIGRwZGBkoGRwZCBkYGSwZKBk4GSwZHBkoGTwZOBlIGTwZLBk4GUwZSBlYGUwZPBlIGVwZWBloGVwZTBlYGWwZXBloGXQZaBl8GXQZbBloGYAZfBmMGYAZdBl8GaQZjBmsGaQZgBmMGbQZrBm8GbQZpBmsGcQZvBnQGcQZtBm8GdgZ0BngGdgZxBnQGfAZ4Bn4GfAZ2BngGhgZ+BoUGhgZ8Bn4GhgZAC0QLfAZGC0oLfAZEC0YLfAaGBkQLdgZWC1oLdgZKC1YLdgZ8BkoLcQZaC1wLcQZ2BloLbQZcC2QLbQZxBlwLaQZoC2wLaQZkC2gLaQZtBmQLYAZsC3ALYAZpBmwLXQZgBnALhgaFBj8LhgY/C0ALlgWXBZIFlgWSBZAFlgWQBY4FlgWOBYwFlgWMBYoFlgWKBYgFlgWIBYcFhAWHBYUFhAWWBYcFiAWsA4cFiAWuA6wDigWnA64DigWuA4gFjAWpA6cDjAWnA4oFjgWjA6kDjgWpA4wFkAWlA6MDkAWjA44FkgWcA6UDkgWlA5AFlwWgA5wDlwWcA5IFfwXQA+ADhQWsA9ADhQXQA38FhwWsA4UFhAWFBX8FhAV/BX0FdwWDBYQFdwV7BXkFdwV9BXsFdwWEBX0FdAV5BXUFdAV3BXkFhAXPA58DlgWEBZ8DlwWfA6ADlgWfA5cFrAPPA9ADnwOsA64DnwOuA6cDnwOnA6kDnwOpA6MDnwOjA6UDnwOlA5wDnwOcA6ADnwPPA6wD9APPA84D4APQA88D6APPA/QD6APgA88D7gPoA/QD8gP0AwsE8gPuA/QDDATyAwsE8gN5BXsF7gN7BX0F7gPyA3sF6AN9BX8F6APuA30F4APoA38FcQV1BXAFcQV0BXUFbQVwBWsFbQVxBXAFaQVrBWcFaQVtBWsFZQVnBWMFZQVpBWcFYQVjBV8FYQVlBWMFXQVfBVsFXQVhBV8FWQVbBVMFWQVdBVsFUQVTBU8FUQVZBVMFTQVPBUsFTQVRBU8FSQVLBUcFSQVNBUsFRQVHBUMFRQVJBUcFQQVDBT8FQQVFBUMFPQU/BTwFPQU8BTkFPQVBBT8FOAU5BTUFOAU9BTkFMwU1BTQFMwU4BTUF+wQMBBAE+wQQBBQE+wQUBCIE+wQiBCYE+wQmBD4E+wQ+BEcE+wRHBFAE+wRQBG4E+wRuBIgE+wSIBKoE+wSqBLkE+wS5BN8E+wTfBOQE+wTkBOsE+wTrBPEE+wTyAwwEeQXyA/sENAV5BfsEdQV5BTQFOQU0BTUFcAV1BTQFPAU0BTkFawVwBTQFPwU0BTwFZwVrBTQFQwU0BT8FRwU0BUMFYwVnBTQFSwU0BUcFXwVjBTQFTwU0BUsFWwVfBTQFUwVbBTQFUwU0BU8FhAWDBc4DhAXOA88DdwX0A84DgwV3Bc4D+gQPBAsE+gQTBA8E+gQhBBME+gQlBCEE+gQ9BCUE+gRLBD0E+gRWBEsE+gR4BFYE+gSQBHgE+gSvBJAE+gS+BK8E+gThBL4E+gTmBOEE+gTuBOYE9AP6BAsEPQU4BTMFQQU9BTMFRQVBBTMFSQVFBTMFTQVJBTMFUQVNBTMFWQVRBTMFXQVZBTMFYQVdBTMFZQVhBTMFaQVlBTMFbQVpBTMFcQVtBTMFdAVxBTMFdwUzBfoEdwX6BPQDdwV0BTMFDAQLBA8EEAQPBBMEEAQMBA8EFAQTBCEEFAQQBBMEIgQhBCUEIgQUBCEEJgQlBD0EJgQiBCUEPgQmBD0ERwQ9BEsERwQ+BD0EUARLBFYEUARHBEsEbgRWBHgEbgRQBFYEiAR4BJAEiARuBHgEqgSQBK8EqgSIBJAEuQSvBL4EuQSqBK8E3wS+BOEE3wS5BL4E5AThBOYE5ATfBOEE6wTmBO4E6wTkBOYE8QTuBPoE8QTrBO4E+wTxBPoENAX7BPoEMwU0BfoEqwPMA54DqwPLA8wDrQOrA54DrwOtA54DqAOvA54DogOoA54DpAOiA54DpgOkA54DnQOmA54DkwWmA50DkwWdA5QFkQWkA6YDkQWmA5MFjwWiA6QDjwWkA5EFjQWoA6IDjQWiA48FiwWvA6gDiwWoA40FiQWtA68DiQWvA4sFhgWrA60DhgWtA4kFhgXLA6sDgAXLA4YFfgXhA8sDfgXLA4AFzAPLA+EDzAPhA+oD9QPNA8wD9QPvA/MD9QPqA+8D9QPMA+oDDgTzAw0EDgT1A/MDngOBBZUFngPMA4EFlAWdA54DlAWeA5UFhgWVBYEFhgWBBYAFiQWVBYYFiwWVBYkFjQWVBYsFjwWVBY0FkQWVBY8FkwWVBZEFlAWVBZMFcwVyBXgFdgV6BXwFdgV4BXoFdgVzBXgFgQV8BX4FgQV+BYAFgQV2BXwFggV2BYEF6gPhA34F6gN+BXwF7wN8BXoF7wPqA3wF8wN6BXgF8wPvA3oFEgQOBA0EEgQNBBEEGgQRBBkEGgQSBBEEJAQZBCMEJAQaBBkEKAQjBCcEKAQkBCMEQAQnBD8EQAQ/BEwEQAQoBCcETgRMBFUETgRABEwEaQRVBHMEaQROBFUEeQRzBIkEeQRpBHMElQSJBKwElQR5BIkEsgSsBL0EsgSVBKwExgS9BOAExgSyBL0E4gTgBOUE4gTGBOAE5wTlBOwE5wTiBOUE7wTsBPIE7wTnBOwE/gTyBP0E/gTvBPIE/QQRBA0E/QQZBBEE/QQjBBkE/QQnBCME/QQ/BCcE/QRMBD8E/QRVBEwE/QRzBFUE/QSJBHME/QSsBIkE/QS9BKwE/QTgBL0E/QTlBOAE/QTsBOUE/QTyBOwE8wP9BA0EOwU3BTEFQAU7BTEFRAVABTEFSAVEBTEFTAVIBTEFUAVMBTEFVgVQBTEFXAVWBTEFYAVcBTEFZAVgBTEFaAVkBTEFbAVoBTEFbwVsBTEFcgVvBTEFeAVyBTEFeAUxBf0EeAX9BPMDgQXMA80DggWBBc0DdgXNA/UDggXNA3YFMgVuBXMFMgVqBW4FMgVmBWoFMgViBWYFMgVeBWIFMgVaBV4FMgVSBVoFMgVOBVIFMgVKBU4FMgVGBUoFMgVCBUYFMgU+BUIFMgU6BT4FMgU2BToFdgUyBXMF5wTvBP4E4gTnBP4ExgTiBP4EsgTGBP4ElQSyBP4EeQSVBP4EaQR5BP4ETgRpBP4EQAROBP4EKARABP4EJAQoBP4EGgQkBP4EEgQaBP4EDgQSBP4E9QP+BDIF9QMyBXYF9QMOBP4EbwVyBXMFbwVzBW4FbAVuBWoFbAVvBW4FaAVqBWYFaAVsBWoFZAVmBWIFZAVoBWYFYAViBV4FYAVkBWIFXAVeBVoFXAVgBV4FVgVaBVIFVgVcBVoFUAVSBU4FUAVWBVIFTAVOBUoFTAVQBU4FSAVKBUYFSAVMBUoFRAVGBUIFRAVIBUYFQAVCBT4FQAVEBUIFOwU+BToFOwVABT4FNwU6BTYFNwU7BToFMQU2BTIFMQU3BTYFMgX+BP0EMQUyBf0EPAY1BjQGQAY8Bj4GQQY8BkAGQQY1BjwGbwuNC4kLbwuJC4ULbwuFC30Lbwt9C3kLbwt5C3ULbwt1C3ELPgaRC40LQAY+Bo0LQAaNC28LXAZYBlQGXAZUBlAGXAZQBkwGXAZMBkgGXAZIBkQGXAZEBkAGXAZABm8LPgY8BpMLPgaTC5ELPAY0BpULPAaVC5MLlQs1BpYLlQs0BjUGVwtfC2ULigttC3ILigtyC3YLigt2C3oLigt6C34Ligt+C4YLPgtHC1ELPgtRC1cLPgtlC2kLPgtpC20LPguKC44LPgtXC2ULPgttC4oLdwZ9BoQGcwZ3BoQGYgZqBm4GYgZuBnMGYgZzBoQGVQZZBl4GVQZeBmIGTQZRBlUGSQZVBmIGSQZNBlUGRQZJBmIGQQaEBj4LQQY+C44LQQZiBoQGQQZFBmIGNQaOC5YLNQZBBo4LQQZABkQGRQZEBkgGRQZBBkQGSQZIBkwGSQZFBkgGTQZMBlAGTQZJBkwGUQZQBlQGUQZNBlAGVQZUBlgGVQZRBlQGWQZYBlwGWQZVBlgGXgZcBmEGXgZZBlwGYgZhBmgGYgZeBmEGagZoBmwGagZiBmgGbgZsBnAGbgZqBmwGcgZuBnAGcwZuBnIGdQZzBnIGdwZzBnUGeQZ3BnUGfQZ5Bn8GfQZ3BnkGggZ9Bn8GhAaCBoMGhAZ9BoIGkwuNC5ELkwuOC40LlguTC5ULlguOC5MLiQuNC44LiQuKC4YLiQuOC4oLhQuGC34LhQuJC4YLfQt+C3oLfQuFC34LeQt6C3YLeQt9C3oLdQt2C3ILdQt5C3YLcQt1C3ILbwtyC20LbwtxC3ILawttC2kLawtvC20LZwtpC2ULZwtrC2kLYwtlC18LYwtnC2ULWwtjC18LWQtfC1cLWQtbC18LVQtXC1ELVQtZC1cLSQtVC1ELRwtJC1ELRQtJC0cLQwtFC0cLPgtDC0cLPQtDCz4LXAZvC2sLYQZrC2cLYQZcBmsLaAZnC2MLaAZhBmcLbAZjC1sLbAZoBmMLcAZbC1kLcAZsBlsLcgZZC1ULcgZwBlkLdQZVC0kLdQZyBlULeQZJC0ULeQZ1BkkLfwZFC0MLfwZ5BkULggZDCz0LggZ/BkMLgwaCBj0LgwY9Cz4LhAaDBj4LOQw/DC4MOQw+DD8MOww5DC4MPQw7DC4MNww9DC4MMQw3DC4MMwwxDC4MNQwzDC4MLQw1DC4MOwzxDDkMOwz0DPEMPQz2DPQMPQz0DDsMNwz4DPYMNwz2DD0MMQz6DPgMMQz4DDcMMwz8DPoMMwz6DDEMNQz+DPwMNQz8DDMMLQz/DP4MLQz+DDUM8Qw+DDkM6ww+DPEM6QxEDD4M6Qw+DOsMPww+DEQMPwxEDEYMTQxADD8MTQxIDEoMTQxGDEgMTQw/DEYMTwxKDE4MTwxNDEoMAA0uDD8M7AwADT8MAA0tDC4M/wwtDAANAA3xDPQMAA30DPYMAA32DPgMAA34DPoMAA36DPwMAA38DP4MAA3+DP8M7AzrDPEM7AzxDAAN3gzdDOMM4QzlDOcM4QzjDOUM4QzeDOMM7AznDOkM7AzpDOsM7AzhDOcM7QzhDOwMRAzpDOcMRgxEDOcMSAznDOUMSAzlDOMMSAxGDOcMSgxIDOMMUgxPDE4MUgxODFQMVgxUDFgMVgxSDFQMWgxYDFwMWgxWDFgMXgxcDGAMXgxaDFwMYgxgDGQMYgxeDGAMZgxkDHAMZgxiDGQMdgxwDHgMdgxmDHAMegx4DHwMegx2DHgMfgx8DIAMfgx6DHwMggyADIQMggx+DIAMhgyEDIgMhgyCDIQMigyIDIwMigyGDIgMjgyMDJAMjgyQDJIMjgyKDIwMkwySDJYMkwyODJIMmAyWDJcMmAyTDJYMlwxUDE4MlwxYDFQMlwxcDFgMlwxgDFwMlwxkDGAMlwxwDGQMlwx4DHAMlwx8DHgMlwyADHwMlwyEDIAMlwyIDIQMlwyMDIgMlwyQDIwMlwySDJAMlwyWDJIMSgyXDE4MpwyjDJ8MqwynDJ8MrwyrDJ8MswyvDJ8MtwyzDJ8Muwy3DJ8Mvwy7DJ8Mwwy/DJ8MxwzDDJ8MyQzHDJ8MzQzJDJ8M0QzNDJ8M1QzRDJ8M2QzVDJ8M3QzZDJ8M4wzdDJ8M4wyfDJcM4wyXDEoM7Aw/DEAM7QzsDEAM4QxADE0M7QxADOEMoAzaDN4MoAzWDNoMoAzSDNYMoAzODNIMoAzKDM4MoAzFDMoMoAzBDMUMoAy9DMEMoAy5DL0MoAy1DLkMoAyxDLUMoAytDLEMoAypDK0MoAylDKkM4QygDN4MjgyTDJgMigyODJgMhgyKDJgMggyGDJgMfgyCDJgMegx+DJgMdgx6DJgMZgx2DJgMYgxmDJgMXgxiDJgMWgxeDJgMVgxaDJgMUgxWDJgMTwxSDJgMTQyYDKAMTQygDOEMTQxPDJgM3QzeDNoM2QzaDNYM2QzdDNoM1QzWDNIM1QzZDNYM0QzSDM4M0QzVDNIMzQzODMoMzQzRDM4MyQzNDMoMxwzKDMUMxwzJDMoMwwzFDMEMwwzHDMUMvwzBDL0MvwzDDMEMuwy9DLkMuwy/DL0Mtwy5DLUMtwy7DLkMswy1DLEMswy3DLUMrwyxDK0MrwyzDLEMqwytDKkMqwyvDK0MpwypDKUMpwyrDKkMowylDKAMowynDKUMnwyjDKAMoAyYDJcMnwygDJcM"},"topHousing":{"v":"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V+kP9TocV+kQ9TroV+kQ9ccXWOnQ9FjkWOnX9LEbWOnj9D7kWOno9MwbWOny9CLkWOn29OgbWOn+9AXkWOkC9QYcWems9H/kWems9DvoWems9MUXWems9IIbWem/9GzkWenD9JgbXOms9DUNYune9Nn4Yune9DQNYuk29wH3Yuk298/4Yuk292ANYuk296IQYuma92z5Yuma96IQYuny+Qf3Yuny+Vz5cukiBmvsdOms9CANeene9CANg+k6BpUTi+ms9AoNjene9AsNnums9PEMn+ne9PMMr+ms9NYMr+ne9NoMu+ma96IQu+ma9yoSvOk296IQvOk29ykSvene9L8Mvums9LkMwumeBmvsx+ne9KMMyOms9JsMy+mqBpUTz+ne9IYM0Oms9HwM1Oms9GAM1One9GkM1ene9FgM1ums9Nr41ums9EMM1une9Nn41une9EYMHeoTB2vsHeoTB5UTf+p5B2vsf+p5B5UTrup69uLrrup69h4Uruo29+Lrruo292Lsruo2958Truo29x4U6+rUB2vs6+rUB5UTYOslCGvsYOslCJUTfuus9BTsfuus9OwTfus29xTsfus299vufus29ykSfus29+wTfuua92vsfuua993ufuua9yoSfuua95UTfusgA2vsfusgA5UT3OtqCGvs3OtqCJUTXeyiCGvsXeyiCJUT5OzOCGvs5OzOCJUTb+3sCGvsb+3sCJUT/O38CGvs/O38CJUTLe78CM7xLe78CHsHLe50Cc7xLe50CXsHLu78CCIHLu4kCYzxLu4kCSMHLu5MCYzxLu5MCSMHMe78CFHxMe4kCU/xMe4kCQMIMe5MCU/xMe5MCQMIMe50CVHxM+78CHTyM+78CNMGM+4kCXTyM+4kCdQGM+5MCXTyM+5MCdQGM+50CXTyM+50CdQGNO78CC4INO50CS8INe4kCRjxNe5MCRjxOe78CCr0Oe78CD/1Oe78CJ/3Oe78CK/4Oe78CEr6Oe78CDn7Oe78CAv9Oe78CGwAOe78CBQBOe78CAQCOe78CPEDOe78CN0EOe78CCEKOe78CBELOe78COcMOe78CFIOOe50CSr0Oe50CT/1Oe50CZ/3Oe50Ca/4Oe50CUr6Oe50CTn7Oe50CQv9Oe50CWwAOe50CRQBOe50CQQCOe50CfEDOe50Cd0EOe50CSEKOe50CREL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/Bd39iUc/xeI+n4YDBiI+prnGhgZ+tEZGxiI+koYHxh19tvjIBhz+ufmIBhz+hoZIxh19iUcJBiI+srnLxhM+pTmMBgb+kPmMRiI+hIYNRhz9tvjNhiI+v3nPhhN+loZQRiI+t4XRBiI+jHoShiI+q4XSxhx9tvjSxhx9iYcTBiI+mfoThiI+okXTxiI+p/oTxiI+mDsTxiI+qETTxiI+mIXUxgc+pgZXRgQ9cnjXRgQ9TgcYhhP+tXmaBg0+qvmaBg0+lUZaxhP+h8ZbBge+oXmbRiG+p/obRiG+mDsbRiG+qETbRiG+mIXehhz+nbnehhz+ooYhhgf+lsZixiB+p/oixiB+mDsixiB+qETixiB+mIXlBho9iMclhhP+iLnnRhn9t7jnRhP+tAYoRgf+szmpxh6+p/opxh6+mDspxh6+qETpxh6+mIXqRhP+kfnrhhz+hrorhhz+ucXshgg+hgZvBgQ9TQcvRhP+o0Ywxhv+p/owxhv+mDswxhv+qETwxhv+mIXxRgQ9c7jyxhO+pPnzhgg+hjnzxg0+k/nzxg0+rIY2Rgg+tIY3BhP+jQY3Rhj9hwc3hhh+p/o3hhh+mDs3hhh+qET3hhh+mIX5RhO+u3n5xhO+gsY8Bhi9ujj8xgf+mjn9hhQ+p/o9hhQ+mDs9hhQ+qET9hhQ+mIX+Rge+ogYChk0+gnoChk0+vgXDRk9+p/oDRk9+mDsDRk9+qETDRk9+mIXEBkc+r3nFRkc+jEYGRms9E/tGRms9CHwGRms9OAPGRms9LgSGRkQ9U/tGRkQ9RnwGRkQ9egPGRkQ9bkSGhkQ9SYcIhko+p/oIhko+mDsIhko+qETIhko+mIXJRkY+hboKhkX+swXLRkQ9d/jLxkV+lroNRkQ+p/oNRkQ+mDsNRkQ+qETNRkQ+mIXOBlf9gocQRlf9vnjfxkQ9Q0ckRkQ9frjkRle9hHkmhle9uwb3hle9jDk4hkQ9ekb8xkQ9SDk+Rld9sUbKRpd9lXkPxoQ9bsbUBoQ9VDkUxpc9pMbcBpc9oDkmBoQ9YMbpxoQ9YnkqBpa9lkbsxpZ9rHk6hoQ9UIb8hpV9ufk9RpV9hcb+BoQ9czkLBtP9iLlNBsQ9fkaPBtN9swaQRsQ9RblVxsE96PwVxsE914PYRtH9mLlbBus9BLpbBus9CHwbBus9OAPbBus9O4WbBsQ9RLpbBsQ9RnwbBsQ9egPbBsQ9e4WdxsQ9agaextB9nwaghsQ9WjlkBs89qXlsBsQ9VEasRsz9iYauRsQ9cDluhsv9uzl3Rsg9jbm3Rsg9ssZ4BsQ9fQZ6BsQ9R7m+hsO9oHmABwJ9m0ZBhwQ9ZMZDBwQ9YDmDBz/9brmGhzu9fPmGhzu9Q4ZIRwQ9S4ZIRzk9ekYIxzg9SrnJRwQ9ebmJhzd9cQYKhzX9WLnKxzV9YwYLBzU9YfnLRzT9a3nLRzT9VQYMhwQ9cYYMxwQ9UTnNxwQ9aLnNxwQ9V4Y","i":"iwiKCIYIiwiGCIcIjwiKCI0IhgiKCI8IewoDCwEL3ggBC98I3gh7CgEL7wh6CnsK7wh7Ct4I5QjuCO8I3QjvCN4I3QjlCO8IVAaUCJUIhwiTCJQIjwjdCJMIjwiHCIYIjwjlCN0IjwiTCIcIsgaUCFQGsgaHCJQIsQaHCLIGVgayBlQGsQaLCIcIsQaHBosIjQaHBrEGqwGsATMAMgCrATMAnQEKAqsBnQGrATIAoQEKAp0BowEKAqEBrgEKAqMBsAEKAq4BswEKArAB0wEKArMB3wEKAtMB4gEKAt8B5AEKAuIB5gEKAuQB7QEKAuYB8AEKAu0BigiHBoYGigiLCIcGjQiKCIYGYAHwAO0AYAHyAPAAYAH2APIAYAH6APYAYAH/APoAYAEFAf8AYAELAQUBYAEXAQsBYAEkARcBYAEpASQBYAE1ASkBYAFBATUBYAFGAUEBYAFTAUYB7ABgAe0A9wFgAewA0QrrCOoI0ArqCOcI0ArRCuoIqgExADAAqgHsADEACQLsAKoBCQL3AewAqQGqATAATAyHC4YLGQxMDIYLGQyGCzULGQw1CzQLSwxMDBkMSwwZDBgMiQiMCIUGiQiFBoQGiAiJCIQGzwrmCOkIzgrPCukIzgrpCOgIFgwzCzILFgxKDBcMhQsWDDILSQxKDBYMSQwWDIULSQyFC4QLqwEKAoYG0AoKAoYLCgI1C4YL0ArnCAoC5wiNCAoCjQiGBgoCCgL3AQkCCgL4AfcBCgL0AfgBCgLzAfQBCgLwAfMBCQKFBjILhQaMCDILjAjmCDIL5gjPCjILCQKqAYUGhQsyC88KjwjnCOUIjwiNCOcIsQa0BrAG1Qa2BrQG1QaxBrIG1Qa0BrEG2AboBrYG2AbVBtYG2AbWBtIG2AbSBtAG2AbQBs4G2AbOBswG2AbMBsoG2AbKBsgG2AbIBsYG2AbGBsQG2AbEBsIG2Aa2BtUG5AbmBugG3AbYBtoG4gbkBugG4AbcBt4G4AboBtgG4AbYBtwG4AbiBugGvgbYBsAGwAbYBsIG6gjlCOcI6gjuCOUI6wjuCOoI7wjuCOsIegrRCsoK6wjRCnoK7wjrCHoKlAp7CnoKlAp6CnkKlwqBCoMKlwqDCoUKlwqFCocKlwqHCokKlwqJCosKlwqLCo0KlwqNCo8KlwqPCpEKlwqRCpUKlwqVCpQKlwqUCnkKnQqbCpkKnwqZCpcKnwqdCpkKowqhCp8KowqfCpcKpwqlCqMKpwqXCnkKpwqjCpcKlwp9Cn8Klwp/CoEKlAoDC3sKfwtuCw4LfwsOCwMLfwsDC5QKtAuqC38LtAt/C5QKAwsPCxELAwsOCw8LAwv/CgELAwsLC/8KAwsJCwsLAwsHCwkLAwsFCwcLAwsRCwULAQvhCN8IfQu4CwEL1QvMC8AL1QvAC7gL1Qu4C30LuAvhCAEL3gjhCOMI3wjhCN4I3gjZCNgI3gjYCN0IkwjdCNgInAiTCNgIlAiTCJwInQiUCJwIlAiXCJUIlAiZCJcIwgFkAV8BVAZkAcIBlQiXCFQGlwhkAVQGVgZUBlEGVgZRBk8GVgZPBk0GVgZNBksGVgZLBkkGVgZJBkcGVgZHBkYGRQZWBkYGdwHEAYEBVgZFBs8BVgbPAcQB1QayBlYG1QZWBsQB1QbEAXcBjAaNBrEGsAaMBrEGpwGAAagBpwGMBrAGfwGAAacB4ADPAH8BzgDgAN8AsAbgAH8BsAZ/AacBzgDPAOAAhgaNBowGhgaHBo0GjgjkCOYIjAiOCOYI5AjpCOYI7QjpCOQI7QjoCOkI7QjsCOgIdwroCOwIdwrOCugIxwrOCncKzwrHCsgKzwrOCscKzwqLC4ULyAqLC88KhQuKC4QLiwuKC4ULpguEC4oLSQyEC6YLTQxJDKYLTgxJDE0MSgxJDE4MSgwbDBcMSgxODBsMGwwaDBYMFwwbDBYMGgw4CzMLFgwaDDMLNws2CzILMws3CzILOAs3CzMLPAs3CzgLPgs3CzwLPws+CzwLOgs0CzULOgs5CzQLOgs9CzkLOws6CzULQQtACz0LQQs9CzoLOQs8CzgLOQs9CzwLmgYLAgkCNgu2CjILtwqcBpoGtwqaBrYKMgu2CgkCtgqaBgkCDAIJAgsCEwIQAg8CCgIJAgwCDQIMAhACDQIKAgwCEQINAhACDgIKAg0CFAISAhECFAIQAhMCFAIRAhACmwYKAg4COws1C7kKugqbBp0Gugq5CpsGNQsKArkKuQoKApsGOQsZDDQLOQsdDBkMGQwcDBgMHQwcDBkMTwxLDBgMTwwYDBwMTwxQDEwMSwxPDEwMqQtMDFAMhwtMDKkLjQuHC6kLjQuGC4cLjQuMC4YLhgvJCtAKjAvJCoYLygrQCskK0QrQCsoKhganAasBjAanAYYGqwGoAawBpwGoAasBgAGsAagBMwCsAYABNwAzAIABMwA3ADYAMwA2ADIAMgDOAN8AHwGeAZ0BHwGdAd8ANgDOADIAMgDfAJ0B9gH6AfgB9AH2AfgB9QH2AfQB8wH1AfQB8gH1AfMB8AHvAfIB8AHyAfMB7QHsAe8B7QHvAfAB5gHnAewB5gHsAe0B5QHnAeYB5AHlAeYB4wHlAeQB4gHjAeQB4AHjAeIB3wHgAeIB1QG+AdgB1QHgAd8B0wG+AdUB0wHVAd8BswGyAb4BswG+AdMBsAGvAbIBsAGyAbMBrgGkAa8BrgGvAbABowGiAaQBowGkAa4BoQGgAaIBoQGiAaMBnQGgAaEBnQGeAaAB+QH4AfoB9wH4AfkB1AFhAWAB9wHUAWAB+QHUAfcB1wGCAWEB1wFhAdQBUwFgAWEBUwFhAVQBRgFUAUcBRgFTAVQBQQFHAUIBQQFGAUcBNQFCATcBNQFBAUIBKQE3ASoBKQE1ATcBJAEqASUBJAEpASoBFwElARgBFwEkASUBCwEYAQ0BCwEXARgBBQENAQYBBQELAQ0B/wAGAQAB/wAFAQYB+gAAAfsA+gD/AAAB9gD7APcA9gD6APsA8gD3APMA8gD2APcA8ADzAPEA8ADyAPMA7QDxAO8A7QDwAPEA7ADvAO4A7ADtAO8AywA1ADEA7ADLADEA3gDLAOwA7gDeAOwAMQA0ADAAMQA1ADQAfQEwADQAqQEwAH0BpQGpAX0BpQGqAakBpQGmAaoBpgGFBqoBpgGLBoUGigaFBosGhAaFBooGrgaEBooGiAiEBq4GhAiICK4GhQiICIQIiQiICIUIjgiJCIUIjgiMCIkIfQpiC0MLfQq4C2IL4wh9CpcK2AbjCJcK4Qi4C30K4Qh9CuMImQjjCNgGvgaXCJkIvgaZCNgGcAG+BoQBZAG+BnABZAGXCL4GRQFWAWQBQAFkAXABQAFFAWQB2AaXCpkK2gaZCpsK2gbYBpkK3AabCp0K3AbaBpsK3gadCp8K3gbcBp0K4AafCqEK4AbeBp8K4gahCqMK4gbgBqEK5AajCqUK5AbiBqMK5galCqcK5gbkBqUK6AanCqsK6AbmBqcKrAarCrEKrAboBqsKpAasBrEKoQaxCrgKoQakBrEKmQbACs0KmQa4CsAKmQahBrgKjgbNCtUKjgaZBs0KgAbVCtkKgAaOBtUKqwa8BroGqwapBrwG6Aa4BrYG6Aa6BrgG6AarBroGrAamBqsGrAarBugGpAajBqYGpAamBqwGoQagBqMGoQajBqQGnQabBqAGnQagBqEGmQaSBp0GmQadBqEGkAaSBpkGjgaIBpAGjgaQBpkGgAaBBogGgAZ+BoEGgAaIBo4GfAZ+BoAGdgZ+BnwGdAZ2BnwGcgZ2BnQGcAZyBnQGbQZyBnAGbAZtBnAGaQZtBmwGaAZpBmwGZgZpBmgGZAZmBmgGYAZmBmQGYgZgBmQGqQa2BrgGqQa4BroGqQa6BrwGAAK0BrYGAAK2BqkGIAEAAgMCIAECAQACAgG0BgACAgHgALAGAgGwBrQGdwGiAKYAdwGmAKsAdwGrALIAdwGyALoAdwG6AMEAdwHBAMkAdwHJANkAdwHZAOUAdwHlAPwAdwH8AA4BdwEOAScBdwEnAT0BdwE9AVABdwFQAWgBdwFoAXIBdwFyAZoBdgGhAKIAdgGiAHcB1QaaAdYG1QZ3AZoB0gaaAZgB0gbWBpoB0AaYAZYB0AbSBpgBzgaWAZQBzgbQBpYBzAaUAZIBzAbOBpQBygaSAZABygbMBpIByAaQAY4ByAbKBpABxgaOAYwBxgbIBo4BxAaMAYoBxAbGBowBwgaKAYgBwgbEBooBwAaGAYQBwAaIAYYBwAbCBogBvgbABoQBjAuNC6kLqAuMC6kLOwuMC6gLOgs7C6gLyQp6CsoKtAqwCq0KtAqtCqkKuQqpCnkKuQrJCjsLuQp5CskKuQq0CqkKeQp6CskKyQqMCzsL8QrzCvUK8QrvCvMK7QrrCu8K7QrvCvEK5QrjCusK5QrrCu0K4QrfCuMK4QrjCuUK3QrbCt8K3QrfCuEK2QrbCt0K1wrbCtkK1QrTCtcK1QrXCtkKzQrMCtMKzQrTCtUKwArBCswKwArMCs0Kugq0CrkKugrBCsAKuAq6CsAKsQqwCrQKsQqtCrAKsQq0CroKsQq6CrgKqwqpCq0KqwqtCrEKpwp5CqkKpwqpCqsKVwtZC5UKVwuVCpEKVQuRCo8KVQtXC5EKUwuPCo0KUwtVC48KUQuNCosKUQtTC40KTwuLCokKTwtRC4sKTQuJCocKTQtPC4kKSwuHCoUKSwtNC4cKSQuFCoMKSQtLC4UKRwuDCoEKRwtJC4MKRQuBCn8KRQtHC4EKQwt/Cn0KQwtFC38KtAtgC2kLtAtpC4ILtAuCC5ALtAuQC5gLtAuYC5sLtAubC6MLtAujC64LtAuuC7kLtAu5C7wLtAu8C8QLtAvEC8gLtAvIC8oLtAvKC84L0gu0C84LXAtgC7QLWQtcC7QLswvSC9ELswu0C9ILlAqVClkLtAuUClkLbgtvCw8LbgsPCw4Lfwt0C3ILfwtyC3ALfwtwC28Lbgt/C28Lfwt9C3oLfwt6C3gLfwt4C3YLfwt2C3QLUAxxDG4MUAxuDGQMqgvVC30LqgtkDF8MqgtfDFsMqgtbDFUMqgtVDFEMqgtRDEMMqgtDDD4Mqgs+DDoMqgs6DDYMqgs2DDIMqgsyDC0MqgstDB4MqgseDPMLqgvzC9ULqgtQDGQMqQtQDKoLfwuqC30LTwxxDFAMOQscDB0MTgxxDE8MGwxODE8MGwxPDBwMcAxxDE4McAxODE0MbwxwDE0MZwxvDE0MOAscDDkLOAsaDBsMOAsbDBwMpQtnDE0MpQtFDFMMpQtTDFcMpQtXDFwMpQtcDGAMpQtgDGcMpQtNDKYLQQxFDKULOwxBDKULNww7DKULMww3DKULLgwzDKULJQwuDKUL+QslDKUL1Av5C6ULfAulC34LfAvUC6ULtAupC6oLswuoC6kLswupC7QL/wp6C30L/wp9CwELCwt4C3oLCwt6C/8KCQt2C3gLCQt4CwsLBwt0C3YLBwt2CwkLBQtyC3QLBQt0CwcLEQtwC3ILEQtyCwULDwtvC3ALDwtwCxELcQxtDGoMbgxqDGgMbgxoDGUMbgxxDGoMZAxlDGMMZAxjDF4MZAxuDGUMXwxeDFoMXwxkDF4MWwxaDFYMWwxfDFoMVQxWDFIMVQxbDFYMUQxSDEQMUQxVDFIMQwxEDEAMQwxRDEQMPgxADDwMPgxDDEAMOgw8DDgMOgw+DDwMNgw4DDQMNgw6DDgMMgw0DDAMMgw2DDQMLQwwDCsMLQwyDDAMHgwrDAAMHgwtDCsM8wsADOYL8wseDAAM1QvzC+YL1QvmC8wLYgvAC8wLYgu4C8ALXQtDC2ILXQvMC+YLXQtiC8wLZQvmCwAMZQtdC+YLgAsADCsMgAtlCwAMiQsrDDAMiQuACysMlQswDDQMlQuJCzAMnAs0DDgMnAuVCzQMrQs4DDwMrQucCzgMuws8DEAMuwutCzwM0wu7C0AM4QtADEQM4QvTC0AM8gtEDFIM8gvhC0QM/gtSDFYM/gvyC1IMDQxWDFoMDQz+C1YMFQxaDF4MFQwNDFoMJAwVDF4MJAxeDGMMKgwkDGMMlAidCNkIlAjZCN4ImQjeCOMImQiUCN4I2QidCJwI2AjZCJwIXwFWAUUBXwFkAVYBNgFAARwBNgFFAUABNgFfAUUBDAEcAfgADAE2ARwB5AD4ANcA5AAMAfgAxQDXAL0AxQDkANcArQC9AJ4ArQDFAL0AiQCeAIQAiQCtAJ4AaQCEAGQAaQCJAIQASQBkAEgASQBpAGQAIwBIACQAIwBJAEgAHgAkACAAHgAjACQAGAAgABwAGAAeACAAEgAcABYAEgAYABwABAAWABMABAASABYAAgATABAAAgAQAAYAAgAEABMAAQACAAYAAQAGAAgAgQFfATYBgQE2AQwBgQEMAeQAgQHkAMUAgQHFAK0AgQGtAIkAgQGJAGkAgQHCAV8BgQHEAcIBSQCBAWkAIwCBAUkAHgCBASMAGACBAR4AEgCBARgABACBARIANwAEAAIANwACAAEANwCAAYEBNwCBAQQANgA3AAEAzQDOADYAtAG1Ac0AzAC0Ac0AzADNADYANQDMADYANQDLAMwANAB8AX0BwQHDAXwBAAA0ADUAXgHBAXwBOQFeAXwBAwA0AAAAFAE5AXwBBQB8ATQABQA0AAMA6QAUAXwBFAB8AQUA0ADpAHwBGQB8ARQAswDQAHwBHwB8ARkAkQCzAHwBJQB8AR8AcgCRAHwBUAB8ASUAUAByAHwBAAA1AAEANQA2AAEARwbQAUYGRwbSAdABSQbGAdIBSQbSAUcGSwbIAcYBSwbGAUkGTQbKAcgBTQbIAUsGTwbMAcoBTwbKAU0GUQbAAcwBUQbMAU8GVAbCAcABVAbAAVEGRgbQAc8BRQZGBs8BewGAAX8BgQGAAXsBdgF7AXoBdwF7AXYBdwGBAXsBxAHQAdIBxAHPAdABxAHAAcIBxAHMAcABxAHKAcwBxAHIAcoBxAHGAcgBxAHSAcYBIAHgAAIB3wDgACABHwHfACABEgHOAM0AEwHPAM4AEwHOABIBfwETAXsBzwATAX8B7AjtCOQI7Ah2CncKAAsCC3YK3AjsCOQI2wgAC3YK2wh2CuwI2wjsCNwI2ggAC9sIjgjcCOQIkgjcCI4IhAiOCIUIhAiSCI4IkQiSCIQIrQaECK4GrQaRCIQIUwaQCJEIUwatBlUGUwaRCK0GpguLC6cLNgs3C6cLNgunC4sLiguLC6YLrwqzCrYKrAqvCrYKqAqsCrYKeAqoCrYKyAq2CjYLyAp4CrYKdwrICscKdwp4CsgKiwvICjYL0QtBC7ML3QtBC9EL5AtBC90L7QtBC+QL9wtBC+0LAwxBC/cLOguzC0ELqAuzCzoLKQxBCyEMIQxBCxIMEgxBCwsMCwxBCwMMbQxoDGoMbQxlDGgMbQxjDGUMKgxjDG0MKQwqDG0MRwwpDG0MQAtBCykMQAspDEcMaQxsDGsMKAxGDGwMZgxsDGkMYgxsDGYMJwwoDGwMJwxsDGIMPwtGDCgMPgs/CygMbAxHDG0MbAxGDEcMQAtHDD0LRgw9C0cMPAs9C0YMRgw/CzwLsgunCzcLPgsCDPYLPgv2C+wLPgvsC+MLPgvjC9wLPgvcC9ALPgvQC7ILPguyCzcLPgsoDCAMPgsgDBEMPgsRDAoMPgsKDAIMpgqoCngKqgqsCqgKqgqoCqYKrgqvCqwKrgqsCqoKsgqzCq8KsgqvCq4Ktwq2CrMKtwqzCrIKtQq3CrIKvwq3CrUKwgrLCr8Kwgq/CrUK1ArSCssK1ArLCsIK1grSCtQK2AraCtYK2ArWCtQK3AreCtoK3AraCtgK4AriCt4K4AreCtwK5ArqCuIK5AriCuAK7ArqCuQK7grqCuwK8AruCuwK8gruCvAK9AryCvAK7gZgBhQC7gadBpIG7gaSBpAG7gaQBogG7gaIBoEG7gaBBn4G7gZ+BnYG7gZ2BnIG7gZyBm0G7gZtBmkG7gZpBmYG7gZmBmAGEwLuBhQCYgq6Cp0GYgrjCt8KYgrfCtsKYgrbCtcKYgrXCtMKYgrTCswKYgrMCsEKYgrBCroKYgqdBu4G7QbuBhMCIwvjCmIKIwvzCu8KIwvvCusKIwvrCuMKIwsxC/MKMAsxCyMLXwbtBhMCZQbtBl8GagbtBmUGbgbtBmoGcQbtBm4GdQbtBnEGfQbtBnUGggbtBn0GiQbtBoIGkQbtBokGlAbtBpEGnAbtBpQGYQrtBpwGywrSCmEK1gphCtIKvwrLCmEK2gphCtYKtwphCpwGtwq/CmEK3gphCtoK4gphCt4K6goiC2EK6gphCuIK7goiC+oK8goiC+4KLgsvCyILLgsiC/IKIwthCiILIwtiCmEKtwbnBrUGuQbnBrcGqga5BrsGqganBucGqgbnBrkGqAaqBrsGpQanBqoGogaeBqcGoganBqUGkwaeBpwGnwaeBqIGnwacBp4GlAaTBpwGmgacBp8GkQaPBpMGkQaTBpQGiQaDBo8GiQaPBpEGggZ/BoMGggaDBokGfQZ7Bn8GfQZ/BoIGdQZzBnsGdQZ7Bn0GcQZvBnMGcQZzBnUGbgZrBm8GbgZvBnEGagZnBmsGagZrBm4GZQZnBmoGZQZjBmcGXwZjBmUGXwZhBmMGCwIBAgICtgECAh0BDAILAgICDAICArYBHgG2AR0BIwEeASEBJgEeASMBKAEeASYBLAEeASgBMwEeASwBqgYBAgsCOgEeATMBnwaiBqUGnwalBqoGmgaqBgsCmgafBqoGQwEeAToBSQEeAUMBVwEeAUkBtwG2AR4BYgEeAVcBaQEeAWIBbgEeAWkBcwG3AR4BcwEeAW4BggG3AXMB1wHWAbcB1wG3AYIB2QGeAR8B2QGvAaQB2QGkAaIB2QGiAaAB2QGgAZ4BIAHZAR8B6wHqAdkB6wHZASABAwINAusBAwLrASABDgIDAgQCDgINAgMCpgajBqAGpgagBpsGqwabBg4CqwamBpsGqwYOAgQC2AG+AdkBvgGyAdkBsgGvAdkBEQLrAQ0CEQLpAesB6QERAhICegF7ARMBegHpARIC2wHoAekB2wHpAXoBEgF6ARMBEgG7AdsBEgHbAXoBugHaAbsB2gHbAbsBOgAoAC4APQA6AC4ARAA6AD0ARwBEAEwARwA6AEQAVQBHAEwAYABHAFUAWwBgAGcAWwBHAGAAdgBbAGcAgABbAHYAbQCAAIwAbQCMAJkAbQBbAIAAhgCZAKEAhgBtAJkAwACGAKEAdgHAAKEAEgJ2AXoB6wDAAHYBGwHrAHYBPAEbAXYBFAKfAZsBFAKbAW0BFAJbAUsBFAJnAVsBFAJtAWcBFAJLATwBFAJ2ARICFAI8AXYBsQGfARQC4QGxARQC8QHhARQC/AHxARQC/gH8ARQCBgL+ARQCCAIGAhQCFgIIAhQCGAIWAhQCGgIYAhQCHAIaAhQCHgIUAmAGHgIcAhQCYgYeAmAGdQEPAnkBOQA8AC0AOQAtACcAQwA8ADkARgBfAFQARgBUAEsARgBLAEMARgBDADkAWgB/AHUAWgB1AGYAWgBmAF8AWgBfAEYAbACYAIsAbACLAH8AbAB/AFoAhQCgAJgAhQCYAGwAvwB1AaAAvwCgAIUA6gB1Ab8AGgF1AeoAEwIPAnUBOwF1ARoBOwETAnUBSgETAjsBWgETAkoBZgETAloBbAETAmYBHQJhBl8GHQJfBhMCGwIdAhMCnAETAmwBGQIbAhMCFwIZAhMCrQETApwBFQIXAhMC3gETAq0BBwIVAhMC7gETAt4BBQIHAhMC+wETAu4B/QEFAhMC/QETAvsBuAEQArkBDwIQArgBeQG4AREBeQEPArgBEAF4AXkBEAF5AREBEAIMArYBEAK2AbkB2AHZAdsB2gHUAdUB2gHVAdgB1wHUAdoB3QHXAdoB3AHWAdcB3AHXAd0B2wHaAdgB1QHjAeAB5QHjAdUB5wHlAdUB7AHnAdUB7wHsAdUB8gHvAdUB9QHyAdUB9gH1AdUB+gH2AdUB1AH5AfoB1QHUAfoBVAFhAYIBVAGCAXMBRwFzAW4BRwFUAXMBQgFuAWkBQgFHAW4BNwFpAWIBNwFCAWkBKgFiAVcBKgE3AWIBJQFXAUkBJQEqAVcBGAFJAUMBGAElAUkBDQFDAToBDQEYAUMBBgE6ATMBBgENAToBAAEzASwBAAEGATMB+wAsASgB+wAAASwB9wAoASYB9wD7ACgB8wAmASMB8wD3ACYB8QAjASEB8QAhAR4B8QDzACMB7wDxAB4BHgHuAO8AHQEBAd0AHQHdAN4AHQHeAO4AHQHuAB4BrgaLBq8GigaLBq4GpgGvBosGfgGvBqYB3QDLAN4AfQGmAaUBfQF+AaYBygDdAH4B3QCvBn4BygDLAN0AawFwAYQBHAFAAXABHAFrAU0BHAFwAWsB+ABNATIB+AAcAU0B1wAyAQ8B1wD4ADIBvQAPAfQAvQDXAA8BngD0ANgAngC9APQAhADYAMIAhACeANgAZADCAK4AZACEAMIASACuAJsASABkAK4AJACbAIMAJABIAJsAIACDAG8AIAAkAIMAHABvAFwAHAAgAG8AFgBcAE8AFgAcAFwAEwBPAEEAEwAWAE8AEAATAEEAEABBADgABgAQADgABgA4ACoAGwAqACkACAAGACoACAAqABsACQAIABsADAAJABsADgAMABsAPgrtCvEKLArlCu0KLArtCj4KQgr1Cv0KQgrxCvUKQgo+CvEK9gndCuEK9gnhCuUK9gnlCiwKSApCCv0K1wnZCt0K1wndCvYJTApICv0KxQnZCtcJUApMCv0KtAnZCsUJVApQCv0KWApUCv0KYApYCv0K8wi0CaIJ8wiiCZAJ8wiQCW8J8whvCVcJ8whXCTUJ8wg1CScJ8wgnCRkJ8wgZCQsJ8wgLCf8I8wj/CPcI8wjZCrQJagpgCv0KXwpgCmoK0wjZCvMIywjTCM8IwQjTCMsIwQjLCMcIwQjHCMUIvQjTCMEIxgppCmoKuQjTCL0IrQi5CLUIrQi1CLEI6QpqCv0K6QrGCmoKpQi5CK0IpQitCKkIoQjTCLkIoQi5CKUI+QrpCv0KgAbZCtMIgAbTCKEIgAahCIEIqAeBCH0IqAd9CHQIqAd0CGkIqAdpCF0IqAddCFEIqAdRCEEIqAdBCCEIqAchCAkIqAcJCPYHqAf2B9EHqAeABoEIqAfRB7wHlgeABqgHlgd8BoAGdwdwBnQGdwd0BnwGdwd8BpYHSQdsBnAGSQdwBncHKwdoBmwGKwdsBkkHJwdoBisHJwdkBmgGHAZiBmQGHAYnBx8HHAYfBxsHHAYbBxcHHAYXBxMHHAYTBw8HHAYPBwsHHAYLBwcHHAYHBwUHHAZkBicHHgJiBhwGGwYcBgUH9gYFBwQHZwrFCugKZwpoCsUKGgYFB/YGGgYbBgUHGQYaBvYGngMbBhoGxwW+BRkGrwUZBr4F0gUZBvYG0gXHBRkGnwUZBq8F4AXSBfYGkQUZBp8FhwUZBpEF8wXgBfYGdwUZBocFSQIeAhwGBQbzBfYGXQpeCmcK9QYvBkAG9Qb9BS8G9QbqBf0F1wXqBfUG0AXXBfUGbgmPCaEJxAXQBfUGtwXEBfUG/ApBCkcK/ApHCksK/ApLCk8K/ApPClMK/ApTClcK/ApXCl0K/AroCvgK/ApdCmcK/ApnCugKNAluCaEJNAlWCW4JRwJIAucE9ApBCvwK8Ao9CkEK8ApBCvQK7Ao9CvAK7AorCj0K5AorCuwK5Ar1CSsK4Ar1CeQK3Ar1CeAK3ArWCfUJCgkYCSYJCgkmCTQJ2ArWCdwK2AqzCcQJ2ArECdYJRgL7AtkCxgJGAtkC9ggKCTQJ9gj+CAoJuQWqBbcFuQWXBaoFzQW3BfUGzQW5BbcF1AXNBfUGowWXBbkFowWFBZcF4gXUBfUGmwWFBaMFjwVpBYUFjwWFBZsF7wXiBfUGtwJGAsYCgQVpBY8F/AXvBfUG8gj2CDQJ8gg0CaEJ8gizCdgK8gihCbMJqgJGArcCdQVpBYEFCQb8BfUGegYJBvUGnwJGAqoCZwVpBXUFqQRpBWcFmgJGAp8CkgJGApoCGAYJBnoGUwWpBGcFiwJGApICfwJGAosCdAJGAn8CigSpBFMFigRoBKkEYgJGAnQCZgRoBIoEJARoBGYENgJGAmICRQQkBGYEIQQkBEUEkQMkBCEEkQMdBBkEkQMhBB0EEgSRAxkEFwYYBnoGFwZ6Bl4G3AP7A/UD7QPcA/UDzQMDBPsDzQP7A9wD8QPtA/UDwwMSBAMEwwMDBM0DsgORAxIEsgMSBMMDmwORA7IDgQMFA5EDgQORA5sDFgYXBl4GUAMFA4ED+gIFA1AD+gLiAgUD+gLPAuIC1QLCAs8C1QK6AsIC1QKuAroC1QLPAvoCWgYWBl4G9QISAxoD9QIGAxID8QL1AhoD8QIaAygDVgUXBhYG6QLxAigDOgPpAigDRQKVAp4CRQKKApUCRQKuAtUCRQJ9AooCRQJyAn0CRQJlAnICRQIvAmUCRQKeAq4CzQLpAjoDtQLNAjoDRAK1AjoDOQNEAjoD0gjyCNgKxgjKCM4IFAYVBlkGXQYUBlkGvAjGCM4IvAjACMQIvAjECMYIvAjOCNIIQwJEAjkDdwR4BFUFuAi8CNIIGwUVBhQGsAi0CLgIBgQKAwcEQQJCAgoDrAiwCLgIqAisCLgIpAioCLgIoAikCLgIoAi4CNIICQMKAwYEEwZ5BvQGEgYTBvQGEgYYBRMGEQYSBvQGPwJAAhoFzwURBvMGzwXDBREGtQURBsMF2AXPBfMGqQURBrUF5AXYBfMGnQURBqkF7gXkBfMGiwURBp0F+gXuBfMGfQURBosFPQI+AhgFEAb6BfMGbQURBn0FaAhzCHwIXAhoCHwIWQURBm0FOgYQBvMGUAhcCHwIPwY6BvMGhQQRBlkF9QcICCAI9QcgCEAI9QdACFAI9QdQCHwIzgTpBBEFKQY/BvMGMQXOBBEFsATOBDEFuwfQB/UHuwf1B3wIAgcpBvMGAgfzBgMHmASwBDEFmAQxBUIFhARUBIUEhASYBEIFSgWEBEIFAQYpBgIHpwe7B3wIpwd8CIAI5QI8AuYC6QUBBgIH2QXpBQIHyQXZBQIHvQXJBQIHsQW9BQIHpwWxBQIHmQWnBQIHOwI8AuUCiQUCBwoHiQWZBQIHUwSEBEoFUwRKBUkFUwTeBNAEUwT3BN4EUwQXBfcEUwQuBRcFUwQ9BS4FUwRJBT0FfwUKBw4HfwUOBxEHfwWJBQoHwgRTBNAEqwRTBMIEnARTBKsEjgRTBJwEfQRTBI4EXwURBxYHXwV/BREHYgRTBH0EZANvA4ADZAOPA5YDZAOAA48DOgLbArkCOgL5AtsCqQI6ArkC4ANkA5YD4ANPA2QD4APPA+ED4AO6A88D4AOsA7oD4AOWA6wDQwNPA+ADnQI6AqkCOwTgA1MEOwRTBGIElgI6Ap0CLwNDA+ADjQI6ApYCKQTgAzsEgQI6Ao0CHAMvA+ADcwI6AoECEQTgAykEZAI6AnMCLgMcA+AD5APgAxEESwPgA+QDSwMuA+ADSwPkA8gDWwNLA8gDawPIA64DawNbA8gDdgOuA50DdgNrA64DhgN2A50DLgI6AmQCfwagCNIIfwanB4AIfwabB6cHfwbSCNgKfwaACKAIewabB38GewaHB5sHcwaHB3sGcwZiB4cHbwZiB3MGbwYtB2IHawYtB28GawYpBy0HZwYpB2sGYwYhBykHYwYpB2cGYQZfBRYHYQYhB2MGYQaIAyMEYQamBF8FYQYjBKYEYQYWBxkHYQYZBx0HYQYdByEHHQKIA2EGHQKPApgCHQKFAo8CHQJ5AoUCHQJtAnkCHQJaAm0CHQIoAloCHQIBA4gDHQLeAgEDHQLIAt4CHQK8AsgCHQKwArwCHQKmArACHQKYAqYC/Qr8CvsK+wr8CvgK/Qr7CvkKHQIeAh8CHwIeAi4CLgIeAjoCOgIeAjsCOwIeAjwCPAIeAj0CPQIeAj4CPgIeAj8CPwIeAkACQAIeAkECQQIeAkICQgIeAkMCQwIeAkQCRAIeAiACIAIeAjYCNgIeAkYCRgIeAkcCRwIeAkgCSAIeAkkCHQIfAigCRAIgAiMCRAIjAkUCRQIjAi8C9AbzBhEG9gb1BkAG9gZABjUG9gY1BgUGRgIZBiUEJQQZBq4ErgQZBmEFYQUZBncFRgIlBO8DRgLvA6IDRgKiA/sCQgIXBgoDCgMXBgcEBwQXBngEeAQXBlYFFQYWBloGFQZaBlkGVgVVBXgEQAIVBhsFQAIbBRoFPgIZBRgFEwYUBl0GEwZdBnkGEgY9AhgFOgIRBvkC+QIRBsADwAMRBh8EHwQRBlQEVAQRBoUEUwRUBIQEBAIAAqkGBAKpBqsGAwIAAgQCmgCiAKEAmgChAJkAjQCZAIwAjQCaAJkAgQCMAIAAgQCNAIwAdwCAAHYAdwCBAIAAaAB2AGcAaAB3AHYAYQBnAGAAYQBoAGcAVgBgAFUAVgBhAGAATQBVAEwATQBWAFUARQBMAEQARQBNAEwAPgBEAD0APgBFAEQALwA9AC4ALwA+AD0AKQAuACgAKQAvAC4ApgCiAJoApgCaAI0ApgCNAIEAKgBFAD4AKgA+AC8AKgAvACkAOABFACoAmAGaAXIBlgGYAXIBlAGWAXIBiAGKAWsBhgGIAWsBhAGGAWsBewCrAKYAewCBAHcAewB3AGgAewCmAIEAUgBWAE0AUgBNAEUAUgA4AEEAUgBFADgAawBcAG8AtgDZAMkAlgCDAJsA2wD8AOUABAH0AA8BWQFoAVABWQFyAWgBWQGUAXIBWQGQAZIBWQGSAZQBTwFNAWsBTwEyAU0BTwGKAYwBTwFrAYoBYwBoAGEAYwBhAFYAYwBWAFIAYwB7AGgAcQBjAFIAcQB7AGMAfQCUAHEAfQBxAGsAjwB9AGsAjwCUAH0ApQCPAJYApQC2AI8AvAClAJYAvAC2AKUA1QDbALwA1QC8AMQA6ADVAMQA6ADbANUACgEWAegACgHoAAQBMQEWAQoBMQEKAQQBUgFPAYwBUgExAU8BUgFZATEBUgGMAY4BUgGOAZABUgGQAVkBkgCyAKsAkgC6ALIAkgB7AHEAkgCrAHsAkgBxAJQAkgCUALoAWQBPAFwAWQBBAE8AWQBSAEEAWQBcAGsAWQBxAFIAWQBrAHEArADBALoArADJAMEArACPALYArACUAI8ArAC6AJQArAC2AMkAeACPAGsAeABrAG8AxgC2ALwAxgDZALYAggCPAHgAggBvAIMAggCWAI8AggCDAJYAggB4AG8A0wDlANkA0wDZAMYA0wC8ANsA0wDbAOUA0wDGALwAsACuAMIAsACbAK4AsADEALwAsACWAJsAsAC8AJYAsADCAMQA/gDbAOgA/gAOAfwA/gAnAQ4B/gAWAScB/gDoABYB/gD8ANsA3AD0AAQB3ADYAPQA3ADCANgA3ADoAMQA3ADEAMIA3AAEAegAOAE9AScBOAEnARYBOAFQAT0BOAFZAVABOAExAVkBOAEWATEBLwFPATEBLwEPATIBLwEyAU8BLwEEAQ8BLwExAQQB8wotCyEL8wohCx8L8wofCx0L8wodCxsL8wobCxkL8woZCxcL8woXCxUL8woVCxML8woTC/0K8wr9CvUKMQstC/MKXAtZC1cLXAtXC1ULXAtVC1MLXQtJC0cLXQtHC0ULXQtFC0ML3gvSC84L5QvOC8oL5QveC84LEwwMDCQMIgwTDCQMKgwiDCQMZAtgC1wLZAtpC2ALZAtTC1ELZAtRC08LZAtcC1MLZwtkC08LZwtPC00LZwtNC0sLZwtLC0kLZwuAC4kLZwtlC4ALZwtdC2ULZwtJC10LjwuCC2kLjwuQC4ILjwtpC2QLkgtkC2cLkgtnC4kLkguJC5ULkguPC2QLnwuYC5ALnwubC5gLnwuQC48LrAutC7sLvwujC5sLvwuuC6MLvwu5C64LvwubC58L2AvTC+EL4Au8C7kL4AvEC7wL4Au5C78L/Qv+Cw0M8QvIC8QL8QvKC8gL8QvlC8oL8QsMDAQM8QsEDPgL8Qv4C+4L8QvuC+UL8QvEC+ALDwwVDCQMDwwkDAwMDwwMDPELlAuPC5ILlAuVC5wLlAufC48LlAuSC5ULoAuUC5wLoAucC60LoAusC58LoAutC6wLoAufC5QLtgu7C9MLtgufC6wLtgusC7sLtgu/C58Lxwu2C9MLxwu/C7YLxwvTC9gL2QvHC9gL2QvhC/IL2Qu/C8cL2QvYC+EL6QvyC/4L6QvZC/IL6Qu/C9kL6QvgC78L6Qv+C/0L9Av9Cw0M9AvgC+kL9AvpC/0L/wsNDBUM/wv0Cw0M/wvxC+AL/wvgC/QLBgz/CxUMBgwPDPELBgwVDA8MBgzxC/8L3QvSC94L3QvRC9IL5AveC+UL5AvdC94L7QvlC+4L7QvkC+UL9wvuC/gL9wvtC+4LAwz4CwQMAwz3C/gLCwwEDAwMCwwDDAQMEgwMDBMMEgwLDAwMIQwTDCIMIQwSDBMMKQwiDCoMKQwhDCIMpguyC7ELpguxC6ULpwuyC6YLAguTCnYKfguxC5MKfgsCCw0LfguTCgILbQt+Cw0LpQuxC34LfgtsC3ELfgtxC3MLfgtzC3ULfgt1C3cLfgt3C3kLfgt5C3sLfgt7C3wLbQtsC34LAAvaCOAItwvUC3wLtwt8CwALvQvUC7cLxQvUC70LywvUC8UL4Ai3CwALawxsDHAMawxwDG8MaQxrDG8MZgxvDGcMZgxpDG8MYgxmDGcMYQxnDGAMYQxiDGcMXQxgDFwMXQxhDGAMWQxdDFwMWAxcDFcMWAxZDFwMVAxXDFMMVAxYDFcMSAxTDEUMSAxUDFMMQgxFDEEMQgxIDEUMPwxCDEEMPQxBDDsMPQw/DEEMOQw7DDcMOQw9DDsMNQw3DDMMNQw5DDcMMQw1DDMMLwwzDC4MLwwxDDMMLAwuDCUMLAwvDC4MBwwlDPkLBwwsDCUM6Av5C9QL6AsHDPkLywvoC9QLbAxtDHEMcAxsDHEMDgABAAgADgAJAAwADgAIAAkAAAABAA4ADQAAAA4ACgANAAsABwAAAA0ABwANAAoAeAF8AXQBeAF+AX0BeAF9AXwBdQF5AXgBdQF4AXQBEQHKABABywARAVwBywDKABEBXQHMAMsAXQHLAFwBugG0AcwAXQG6AcwA3QHaAboB3QG6AV0BtAG7AbUBugG7AbQBEgG1AbsBEgHNALUBAAAHAA8AAwAPABEAAwAAAA8ABQARABUABQADABEAFAAVABcAFAAXAB0AFAAFABUAGQAdACEAGQAUAB0AHwAhACIAHwAZACEAJQAiAEAAJQBAAFgAJQAfACIAUABYAG4AUAAlAFgAcgBuAIcAcgBQAG4AkQCHAJwAkQCcALcAkQByAIcAswC3AMgAswCRALcA0ADIAOEA0ACzAMgA6QDhAP0A6QD9ABkB6QDQAOEAFAEZASsBFAHpABkBOQEUASsBOQErAT8BOQFEAVUBOQE/AUQBXgE5AVUBXgFVAWMBwQFeAWMBUwbBAWMBlgiQCFMGYwGWCFMGzQHOAcMB0QHNAcMBwQG/AcMBvwHLAcMBywHJAcMByQHHAcMBxwHFAcMBxQHRAcMB1AZVBq0GwwHOAUQGwwFEBlUGwwFVBtQGdAF8AcMBdAHDAdQGkwp4CncKkwp3CnYKlgqmCngKlgqTCpIKlgqSCpAKlgqQCo4KlgqOCowKlgqMCooKlgqKCogKlgqICoYKlgqGCoQKlgqECoIKlgqCCoAKlgp4CpMKoAqiCqQKoAqkCqYKnAqWCpgKnAqYCpoKngqmCpYKngqWCpwKngqgCqYKfAqWCn4KfgqWCoAKswauBq8G1AatBq4G1AazBrUG1AauBrMG1wbBBsMG1wbDBsUG1wbFBscG1wbHBskG1wbJBssG1wbLBs0G1wbNBs8G1wbPBtEG1wbRBtMG1wbTBtQG1wbUBrUG3QbbBtkG3QbZBtcG3wbdBtcG4QbfBtcG5QbjBuEG5wblBuEG5wbXBrUG5wbhBtcG1wa9Br8G1wa/BsEGQwZVBkQGSAZVBkMGSgZVBkgGVQZSBlMGVQZQBlIGVQZOBlAGVQZMBk4GVQZKBkwGkQiWCJgIkAiWCJEImwiSCJEImwiRCJoIkgibCNcIkgjXCNwI1wjWCNsI3AjXCNsI2wjgCNoI2wjiCOAIDAsNCwILEAsMCwILAAv+CgIL/goKCwILCgsICwILCAsGCwILBgsECwILBAsQCwILXwthC0ILvQu3C2ELxQu9C2ELywthC18LywvFC2EL6AvLC18LBwxfC2sLBwzoC18LLAxrC4MLLAwHDGsLLwyDC5YLLwwsDIMLMQyWC50LMQwvDJYLNQwxDJ0LOQydC7ALOQw1DJ0LPQywC8MLPQw5DLALPwzDC9oLPww9DMMLQgzaC+oLQgw/DNoLSAzqC/sLSAxCDOoLVAz7CwgMVAxIDPsLWAwIDBQMWAxUDAgMWQxYDBQMWQwUDCMMXQxZDCMMXQwjDCYMYQxdDCYMYQwmDCcMYgxhDCcMzwvQC9wL2wvcC+ML2wvPC9wL4gvjC+wL4gvbC+ML6wvsC/YL6wviC+wL9Qv2CwIM9QvrC/YLAQwCDAoMAQz1CwIMCQwKDBEMCQwBDAoMEAwRDCAMEAwJDBEMHwwQDCAMJwwgDCgMJwwfDCAMzwuyC9ALsQvPC80LsQvNC8kLsQvJC8YLsQuyC88LwQuxC8YLuguxC8ELtQuxC7oLpAuxC7ULoguxC6QLmguxC6ILmQuxC5oLkwuxC5kLiAuxC5MLgQuxC4gLaguxC4ELaAuxC2oLXguxC2gLWwuxC14LWguxC1sLWAuxC1oLkgqTClgLkwqxC1gLmAqWCtcGmArXBtkGmgrZBtsGmgqYCtkGnArbBt0GnAqaCtsGngrdBt8GngqcCt0GoArfBuEGoAqeCt8GogrhBuMGogqgCuEGpArjBuUGpAqiCuMGpgrlBucGpgqkCuUGqgrnBqcGqgqmCucGrgqqCqcGsgqnBp4GsgquCqcGtQqeBpMGtQqyCp4GwgqTBo8Gwgq1CpMG1AqPBoMG1ArCCo8G2AqDBn8G2ArUCoMG/AryCvQKEgvyCvwKFAvyChILFgvyChQLGAvyChYLGgvyChgLKgsuC/IKHAvyChoLIAsqC/IKHgvyChwLHgsgC/IKLAsxCzALLAstCzELKwsvCy4LKgsrCy4LLAswCyMLJwspCywLJQssCyMLJQsnCywLKAsmCyQLKwsoCyQLIgsrCyQLLwsrCyILIgskCyULIgslCyMLAAfuBvYGMAfuBgAHBAcAB/YGUQc8B0QHUQc0BzwHZgdRB1oHZgc0B1EHdAc0B2YHgAc0B3QHjgcwBzQHjgc0B4AHJAjuBjAHJAgwB44HWwpiCjcKJwozCjsKFQoeCicKFQonCjsK8wkFChUK5gk7CjcK5gnzCRUK5gkVCjsKTgliCu4GTgnuBiQITgnmCTcKTgk3CmIKagpbCl8KagpiClsKUgkkCCgIUglOCSQIYwpnCmEKaApnCmMKZApjCmEKbQprCmQKbgptCmQKcApuCmQKcQpwCmQKZQpxCmQKbwpxCmUKbApvCmUKYgpmCmUKYgpkCmEKYgplCmQKagppCmYKagpmCmIK/wbzBu0GLwf/Bu0GAwfzBv8GWQdQB0MHcwdDBzsHcwdlB1kHcwdZB0MHfwc7BzMHfwdzBzsHjQczBy8HjQd/BzMHIwgvB+0GIwiNBy8HWgo2CmEKBAodChQKBAomCh0K8gkyCiYK8gkmCgQK5Qk6CjIK5Qk2CjoK5QkyCvIJTQntBmEKTQkjCO0GTQlhCjYKTQk2CuUJZwpeCloKZwpaCmEKUQknCCMIUQkjCE0J7wbtBvMG9AbvBvMG8AbtBu8G+QbwBvcG+gbwBvkG/AbwBvoG/QbwBvwG8QbwBv0G+wbxBv0G+AbxBvsG7gbxBvIG7gbtBvAG7gbwBvEG9gbyBvUG9gbuBvIG/wEBAR0BAgL/AR0BtQazBv8BqAa7BrkGqAa5BrcGqAa3BrUGqAa1Bv8BswYBAf8B/wEBAqoG/wGqBqgGAQL/AQIC3AG3AdYBvQG3AdwBvAG4AbkBtwG5AbYBvQG8AbkBvQG5AbcB6AHqAesB6AHrAekB6AHZAeoB2wHZAegBKAAbACkAKAAOABsAOQAoADoAJwAoADkAGgAnACYADQAnABoADgAnAA0ADgAoACcAhgCFAGwAbQBsAFoAbQCGAGwAWwBaAEYAWwBtAFoARwBGADkARwBbAEYAOgBHADkAhgC/AIUAwADqAL8AwAC/AIYA6wAaAeoA6wDqAMAAGwEaAesAPAE7ARoBPAEaARsBSwFKATsBSwE7ATwBWgFKAUsBWgFLAVsBWgFbAWcBZgFnAW0BZgFaAWcBbAFmAW0B8QH8AfsB8QH7Ae4B4QHuAd4B4QHxAe4BsQHeAa0BsQHhAd4BnwGtAZwBnwGxAa0BmwGcAWwBmwGfAZwBbQGbAWwBHgIdAhsCHAIbAhkCHAIeAhsCGgIZAhcCGgIcAhkCGAIXAhUCGAIaAhcCFgIVAgcCFgIYAhUCCAIHAgUCCAIWAgcCBgIFAv0BBgIIAgUC/gH9AfsB/gEGAv0B/AH+AfsBmACgAJ8AmACfAJcAiwCXAIoAiwCYAJcAfwCKAH4AfwCLAIoAdQB+AHQAdQB/AH4AZgB0AGUAZgB1AHQAXwBlAF4AXwBmAGUAVABeAFMAVABfAF4ASwBTAEoASwBUAFMAQwBKAEIAQwBLAEoAPABCADsAPABDAEIALQAsACYALQA7ACwALQA8ADsAJwAtACYAnwCgAHUBnwB1AXQBmQHUBtMGmQF0AdQGowCfAHQBcQF0AZkBpwCjAHQBqgCnAHQBZQF0AXEBsQCqAHQBSAF0AWUBuACxAHQBNAF0AUgBvgC4AHQBIgF0ATQBxwC+AHQBBwF0ASIB1gDHAHQB9QB0AQcB4gDWAHQB4gB0AfUAfgEQAcoAfgF4ARABXAERAbgBvAFcAbgBvQHcAd0BvQHdAV0BXAG8Ab0BXAG9AV0BrwbdAAEBswavBgEBKAsrCyoLJgsoCyoLIAsmCyoLJAsmCyALHgskCyALKQstCywLJwstCykLIQsnCyULIQstCycLHwseCxwLHwslCyQLHwskCx4LHwshCyULHQscCxoLHQsfCxwLGwsaCxgLGwsdCxoLGQsbCxgLFwsYCxYLFwsZCxgLFQsWCxQLFQsXCxYLEwsSC/wKEwsUCxILEwsVCxQL/QoTC/wKeQbvBvQGeQZ3Bu8GXQZbBncGXQZ3BnkGWQZXBlsGWQZbBl0GWgZYBlcGWgZXBlkGXgZcBlgGXgZYBloGegZ4BlwGegZcBl4G9QbyBngG9QZ4BnoGBQcABwQHBQcBBwAHBwcBBwUHBwcGBwEHCwcJBwYHCwcGBwcHDwcNBwkHDwcJBwsHEwcSBw0HEwcNBw8HFwcVBxIHFwcSBxMHGwcaBxUHGwcVBxcHSQd2B0YHdweVB3YHdwd2B0kHlgelB5UHlgeVB3cHqAelB5YHIwdGByoHIwcqByYHIwcmBx4HIwceBxoHIwdJB0YHJQcrB0kHJQcnBysHJQcfBycHJQcbBx8HJQcjBxoHJQdJByMHJQcaBxsHgQiDCH8IfQh/CHcIfQiBCH8IdAh3CGsIdAh9CHcIaQhrCFsIaQh0CGsIXQhbCE8IXQhpCFsIUQhPCD8IUQhdCE8IQQg/CB8IQQhRCD8IIQhBCB8ICQgfCAcICQghCB8I9gcHCPQH9gcJCAcI0Qf0B88H0Qf2B/QHvAfPB7oHvAfRB88HqAe6B6UHqAe8B7oHoQiDCIEIoQifCIMIowifCKEIowihCKUIpwilCKkIpwijCKUIqwipCK0IqwinCKkIrwitCLEIrwirCK0IswixCLUIswivCLEItwi1CLkItwizCLUItwi5CL0Itwi9CLsIuwi9CMEIvwjBCMUIvwi7CMEIwwjFCMcIwwi/CMUIyQjHCMsIyQjDCMcIzQjLCM8IzQjJCMsI0QjPCNMI0QjNCM8I1QjRCNMI8QjVCNMI8wjxCNMItAm2CaQJogmkCZMJogm0CaQJkAmTCW0JkAmiCZMJbwltCVUJbwmQCW0JVwlVCTMJVwlvCVUJNQlXCTMJJwkzCSUJJwk1CTMJGQklCRcJGQknCSUJCwkXCQkJCwkZCRcJ/wgJCf0I/wgLCQkJ9wj9CPUI9wj/CP0I8wj1CPEI8wj3CPUIXApYCmAKVgpUClgKVgpYClwKUgpUClYKTgpQClQKTgpUClIKSgpMClAKSgpQCk4KRgpICkwKRgpMCkoKRApCCkgKRApICkYKQAo+CkIKQApCCkQKKgosCj4KKgo+CkAK+An2CSwK+AksCioK2QnXCfYJ2Qn2CfgJxwnFCdcJxwnXCdkJtgm0CcUJtgnFCccJWwpgCl8KWwpcCmAKwwrFCmgKwwpoCmMK5groCsUK5grFCsMK9gr4CugK9groCuYK+gr7CvgK+gr4CvYK9wr5CvsK9wr7CvoK5wrpCvkK5wr5CvcKxArGCukKxArpCucKZgppCsYKZgrGCsQKXQpaCl4KXQpZCloKVwpZCl0KVwpVClkKUwpNClEKUwpRClUKUwpVClcKTwpJCk0KTwpNClMKSwpFCkkKSwpJCk8KRwpDCkUKRwpFCksKQQo/CkMKQQpDCkcKPQopCj8KPQo/CkEKKwr3CSkKKwopCj0K9QnYCfcJ9Qn3CSsK1gnGCdgJ1gnYCfUJxAm1CcYJxAnGCdYJswm1CcQJ8gjwCPQI9gj0CPwI9gjyCPQI/gj8CAgJ/gj2CPwICgkICRYJCgn+CAgJGAkWCSQJGAkKCRYJJgkkCTIJJgkYCSQJNAkmCTIJVgkyCVQJVgk0CTIJbglUCWwJbglWCVQJjwlsCZIJjwluCWwJoQmSCaMJoQmPCZIJswmjCbUJswmhCaMJ8AjyCNII8AjSCNQI0AjUCNII0AjSCM4IzAjOCMoIzAjQCM4IyAjKCMYIyAjMCMoIwgjGCMQIwgjICMYIvgjECMAIvgjCCMQIugjACLwIugi+CMAIugi8CLgIugi4CLYItgi4CLQIsgi0CLAIsgi2CLQIrgiwCKwIrgiyCLAIqgisCKgIqgiuCKwIpgioCKQIpgiqCKgIogikCKAIogimCKQIngiiCKAIoAiACIIIngigCIIIpwekB7kHuwe5B84HuwenB7kH0AfOB/MH0Ae7B84H9QfzBwYI9QfQB/MHCAgGCB4ICAj1BwYIIAgICB4IQAgeCD4IQAggCB4IUAg+CE4IUAhACD4IXAhOCFoIXAhQCE4IaAhaCGoIaAhcCFoIcwhqCHYIcwhoCGoIfAh2CH4IfAhzCHYIgAh+CIIIgAh8CH4I/gYKBwIHCAcOBwoHCAcKB/4GDAcRBw4HDAcOBwgHEAcWBxEHEAcRBwwHFAcZBxYHFAcWBxAHGAcZBxQHLAdiBy0HYQdiBywHhQeHB2IHhQdiB2EHmQebB4cHmQeHB4UHpAenB5sHpAebB5kHJAcdBxkHJAchBx0HJAcpByEHJActBykHJAcZBxgHIgcYBxwHIgccByAHIgcgBygHIgcoBywHIgctByQHIgckBxgHIgcsBy0H/wb+BgIHAwf/BgIHngMaBiYGngMmBqEDGwaeA6EDGwahAycGGgYZBiUGGgYlBiYGHAYbBicGHAYnBigGGQZGAlYCGQZWAiUGSQIcBigGSQIoBlkCRgJHAlcCRgJXAlYCSAJJAlkCSAJZAlgCRwLnBOgERwLoBFcC5wRIAlgC5wRYAugErgXGBcQFrgW4BcYFrgWsBbgFrgWYBawFrQXEBbcFrQW3BaoFrQWqBZcFrQWuBcQFkwWGBZgFkwWYBa4FkgWXBYUFkgWTBa4FkgWtBZcFkgWuBa0FegVqBYYFegWGBZMFeQWFBWkFeQWSBYUFeQV6BZMFeQWTBZIFZgVqBXoFZQV5BWkFZQVmBXoFZQV6BXkFUAWqBGoFUAVqBWYFTwVpBakETwVlBWkFTwVmBWUFTwVQBWYFtwSqBFAFtgRPBakEtgRQBU8FtgS3BFAFdgRpBKoEdgSqBLcEdQSpBGgEdQS2BKkEdQS3BLYEdQR2BLcEUAQnBGkEUARpBHYETwRoBCQETwQkBCcETwR1BGgETwR2BHUETwQnBFAETwRQBHYE6gXWBegF1wXWBeoF0AXGBdYF0AXWBdcFxAXGBdAFMwZCBkAGMwY0BkIGMwb7BTQGMQZABi8GMQYvBv0FMQYzBkAG+QXoBfsF+QX7BTMG+QXqBegF+AX9BeoF+AXqBfkF+AX5BTMG+AUxBv0F+AUzBjEGngKgAq8CngKvAq4CCgQnBCQECgQLBCcE6QOUAycE6QMnBAsE5wMkBJED5wMLBAoE5wPpAwsE5wMKBCQEvQOUA+kDvAPpA+cDvAPnA5EDvAO9A+kDhQOUA70DhAOFA70DhAO9A7wDhAO8A5EDGQMIA5QDGQOUA4UDGAORAwUDGAOEA5EDGAOFA4QDGAMZA4UD9wLrAggD9wIIAxkD9gIFA+IC9gIYAwUD9gIZAxgD9gL3AhkD5ALUAusC5ALrAvcC4wLiAs8C4wL2AuIC4wL3AvYC4wLkAvcC0wLDAtQC0wLUAuQC0gLPAsIC0gLjAs8C0gLkAuMC0gLTAuQCwQK7AsMCwQKvArsCwQLDAtMCwALCAroCwAK6Aq4CwAKuAq8CwALSAsICwALTAtICwAKvAsECwALBAtMCtAWwBaAFtAXABbAFswWfBa8FswWvBb4FswWgBZ8FswW0BaAFywXIBcAFywXTBcgFywXABbQFygW+BccFygXHBdIFygWzBb4FygW0BbMFygXLBbQF3wXhBdMF3wXTBcsF3QXSBeAF3QXLBcoF3QXKBdIF3QXfBcsF7QX0BeEF7QXhBd8F7AXgBfMF7AXfBd0F7AXdBeAF7AXtBd8F/wUIBvQF/wX0Be0F/gXzBQUG/gXtBewF/gXsBfMF/gX/Be0FDwYIBv8FDgb+BQUGDgb/Bf4FDgYPBv8FLAY5BggGLAYIBg8GKwYFBjUGKwYOBgUGKwYPBg4GKwYsBg8GNwZCBjkGNwY5BiwGNgY1BkAGNgZABkIGNgYrBjUGNgYsBisGNgZCBjcGNgY3BiwGJwIgAiICJwIiAjUCJQIjAiACJQIgAicCMwInAjUCMQIvAiMCMQInAjMCMQIjAiUCMQIlAicCXAI1AmMCXAIzAjUCWwJlAi8CWwIvAjECWwIxAjMCWwIzAlwCbwJjAmwCbwJsAnECbwJxAn4CbwJcAmMCbgJ9AnICbgJyAmUCbgJlAlsCbgJcAm8CbgJbAlwChAJ+AokChAJvAn4CgwKVAooCgwKKAn0CgwJ9Am4CgwJuAm8CgwJvAoQCkQKJApMCkQKTAqACkQKgAp4CkQKeApUCkQKEAokCkQKVAoMCkQKDAoQCkQWUBYgFkQWIBYcFnwWgBZQFnwWUBZEFXQSvBCgEXAQoBCUEXAQlBK4EXARdBCgElwSvBF0ElgSXBF0ElgRcBK4ElgRdBFwEUgViBa8EUgWvBJcEUQWuBGEFUQWWBK4EUQWXBJYEUQVSBZcEdAV4BWIFdAWIBXgFdAViBVIFcgVhBXcFcgV3BYcFcgVRBWEFcgWHBYgFcgWIBXQFcgVSBVEFcgV0BVIFkgKUAowCkgKMAosCmgKbApQCmgKUApICnwKhApsCnwKbApoCLAI3AiICKgIgAjYCKgIiAiACKgI2AjcCKgIsAiICKgI3AiwCYQJnAjcCYAI2AmICYAI3AjYCYAJhAjcCfAJ2AmcCfAKAAnYCfAKMAoACfAJnAmECewJiAnQCewJ0An8CewJ/AosCewJhAmACewKMAnwCewJ8AmECewKLAowCewJgAmICqgKhAp8CqgKrAqECtwK4AqsCtwKrAqoCJQQoBPADJQTwA+8D0QLHArgC0QLaAscC0QIAA9oC0QL7AgAD0AK3AsYC0ALGAtkC0ALZAvsC0ALRArgC0AK4ArcC0AL7AtECFQOjAwADFQMAA/sCFQOiA6MDFAP7AqIDFAOiAxUDFAMVA/sC0wPwA6MD0wOjA6ID0gOiA+8D0gPTA6ID0gPwA9MD0gPvA/ADJAYXBiMGGAYXBiQGzQW8BbkFzQXOBbwF5gXVBc4F5gXjBdUF5gXyBeMF5gUABvIF5QXNBdQF5QXUBeIF5QXiBe8F5QXvBfwF5QXmBc4F5QXOBc0FBAYNBgAGBAYkBg0GBAYABuYFAwYYBiQGAwb8BQkGAwYJBhgGAwblBfwFAwbmBeUFAwYkBgQGAwYEBuYFFwZCAlICFwZSAiMGtQRUBYsEBQVUBbUEtASKBFMFtASLBIoEtAS1BIsEXAVoBVQFXAVUBQUFBAUFBbUEBAW0BFMFBAW1BLQEZAVoBVwFWwVTBWcFWwUFBQQFWwVcBQUFWwUEBVMFcwV2BWgFcwVoBWQFYwVkBVwFYwVcBVsFYwVbBWcFgwWEBXYFgwWQBYQFgwV2BXMFcQVnBXUFcQVjBWcFcQVzBWQFcQVkBWMFlgWcBZAFlgWQBYMFggV1BYEFggWBBY8FggVxBXUFggWDBXMFggVzBXEFpgWkBZwFpgW8BaQFpgWcBZYFlQWPBZsFlQWCBY8FlQWWBYMFlQWDBYIFpQWbBaMFpQWjBbkFpQW5BbwFpQWVBZsFpQW8BaYFpQWmBZYFpQWWBZUFQgJDAlMCQgJTAlICIgQhBEUERgRFBGYERgQiBEUEZwRmBIoEZwRGBGYEiwRnBIoEQwI5AzwDQwI8A1MCAQT2A/IDAQT+A/YDAQQEBP4DAATxA/UDAAT1A/sDAAT7AwMEAATyA/EDAAQBBPIDFgQhBCIEFgQUBAQEFgQaBBQEFgQeBBoEFgQiBB4EFgQEBAEEFQQDBBIEFQQSBBkEFQQZBB0EFQQdBCEEFQQABAMEFQQBBAAEFQQhBBYEFQQWBAEEOQM6Az0DOQM9AzwDygOcA5sDygO1A5wDygPEA7UDygPOA8QDygPdA84DyQObA7IDyQOyA8MDyQPDA80DyQPNA9wDyQPKA5sD6APuA90D6APyA+4D6APxA/ID6APdA8oD5gPcA+0D5gPtA/ED5gPxA+gD5gPJA9wD5gPKA8kD5gPoA8oDJgM9AzoDJgMsAz0DJgMbAywDFwMbAyYDIwM6AygDIwMoAxoDIwMmAzoDFgMmAyMDFgMXAyYDFgMjAxoDDwMTAxsDDwMHAxMDDwMbAxcDDgMGAwcDDgMPAxcDDgMHAw8DDgMXAxYDDQMaAxIDDQMSAwYDDQMWAxoDDQMGAw4DDQMOAxYDmwOcA4MDmwODA4EDrQLWAlUCrAJFAtUCrAJVAkUCrAKtAlUC3QL/AtYC3QLWAq0C3ALVAvoC3AKsAtUC3ALdAq0C3AKtAqwCEQNUA/8CEQODA1QDEQP/At0CEAP6AlADEANQA4EDEAODAxEDEAPcAvoCEAMRA90CEAPdAtwCEAOBA4MD9ALqAvIC4QLOAuoC4QLqAvQC8wLxAukCywK2As4CywK1ArYCywLOAuEC4ALpAs0C4ALzAukC4AL0AvMC4ALhAvQCygLNArUCygLLAuECygK1AssCygLgAs0CygLhAuAC/gL4AgcD/gLyAvgC/gL0AvIC/QIHAwYD/QL+AgcD/QLzAvQC/QL0Av4C/AIGA/UC/AL1AvEC/ALxAvMC/AL9AgYD/ALzAv0CVAJFAlUCRAJFAlQCtQJEAlQCtQJUArYCFgYVBiEGFgYhBiIGVgUWBiIGVgUiBlgFFQZAAlACFQZQAiEGVQVWBVgFVQVYBVcFQAJBAlECQAJRAlACdwRVBVcFdwRXBXkEQQIKAwwDQQIMA1ECeAR3BHkEeAR5BHoECgMJAwsDCgMLAwwDBwR4BHoEBwR6BAkECQMGBAgECQMIBAsDBgQHBAkEBgQJBAgEGwUUBiAGGwUgBiQFGgUbBSQFGgUkBSMFFAYTBh8GFAYfBiAGPwIaBSMFPwIjBU8CEwYYBSEFEwYhBR8GPgI/Ak8CPgJPAk4CGAUZBSIFGAUiBSEFGQU+Ak4CGQVOAiIFEgYRBh0GEgYdBh4GPQISBh4GPQIeBk0CEQY6AkoCEQZKAh0GPAI9Ak0CPAJNAkwCOgI7AksCOgJLAkoCPALoAuYCPAJMAugCOwLlAucCOwLnAksC5QLmAugC5QLoAucCVARTBFUEVARVBFYEIARUBFYEHwRUBCAEUwTgA+IDUwTiA1UEnQKiApwCnQKpAqIClgKcApcClgKdApwC1wMfBCAE1wMgBJMD1gPAAx8E1gMfBNcDYwOTA+4CYwPXA5MDYgP5AsADYgPWA9cDYgPAA9YDYgPXA2MD8ALuAswC8AJjA+4C7wLbAvkC7wL5AmID7wJiA2MD7wJjA/ACvwLMArICvwKyAqgCvwKoAqICvwLwAswCvgKpArkCvgK5AtsCvgLvAvACvgLbAu8CvgKiAqkCvgLwAr8CvgK/AqIC4APhA+MD4APjA+IDgQKCAnUCgQJ1AnMCjQKOAoICjQKCAoEClgKXAo4ClgKOAo0CMgI0AiECMgJmAjQCMAIfAi4CMAIuAmQCMAIhAh8CMAIyAiECawJ1AmYCawJmAjICagJkAnMCagJ1AmsCagJrAjICagIwAmQCagIyAjACagJzAnUCxgPQA+MDxgO+A9ADqAOtA74DqAOaA60DqAOQA5oDqAOCA5ADqAOAA4IDqAO+A8YDxQPhA88DxQPPA7oDxQPjA+EDxQPGA+MDpwO6A6wDpwOsA5YDpwOWA48DpwOPA4ADpwPGA8UDpwOoA8YDpwOAA6gDpwPFA7oDhwKQApkChwKIApAChwJ6AogChgKZApgChgKYAo8ChgKPAoUChgKFAnkChgKHApkCeAJwAnoCeAJ6AocCdwJ5Am0CdwKGAnkCdwJ4AocCdwKHAoYCaQJdAnACaQJwAngCaAJtAloCaAJ4AncCaAJpAngCaAJ3Am0CXwJdAmkCXgJoAloCXgJpAmgCXgJfAmkCOQItAl0COQJdAl8COAJaAigCOAJeAloCOAJfAl4COAI5Al8CKwItAjkCKQI4AigCKQI5AjgCKQIrAjkCJgIhAi0CJgItAisCJAIfAiECJAIoAh8CJAIhAiYCJAIpAigCJAIrAikCJAImAisCXgOCA4ADXgNxA4IDXgNnA3EDXgNTA2cDXQOAA28DXQNvA2QDXQNkA08DXQNeA4ADQQNJA1MDQQM3A0kDQQNTA14DQANPA0MDQANDAy8DQANdA08DQANBA14DQANeA10DKwMgAzcDKwM3A0EDKgMcAyADKgMvAxwDKgNAAy8DKgMrA0EDKgNBA0ADKgMgAysDDQQmBCMEDQQOBCYE6wOLAyYE6wMmBA4E6gMjBIgD6gMNBCME6gMOBA0E6gPrAw4EwgOLA+sDwQPrA+oDwQPCA+sDwQPqA4gDigOLA8IDiQPCA8EDiQOKA8IDiQPBA4gDHwMEA4sDHwOLA4oDHgOIAwEDHgOJA4gDHgOKA4kDHgMfA4oDAwMEAx8DAgMeAwEDAgMfAx4DAgMDAx8D7QLfAgQD7QIEAwMD7AIBA94C7AIDAwID7AICAwED7ALtAgMD2ALJAt8C2ALfAu0C1wLeAsgC1wLsAt4C1wLtAuwC1wLYAu0CxQK9AskCxQLJAtgCxALIArwCxALYAtcCxALXAsgCxALFAtgCtAKxAr0CtAK9AsUCswK8ArACswLEArwCswLFAsQCswK0AsUCpQKnArECpQKZAqcCpQKxArQCpAKYApkCpAKZAqUCpAK0ArMCpAKlArQCowKwAqYCowKmApgCowKzArACowKYAqQCowKkArMCJQM2AyADIgMcAy4DIgMgAxwDIgMlAyADMwM2AyUDMAMzAyUDMAMlAyIDMAMiAy4DRwNOAzYDRwM2AzMDRQMuA0sDRQMwAy4DRQMzAzADRQNHAzMDWANfA04DWANOA0cDVwNLA1sDVwNFA0sDVwNHA0UDVwNYA0cDbgNsA18DbgNfA1gDbQNbA2sDbQNXA1sDbQNYA1cDbQNuA1gDegN3A2wDegOHA3cDegNsA24DeQOGA4cDeQOHA3oDeQNuA20DeQN6A24DeANrA3YDeAN2A4YDeANtA2sDeAOGA3kDeAN5A20DpwWaBagFmQWKBZoFmQWaBacFiQWKBZkFcAWABYoFcAVgBYAFcAWKBYkFbwWJBX8FbwV/BV8FbwVgBXAFbwVwBYkFbwVfBWAF8wSnBGAF8wRgBV8F8wSmBKcE8gRfBaYE8gSmBPME8gTzBF8FbQQmBKcEbQSnBKYEbASmBCMEbAQjBCYEbAQmBG0EbARtBKYEtAPLA68DswOuA8gD1QPlA8sD1QPLA7QD1APIA+QD1AOzA8gD1APVA7QD1AO0A7MD9AMTBOUD9APlA9UD8wPkAxEE8wPUA+QD8wPVA9QD8wP0A9UDGAQqBBMEGAQpBCoEGAQTBPQDFwQRBCkEFwQpBBgEFwT0A/MDFwTzAxEEFwQYBPQDmQOfA4cDmQOvA58DmQO0A68DmAOHA4YDmAOZA4cDmAOzA7QDmAO0A5kDlwOGA50DlwOdA64DlwOuA7MDlwOYA4YDlwOzA5gDsQWoBbIFpwWoBbEFPQZBBj8GPQYqBkEGOwY/BikGOwY9Bj8GLgYqBj0GLQY9BjsGLQYuBj0GLQY7BikGBwYCBioGBwYqBi4GBgYpBgEGBgYtBikGBgYuBi0GBgYHBi4G9gXrBQIG9gUCBgcG9QUBBukF9QX2BQcG9QUHBgYG9QUGBgEG3gXaBesF3gXMBdoF3gXrBfYF3AXpBdkF3AXZBckF3AX2BfUF3AX1BekF3AXeBfYFwgW/BcwFwgWyBb8FwgWxBbIFwgXMBd4FwQXJBb0FwQW9BbEFwQXcBckFwQWxBcIFwQXeBdwFwQXCBd4FKQQ7BD0EKQQ9BCoE2AXbBdEFzwXYBdEFPgZBBjgGPAY6Bj8GPAY/BkEGPAZBBj4GMgY4BgwGMgY+BjgGMAYQBjoGMAY+BjIGMAY8Bj4GMAY6BjwGCwYMBvcFCwYyBgwGCgb6BRAGCgYQBjAGCgYyBgsGCgYwBjIG8QX3BecF8QXnBdsF8QXbBdgF8QULBvcF8AXYBeQF8AXkBe4F8AXuBfoF8AUKBgsG8AX6BQoG8AULBvEF8AXxBdgFqwTDBKwEwgTDBKsEZAQ9BDsEZARlBD0EZAR+BGUEYwQ7BGIEYwRiBH0EYwRkBDsEiQSQBH4EiQSdBJAEiQSsBJ0EiQR+BGQEiQSrBKwEiAR9BI4EiASOBJwEiAScBKsEiASrBIkEiARjBH0EiARkBGMEiASJBGQEuQSHBIUEuQRaBYcEHwVaBbkEuASFBFkFuAS5BIUEXgVuBVoFXgVaBR8FHgUfBbkEHgW4BFkFHgW5BLgEbAVuBV4FXQVZBW0FXQVeBR8FXQUfBR4FXQUeBVkFfAV+BW4FfAVuBWwFawVsBV4FawVdBW0FawVeBV0FjgWMBX4FjgWeBYwFjgV+BXwFewVtBX0FewVsBWsFewV8BWwFewVrBW0FogWrBZ4FogWeBY4FjQV9BYsFjQWLBZ0FjQV7BX0FjQWOBXwFjQV8BXsFuwW2BasFuwXFBbYFuwXRBcUFuwWrBaIFoQWdBakFoQWNBZ0FoQWiBY4FoQWOBY0FugWpBbUFugW1BcMFugXDBc8FugXPBdEFugWhBakFugXRBbsFugW7BaIFugWiBaEF0ATDBMIE0ATVBMMEAgXgBNUEAgX6BOAEAgUgBfoEAQXQBN4EAQXeBPcEAQX3BBcFAQXVBNAEAQUCBdUENwUwBSAFNwVBBTAFNwVMBUEFNwVJBUwFNwUgBQIFNAUXBS4FNAUuBT0FNAU9BUkFNAUBBRcFNAUCBQEFNAU3BQIFNAVJBTcFhgSFBIcEhASFBIYESgVNBUwFSQVKBUwFvgSyBM8EoASbBLIEoASGBJsEoASyBL4EvATOBLAEvATkBOMEvAS+BOQEnwSwBJgEnwSYBIQEnwSEBIYEnwS+BLwEnwSgBL4EnwS8BLAEnwSGBKAEAAXtBBIF/gTjBOQE/gTkBAAF/AQRBekECgUABRIFCgX+BAAF5QTPBO0E5QTtBAAF5QTkBL4E5QS+BM8E5QQABeQECQUSBREFCQURBfwECQXjBP4ECQX8BOMECQUKBRIFCQX+BAoF4gTpBM4E4gT8BOkE4gS8BOME4gTOBLwE4gTjBPwERQVNBUoFRQVHBU0FOAUyBUcFOAUSBTIFOAURBRIFOAVHBUUFQwVKBUIFQwVFBUoFNQVCBTEFNQUxBREFNQVFBUMFNQURBTgFNQU4BUUFNQVDBUIFbQsNCwwLbAttCwwLEAtsCwwLEAtxC2wLBAtzC3ELBAtxCxALBgt1C3MLBgtzCwQLCAt3C3ULCAt1CwYLCgt5C3cLCgt3CwgL/gp7C3kL/gp5CwoLAAt8C3sLAAt7C/4KfAphC7cLfApCC2EL4Ah8CrcL4gh8CuAIlgp8CuIIvQaYCJYIYwG9BpYIRAFjAVUBPwFjAUQBbwG9BmMBbwFjAT8BgwG9Bm8B1wbiCJgI1waWCuII1waYCL0GbwErARkBbwE/ASsBagGDAW8BagFvARkBTAH9AOEATAEZAf0ATAFqARkBLgHhAMgALgFMAeEACAHIALcACAEuAcgA5gC3AJwA5gAIAbcA0gCHAG4A0gCcAIcA0gDmAJwAuQBuAFgAuQDSAG4AnQBYAEAAnQC5AFgAiABAACIAiACdAEAAcwAhAB0AcwAiACEAcwCIACIAXQAdABcAXQBzAB0ATgBdABcATgAXABUAPwBOABUAPwARAA8APwAVABEAKwA/AA8AKwAPAAcAGgArAAcAGgAHAAoAGgAKAAsAGgALAA0AJgArABoAUga/AcEBUgbBAVMGUAbLAb8BUAa/AVIGTgbJAcsBTgbLAVAGTAbHAckBTAbJAU4GSgbFAccBSgbHAUwGSAbRAcUBSAbFAUoGQwbNAdEBQwbRAUgGQwbOAc0BQwZEBs4BkApYC1YLkAqSClgLjgpWC1QLjgqQClYLjApUC1ILjAqOClQLigpSC1ALigqMClILiApQC04LiAqKClALhgpOC0wLhgqICk4LhApMC0oLhAqGCkwLggpKC0gLggqECkoLgApIC0YLgAqCCkgLfgpEC0ILfgpGC0QLfgqACkYLfAp+CkILlwHTBtEGlwGZAdMGlQHRBs8GlQGXAdEGkwHPBs0GkwGVAc8GkQHNBssGkQGTAc0GjwHLBskGjwGRAcsGjQHJBscGjQGPAckGiwHHBsUGiwGNAccGiQHFBsMGiQGLAcUGhwHDBsEGhwGJAcMGhQHBBr8GhQGHAcEGgwG/Br0GgwGFAb8GmAjiCNsIkQjbCNYIkQiYCNsImgiRCNYI1gjXCJsI1gibCJoIzQvPC9sLzQvbC+IL6wvNC+ILJgwJDBAMJgwQDB8MJgwfDCcMVgtYC1oLVAtWC1oLVAtaC1sLUgtUC1sLRgtIC18LRAtGC18LQgtEC18L8AvJC80L8AvGC8kL8AvrC/UL8Av1CwEM8AsBDAkM8AvNC+sLDgwjDBQMDgwmDCMMDgwJDCYMDgzwCwkM3wvGC/AL3wvBC8YL3wu6C8EL3wu1C7oL/AsIDPsLvgukC7ULvguiC6QLvguaC6ILvgu1C98L1wvqC9oLnguaC74LnguZC5oLnguTC5kLqwuwC50LqwvDC7ALjguTC54LjguIC5MLjguBC4gLjgtqC4ELkQuWC4MLYwtOC1ALYwtQC1ILYwtoC2oLYwteC2gLYwtbC14LYwtSC1sLYwtqC44LZgtrC18LZguDC2sLZguOC5ELZgtIC0oLZgtKC0wLZgtMC04LZgtOC2MLZgtfC0gLZguRC4MLZgtjC44LBQzwCw4MBQwODBQM+gsUDAgM+gvwCwUM+gvfC/AL+gsFDBQM+gsIDPwL7wvfC/oL7wv6C/wL7wv8C/sL5wv7C+oL5wu+C98L5wvfC+8L5wvvC/sL1gvnC+oL1gvqC9cL1gu+C+cLwgvaC8MLwgu+C9YLwgvXC9oLwgvWC9cLwgueC74LrwvCC8MLrwueC8ILrwvDC6sLoQurC50LoQueC68LoQuvC6sLlwudC5YLlwuRC44LlwueC6ELlwuhC50LlwuWC5ELlwuOC54LugeVB6UHugd2B5UHugdGB3YHrAceByYHrAcaBx4HoAcaB6wHoAcVBxoHoAcSBxUHtAesByYHtAcqB0YHtAcmByoHkwcSB6AHkwcNBxIHkwcJBw0HwQdGB7oHwQe0B0YHwQe6B88HfQcJB5MHfQcGBwkHfQcBBwYHywfBB88HcAcBB30H3AfLB88H3AfPB/QHXQcBB3AH8QfcB/QHSAcBB10HAAjxB/QHAAj0BwcINwcBB0gHCwgACAcICwgHCB8IMQcBBzcHPwgLCB8ITwgLCD8IWwgLCE8IAAcBBzEHMAcABzEHWQkXCSUJWQklCTMJWQkzCVUJWQlVCW0JewltCZMJewlZCW0JxwmkCbYJjgl7CZMJmQmTCaQJmQmOCZMJpwmkCccJpwmZCaQJrQnZCfgJrQnHCdkJrQmnCccJuwn4CSoKuwmtCfgJwgkqCkAKwgm7CSoKRArPCcIJRArCCUAKRgrbCc8JRgrPCUQKSgrbCUYKTgrsCdsJTgrbCUoKUgr/CewJUgrsCU4KVgr/CVIKXAoYCv8JXAoiChgKXAouCiIKXAr/CVYKOAouClwKWwo3CjgKWwo4ClwKWQkLCLcItwgLCLMIswgLCK8IrwgLCKsIqwgLCKcIpwgLCKMIowgLCJ8InwgLCFsInwhbCGsInwhrCHcInwh3CH8Inwh/CIMIWQm3CLsIWQm7CL8IWQm/CMMIWQnDCMkIWQnJCM0IWQnNCNEIWQnRCNUIWQnVCBcJFwnVCAkJCQnVCP0I/QjVCPUI9QjVCPEINwo8CjgKOwo8CjcKNAo7CjMKNAo8CjsKKAozCicKKAo0CjMKHwonCh4KHwooCicKFgoeChUKFgofCh4KBgoVCgUKBgoWChUK9AkFCvMJ9AkGCgUK5wnzCeYJ5wn0CfMJ5wnfCeEJRwnfCecJSQlHCecJTwlJCecJ5glPCecJTglPCeYJUglTCU8JTglSCU8JPQhFCEkIOQg9CEkIYQhNCFUIYQhVCFkIZQhNCGEIMQg1CDkILQgxCDkIcghlCG4IKQhJCE0IKQg5CEkIKQhNCGUIKQgtCDkIewhlCHIIewgpCGUIKAgpCHsIDwkDCQcJEwn7CAMJEwkDCQ8JIQkTCR0JIQn7CBMJKQn7CCEJMQkpCS0JMQn7CCkJOQn7CDEJRQk5CT0JRQk9CUEJUwlFCUsJUwn7CDkJUwk5CUUJUgn7CFMJUgl7CPsIUgkoCHsIKAglCCkIKAgkCCUILwiPB5EHKwiPBy8IJQiPBysIjgePByUIJAiOByUIgQePB44HgQeOB4AHdQeAB3QHdQeBB4AHZwd0B2YHZwd1B3QHWwdmB1oHWwdnB2YHUgdaB1EHUgdbB1oHRQdRB0QHRQdSB1EHPQdEBzwHPQdFB0QHNQc8BzQHNQc9BzwHNAcwBzEHNAcxBzUHZQpmCsQK5wplCsQKcwplCucK9wpzCucKvApzCvcK+gq8CvcKuwq8CvoK9gpyCrsK9gq7CvoK5gpkCnIK5gpyCvYKwwpkCuYKYwpkCsMKcgpkCmsKcgprCnQKuwp0Cr0KuwpyCnQKvAq9Cr4KvAq7Cr0Kcwq+CnUKcwq8Cr4KZQp1CmwKZQpzCnUKdAptCm4KdAprCm0KcAp0Cm4KvQp0CnAKcQq9CnAKvgq9CnEKbwq+CnEKdQq+Cm8KbAp1Cm8KLgf/Bi8H/gb/Bi4H/gYuBzYHRwf+BjYHXAf+BkcHbwf+BlwHfAf+Bm8HfAcIB/4GkgcIB3wHkgcMBwgHkgcQBwwHnwcQB5IHnwcUBxAHnwcYBxQHqwcYB58HqwccBxgHIAccB6sHKAcgB6sHKAerB7MHLAcoB7MHYQezB8AHYQcsB7MHuQeFB2EHuQeZB4UHuQekB5kHuQdhB8AHzgfKB9sHzgfAB8oHzge5B8AH8wfwB/8H8wfbB/AH8wfOB9sHBgj/BwoIBgjzB/8HHggGCAoIPggeCAoITgg+CAoIWghOCAoIWAkyCSQJWAkkCRYJNQo2CloKVAkyCVgJbAlUCVgJbAlYCXoJkglsCXoJkgmNCZgJkgl6CY0JowmYCaYJowmSCZgJWQo1CloKWQotCjUKWQohCi0KWQoXCiEKWQr+CRcKVQr+CVkKUQrrCf4JUQr+CVUKTQraCesJTQrrCVEKxgmjCaYJxgmmCawJxgm1CaMJSQraCU0K2AnGCawJRQrOCdoJRQraCUkK9wmsCboJ9wnYCawJQwrBCc4JQwrOCUUKKQr3CboJKQq6CcEJPwrBCUMKPwopCsEJCghYCbYItghYCboIughYCb4IvghYCcIIwghYCcgIyAhYCcwIzAhYCdAI0AhYCdQI1AhYCRYJ1AgWCQgJ1AgICfwI1Aj8CPQI1Aj0CPAICgi2CLIICgiyCK4ICgiuCKoICgiqCKYICgimCKIICgiiCJ4ICgieCFoIWgieCGoIagieCHYIdgieCH4IfgieCIIIOQo2CjUKOQo6CjYK8QnlCfIJ8QnyCQQK8QnkCeUJAwoEChQKAwrxCQQKEwoUCh0KEwoDChQKHAodCiYKHAoTCh0KJQomCjIKJQocCiYKMQoyCjoKMQolCjIKOQoxCjoK3gnkCeAJTAnlCeQJTAlNCeUJSAlMCeQJRgnkCd4JRglICeQJTAlQCVEJTAlRCU0JOAg0CDAIRAg8CDgIVAhMCEgIVAhICEQIVAhECDgIVAg4CDAIZAhgCFgIcQhtCGQIcQhYCFQIcQgwCCwIcQhUCDAIcQhkCFgIeggmCCcIeggsCCYIeghxCCwIUQl6CCcI+ghRCVAJ+gh6CFEJEgkOCQYJEgkGCQIJEgkCCfoIPAlQCUoJPAlKCUQJPAlECUAJHAkSCfoIOAlQCTwJIAkcCfoILAk4CTAJLAkoCSAJLAn6CFAJLAkgCfoILAlQCTgJIggjCCcIJggiCCcIIgiMB40HIgiNByMIKgiMByIILgiQB4wHLgiMByoIOgcyBzMHOgczBzsHQgc7B0MHQgc6BzsHTwdDB1AHTwdCB0MHWAdQB1kHWAdPB1AHZAdZB2UHZAdYB1kHcgdlB3MHcgdkB2UHfgdzB38HfgdyB3MHjAd/B40HjAd+B38HMgcuBy8HMgcvBzMH8QZ4BvIG8QZcBngG6gZcBvEGWAZcBuoGlgZYBuoGlQZXBlgGlQZYBpYG6QZXBpUGWwZXBukG8AZbBukGdwZbBvAG7wZ3BvAG6gbxBvgG6gbsBpgG6gb4BuwGlgaYBpcGlgbqBpgGlQaWBpcG6QaXBusG6QaVBpcG8AbrBvcG8AbpBusG7Ab4BvsGmAb7Bv0GmAbsBvsGlwb9BvwGlwaYBv0G6wb8BvoG6waXBvwG+QbrBvoG9wbrBvkGcQGZAZcBcQGXAZUBkwFxAZUBagGJAYcBagGHAYUBagGFAYMBlwCfAKMAigCXAKMAfgCKAKMAOwBCACsALAA7ACsAJgAsACsAWAFlAXEBWAGTAZEBWAGRAY8BWAFxAZMBTgGLAYkBTgFqAUwBTgGJAWoBFQEiATQBAwEIAeYAwwDSALkAtQDHANYAlQCdAIgAagBzAF0AegBlAHQAegB0AH4AegB+AKMAegCnAKoAegCjAKcAUQBCAEoAUQBKAFMAUQA/ACsAUQArAEIAUQGPAY0BUQGNAYsBUQFYAY8BUQGLAU4BMAFYAVEBMAFRAU4BCQEwAQMBCQEVATAB5wAVAQkB5wAJAQMB1ADaAOcA1ADnAMMAuwDaANQApAC1ALsApAC7AJUAjgCkAJUAjgC1AKQAfACTAI4AfACOAGoAcACTAHwAcAB8AGoAYgBRAFMAYgBTAF4AYgBeAGUAYgBwAFEAYgBlAHoAYgB6AHAAPgFIAWUBPgE0AUgBPgEVATQBPgEwARUBPgFlAVgBPgFYATABLQFOAUwBLQEDATABLQEuAQgBLQFMAS4BLQEIAQMBLQEwAU4B+QAVAecA+QAHASIB+QDnANoA+QD1AAcB+QDaAPUA+QAiARUB4wDDAOcA4wDmANIA4wDnAAMB4wADAeYA4wDSAMMA0QDiAPUA0QDWAOIA0QD1ANoA0QC7ALUA0QC1ANYA0QDaALsAtAC7ANQAtADUAMMAtADDALkArwC1AI4ArwC+AMcArwDHALUAqAC7ALQAqAC0ALkAqAC5AJ0AqACdAJUAqACVALsAqQC4AL4AqQCTALgAqQCOAJMAqQCvAI4AqQC+AK8AeQBzAGoAeQCOAJUAeQCIAHMAeQBqAI4AeQCVAIgAkACxALgAkACqALEAkAB6AKoAkAC4AJMAkACTAHAAkABwAHoAVwA/AFEAVwBqAF0AVwBOAD8AVwBdAE4AVwBRAHAAVwBwAGoAoQNYAlkCKAahA1kCJwahAygG6ARWAlcC6ARYAqEDJgboBKEDJQZWAugEJQboBCYGkgPHAtoCqQPaAgADqQOSA9oCfwOrArgCfwO4AscCfwPHApIDvwOpAwADdQOMApQCdQOUApsCdQObAqECdQOhAqsCdQOrAn8D2wMAA6MD2wO/AwADagOAAowCagOMAnUDYAN2AoACYAOAAmoDVQNnAnYCVQN2AmADDASjA/ADDATbA6MDLgTwAygELgQMBPADOAM3AmcCOANnAlUDXgQuBCgEdAQoBK8EdAReBCgEIQMiAjcCIQM3AjgDkwR0BK8EogSTBK8EswSiBK8EwAWUBaAFwAWgBbAFLQMiAiEDzQSvBGIFzQSzBK8EyAWUBcAF0wWUBcgF0wWIBZQFQgMiAi0D4QWIBdMF4QV4BYgFVgM1AiICVgMiAkID9AXNBGIF9AV4BeEF9AViBXgF9AXdBM0EaQM1AlYDewNjAjUCewM1AmkDCAbdBPQFCAb2BN0ErwKTAokCrwKgApMCuwKvAokCwwKJAn4CwwK7AokCOQb2BAgGOQYQBfYEOQYtBRAF1AJ+AnEC1ALDAn4C6wJsAmMC6wJxAmwC6wJjAnsD6wLUAnEC6wJ7A44DCAPrAo4DQgYtBTkGQgZIBS0FQgZOBUgFlAO5A8cDlAOgA7kDlAOOA6ADlAMIA44DJwTHA9gDJwSUA8cDJwQFBC0EJwTYAwUENAZOBUIGNAY6BU4FaQQnBC0EaQQtBEsE+wUsBToF+wU6BTQGqgRvBJEEqgRLBG8EqgRpBEsE6AUsBfsF6AUMBSwF1gXwBAwF1gUMBegFagWjBMEEagWRBKMEagWqBJEExgXwBNYFuAXwBMYFuAXhBPAEhgVqBcEEhgXKBNgEhgXBBMoErAXhBLgFmAWGBdgEmAXhBKwFmAXYBOEEtgJUAlUCzgJVAtYCzgK2AlUC6gLOAtYC8gLqAtYC+ALWAv8C+ALyAtYCBwP/AlQDBwNUA4MDBwODA5wDBwOcA7UDBwO1A8QDBwP4Av8C8gPEA84D8gPOA90D8gPdA+4D8gMHA8QDEwMHA/IDGwMTA/IDSATyA/YDSAT2A/4DSAT+AwQESgRIBAQESgQEBBQESgQUBBoEVwQaBB4EVwQeBCIEVwRKBBoEQATyA0gEagQiBEYEagRXBCIEOgTyA0AEcQRqBEYEcQRGBGcENgQbA/IDNgTyAzoEjwRxBGcEoQSPBGcEoQRnBIsEvAWcBaQFxAShBIsExASLBFQFzgWQBZwFzgWcBbwFMgQ9AywDMgQsAxsDMgQbAzYE3ATEBFQF3ARUBWgF1QWEBZAF1QWQBc4F4wV2BYQF4wWEBdUF8gV2BeMFAAZoBXYFAAbcBGgFAAZ2BfIFUgJTAjwDDQbcBAAGJAb7BNwEJAYLBfsEJAYWBQsFJAYmBRYFJAbcBA0GMQQ8Az0DMQQ9AzIEMQRSAjwDIwYmBSQGIwZSAjEEIwYlBSYFIwYxBCUFCwNRAgwDUAJRAgsDCARQAgsDeQQIBAkEeQQJBHoEVwVYBSIGIQZ5BFcFIQYIBHkEIQZXBSIGIQZQAggEIwUkBSAGIgVPAiMFHwYhBSIFHwYjBSAGHwYiBSMFIgVOAk8C6AJMAk0C/QPoAk0C/APnAugC/APoAv0DHgY8Bf0DHgb9A00CSgJLAucCSgLnAvwDHQb8AzwFHQY8BR4GHQZKAvwDkAPMAu4CmgOQA+4CggOyAswCggPMApADrQOaA+4CvgPuApMDvgOtA+4CcQOoArICcQOiAqgCcQOcAqICcQOyAoIDZwOXApwCZwOcAnEDZwOCAo4CZwOOApcC0AO+A5MD4wPQA5MD4wOTAyAEUwOCAmcDUwNmAnUCUwN1AoICSQNmAlMDNwNmAkkDNwM0AmYCIAM0AjcDIAMhAjQCmwSGBIcEsgSbBIcENgMhAiADzwSHBFoFzwSyBIcE0QW2BcUF7QRaBW4F7QTPBFoF2wW2BdEF2wWeBasF2wWrBbYFEgXtBG4FTgMtAiECTgMhAjYD5wWeBdsF5wWMBZ4FXwMtAk4D9wWMBecF9wVuBX4F9wV+BYwFbAMtAl8DdwNdAi0CdwMtAmwDVQTiA+MDhwNdAncDhwNwAl0CDAZuBfcFDAYSBW4FpwKZApACsQKnApACvQKxApACvQKQAogCOAYSBQwGOAZHBTIFOAYyBRIFyQK9AogCyQKIAnoC3wLJAnoC3wJ6AnACBANwAocDBAPfAnACQQZMBU0FQQZNBUcFQQZHBTgGiwOHA58DiwOfA68DiwOvA8sDiwMEA4cDJgTLA+UDJgTlAxMEJgQTBCoEJgQqBD0EJgSLA8sDKgYwBUEFKgZBBUwFKgZMBUEGAgYgBTAFAgYwBSoGpwQ9BGUEpwRlBH4EpwQmBD0E6wUgBQIG6wX6BCAF2gX6BOsFYAV+BJAEYAWnBH4EYAWQBJ0EYAWdBKwEzAX6BNoFzAXgBPoEgAVgBawEgAWsBMMEgAXDBNUEvwXgBMwFsgXgBL8FigWABdUEqAXgBLIFqAXVBOAEmgWKBdUEmgXVBKgFVgRVBCAEIARVBOMDAAgLCA0IAAgNCP4H8Qf+B/IH8QfyB94H8QcACP4H3AfeB80H3AfxB94HywfNB8QHywfcB80HwQfEB7YHwQfLB8QHtAe2B60HtAfBB7YHrAetB6EHrAe0B60HoAehB5QHoAesB6EHkweUB4IHkwegB5QHfQeCB3EHfQeTB4IHcAdxB14HcAd9B3EHXQdeB1MHXQdwB14HSAdTBz8HSAddB1MHNwc/BzkHNwdIBz8HMQc5BzUHMQc3BzkHCwhZCVsJDQgLCFsJWwlZCXsJeQlbCXsJjAl7CY4JjAl5CXsJlgmOCZkJlgmMCY4JngmZCacJngmWCZkJqQmnCa0JqQmeCacJsgmtCbsJsgmpCa0Jvgm7CcIJvgmyCbsJyQnCCc8JyQm+CcIJ1AnPCdsJ1AnJCc8J4wnbCewJ4wnUCdsJ+QnsCf8J+QnjCewJDQr/CRgKDQr5Cf8JGQoYCiIKGQoNChgKIwoZCiIKMAoiCi4KMAojCiIKPAouCjgKPAowCi4KMAo8CjQKDwoZCiMKDwoNChkK4Qn0CecJ6QnwCeEJ3wnpCeEJIAojCjAKIAofChYKIAooCh8KIAo0CigKIAowCjQKEgoICgsKEgoLChEKEgoRCg8KEgoPCiMKEgojCiAKEgogCggKAQoGCvQJAQoWCgYKAQogChYKAQr0CeEJAQoICiAK+gnwCf0J+gn9CQgK+gkBCuEJ+gkICgEK+gnhCfAJ+wj5CAEJAwkBCQUJAwn7CAEJBwkFCQ0JBwkDCQUJDwkNCREJDwkHCQ0JEwkVCRsJEwkRCRUJEwkPCREJHQkbCR8JHQkTCRsJIQkfCSMJIQkdCR8JKQkjCSsJKQkhCSMJLQkrCS8JLQkpCSsJMQkvCTcJMQktCS8JOQk3CTsJOQkxCTcJPQk7CT8JPQk5CTsJQQk/CUMJQQk9CT8JRQlDCUcJRQlBCUMJSwlHCUkJSwlFCUcJUwlJCU8JUwlLCUkJ1QnfCUcJ1QlHCUMJzQlDCT8JzQnVCUMJyAk/CTsJyAnNCT8JvQk7CTcJvQnICTsJsAk3CS8JsAm9CTcJqgkvCSsJqgmwCS8JnwkrCSMJnwmqCSsJlQkjCR8JlQkfCRsJlQmfCSMJiAkbCRUJiAmVCRsJdAkVCREJdAmICRUJeQj5CPsIeQj7CHsIKQglCCsILQgrCC8ILQgpCCsIMQgvCDMIMQgtCC8INQgzCDcINQgxCDMIOQg3CDsIOQg1CDcIPQg7CEMIPQg5CDsIRQhDCEcIRQg9CEMISQhHCEsISQhFCEcITQhLCFMITQhJCEsIVQhTCFcIVQhNCFMIWQhXCF8IWQhVCFcIYQhfCGMIYQhZCF8IZQhjCGcIZQhhCGMIbghnCGwIbghsCHAIbghlCGcIcghuCHAIewhwCHkIewhyCHAI7wf7B2MI7wdjCF8I5AdXCFMI5AdfCFcI5AfvB18IxQdTCEsIxQfkB1MIvQdLCEcIvQfFB0sItQdHCEMItQe9B0cIrgdDCDsIrge1B0MIogc7CDcIogeuBzsImAc3CDMImAeiBzcIkQczCC8IkQeYBzMIkQePB4EHhAeBB3UHhAeRB4EHeQeEB3UHSwdFBz0HQQdLBz0HOQc9BzUHOQdBBz0HPwdBBzkHbQdpB3kHbQdgB2kHbQd1B2cHbQdnB1sHbQd5B3UHbQdbB2AHTQdWB2AHTQdLB1YHTQdbB1IHTQdSB0UHTQdgB1sHTQdFB0sHWAlaCXgJegl4CYsJeglYCXgJjQmLCZcJjQl6CYsJmAmXCaUJmAmNCZcJpgmlCasJpgmYCaUJrAmrCbkJrAmmCasJugm5CcMJugmsCbkJwQnDCdAJwQm6CcMJzgnBCdAJ2gnQCdwJ2gncCe0J2gnOCdAJ6wntCfsJ6wnaCe0J/gn7CQwK/gnrCfsJFwoMChsKFwr+CQwKIQobCiQKIQoXChsKLQokCi8KLQohCiQKNQovCjkKNQotCi8KDAhaCVgJDAhYCQoIAQgMCAoIAQgKCP8H+Af/B/AH+AcBCP8H4QfwB9sH4Qf4B/AHzAfbB8oHzAfhB9sHxgfKB8AHxgfMB8oHvgfGB8AHuAfAB7MHuAe+B8AHsAezB6sHsAe4B7MHpgerB58HpgewB6sHnAefB5IHnAemB58HiweSB3wHiwecB5IHegd8B28HegeLB3wHYwdvB1wHYwd6B28HVAdcB0cHVAdjB1wHPgdHBzYHPgdUB0cHOAc2By4HOAc+BzYHMgc4By4HGwoMCg4KMQovCiQKMQo5Ci8K4AnoCd4J5AnxCeAJGgolCjEKGgocCiUKGgoTChwKGgokChsKGgoOChAKGgoQCgoKGgoKCgcKGgobCg4KGgoxCiQKAAoDChMKAArxCQMKAAoHCvwJAAr8Ce8JAArvCegJAAoaCgcKAAoTChoKAAroCeAJAArgCfEJcwkQCRQJhAkUCRoJhAlzCRQJlAkaCR4JlAmECRoJnAkeCSIJnAmUCR4JqAkiCSoJqAmcCSIJrgkqCS4JrgmoCSoJvAkuCTYJvAmuCS4JwAk2CToJwAm8CTYJygk6CT4JygnACToJ0wk+CUIJ0wnKCT4J3glCCUYJ3gnTCUIJUAlMCUgJSglICUYJSglQCUgJRAlGCUIJRAlKCUYJQAlCCT4JQAlECUIJPAk+CToJPAlACT4JOAk6CTYJOAk8CToJMAk2CS4JMAk4CTYJLAkuCSoJLAkwCS4JKAkqCSIJKAksCSoJIAkiCR4JIAkoCSIJHAkeCRoJHAkgCR4JEgkaCRQJEgkUCRAJEgkcCRoJDgkQCQwJDgkSCRAJBgkMCQQJBgkOCQwJAgkECQAJAgkGCQQJ+ggACfgI+ggCCQAJegh4CHUIcQh1CG8IcQh6CHUIbQhvCGYIbQhxCG8IZAhmCGIIZAhtCGYIYAhiCF4IYAhkCGIIWAheCFYIWAhgCF4IVAhWCFIIVAhYCFYITAhSCEoITAhUCFIISAhKCEYISAhMCEoIRAhGCEIIRAhICEYIPAhCCDoIPAhECEIIOAg6CDYIOAg8CDoINAg2CDIINAg4CDYIMAgyCC4IMAg0CDIILAguCCoILAgwCC4IJggqCCIIJggsCCoI+gh4CHoI+Ah4CPoIOgc4BzIHQAc+BzgHQAc6B0IHQAc4BzoHSgdAB0IHeAdyB34Hgwd+B4wHgwd4B34HkAeDB4wHTgdVB0oHTgdfB1UHTgdCB08HTgdPB1gHTgdKB0IHTgdYB18HbgdoB18Hbgd4B2gHbgdYB2QHbgdkB3IHbgdfB1gHbgdyB3gHlweQBy4IlwcuCDIIngcyCDYIngeXBzIIowc2CDoIoweeBzYIrwc6CEIIrwejBzoItwdCCEYItwevB0IIwwdGCEoIwwe3B0YIyQdKCFIIyQfDB0oI2AdSCFYI2AfJB1II6gdWCF4I6gfYB1YI/AdeCGII/AfqB14IQAVLBU4FQAVOBToFPwUvBT4FPwU+BUsFPwVLBUAFKwU6BSwFKwUsBQwFKwVABToFKgUTBS8FKgVABSsFKgUvBT8FKgU/BUAF7wQMBfAE7wTwBOEE7wThBNgE7wTYBMoE7wQrBQwF7gTfBPgE7gT4BBMF7gQrBe8E7gQTBSoF7gQqBSsF1wTKBMEE1wTBBMAE1wTABNEE1wTRBN8E1wTvBMoE1wTfBO4E1wTuBO8E2gTdBPYE2QTmBNYE/wT2BBAF/wTaBPYE/QQGBfkE/QT5BOYE/QTmBNkE/QTZBNoE/QTaBP8EKQUQBS0FKQX/BBAFKAUzBScFKAUnBQYFKAUGBf0EKAX/BCkFKAX9BP8EOQUtBUgFOQUpBS0FNgUoBSkFNgUzBSgFNgUpBTkFRgVIBU4FRgU5BUgFRAVOBUsFRAVLBTMFRAVGBU4FRAUzBTYFRAU2BTkFRAU5BUYFyQTNBN0EyQTdBNoEyATaBNkEyATJBNoExwTWBMYExwTGBLEExwTZBNYEvwSzBM0EvwTNBMkEvwTJBMgEvQSxBLMEvQSzBL8EvQTIBNkEvQTHBLEEvQTZBMcEvQS/BMgEsQSiBLMEsQSaBKIEUgQsBC4EUgQuBF4EUQRuBFsEUQRbBCwEUQQsBFIEcwReBHQEcwR0BJMEcwSTBKIEcwRSBF4EcgSaBIMEcgSDBG4EcgRRBFIEcgRSBHMEcgRuBFEEcgRzBKIEcgSiBJoEjAN8A38DsQN/A5IDsQOSA6kDsQOpA78DsQOMA38DsAPRA7sDsAO7A6sDsAOrA5UDsAOVA4wDsAOMA7ED3wO/A9sD3wPbAwwE3wOxA78D3gP/A9ED3gOwA7ED3gPRA7AD3gOxA98DEAQMBC4EEATfAwwEDwQuBCwEDwQsBP8DDwT/A94DDwQQBC4EDwTeA98DDwTfAxAEfAN1A38DfANwA3UDNQMhAzgDNQM4A1UDMgNEAykDMgMpAx0DMgMdAyEDMgMhAzUDUgNVA2ADUgNgA2oDUgNqA3UDUgM1A1UDUgN1A3ADUQNwA2EDUQNhA0QDUQMyAzUDUQNSA3ADUQNEAzIDUQM1A1IDfgOOA3sDcwN7A2kDcwN+A3sDfQONA44DfQN0A40DfQOOA34DZgNzA2kDcgNoA3QDcgN+A3MDcgN9A34DcgN0A30DWgNpA1YDWgNmA2kDZQNcA2gDZQNyA3MDZQNoA3IDZQNzA2YDTQNWA0IDTQNaA1YDWQNcA2UDWQNmA1oDWQNlA2YDSANNA0IDTANKA1wDTANcA1kDTANaA00DTANZA1oDPwNIA0IDRgM7A0oDRgNKA0wDRgNNA0gDRgNMA00DNANCAy0DNAM/A0IDPgNIAz8DPgM7A0YDPgNGA0gDJwMtAyEDJwM0Ay0DMQM7Az4DMQM/AzQDMQM+Az8DJAMhAx0DJAMdAzsDJAMnAyEDJAM7AzEDJAM0AycDJAMxAzQDHAQtBAUEGwQrBC0EGwQCBCsEGwQtBBwE+AMFBNgD+AMcBAUE9wPsAwIE9wMcBPgD9wMbBBwE9wMCBBsE2gPYA8cD2gP4A9gD2QPMA+wD2QP4A9oD2QP3A/gD2QPsA/cDuAPHA7kDuAPaA8cDtwO2A8wDtwPMA9kDtwPZA9oDtwPaA7gDpgO5A6ADpgOgA44DpgO4A7kDpQOOA40DpQOmA44DpQO3A7gDpQO4A6YDpAONA6oDpAOqA7YDpAO2A7cDpAOlA40DpAO3A6UDqATABMEEqATBBKMEggSjBJEEggSRBG8EgQRrBIAEgQSABJkEgQSZBKgEgQSjBIIEgQSoBKMEWQRvBEsEWQRLBC0EWQSCBG8EWAQtBCsEWAQrBGsEWASBBIIEWARZBC0EWASCBFkEWARrBIEEHQUlBRwFHQUmBSUFCAX7BAsFCAX1BPsE9AQDBfEEDwULBRYFDwUIBQsFBwUNBQMFBwX1BAgFBwX0BPUEBwUDBfQEFQUWBSYFFQUPBRYFDgUHBQgFDgUIBQ8FDgUNBQcFFAUmBR0FFAUdBQ0FFAUVBSYFFAUNBQ4FFAUPBRUFFAUOBQ8F7ATcBPsE7AT7BPUE6wTbBNwE6wTcBOwE6wT1BPQE6wTsBPUE6gTxBNsE6gT0BPEE6gTbBOsE6gTrBPQEfARxBI8EjQR8BI8ElQSPBKEElQSNBI8EewRwBHEEewR/BHAEewRxBHwEpQShBMQEpQSVBKEEjASSBH8EjAR7BHwEjAR/BHsEjAR8BI0EuwSlBMQElASeBJIElASMBI0ElASSBIwElASNBJUEpAStBJ4EpASVBKUEpASeBJQEpASUBJUEugTFBK0EugSkBKUEugSlBLsEugStBKQEywS7BMwEywS6BLsE1ATEBNwE1AS7BMQE1ATMBLsE0wTcBNsE0wTUBNwE0wTLBMwE0wTMBNQE0gTbBMUE0gTTBNsE0gTFBLoE0gS6BMsE0gTLBNMETgRHBEgETgRIBEoETgRKBFcEYQRXBGoEYQRqBHEEYQRxBHAEYQROBFcETQRaBEwETQRMBEkETQRJBEcETQRHBE4EYARwBF8EYARfBFoEYARNBE4EYARhBHAEYARaBE0EYAROBGEENQQyBDYENAQwBDIENAQzBDAENAQyBDUEOQQ2BDoEOQQ1BDYEOAQ3BDMEOAQzBDQEOAQ0BDUEOAQ1BDkEPwQ5BDoEPgQ8BDcEPgQ3BDgEPgQ5BD8EPgQ4BDkERAQ6BEAERARABEgERAQ/BDoEQwRIBEcEQwREBEgEQwQ+BD8EQwQ/BEQEQgRHBEEEQgRBBDwEQgQ8BD4EQgRDBEcEQgQ+BEMELwQyBDAELwQxBDIELwQcBSUFLwQlBTEE+QM8BfwD+QM7BTwFPAX6A/0DOwX6AzwF/AP9A/oD+QP8A/oDAgj7B/cHGwgdCAII3gfWB9MH3gfTB80H8gfWB94HDQgPCP4H7QfsB+gH7QfoB+YH/Qf3B+wH/QcVCBcI/QcXCBkI/QcZCBsI/QcCCPcH/QfsB+0H/QftB+YH/QcbCAII4gffB9kH4gfZB9YH+gfmB98H+gfyB/4H+gcPCBEI+gcRCBMI+gcTCBUI+gfiB9YH+gffB+IH+gf9B+YH+gcVCP0H+gfWB/IH+gf+Bw8ImAeRB4QHeQeYB4QHUwdBBz8H9wf7B+8H7Af3B+8H0wfWB8QHzQfTB8QHagd5B2kHagdpB2AHhgeiB5gHhgdgB1YHhgeYB3kHhgd5B2oHhgdqB2AHTAdWB0sHTAdLB0EHTAdBB1MHnQeuB6IHnQe1B64HnQeiB4YHawdeB3EHawdTB14HaweGB1YHawdMB1MHawdWB0wHigedB4YHigeCB5QHigdxB4IHigeGB2sHigdrB3EHsge9B7UHsgfFB70Hsge1B50HqgehB60HqgeUB6EHqgeyB50HqgeKB5QHqgedB4oHyAfkB8UHyAfvB+QHyAfFB7IH5QfvB8gH5QfoB+wH5QfmB+gH5QfsB+8Hwge2B8QHwgetB7YHwgeqB60HwgeyB6oHwgfIB7IH1QfEB9YH1QffB+YH1QfZB98H1QfWB9kH1QfCB8QH1QflB8gH1QfmB+UH1QfIB8IHawkdCBsIaQkbCBkIaQlrCRsIZwkZCBcIZwlpCRkIZQkXCBUIZQlnCRcIYwkVCBMIYwllCRUIYQkTCBEIYQljCRMIXwkRCA8IXwlhCREIXQkPCA0IXQlfCQ8IWwldCQ0I+QkNCg8KEQr5CQ8K1QnpCd8J1QnwCekJigmMCZYJdAl3CYgJCQoLCggKCQoRCgsK6gnjCfkJ6gn5CREK6gkRCgkK6gkJCggK0QnUCeMJ0QnJCdQJ0QnjCeoJ3Qn9CfAJ3QkICv0J3QnNCcgJ3QnVCc0J3QnwCdUJ3QnqCQgKywnqCd0Jywm9CbAJywnICb0JywndCcgJywnRCeoJuAm+CckJuAmyCb4JuAmpCbIJuAnJCdEJsQmqCZ8JsQmwCaoJsQnLCbAJsQm4CdEJsQnRCcsJoAmeCakJoAmWCZ4JoAmpCbgJkQmACYIJkQmCCYYJkQmGCYoJkQmWCaAJkQmKCZYJmwmVCYgJmwmfCZUJmwmgCbgJmwm4CbEJmwmxCZ8Jhwl3CX0Jhwl9CX8Jhwl/CYAJhwmICXcJhwmgCZsJhwmbCYgJhwmACZEJhwmRCaAJdAlrCWkJdwlpCWcJdwl0CWkJeQldCVsJigmGCV0JigldCXkJjAmKCXkJcAlnCWUJcAllCWMJcAl9CXcJcAl/CX0JcAmACX8JcAl3CWcJcAljCYAJcgljCWEJcglhCV8JcglfCV0JcgmCCYAJcgmGCYIJcgmACWMJcgldCYYJHQj7BwIIYwj7Bx0IZwhjCB0IbAhnCB0IcAhsCB0IeQhwCB0I+QgdCGsJ+Qh5CB0IAQn5CGsJBQkBCWsJDQkFCWsJEQlrCXQJEQkNCWsJeAlaCVwJiQmLCXgJiQlcCV4JiQl4CVwJhQmJCV4JdgloCWoJdgl8CWgJcwl2CWoJdQmDCYUJdQmBCYMJdQleCWAJdQlgCWIJdQmFCV4JdQliCYEJcQl+CYEJcQl8CX4JcQliCWQJcQlkCWYJcQlmCWgJcQmBCWIJcQloCXwJlwmLCYkJhQmXCYkJhAl8CXYJhAl2CXMJDgoMCvsJ3gnoCdMJnQmlCZcJnQmrCaUJnQmFCYMJnQmDCYEJnQmXCYUJmgmUCZwJmgmECZQJmgmBCX4Jmgl+CXwJmgl8CYQJmgmdCYEJtwm5CasJtwnDCbkJtwmrCZ0JrwmoCa4JrwmcCagJrwm3CZ0JrwmdCZoJrwmaCZwJ0gnQCcMJ0gncCdAJ0gntCdwJzAnACcoJzAm8CcAJAgoQCg4KAgoKChAKAgoHCgoKAgr7Ce0JAgoOCvsJ7gnKCdMJ7gnTCegJ7gn8CQcK7gnvCfwJ7gnoCe8J7gkHCgIKvwmuCbwJvwmvCa4JvwnMCdIJvwm3Ca8JvwnSCcMJvwnDCbcJvwm8CcwJ4gnuCQIK4gkCCu0J4gnSCcwJ4gnMCcoJ4gntCdIJ4gnKCe4JHAhqCWgJGggcCGgJGAhoCWYJGAgaCGgJFghmCWQJFggYCGYJFAhkCWIJFAgWCGQJEghiCWAJEggUCGIJEAhgCV4JEAgSCGAJDgheCVwJDggQCF4JDAhcCVoJDAgOCFwJVAc+B0AHSgdUB0AHlweDB5AH0gfMB8YH1wfSB8YH+QfuB+oH/Af5B+oHVwdKB1UHVwdVB18HbAdjB1QHbAd6B2MHbAdfB2gHbAdUB0oHbAdXB18HbAdKB1cHewdoB3gHewd4B4MHeweDB5cHiAd6B2wHiAeLB3oHiQeeB6MHiQeXB54HiQdsB2gHiQd7B5cHiQdoB3sHmgevB7cHmgejB68HmgeJB6MHmgdsB4kHmgeIB2wHqQecB4sHqQemB5wHqQewB6YHqQeLB4gHsQfDB8kHsQe3B8MHsQepB4gHsQeIB5oHsQeaB7cHvwe4B7AHvwe+B7gHvwewB6kH1AfaB9cH1AfgB9oH1AfnB+AH1AfGB74H1Ae+B78H1AfXB8YHxwfYB+oHxwfJB9gHxwepB7EHxwexB8kHxwe/B6kH4wfnB9QH4wfqB+4H4wfpB+cH4wfuB+kH4we/B8cH4wfHB+oH4wfUB78H4QfMB9IH1wfhB9IH+AfhB9cHDggMCAEIAwjuB/kHAwj5B/wHHAgaCAMI3QfXB9oH3QfaB+AH6wfnB+kH6wfpB+4H6wfuBwMIBAgUCBIIBAgSCBAIBAgQCA4IBAgBCPgHBAjgB+cHBAj4B9cHBAgOCAEIBAjdB+AHBAjXB90HBQgaCBgIBQgYCBYIBQgWCBQIBQgECOcHBQjrBwMIBQgUCAQIBQjnB+sHBQgDCBoIHAh1CHgIHAhvCHUIHAhmCG8IHAhiCGYIHAj8B2IIHAgDCPwH+AgcCHgIagkMCRAJagkECQwJagkACQQJagn4CAAJagkcCPgIcwlqCRAJsQTWBOYEsQTGBNYEmgT5BAYFmgTmBPkEmgSxBOYEgwQGBScFgwSaBAYFbgQnBTMFbgSDBCcFWwRuBDMFSwVbBDMFLARLBT4FLARbBEsF/wM+BS8F/wMsBD4FwATfBNEEqAT4BN8EqATfBMAEmQT4BKgEgAQTBfgEgAQvBRMFgAT4BJkEfAOMA5UDcAN8A5UDcAOVA6sDawQvBYAEawT/Ay8FYQNwA6sDYQO7A9EDYQOrA7sDRAP/A2sERAPRA/8DRANhA9EDKQNEA2sEKQNrBCsEHQMpAysEAgQdAysEOwMCBOwDOwMdAwIESgPsA8wDSgM7A+wDXAPMA7YDXANKA8wDaANcA7YDdAO2A6oDdANoA7YDjQN0A6oD8QTFBNsErQTFBPEEngTxBAMFngStBPEEkgSeBAMFfwQDBQ0FfwSSBAMFcAR/BA0FXwQNBR0FXwRwBA0FWgRfBB0FQQRHBEkEPARMBFoEPARJBEwEPARBBEkENwRaBB0FNwQ8BFoEMwQ3BB0FMAQdBRwFMAQzBB0FLwQwBBwF+QP6AzsF"},"stem":{"v":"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xP1IEuj5xP1IEhkGxP1NEu35xP1NEhMGxP1UEvX5xP1XEggGxP1eEgP6xP1fEvwFxP1mEhL6xP1nEu4FxP1tEiP6xP1tEt4FxP1yEjT6xP1yEs0FxP11EkX6xP11ErwFxP12Elb6xP12Etr9xP12EiYCxP12EqoFxP0GE3v4xP0GE4UHxP21Eyr5xP21E9YGxv1xBkQGxv2DE634xv2DE1MHzP13BsH5zP27E9UBzf28Eyz+0P16Bj0G0P3vC8X50P3vEMX50P3aEcX50P3aETwG0P3qEcX50P3qETsG0P36Ecj50P36ETkG0P0KEs350P0KEjQG0P0ZEtP50P0ZEi4G0P0mEtr50P0nEiYG0P0xEuL50P01EhwG0P08Eur50P08EhYG0P1BEu/50P1BEhIG0P1GEvT50P1GEgwG0P1MEvv50P1PEgIG0P1VEgn60P1WEvYF0P1dEhf60P1dEuoF0P1jEib60P1jEtsF0P1oEjb60P1oEssF0P1rEkb60P1rErsF0P1sElb60P1sEtr90P1sEiYC0P1sEqoF0f1oBnL40f1oBo8H0f3vC3L40f3vEHL40f0GE3L40f0GE48H0f2+Eyr50f2+E9YG2P00E3P42P00E44H2P29E/z42P29EwUH2f3DE80B2v2EBjYG3P2HBs353v3vC8353v3vEM353v3aEc353v3aETMG3v3pEc753v3pETIG3v34EdH53v34ETAG3v0HEtX53v0HEiwG3v0VEtv53v0VEiYG3v0hEuH53v0jEh4G3v0sEun53v0vEhUG3v02EvH53v02EhAG3v07Evb53v07EgsG3v0/Evr53v0/EgYG3v1FEgH63v1HEvwF3v1OEg763v1PEvIF3v1VEhv63v1VEuYF3v1bEin63v1bEtgF3v1fEjj63v1fEskF3v1iEkf63v1iEroF3v1jElb63v1jEtr93v1jEiYC3v1jEqoF3/1oBmr43/1oBpcH3/3vC2r43/3vEGr43/0GE2r43/0GE5cH3/01E2/43/01E5IH3/1kE4L43/1kE38H3/2uE8z43/2uEzUH3/3BE/v43/3BEwUH3/3HEyr53/3HE9YG4f3IEzj+5P2PBjAG6P2NE5v46P2NE2YH6P2VE6P46P2VE14H6P3LE8UB7f1oBmP47f1oBp4H7f3vC2P47f3vC9X57f3vEGP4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uwJoBtr9vwJABvX7vwJABtz9xgJoBvT70QJoBt392gJABvL72gJABt/94AJoBvL75wJoBt799AJABvL79AJABt/9+wJoBvP7/QJoBt39DwNABvX7DwNABtz9EwNoBtr9FQNoBvb7KQNABvv7KQNABtb9LANoBtT9LgNoBv37QgNABgP8QgNABs39RQNoBsz9RwNoBgb8WgNABg78WgNABsL9XQNoBsD9XgNoBhH8cQNABhz8cQNABrX9cwNoBrL9dANoBh/8hwNABiz8hwNABqT9iANoBqL9iQNoBi/8mgNABj/8mgNABpL9mwNoBpD9nANoBkH8qwNABlP8qwNABn79rANoBlb8rANoBnz9ugNABmn8ugNABmf9uwNoBmv8uwNoBmb9xwNABoH8xwNABlD9xwNoBoP8xwNoBk790ANoBjb90QNABpn80QNABjf90QNoBpv81wNoBrT81wNoBh392ANABrP82ANABh393ANABs783ANABgP93ANoBs783ANoBgP93QNoBuj83gNABuj81gb+C9r91gb+CyYC1gbgENr91gbgECYC1gYAFHD+1gYAFJAB5Ab/E5EB6Qb/E3D+8wb+E5IB+wb9E27+AQf8E5QBDwf5E2r+Dwf5E5cBJwfyE54BKAfyE2L+NgftE6QBOAfsE1z+TAfiE64BTwfgE1H+YAfWE7oBZAfUE0T+dQfHE8kBeAfEEzX+iAe1E9sBiweyEyP+mwegE/ABnQedEw3+rQeGEwoCrgeEE/X9uwdqE9r9uwdqEyYCxAdSE9r9xAdSEyYCywc5E9r9ywc5EyYCzwcgE9r9zwcgEyYC0Ae3Btr90Ae3BiYC0Af+C9r90Af+CyYC0AfgENr90AfgECYC0AcGE9r90AcGEyYCHwhoBtr9HwhoBnUCyghABkHxyghABr8OyghoBkHxyghoBr8O5AhABkPx5AhABr4O5AhoBkPx5AhoBr4O/ghABkfx/ghABroO/ghoBkfx/ghoBroOFwlABk7xFwlABrMOFwloBk7xFwloBrMOMAlABlfxMAlABqoOMAloBlfxMAloBqoORwlABmPxRwlABp4ORwloBmPxRwloBp4OXQlABnHxXQlABpAOXQloBnHxXQloBpAOcQlABoLxcQlABn8OcQloBoLxcQloBn8OhAlABpTxhAlABm0OhAloBpTxhAloBm0OlAlABqjxlAlABlgOlAloBqjxlAloBlgOoglABr7xoglABkIOogloBr7xogloBkIOrglABtbxrglABisOrgloBtbxrgloBisOuAlABu7xuAlABhMOuAloBu7xuAloBhMOvwlABgfyvwlABvkNvwloBgfyvwloBvkNwwlABiHywwlABuANwwloBiHywwloBuANxAlABjvyxAlABtD5xAlABjEGxAlABsUNxAloBjvyxAloBhz6xAloBuUFxAloBsUNWQpABtn6WQpABigFWQpoBjP7WQpoBs0EzgpoBlr8zgpoBqcD0wpABu/70wpABhIEIwtoBov9IwtoBnYCLwtABhH9LwtABvACVwtoBsT+VwtoBj0BaAtoBgAAbQtABjr+bQtABscBjAtABmj/jAtABpgA","i":"igaOBosGjgaPBosGiAaOBooGiAaKBoYGhAaGBoIGhAaIBoYGgAaCBn4GgAaEBoIGfAZ+BnoGfAaABn4GeAZ6BnYGeAZ8BnoGdAZ2BnIGdAZ4BnYGcAZyBm4GcAZ0BnIGbAZuBmoGbAZwBm4GaAZqBmYGaAZsBmoGZAZmBmIGZAZoBmYGYAZiBl4GYAZkBmIGXAZeBloGXAZgBl4GWAZaBlYGWAZcBloGVAZWBlIGVAZYBlYGUAZSBk4GUAZUBlIGLQA1ADEARQA9ADkARQBBAD0AKQA1AC0AHQAlACEAHQApACUAFwA5ADUAFwBJAEUAFwA1ACkAFwBFADkAFwApAB0AVQBNAEkAVQBRAE0AVQBJABcAFgBVABcATwZVABYAVwZTBk8GWwZXBk8GXwZbBk8GZwZjBl8GawZnBl8GbwZrBl8GcwZvBl8GdwZzBl8GgwZ/BnsGjQZfBk8GjQZ3Bl8GjQaDBnsGjQZ7BncGjQaHBoMGjAZPBhYAjAaNBk8GJAAcACAAKAAcACQALAAcACgALAAUABwA1AQWAJUEWgSVBBYAWgQWABEAWgQRAA0ATQUWANQEFQRaBA0AFQQNAAkAFQQJAAMAvwUWAE0F8QMDAAEA8QMBAAAA8QMVBAMA1gUWAL8F3gMAAAIA3gPxAwAA2gWMBhYA2gUWANYF2gPeAwIA2gMCAAgA2gMIAAwA3gWMBtoFNAAsADAATAMMABAATAMQABUATAPaAwwA4gWMBt4FSANMAxUAOAAUACwAOAAsADQA5gWMBuIFSwNIAxUA6gWMBuYF2QNLAxUA7gWMBuoFQAAUADgAQAA4ADwA3QPZAxUA8gWTBowG8gWMBu4F8APdAxUA9gWTBvIFSABAAEQAFATwAxUAWQQUBBUAUABAAEgAUABIAEwAUAAUAEAAVAAUAFAAVAAVABQAlARZBBUA0wSUBBUA0wQVAFQATAXTBFQAvgVMBVQA1QW+BVQA2QXVBVQAmQaTBvYFmQb2BfoFnQb6Bf4FnQaZBvoFogb+BQIGogadBv4FpAYCBgYGpAaiBgIGowYKBg4GowYGBgoGowakBgYGoQYOBhMGoQajBg4GnAYYBhoGnAYTBhgGnAahBhMGmAYaBh4GmAacBhoGkgaYBh4GkgYZBhcGkgYeBhkGiwaSBhcGiwbxBe0Fiwb1BfEFiwb5BfUFiwb9BfkFiwYBBv0FiwYFBgEGiwYJBgUGiwYNBgkGiwYSBg0GiwYXBhIGTgbZBVQATgbdBdkFTgbhBd0FTgblBeEFTgbpBeUFTgbtBekFTgaKBosGTgaLBu0FVgZOBlIGggaGBooGWgZOBlYGWgaKBk4GegaCBooGegZ+BoIGZgZeBmIGZgZaBl4GbgZ6BooGbgaKBloGbgZaBmYGbgZ2BnoGbgZyBnYGbgZmBmoGkgaLBo8GlAaSBo8GmAaSBpQGlgaYBpQGnAaYBpYGmgacBpYGoQacBpoGngahBpoGowahBp4GoAajBp4GpAajBqAGnwakBqAGogakBp8GmwaiBp8GnQaiBpsGlwadBpsGmQadBpcGlQaZBpcGkwaZBpUGkAaTBpUGjAaTBpAGYAZoBmQGYAZsBmgGYAZwBmwGgAZ8BngGhAZ4BnQGhAaABngGWAZgBlwGWAZwBmAGiAZ0BnAGiAaEBnQGjgaIBnAGUAZYBlQGUAZwBlgGUAaOBnAGTAagBp4GTAaeBpoGTAaaBpYGTAaWBpQGTAaUBo8GTQOOBlAGwgWPBo4GwgWOBk0DnATCBU0DnATVBMIFCwXCBdUEaAScBE0DRAXCBQsFSQRoBE0DfwXCBUQFFgRJBE0D4gMWBE0DTgPiA00DwwWPBsIFdwXDBYoFPwXDBXcFDAXDBT8F3QTDBQwFBAaPBsMFAAYEBsMFBwaPBgQG/AUABsMFCwaPBgcGCwZMBo8G+AX8BcMFDwZMBgsG9AX4BcMFFAZMBg8G8AX0BcMFFQZMBhQG7AXDBd0E7AXwBcMF7AXdBJ0EGwZMBhUG5wXsBZ0E5wWdBHAEHQZMBhsG4wXnBXAE4wVwBFsEHAZMBh0G3wVbBBcE3wXjBVsEFgZMBhwG2wXfBRcE2wUXBOMDEQZMBhYG1wXjA08D1wXbBeMDEAZMBhEGwQXXBU8DDAZMBhAGiQXBBU8DCAZMBgwGtAJNA1AGCgWJBU8DAwZMBggGmwQKBU8DVgC0AlAG/wVMBgMGZwSbBE8DKQRnBE8DTQaXBpsGTQabBp8GTQafBqAGTQagBkwGhQK1ArQCEgQpBE8DlQaXBk0GUwKFArQCRgBSAE4ARgBOAEoAPAJTArQCBwI8ArQCrAEHArQCPgBGAEIAOgBGAD4ANgBGADoAfwCaAawBfwA+AZoBfwAIAT4BfwDJAAgBfwCsAbQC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2QPcA1AD2QNQA0sD3QPgA9wD3QPcA9kD8AMSBOAD8APgA90DFAQpBBIEFAQSBPADWQRnBCkEWQQpBBQElASbBGcElARnBFkE0wQKBZsE0wSbBJQETAWJBQoFTAUKBdMEvgXBBYkFvgWJBUwF1QXXBcEF1QXBBb4F2QXbBdcF2QXXBdUF3QXfBdsF3QXbBdkF4QXjBd8F4QXfBd0F5QXjBeEF5QXnBeMF6QXnBeUF6QXsBecF7QXwBewF7QXsBekF8QX0BfAF8QXwBe0F9QX4BfQF9QX0BfEF+QX8BfgF+QX4BfUF/QX8BfkF/QUABvwFAQYABv0FAQYEBgAGBQYEBgEGBQYHBgQGCQYHBgUGCQYLBgcGDQYLBgkGDQYPBgsGEgYPBg0GEgYUBg8GFwYUBhIGFwYVBhQGGQYVBhcGGQYbBhUGHgYbBhkGHgYdBhsGigCBAIIAigCCAJAAjACJAIoAjACKAJAAjwCMAJAAqACkAIEAigCSAKgAogCSAIoAigCoAIEAjALlArwCjAK8AoMCWgKDAk0CWgKMAoMCGQJNAhQCGQJaAk0C5AEUAuAB5AHgAdoB5AEZAhQCswHaAagBswHkAdoBdwGoAXABdwGzAagBRQFwATgBRQF3AXABEwE4AQUBEwFFATgB2AAFAdQA2AATAQUBqADUAKQAqADYANQApwGDArwCpwFNAoMCpwEUAk0CpwHgARQCpwHaAeABpwGoAdoBpwG8ArsCpwFbAFkAuwJbAKcBWwBaAFgAWwBYAFkAWgC6AqYBWgCmAVgAuQKmAboCswKmAbkCgQKmAbMCFQKmAYEC3QGmARUCpQGmAd0BpQCjANMA1QDTAAQB1QClANMAEAEEATcBEAHVAAQBQQE3AW8BQQEQATcBdAFvAaUBdAFBAW8BrwGlAd0BrwF0AaUB4QHdARUC4QGvAd0BFgIVAoECFgLhARUCVgIWAoECiAKBArMCiAJWAoECwQKzArkCwQKIArMChACAAKMAhACjAKUAgwB/AIAAgwCAAIQAgwDJAH8AywDJAIMACAHLAAoBCAHJAMsAPgEKAUABPgEIAQoBmgFAAZwBmgE+AUABrAGcAa4BrAGaAZwBBwKuAQkCBwKsAa4BPAIJAj4CPAIHAgkCUwI+AlUCUwI8Aj4ChQJVAocChQJTAlUCtQKHAr8CtQKFAocCuAK0ArUCvwK4ArUCvgK4Ar8CuAJVA00DuAJNA7QCVQNOA00DWQNaA1UDWgNOA1UDgQV/BUQFRgVEBQsFRgWBBUQFDgULBdUEDgVGBQsF1wTVBJwE1wQOBdUEnwScBGgEnwTXBJwEagRoBEkEagSfBGgESwRJBBYESwRqBEkEGQQWBOIDGQRLBBYE5QPiA04D5QMZBOIDWgPlA04DxgXCBX8FxgV/BYEFwgXGBccFwgXHBcMFjAWKBcMFjAXDBccFigWMBXkFdwV5BUAFdwWKBXkFPwVABQ8FPwV3BUAFDAUPBd4EDAU/BQ8F3QTeBKAE3QQMBd4EnQSgBHEEnQTdBKAEcARxBFwEcASdBHEEWwRcBBoEWwRwBFwEFwQaBOYDFwRbBBoE4wPmA1wD4wMXBOYDTwPjA1wDXANSA1EDXANRA1ADXANQA08DYwNkA1wDYgNjA1wDZQNcA2QDZgNcA2UDYQNiA1wDZwNcA2YDYANhA1wDaANcA2cDXwNgA1wDaQNcA2gDXgNfA1wDagNcA2kDXQNeA1wDawNcA2oDkgNSA1wDkgNcA2sDbAOSA2sDfgNxA3IDfgNwA3EDfgNvA3ADfgNuA28DfgNtA24DfgNsA20DfgOSA2wDcwN+A3IDdAN+A3MDdQN+A3QDdgN+A3UDdwN+A3YDkQOSA34DkQN+A38DjwORA38DggOPA38DgwOPA4IDjQOPA4MDhQONA4MDiwONA4UDhwOLA4UDiQOLA4cDXANbA10DfQN+A3oDegN+A3kDeQN+A3gDeAN+A3cDywWjBOAEywXgBBIFywUSBUIFywVCBXsFywV7BakFPAbLBc4FSgY8Bj4GSgY+BkAGSgZABkIGIQbpAx0EIQYdBF4EIQZeBHMEIQZzBKMEIQajBMsFIQbLBTwGIQY8BkoGSAYhBkoGHwaSA+kDHwbpAyEGUgOSAx8G3AVSAx8G6wXcBR8GRAYfBkYGRAbrBR8GTAbrBUQGTAZFBk0GRAZFBkwGRQZWA8oERQbKBE0GygSWBMsEygRgBJYEygQTBGAEygThAxMEygRXA+EDVgNXA8oE4QOAA/MD4QNXA4ADEwTzAywEEwThA/MDYAQsBHYEYAQTBCwElgR2BKoElgRgBHYEywSqBOUEywSWBKoEBQXlBB4FBQXLBOUEHAUFBR4FTgUeBVYFTgUcBR4FeAVWBY8FeAVOBVYFiwV4BY8FjwXEBYsFzQWPBa0FzQWtBb0FxAWPBc0FzwXSBdMFzwXTBc0FzAXPBc0FxQXNBdMFxAXNBcUFhAWABcUF0wVzBYQF0wVTBXMF0wU8BVMFFgU8BdMFAwUWBdMFzQQDBdMFmgTNBNMF0wWEBcUF7AOXA1MD7ANTA+QDIATkAxgEIATsA+QDTgQYBEoETgQgBBgEbQRKBGkEbQROBEoEpgRpBJ4EpgRtBGkE2gSeBNYE2gSmBJ4EFQXWBA0FFQXaBNYESQUNBUUFSQUVBQ0FhAVFBYAFhAVJBUUFWANUA1MDlwOcA5gDlwOYA1gDmgOgA5wDmgOcA5cDngOkA6ADngOgA5oDogOkA54DqAOkA6IDpgOoA6IDrgOoA6YDqgOuA6YDsgOuA6oDrAOyA6oDtgOyA6wDsAO2A6wDvAOwA7QDvAO2A7ADwgO0A7gDwgO8A7QDzAO4A7oDzAPCA7gDzgO6A74DzgPMA7oD0AO+A8AD0APOA74D0gPAA8QD0gPQA8AD1APSA8QD1APEA8YD2APUA8YD2APGA8oDyQPYA8oD1wPYA8kDUwOXA1gDWAO9ArcCWAO3AlQDvQK2ArcCBgO9AgcDBgMHAwsDCQMLAw8DCQMGAwsDDQMPAxMDDQMJAw8DEQMNAxMDFwMRAxMDFQMRAxcDHQMVAxcDGQMVAx0DIQMZAx0DGwMZAyEDJQMbAyEDHwMbAyUDKwMjAx8DKwMfAyUDMQMnAyMDMQMjAysDOwMpAycDOwMnAzEDPQMtAykDPQMpAzsDPwMvAy0DPwMtAz0DQQMzAy8DQQMvAz8DQwM1AzMDQwMzA0EDRwM5AzUDRwM1A0MDOAM5A0cDRgM4A0cDBgO2Ar0CtgIGA7AChgKwAn4ChgK2ArACVAJ+AkECVAKGAn4CPQJBAgwCPQJUAkECCAIMAtcBCAI9AgwCrQHXAZ8BrQEIAtcBmwGfAWkBmwGtAZ8BPwFpAQ0BPwGbAWkBCQENAc4ACQE/AQ0BygAJAc4AzgCCAMoAkADOAP0AkAD9AAEBkAABATkBkAA5AXIBkAByAdwBggDOAJAAUQNKA1ADSgNJA1ADUgPABVIFUgNSBegEUgPoBJgEUgOYBGEEUgNhBCMEUgMjBPcDUgP3A98DUgPfA9sDUQNSA9sDUgPcBdgFUgPYBdQFUgPUBcAF3AXrBegF3AXoBeQF3AXkBeAFkADcAaQBkACkAW0BkABtAT0BBwGQAD0BAAGQAAcB/ACQAAAB0gCQAPwAjwDSANEAkADSAI8AfgB7AHkAfgB5AHcAfgB3AHQAfgB0AHIAfgByAHAAfgBwAG4AfgBuAGwAfgBsAGoAfgBqAGgAfgBoAGYAfgBmAGUAjwBGA34A3gFGA48AEwJGA94BogHeAY8AUgJGAxMCbgGiAY8AhAJGA1ICOwFuAY8AAwE7AY8AOANGA4QCjAB+AGUAjACPAH4A0QADAY8AYQBfAF0AZQBjAGEAZQBhAF0AiQBlAF0A1AGJAF0AmAGJANQBBQLUAV0AZgGJAJgBOgJdAFsAOgIFAl0ANAGJAGYBegJbALsCegI6AlsA+QCJADQBrQJ6ArsCxwCJAPkAAgOtArsCjABlAIkAoQCiAIoAyAChAIoAxwDIAIkAiQDIAIoAogChAJ4AogCeAJwAogCcAJoAmACiAJoAlgCiAJgAlACiAJYAkgCiAJQAqgKuAgMDqgIDA/8CfAJ7Aq4CfAKuAqoCqAL/Av0CqAKqAv8CNwI7AnsCNwJ7AnwCdgKqAqgCdgJ8AqoCpgL9AvsCpgKoAv0CAgIGAjsCAgI7AjcCNQI3AnwCNQJ8AnYCdAJ2AqgCdAKoAqYCpAL7AvkCpAKmAvsC0QHVAQYC0QEGAgICAAI3AjUCAAICAjcCMwI1AnYCMwJ2AnQCcgJ0AqYCcgKmAqQCogL5AvcCogKkAvkClQGZAdUBlQHVAdEBzwHRAQICzwECAgAC/gE1AjMC/gEAAjUCMQIzAnQCMQJ0AnICcAKkAqICcAJyAqQCoAL3AvUCoAKiAvcCYwFnAZkBYwGZAZUBkwGVAdEBkwHRAc8BzQEAAv4BzQHPAQAC/AEzAjEC/AH+ATMCLwJyAnACLwIxAnICbgKiAqACbgJwAqICngL1AvMCngKgAvUCMQE1AWcBMQFnAWMBYQFjAZUBYQGVAZMBnAKeAvMCkQHPAc0BkQGTAc8BywHNAf4BywH+AfwB+gExAi8C+gH8ATECLQIvAnACLQJwAm4CbAJuAqACbAKgAp4CmgLzAvECmgKcAvMC9gDIAPoA9gD6ADUB9gA1ATEBLwFjAWEBLwExAWMBagKeApwCagJsAp4CXwFhAZMBXwGTAZEBmAKaAvECjwGRAc0BjwHNAcsByQH8AfoByQHLAfwB+AEvAi0C+AH6AS8CKwItAm4CKwJuAmwCaAJqApwCaAKcApoC9AD2ADEB9AAxAS8BKQIrAmwCKQJsAmoCLQEvAWEBLQFhAV8BZgKaApgCZgJoApoCXQFfAZEBXQGRAY8BjQGPAcsBjQHLAckBlgKYAvEClgLxAu8CxwH6AfgBxwHJAfoB9gEtAisC9gH4AS0CJwJqAmgCJwIpAmoCwwD2APQAwwChAMgAwwDIAPYA9AErAikC9AH2ASsC8gD0AC8B8gAvAS0BJQJoAmYCJQInAmgCKwFfAV0BKwEtAV8BWwFdAY8BWwGPAY0BZAKYApYCZAJmApgCiwGNAckBiwHJAccBxQH4AfYBxQHHAfgB8gEpAicC8gH0ASkClAKWAu8ClALvAu0CwwH2AfQBwwHFAfYBwQChAMMAwQD0APIAwQDDAPQA8AEnAiUC8AHyAScC8ADyAC0B8AAtASsBKQErAV0BKQFdAVsBIwIlAmYCIwJmAmQCWQGNAYsBWQFbAY0BiQGLAccBiQHHAcUBwQHDAfQBwQH0AfIBYgKWApQCYgJkApYCkgKUAu0CkgLtAusChwGJAcUBhwHFAcMBvwHBAfIBvwHyAfABvwDyAPAAvwChAMEAvwDBAPIA7gArASkB7gDwACsB7gElAiMC7gHwASUCJwFbAVkBJwEpAVsBVwFZAYsBVwGLAYkBhQGHAcMBhQHDAcEBIQJkAmICIQIjAmQCYAKUApICYAJiApQCVQGJAYcBVQFXAYkBkALrAukCkAKSAusCgwGFAcEBgwHBAb8BvQC/APAAvQCeAKEAvQDwAO4AvQChAL8AvQG/AfABvQHwAe4B7ADuACkB7AApAScBJQEnAVkBJQFZAVcBUwGHAYUBUwFVAYcB7AEjAiEC7AHuASMCHwJiAmACHwIhAmICIwElAVcBIwFXAVUBXgJgApICXgKSApACUQGFAYMBUQFTAYUBjgLnAuUCjgLpAucCjgLlAowCjgKQAukCgQG/Ab0BgQGDAb8BuwC9AO4AuwCcAJ4AuwCeAL0AuwDuAOwA6gAnASUB6gDsACcBIQFVAVMBIQEjAVUBuwG9Ae4BuwHuAewB6gHsASEC6gEhAh8C6AAlASMB6ADqACUBHQJgAl4CHQIfAmACHwEhAVMBHwFTAVEBXAKMAloCXAJeApACXAKQAo4CXAKOAowCTwFRAYMBTwGDAYEBuQCaAJwAuQCcALsAuQDsAOoAuQC7AOwA5gDoACMB5gAjASEBfwGBAb0BfwG9AbsBuQG7AewBuQHsAeoBtwC5AOoAtwCYAJoAtwDqAOgAtwCaALkA6AHqAR8C6AEfAh0C5ADmACEB5AAhAR8BGwJeAlwCGwIdAl4CGwJaAhkCGwJcAloCHQEfAVEBHQFRAU8BtQCYALcAtQC3AOgAtQDoAOYATQFPAYEBTQGBAX8BfQF/AbsBfQG7AbkBtwG5AeoBtwHqAegBswCYALUAswCWAJgAswC1AOYAswDmAOQA5gEZAuQB5gHoAR0C5gEbAhkC5gEdAhsC4gAfAR0B4gDkAB8BGwEdAU8BGwFPAU0BSwF/AX0BSwFNAX8BewF9AbkBewG5AbcBtQHkAbMBtQHmAeQBtQHoAeYBtQG3AegBsQCWALMAsQCUAJYAsQCzAOQAsQDkAOIA4ADiAB0B4AAdARsBGQEbAU0BGQFNAUsBSQFLAX0BSQF9AXsBeQF7AbcBeQGzAXcBeQG1AbMBeQG3AbUBrwCSAJQArwCUALEArwCxAOIArwDiAOAA3gDgABsB3gAbARkBFwFLAUkBFwEZAUsBRwF3AUUBRwF5AXcBRwF7AXkBRwFJAXsBrQCSAK8ArQCvAOAArQDgAN4A3ADeABkB3AAZARcBFQFJAUcBFQEXAUkBFQFFARMBFQFHAUUBqwCtAN4AqwDeANwAqwCSAK0A2gDcABcB2gAVARMB2gATAdgA2gAXARUBqQCSAKsAqQDaANgAqQDYAKgAqQCoAJIAqQCrANwAqQDcANoA/QL/AgMD+wL9AgMD+QL7AgMD9wL5AgMD8wL1AvcC8wL3AgMD8QLzAgMD7wLxAgMD6wLtAu8C5wLpAusC5wLvAgMD5wLrAu8C5QIDAwID5QLnAgMDuwLlAgIDvALlArsCXQBcAFoAXQBaAFsArAIBA7oCeQK6AloAeQKsAroCOQJ5AloAiADGAPgAiAD4ADMBiAAzAWUBiABlAZcBiACXAdMBXADTAQQCXAAEAjkCXAA5AloAXACIANMBYgBcAF4AYgBeAGAAZACLAIgAZACIAFwAZABcAGIA5AIAA/4C5AL+AvwC5AL8AvoC5AL6AvgC5AL4AvYC5AL2AvQC5AL0AvIC5ALyAvAC5ALwAu4C5ALuAuwC5ALsAuoC5ALqAugC5ALoAuYC4wLZAtgC4wLaAtkC4wLbAtoC4wLcAtsC4wIAA+QC1wLjAtgC1gLjAtcC1QLjAtYC1ALjAtUC0wLjAtQC0gLjAtMC0QLjAtICAQMAA+MCAQPjAtEC0AIBA9ECwQLEAsMCwQLFAsQCwQLGAsUCwQLHAsYCwQLIAscCwQLJAsgCwQLKAskCwQLLAsoCwQLMAssCwQLNAswCwQLOAs0CwQLPAs4CwQLQAs8CwQIBA9ACugIBA8ECugLBArkC4wLiAt8C4wLfAt4C4wLeAt0C4wLdAtwCwALBAsICwgLBAsMCwAK/AocCwAKHAlUCwAJVAj4CwAI+AgkCwAIJAq4BwAKuAZwBwAKcAUABwAJAAQoBwAIKAcsApQCDAIQApQDLAIMApQDAAssA1QDAAqUAEAHAAtUAQQHAAhABdAHAAkEBrwHAAnQB4QHAAq8BFgLAAuEBVgLAAhYCiALAAlYCwQLAAogCWQO+Ar8CWgNZA78CWwNaA78CWwOfBGoEWwNqBEsEWwNLBBkEWwMZBOUDWwPlA1oDWwO/AsAC1wSfBFsDDgXXBFsDRgUOBVsDgQVGBVsDjAWBBVsDjAXGBYEF5gNbA1wDeQWMBVsDGgRbA+YDQAV5BVsDXARbAxoEDwVABVsDcQRbA1wE3gQPBVsDoARbA3EEoATeBFsDxwXGBYwFWQO4Ar4CWQNVA7gCegWOBVUFegWNBY4FQQVVBR0FQQV6BVUFEQUdBeQEEQVBBR0F3wTkBKkE3wQRBeQEogSpBHUEogTfBKkEcgR1BCsEcgSiBHUEXQRyBCsEHAQrBPIDHARdBCsE6APyA38D6AMcBPIDfgPoA38D8gOCA38DEAT0A5EDEASRA48DRQRHBPQDRQT0AxAEDgSPA40DDgQQBI8DjwSRBEcEjwRHBEUEDQSNA4sDDQQOBI0DQwRFBBAEQwQQBA4ECwQNBIsDwwTFBJEEwwSRBI8ECQQLBIsDQgRDBA4EQgQOBA0EjQSPBEUEjQRFBEMEAgXmBMUEAgXFBMMEQARCBA0EQAQNBAsEBwSLA4kDBwQJBIsDwQTDBI8EwQSPBI0EPgQLBAkEPgRABAsEjARDBEIEjASNBEMEOwUfBeYEOwXmBAIFBQQHBIkDigSMBEIEigRCBEAE/wTDBMEE/wQCBcMEwATBBI0EwASNBIwEPAQJBAcEPAQ+BAkEiASKBEAEiARABD4EbwWoBXEFbwVxBR8FbwUfBTsFvgTABIwEvgSMBIoEOAU7BQIFOAUCBf8E/gT/BMEE/gTBBMAEOwQHBAUEOwQ8BAcEAgSJA4cDAgQFBIkDvAS+BIoEvASKBIgEhgSIBD4EhgQ+BDwE/ATABL4E/AT+BMAEAASHA4UDAAQCBIcD+gS+BLwE+gT8BL4ENwX/BP4ENwU4Bf8EbQU7BTgFbQVvBTsFugSIBIYEugS8BIgEhQQ8BDsEhQSGBDwENwQFBAIENwQ7BAUENQU3Bf4ENQX+BPwE/wMABIUDuQS6BIYEuQSGBIUE+AT6BLwE+AS8BLoEMwX8BPoEMwU1BfwE/AOFA4MD/AP/A4UDbAU4BTcFbAVtBTgFpQW0BagFpQVvBW0FpQWoBW8FNQQCBAAENQQ3BAIEgQSFBDsEgQQ7BDcEagVsBTcFagU3BTUFNAQ1BAAENAQABP8D9wS6BLkE9wT4BLoEMQX6BPgEMQUzBfoEaAVqBTUFaAU1BTMFtQSFBIEEtQS5BIUEpAWlBW0FpAW0BaUFpAVtBWwFMQT/A/wDMQQ0BP8DfwQ3BDUEfwSBBDcE+gP8A4MDogW7BbQFogW0BaQFogWkBWwFogVsBWoFMAX4BPcEMAUxBfgEfgQ1BDQEfgR/BDUE8wS5BLUE8wT3BLkEswS1BIEEswSBBH8EZgVoBTMFZgUzBTEFoAW6BbsFoAW7BaIFoAVqBWgFoAWiBWoFewR+BDQEewQ0BDEE+QP6A4MD+QODA4ID+QPyAysE+QOCA/IDsgR/BH4EsgSzBH8ELwT8A/oDLwQxBPwDZQUxBTAFZQVmBTEF8QTzBLUE8QS1BLMELAUwBfcELAX3BPMEngVoBWYFngWgBWgFngW6BaAFrwSyBH4ErwR+BHsE8ASzBLIE8ATxBLMELQQrBHUELQT6A/kDLQQvBPoDLQT5AysEeQR7BDEEeQQxBC8EKgXzBPEEKgUsBfMEnQW5BboFnQVmBWUFnQWeBWYFnQW6BZ4F7QTwBLIE7QSyBK8EYQVlBTAFYQUwBSwFKQUqBfEEKQXxBPAErQR7BHkErQSvBHsEeAR1BKkEeAQtBHUEeAQvBC0EeAR5BC8EXwVhBSwFXwUsBSoFJgUpBfAEJgXwBO0EmQW4BbkFmQWdBWUFmQW3BbgFmQVlBWEFmQW5BZ0F6wSvBK0E6wTtBK8EXgVfBSoFXgUqBSkFrAStBHkErASpBOQErAR5BHgErAR4BKkElwW2BbcFlwW3BZkFlwVhBV8FlwWZBWEFWwVeBSkFWwUpBSYFJAUmBe0EJAXtBOsE6gStBKwE6gSsBOQE6gTkBB0F6gTrBK0ElgWsBbYFlgW2BZcFlgWXBV8FlgVfBV4FkwWsBZYFkwVeBVsFkwWWBV4FIwUdBVUFIwUkBesEIwXqBB0FIwXrBOoEWQUmBSQFWQVbBSYFWAUkBSMFWAUjBVUFWAVZBSQFkQWsBZMFkQWTBVsFkQVbBVkFkAVVBY4FkAWOBawFkAVYBVUFkAWsBZEFkAVZBVgFkAWRBVkF6QOSA5ED6QORA/QDHQT0A0cEHQTpA/QDXgQdBEcEcwRHBJEEcwReBEcEowSRBMUEowRzBJEE4ATFBOYE4ASjBMUEEgXmBB8FEgXgBOYEQgUfBXEFQgUSBR8FewVxBagFewVCBXEFqQV7BagFwAJdA1sDwgJeA10DwgJdA8ACwwJfA14DwwJeA8ICxAJgA18DxAJfA8MCxQJhA2ADxQJgA8QCxgJiA2EDxgJhA8UCxwJiA8YCyAJkA2MDyAJjA2IDyAJiA8cCyQJlA2QDyQJkA8gCygJlA8kCywJmA2UDywJlA8oCzAJnA2YDzAJmA8sCzQJoA2cDzQJnA8wCzgJpA2gDzgJoA80CzwJqA2kDzwJpA84C0AJrA2oD0AJqA88C0ALRAmwD0AJsA2sDfQPfAuICegPeAt8CegPfAn0DeQPdAt4CeQPeAnoDeAPcAt0CeAPdAnkDdwPbAtwCdwPcAngDdgPaAtsCdgPbAncDdQPaAnYDdAPYAtkCdAPZAtoCdAPaAnUDcwPXAtgCcwPYAnQDcgPXAnMDcQPWAtcCcQPXAnIDcAPVAtYCcAPWAnEDbwPUAtUCbwPVAnADbgPTAtQCbgPUAm8DbQPSAtMCbQPTAm4DbAPRAtICbAPSAm0DfQN8A+cDfQPnAxsEfQMbBEwEfQNMBGsEfQNrBKEEfQOhBNgEfQPYBBAFfQMQBUcFfQNHBYIFjQXIBckFjQWCBcgFjQV9A4IFegV9A40FQQV9A3oFEQV9A0EF3wR9AxEFogR9A98EcgR9A6IEXQR9A3IEHAR9A10E6AN9AxwEfgN9A+gD4QJ7A3wD4QLgAnsD4gKwAQoC4gIKAj8C4gI/AlcC4gJXAokC4gKJAuEC4gLhAnwD4gJ8A30DnQGwAeICQgGdAeICCwFCAeICzAALAeICpgCFAMwApgDMAOICigLiAuMC1gCmAOICWALiAooCEQHWAOICFwLiAlgCQwERAeIC4gHiAhcCdQFDAeICsQHiAuIBsQF1AeIChgCFAKYAqAXLBakFygWoBbQFygW0BbwFywWoBcoF0AXRBc4FygXOBcsFygXQBc4FyAXKBckFyAXQBcoFIwYmBigGIwYoBioGIwYqBi0GIwYtBi8GIwYvBjEGIwYxBjMGIwYzBjUGIwY1BjcGIwY3BjkGIwY5BjsGIwY7BjwG0QXWAyMGlwTWA9EFYgTWA5cE0gSXBNEFKATWA2IECQXSBNEF7wPWAygEIQUJBdEFUQUhBdEFyAPWA+8DzgUjBjwGzgXRBSMGhgVRBdEFIwYkBiUGJgYlBicGJgYjBiUGKAYnBikGKAYmBicGKgYrBiwGKgYpBisGKgYoBikGLQYsBi4GLQYqBiwGLwYuBjAGLwYtBi4GMQYwBjIGMQYvBjAGMwYyBjQGMwYxBjIGNQY0BjYGNQYzBjQGNwY2BjgGNwY1BjYGOQY4BjoGOQY3BjgGOwY6Bj0GOwY5BjoGPAY9Bj8GPAY7Bj0GPgY/BkEGPgY8Bj8GQAZBBkMGQAY+BkEGQgZABkMGQgZDBksGSgZCBksGSQZIBkoGSQZKBksGSQYhBkgGSQYiBiEGIgYgBh8GIgYfBiEGRgYgBkcGRgYfBiAGRQZEBkYGRQZGBkcGSwZDBkEGSwZBBj8GSwY/Bj0GIgZJBksGIgZLBj0GzAU9Bs8FzAUiBj0GfAXMBaoFQwXMBXwFEwXMBUMF4QTMBRMFpAQiBswFpATMBeEEdAQiBqQEXwQiBnQEHgQiBl8E6gMiBh4EIAbqA5MDIAYiBuoDRQZHBiAGVgMgBpMDVgNFBiAGgANXA1YDigOIA4YDjAOGA4QDjAOKA4YDjgOEA4EDjgOMA4QDkAOOA4EDlAOBA4ADlAOQA4EDkwOAA1YDkwOUA4AD+APzA4AD+AOAA4EDLgQsBPMDLgTzA/gD+wOBA4QD+wP4A4EDdwR2BCwEdwQsBC4E/QOEA4YD/QP7A4QDMAT4A/sDMAQuBPgD/gP9A4YDqwSqBHYEqwR2BHcEMgQwBPsDMgT7A/0DAQSGA4gDAQT+A4YDegQuBDAEegR3BC4E6QTlBKoE6QSqBKsEMwQyBP0DMwT9A/4DrgSrBHcErgR3BHoEAwQBBIgDfAR6BDAEfAQwBDIEIgUeBeUEIgXlBOkENgQzBP4DNgT+AwEEBAQDBIgDfQR8BDIEfQQyBDME7ATpBKsE7ASrBK4EsASuBHoEsAR6BHwEBgSIA4oDBgQEBIgDOAQ2BAEEOAQBBAMEVwWPBVYFVwVWBR4FVwUeBSIFsQSwBHwEsQR8BH0EgAR9BDMEgAQzBDYEJQUiBekEJQXpBOwE7gTsBK4E7gSuBLAEOQQDBAQEOQQ4BAMECAQGBIoDtAR9BIAEtASxBH0EOgQEBAYEOgQ5BAQE7wSwBLEE7wTuBLAEggQ2BDgEggSABDYEJwXsBO4EJwUlBewEWgUiBSUFWgVXBSIFCgSKA4wDCgQIBIoDgwSCBDgEgwQ4BDkE8gTvBLEE8gSxBLQEPQQ6BAYEPQQGBAgEtgS0BIAEtgSABIIEKAUnBe4EKAXuBO8EhASDBDkEhAQ5BDoEDAQKBIwDtwSCBIMEtwS2BIIEXAUlBScFXAVaBSUFkgWtBY8FkgWPBVcFkgVXBVoF9ATyBLQE9AS0BLYEKwXvBPIEKwUoBe8EPwQIBAoEPwQ9BAgEuASDBIQEuAS3BIMEhwSEBDoEhwQ6BD0EXQVcBScFXQUnBSgF9QS2BLcE9QT0BLYEQQQ/BAoEQQQKBAwElAVaBVwFlAWtBZIFlAWSBVoF9gS3BLgE9gT1BLcEuwSEBIcEuwS4BIQELQUrBfIELQXyBPQEYAUoBSsFYAVdBSgFiQQ9BD8EiQSHBD0EDwSMA44DDwQMBIwDlQVcBV0FlQWuBa0FlQWUBVwFlQWtBZQFLgUtBfQELgX0BPUE+QT2BLgE+QS4BLsEiwQ/BEEEiwSJBD8EvQSHBIkEvQS7BIcELwX1BPYELwUuBfUEYgUrBS0FYgVgBSsFmAWwBa8FmAWvBa4FmAWuBZUFmAVdBWAFmAWVBV0FEQT1A0gEEQSUA/UDEQSQA5QDEQSOA5ADEQQPBI4DRARBBAwERAQMBA8EYwUtBS4FYwViBS0FvwSJBIsEvwS9BIkE+wT5BLsE+wS7BL0EMgX2BPkEMgUvBfYEZAVjBS4FZAUuBS8FmgWwBZgFmgVgBWIFmgWYBWAF/QS9BL8E/QT7BL0ERgRIBJIERgQPBBEERgREBA8ERgQRBEgEjgSLBEEEjgRBBEQEmwWxBbAFmwWwBZoFmwViBWMFmwWaBWIFNAX5BPsENAUyBfkEZwUvBTIFZwVkBS8FnAWbBWMFnAWyBbEFnAVjBWQFnAWxBZsFwgSLBI4EwgS/BIsENgX7BP0ENgU0BfsEkASSBMYEkAREBEYEkASOBEQEkARGBJIEaQUyBTQFaQVnBTIFnwWzBbIFnwWcBWQFnwVkBWcFnwWyBZwFAAW/BMIEAAX9BL8ExATGBOcExATCBI4ExASOBJAExASQBMYEawU0BTYFawVpBTQFoQWzBZ8FoQVnBWkFoQWfBWcFOQU2Bf0EOQX9BAAFAQXnBCAFAQUABcIEAQXEBOcEAQXCBMQEowVpBWsFowW1BbMFowWhBWkFowWzBaEFOgUgBXIFOgUBBSAFOgU5BQAFOgUABQEFbgVrBTYFbgU2BTkFcAVyBasFcAU5BToFcAVuBTkFcAU6BXIFpgW1BaMFpgWjBWsFpgVrBW4FpwWrBbUFpwW1BaYFpwVuBXAFpwWmBW4FpwVwBasFvQWzBbUFvQWyBbMFvQWxBbIFvQWwBbEFvQWvBbAFvQWtBa4FvQWuBa8FtQXNBb0FqwXNBbUFzAWrBaoFzQWrBcwF9gPXA8kDKgTXA/YDkwTXAyoEyQTXA5ME0gU+BYcF0gUGBT4F0gXJBAYF0gXXA8kEJAbSBc8FJAbXA9IFJwYlBiQGKQYnBiQGKwYpBiQGLAYrBiQGLgYsBiQGMAYuBiQGMgYwBiQGNAYyBiQGNgY0BiQGOAY2BiQGOgY4BiQGPQYkBs8FPQY6BiQG0QSaBNMFCAXRBNMFGwUIBdMFUAUbBdMFdgVQBdMFfgV2BdMFiAV+BdMFhwWIBdIF0gWIBdMFmgOXA+wDIASaA+wDngOaAyAEcwUVBUkFcwVJBYQF7gPKA8YDIgTuA8YDIgTGA8QDdgXcBFAFGQXcBHYFSwV2BX4FSwUZBXYFiAVLBX4FUgQDBc0EUgSqA6YDUgSsA6oD4gQ8BRYF4gQWBQMF4gQDBVIEVATRBAgFVAS6A7gDVAS+A7oDUAQgBE4EUASiA54DUASmA6IDUASeAyAEUARSBKYDZAROBG0EZARtBKYEZATiBFIEZARQBE4EZARSBFAEJQSsA1IEJQTNBJoEJQSwA6wDJQRSBM0EJwSaBNEEJwRUBLgDJwTRBFQEJwS0A7ADJwS4A7QDJwQlBJoEJwSwAyUEVgQiBMQDVgRYBCIEVgTAA74DVgTEA8ADVgS+A1QEyAQIBRsFyAQbBVAFyARUBAgFZgTIBFAFZgRYBFYEZgRQBdwEZgRvBFgEZgSoBG8EZgTcBKgEZgRUBMgEZgRWBFQEzASmBNoEzATaBBUFzARzBVMFzARTBTwFzATiBGQEzARkBKYEzAQVBXMFzAQ8BeIE2ANHA0MD1ANDA0ED1APYA0MD0gNBAz8D0gPUA0ED0AM/Az0D0APSAz8DzgM9AzsDzgPQAz0DzAM7AzEDzAPOAzsDwgMxAysDwgPMAzEDvAMrAyUDvAPCAysDtgMlAyEDtgO8AyUDsgMhAx0DsgO2AyEDrgMdAxcDrgOyAx0DqAMXAxMDqAOuAxcDpAMTAw8DpAOoAxMDoAMPAwsDoAOkAw8DnAMLAwcDnAOgAwsDmAOcAwcDvQJYA5gDvQKYAwcDyQPKA+4D9gPuAyIE9gPJA+4DKgQiBFgEKgRYBG8EKgT2AyIEkwRvBKgEkwQqBG8EyQSoBNwEyQSTBKgEBgXcBBkFBgXJBNwEPgUZBUsFPgUGBRkFhwVLBYgFhwU+BUsFRQN9AH4ARQN+AEYD1wNGA0cD1wNHA9gD1gNFA0YD1gNGA9cDIwbXAyQGIwbWA9cD1QNEA0UD1QNFA9YDAwHRANIAAwHSAA8BOwEPAWsBOwEDAQ8BbgFrAaEBbgE7AWsBogGhAdkBogFuAaEB3gHZAQ4C3gGiAdkBEwIOAksCEwLeAQ4CUgJLAoACUgITAksChAKAArIChAJSAoACOAOyAjkDOAOEArICNQM5A7ICgAI1A7ICMwM1A4AC/AAPAdIAAAGhAWsBAAFrAQ8BAAEPAfwABwGhAQABsAIGAwkDfgKwAgkDfgIJAw0D/QCfAQEBaQGfAf0ADQFpAf0AzgANAf0ARwIpAy0DRwInAykDRwJtAaQBRQIZAxsDRQIVAxkDRQJyATkBRQLcAXIBSQIvAzMDSQItAy8DSQKAAksCSQIzA4ACSQJHAi0DEgJLAg4CEgIOAtkBEgLZAaEBEgJJAksCEgKhAQcBEgJHAkkCqgESAgcBqgE9AW0BqgEHAT0BqgFtAUcCqgFHAhICUQIjAycDUQIfAyMDUQInA0cCUQKkAdwBUQJHAqQBTwLcAUUCTwIbAx8DTwJRAtwBTwIfA1ECTwJFAhsDQwJBAn4CQwJ+Ag0DQwIRAxUDQwINAxEDQwIVA0UCEAJDAkUCEAIMAkECEALXAQwCEAKfAdcBEAJFAjkBEAIBAZ8BEAI5AQEBEAJBAkMCfgB9AHwAewB8AHoAewB+AHwAeQB6AHgAeQB7AHoAdwB2AHUAdwB4AHYAdwB5AHgAdAB1AHMAdAB3AHUAcgBzAHEAcgB0AHMAcABxAG8AcAByAHEAbgBvAG0AbgBwAG8AbABtAGsAbABuAG0AagBrAGkAagBsAGsAaABpAGcAaABqAGkAZgBnAGQAZgBoAGcAZQBkAGIAZQBmAGQAYwBiAGAAYwBlAGIAYQBgAF4AYQBjAGAAXwBhAF4AXwBeAFwAXQBfAFwA+gDHAPkA+gDIAMcANQH5ADQBNQH6APkAZwE0AWYBZwE1ATQBmQFmAZgBmQFnAWYB1QGYAdQB1QGZAZgBBgLUAQUCBgLVAdQBOwIFAjoCOwIGAgUCewJ6Aq0CewI6AnoCewI7AjoCrgKtAgIDrgJ7Aq0CAwOuAgIDggJFAzcDTAJFA4IC3wFFA0wCqwFFA98BjgA2AdAAjgBxATYBjgCrAXEBjgBFA6sBfQCOAIsAfQBFA44AegB8AH0AeAB6AH0AdgB4AH0AdQB2AH0AcwB1AH0AcQBzAH0AbwBxAH0AbQBvAH0AawBtAH0AaQBrAH0AZwBpAH0AZAB9AIsAZABnAH0AhwCIAIsAhwCFAIYAjQCFAIcAjQCHAIsAjQCLAI4AxQDGAIgAhwCgAMUAnwCgAIcAhwDFAIgA+ADGAMUA+ADFAPcAMwH3ADIBMwH4APcAZQEyAWQBZQEzATIBlwFkAZYBlwFlAWQB0wGWAdIB0wGXAZYBBALSAQMCBAIDAjgCBALTAdIBOQIEAjgCeQI4AngCeQJ4AqsCeQI5AjgCrAJ5AqsCAQOrAgADAQOsAqsCjQKLAuQCjQLkAuYCWwJZAosCWwKLAo0CjwLmAugCjwKNAuYCGgIYAlkCGgJZAlsCXQKNAo8CXQJbAo0CkQLoAuoCkQKPAugC5QHjARgC5QEYAhoCHAJbAl0CHAIaAlsCXwKPApECXwJdAo8CkwKRAuoCkwLqAuwCtAGyAeMBtAHjAeUB5wEaAhwC5wHlARoCHgIcAl0CHgJdAl8CYQKRApMCYQJfApEClQLsAu4ClQKTAuwCeAGyAbQBeAF2AbIBtgHlAecBtgG0AeUB6QHnARwC6QEcAh4CIAIeAl8CIAJfAmECYwKTApUCYwJhApMClwLuAvAClwKVAu4CRgFEAXYBRgF2AXgBegF4AbQBegG0AbYBuAG2AecBuAHnAekB6wHpAR4C6wEeAiACIgIgAmECIgJhAmMCZQJjApUCZQKVApcCmQLwAvICmQKXAvACFAESAUQBFAFEAUYBSAFGAXgBSAF4AXoBmwKZAvICfAG2AbgBfAF6AbYBugHpAesBugG4AekB7QEgAiIC7QHrASACJAIiAmMCJAJjAmUCZwJlApcCZwKXApkCnQLyAvQCnQKbAvIC2QCnANcA2QDXABIB2QASARQBFgFGAUgBFgEUAUYBaQKZApsCaQJnApkCSgFIAXoBSgF6AXwBnwKdAvQCfgF8AbgBfgG4AboBvAHrAe0BvAG6AesB7wEiAiQC7wHtASICJgIkAmUCJgJlAmcCawJpApsCawKbAp0C2wDZABQB2wAUARYBKAImAmcCKAJnAmkCGAFIAUoBGAEWAUgBbQJrAp0CbQKdAp8CTAFKAXwBTAF8AX4BgAF+AboBgAG6AbwBoQKfAvQCoQL0AvYCvgG8Ae0BvgHtAe8B8QHvASQC8QEkAiYCKgJpAmsCKgIoAmkCqgCRAKcAqgCnANkAqgDZANsA8wEmAigC8wHxASYC3QAWARgB3QDbABYBLAJrAm0CLAIqAmsCGgEYAUoBGgFKAUwBTgF+AYABTgFMAX4BbwJtAp8CbwKfAqECggG8Ab4BggGAAbwBwAHvAfEBwAG+Ae8B9QHzASgC9QEoAioCowL2AvgCowKhAvYCwgHAAfEBwgHxAfMBrACRAKoArACqANsArADbAN0A9wEqAiwC9wH1ASoC3wDdABgB3wAYARoBHAEaAUwBHAFMAU4BLgJtAm8CLgIsAm0CUAFOAYABUAGAAYIBhAGCAb4BhAG+AcABxAHzAfUBxAHCAfMBcQJvAqECcQKhAqMCpQL4AvoCpQKjAvgChgHAAcIBhgGEAcABxgHEAfUBxgH1AfcBrgDdAN8ArgCRAKwArgCsAN0A4QAaARwB4QDfABoB+QH3ASwC+QEsAi4CHgFOAVABHgEcAU4BUgGCAYQBUgFQAYIBiAGGAcIBiAHCAcQBMAJvAnECMAIuAm8CcwKjAqUCcwJxAqMCVAFSAYQBVAGEAYYBpwKlAvoCpwL6AvwCigGIAcQBigHEAcYBsACTAJEAsACuAN8AsADfAOEAsACRAK4AyAH3AfkByAHGAfcB4wAcAR4B4wDhABwBIAEeAVABIAFQAVIBVgGGAYgBVgFUAYYB+wH5AS4C+wEuAjACMgJxAnMCMgIwAnECIgFSAVQBIgEgAVIBdQKlAqcCdQJzAqUCWAFWAYgBWAGIAYoBqQKnAvwCqQL+AgADqQL8Av4CqQIAA6sCjAHGAcgBjAGKAcYBsgCVAJMAsgCTALAAsgCwAOEAsgDhAOMA5QDjAB4B5QAeASABJAFUAVYBJAEiAVQBygH5AfsBygHIAfkB/QH7ATAC/QEwAjIC5wAgASIB5wDlACABNAIyAnMCNAJzAnUCJgFWAVgBJgEkAVYBdwKrAngCdwKnAqkCdwJ1AqcCdwKpAqsCWgFYAYoBWgGKAYwBtACXAJUAtACVALIAtADjAOUAtACyAOMA6QDnACIB6QAiASQBjgHIAcoBjgGMAcgBzAH7Af0BzAHKAfsBtgCZAJcAtgDlAOcAtgC0AOUAtgCXALQA/wH9ATIC/wEyAjQC6wAkASYB6wDpACQBNgI0AnUCNgJ4AjgCNgJ1AncCNgJ3AngCKAEmAVgBKAFYAVoBuACZALYAuAC2AOcAuADnAOkAXAFaAYwBXAGMAY4BkAGOAcoBkAHKAcwBzgH9Af8BzgHMAf0BugCbAJkAugCZALgAugDpAOsAugC4AOkAAQI0AjYCAQI4AgMCAQL/ATQCAQI2AjgC7QDrACYB7QAmASgBKgFaAVwBKgEoAVoBXgGOAZABXgFcAY4BkgGQAcwBkgHMAc4B0AEBAgMC0AEDAtIB0AHOAf8B0AH/AQECvACdAJsAvACbALoAvAC6AOsAvADrAO0A7wDtACgB7wAoASoBLAEqAVwBLAFcAV4BYAFeAZABYAGQAZIBlAHSAZYBlAGSAc4BlAHQAdIBlAHOAdABvgCgAJ0AvgCdALwAvgC8AO0AvgDtAO8A8QDvACoB8QAqASwBLgEsAV4BLgFeAWABYgGWAWQBYgGUAZYBYgFgAZIBYgGSAZQBwACgAL4AwADvAPEAwAC+AO8A8wDxACwB8wAsAS4BMAEuAWABMAFkATIBMAFiAWQBMAFgAWIBwgDxAPMAwgCgAMAAwgDAAPEA9QAuATAB9QDzAC4B9QAwATIB9QAyAfcAxADCAPMAxADzAPUAxACgAMIAxAD1APcAxAD3AMUAxADFAKAApwCmANYA1wDWABEB1wCnANYAEgERAUMBEgHXABEBRAFDAXUBRAESAUMBdgF1AbEBdgFEAXUBsgGxAeIBsgF2AbEB4wHiARcC4wGyAeIBGAIXAlgCGALjARcCWQJYAooCWQIYAlgCiwKKAuMCiwJZAooC5AKLAuMCjgWNBckFvAWsBcoFygWsBckFrAWOBckFvAW4BbcFvAW3BbYFvAW2BawFuQW4BbwFugW5BbwFuwW6BbwFtAW7BbwFpwCGAKYAhwCRAJ8AhgCRAIcAhgCnAJEAzQDMAIUAjQAGAf4AjQD+APsAjQD7AM0APAEGAY0AbAE8AY0AowFsAY0A2wGjAY0AjQDNAIUACwHMAM0ACwHNAAwBQgEMAWgBQgELAQwBnQFoAZ4BnQFCAWgBsAGeAdYBsAGdAZ4BCgLWAQsCCgKwAdYBPwILAkACPwIKAgsCVwJAAn0CVwI/AkACiQKvAgUDiQJ9Aq8CiQJXAn0C4QKJAgUDRAM0AzYDRAM2AzcDRAM3A0UDBAPgAuECBAPhAgUDQgMyAzQDQgM0A0QDCgMFAwgDCgMEAwUDQAMuAzIDQAMyA0IDDgMIAwwDDgMKAwgDPgMsAy4DPgMuA0ADEgMMAxADEgMOAwwDPAMoAywDPAMsAz4DFgMQAxQDFgMSAxADOgMmAygDOgMoAzwDHAMUAxgDHAMWAxQDMAMiAyYDMAMmAzoDIAMYAxoDIAMcAxgDJAMgAxoDJAMaAx4DKgMiAzADKgMkAx4DKgMeAyIDlQN7A+AClQPgAgQDlQN8A3sDlQOWA3wD1QPWA8gD1QPIA8cD1QPHA8UDmwOZA5YDmwOWA5UD0wPFA8MD0wPVA8UDnwOdA5kDnwOZA5sD0QPDA78D0QPTA8MDowOhA50DowOdA58DzwO/A70DzwPRA78DpwOlA6EDpwOhA6MDzQO9A7kDzQPPA70DrQOpA6UDrQOlA6cDywO5A7cDywPNA7kDsQOrA6kDsQOpA60DwQO3A7MDwQPLA7cDuwPBA7MDuwOzA68DtQO7A68DtQOvA6sDtQOrA7EDSAWCBUcFSAWDBYIFFAVHBRAFFAVIBUcF2QQQBdgE2QQUBRAFpQTYBKEEpQTZBNgEbAShBGsEbASlBKEETQRrBEwETQRsBGsEHwRMBBsEHwRNBEwE6wMbBOcD6wMfBBsElgPnA3wDlgPrA+cDgwXIBYIF0AXQBJkE0AUHBdAE0AUaBQcF0AVPBRoF0AV0BU8F0AV9BXQF0AWDBX0FyAWDBdAFhQWGBdEF0AV1BYUF0AVUBXUF0AU9BVQFFwU9BdAFBAUXBdAFzgQEBdAFmQTOBNAF0AWFBdEF7QPHA8gD7QPIA+8DIQTvAygEIQTtA+8DVwQoBGIEVwQhBCgEbgRiBJcEbgRXBGIEpwSXBNIEpwRuBJcE2wTSBAkF2wSnBNIEGAUJBSEFGAXbBAkFSgUhBVEFSgUYBSEFhQVRBYYFhQVKBVEFlAOTA+oD9QPqAx4E9QOUA+oDSARfBHQESAQeBF8ESAT1Ax4EkgR0BKQEkgRIBHQExgSkBOEExgSSBKQE5wThBBMF5wTGBOEEIAUTBUMFIAXnBBMFcgVDBXwFcgUgBUMFqwV8BaoFqwVyBXwFRAPVA9MDQgPTA9EDQgNEA9MDQAPRA88DQANCA9EDPgPPA80DPgNAA88DPAPNA8sDPAM+A80DOgPLA8EDOgM8A8sDMAPBA7sDMAM6A8EDKgO7A7UDKgMwA7sDJAO1A7EDJAMqA7UDIAOxA60DIAMkA7EDHAOtA6cDHAMgA60DFgOnA6MDFgMcA6cDEgMWA6MDDgOjA58DDgMSA6MDCgOfA5sDCgMOA58DBAObA5UDBAMKA5sDDgHPANAADgHQADYBagE2AXEBagEOATYBoAFxAasBoAFqAXEB2AGrAd8B2AGgAasBDQLfAUwCDQLYAd8BSgINAkwCfwJMAoICfwJKAkwCsQKCAjcDsQJ/AoICNgOxAjcDzwCOANAAjQDPAP8AjQD/AAIBjQACAToBjQA6AXMBjQBzAdsBjgDPAI0AlwCZAJ8AmwCfAJkAlQCXAJ8AnQCfAJsAkwCVAJ8AoACfAJ0AkQCTAJ8ACAMFA68CfQIIA68CDAMIA30C+wAMAc0A/gCeAWgB/gBoAQwB/gAMAfsABgGeAf4AsQI2AzQDfwKxAjQDfwI0AzID/wCgAQIBagGgAf8ADgFqAf8AzwAOAf8ARAIYAxQDRAIaAxgDRAJsAaMBRgIoAyYDRgIsAygDRgJzAToBRgLbAXMBQgIQAwwDQgIUAxADQgJ9AkACQgIMA30CQgJEAhQDDwJAAgsCDwILAtYBDwLWAZ4BDwJCAkACDwKeAQYBDwJEAkICqQEPAgYBqQE8AWwBqQEGATwBqQFsAUQCqQFEAg8CTgIeAxoDTgIaA0QCTgKjAdsBTgJEAqMBUALbAUYCUAIiAx4DUAImAyIDUAJOAtsBUAIeA04CUAJGAiYDSAJKAn8CSAJ/AjIDSAIuAywDSAIyAy4DSAIsA0YCEQINAkoCEQLYAQ0CEQKgAdgBEQJGAjoBEQICAaABEQI6AQIBEQJIAkYCEQJKAkgCxQPHA+0DIQTFA+0DwwPFAyEEdQUYBUoFdQVKBYUF6wOWA5kDHwTrA5kDHwSZA50DdAXZBE8FFAXZBHQFSAV0BX0FSAUUBXQFgwVIBX0FUwQEBc4EUwS5A70DUwS3A7kD4wQ9BRcF4wQXBQQF4wQEBVMEUQTQBAcFUQSpA6sDUQSlA6kDVQRTBL0DVQQhBFcEVQS/A8MDVQS9A78DVQTDAyEEZQRXBG4EZQRuBKcEZQTjBFMEZQRTBFUEZQRVBFcEJgS3A1MEJgTOBJkEJgSzA7cDJgSvA7MDJgRTBM4EJASZBNAEJATQBFEEJARRBKsDJASrA68DJASvAyYEJAQmBJkETwQfBJ0DTwRNBB8ETwShA6UDTwSdA6EDTwSlA1EExwQHBRoFxwRRBAcFxwQaBU8FYwRPBdkEYwRsBE0EYwSlBGwEYwTZBKUEYwRRBMcEYwTHBE8FYwRPBFEEYwRNBE8EzwSnBNsEzwTbBBgFzwR1BVQFzwRUBT0FzwQ9BeMEzwTjBGUEzwRlBKcEzwQYBXUF"}};
const jadeGeo={};
function decodeJade(id){if(jadeGeo[id])return jadeGeo[id];const d=jadeData[id];const bytes=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));const v=new Int16Array(bytes(d.v).buffer),idx=new Uint16Array(bytes(d.i).buffer);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(Array.from(v,x=>x/1000),3));g.setIndex(new THREE.BufferAttribute(idx,1));g.computeVertexNormals();g.computeBoundingSphere();return jadeGeo[id]=g;}
const jadePieces=[['bottomHousing',5.3,0xbfac95],['topHousing',11.5,0xd9c6b0],['stem',12.8,0x8c7764]];
// All keys share the original KICK75 exterior; project keys have a concealed hollow underside.
function makeUniformKeycap(k,hollow=false){
          const capH = 7.4;
          let capGeo = createRoundedBoxGeo(k.widthMm, k.depthMm, capH, 2.6, 0.55);

          // Apply gentle top-surface cylindrical scoop & ergonomic row tilt to top vertices
          const posAttr = capGeo.attributes.position;
          const halfW = k.widthMm * 0.5;
          const halfD = k.depthMm * 0.5;
          for (let i = 0; i < posAttr.count; i++) {
            const vx = posAttr.getX(i);
            const vy = posAttr.getY(i);
            const vz = posAttr.getZ(i);
            if (vy > 1.2) {
              // Taper top slightly inward
              const nx = vx / halfW;
              const nz = vz / halfD;
              const taper = 0.87;
              const dish = -0.55 * Math.max(0, 1 - nx * nx * 0.85) * Math.max(0, 1 - nz * nz * 0.85);
              const rowTilt = (k.row - 2.5) * -0.04 * vz;
              posAttr.setXYZ(i, vx * taper, vy + dish + rowTilt, vz * taper);
            }
          }
          capGeo.computeVertexNormals();

          // Planar top-down UV projection so legend sits crisply centered on key top
          const uvAttr = capGeo.attributes.uv;
          for (let i = 0; i < posAttr.count; i++) {
            const vx = posAttr.getX(i);
            const vz = posAttr.getZ(i);
            const u = THREE.MathUtils.clamp(vx / (k.widthMm * 0.86) + 0.5, 0.02, 0.98);
            const v = THREE.MathUtils.clamp(1 - (vz / (k.depthMm * 0.86) + 0.5), 0.02, 0.98);
            uvAttr.setXY(i, u, v);
          }

          if(hollow){
            const minY=-capH/2-.55;
            const outer=capGeo.attributes.position;
            const vertices=[];
            // Retain every exterior triangle except the underside face.
            for(let i=0;i<outer.count;i+=3){
              if([i,i+1,i+2].every(j=>Math.abs(outer.getY(j)-minY)<.001))continue;
              for(let j=i;j<i+3;j++)vertices.push(outer.getX(j),outer.getY(j),outer.getZ(j));
            }
            const rimShape=createRoundedRectShape(k.widthMm,k.depthMm,2.6);
            const innerShape=createRoundedRectShape(k.widthMm-3,k.depthMm-3,1.5);
            rimShape.holes.push(innerShape);
            const rim=new THREE.ShapeGeometry(rimShape,10);rim.rotateX(Math.PI/2);rim.translate(0,minY,0);
            const cavity=new THREE.ExtrudeGeometry(innerShape,{depth:6.4,bevelEnabled:false,curveSegments:10});cavity.rotateX(-Math.PI/2);cavity.translate(0,minY,0);
            const append=(g,reverse,skipBottom)=>{const a=g.attributes.position;const index=g.index;const count=index?index.count:a.count;for(let i=0;i<count;i+=3){let ids=[0,1,2].map(j=>index?index.getX(i+j):i+j);if(skipBottom&&ids.every(j=>Math.abs(a.getY(j)-minY)<.001))continue;if(reverse)ids=[ids[0],ids[2],ids[1]];for(const j of ids)vertices.push(a.getX(j),a.getY(j),a.getZ(j));}};
            append(rim,false,false);append(cavity,true,true);rim.dispose();cavity.dispose();capGeo.dispose();
            capGeo=new THREE.BufferGeometry();capGeo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
            const uvs=[];for(let i=0;i<vertices.length;i+=3){uvs.push(THREE.MathUtils.clamp(vertices[i]/(k.widthMm*.86)+.5,.02,.98),THREE.MathUtils.clamp(.5-vertices[i+2]/(k.depthMm*.86),.02,.98));}capGeo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));capGeo.computeVertexNormals();
          }
          return capGeo;
}
      // --- 7.5 MECHANICAL SWITCH MATRIX (81 Switches + EC11 Rotary Encoder) ---
      const switches = createPartController('switches', 15.8, 26.0, 0.96);
      const switchStemMeshes = new Map();
      {
        // Instanced Switch Housings (81 switches in 1 ultra-fast draw call + clean edge lines)
        const housingGeo = createRoundedBoxGeo(13.8, 13.8, 5.4, 0.8);
        const housingMat = new THREE.MeshStandardMaterial({
          color: 0xd9c6b0,
          roughness: 0.86,
          metalness: 0.04,
          transparent: true,
          opacity: 1,
          polygonOffset: true,
          polygonOffsetFactor: 1,
          polygonOffsetUnits: 1
        });
        const housingInst = new THREE.InstancedMesh(housingGeo, housingMat, KEY_LAYOUT.length);
        housingInst.userData.partId = 'switches';
        const dummy = new THREE.Object3D();
        KEY_LAYOUT.forEach((k, idx) => {
          dummy.position.set(k.x, 0, k.z);
          dummy.scale.setScalar(PROJECTS[k.code]?0:1);
          dummy.updateMatrix();
          housingInst.setMatrixAt(idx, dummy.matrix);
        });
        housingInst.instanceMatrix.needsUpdate = true;
        switches.group.add(housingInst);
        hitMeshes.push(housingInst);
        switches.meshes.push({
          mesh: housingInst,
          mat: housingMat,
          baseColor: new THREE.Color(0xd9c6b0),
          hoverColor: new THREE.Color(0xb6a28d),
          baseOpacity: 1
        });

        // Individual Movable Cruciform Stems (animate down when keys are pressed!)
        const stemGeo = new THREE.BoxGeometry(4.2, 3.6, 4.2);
        KEY_LAYOUT.forEach((k) => {
          if(PROJECTS[k.code]){for(const [id,y,color] of jadePieces){const m=switches.addCadMesh(decodeJade(id),{position:[k.x,5.2+y-switches.assembledY,k.z],color,hoverColor:color,edgeThreshold:42,raycast:false});m.material.side=THREE.DoubleSide;}return;}
          const stemMesh = switches.addCadMesh(stemGeo, {
            position: [k.x, 4.2, k.z],
            color: 0x715f50,
            hoverColor: 0x443a31,
            lineColor: 0x342e28,
            raycast: false
          });
          switchStemMeshes.set(k.code, stemMesh);
        });

        // Top-Right EC11 Rotary Encoder Base & Knurled D-Shaft
        const encBaseGeo = new THREE.BoxGeometry(12.4, 6.2, 12.4);
        switches.addCadMesh(encBaseGeo, {
          position: [knobPosition.x, 0.4, knobPosition.z],
          color: 0xbdaa93,
          hoverColor: 0xaf9a86
        });
        const encShaftGeo = new THREE.CylinderGeometry(3.0, 3.0, 7.5, 18);
        switches.addCadMesh(encShaftGeo, {
          position: [knobPosition.x, 6.5, knobPosition.z],
          color: 0x5e4e41,
          hoverColor: 0x363029
        });
      }
      parts.switches = switches;
      assemblyRoot.add(switches.group);

      // --- 7.6 TRANSLUCENT POLYCARBONATE TOP FRAME (With 8-BIT ODYSSEY Badge & Status Matrix) ---
      const topCase = createPartController('topCase', 16.5, 52.0, 0.96);
      {
        const frameOuter = createRoundedRectShape(OUTER_W, OUTER_D, CORNER_R);
        // Inner opening clearing the 16u × 6-row key cluster
        const innerHole = createRoundedRectShape(16 * PITCH + 2.4, 6 * PITCH + 2.4, 4.5);
        frameOuter.holes.push(innerHole);

        const frameGeo = new THREE.ExtrudeGeometry(frameOuter, {
          depth: 10.5,
          bevelEnabled: true,
          bevelThickness: 1.1,
          bevelSize: 1.1,
          bevelSegments: 2,
          curveSegments: 14
        });
        frameGeo.rotateX(-Math.PI / 2);
        frameGeo.translate(0, -5.25, 0);

        // Translucent frosted polycarbonate CAD look (see-through to internal plate/switches!)
        topCase.addCadMesh(frameGeo, {
          color: 0xd9cec5,
          hoverColor: 0xbfac95,
          lineColor: 0x524438,
          opacity: 0.56,
          lineOpacity: 0.92,
          edgeThreshold: 22
        });

        // Front-Left Recessed Nameplate ("8-BIT ODYSSEY", image_f98ab5.png)
        const badgeCanvas = document.createElement('canvas');
        badgeCanvas.width = 512;
        badgeCanvas.height = 96;
        const bCtx = badgeCanvas.getContext('2d');
        bCtx.fillStyle = '#bba791';
        bCtx.fillRect(0, 0, 512, 96);
        bCtx.fillStyle = '#3e362e';
        bCtx.font = '600 32px "IBM Plex Mono", sans-serif';
        bCtx.textAlign = 'center';
        bCtx.textBaseline = 'middle';
        bCtx.fillText('8-BIT ODYSSEY', 256, 48);
        const badgeTex = new THREE.CanvasTexture(badgeCanvas);
        badgeTex.encoding = THREE.sRGBEncoding;

        const nameplateGeo = new THREE.BoxGeometry(52.0, 5.2, 1.4);
        topCase.badgeMesh=topCase.addCadMesh(nameplateGeo, {
          position: [-106.0, -3.2, OUTER_D / 2 + 0.5],
          color: 0xffffff,
          hoverColor: 0xc2af98,
          map: badgeTex
        });

        // Right-Side Dot-Matrix Pixel Status Display (next to ArrowUp, image_f98ab5.png)
        const statusPos = { x: (15.5 - 8.0) * PITCH, z: (4 - 2.5) * PITCH };
        const statusBezelGeo = createRoundedBoxGeo(17.5, 17.5, 4.2, 2.0);
        topCase.addCadMesh(statusBezelGeo, {
          position: [statusPos.x, 1.6, statusPos.z],
          color: 0xcfbca5,
          hoverColor: 0xb4a08b
        });

        // 5×4 Monochrome Pixel LED Dots inside Status Window
        const dotGeo = new THREE.BoxGeometry(1.4, 0.5, 1.4);
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 5; c++) {
            const lit = (r + c) % 2 === 0 || (r === 1 && c === 2);
            topCase.addCadMesh(dotGeo, {
              position: [
                statusPos.x + (c - 2) * 2.5,
                3.85,
                statusPos.z + (r - 1.5) * 2.6
              ],
              color: lit ? 0x3e362e : 0xae9985,
              edges: false,
              raycast: false
            });
          }
        }
      }
      parts.topCase = topCase;
      assemblyRoot.add(topCase.group);

      // --- 7.7 SCULPTED KEYCAPS (81 KEYS) & FLUTED ROTARY KNOB ---
      const keycaps = createPartController('keycaps', 23.0, 78.0, 0.96);
      const keycapMeshMap = new Map();
      let rotaryKnobGroup = null;
      {
        // Build sculpted rounded-dish keycap mesh for each of the 81 keys
        KEY_LAYOUT.forEach((k) => {
          const capGeo = makeUniformKeycap(k,Boolean(PROJECTS[k.code]));
          const tex = getKeycapTexture(k);
          const capMesh = keycaps.addCadMesh(capGeo, {
            position: [k.x, 0, k.z],
            color: 0xffffff,
            hoverColor: 0xbfac95,
            map: tex,
            edgeThreshold: 32,
            keyData: k
          });
          if(PROJECTS[k.code])capMesh.material.side=THREE.DoubleSide;
          keycapMeshMap.set(k.code, capMesh);
        });

        // Fluted Cross-Slotted Rotary Knob (Top-Right Corner, image_f98ab5.png)
        rotaryKnobGroup = new THREE.Group();
        rotaryKnobGroup.position.set(knobPosition.x, 2.2, knobPosition.z);
        keycaps.group.add(rotaryKnobGroup);

        // Main cylindrical knob body
        const knobBodyGeo = new THREE.CylinderGeometry(11.4, 11.8, 10.2, 32);
        keycaps.addCadMesh(knobBodyGeo, {
          parent: rotaryKnobGroup,
          color: 0x8c7764,
          hoverColor: 0x39312a,
          lineColor: 0x2b2723,
          edgeThreshold: 26
        });

        // 12 vertical fluted grip ribs around knob perimeter
        const fluteGeo = new THREE.BoxGeometry(1.6, 9.8, 2.2);
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2;
          keycaps.addCadMesh(fluteGeo, {
            parent: rotaryKnobGroup,
            position: [Math.cos(ang) * 11.2, 0, Math.sin(ang) * 11.2],
            rotation: [0, -ang, 0],
            color: 0x675648,
            hoverColor: 0x41372f,
            lineColor: 0x2b2723,
            raycast: false
          });
        }

        // Raised D-Pad / Cross Emblem on top of Rotary Knob (matching image_f98ab5.png)
        const crossH = new THREE.BoxGeometry(13.5, 1.1, 3.6);
        const crossV = new THREE.BoxGeometry(3.6, 1.1, 13.5);
        keycaps.addCadMesh(crossH, {
          parent: rotaryKnobGroup,
          position: [0, 5.4, 0],
          color: 0xbeab94,
          hoverColor: 0xae9985,
          raycast: false
        });
        keycaps.addCadMesh(crossV, {
          parent: rotaryKnobGroup,
          position: [0, 5.4, 0],
          color: 0xbeab94,
          hoverColor: 0xae9985,
          raycast: false
        });
      }
      parts.keycaps = keycaps;
      assemblyRoot.add(keycaps.group);

      // ------------------------------------------------------------------------
const boardRoot=assemblyRoot;for(const part of Object.values(parts)){part.group.position.y=part.assembledY;}
const normalTint=new THREE.Color(0xffffff),hoverTint=new THREE.Color(0xe0d0bf);
// Pair cap edges with their moving cap for typing animation.
for(const k of KEY_LAYOUT){const line=keycaps.lines.find(l=>Math.abs(l.lineSeg.position.x-k.x)<.01&&Math.abs(l.lineSeg.position.z-k.z)<.01);if(line)line.lineSeg.userData.keyCode=k.code;}
audio.enabled=soundEnabled;
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();canvas.remove();engine=null;fallback();});
function createSwitch(){
      const hitMeshes = []; // Invisible & visible raycast targets mapped to partId

      function createPartController(id, assembledY, explodedY, detailScale) {
        const group = new THREE.Group();
        group.userData.partId = id;
        return {
          id,
          group,
          assembledY,
          explodedY,
          detailScale,
          currentY: assembledY,
          opacity: 1,
          targetOpacity: 1,
          hovered: false,
          meshes: [],
          lines: [],
          addCadMesh(geometry, opts = {}) {
            const baseHex = opts.color !== undefined ? opts.color : 0xf0e2d3;
            const hoverHex = opts.hoverColor !== undefined ? opts.hoverColor : 0xd9cbbc;
            const lineHex = opts.lineColor !== undefined ? opts.lineColor : 0x786452;
            const threshold = opts.edgeThreshold !== undefined ? opts.edgeThreshold : 24;
            const baseOpacity = opts.opacity !== undefined ? opts.opacity : 1;

            const mat = new THREE.MeshStandardMaterial({
              color: baseHex,
              side: THREE.DoubleSide,
               roughness: opts.roughness !== undefined ? opts.roughness : 0.88,
              metalness: opts.metalness !== undefined ? opts.metalness : 0.04,
              map: opts.map || null,
              transparent: true,
              opacity: baseOpacity,
              polygonOffset: true,
              polygonOffsetFactor: 1,
              polygonOffsetUnits: 1
            });

            const mesh = new THREE.Mesh(geometry, mat);
            if (opts.position) mesh.position.set(...opts.position);
            if (opts.rotation) mesh.rotation.set(...opts.rotation);
            mesh.userData.partId = id;
            group.add(mesh);

            if (opts.raycast !== false) {
              hitMeshes.push(mesh);
            }

            this.meshes.push({
              mesh,
              mat,
              baseColor: new THREE.Color(baseHex),
              hoverColor: new THREE.Color(hoverHex),
              baseOpacity
            });

            if (opts.edges !== false) {
              const edgesGeo = new THREE.EdgesGeometry(geometry, threshold);
              const lineMat = new THREE.LineBasicMaterial({
                color: lineHex,
                transparent: true,
                opacity: baseOpacity
              });
              const lineSeg = new THREE.LineSegments(edgesGeo, lineMat);
              if (opts.position) lineSeg.position.set(...opts.position);
              if (opts.rotation) lineSeg.rotation.set(...opts.rotation);
              group.add(lineSeg);
              this.lines.push({ lineSeg, lineMat, baseOpacity });
            }

            return mesh;
          },
          addHitProxy(geometry, position = [0, 0, 0]) {
            const proxyMat = new THREE.MeshBasicMaterial({
              transparent: true,
              opacity: 0,
              depthWrite: false
            });
            const proxy = new THREE.Mesh(geometry, proxyMat);
            proxy.position.set(...position);
            proxy.userData.partId = id;
            group.add(proxy);
            hitMeshes.push(proxy);
          },
          updateVisuals() {
            const vis = this.opacity > 0.015;
            this.group.visible = vis;
            if (!vis) return;
            for (let i = 0; i < this.meshes.length; i++) {
              const item = this.meshes[i];
              item.mat.opacity = this.opacity * item.baseOpacity;
              item.mat.color.lerp(this.hovered ? item.hoverColor : item.baseColor, 0.22);
            }
            for (let i = 0; i < this.lines.length; i++) {
              const item = this.lines[i];
              item.lineMat.opacity = this.opacity * item.baseOpacity;
            }
          }
        };
      }

      // Helper: Rounded Rectangle 2D Shape
      function createRoundedRectShape(w, h, r) {
        const shape = new THREE.Shape();
        const x = -w / 2;
        const y = -h / 2;
        shape.moveTo(x + r, y);
        shape.lineTo(x + w - r, y);
        shape.quadraticCurveTo(x + w, y, x + w, y + r);
        shape.lineTo(x + w, y + h - r);
        shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        shape.lineTo(x + r, y + h);
        shape.quadraticCurveTo(x, y + h, x, y + h - r);
        shape.lineTo(x, y + r);
        shape.quadraticCurveTo(x, y, x + r, y);
        return shape;
      }

      // Helper: Extruded Rounded Box centered on Y
      function createRoundedBoxGeo(w, d, height, radius, bevel = 0) {
        const shape = createRoundedRectShape(w, d, radius);
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth: height,
          bevelEnabled: bevel > 0,
          bevelThickness: bevel,
          bevelSize: bevel,
          bevelSegments: 2,
          curveSegments: 10
        });
        geo.rotateX(-Math.PI / 2);
        geo.translate(0, -height / 2, 0);
        return geo;
      }

let legendTexture;let legendCanvas;
function paintLegend(p){if(!legendCanvas)return;const ctx=legendCanvas.getContext('2d');ctx.fillStyle=chromaMode?'#F2F3F0':'#786452';ctx.fillRect(0,0,512,512);ctx.fillStyle=chromaMode?'#2456AD':'#fff9f0';ctx.font='600 150px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.key,256,190);ctx.font='600 39px monospace';ctx.fillText(p.name.toUpperCase(),256,345);if(legendTexture)legendTexture.needsUpdate=true;}
function createKeycapLegendTexture(){legendCanvas=document.createElement('canvas');legendCanvas.width=legendCanvas.height=512;paintLegend(PROJECTS.KeyL);const tex=new THREE.CanvasTexture(legendCanvas);tex.encoding=THREE.sRGBEncoding;return tex;}
const parts={};const assemblyRoot=new THREE.Group();scene.add(assemblyRoot);
// STEP exterior surfaces are real geometry. The concealed slider, coil and magnet are reconstructed, not manufacturer CAD.
const add=(id,ay,ey)=>{const p=createPartController(id,ay,ey,1);parts[id]=p;assemblyRoot.add(p.group);return p;};
const base=add('bottomHousing',5.3,-29),top=add('topHousing',11.5,27),stem=add('stem',12.8,13),spring=add('spring',8.1,-1),magnet=add('contactLeaves',5.6,-15),cap=add('keycap',17.8,43);
for(const [id,y,color] of jadePieces){parts[id].addCadMesh(decodeJade(id),{color,hoverColor:color,edgeThreshold:42});}
// Guided magnetic slider and central magnet carrier, with no electrical contact leaves.
stem.addCadMesh(createRoundedBoxGeo(6.1,6.1,3.8,.65,.15),{position:[0,-1.55,0],color:0x8c7764});
for(const x of [-3.55,3.55])stem.addCadMesh(createRoundedBoxGeo(1.1,2.6,4.2,.25,.1),{position:[x,-1.7,0],color:0x8c7764});
stem.addCadMesh(new THREE.CylinderGeometry(1.75,1.75,3.2,24),{position:[0,-4.3,0],color:0x8c7764});
const coilPts=[];for(let i=0;i<=192;i++){const t=i/192,a=t*Math.PI*2*10;coilPts.push(new THREE.Vector3(Math.cos(a)*2.15,(t-.5)*7.4,Math.sin(a)*2.15));}spring.addCadMesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts),160,.19,8,false),{color:0xc8b7a4,metalness:.38,roughness:.4,edgeThreshold:50});spring.addHitProxy(new THREE.CylinderGeometry(2.8,2.8,8,12));
magnet.addCadMesh(new THREE.CylinderGeometry(1.6,1.6,2.4,32),{color:0x81766c,metalness:.45,roughness:.45});magnet.addHitProxy(new THREE.CylinderGeometry(2.6,2.6,3.5,12));
const initialKey=KEY_LAYOUT.find(k=>k.code==='KeyL')||KEY_LAYOUT.find(k=>PROJECTS[k.code]);
const capMesh=cap.addCadMesh(keycapMeshMap.get(initialKey.code).geometry,{color:0xffffff,hoverColor:0xf0e5d7,map:getKeycapTexture(initialKey),edgeThreshold:32});
// Cross socket under the hollow cap, drawn as a collar with a true MX cross opening.
const sock=new THREE.Shape();sock.absarc(0,0,2.95,0,Math.PI*2,false);const hole=new THREE.Path();const cross=[[-.65,-2.15],[.65,-2.15],[.65,-.65],[2.15,-.65],[2.15,.65],[.65,.65],[.65,2.15],[-.65,2.15],[-.65,.65],[-2.15,.65],[-2.15,-.65],[-.65,-.65]];cross.forEach(([x,y],i)=>i?hole.lineTo(x,y):hole.moveTo(x,y));hole.closePath();sock.holes.push(hole);const socketGeo=new THREE.ExtrudeGeometry(sock,{depth:4.3,bevelEnabled:false,curveSegments:18});socketGeo.rotateX(-Math.PI/2);socketGeo.translate(0,-2.1,0);cap.addCadMesh(socketGeo,{color:0x786452,hoverColor:0x786452,raycast:false});
paintLegend=p=>{const k=KEY_LAYOUT.find(k=>PROJECTS[k.code]===p)||initialKey;const geometry=keycapMeshMap.get(k.code).geometry;if(capMesh.geometry!==geometry){capMesh.geometry=geometry;const edge=cap.lines[0].lineSeg;edge.geometry.dispose();edge.geometry=new THREE.EdgesGeometry(geometry,32);}capMesh.material.map=getKeycapTexture(k);capMesh.material.needsUpdate=true;};
assemblyRoot.visible=false;return {root:assemblyRoot,parts,hitMeshes,paintLegend};}
const sw=createSwitch();
// Camera: orbit freely around the object, including the underside; pan and zoom independently.
const target=new THREE.Vector3(),desiredTarget=new THREE.Vector3();let theta=-.34,phi=.92,distance=300,desiredDistance=300,desiredTheta=theta,desiredPhi=phi;let width=1,height=1,inspection=false,explode=0,motion=null,hover=null,openedCode=null,frame=0,lastFrame=0,boardPose=null,boardAlpha=1,switchAlpha=0;
const switchAnchor=new THREE.Vector3();
const boardMaterials=new Map();boardRoot.traverse(obj=>{if(obj.material){for(const mat of (Array.isArray(obj.material)?obj.material:[obj.material])){if(!boardMaterials.has(mat))boardMaterials.set(mat,{opacity:mat.opacity,depthWrite:mat.depthWrite});}}});
const capLines=new Map(keycaps.lines.map(l=>[l.lineSeg.userData.keyCode,l.lineSeg]));
const cameraOffset=new THREE.Vector3(),cameraSpherical=new THREE.Spherical();
const clamp01=x=>Math.max(0,Math.min(1,x));const ease=x=>{x=clamp01(x);return x*x*(3-2*x);};const ramp=(x,a,b)=>ease((x-a)/(b-a));
function boardFade(alpha){if(Math.abs(alpha-boardAlpha)<.0001)return;boardAlpha=alpha;boardRoot.visible=alpha>.001;for(const [mat,original] of boardMaterials){mat.opacity=original.opacity*alpha;mat.depthWrite=alpha>.98&&original.depthWrite;}}
function setSwitchAlpha(alpha){switchAlpha=alpha;sw.root.visible=alpha>.001;for(const part of Object.values(sw.parts))part.opacity=alpha;}
function pose(){return {theta,phi,distance,target:target.clone()};}
function switchTarget(){return switchAnchor.clone().add(new THREE.Vector3(0,12,0));}
function beginMotion(to){motion={start:performance.now(),duration:reduced?0:to?1250:1000,from:pose(),fromExplode:explode,fromBoard:boardAlpha,fromSwitch:switchAlpha,to};showCallouts(false);}
function settleBoard(){boardFade(1);boardRoot.visible=true;setSwitchAlpha(0);explode=0;openedCode=null;motion=null;}
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');let reduced=motionPreference.matches;
let spinEnabled=!reduced;
function setSpin(on){spinEnabled=Boolean(on);$('spin').textContent='Auto-rotate: '+(spinEnabled?'on':'off');$('spin').setAttribute('aria-pressed',String(spinEnabled));}
motionPreference.addEventListener?.('change',e=>{reduced=e.matches;if(reduced)setSpin(false);});
function fitDistance(isSwitch){const v=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),h=v*camera.aspect;return isSwitch?Math.max(47/v,31/h)*1.25:Math.max(172/h,85/v)*(camera.aspect<1?1.23:1.42);}
function resize(){width=Math.max(stage.clientWidth,1);height=Math.max(stage.clientHeight,1);renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();}
function reset(immediate=false){resize();desiredTheta=inspection ? .62 : -.28;desiredPhi=inspection?1.22:.85;if(inspection)desiredTarget.copy(switchTarget());else desiredTarget.set(0,10,0);desiredDistance=fitDistance(inspection);if(immediate){theta=desiredTheta;phi=desiredPhi;target.copy(desiredTarget);distance=desiredDistance;}}
function resizeView(){if(!stage.clientWidth||!stage.clientHeight)return;const old=fitDistance(inspection);resize();const fresh=fitDistance(inspection);if(!motion&&old>0 && stage.clientWidth>1 && stage.clientHeight>1){desiredDistance*=fresh/old;distance*=fresh/old;}}
const ro=new ResizeObserver(resizeView);ro.observe(stage);reset(true);
const svgNS='http://www.w3.org/2000/svg';const calloutNodes=[];
for(const [i,l] of LAYERS.entries()){const group=document.createElementNS(svgNS,'g'),path=document.createElementNS(svgNS,'path'),dot=document.createElementNS(svgNS,'circle');dot.setAttribute('r','3');group.append(path,dot);$('lines').append(group);const btn=document.createElement('button');btn.className='callout';btn.textContent=String(i+1).padStart(2,'0')+' / '+l.label.toUpperCase();btn.onclick=()=>chooseLayer(l.id);btn.onmouseenter=()=>{hover=l.id};btn.onmouseleave=()=>{hover=null};$('callouts').append(btn);calloutNodes.push({l,group,path,dot,btn,side:i%2===0?'left':'right'});}
function showCallouts(show){$('callouts').style.display=show?'block':'none';$('lines').style.display=show?'block':'none';}showCallouts(false);
function projectPoint(v){v.project(camera);return {x:(v.x+1)*width/2,y:(1-v.y)*height/2,z:v.z};}
function updateCallouts(){if(width<600||!inspection||!sw.root.visible||explode<.78){showCallouts(false);return;}showCallouts(true);const margin=6,spacing=height<350?26:32;for(const c of calloutNodes){const g=sw.parts[c.l.id].group;const v=g.getWorldPosition(new THREE.Vector3());c.point=projectPoint(v);c.hidden=c.point.z>1||c.point.z< -1||c.point.x< -80||c.point.x>width+80||c.point.y< -80||c.point.y>height+80;c.btn.style.visibility=c.hidden?'hidden':'visible';c.group.style.display=c.hidden?'none':'';c.btn.classList.toggle('active',c.l.id===activeLayer);c.btn.setAttribute('aria-pressed',String(c.l.id===activeLayer));c.group.classList.toggle('active',c.l.id===activeLayer);}
for(const side of ['left','right']){const nodes=calloutNodes.filter(c=>c.side===side&&!c.hidden).sort((a,b)=>a.point.y-b.point.y);let y=16;for(const c of nodes){c.y=Math.max(y,Math.min(height-16,c.point.y));y=c.y+spacing;}if(nodes.length&&nodes.at(-1).y>height-16){const shift=nodes.at(-1).y-height+16;nodes.forEach(c=>c.y-=shift);}for(const c of nodes){const w=c.btn.offsetWidth;const bx=side==='left'?margin:width-margin-w;const anchor=side==='left'?bx+w:bx;const elbow=side==='left'?anchor+10:anchor-10;c.btn.style.left=bx+'px';c.btn.style.top=c.y+'px';c.path.setAttribute('d',`M ${c.point.x} ${c.point.y} L ${elbow} ${c.y} L ${anchor} ${c.y}`);c.dot.setAttribute('cx',c.point.x);c.dot.setAttribute('cy',c.point.y);}}}
canvas.tabIndex=0;canvas.setAttribute("aria-label","3D keyboard. Shift and arrow keys rotate the view.");const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();function pick(x,y){if(motion)return null;const r=canvas.getBoundingClientRect();pointer.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);if(inspection&&sw.root.visible){const hit=raycaster.intersectObjects(sw.hitMeshes,false)[0];return hit?.object.userData.partId||null;}if(!inspection&&boardRoot.visible){if(camera.position.y< -7.93&&raycaster.intersectObject(bottomCase.secretMesh,false).length)return 'secret';if(camera.position.y< -7.93)return null;const hits=raycaster.intersectObjects([...keyHitMeshes,...rotaryKnobGroup.children.filter(c=>c.isMesh)],false);const hit=hits[0];return hit?.object.parent===rotaryKnobGroup?'Knob':hit?.object.userData.keyData?.code||null;}return null;}
const keyMap=new Map(KEY_LAYOUT.map(k=>[k.code,k]));for(const k of KEY_LAYOUT){k.press=0;k.targetPress=0;}
function press(code,on){const k=keyMap.get(code);if(!k)return;if(on&&!k.targetPress&&soundEnabled)audio.playKeystroke(code==='Space');k.targetPress=on?1:0;}
function open(code){
 if(inspection&&openedCode){openedCode=code;sw.paintLegend(PROJECTS[code]);return;}
 if(!motion||!boardPose)boardPose=pose();
 openedCode=code;inspection=true;hover=null;const k=keyMap.get(code);if(k){switchAnchor.set(k.x,keycaps.assembledY-sw.parts.keycap.assembledY,k.z);press(code,true);setTimeout(()=>press(code,false),120);}else switchAnchor.set(0,6.5,0);
 sw.root.position.copy(switchAnchor);sw.paintLegend(PROJECTS[code]);for(const l of Object.values(sw.parts)){l.group.scale.setScalar(1);l.group.visible=true;}
 beginMotion(true);if(reduced){boardFade(0);setSwitchAlpha(1);explode=1;motion=null;reset(true);}
}
function close(){inspection=false;hover=null;showCallouts(false);if(openedCode)press(openedCode,false);if(currentPage!=='experience'||!sw.root.visible&&!motion){settleBoard();reset(true);return;}beginMotion(false);if(reduced){settleBoard();reset(true);}}
const points=new Map();let moved=false,lastTap=null,downTime=0,knobDrag=false,knobDelta=0;let knobAngle=0;function rotateKnob(step){knobAngle+=step*Math.PI/6;if(soundEnabled)audio.playDetent();turnKnob(step);}function pair(){const a=[...points.values()];return a.length<2?null:{dist:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};}
function pan(dx,dy){const factor=2*desiredDistance*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))/height;const right=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,0);const up=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,1);desiredTarget.addScaledVector(right,-dx*factor).addScaledVector(up,dy*factor);}
function zoom(mult){if(motion)return;desiredDistance=THREE.MathUtils.clamp(desiredDistance*mult,inspection?15:30,inspection?800:2500);}
canvas.addEventListener('contextmenu',e=>e.preventDefault());canvas.addEventListener('pointerdown',e=>{if(motion)return;canvas.setPointerCapture(e.pointerId);if(!points.size){moved=false;lastTap={x:e.clientX,y:e.clientY,button:e.button};downTime=performance.now();knobDrag=!inspection&&e.button===0&&pick(e.clientX,e.clientY)==='Knob';knobDelta=0;}points.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.size>1){moved=true;knobDrag=false;}});
canvas.addEventListener('pointermove',e=>{const prev=points.get(e.pointerId);if(!prev){hover=pick(e.clientX,e.clientY);canvas.style.cursor=hover&&(inspection||PROJECTS[hover]||hover==='secret'||hover==='Knob'||hover==='F12'||hover==='ContextMenu')?'pointer':'grab';return;}const before=pair();const dx=e.clientX-prev.x,dy=e.clientY-prev.y;points.set(e.pointerId,{x:e.clientX,y:e.clientY});if(lastTap&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)>5)moved=true;if(!moved)return;hover=null;if(!inspection&&!knobDrag)setSpin(false);if(knobDrag&&points.size===1){knobDelta+=dx-dy;const steps=Math.trunc(knobDelta/12);if(steps){knobDelta-=steps*12;rotateKnob(steps);}return;}const after=pair();if(before&&after){if(after.dist>0)zoom(before.dist/after.dist);pan(after.x-before.x,after.y-before.y);}else if(e.buttons===2||e.buttons===4||e.shiftKey){pan(dx,dy);}else{desiredTheta-=dx*.008;desiredPhi=THREE.MathUtils.clamp(desiredPhi-dy*.008,.035,Math.PI-.035);}canvas.style.cursor='grabbing';});
canvas.addEventListener('pointerup',e=>{const isTap=!moved&&points.size===1&&lastTap?.button===0;points.delete(e.pointerId);if(isTap){const hit=pick(e.clientX,e.clientY);if(inspection){if(hit)chooseLayer(hit);}else if(hit==='secret'){openSecret();}else if(hit==='Knob'){rotateKnob(1);}else if(hit){activateBoardKey(hit,engine?.keyScreenPoint?.(hit)||{x:e.clientX,y:e.clientY});press(hit,true);setTimeout(()=>press(hit,false),100);}}knobDrag=false;canvas.style.cursor='grab';});canvas.addEventListener('pointercancel',e=>{points.delete(e.pointerId);moved=true;});canvas.addEventListener('lostpointercapture',e=>points.delete(e.pointerId));canvas.addEventListener('pointerleave',()=>{if(!points.size)hover=null});canvas.addEventListener('wheel',e=>{e.preventDefault();if(!inspection)setSpin(false);zoom(Math.exp(e.deltaY*.0014));},{passive:false});
window.addEventListener('keydown',e=>{if(secretDialog.open||bonusDialog.open||currentPage!=='experience'||e.repeat||/^(INPUT|TEXTAREA|BUTTON|A|VIDEO|SELECT)$/.test(document.activeElement?.tagName||''))return;if(e.shiftKey&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){e.preventDefault();if(!inspection)setSpin(false);if(e.code==='ArrowLeft')desiredTheta-=.14;if(e.code==='ArrowRight')desiredTheta+=.14;if(e.code==='ArrowUp')desiredPhi=Math.max(.035,desiredPhi-.14);if(e.code==='ArrowDown')desiredPhi=Math.min(Math.PI-.035,desiredPhi+.14);return;}if(!inspection&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&keyMap.has(e.code)){e.preventDefault();press(e.code,true);}});window.addEventListener('keyup',e=>press(e.code,false));window.addEventListener('blur',()=>{KEY_LAYOUT.forEach(k=>k.targetPress=0);points.clear()});
function animate(now){frame=0;if(currentPage!=='experience'||document.hidden)return;const dt=Math.min(64,Math.max(0,now-(lastFrame||now-16.67)));lastFrame=now;
 const smooth=rate=>reduced?1:1-Math.exp(-dt*rate);const mix=THREE.MathUtils.lerp;
 if(motion){const m=motion,t=m.duration?clamp01((now-m.start)/m.duration):1,e=ease(t);const end=m.to?{theta:.62,phi:1.22,distance:fitDistance(true),target:switchTarget()}:{theta:boardPose?.theta??-.28,phi:boardPose?.phi??.85,distance:boardPose?.distance??fitDistance(false),target:boardPose?.target??new THREE.Vector3(0,10,0)};
  // Take the shortest orbital arc, preserving the visitor's starting viewpoint.
  const angleDelta=Math.atan2(Math.sin(end.theta-m.from.theta),Math.cos(end.theta-m.from.theta));theta=m.from.theta+angleDelta*e;phi=mix(m.from.phi,end.phi,e);distance=mix(m.from.distance,end.distance,e);target.copy(m.from.target).lerp(end.target,e);
  desiredTheta=theta;desiredPhi=phi;desiredDistance=distance;desiredTarget.copy(target);
  if(m.to){boardFade(mix(m.fromBoard,0,ramp(t,.12,.68)));setSwitchAlpha(mix(m.fromSwitch,1,ramp(t,.10,.50)));explode=mix(m.fromExplode,1,ramp(t,.30,1));sw.root.position.copy(switchAnchor);sw.root.position.y+=8*Math.sin(Math.PI*ramp(t,.04,.8));}
  else {explode=mix(m.fromExplode,0,ramp(t,0,.70));boardFade(mix(m.fromBoard,1,ramp(t,.35,.95)));setSwitchAlpha(mix(m.fromSwitch,0,ramp(t,.48,.92)));sw.root.position.copy(switchAnchor);}
  if(t>=1){motion=null;if(m.to){boardFade(0);setSwitchAlpha(1);explode=1;sw.root.position.copy(switchAnchor);}else settleBoard();}
 }else{if(spinEnabled&&!inspection&&!points.size&&!hover&&!secretDialog.open&&!bonusDialog.open)desiredTheta+=dt*.00022;const speed=smooth(.011);theta+=(desiredTheta-theta)*speed;phi+=(desiredPhi-phi)*speed;distance+=(desiredDistance-distance)*speed;target.lerp(desiredTarget,speed);}
 cameraSpherical.set(distance,phi,theta);cameraOffset.setFromSpherical(cameraSpherical);camera.position.copy(target).add(cameraOffset);camera.lookAt(target);camera.updateMatrixWorld();$('secret-focus').hidden=inspection||!boardRoot.visible||camera.position.y>=-20;
 if(boardRoot.visible){rotaryKnobGroup.rotation.y+=(knobAngle-rotaryKnobGroup.rotation.y)*smooth(.018);for(const k of KEY_LAYOUT){const m=keycapMeshMap.get(k.code);k.press+=(k.targetPress-k.press)*smooth(.024);m.position.y=-k.press*2.4;const line=capLines.get(k.code);if(line)line.position.y=m.position.y;m.material.color.lerp(hover===k.code&&PROJECTS[k.code]?hoverTint:normalTint,smooth(.012));}}
 if(sw.root.visible){for(const l of LAYERS){const part=sw.parts[l.id];part.group.position.y=mix(part.assembledY,part.explodedY,explode);part.hovered=hover===l.id||activeLayer===l.id;part.updateVisuals();}scene.updateMatrixWorld(true);if(!motion)updateCallouts();}renderer.render(scene,camera);frame=requestAnimationFrame(animate);
}
const themedParts=[...Object.values(parts),...Object.values(sw.parts)];
const materialOriginals=new Map();
const referenceHardwareColours={"bottomCase":{"363029":"204b99","615143":"49a744","bfac95":"e4e7e4","b8a48e":"cbd2ce","c9b6a0":"dce1de","b4a08b":"bbc5c0","beab94":"d3d9d5","cfbca5":"e1e6e2","b5a18c":"c3ccc7","b19d88":"b2bdb7","58493d":"2d65cd","57483c":"df5146","38302a":"b73930"},"pcb":{"504237":"f3c421","d9c6b0":"5c8c78","b8a48e":"426d5a","bba791":"c0b17b","6c5a4c":"343c3a","55473b":"333b39","39312a":"202624","bca892":"bdc5c1","af9a86":"a1aca6","b4a08b":"c5cdca","a6907d":"a2aea8","b9a58f":"c4ceca","2b2723":"c29415"},"foam":{"c7b49d":"b8c2bd","b39e8a":"98a5a0","5e4e41":"46504d","39312a":"2d3532","ae9985":"acb6b2"},"plate":{"675648":"78837f","d9caba":"e0e5e2","baa690":"bcc8c2","3e362e":"4d5854"},"switches":{"363029":"434e49","d9c6b0":"e6ebe7","b6a28d":"b8c5bf","715f50":"8ba69c","443a31":"617c73","342e28":"526b63","bdaa93":"c4cdc8","af9a86":"a2b0aa","5e4e41":"626e69","bfac95":"c4d7d1","8c7764":"69a99b"},"topCase":{"524438":"a7b6b0","d9cec5":"f4f8f6","bfac95":"dce5e0","c2af98":"b9c4be","cfbca5":"dfe6e2","b4a08b":"b5c2bc","3e362e":"687772","ae9985":"b0bdb7"},"keycaps":{"675648":"b82020","bfac95":"cbd6d0","8c7764":"d62828","39312a":"a61b1b","2b2723":"861717","41372f":"991919","beab94":"ff5a5a","ae9985":"d62828"},"bottomHousing":{"bfac95":"c4d7d1"},"topHousing":{"d9c6b0":"e8efeb"},"stem":{"8c7764":"69a99b"},"spring":{"c8b7a4":"bcc7c4"},"contactLeaves":{"81766c":"77837f"},"keycap":{"786452":"bac8c1","f0e5d7":"dce8ff"}};
function referenceMaterialColour(part,original){
 const hex=original.getHexString();
 const shared={d9c9b7:'dfe4e0',b9a58f:'aab7b3','483c32':'899590',f0e2d3:'e8eeea',d9cbbc:'c4d0ca'};
 const mapped=referenceHardwareColours[part]?.[hex]||shared[hex];
 return mapped?new THREE.Color('#'+mapped):original;
}
const texturePairs=new Map();
function themeHardwareTexture(mesh,palette){if(!mesh||!mesh.material.map)return;const mat=mesh.material;if(!texturePairs.has(mat)){const original=mat.map;const src=original.image;const cv=document.createElement('canvas');cv.width=src.width;cv.height=src.height;const ctx=cv.getContext('2d');ctx.drawImage(src,0,0);const pixels=ctx.getImageData(0,0,cv.width,cv.height);const swatches=palette.map(([a,b])=>[a.match(/../g).map(v=>parseInt(v,16)),b.match(/../g).map(v=>parseInt(v,16))]);for(let i=0;i<pixels.data.length;i+=4){let nearest=swatches[0],best=Infinity;for(const pair of swatches){const d=(pixels.data[i]-pair[0][0])**2+(pixels.data[i+1]-pair[0][1])**2+(pixels.data[i+2]-pair[0][2])**2;if(d<best){best=d;nearest=pair;}}for(let j=0;j<3;j++)pixels.data[i+j]=nearest[1][j];}ctx.putImageData(pixels,0,0);const alt=new THREE.CanvasTexture(cv);alt.encoding=original.encoding;alt.anisotropy=original.anisotropy;texturePairs.set(mat,{original,alt});}const t=texturePairs.get(mat);mat.map=chromaMode?t.alt:t.original;mat.needsUpdate=true;}
function theme(){
 themeHardwareTexture(bottomCase.underMesh,[['d9c7b1','e0e3e0'],['c7b49d','d1d6d3'],['af9a86','a9b1ad'],['8b7663','798580'],['9e8975','9aa5a0'],['887361','707c77']]);
 themeHardwareTexture(bottomCase.secretMesh,[['bfac95','e4e7e4'],['8c7764','a0aaa5'],['d9c6b0','f2f3f0'],['65574b','596660'],['2b2723','26312e']]);
 themeHardwareTexture(topCase.badgeMesh,[['bba791','d8dedb'],['3e362e','687772']]);
 hemiLight.groundColor.setHex(chromaMode?0xb9c3bf:0xbba791);
 fillLight.color.setHex(chromaMode?0xf1f5ff:0xf4e9db);
 hoverTint.setHex(chromaMode?0xdce8ff:0xe0d0bf);
 for(const k of KEY_LAYOUT){const m=keycapMeshMap.get(k.code);m.material.map=getKeycapTexture(k);m.material.needsUpdate=true;}
 for(const part of themedParts){
  for(const item of part.meshes){
   if(!materialOriginals.has(item))materialOriginals.set(item,{base:item.baseColor.clone(),hover:item.hoverColor.clone()});
   const orig=materialOriginals.get(item);
   item.baseColor.copy(chromaMode?referenceMaterialColour(part.id,orig.base):orig.base);
   item.hoverColor.copy(chromaMode?referenceMaterialColour(part.id,orig.hover):orig.hover);
   item.mat.color.copy(item.baseColor);
  }
  for(const l of part.lines){
   if(!materialOriginals.has(l))materialOriginals.set(l,l.lineMat.color.clone());
   const orig=materialOriginals.get(l);
   l.lineMat.color.copy(chromaMode?referenceMaterialColour(part.id,orig):orig);
  }
 }
 sw.paintLegend(PROJECTS[openedCode]||PROJECTS.KeyL);
 if(currentPage==='experience'&&!document.hidden)renderer.render(scene,camera);
}
if(chromaMode)theme();
let pausedAt=null;
function pause(leaving=false){if(frame){cancelAnimationFrame(frame);frame=0;}lastFrame=0;hover=null;points.clear();KEY_LAYOUT.forEach(k=>k.targetPress=0);if(leaving){inspection=false;settleBoard();showCallouts(false);reset(true);pausedAt=null;}else if(pausedAt===null)pausedAt=performance.now();}
function resume(){if(frame||document.hidden||currentPage!=='experience')return;if(pausedAt!==null&&motion)motion.start+=performance.now()-pausedAt;pausedAt=null;lastFrame=0;frame=requestAnimationFrame(animate);}
$('spin').hidden=false;setSpin(!reduced);$('spin').onclick=()=>setSpin(!spinEnabled);$('loading').hidden=true;return {open,close,theme,pause,resume,reset:()=>{if(!motion){if(!inspection)setSpin(!reduced);reset(false);}},selectLayer:()=>{},sound:on=>audio.enabled=on,tap:code=>{press(code,true);setTimeout(()=>press(code,false),120);},keyScreenPoint:code=>{const m=keycapMeshMap.get(code);if(!m)return null;const p=m.getWorldPosition(new THREE.Vector3()).project(camera),r=canvas.getBoundingClientRect();return {x:r.left+(p.x+1)*r.width/2,y:r.top+(1-p.y)*r.height/2};}};
}

