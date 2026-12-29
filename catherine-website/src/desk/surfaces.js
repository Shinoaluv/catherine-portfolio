import * as THREE from 'three';

// Surface textures (wood grain, cardboard, leather, foil...) painted in code, so there is nothing to download.
const lerp = (a, b, t) => a + (b - a) * t;
function rng(seed) { let s = seed; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
function noise2(size, seed) {
  const r = rng(seed), g = new Float32Array(size * size).map(() => r()); const at = (x, y) => g[(((y % size) + size) % size) * size + (((x % size) + size) % size)];
  return (x, y) => { const xi = Math.floor(x), yi = Math.floor(y); let u = x - xi, v = y - yi; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(at(xi, yi), at(xi + 1, yi), u), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), u), v); };
}
const n1 = noise2(64, 7), n2 = noise2(64, 91);
export const fbm = (x, y, o = 4, n = n1) => { let a = 0.5, s = 0, t = 0; for (let i = 0; i < o; i++) { s += a * n(x, y); t += a; x *= 2; y *= 2; a *= 0.5; } return s / t; };
const hex = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };

export function paint(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function pixels(w, h, f, srgb) {
  return paint(w, h, x => { const d = x.createImageData(w, h); for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) { const v = f(i, j); d.data[k] = v[0] ?? v; d.data[k + 1] = v[1] ?? v; d.data[k + 2] = v[2] ?? v; d.data[k + 3] = 255; } x.putImageData(d, 0, 0); }, srgb);
}
const wrap = (t, x, y) => { t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(x, y); return t; };
const once = {}; const memo = (k, f) => (once[k] ??= f());

const grain = (i, j) => { const y = j / 16, x = i / 128; const bend = fbm(x * 0.7, y * 0.3, 3) * 4; const ring = Math.abs(((y * 0.55 + bend) % 1) * 2 - 1); return ring * 0.3 + fbm(x * 3, j / 1.6, 3, n2) * 0.7; };
export const wood = (light, dark, rx = 1, ry = 1) => { const a = hex(light), b = hex(dark); return wrap(pixels(768, 384, (i, j) => { const g = Math.pow(grain(i, j), 1.4); return a.map((v, k) => lerp(v, b[k], g * 0.8)); }, true), rx, ry); };
export const woodBump = (rx = 1, ry = 1) => wrap(pixels(768, 384, (i, j) => 255 - grain(i, j) * 150, false), rx, ry);
export const speckle = () => memo('speckle', () => wrap(pixels(256, 256, (i, j) => 110 + fbm(i / 4, j / 4, 4) * 130, false), 3, 3));
export const plaster = () => memo('plaster', () => wrap(pixels(512, 512, (i, j) => 60 + fbm(i / 16, j / 16, 5) * 190, false), 3, 1.5));
export const leather = () => memo('leather', () => wrap(pixels(512, 512, (i, j) => { let d1 = 9, d2 = 9; const s = 16, x = i / s, y = j / s, xi = Math.floor(x), yi = Math.floor(y); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const px = (xi + a + 32) % 32, py = (yi + b + 32) % 32; const dx = xi + a + n1(px, py) - x, dy = yi + b + n2(px, py) - y, d = Math.hypot(dx, dy); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } return 90 + Math.min(1, (d2 - d1) * 2.6) * 160; }, false), 5, 3));
export const card = () => memo('card', () => pixels(512, 512, (i, j) => { const f = fbm(i / 2, j / 9, 3) * 0.6 + fbm(i / 60, j / 60, 3, n2) * 0.4, l = Math.sin(j * 0.55) * 3; return [lerp(176, 214, f) + l, lerp(131, 168, f) + l, lerp(88, 122, f) + l]; }, true));
export const cardBump = () => memo('cardb', () => pixels(512, 512, (i, j) => 128 + Math.sin(j * 0.55) * 26 + fbm(i / 3, j / 3, 2) * 60, false));
export const brushed = () => memo('brushed', () => wrap(pixels(256, 256, (i, j) => 120 + fbm(i / 60, j / 1.2, 3) * 120, false), 2, 2));
export const mesh = () => memo('mesh', () => wrap(paint(128, 128, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineWidth = 7; for (let i = -8; i < 17; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16 + 128, 128); x.stroke(); x.beginPath(); x.moveTo(i * 16, 128); x.lineTo(i * 16 + 128, 0); x.stroke(); } }, false), 5, 3));
export const crinkle = () => memo('crinkle', () => pixels(512, 512, (i, j) => { const x = i / 70 + fbm(i / 40, j / 40, 2) * 2.4, y = j / 60 + fbm(i / 50, j / 50, 2, n2) * 2.4; const a = Math.abs(fbm(x, y, 3) - 0.5), b = Math.abs(fbm(y * 1.4 + 9, x, 3, n2) - 0.5); return 255 * Math.min(1, Math.pow(Math.min(a, b) * 7, 0.6)); }, false));
export const pleats = n => memo('pl' + n, () => paint(1024, 8, (x, w, h) => { for (let i = 0; i < w; i++) { const v = 128 + 120 * Math.sin((i / w) * n * Math.PI * 2); x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(i, 0, 1, h); } }, false));
export const marble = () => memo('marble', () => pixels(256, 256, (i, j) => { const v = Math.pow(1 - Math.abs(Math.sin((i + j) / 44 + fbm(i / 26, j / 26, 5) * 9)), 7); return [lerp(250, 196, v), lerp(240, 168, v), lerp(240, 180, v)]; }, true));
export const bambooWeave = () => memo('weave', () => wrap(paint(256, 256, (x, w) => { const s = 32; for (let a = 0; a < w / s; a++) for (let b = 0; b < w / s; b++) { const over = (a + b) % 2; const g = over ? x.createLinearGradient(a * s, 0, a * s + s, 0) : x.createLinearGradient(0, b * s, 0, b * s + s); g.addColorStop(0, '#8d6433'); g.addColorStop(0.12, '#dcb478'); g.addColorStop(0.5, '#efcf98'); g.addColorStop(0.88, '#d3a869'); g.addColorStop(1, '#80582b'); x.fillStyle = g; x.fillRect(a * s, b * s, s, s); } }), 2, 2));

// Turns a distance function into a smooth mesh (surface nets). Used for the cat, so it has no seams between body parts.
export function sculpt(sdf, min, max, n) {
  const size = max.map((v, i) => v - min[i]), step = Math.max(...size) / n, d = size.map(s => Math.ceil(s / step) + 1);
  const at = (i, j, k) => (k * d[1] + j) * d[0] + i, val = new Float32Array(d[0] * d[1] * d[2]);
  for (let k = 0; k < d[2]; k++) for (let j = 0; j < d[1]; j++) for (let i = 0; i < d[0]; i++) val[at(i, j, k)] = sdf(min[0] + i * step, min[1] + j * step, min[2] + k * step);
  const id = new Int32Array(val.length).fill(-1), pos = [], idx = [];
  for (let k = 0; k < d[2] - 1; k++) for (let j = 0; j < d[1] - 1; j++) for (let i = 0; i < d[0] - 1; i++) {
    let x = 0, y = 0, z = 0, c = 0; const v = q => val[at(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))];
    for (let q = 0; q < 8; q++) for (const b of [1, 2, 4]) { if (q & b) continue; const a = v(q), e = v(q | b); if ((a < 0) === (e < 0)) continue; const t = a / (a - e); x += (q & 1) + (b === 1 ? t : 0); y += ((q >> 1) & 1) + (b === 2 ? t : 0); z += (q >> 2) + (b === 4 ? t : 0); c++; }
    if (c) { id[at(i, j, k)] = pos.length / 3; pos.push(min[0] + (i + x / c) * step, min[1] + (j + y / c) * step, min[2] + (k + z / c) * step); }
  }
  const quad = (a, b, c, e, flip) => { if (a < 0 || b < 0 || c < 0 || e < 0) return; if (flip) idx.push(a, c, b, a, e, c); else idx.push(a, b, c, a, c, e); };
  for (let k = 1; k < d[2] - 1; k++) for (let j = 1; j < d[1] - 1; j++) for (let i = 1; i < d[0] - 1; i++) {
    const s = val[at(i, j, k)] < 0; const f = (a, b, c) => id[at(a, b, c)];
    if (s !== val[at(i + 1, j, k)] < 0) quad(f(i, j - 1, k - 1), f(i, j, k - 1), f(i, j, k), f(i, j - 1, k), !s);
    if (s !== val[at(i, j + 1, k)] < 0) quad(f(i - 1, j, k - 1), f(i - 1, j, k), f(i, j, k), f(i, j, k - 1), !s);
    if (s !== val[at(i, j, k + 1)] < 0) quad(f(i - 1, j - 1, k), f(i, j - 1, k), f(i, j, k), f(i - 1, j, k), !s);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const nor = new Float32Array(pos.length), e = step * 0.6; for (let i = 0; i < pos.length; i += 3) { const [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]]; const v = [sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)], l = Math.hypot(...v) || 1; nor[i] = v[0] / l; nor[i + 1] = v[1] / l; nor[i + 2] = v[2] / l; }
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); return g;
}
export const smin = (a, b, k) => { const h = Math.max(0, Math.min(1, 0.5 + 0.5 * (b - a) / k)); return lerp(b, a, h) - k * h * (1 - h); };
export const ell = (x, y, z, c, r) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], e = (z - c[2]) / r[2]; const k0 = Math.hypot(a, b, e), k1 = Math.hypot(a / r[0], b / r[1], e / r[2]); return k1 ? k0 * (k0 - 1) / k1 : -Math.min(...r); };
export const cap = (x, y, z, a, b, r1, r2 = r1) => { const ba = b.map((v, i) => v - a[i]), pa = [x - a[0], y - a[1], z - a[2]]; const t = Math.max(0, Math.min(1, (pa[0] * ba[0] + pa[1] * ba[1] + pa[2] * ba[2]) / (ba[0] ** 2 + ba[1] ** 2 + ba[2] ** 2))); return Math.hypot(pa[0] - ba[0] * t, pa[1] - ba[1] * t, pa[2] - ba[2] * t) - lerp(r1, r2, t); };

// Fur: thin layers stacked over the skin, each keeping only the strands that reach that height.
const furMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
furMat.onBeforeCompile = s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float shell; attribute vec3 skin; varying float vS; varying vec3 vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS = shell; vK = skin;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vS; varying vec3 vK;
float h31(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }`).replace('#include <color_fragment>', `#include <color_fragment>
vec3 q = vK * 92.; vec3 c = floor(q); float h = h31(c); float r = length(fract(q) - .5);
if (vS > .01 && (h < vS || r > .78 * (1.05 - vS * .75))) discard;
diffuseColor.rgb *= mix(.55, 1.08, vS) * (.9 + .2 * h31(c + 7.));`);
};
// floor is the height of the desk in the mesh's own coordinates, so hairs never sink into it.
export function fur(geo, colorAt, len, comb, layers = 15, floor = 0.004) {
  if (innerWidth < 760) layers = Math.round(layers * 0.65);
  const p = geo.attributes.position, n = geo.attributes.normal, ix = geo.index.array, N = p.count, P = [], K = [], S = [], C = [], R = [], I = []; const c = new THREE.Color();
  for (let l = 0; l < layers; l++) { const t = l / (layers - 1); for (let i = 0; i < N; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), nx = n.getX(i), ny = n.getY(i), nz = n.getZ(i), L = typeof len === 'function' ? len(x, y, z) : len, k = t * t * L * 0.9; P.push(x + nx * t * L + comb[0] * k, Math.max(floor, y + ny * t * L + comb[1] * k), z + nz * t * L + comb[2] * k); K.push(x, y, z); R.push(nx, ny, nz); S.push(t); colorAt(c, x, y, z); C.push(c.r, c.g, c.b); } for (let i = 0; i < ix.length; i++) I.push(ix[i] + l * N); }
  const g = new THREE.BufferGeometry(); const a = (k, v, s) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, s)); a('position', P, 3); a('normal', R, 3); a('color', C, 3); a('skin', K, 3); a('shell', S, 1); g.setIndex(I);
  const m = new THREE.Mesh(g, furMat); m.receiveShadow = true;
  const skin = new THREE.Mesh(geo, furMat.shadowSkin ??= new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); skin.castShadow = true; m.add(skin); return m;
}
