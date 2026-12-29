import * as THREE from 'three';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as T from './surfaces';

// The drink on the About page: a glass whose layers, ice, bubbles, and topping change with the order.
const rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const H = 1.5, R = y => 0.4 + y / H * 0.11, { sin, cos, PI } = Math;
const BASE = { Espresso: '#2b1007', 'Cold brew': '#4a2110', 'Energy drink': '#ff7a1c' };
const MIX = { Milk: '#e9cdae', 'Coconut milk': '#fbf3e6', 'Sparkling water': null };
const FOAM = { 'Strawberry foam': '#f4a0bb', 'Cheese foam': '#fff0cc' };

export function createDrink(canvas, { reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer); let env = pm.fromScene(new RoomEnvironment(), 0.04), dead = false; scene.environment = env.texture; scene.environmentIntensity = 0.95;
  new EXRLoader().load('/desk/room.exr', t => { if (dead) return; t.mapping = THREE.EquirectangularReflectionMapping; const e = pm.fromEquirectangular(t); env.dispose(); env = e; scene.environment = e.texture; t.dispose(); kick(); });
  const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 30); cam.position.set(0, 2.05, 5.5); cam.lookAt(0, 0.93, 0); const sun = new THREE.DirectionalLight('#fff1e6', 2.4); sun.position.set(2.5, 4.5, 3); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -1.6, right: 1.6, top: 2, bottom: -1.2, far: 12 }); sun.shadow.normalBias = 0.02; sun.shadow.radius = 6; scene.add(sun);
  const g = new THREE.Group(); scene.add(g); const add = (geo, m, x = 0, y = 0, z = 0, p = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; p.add(o); return o; };
  const phys = (color, roughness, o) => new THREE.MeshPhysicalMaterial({ color, roughness, ...o }); const lathe = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 96);
  const coaster = add(lathe([[0, 0], [0.72, 0], [0.74, 0.015], [0.74, 0.045], [0.72, 0.06], [0, 0.06]]), phys('#ffffff', 0.5, { map: T.wood('#d2a070', '#93613a', 1, 1), clearcoat: 0.3 }), 0, -0.065, 0, scene); void coaster;
  const u = { a: { value: new THREE.Color(BASE.Espresso) }, b: { value: new THREE.Color(MIX.Milk) }, syrup: { value: 0 }, gold: { value: 0 }, swirl: { value: 1 }, time: { value: 0 } };
  const liquid = phys('#ffffff', 0.18, { clearcoat: 0.7, clearcoatRoughness: 0.05 }); liquid.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vO; uniform vec3 a, b; uniform float syrup, gold, swirl, time;
float h3(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fb(vec3 p){ return vn(p)*.55 + vn(p*2.1+7.)*.28 + vn(p*4.3+3.)*.17; }`).replace('#include <color_fragment>', `#include <color_fragment>
vec3 q = vO * vec3(3.2, 2., 3.2); q += (vec3(fb(q + time*.05), fb(q + 5.), fb(q + 9.)) - .5) * 2.4;
float k = smoothstep(.22, .84, vO.y / 1.12 + (fb(q) - .5) * (.7 + swirl * .9));
vec3 col = mix(a, b, k); col = mix(col, vec3(.85, .5, .08), gold * smoothstep(.42, .0, vO.y + (fb(q) - .5) * .3) * .8);
float an = atan(vO.z, vO.x); float st = smoothstep(.5, .66, vn(vec3(cos(an) * 4.5, vO.y * .8, sin(an) * 4.5)) * .75 + fb(q * 1.2) * .3); col = mix(col, vec3(.085, .025, .008), syrup * st * smoothstep(1.25, .1, vO.y) * .95);
diffuseColor.rgb = col;`); };
  add(lathe([[0, 0.07], [R(0) - 0.07, 0.07], [R(0.1) - 0.032, 0.1], [R(0.6) - 0.032, 0.6], [R(1.12) - 0.032, 1.12], [0, 1.12]]), liquid);
  const glass = phys('#ffffff', 0.02, { transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 2 }); add(lathe([[0, 0.0], [R(0) - 0.03, 0], [R(0), 0.03], [R(H), H], [R(H) - 0.012, H + 0.012], [R(H) - 0.026, H], [R(0.1) - 0.028, 0.1], [R(0) - 0.07, 0.065], [0, 0.065]]), glass).renderOrder = 3;
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), phys('#ffffff', 0.02, { transparent: true, opacity: 0.4, clearcoat: 1, envMapIntensity: 2 }), 170), d = new THREE.Object3D(); for (let i = 0; i < 170; i++) { const a = i * 2.39996, y = 0.08 + rnd(i) * 1.0, s = 0.005 + rnd(i + 500) ** 3 * 0.014; d.position.set(cos(a) * R(y), y, sin(a) * R(y)); d.rotation.set(0, -a, 0); d.scale.set(s * 0.5, s * 1.3, s); d.updateMatrix(); drops.setMatrixAt(i, d.matrix); } drops.renderOrder = 4; g.add(drops);
  const iceM = phys('#ffffff', 0.06, { transparent: true, opacity: 0.62, clearcoat: 1, envMapIntensity: 2.2, bumpMap: T.crinkle(), bumpScale: 0.5 }), ice = new THREE.Group(); g.add(ice); [[-0.2, 1.14, 0.14, 0.4], [0.17, 1.15, 0.2, 1.2], [0.05, 1.13, -0.22, 2.1], [-0.24, 1.12, -0.16, 0.9], [0.27, 1.12, -0.06, 2.6]].forEach(([x, y, z, a]) => { const o = add(new RoundedBoxGeometry(0.24, 0.22, 0.24, 3, 0.035), iceM, x, y, z, ice); o.rotation.set(a * 0.5, a, a * 0.3); });
  const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), phys('#ffffff', 0.05, { transparent: true, opacity: 0.55, clearcoat: 1 }), 90); g.add(bubbles);
  // toppings
  const foamM = phys('#fff0cc', 0.62, { sheen: 0.6, sheenColor: '#ffffff', bumpMap: T.speckle(), bumpScale: 0.35 }), foamG = lathe([[R(1.0) - 0.03, 1.0], [R(1.1) - 0.029, 1.1], [R(1.2) - 0.029, 1.2], [R(1.33) - 0.029, 1.33], [0.44, 1.385], [0.36, 1.405], [0.27, 1.4], [0.18, 1.42], [0.09, 1.415], [0.02, 1.45], [0, 1.45]]), fp = foamG.attributes.position; for (let i = 0; i < fp.count; i++) { const x = fp.getX(i), y = fp.getY(i), z = fp.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z); if (y < 1.05) { const n = T.fbm(cos(a) * 2.2 + 9, sin(a) * 2.2 + 9, 3); const yy = 1.12 - Math.pow(n, 2.2) * 1.15; const rr = R(yy) - 0.029; fp.setXYZ(i, cos(a) * rr, yy, sin(a) * rr); } else if (y > 1.34) fp.setY(i, y + sin(a * 2 + r * 17) * 0.017 * (r / 0.44) + (T.fbm(x * 6 + 20, z * 6 + 20, 2) - 0.5) * 0.02); } foamG.computeVertexNormals(); const foam = add(foamG, foamM);
  const bits = (n, geo, m, place) => { const o = new THREE.InstancedMesh(geo, m, n); for (let i = 0; i < n; i++) { const a = i * 2.39996, q = Math.sqrt((i + 0.5) / n) * 0.38; d.position.set(cos(a) * q, 0, sin(a) * q); d.rotation.set(i, i * 2, i * 3); d.scale.setScalar(1); place(d, i, q, a); d.updateMatrix(); o.setMatrixAt(i, d.matrix); } o.castShadow = true; g.add(o); return o; };
  const salt = bits(46, new THREE.BoxGeometry(0.014, 0.012, 0.014), phys('#d98f3c', 0.5, {}), (o, i) => { o.position.y = 1.415; o.scale.setScalar(0.5 + (i * 0.37 % 1)); });
  const berry = bits(22, new THREE.DodecahedronGeometry(0.032, 1), phys('#cf1f3f', 0.25, { clearcoat: 1 }), (o, i) => { o.position.y = 1.42; o.scale.set(1, 0.6, 0.6 + (i * 0.37 % 1) * 0.7); });
  const petal = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * PI * 2, r = 0.012 + 0.026 * Math.abs(cos(a * 2)); petal[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } const flowers = bits(70, new THREE.ShapeGeometry(petal, 2), phys('#f5a81c', 0.6, { side: THREE.DoubleSide }), (o, i, q, a) => { const y = 1.13 + (i % 5) * 0.004; if (i % 3 === 0) { const h = 0.25 + rnd(i) * 0.8; o.position.set(cos(a) * (R(h) - 0.026), h, sin(a) * (R(h) - 0.026)); o.rotation.set(0, PI / 2 - a, i); } else { o.position.y = y + 0.012; o.position.x *= 1.1; o.position.z *= 1.1; o.rotation.set(-PI / 2 + sin(i) * 0.3, 0, i); } });
  const pearls = bits(34, new THREE.SphereGeometry(0.062, 20, 14), phys('#1c0b06', 0.12, { clearcoat: 1 }), (o, i, q, a) => { const h = 0.13 + (i / 34 | 0) * 0.1 + (i % 3) * 0.075; o.position.set(cos(a) * (R(h) - 0.075), h, sin(a) * (R(h) - 0.075)); });
  const straw = new THREE.Group(); straw.position.set(0.12, 0.2, -0.1); straw.rotation.set(-0.1, 0, -0.17); g.add(straw); add(new THREE.CylinderGeometry(0.047, 0.047, 1.7, 28, 1, true), phys('#d8326f', 0.22, { clearcoat: 1, side: THREE.DoubleSide }), 0, 0.85, 0, straw);

  const tb = new THREE.Color(BASE.Espresso), tm = new THREE.Color(MIX.Milk); let syr = 0, gol = 0, pop = 1, fizz = false, rot = 0.3, vel = 0, drag = null, on = false, raf = 0, last = 0, clock = 0;
  function set({ base, mix, top }) {
    tb.set(BASE[base]); if (MIX[mix]) tm.set(MIX[mix]); else tm.copy(tb).lerp(new THREE.Color(base === 'Energy drink' ? '#ffd9a8' : '#a9694a'), 0.7); if (base === 'Energy drink' && MIX[mix]) tm.lerp(tb, 0.22); if (base !== 'Energy drink' && MIX[mix]) tm.lerp(tb, 0.1);
    syr = top === 'Brown sugar' ? 1 : 0; gol = top === 'Osmanthus' ? 1 : 0; fizz = mix === 'Sparkling water' || base === 'Energy drink'; foam.visible = !!FOAM[top]; if (FOAM[top]) foamM.color.set(FOAM[top]); salt.visible = top === 'Cheese foam'; berry.visible = top === 'Strawberry foam'; flowers.visible = top === 'Osmanthus'; pearls.visible = top === 'Brown sugar'; ice.visible = !foam.visible; bubbles.visible = fizz; pop = 0; u.swirl.value = reduced() ? 0 : 1; if (reduced()) { u.a.value.copy(tb); u.b.value.copy(tm); u.syrup.value = syr; u.gold.value = gol; pop = 1; } kick();
  }
  function frame(now) {
    raf = 0; if (dead || !on) return; const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; const still = reduced(); if (!still) clock += dt; const e = 1 - Math.exp(-dt * 4.5); u.a.value.lerp(tb, e); u.b.value.lerp(tm, e); u.syrup.value += (syr - u.syrup.value) * e; u.gold.value += (gol - u.gold.value) * e; u.swirl.value *= Math.exp(-dt * 1.4); u.time.value = clock; pop = Math.min(1, pop + dt * 2.2);
    const s = 1 - Math.pow(1 - pop, 3); [foam, salt, berry].forEach(o => { o.position.y = (1 - s) * 0.35; }); straw.rotation.z = -0.17 + sin(clock * 9) * 0.05 * (1 - pop);
    if (drag === null && !still) { vel *= 0.94; rot += vel + dt * 0.22; } g.rotation.y = rot;
    if (fizz) { for (let i = 0; i < 90; i++) { const a = i * 2.39996, h = 0.12 + ((rnd(i) + clock * (0.1 + (i % 7) * 0.015)) % 1) * 0.98, r = R(h) - 0.03, q = 0.005 + (i % 5) * 0.0018; d.position.set(cos(a) * r, h, sin(a) * r); d.rotation.set(0, 0, 0); d.scale.setScalar(q); d.updateMatrix(); bubbles.setMatrixAt(i, d.matrix); } bubbles.instanceMatrix.needsUpdate = true; }
    renderer.render(scene, cam); if (!still) kick();
  }
  function kick() { if (!raf && on && !dead) raf = requestAnimationFrame(frame); }
  const size = () => { const r = canvas.parentElement.getBoundingClientRect(); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); kick(); };
  const pd = e => { drag = e.clientX; canvas.setPointerCapture(e.pointerId); }, mv = e => { if (drag === null) return; vel = (e.clientX - drag) * 0.01; rot += vel; drag = e.clientX; kick(); }, up = () => { drag = null; };
  canvas.addEventListener('pointerdown', pd); canvas.addEventListener('pointermove', mv); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  const ro = new ResizeObserver(size); ro.observe(canvas.parentElement); const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; last = performance.now(); kick(); }); io.observe(canvas); size();
  return { set, dispose() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); scene.traverse(o => o.geometry?.dispose()); env.dispose(); pm.dispose(); renderer.dispose(); } };
}
