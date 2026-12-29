import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { contactShadow } from './contact';
import { buildDesk } from './objects';

const HOME = { pos: new THREE.Vector3(0, 4.7, 13), look: new THREE.Vector3(0, 1.42, 0) };
// a few things sit behind others, so look at those from higher up
const TILT = { cat: [-0.3, 0.75], work: [-0.1, 0.6], research: [0, 0.5], robot: [-0.15, 0.45], steamer: [0, 0.55], sign: [-0.1, 0.12], freedom: [-0.1, 0], camera: [-0.45, 0.5] };
const ease = t => 1 - Math.pow(1 - t, 4);

export function createDesk(canvas, { onHover, onPick, onReady, onFrame, night, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(); const pm = new THREE.PMREMGenerator(renderer); let env = pm.fromScene(new RoomEnvironment(), 0.04); scene.environment = env.texture;
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const sun = new THREE.DirectionalLight('#fff1e6', 2.1); sun.position.set(4.5, 8, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 6, bottom: -4, near: 1, far: 24 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
  const fill = new THREE.HemisphereLight('#ffe3ec', '#c9779a', 0.7); scene.add(sun, fill);
  let dead = false, dirty = true, pending = 4, shown = false; const loader = new THREE.TextureLoader();
  const loaded = () => { dirty = true; pending--; kick(); };
  const desk = buildDesk(loader, loaded); scene.add(desk.root);
  // reflections and soft light from a photo of a real room (CC0, Poly Haven)
  new EXRLoader().load('/desk/room.exr', t => { if (dead) return; t.mapping = THREE.EquirectangularReflectionMapping; const e = pm.fromEquirectangular(t); env.dispose(); env = e; scene.environment = e.texture; scene.environmentRotation.y = 2.2; t.dispose(); pm.dispose(); loaded(); }, undefined, loaded);
  const contact = contactShadow(renderer, scene, desk.root); const items = desk.items; const list = Object.values(items);

  let w = 1, h = 1, homeDist = 1, running = false, raf = 0, hovered = null, focus = null;
  const cur = { pos: HOME.pos.clone(), look: HOME.look.clone() }, from = { pos: new THREE.Vector3(), look: new THREE.Vector3() }, to = { pos: HOME.pos.clone(), look: HOME.look.clone() };
  let k = 1; const pointer = new THREE.Vector2(0, 0), drift = new THREE.Vector2(0, 0), ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function homePos() { const dir = HOME.pos.clone().sub(HOME.look); return HOME.look.clone().add(dir.multiplyScalar(homeDist)); }
  function resize() {
    const r = canvas.parentElement.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const vfov = THREE.MathUtils.degToRad(cam.fov) / 2, need = Math.max(3.12 / Math.tan(vfov), 5.0 / (Math.tan(vfov) * cam.aspect) + 1.2);
    homeDist = need / HOME.pos.distanceTo(HOME.look);
    if (!focus) { to.pos.copy(homePos()); to.look.copy(HOME.look); if (k >= 1) { cur.pos.copy(to.pos); cur.look.copy(to.look); } } else aim(focus);
    dirty = true; kick();
  }
  function aim(id) {
    const it = items[id]; const wide = w > 760; const vt = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const r = Math.max(it.size.y, it.size.x / Math.min(cam.aspect, 1.5), 0.9); const d = (r * (wide ? 0.82 : 1.15)) / vt;
    const dir = new THREE.Vector3((wide ? 0.18 : 0.08) + (TILT[id]?.[0] || 0), TILT[id]?.[1] ?? 0.34, 1).normalize();
    // leave room for the caption card: on the right on wide screens, underneath on phones
    const off = wide ? new THREE.Vector3(d * vt * cam.aspect * 0.4, 0, 0) : new THREE.Vector3(0, -d * vt * 0.42, 0);
    to.look.copy(it.center).add(off); to.pos.copy(to.look).add(dir.multiplyScalar(d));
  }
  function go(id) { focus = id; from.pos.copy(cur.pos); from.look.copy(cur.look); if (id) aim(id); else { to.pos.copy(homePos()); to.look.copy(HOME.look); } k = reduced() ? 1 : 0; if (k === 1) { cur.pos.copy(to.pos); cur.look.copy(to.look); } dirty = true; kick(); }
  function pick(e) { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); return ray.intersectObjects(list.map(i => i.hit))[0]?.object.userData.id || null; }
  const v = new THREE.Vector3();
  function rect(id) { const { center: c, size: s } = items[id]; let a = 1e9, b = 1e9, x = -1e9, y = -1e9; for (let i = 0; i < 8; i++) { v.set(c.x + (i & 1 ? 1 : -1) * s.x / 2, c.y + (i & 2 ? 1 : -1) * s.y / 2, c.z + (i & 4 ? 1 : -1) * s.z / 2).project(cam); const px = (v.x + 1) / 2 * w, py = (1 - v.y) / 2 * h; a = Math.min(a, px); x = Math.max(x, px); b = Math.min(b, py); y = Math.max(y, py); } return { x: a, y: b, w: x - a, h: y - b }; }
  function setHover(id) { if (id === hovered) return; hovered = id; canvas.style.cursor = id ? 'pointer' : ''; onHover?.(id); dirty = true; kick(); }
  function setNight(on) { sun.intensity = on ? 0.3 : 2.9; sun.color.set(on ? '#a9a4ff' : '#fff1e6'); fill.intensity = on ? 0.25 : 0.5; scene.environmentIntensity = on ? 0.18 : 0.72; renderer.toneMappingExposure = on ? 1.15 : 1; desk.setNight(on); dirty = true; kick(); }

  let last = 0, clock = 0, idle = 0;
  function frame(now) {
    raf = 0; if (dead || !running) return; const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; clock += dt; let busy = false;
    if (k < 1) { k = Math.min(1, k + dt / 1.05); const e = ease(k); cur.pos.lerpVectors(from.pos, to.pos, e); cur.look.lerpVectors(from.look, to.look, e); busy = true; }
    const still = reduced(); const tx = still || focus ? 0 : pointer.x, ty = still || focus ? 0 : pointer.y; if (Math.abs(tx - drift.x) + Math.abs(ty - drift.y) > 0.002) { drift.x += (tx - drift.x) * 0.06; drift.y += (ty - drift.y) * 0.06; busy = true; }
    cam.position.copy(cur.pos); cam.position.x += drift.x * 1.5; cam.position.y -= drift.y * 0.6; cam.lookAt(cur.look);
    list.forEach(i => { const t = i.id === hovered || i.id === focus ? 1 : 0; if (Math.abs(t - i.hover) > 0.002) { i.hover += (t - i.hover) * (still ? 1 : 0.13); busy = true; } else i.hover = t; if (t && !still) busy = true; i.tick?.(still ? 0 : clock, i.hover); });
    const moving = busy || dirty; if (moving) renderer.shadowMap.needsUpdate = true;
    if (!still) busy = true; // the cat breathes and the dumplings steam, at half speed to save battery
    if (moving || (busy && ++idle % 2)) { dirty = false; renderer.render(scene, cam); cam.updateMatrixWorld(); const t = focus || hovered; onFrame?.(t ? rect(t) : null); if (!shown && pending <= 0) { shown = true; onReady?.(); } } // swap out the still picture only once the desk is drawn
    if (busy) kick();
  }
  function kick() { if (!raf && running && !dead) raf = requestAnimationFrame(frame); }
  const move = e => { if (e.pointerType === 'touch') return; const r = canvas.getBoundingClientRect(); pointer.set((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); if (!focus) setHover(pick(e)); kick(); };
  const leave = () => { pointer.set(0, 0); if (!focus) setHover(null); kick(); };
  let down = null; const pd = e => { down = [e.clientX, e.clientY]; }; const click = e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 10) return; const id = pick(e); if (id) onPick?.(id); else if (focus) onPick?.(null); };
  canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerleave', leave); canvas.addEventListener('pointerdown', pd); canvas.addEventListener('click', click);
  const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement);
  const io = new IntersectionObserver(([e]) => { running = e.isIntersecting && !document.hidden; last = performance.now(); kick(); }); io.observe(canvas);
  const vis = () => { running = !document.hidden; last = performance.now(); kick(); }; document.addEventListener('visibilitychange', vis);
  setNight(night); resize();
  return { go, setHover, setNight, dispose() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave); canvas.removeEventListener('pointerdown', pd); canvas.removeEventListener('click', click); scene.traverse(o => { o.geometry?.dispose(); }); contact.dispose(); env.dispose(); renderer.dispose(); } };
}
