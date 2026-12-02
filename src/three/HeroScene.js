/**
 * HeroScene.js — the homepage "living particles" scene (plain Three.js, loaded on demand).
 *
 * ~24,000 glowing particles flow between five forms of nature:
 *     leaf  →  tree  →  water drop  →  butterfly  →  Earth
 * Particles drift apart around the visitor's cursor, and a click/tap moves to the next form.
 * Every form is generated mathematically (no model files to download).
 *
 *   const scene = createHeroScene(canvas, { reducedMotion, quality: "high" | "low", onChange: (i) => {} });
 *   scene.goTo(i) / scene.next()
 *   scene.setPointer(x, y)   // -1 … 1 (normalised device coordinates)
 *   scene.setProgress(p)     // 0 … 1, how far the hero has scrolled away
 *   scene.setActive(bool)    // pause / resume rendering
 *   scene.dispose()
 */
import * as THREE from "three";

// Shaders write display colours directly, so colours stay unconverted end to end.
THREE.ColorManagement.enabled = false;

export const FORMS = ["leaf", "tree", "drop", "butterfly", "earth"];
const HOLD = 6000;      // ms each form is shown before the next one
const MORPH = 2400;     // ms a transformation takes

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ form generators
   Each returns { P: positions, C: colours } with exactly N points. */
function writer(N) {
  const P = new Float32Array(N * 3), C = new Float32Array(N * 3);
  let i = 0;
  return {
    P, C,
    get full() { return i >= N; },
    get i() { return i; },
    put(x, y, z, r, g, b) {
      if (i >= N) return;
      P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z;
      C[i * 3] = r; C[i * 3 + 1] = g; C[i * 3 + 2] = b;
      i++;
    },
  };
}
const mix = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/** centre a form on the origin and scale it so its largest half-size equals `radius` */
function normalise(P, radius) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < P.length; i += 3) for (let k = 0; k < 3; k++) { min[k] = Math.min(min[k], P[i + k]); max[k] = Math.max(max[k], P[i + k]); }
  const c = [0, 1, 2].map((k) => (min[k] + max[k]) / 2);
  const half = Math.max(max[0] - min[0], max[1] - min[1]) / 2;
  const s = radius / half;
  for (let i = 0; i < P.length; i += 3) for (let k = 0; k < 3; k++) P[i + k] = (P[i + k] - c[k]) * s;
}

function leaf(N, rand) {
  const w = writer(N);
  const width = (t) => 1.25 * Math.pow(Math.sin(Math.PI * t), 0.78) * (1 - 0.3 * t);
  const curl = (x, t) => 0.3 * x * x - 0.35 * t * t;
  const Y = (t) => -2 + 4.3 * t;
  const deep = [0.08, 0.36, 0.2], tip = [0.42, 0.74, 0.3], vein = [0.95, 0.86, 0.52], edge = [0.72, 0.88, 0.56];
  const nFill = N * 0.55, nVein = N * 0.27, nEdge = N * 0.14;
  while (w.i < nFill) {
    const t = rand(), x = (rand() * 2 - 1) * 1.3;
    const hw = width(t);
    if (Math.abs(x) > hw) continue;
    const near = Math.pow(1 - Math.abs(x) / hw, 3);
    const c = mix3(mix3(deep, tip, t), [0.6, 0.86, 0.46], near * 0.45);
    w.put(x, Y(t), curl(x, t) + (rand() - 0.5) * 0.06, ...c);
  }
  while (w.i < nFill + nVein) {
    if (rand() < 0.32) { // midrib
      const t = rand();
      w.put((rand() - 0.5) * 0.04, Y(t), curl(0, t), ...vein);
    } else {               // side veins
      const k = Math.floor(rand() * 9), side = rand() < 0.5 ? -1 : 1;
      const s = rand(), t0 = 0.07 + k * 0.095, t = Math.min(t0 + s * 0.17, 1);
      const x = side * s * width(t) * 0.94;
      w.put(x + (rand() - 0.5) * 0.02, Y(t), curl(x, t), ...mix3(vein, [0.7, 0.86, 0.5], s * 0.6));
    }
  }
  while (w.i < nFill + nVein + nEdge) {
    const t = rand(), side = rand() < 0.5 ? -1 : 1, x = side * width(t);
    w.put(x + (rand() - 0.5) * 0.03, Y(t), curl(x, t), ...edge);
  }
  while (!w.full) { // stem
    const s = rand(), y = -2 - s * 0.75;
    w.put(0.12 * s * s + (rand() - 0.5) * 0.03, y, 0, 0.76, 0.6, 0.34);
  }
  // tilt the leaf slightly, like it is caught by the wind
  const a = -0.42, ca = Math.cos(a), sa = Math.sin(a);
  for (let i = 0; i < N * 3; i += 3) {
    const x = w.P[i], y = w.P[i + 1];
    w.P[i] = x * ca - y * sa; w.P[i + 1] = x * sa + y * ca;
  }
  normalise(w.P, 2.75);
  return w;
}

function tree(N, rand) {
  const w = writer(N);
  const segs = [], tips = [];
  const V = THREE.Vector3;
  function branch(p, d, len, rad, depth) {
    const e = p.clone().addScaledVector(d, len);
    segs.push([p, e, rad, depth]);
    if (depth === 5) { tips.push(e); return; }
    const n = depth === 0 ? 3 : rand() < 0.4 ? 3 : 2;
    const ref = Math.abs(d.y) < 0.95 ? new V(0, 1, 0) : new V(1, 0, 0);
    const pa = new V().crossVectors(d, ref).normalize(), pb = new V().crossVectors(d, pa).normalize();
    const az0 = rand() * Math.PI * 2;
    for (let k = 0; k < n; k++) {
      const az = az0 + (k / n) * Math.PI * 2 + (rand() - 0.5) * 0.6;
      const tilt = (depth === 0 ? 0.62 : 0.42) + rand() * 0.35;
      const perp = pa.clone().multiplyScalar(Math.cos(az)).addScaledVector(pb, Math.sin(az));
      const nd = d.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(perp, Math.sin(tilt));
      nd.y += 0.22; nd.normalize();
      branch(e, nd, len * (0.7 + rand() * 0.1), rad * 0.64, depth + 1);
    }
  }
  branch(new V(0, -2.6, 0), new V(0, 1, 0), 1.8, 0.2, 0);
  const total = segs.reduce((s, [a, b, r]) => s + a.distanceTo(b) * (r + 0.04), 0);
  const pick = () => { let x = rand() * total; for (const s of segs) { x -= s[0].distanceTo(s[1]) * (s[2] + 0.04); if (x <= 0) return s; } return segs[0]; };
  const nBark = N * 0.26, nCanopy = N * 0.66;
  while (w.i < nBark) {
    const [a, b, r, depth] = pick(), t = rand();
    const ang = rand() * Math.PI * 2, rr = r * Math.sqrt(rand());
    const c = mix3([0.95, 0.66, 0.36], [1, 0.86, 0.52], depth / 5);
    w.put(mix(a.x, b.x, t) + Math.cos(ang) * rr, mix(a.y, b.y, t), mix(a.z, b.z, t) + Math.sin(ang) * rr, ...c);
  }
  let minY = Infinity, maxY = -Infinity;
  tips.forEach((t) => { minY = Math.min(minY, t.y); maxY = Math.max(maxY, t.y); });
  while (w.i < nBark + nCanopy) {
    const t = tips[Math.floor(rand() * tips.length)];
    const u = rand() * Math.PI * 2, v = Math.acos(2 * rand() - 1), r = 0.5 * Math.cbrt(rand());
    const x = t.x + Math.sin(v) * Math.cos(u) * r, y = t.y + Math.cos(v) * r * 0.75 + 0.1, z = t.z + Math.sin(v) * Math.sin(u) * r;
    const light = Math.min(1, Math.max(0, (y - minY) / (maxY - minY + 0.01) * 0.7 + (x * -0.08 + 0.3)));
    const c = rand() < 0.06 ? [1, 0.9, 0.5] : mix3([0.16, 0.62, 0.32], [0.72, 1, 0.48], light);
    w.put(x, y, z, ...c);
  }
  while (!w.full) { // ground glow
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 2.6;
    w.put(Math.cos(a) * r, -2.62, Math.sin(a) * r * 0.6, 0.4, 0.62, 0.42);
  }
  normalise(w.P, 2.8);
  return w;
}

function drop(N, rand) {
  const w = writer(N);
  const shape = (ux, uy, uz, s = 1) => {
    const y = 1.5 * uy * (uy > 0 ? 1 + 1.15 * uy : 1);
    const k = uy > 0 ? Math.pow(1 - uy, 0.55) : 1;
    return [1.5 * ux * k * s, y * s, 1.5 * uz * k * s];
  };
  const unit = () => { const z = rand() * 2 - 1, a = rand() * Math.PI * 2, r = Math.sqrt(1 - z * z); return [r * Math.cos(a), z, r * Math.sin(a)]; };
  const light = [-0.45, 0.55, 0.7];
  while (w.i < N * 0.66) {
    const [x, y, z] = unit();
    const hl = x * light[0] + y * light[1] + z * light[2];
    let c = mix3([0.1, 0.38, 0.7], [0.42, 0.86, 0.95], Math.max(0, hl) * 0.9 + (1 - Math.abs(z)) * 0.15);
    if (hl > 0.93) c = [0.92, 0.98, 1];
    w.put(...shape(x, y, z), ...c);
  }
  while (w.i < N * 0.8) {
    const [x, y, z] = unit();
    w.put(...shape(x, y, z, Math.cbrt(rand()) * 0.92), 0.16, 0.5, 0.78);
  }
  const rings = [0.7, 1.25, 1.85, 2.5, 3.2];
  while (!w.full) { // ripples beneath the drop
    const k = Math.floor(rand() * rings.length), a = rand() * Math.PI * 2, r = rings[k] + (rand() - 0.5) * 0.05;
    const fade = 1 - k / rings.length;
    w.put(Math.cos(a) * r, -2.75, Math.sin(a) * r * 0.45, 0.3 * fade + 0.1, 0.65 * fade + 0.15, 0.85 * fade + 0.15);
  }
  normalise(w.P, 2.7);
  return w;
}

function butterfly(N, rand) {
  const w = writer(N);
  const curve = (t) => {
    const r = Math.exp(Math.sin(t)) - 2 * Math.cos(4 * t) + Math.pow(Math.sin((2 * t - Math.PI) / 24), 5);
    return [Math.sin(t) * r, Math.cos(t) * r];
  };
  const nFill = N * 0.6, nEdge = N * 0.28;
  while (w.i < nFill) {
    const t = rand() * Math.PI * 24, s = Math.sqrt(rand());
    const [x, y] = curve(t);
    let c = mix3([0.95, 0.48, 0.16], [0.99, 0.8, 0.4], s);
    if (s > 0.86 && rand() < 0.14) c = [0.92, 0.96, 0.86];
    w.put(x * s, y * s, (rand() - 0.5) * 0.05, ...c);
  }
  while (w.i < nFill + nEdge) {
    const t = rand() * Math.PI * 24, [x, y] = curve(t);
    w.put(x, y, 0, 1, 0.9, 0.66);
  }
  while (w.i < N * 0.96) { // body
    const y = -1.4 + rand() * 2.9;
    w.put((rand() - 0.5) * 0.14 * (1 - Math.abs(y) * 0.2), y, (rand() - 0.5) * 0.1, 0.62, 0.48, 0.3);
  }
  while (!w.full) { // antennae
    const s = rand(), side = rand() < 0.5 ? -1 : 1;
    w.put(side * (0.08 + s * 0.6), 1.5 + s * 1.1 - s * s * 0.25, 0, 0.9, 0.74, 0.42);
  }
  normalise(w.P, 2.9);
  return w;
}

function earth(N, rand) {
  const w = writer(N);
  // smooth value noise, enough for believable continents
  const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
  const smooth = (t) => t * t * (3 - 2 * t);
  const vnoise = (x, y, z) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = smooth(x - xi), yf = smooth(y - yi), zf = smooth(z - zi);
    let v = 0;
    for (let dx = 0; dx < 2; dx++) for (let dy = 0; dy < 2; dy++) for (let dz = 0; dz < 2; dz++)
      v += hash(xi + dx, yi + dy, zi + dz) * (dx ? xf : 1 - xf) * (dy ? yf : 1 - yf) * (dz ? zf : 1 - zf);
    return v;
  };
  const fbm = (x, y, z) => vnoise(x * 1.6, y * 1.6, z * 1.6) * 0.6 + vnoise(x * 3.4, y * 3.4, z * 3.4) * 0.3 + vnoise(x * 7, y * 7, z * 7) * 0.1;
  const unit = () => { const z = rand() * 2 - 1, a = rand() * Math.PI * 2, r = Math.sqrt(1 - z * z); return [r * Math.cos(a), z, r * Math.sin(a)]; };
  const landTarget = N * 0.68, oceanTarget = N * 0.06;
  let land = 0, ocean = 0;
  while (land < landTarget || ocean < oceanTarget) {
    const [x, y, z] = unit();
    const n = fbm(x * 0.75 + 3, y * 0.75 + 3, z * 0.75 + 3);
    if (n > 0.53 && Math.abs(y) < 0.9) {
      if (land >= landTarget) continue;
      w.put(x, y, z, ...mix3([0.3, 0.88, 0.42], [0.98, 0.92, 0.52], Math.min(1, (n - 0.53) * 5))); land++;
    } else {
      if (ocean >= oceanTarget) continue;
      w.put(x, y, z, 0.1, 0.38, 0.7); ocean++;
    }
  }
  while (w.i < N * 0.86) { // latitude / longitude grid
    const a = rand() * Math.PI * 2;
    if (rand() < 0.5) {
      const lat = (Math.floor(rand() * 5) - 2) * 0.5, r = Math.cos(lat);
      w.put(Math.cos(a) * r, Math.sin(lat), Math.sin(a) * r, 0.2, 0.5, 0.55);
    } else {
      const lon = Math.floor(rand() * 8) * Math.PI / 8;
      w.put(Math.cos(a) * Math.cos(lon), Math.sin(a), Math.cos(a) * Math.sin(lon), 0.2, 0.5, 0.55);
    }
  }
  while (!w.full) { // atmosphere
    const [x, y, z] = unit(), r = 1.04 + Math.pow(rand(), 2) * 0.14;
    w.put(x * r, y * r, z * r, 0.35, 0.78, 0.95);
  }
  normalise(w.P, 2.35);
  return w;
}

const GENERATORS = { leaf, tree, drop, butterfly, earth };

/* ------------------------------------------------------------------ shaders */
const vert = /* glsl */ `
  uniform float uTime, uMix, uPR, uSize, uFlapFrom, uFlapTo, uSpinFrom, uSpinTo, uMouseF, uScatter;
  uniform vec3 uMouse;
  attribute vec3 aTo, aColFrom, aColTo;
  attribute vec4 aRnd;
  varying vec3 vCol; varying float vA;
  vec3 spin(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
  vec3 flap(vec3 p, float f) {
    float a = f * (0.25 + 0.6 * (0.5 + 0.5 * sin(uTime * 3.4)));
    return vec3(p.x * cos(a), p.y, p.z + abs(p.x) * sin(a));
  }
  void main() {
    float d = aRnd.w * 0.35;
    float m = smoothstep(d, d + 0.65, uMix);
    vec3 a = flap(spin(position, uSpinFrom), uFlapFrom);
    vec3 b = flap(spin(aTo, uSpinTo), uFlapTo);
    vec3 p = mix(a, b, m);
    p += aRnd.xyz * sin(3.14159 * m) * (1.1 + aRnd.w * 1.7) * uScatter;
    p += aRnd.xyz * 0.035 * sin(uTime * 1.3 + aRnd.w * 40.0);
    vec3 dm = p - uMouse;
    float f = uMouseF * smoothstep(1.5, 0.0, length(dm.xy));
    p.xy += normalize(dm.xy + 1e-4) * f * 0.9;
    p.z += f * 0.9;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float sz = 0.55 + 0.9 * fract(aRnd.w * 7.31);
    float sparkle = step(0.978, aRnd.w);
    sz *= 1.0 + sparkle * 1.6;
    gl_PointSize = uSize * sz * uPR * (10.0 / -mv.z);
    vCol = mix(aColFrom, aColTo, m) * (1.0 + f * 0.9);
    vA = 0.5 + 0.5 * fract(aRnd.w * 13.7);
    vA *= 1.0 - sparkle * (0.5 - 0.5 * sin(uTime * 2.2 + aRnd.w * 90.0));
  }
`;
const frag = /* glsl */ `
  uniform float uAlpha;
  varying vec3 vCol; varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a * vA * uAlpha;
    gl_FragColor = vec4(vCol * a, a);
  }
`;
const dustVert = /* glsl */ `
  uniform float uTime, uPR;
  attribute vec4 aSeed;
  varying float vA; varying float vHue;
  void main() {
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.08 + aSeed.x * 0.18) + 7.0, 14.0) - 7.0;
    p.x += sin(uTime * 0.3 + aSeed.y * 6.28) * 0.4;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.0 + aSeed.z * 2.2) * uPR * (10.0 / -mv.z) * 1.6;
    vA = (0.25 + 0.55 * (0.5 + 0.5 * sin(uTime * (0.6 + aSeed.w) + aSeed.y * 30.0))) * smoothstep(7.0, 4.0, abs(p.y));
    vHue = aSeed.w;
  }
`;
const dustFrag = /* glsl */ `
  varying float vA; varying float vHue;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d); a *= a * vA;
    vec3 c = mix(vec3(0.66, 0.8, 0.6), vec3(0.95, 0.82, 0.5), step(0.6, vHue));
    gl_FragColor = vec4(c * a, a);
  }
`;

/* ------------------------------------------------------------------ scene */
export function createHeroScene(canvas, { reducedMotion = false, quality = "high", onChange } = {}) {
  const low = quality === "low";
  const N = low ? 12000 : 24000;
  const rand = mulberry32(20261130);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const pr = Math.min(window.devicePixelRatio || 1, low ? 1.5 : 2);
  renderer.setPixelRatio(pr);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 11);
  const group = new THREE.Group();
  scene.add(group);

  // all five forms, generated once
  const forms = FORMS.map((k) => GENERATORS[k](N, rand));

  // per-particle random direction + seed (drives scatter, breathing and size)
  const rnd = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) {
    const z = rand() * 2 - 1, a = rand() * Math.PI * 2, r = Math.sqrt(1 - z * z);
    rnd[i * 4] = r * Math.cos(a); rnd[i * 4 + 1] = z; rnd[i * 4 + 2] = r * Math.sin(a); rnd[i * 4 + 3] = rand();
  }
  // the opening state: a loose cloud of seeds that gathers into the first form
  const cloud = new Float32Array(N * 3), cloudCol = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const s = 3 + rand() * 5;
    cloud[i * 3] = rnd[i * 4] * s * 1.4; cloud[i * 3 + 1] = rnd[i * 4 + 1] * s * 0.8; cloud[i * 3 + 2] = rnd[i * 4 + 2] * s;
    cloudCol[i * 3] = 0.4; cloudCol[i * 3 + 1] = 0.55; cloudCol[i * 3 + 2] = 0.42;
  }

  const geo = new THREE.BufferGeometry();
  const aFrom = new THREE.BufferAttribute(cloud.slice(), 3);
  const aTo = new THREE.BufferAttribute(forms[0].P.slice(), 3);
  const aColFrom = new THREE.BufferAttribute(cloudCol.slice(), 3);
  const aColTo = new THREE.BufferAttribute(forms[0].C.slice(), 3);
  geo.setAttribute("position", aFrom);
  geo.setAttribute("aTo", aTo);
  geo.setAttribute("aColFrom", aColFrom);
  geo.setAttribute("aColTo", aColTo);
  geo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 4));

  const U = {
    uTime: { value: 0 }, uMix: { value: reducedMotion ? 1 : 0 }, uPR: { value: pr }, uSize: { value: low ? 4.4 : 3.6 },
    uFlapFrom: { value: 0 }, uFlapTo: { value: 0 }, uSpinFrom: { value: 0 }, uSpinTo: { value: 0 },
    uMouse: { value: new THREE.Vector3(99, 99, 0) }, uMouseF: { value: 0 }, uScatter: { value: 1 }, uAlpha: { value: low ? 0.95 : 0.8 },
  };
  const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  group.add(points);

  // drifting pollen / fireflies around the whole hero
  const DUST = low ? 220 : 480;
  const dp = new Float32Array(DUST * 3), ds = new Float32Array(DUST * 4);
  for (let i = 0; i < DUST; i++) {
    dp[i * 3] = (rand() - 0.5) * 26; dp[i * 3 + 1] = (rand() - 0.5) * 14; dp[i * 3 + 2] = (rand() - 0.5) * 8 - 1;
    ds[i * 4] = rand(); ds[i * 4 + 1] = rand(); ds[i * 4 + 2] = rand(); ds[i * 4 + 3] = rand();
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dp, 3));
  dustGeo.setAttribute("aSeed", new THREE.BufferAttribute(ds, 4));
  const dustMat = new THREE.ShaderMaterial({ vertexShader: dustVert, fragmentShader: dustFrag, uniforms: { uTime: U.uTime, uPR: U.uPR }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  scene.add(dust);

  /* ---- framing: form on the right on wide screens, above the text on phones ---- */
  let progress = 0;
  const base = new THREE.Vector3();
  function frame() {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const vh = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), vw = vh * camera.aspect;
    let s;
    if (camera.aspect >= 1.05) {
      base.set(vw * 0.22, vh * 0.05, 0);
      s = Math.min((vh * 0.32) / 2.9, (vw * 0.2) / 2.9);
    } else {
      base.set(0, vh * 0.23, 0);
      s = Math.min((vw * 0.38) / 2.9, (vh * 0.15) / 2.9);
    }
    group.position.copy(base);
    group.scale.setScalar(s);
  }
  frame();

  /* ---- morph state ---- */
  let current = -1, target = 0, morphStart = performance.now(), holdUntil = Infinity, pending = null, morphing = !reducedMotion;
  let userPausedUntil = 0;
  const isFlap = (i) => (FORMS[i] === "butterfly" ? 1 : 0);
  const spinOf = (i, t) => (FORMS[i] === "earth" ? t * 0.18 : 0);

  function setTarget(i) {
    aTo.array.set(forms[i].P); aTo.needsUpdate = true;
    aColTo.array.set(forms[i].C); aColTo.needsUpdate = true;
    target = i;
    U.uMix.value = 0;
    morphStart = performance.now();
    morphing = true;
    onChange?.(i);
  }
  function settle() {
    // the finished form becomes the new starting point
    aFrom.array.set(forms[target].P); aFrom.needsUpdate = true;
    aColFrom.array.set(forms[target].C); aColFrom.needsUpdate = true;
    current = target;
    U.uMix.value = 0;
    morphing = false;
    holdUntil = performance.now() + HOLD;
    if (pending !== null && pending !== current) { const p = pending; pending = null; goTo(p); } else pending = null;
  }
  function goTo(i, user = false) {
    i = ((i % FORMS.length) + FORMS.length) % FORMS.length;
    if (user) userPausedUntil = performance.now() + 14000;
    if (reducedMotion) {
      aFrom.array.set(forms[i].P); aFrom.needsUpdate = true; aTo.array.set(forms[i].P); aTo.needsUpdate = true;
      aColFrom.array.set(forms[i].C); aColFrom.needsUpdate = true; aColTo.array.set(forms[i].C); aColTo.needsUpdate = true;
      current = target = i; U.uMix.value = 1; U.uFlapFrom.value = U.uFlapTo.value = 0;
      onChange?.(i); renderOnce(); return;
    }
    if (morphing) { pending = i; return; }
    if (i === current) return;
    setTarget(i);
  }

  /* ---- pointer ---- */
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();
  const ndc = new THREE.Vector2(9, 9);
  let lastMove = 0, mouseF = 0;
  function updateMouse() {
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, hit)) U.uMouse.value.copy(group.worldToLocal(hit.clone()));
  }

  /* ---- loop ---- */
  let raf = 0;
  const t0 = performance.now();
  function renderOnce() {
    camera.position.y = progress * 1.2;
    camera.position.z = 11 + progress * 3;
    camera.lookAt(0, progress * 0.6, 0);
    renderer.render(scene, camera);
  }
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const t = (now - t0) / 1000;
    U.uTime.value = t;

    if (morphing) {
      const m = Math.min((now - morphStart) / MORPH, 1);
      U.uMix.value = m;
      U.uScatter.value = current === -1 ? 0.6 : 1;
      if (m >= 1) settle();
    } else if (now > holdUntil && now > userPausedUntil) {
      goTo(current + 1);
    }
    const m = U.uMix.value;
    U.uFlapFrom.value = current >= 0 ? isFlap(current) : 0;
    U.uFlapTo.value = isFlap(target);
    U.uSpinFrom.value = current >= 0 ? spinOf(current, t) : 0;
    U.uSpinTo.value = spinOf(target, t);

    // gentle sway of the whole form, plus pointer parallax
    const px = Math.abs(ndc.x) <= 1 ? ndc.x : 0;
    group.rotation.y = Math.sin(t * 0.25) * 0.32 + px * 0.12;
    group.rotation.x = Math.sin(t * 0.18) * 0.06;
    dust.rotation.y = t * 0.01;

    const active = now - lastMove < 1800;
    mouseF += ((active ? 1 : 0) - mouseF) * 0.06;
    U.uMouseF.value = mouseF * (m > 0.05 && m < 0.95 ? 0.4 : 1);
    if (active) updateMouse();
    renderOnce();
  }
  function start() { if (!raf && !reducedMotion) raf = requestAnimationFrame(tick); }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  if (reducedMotion) goTo(0); else start();

  const onResize = () => { frame(); if (reducedMotion) renderOnce(); };
  window.addEventListener("resize", onResize);

  return {
    count: N,
    goTo: (i) => goTo(i, true),
    next: () => goTo((pending ?? (morphing ? target : current)) + 1, true),
    setPointer(x, y) { ndc.set(x, y); lastMove = performance.now(); },
    setProgress(p) { progress = p; if (reducedMotion) renderOnce(); },
    setActive(on) { if (on) start(); else stop(); },
    dispose() {
      stop();
      window.removeEventListener("resize", onResize);
      geo.dispose(); mat.dispose(); dustGeo.dispose(); dustMat.dispose();
      renderer.dispose();
    },
  };
}
