import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Everything on the desk is modelled here from simple shapes. No downloaded 3D files.
const C = {
  pink: '#f39ab8', hot: '#e0457b', blush: '#fbd3df', cream: '#fff4ec', plum: '#4a1f35', silver: '#d9dbe2',
  dark: '#33222c', wood: '#d79c78', gold: '#e9b44c', red: '#d8323c', teal: '#5bb5ae', orange: '#ff8a3d', bamboo: '#e2bd84', cat: '#5b3a46',
};
const cache = new Map();
export function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!cache.has(key)) cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...o }));
  return cache.get(key);
}
function mesh(geo, material, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geo, typeof material === 'string' ? mat(material) : material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
const box = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const cyl = (a, b, h, s = 40) => new THREE.CylinderGeometry(a, b, h, s);
const tube = (pts, r, seg = 40) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg, r, 12);

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const CJK = '"PingFang SC","Hiragino Sans GB","Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';

function laptop() {
  const g = new THREE.Group();
  mesh(box(2.3, 0.1, 1.5, 0.05), C.silver, 0, 0.05, 0, g);
  const keys = canvasTexture(512, 256, (x, w, h) => {
    x.fillStyle = '#c4c6cf'; x.fillRect(0, 0, w, h); x.fillStyle = '#fbeaf0';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) { x.beginPath(); x.roundRect(10 + c * 38, 10 + r * 48, 32, 40, 7); x.fill(); }
  });
  const k = mesh(new THREE.PlaneGeometry(1.95, 0.75), new THREE.MeshStandardMaterial({ map: keys, roughness: 0.7 }), 0, 0.103, -0.22, g); k.rotation.x = -Math.PI / 2; k.castShadow = false;
  const pad = mesh(new THREE.PlaneGeometry(0.7, 0.36), '#c4c6cf', 0, 0.103, 0.46, g); pad.rotation.x = -Math.PI / 2; pad.castShadow = false;
  const lid = new THREE.Group(); lid.position.set(0, 0.08, -0.72); lid.rotation.x = -0.24; g.add(lid);
  mesh(box(2.3, 1.5, 0.07, 0.035), C.silver, 0, 0.75, 0, lid);
  const screen = canvasTexture(1024, 656, (x, w, h) => {
    x.fillStyle = '#3a1428'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffd9e5'; x.font = '700 62px Onest Variable, sans-serif'; x.fillText('How AI reshapes', 60, 108); x.fillText('human roles', 60, 180);
    [['Entry', 'evaluation', 210], ['Mid-career', 'integration', 300], ['Senior', 'governance', 390]].forEach(([a, b, bh], i) => {
      const bx = 60 + i * 310; x.fillStyle = ['#f39ab8', '#e0457b', '#ff8a3d'][i];
      x.beginPath(); x.roundRect(bx, h - 20 - bh, 280, bh, [22, 22, 0, 0]); x.fill();
      x.fillStyle = '#2a0f1d'; x.font = '700 40px Onest Variable, sans-serif'; x.fillText(a, bx + 24, h - bh + 42); x.font = '500 34px Onest Variable, sans-serif'; x.fillText(b, bx + 24, h - bh + 88);
    });
  });
  const s = mesh(new THREE.PlaneGeometry(2.12, 1.34), new THREE.MeshBasicMaterial({ map: screen, toneMapped: false }), 0, 0.76, 0.037, lid); s.castShadow = false;
  return g;
}

function digicam() {
  const g = new THREE.Group();
  const silver = mat('#e4e5ea', { metalness: 0.55, roughness: 0.32 });
  mesh(box(1.5, 0.9, 0.36, 0.13), silver, 0, 0.45, 0, g);
  mesh(box(1.42, 0.16, 0.38, 0.06), C.pink, 0, 0.16, 0, g);
  const lens = new THREE.Group(); lens.position.set(0.26, 0.5, 0.17); g.add(lens);
  const ring = (r, d, z, m) => { const c = mesh(cyl(r, r, d), m, 0, 0, z, lens); c.rotation.x = Math.PI / 2; return c; };
  ring(0.36, 0.08, 0.02, mat('#c3c5ce', { metalness: 0.7, roughness: 0.25 }));
  const barrel = new THREE.Group(); lens.add(barrel);
  [[0.3, 0.2, 0.1, mat('#d5d7de', { metalness: 0.6, roughness: 0.3 })], [0.23, 0.18, 0.22, mat('#eceef2', { metalness: 0.5, roughness: 0.3 })]].forEach(a => { ring(...a); barrel.add(lens.children[lens.children.length - 1]); });
  ring(0.17, 0.02, 0.315, mat('#1a1420', { roughness: 0.1, metalness: 0.4 })); barrel.add(lens.children[lens.children.length - 1]);
  const gl = mesh(new THREE.SphereGeometry(0.13, 24, 16), mat('#5a3f86', { roughness: 0.05, metalness: 0.5 }), 0, 0, 0.29, barrel); gl.scale.z = 0.35;
  const flash = mesh(box(0.3, 0.14, 0.04, 0.03), new THREE.MeshStandardMaterial({ color: '#fffbe8', emissive: '#fff2c4', emissiveIntensity: 0.35, roughness: 0.3 }), -0.42, 0.72, 0.175, g);
  const btn = mesh(cyl(0.11, 0.11, 0.07), C.hot, -0.4, 0.92, 0, g);
  const strap = [[-0.75, 0.62, 0], [-1.0, 0.5, 0.1], [-1.08, 0.18, 0.3], [-0.95, 0.06, 0.55], [-0.6, 0.06, 0.68], [-0.25, 0.06, 0.6]];
  const curve = new THREE.CatmullRomCurve3(strap.map(p => new THREE.Vector3(...p)));
  const beads = new THREE.Group(); g.add(beads); g.userData.skip = beads;
  curve.getSpacedPoints(20).forEach((p, i) => mesh(new THREE.SphereGeometry(i % 5 === 0 ? 0.075 : 0.05, 14, 10), [C.hot, C.cream, C.teal, C.cream][i % 4], p.x, p.y, p.z, beads));
  g.userData.tick = (t, h) => { barrel.position.z = THREE.MathUtils.lerp(-0.12, 0.12, h); btn.position.y = 0.92 - 0.03 * h; flash.material.emissiveIntensity = 0.35 + h * (Math.sin(t * 9) > 0.92 ? 4 : 0.4); };
  return g;
}

function robot() {
  const g = new THREE.Group();
  const steel = mat('#c9ccd6', { metalness: 0.6, roughness: 0.35 });
  mesh(box(1.25, 0.2, 1.05, 0.05), steel, 0, 0.34, 0, g);
  mesh(box(1.05, 0.12, 0.85, 0.04), C.hot, 0, 0.48, 0, g);
  const wheels = [];
  [-0.7, 0.7].forEach(x => [-0.36, 0.36].forEach(z => {
    const w = new THREE.Group(); w.position.set(x, 0.24, z); g.add(w); wheels.push(w);
    const a = mesh(cyl(0.24, 0.24, 0.16, 28), C.dark, 0, 0, 0, w); a.rotation.z = Math.PI / 2;
    const b = mesh(cyl(0.12, 0.12, 0.18, 6), C.pink, 0, 0, 0, w); b.rotation.z = Math.PI / 2;
  }));
  [-0.42, 0.42].forEach(x => { mesh(box(0.12, 1.15, 0.12, 0.02), steel, x, 1.05, -0.28, g); for (let i = 0; i < 5; i++) mesh(cyl(0.028, 0.028, 0.13, 10), C.dark, x, 0.68 + i * 0.2, -0.28, g).rotation.x = Math.PI / 2; });
  mesh(box(0.96, 0.12, 0.12, 0.02), steel, 0, 1.6, -0.28, g);
  const arm = new THREE.Group(); arm.position.set(0, 1.35, -0.2); g.add(arm);
  [-0.28, 0.28].forEach(x => mesh(box(0.09, 0.1, 1.1, 0.03), C.orange, x, 0, 0.5, arm));
  mesh(box(0.7, 0.1, 0.1, 0.03), steel, 0, 0, 1.0, arm);
  const claw = [-1, 1].map(s => { const c = new THREE.Group(); c.position.set(s * 0.26, 0, 1.04); mesh(box(0.08, 0.13, 0.42, 0.03), C.dark, 0, 0, 0.18, c); arm.add(c); return c; });
  const ring = mesh(new THREE.TorusGeometry(0.2, 0.075, 14, 32), C.red, 0, 0, 1.32, arm); ring.rotation.x = Math.PI / 2;
  mesh(box(0.46, 0.3, 0.34, 0.05), C.dark, 0, 0.68, -0.05, g);
  [-0.1, 0.1].forEach(x => mesh(new THREE.SphereGeometry(0.045, 14, 10), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#ffd0e0', emissiveIntensity: 0.9 }), x, 0.71, 0.13, g));
  g.userData.tick = (t, h) => { arm.rotation.x = 0.28 - h * (0.55 + Math.sin(t * 3) * 0.12); claw.forEach((c, i) => { c.rotation.y = (i ? -1 : 1) * 0.12; }); wheels.forEach(w => { w.rotation.x += 0.08 * h; }); };
  return g;
}

function carePackage() {
  const g = new THREE.Group();
  mesh(box(1.4, 0.82, 1.05, 0.05), C.pink, 0, 0.41, 0, g);
  mesh(box(1.26, 0.02, 0.92, 0.01), C.plum, 0, 0.83, 0, g);
  const label = canvasTexture(512, 300, (x, w, h) => {
    x.fillStyle = '#fff4ec'; x.fillRect(0, 0, w, h); x.fillStyle = '#4a1f35'; x.font = '700 54px Onest Variable, sans-serif'; x.fillText('Sound of', 36, 90); x.fillText('the Future', 36, 152);
    x.strokeStyle = '#e0457b'; x.lineWidth = 15; x.lineCap = 'round';
    [26, 60, 100, 48, 84, 30, 66, 100, 40, 22].forEach((a, i) => { x.beginPath(); x.moveTo(48 + i * 46, 236 - a / 2.4); x.lineTo(48 + i * 46, 236 + a / 2.4); x.stroke(); });
  });
  const l = mesh(new THREE.PlaneGeometry(1.06, 0.62), new THREE.MeshStandardMaterial({ map: label, roughness: 0.8 }), 0, 0.4, 0.528, g); l.castShadow = false;
  const flaps = [-1, 1].map(s => { const f = new THREE.Group(); f.position.set(s * 0.68, 0.82, 0); mesh(box(0.6, 0.035, 1.03, 0.015), C.blush, s * 0.3, 0, 0, f); g.add(f); return [f, s]; });
  const heart = new THREE.Shape(); heart.moveTo(0, -0.2); heart.bezierCurveTo(-0.42, 0.08, -0.2, 0.36, 0, 0.16); heart.bezierCurveTo(0.2, 0.36, 0.42, 0.08, 0, -0.2);
  const hm = mesh(new THREE.ExtrudeGeometry(heart, { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 }), C.hot, 0.28, 1.0, 0.0, g);
  const phones = new THREE.Group(); phones.position.set(-0.24, 0.92, 0); g.add(phones);
  const band = mesh(new THREE.TorusGeometry(0.3, 0.05, 12, 32, Math.PI), C.cream, 0, 0.06, 0, phones); void band;
  [-0.3, 0.3].forEach(x => { mesh(cyl(0.15, 0.15, 0.12, 28), C.plum, x, 0.02, 0, phones).rotation.z = Math.PI / 2; });
  g.userData.tick = (t, h) => { flaps.forEach(([f, s]) => { f.rotation.z = -s * (0.35 + 0.35 * h); }); hm.position.y = 1.0 + 0.26 * h + Math.sin(t * 4) * 0.03 * h; hm.rotation.y = Math.sin(t * 2) * 0.4 * h; phones.position.y = 0.92 + 0.14 * h; };
  return g;
}

function trophy() {
  const g = new THREE.Group(); const gold = mat(C.gold, { metalness: 0.75, roughness: 0.25 });
  mesh(box(0.5, 0.2, 0.5, 0.04), C.plum, 0, 0.1, 0, g);
  const pts = [[0.2, 0.2], [0.16, 0.26], [0.06, 0.34], [0.06, 0.46], [0.16, 0.54], [0.3, 0.72], [0.35, 1.0], [0.31, 1.0], [0.25, 0.75], [0, 0.6]].map(p => new THREE.Vector2(...p));
  const cup = mesh(new THREE.LatheGeometry(pts, 40), mat(C.gold, { metalness: 0.75, roughness: 0.25, side: THREE.DoubleSide }), 0, 0, 0, g); void cup;
  [-1, 1].forEach(s => { const h = mesh(new THREE.TorusGeometry(0.15, 0.03, 10, 24), gold, s * 0.36, 0.82, 0, g); h.scale.x = 0.8; });
  g.userData.tick = (t, h) => { g.children.forEach((c, i) => { if (i > 0) c.rotation.y = 0; }); g.rotation.y = Math.sin(t * 2) * 0.35 * h; };
  return g;
}

function cup(body, lid, straw, h = 0.75) {
  const g = new THREE.Group();
  mesh(cyl(0.24, 0.18, h, 36), body, 0, h / 2, 0, g);
  mesh(cyl(0.26, 0.26, 0.06, 36), lid, 0, h + 0.02, 0, g);
  if (straw) mesh(cyl(0.025, 0.025, 0.55, 12), straw, 0.05, h + 0.25, 0, g).rotation.z = -0.12;
  return g;
}
function cupShelf() {
  const g = new THREE.Group();
  const a = cup(mat(C.hot, { roughness: 0.25 }), C.cream, C.cream, 0.7); a.position.x = -0.62;
  const b = cup(mat('#2f8f83', { roughness: 0.2, metalness: 0.2 }), C.gold, null, 0.55); b.position.x = 0;
  const c = cup(mat('#f7b8cd', { roughness: 0.2 }), C.hot, C.hot, 0.82); c.position.x = 0.62;
  for (let i = 0; i < 26; i++) { const th = i * 2.4, y = 0.12 + (i / 26) * 0.6, r = 0.185 + (y / 0.82) * 0.06; mesh(new THREE.SphereGeometry(0.026, 10, 8), i % 2 ? C.cream : C.hot, 0.62 + Math.cos(th) * r, y, Math.sin(th) * r, g); }
  g.add(a, b, c);
  g.userData.tick = (t, h) => { [a, b, c].forEach((m, i) => { m.position.y = Math.max(0, Math.sin(t * 5 - i)) * 0.09 * h; }); };
  return g;
}

function icedDrink() {
  const g = new THREE.Group();
  const layers = [['#5a2f22', 0.42, 0.0], ['#b97a56', 0.22, 0.42], ['#f6e3d3', 0.2, 0.64]];
  layers.forEach(([c, h, y]) => { const r = v => 0.21 + v * 0.075; mesh(cyl(r(y + h), r(y), h, 36), mat(c, { roughness: 0.3 }), 0, y + h / 2 + 0.03, 0, g); });
  const glass = mesh(cyl(0.315, 0.23, 1.02, 36, 1, true), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1 }), 0, 0.52, 0, g); glass.castShadow = false;
  [[-0.1, 0.05, 0.4], [0.1, -0.06, 1.1], [0.02, 0.13, 2]].forEach(([x, z, r]) => { const i = mesh(box(0.15, 0.15, 0.15, 0.03), new THREE.MeshStandardMaterial({ color: '#fff', transparent: true, opacity: 0.7, roughness: 0.1 }), x, 0.9, z, g); i.rotation.set(r, r, 0.3); });
  const straw = mesh(cyl(0.035, 0.035, 1.25, 14), C.hot, 0.06, 0.85, 0, g); straw.rotation.z = -0.16;
  g.userData.tick = (t, h) => { straw.rotation.y = t * 3 * h; straw.rotation.z = -0.16 + Math.sin(t * 5) * 0.1 * h; };
  return g;
}

function micAndFan() {
  const g = new THREE.Group();
  mesh(cyl(0.24, 0.28, 0.07, 36), C.dark, -0.28, 0.035, 0, g);
  mesh(cyl(0.03, 0.03, 0.6, 14), mat('#c9ccd6', { metalness: 0.7, roughness: 0.3 }), -0.28, 0.36, 0, g);
  const m = new THREE.Group(); m.position.set(-0.28, 0.72, 0.02); m.rotation.x = 0.55; g.add(m);
  mesh(cyl(0.1, 0.065, 0.42, 24), C.dark, 0, 0, 0, m); mesh(new THREE.SphereGeometry(0.145, 24, 18), mat('#e9b9c8', { metalness: 0.4, roughness: 0.6 }), 0, 0.27, 0, m); mesh(new THREE.TorusGeometry(0.135, 0.022, 10, 28), C.gold, 0, 0.22, 0, m).rotation.x = Math.PI / 2;
  const fan = new THREE.Group(); fan.position.set(0.32, 0.1, 0.12); fan.rotation.x = -0.32; g.add(fan);
  const tex = canvasTexture(512, 512, (x, w, h) => {
    x.fillStyle = '#fff4ec'; x.fillRect(0, 0, w, h); x.fillStyle = '#c92c50'; x.font = `700 118px ${CJK}`; x.textAlign = 'center'; x.fillText('相声', w / 2, 170);
  });
  const shape = new THREE.Shape(); shape.absarc(0, 0, 0.82, 0.32, Math.PI - 0.32, false); shape.absarc(0, 0, 0.26, Math.PI - 0.32, 0.32, true);
  const geo = new THREE.ShapeGeometry(shape, 40); const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.82) / 1.64, (p.getY(i) + 0.4) / 1.3);
  mesh(geo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 }), 0, 0, 0, fan);
  for (let i = 0; i < 11; i++) { const a = 0.32 + (i / 10) * (Math.PI - 0.64); const r = mesh(box(0.025, 0.8, 0.012, 0.005), C.wood, Math.cos(a) * 0.4, Math.sin(a) * 0.4, -0.012, fan); r.rotation.z = a - Math.PI / 2; }
  g.userData.tick = (t, h) => { fan.rotation.z = Math.sin(t * 6) * 0.13 * h; m.rotation.z = Math.sin(t * 3) * 0.1 * h; };
  return g;
}

function steamer() {
  const g = new THREE.Group();
  [0, 0.26].forEach(y => { mesh(cyl(0.6, 0.6, 0.23, 44), C.bamboo, 0, y + 0.13, 0, g); mesh(new THREE.TorusGeometry(0.6, 0.025, 8, 44), '#c4955a', 0, y + 0.19, 0, g).rotation.x = Math.PI / 2; });
  mesh(cyl(0.54, 0.54, 0.02, 44), C.cream, 0, 0.51, 0, g);
  const dough = mat('#fdf3ea', { roughness: 0.75 });
  const pts = [[0, 0], [0.17, 0.0], [0.205, 0.08], [0.17, 0.17], [0.06, 0.225], [0.03, 0.26], [0, 0.265]].map(p => new THREE.Vector2(...p));
  const geo = new THREE.LatheGeometry(pts, 48); const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); const f = 1 + 0.1 * Math.cos(Math.atan2(z, x) * 12 + y * 14) * THREE.MathUtils.smoothstep(y, 0.09, 0.2); pos.setXYZ(i, x * f, y, z * f); }
  geo.computeVertexNormals();
  const buns = [[0, 0.28], [0.27, -0.08], [-0.27, -0.08], [0, -0.3]].map(([x, z]) => mesh(geo, dough, x, 0.52, z, g));
  g.userData.tick = (t, h) => { buns.forEach((b, i) => { const s = 1 + Math.sin(t * 6 + i * 1.5) * 0.09 * h; b.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s)); }); };
  return g;
}

function snacks() {
  const g = new THREE.Group();
  const bag = (c1, c2, text, sub) => {
    const geo = new THREE.PlaneGeometry(0.78, 1.0, 20, 24); const back = geo.clone();
    const puff = (gm, s) => { const p = gm.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 0.39, y = p.getY(i) / 0.5; p.setZ(i, s * 0.17 * Math.pow(Math.max(0, (1 - x * x) * (1 - Math.pow(y, 4))), 0.6)); } gm.computeVertexNormals(); };
    puff(geo, 1); puff(back, -1);
    const t = canvasTexture(400, 512, (x, w, h) => {
      x.fillStyle = c1; x.fillRect(0, 0, w, h); x.fillStyle = c2; x.beginPath(); x.arc(w / 2, 330, 120, 0, 7); x.fill();
      x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = `800 112px ${CJK}`; x.fillText(text, w / 2, 172); x.font = `700 84px ${CJK}`; x.fillText(sub, w / 2, 362);
      x.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 20; i++) { x.fillRect(i * 20, 0, 9, 26); x.fillRect(i * 20, h - 26, 9, 26); }
    });
    const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.28, metalness: 0.15, side: THREE.DoubleSide });
    const b = new THREE.Group(); mesh(geo, m, 0, 0.5, 0, b); mesh(back, mat(c1, { side: THREE.DoubleSide, roughness: 0.3 }), 0, 0.5, 0, b); return b;
  };
  const a = bag('#d8323c', '#ff8a3d', '零食', '辣'); a.position.set(-0.22, 0, -0.1); a.rotation.set(-0.16, 0.15, 0.05);
  const b = bag('#4aa79f', '#f7b8cd', '海苔', '脆'); b.position.set(0.36, 0, 0.1); b.rotation.set(-0.2, -0.2, -0.08); b.scale.setScalar(0.82);
  g.add(a, b);
  g.userData.tick = (t, h) => { a.rotation.z = 0.05 + Math.sin(t * 14) * 0.045 * h; b.rotation.z = -0.08 + Math.cos(t * 13) * 0.045 * h; };
  return g;
}

function shell() {
  const g = new THREE.Group(); const fan = new THREE.Group(); g.add(fan); fan.rotation.x = -0.5;
  for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.23; const l = 0.5 - Math.abs(i - 4) * 0.025; const r = mesh(new THREE.CapsuleGeometry(0.055, l, 6, 12), i % 2 ? '#ffb59b' : '#ffd3c0', Math.sin(a) * l * 0.6, 0.1 + Math.cos(a) * l * 0.6, 0, fan); r.rotation.z = -a; r.scale.z = 0.7; }
  mesh(new THREE.SphereGeometry(0.11, 18, 12), '#ff9f80', 0, 0.06, 0, fan);
  const pearl = mesh(new THREE.SphereGeometry(0.09, 24, 18), mat('#fff6f2', { roughness: 0.12, metalness: 0.2 }), 0.27, 0.09, 0.24, g);
  g.userData.tick = (t, h) => { fan.rotation.x = -0.5 - 0.22 * h; pearl.position.x = 0.27 + Math.sin(t * 2.5) * 0.12 * h; };
  return g;
}

function makeup() {
  const g = new THREE.Group(); const gold = mat(C.gold, { metalness: 0.7, roughness: 0.25 });
  mesh(cyl(0.105, 0.105, 0.26, 28), C.plum, 0, 0.13, 0, g); mesh(cyl(0.09, 0.09, 0.14, 28), gold, 0, 0.33, 0, g);
  const stick = new THREE.Group(); g.add(stick); mesh(cyl(0.07, 0.07, 0.18, 28), C.hot, 0, 0.47, 0, stick); const tip = mesh(new THREE.SphereGeometry(0.07, 24, 12), C.hot, 0, 0.56, 0, stick); tip.scale.y = 1.1;
  const comp = new THREE.Group(); comp.position.set(0.42, 0, 0.05); g.add(comp);
  mesh(cyl(0.25, 0.25, 0.07, 40), C.blush, 0, 0.035, 0, comp); mesh(cyl(0.19, 0.19, 0.02, 40), '#f0839f', 0, 0.075, 0, comp);
  const lid = new THREE.Group(); lid.position.set(0, 0.07, -0.24); comp.add(lid); const l = mesh(cyl(0.25, 0.25, 0.05, 40), C.blush, 0, 0.24, 0, lid); l.rotation.x = Math.PI / 2; const mi = mesh(cyl(0.2, 0.2, 0.01, 40), mat('#eef3f8', { metalness: 0.95, roughness: 0.08 }), 0, 0.24, 0.028, lid); mi.rotation.x = Math.PI / 2; lid.rotation.x = -0.3;
  g.userData.tick = (t, h) => { stick.position.y = 0.09 * h; lid.rotation.x = -0.3 - Math.sin(t * 2) * 0.08 * h; };
  return g;
}

function newspaper() {
  const g = new THREE.Group();
  const p1 = mesh(box(0.95, 0.6, 0.75, 0.03), C.wood, 0, 0.3, -0.1, g); void p1;
  mesh(box(0.965, 0.612, 0.14, 0.02), C.hot, 0, 0.3, -0.1, g);
  mesh(box(0.7, 0.36, 0.56, 0.03), '#c98a64', 0.06, 0.79, -0.12, g).rotation.y = 0.2;
  const tag = canvasTexture(256, 160, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#4a1f35'; x.font = '800 48px Onest Variable, sans-serif'; x.fillText('Cat’s Shop', 10, 66); for (let i = 0; i < 24; i++) x.fillRect(14 + i * 9.6, 92, (i * 7) % 5 + 2, 50); });
  const tg = mesh(new THREE.PlaneGeometry(0.4, 0.25), new THREE.MeshStandardMaterial({ map: tag }), 0.11, 0.79, 0.165, g); tg.rotation.y = 0.2; tg.castShadow = false;
  const news = canvasTexture(400, 512, (x, w, h) => {
    x.fillStyle = '#faf3ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#33222c'; x.font = `800 58px ${CJK}`; x.fillText('專欄 Column', 24, 74); x.fillRect(24, 92, w - 48, 5);
    x.font = '700 34px Georgia, serif'; x.fillText('When AI Cannot', 24, 142); x.fillText('Understand', 24, 182); x.fillText('Xiaolongbao', 24, 222);
    x.fillStyle = '#f39ab8'; x.fillRect(24, 246, 168, 110); x.fillStyle = '#9a8a8f'; for (let i = 0; i < 9; i++) x.fillRect(210, 250 + i * 13, 166, 5); for (let i = 0; i < 10; i++) { x.fillRect(24, 374 + i * 13, 168, 5); x.fillRect(210, 374 + i * 13, 166, 5); }
  });
  const n = mesh(new THREE.PlaneGeometry(0.78, 1.0), new THREE.MeshStandardMaterial({ map: news, side: THREE.DoubleSide, roughness: 0.95 }), 0.5, 0.45, 0.42, g); n.rotation.set(-0.42, 0.25, 0.0);
  g.userData.tick = (t, h) => { n.position.y = 0.45 + 0.14 * h; n.position.z = 0.42 + 0.12 * h; };
  return g;
}

function cat() {
  const g = new THREE.Group(); const fur = mat(C.cat, { roughness: 0.9 }); const light = mat('#f6dcd3', { roughness: 0.9 });
  const body = mesh(new THREE.SphereGeometry(0.62, 40, 28), fur, 0, 0.42, 0, g); body.scale.set(1.12, 0.72, 0.8);
  const head = new THREE.Group(); head.position.set(-0.42, 0.72, 0.28); g.add(head);
  mesh(new THREE.SphereGeometry(0.36, 36, 26), fur, 0, 0, 0, head).scale.set(1.08, 0.92, 0.95);
  const ears = [-1, 1].map(s => { const e = mesh(new THREE.ConeGeometry(0.14, 0.26, 24), fur, s * 0.22, 0.32, 0, head); e.rotation.z = -s * 0.28; const i = mesh(new THREE.ConeGeometry(0.075, 0.16, 20), C.pink, s * 0.215, 0.31, 0.075, head); i.rotation.z = -s * 0.28; return e; }); void ears;
  mesh(new THREE.SphereGeometry(0.15, 24, 16), light, 0, -0.1, 0.27, head).scale.set(1.15, 0.75, 0.62);
  mesh(new THREE.SphereGeometry(0.035, 14, 10), C.pink, 0, -0.045, 0.37, head);
  const closed = [], open = [];
  [-1, 1].forEach(s => { const c = mesh(new THREE.TorusGeometry(0.062, 0.014, 8, 18, Math.PI), '#1d1016', s * 0.15, 0.05, 0.325, head); c.rotation.z = Math.PI; closed.push(c); const o = mesh(new THREE.SphereGeometry(0.06, 18, 14), mat('#ffd27a', { roughness: 0.2 }), s * 0.15, 0.045, 0.3, head); const pu = mesh(new THREE.SphereGeometry(0.036, 14, 10), '#1d1016', s * 0.15, 0.045, 0.342, head); open.push(o, pu); });
  // pink bow, a nod to a certain famous kitty
  const bow = new THREE.Group(); bow.position.set(0.25, 0.27, 0.16); bow.rotation.set(0.1, 0.2, -0.45); head.add(bow);
  [-1, 1].forEach(s => { const l = mesh(new THREE.SphereGeometry(0.125, 22, 16), C.hot, s * 0.12, 0, 0, bow); l.scale.set(1, 0.8, 0.5); l.rotation.z = s * 0.35; }); mesh(new THREE.SphereGeometry(0.058, 18, 12), '#ff7aa6', 0, 0, 0.04, bow);
  [-0.5, -0.24].forEach(x => { const p = mesh(new THREE.SphereGeometry(0.13, 20, 14), light, x, 0.09, 0.5, g); p.scale.set(0.85, 0.65, 1.2); });
  const tail = new THREE.Group(); tail.position.set(0.6, 0.18, 0.05); g.add(tail); mesh(tube([[0, 0, 0], [0.24, 0, 0.12], [0.3, 0.02, 0.4], [0.08, 0.05, 0.6]], 0.085), fur, 0, 0, 0, tail); mesh(new THREE.SphereGeometry(0.085, 16, 12), light, 0.08, 0.05, 0.6, tail);
  g.userData.tick = (t, h) => { const awake = h > 0.4; closed.forEach(m => { m.visible = !awake; }); open.forEach(m => { m.visible = awake; }); body.scale.y = 0.72 + Math.sin(t * 1.6) * 0.012; head.position.y = 0.72 + 0.12 * h; head.rotation.z = 0.12 - 0.12 * h; tail.rotation.y = Math.sin(t * 5) * 0.22 * h; };
  return g;
}

function lamp() {
  const g = new THREE.Group();
  mesh(cyl(0.38, 0.42, 0.09, 40), C.hot, 0, 0.045, 0, g); mesh(cyl(0.04, 0.04, 1.0, 14), C.gold, 0, 0.55, 0, g);
  const top = new THREE.Group(); top.position.set(0, 1.05, 0); g.add(top);
  mesh(cyl(0.2, 0.46, 0.5, 44, 1, true), new THREE.MeshStandardMaterial({ color: C.blush, side: THREE.DoubleSide, emissive: '#ff9dbb', emissiveIntensity: 0.1, roughness: 0.8 }), 0, 0.18, 0, top);
  const bulb = mesh(new THREE.SphereGeometry(0.12, 20, 14), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#ffd9a0', emissiveIntensity: 0 }), 0, 0.08, 0, top); bulb.castShadow = false;
  const light = new THREE.PointLight('#ffb98a', 0, 9, 1.6); light.position.set(0.1, 0.0, 0.35); top.add(light);
  g.userData.setNight = on => { light.intensity = on ? 16 : 0; bulb.material.emissiveIntensity = on ? 3 : 0; top.children[0].material.emissiveIntensity = on ? 0.9 : 0.1; };
  g.userData.tick = (t, h) => { top.rotation.z = Math.sin(t * 4) * 0.05 * h; };
  return g;
}

function photoLine(loader, done) {
  const g = new THREE.Group();
  mesh(tube([[-1.75, 0.5, 0], [-0.6, 0.32, 0.05], [0.6, 0.32, 0.05], [1.75, 0.5, 0]], 0.012), C.plum, 0, 0, 0, g);
  const prints = [['photobooth', -1.15, 0.74, 0.95, 0.06], ['boston', 0, 1.12, 0.84, -0.03], ['sunset', 1.15, 0.74, 0.95, -0.07]].map(([n, x, w, h, r]) => {
    const p = new THREE.Group(); p.position.set(x, 0.37, 0.05); p.rotation.z = r; g.add(p);
    mesh(box(w + 0.12, h + 0.24, 0.02, 0.01), '#fffaf6', 0, -h / 2 - 0.1, 0, p);
    const tex = loader.load(`/photos/${n}-sm.webp`, done); tex.colorSpace = THREE.SRGBColorSpace;
    const iw = n === 'boston' ? 640 / 480 : n === 'sunset' ? 480 / 640 : 486 / 640, a = w / h;
    if (iw > a) { tex.repeat.x = a / iw; tex.offset.x = (1 - a / iw) / 2; } else { tex.repeat.y = iw / a; tex.offset.y = (1 - iw / a) / 2; }
    const ph = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }), 0, -h / 2 - 0.06, 0.013, p); ph.castShadow = false;
    mesh(box(0.07, 0.17, 0.07, 0.015), C.wood, 0, 0.0, 0.03, p); return [p, r];
  });
  g.userData.tick = (t, h) => { prints.forEach(([p, r], i) => { p.rotation.z = r + Math.sin(t * 2.4 + i) * 0.05 * h; }); };
  return g;
}

export function buildDesk(loader, done) {
  const root = new THREE.Group();
  mesh(box(9.4, 0.32, 5.1, 0.15), '#f4a9c1', 0, -0.16, 0, root).castShadow = false;
  mesh(box(9.1, 0.5, 4.8, 0.15), '#dd7597', 0, -0.5, 0, root).castShadow = false;
  mesh(box(9.4, 4.35, 0.28, 0.13), '#fbcfdc', 0, 2.0, -2.45, root).castShadow = false;
  mesh(box(4.0, 0.12, 0.75, 0.04), C.wood, -2.25, 2.4, -1.98, root);
  [-3.7, -0.8].forEach(x => mesh(box(0.1, 0.3, 0.5, 0.03), C.wood, x, 2.2, -2.1, root));
  mesh(box(3.1, 0.025, 1.75, 0.01), '#d9668c', 0.1, 0.012, -0.25, root);
  const items = {
    research: [laptop(), 0.05, 0.02, -0.35, 0.04, 1], honors: [trophy(), -3.65, 2.46, -1.95, 0, 1.12], cups: [cupShelf(), -1.72, 2.46, -1.95, 0, 1.02],
    photos: [photoLine(loader, done), 2.35, 2.95, -2.2, 0, 1.08], lamp: [lamp(), -3.85, 0, -1.6, 0, 1.12], work: [newspaper(), -2.45, 0, -0.95, 0.12, 1],
    cat: [cat(), 2.15, 0, -1.25, -0.12, 0.95], robot: [robot(), 3.45, 0, -0.5, -0.42, 0.98], sotf: [carePackage(), -3.3, 0, 0.95, 0.32, 0.95],
    makeup: [makeup(), -2.05, 0, 1.72, 0.1, 1.05], steamer: [steamer(), -1.15, 0, 1.12, 0, 0.82], stage: [micAndFan(), 0.2, 0, 1.55, -0.05, 0.88], camera: [digicam(), 2.3, 0, 0.85, -0.2, 0.92],
    drink: [icedDrink(), 1.2, 0, 0.72, 0, 0.86], snacks: [snacks(), 3.7, 0, 1.75, -0.25, 0.86], ocean: [shell(), 2.35, 0, 1.95, -0.2, 0.75],
  };
  const out = {};
  Object.entries(items).forEach(([id, [o, x, y, z, ry, s]]) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); g.add(o); root.add(g);
    const skip = o.userData.skip; if (skip) o.remove(skip);
    root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); if (skip) o.add(skip);
    const size = b.getSize(new THREE.Vector3()), center = b.getCenter(new THREE.Vector3());
    const hit = new THREE.Mesh(new THREE.BoxGeometry(size.x * 0.96, size.y, size.z * 0.96), new THREE.MeshBasicMaterial({ visible: false })); hit.position.copy(center); hit.userData.id = id; root.add(hit);
    out[id] = { id, obj: o, hit, center, size, hover: 0, tick: o.userData.tick };
  });
  return { root, items: out, setNight: items.lamp[0].userData.setNight };
}
