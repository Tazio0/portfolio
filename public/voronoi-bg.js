/*
 * Voronoi field and shared dither shader helpers adapted from dithercn.
 * Copyright (c) 2026 Leo
 * Copyright (c) 2026 Shadcn Labs (startercn, which this project is based on)
 * Source: https://github.com/opencoredev/dithercn
 *
 * MIT License
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(() => {
  const canvas = document.getElementById("voronoi-bg");
  if (!canvas) return;

  const FIELD = "\nvec2 voronoiSeed(vec2 square, float t) {\n  vec2 h = vec2(hash21(square), hash21(square + vec2(19.7, 7.3)));\n  vec2 rate = (0.16 + 0.14 * h.yx) * voronoiDrift;\n  return 0.5 + 0.42 * sin(6.2831853 * h + t * rate);\n}\nvec2 voronoiEdges(vec2 p, float t, out vec2 id, out vec2 toSeed, out vec4 edgeNormals) {\n  vec2 base = floor(p);\n  vec2 f = p - base;\n  vec2 nearSquare = vec2(0.0);\n  vec2 nearSeed = vec2(0.0);\n  float best = 8.0;\n  for (int j = -1; j <= 1; j++) {\n    for (int i = -1; i <= 1; i++) {\n      vec2 g = vec2(float(i), float(j));\n      vec2 r = g + voronoiSeed(base + g, t) - f;\n      float d = dot(r, r);\n      if (d < best) {\n        best = d;\n        nearSeed = r;\n        nearSquare = g;\n      }\n    }\n  }\n  vec2 edges = vec2(8.0);\n  edgeNormals = vec4(0.0, 1.0, 0.0, 1.0);\n  for (int j = -2; j <= 2; j++) {\n    for (int i = -2; i <= 2; i++) {\n      vec2 g = nearSquare + vec2(float(i), float(j));\n      vec2 r = g + voronoiSeed(base + g, t) - f;\n      vec2 gap = r - nearSeed;\n      if (dot(gap, gap) > 1e-5) {\n        vec2 n = normalize(gap);\n        float d = dot(0.5 * (nearSeed + r), n);\n        if (d < edges.x) {\n          edges = vec2(d, edges.x);\n          edgeNormals = vec4(n, edgeNormals.xy);\n        } else if (d < edges.y) {\n          edges.y = d;\n          edgeNormals.zw = n;\n        }\n      }\n    }\n  }\n  id = base + nearSquare;\n  toSeed = nearSeed;\n  return edges;\n}\nfloat voronoiRound(vec2 e, float k) {\n  float h = max(k - abs(e.x - e.y), 0.0) / max(k, 1e-4);\n  return min(e.x, e.y) - h * h * k * 0.25;\n}\nfloat voronoiClear(vec2 uv) {\n  vec2 q = (uv - 0.5) * vec2(2.0, 2.4);\n  return mix(1.0, smoothstep(0.5, 1.3, length(q)), voronoiFade);\n}\nfloat voronoiTone(vec2 uv, vec2 res, float t, out float wall, out vec2 id) {\n  float unit = min(res.x, res.y) / voronoiScale;\n  vec2 p = uv * res / unit;\n  vec2 toSeed;\n  vec4 edgeNormals;\n  vec2 e = voronoiEdges(p, t, id, toSeed, edgeNormals) * unit;\n  float wallWidth = min(voronoiWall, unit * 0.2);\n  float halfWall = wallWidth * 0.5;\n  float grain = hash21(id + vec2(3.1, 8.7));\n  float cellClear = voronoiClear((p + toSeed) * unit / res);\n  float wallClear = voronoiClear(uv);\n  if (voronoiMode < 0.5) {\n    float d = voronoiRound(e, min(wallWidth * 1.5 + unit * 0.06, unit * 0.25));\n    wall = 1.0 - smoothstep(halfWall - 0.5, halfWall + 0.5, d);\n    float inner = max(d - halfWall, 0.0) / unit;\n    float lit = 0.62 + 0.38 * dot(edgeNormals.xy, vec2(-0.6, 0.8));\n    float glow = 0.36 * lit * exp(-inner * 11.0);\n    float body = glow + 0.035 * grain;\n    return max(wall * wallClear, body * cellClear);\n  }\n  if (voronoiMode < 1.5) {\n    wall = 1.0 - smoothstep(halfWall - 0.5, halfWall + 0.5, e.x);\n    float level = (3.0 + 3.0 * floor(grain * 4.0)) / 16.0;\n    vec2 fineId;\n    vec2 fineSeed;\n    vec4 fineNormals;\n    vec2 fine = voronoiEdges(p * 2.6 + vec2(31.0, 17.0), t * 0.5, fineId, fineSeed, fineNormals) * unit / 2.6;\n    float crazed = step(0.5, hash21(id + vec2(9.2, 4.1))) * step(0.3, hash21(fineId));\n    float crackle = (1.0 - smoothstep(0.2, 0.9, fine.x)) * crazed;\n    float stepClear = floor(cellClear * 3.0 + 0.4) / 3.0;\n    return (1.0 - wall) * level * (1.0 - 0.6 * crackle) * stepClear;\n  }\n  float k = wallWidth + unit * 0.14;\n  float d = voronoiRound(e, k);\n  wall = 1.0 - smoothstep(halfWall - 0.5, halfWall + 0.5, d);\n  float corner = max(k - abs(e.x - e.y), 0.0) / max(k, 1e-4);\n  vec2 n = normalize(mix(edgeNormals.xy, edgeNormals.zw, 0.5 * corner * corner) + 1e-5);\n  float facing = dot(n, vec2(-0.6, 0.8));\n  float slope = clamp(0.42 + 0.5 * facing, 0.0, 1.0);\n  float top = 0.3 + 0.16 * grain + 0.05 * snoise(p * 2.5 + id * 1.7);\n  float rise = smoothstep(0.0, max(2.0, unit * 0.13), d - halfWall);\n  return (1.0 - wall) * mix(slope, top, rise) * cellClear;\n}\nfloat field(vec2 uv, vec2 res, float t) {\n  float wall;\n  vec2 id;\n  return voronoiTone(uv, res, t, wall, id);\n}";
  const HELPERS = "\nfloat hash21(vec2 p) {\n  p = fract(p * vec2(123.34, 456.21));\n  p += dot(p, p + 45.32);\n  return fract(p.x * p.y);\n}\nvec3 dither_permute(vec3 x) {\n  return mod(((x * 34.0) + 1.0) * x, 289.0);\n}\nfloat snoise(vec2 v) {\n  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);\n  vec2 i = floor(v + dot(v, C.yy));\n  vec2 x0 = v - i + dot(i, C.xx);\n  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);\n  vec4 x12 = x0.xyxy + C.xxzz;\n  x12.xy -= i1;\n  i = mod(i, 289.0);\n  vec3 p = dither_permute(dither_permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));\n  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);\n  m = m * m;\n  m = m * m;\n  vec3 x = 2.0 * fract(p * C.www) - 1.0;\n  vec3 h = abs(x) - 0.5;\n  vec3 ox = floor(x + 0.5);\n  vec3 a0 = x - ox;\n  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);\n  vec3 g;\n  g.x = a0.x * x0.x + h.x * x0.y;\n  g.yz = a0.yz * x12.xz + h.yz * x12.yw;\n  return 130.0 * dot(m, g);\n}\nfloat fbm(vec2 p) {\n  float sum = 0.0;\n  float amp = 0.5;\n  mat2 rotate = mat2(0.8, -0.6, 0.6, 0.8);\n  for (int i = 0; i < 4; i++) {\n    sum += amp * snoise(p);\n    p = rotate * p * 2.02 + vec2(11.3, 4.7);\n    amp *= 0.5;\n  }\n  return clamp(0.5 + 0.5 * sum / 0.9375, 0.0, 1.0);\n}\nvec3 spectrum(float h) {\n  vec3 rgb = clamp(abs(mod(fract(h) * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);\n  return rgb * rgb * (3.0 - 2.0 * rgb);\n}\nvec4 dither_paletteEntry(float index) {\n  return texture2D(u_palette, vec2((index + 0.5) / u_paletteSize, 0.5));\n}\nvec4 paletteColor(float x) {\n  float last = u_paletteSize - 1.0;\n  float scaled = clamp(x, 0.0, 1.0) * (last - 1.0);\n  float index = floor(scaled);\n  vec4 from = dither_paletteEntry(1.0 + index);\n  vec4 to = dither_paletteEntry(min(2.0 + index, last));\n  return mix(from, to, scaled - index);\n}\nvec4 dither_rgba(vec3 color) { return vec4(color, 1.0); }\nvec4 dither_rgba(vec4 color) { return color; }";
  const CELL = 3;
  const FPS = 30;
  const STILL_TIME = 14;
  const SETTINGS = { mode: 0, scale: 5, wall: 1.5, drift: 1, fade: 0, speed: 1 };
  const VERTEX = "attribute vec2 a_position; void main(){gl_Position=vec4(a_position,0.0,1.0);}";
  const FRAGMENT = [
    "#ifdef GL_FRAGMENT_PRECISION_HIGH",
    "precision highp float;",
    "#else",
    "precision mediump float;",
    "#endif",
    "uniform vec2 u_resolution;",
    "uniform float u_time;",
    "uniform float u_levels;",
    "uniform sampler2D u_thresholds;",
    "uniform float u_matrixSize;",
    "uniform float u_rankStep;",
    "uniform sampler2D u_palette;",
    "uniform float u_paletteSize;",
    "uniform float voronoiDrift;",
    "uniform float voronoiFade;",
    "uniform float voronoiMode;",
    "uniform float voronoiScale;",
    "uniform float voronoiWall;",
    HELPERS,
    FIELD,
    "void main(){",
    "vec2 cell=floor(gl_FragCoord.xy);",
    "vec2 uv=(cell+0.5)/u_resolution;",
    "float tone=clamp(field(uv,u_resolution,u_time),0.0,1.0);",
    "float steps=u_levels-1.0;",
    "tone=floor(tone*steps+0.5)/steps;",
    "vec2 at=(mod(cell,u_matrixSize)+0.5)/u_matrixSize;",
    "float stored=floor(texture2D(u_thresholds,at).r*255.0+0.5);",
    "float threshold=(stored+0.5*u_rankStep)/256.0;",
    "float scaled=tone*(u_paletteSize-1.0);",
    "float index=floor(scaled);",
    "index=min(index+step(threshold,scaled-index),u_paletteSize-1.0);",
    "vec4 color=dither_paletteEntry(index);",
    "gl_FragColor=vec4(color.rgb*color.a,color.a);",
    "}"
  ].join("\n");

  const bayerRanks = size => {
    const ranks = new Uint8Array(size * size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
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
  };

  function resolveColor(value) {
    const probe = document.createElement("span");
    probe.style.color = value;
    probe.style.display = "none";
    document.documentElement.append(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    const sample = document.createElement("canvas");
    sample.width = sample.height = 1;
    const context = sample.getContext("2d", { willReadFrequently: true });
    if (!context) return [0, 0, 0, 1];
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = computed;
    context.fillRect(0, 0, 1, 1);
    const rgba = context.getImageData(0, 0, 1, 1).data;
    return [rgba[0] / 255, rgba[1] / 255, rgba[2] / 255, rgba[3] / 255];
  }

  function readPalette() {
    const paper = resolveColor("var(--voronoi-paper)");
    const tint = resolveColor("var(--voronoi-tint)");
    const middle = resolveColor("color-mix(in oklch, var(--voronoi-tint) 45%, var(--voronoi-paper))");
    return [paper, middle, tint];
  }

  function compile(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader) || "Unknown shader error";
      console.error("[voronoi] shader compilation failed:", log);
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function makeProgram(gl) {
    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vertex || !fragment) return null;
    const program = gl.createProgram();
    if (!program) return null;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("[voronoi] program link failed:", gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return null;
    }
    return program;
  }

  function makeTexture(gl) {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  }

  const gl = canvas.getContext("webgl", {
    alpha: true, antialias: false, depth: false, powerPreference: "low"
  });

  if (!gl) {
    canvas.dataset.state = "fallback";
    canvas.style.background = "var(--voronoi-paper)";
    return;
  }

  const program = makeProgram(gl);
  if (!program) {
    canvas.dataset.state = "fallback";
    canvas.style.background = "var(--voronoi-paper)";
    return;
  }

  gl.useProgram(program);
  gl.disable(gl.DITHER);
  gl.clearColor(0, 0, 0, 0);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const loc = name => gl.getUniformLocation(program, name);
  const uniforms = {
    resolution: loc("u_resolution"),
    time: loc("u_time"),
    levels: loc("u_levels"),
    matrixSize: loc("u_matrixSize"),
    rankStep: loc("u_rankStep"),
    paletteSize: loc("u_paletteSize"),
    drift: loc("voronoiDrift"),
    fade: loc("voronoiFade"),
    mode: loc("voronoiMode"),
    scale: loc("voronoiScale"),
    wall: loc("voronoiWall"),
    thresholds: loc("u_thresholds"),
    palette: loc("u_palette")
  };

  const thresholdTexture = makeTexture(gl);
  const paletteTexture = makeTexture(gl);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const ranks = bayerRanks(4);
  const rankBytes = Uint8Array.from(ranks, rank => rank * 16);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, thresholdTexture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 4, 4, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, rankBytes);
  gl.uniform1i(uniforms.thresholds, 0);
  gl.uniform1f(uniforms.matrixSize, 4);
  gl.uniform1f(uniforms.rankStep, 16);
  gl.uniform1f(uniforms.levels, 17);

  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, paletteTexture);
  gl.uniform1i(uniforms.palette, 1);
  gl.uniform1f(uniforms.paletteSize, 3);

  gl.uniform1f(uniforms.drift, SETTINGS.drift);
  gl.uniform1f(uniforms.fade, SETTINGS.fade);
  gl.uniform1f(uniforms.mode, SETTINGS.mode);
  gl.uniform1f(uniforms.scale, SETTINGS.scale);
  gl.uniform1f(uniforms.wall, SETTINGS.wall);

  let columns = 0;
  let rows = 0;
  let time = STILL_TIME;
  let lastTick = 0;
  let lastDraw = -Infinity;
  let frame = 0;
  let inView = false;
  let visible = document.visibilityState === "visible";
  let disposed = false;

  function updatePalette() {
    const colors = readPalette();
    const bytes = new Uint8Array(colors.length * 4);
    colors.forEach((color, index) => {
      bytes.set(color.map(channel => Math.round(channel * 255)), index * 4);
    });
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, paletteTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, colors.length, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
    gl.uniform1f(uniforms.paletteSize, colors.length);
  }

  function draw(atTime) {
    if (disposed || !columns || !rows || gl.isContextLost()) return;
    gl.useProgram(program);
    gl.viewport(0, 0, columns, rows);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, thresholdTexture);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, paletteTexture);
    gl.uniform2f(uniforms.resolution, columns, rows);
    gl.uniform1f(uniforms.time, atTime);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function resize() {
    const width = Math.max(1, canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, canvas.clientHeight || window.innerHeight);
    columns = Math.max(1, Math.ceil(width / CELL));
    rows = Math.max(1, Math.ceil(height / CELL));
    if (canvas.width !== columns || canvas.height !== rows) {
      canvas.width = columns;
      canvas.height = rows;
    }
    draw(time);
  }

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastTick = 0;
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (!visible || !inView || document.visibilityState === "hidden" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stop();
      return;
    }
    const delta = lastTick ? Math.min((now - lastTick) / 1000, 0.1) : 0;
    lastTick = now;
    time += delta * SETTINGS.speed;
    if (now - lastDraw >= 1000 / FPS - 2) {
      lastDraw = now;
      draw(time);
    }
  }

  function updateMotion() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!visible || !inView || reduced) {
      stop();
      if (reduced) draw(STILL_TIME);
      return;
    }
    if (!frame) frame = requestAnimationFrame(tick);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const intersectionObserver = new IntersectionObserver(entries => {
    inView = Boolean(entries[0] && entries[0].isIntersecting);
    updateMotion();
  }, { rootMargin: "120px" });
  intersectionObserver.observe(canvas);

  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onReducedMotion = () => updateMotion();
  const onVisibility = () => {
    visible = document.visibilityState === "visible";
    updateMotion();
  };
  reducedQuery.addEventListener?.("change", onReducedMotion);
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("resize", resize);

  const themeObserver = new MutationObserver(() => {
    updatePalette();
    draw(time);
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "style", "data-theme"]
  });

  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    stop();
    canvas.dataset.state = "lost";
  });

  updatePalette();
  resize();
  // IntersectionObserver's first callback starts the frame loop.
  window.addEventListener("pagehide", () => {
    disposed = true;
    stop();
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    themeObserver.disconnect();
    reducedQuery.removeEventListener?.("change", onReducedMotion);
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("resize", resize);
    gl.deleteTexture(thresholdTexture);
    gl.deleteTexture(paletteTexture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  }, { once: true });
})();