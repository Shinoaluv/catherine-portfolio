import * as THREE from 'three';
import { HorizontalBlurShader } from 'three/addons/shaders/HorizontalBlurShader.js';
import { VerticalBlurShader } from 'three/addons/shaders/VerticalBlurShader.js';

// The soft dark smudge where an object touches the desk. Rendered once from underneath, then blurred.
export function contactShadow(renderer, scene, root) {
  const W = 9.3, D = 4.9, H = 0.5, opt = { samples: 0 }; const a = new THREE.WebGLRenderTarget(1024, 540, opt), b = new THREE.WebGLRenderTarget(1024, 540, opt);
  const cam = new THREE.OrthographicCamera(-W / 2, W / 2, D / 2, -D / 2, 0, H); cam.position.y = 0.03; cam.up.set(0, 0, 1); cam.lookAt(0, 1, 0); cam.updateMatrixWorld();
  const depth = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: `varying float d; void main(){ vec4 p = vec4(position, 1.);\n#ifdef USE_INSTANCING\np = instanceMatrix * p;\n#endif\nvec4 v = modelViewMatrix * p; d = -v.z / ${H.toFixed(2)}; gl_Position = projectionMatrix * v; }`, fragmentShader: 'varying float d; void main(){ gl_FragColor = vec4(vec3(0.), pow(clamp(1. - d, 0., 1.), 1.6)); }' });
  const old = scene.overrideMaterial, bg = renderer.getClearAlpha(), hidden = []; root.traverse(o => { if (o.visible && ((o.isMesh && (o.material.visible === false || o.material.transparent)) || o.isSprite)) { o.visible = false; hidden.push(o); } });
  scene.updateMatrixWorld(true); const sh = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; scene.overrideMaterial = depth; renderer.setClearAlpha(0); renderer.setRenderTarget(a); renderer.clear(); renderer.render(scene, cam); scene.overrideMaterial = old; hidden.forEach(o => { o.visible = true; });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene().add(quad), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1); const hb = new THREE.ShaderMaterial(HorizontalBlurShader), vb = new THREE.ShaderMaterial(VerticalBlurShader); hb.depthTest = vb.depthTest = false;
  for (const r of [3.2, 1.6, 0.8]) { quad.material = hb; hb.uniforms.tDiffuse.value = a.texture; hb.uniforms.h.value = r / 512; renderer.setRenderTarget(b); renderer.clear(); renderer.render(qs, qc); quad.material = vb; vb.uniforms.tDiffuse.value = b.texture; vb.uniforms.v.value = r / 270; renderer.setRenderTarget(a); renderer.clear(); renderer.render(qs, qc); }
  renderer.setRenderTarget(null); renderer.setClearAlpha(bg); renderer.shadowMap.enabled = sh; b.dispose(); depth.dispose(); hb.dispose(); vb.dispose();
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, uniforms: { t: { value: a.texture } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform sampler2D t; varying vec2 u; void main(){ gl_FragColor = vec4(.16, .03, .06, texture2D(t, vec2(u.x, 1. - u.y)).a * .8); }' }));
  plane.rotation.x = -Math.PI / 2; plane.position.y = 0.028; plane.renderOrder = 1; scene.add(plane);
  return { dispose() { a.dispose(); } };
}
