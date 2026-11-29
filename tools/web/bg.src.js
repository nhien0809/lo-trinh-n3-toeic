// Lớp three.js trên cảnh phố đêm (web/scene.js): cánh hoa tím/hồng rơi + đom đóm phát sáng.
// Bundle: node tools/web/build_bg.mjs  ->  web/bg.js (IIFE, chạy được qua file://)
import * as THREE from 'THREE_PATH';

function sprite(draw) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const petalTex = sprite(g => { // cánh hoa: hình giọt, trắng để tô màu theo vertex
  g.translate(32, 32); g.rotate(.6); g.fillStyle = '#fff';
  g.beginPath(); g.moveTo(0, -26); g.bezierCurveTo(20, -14, 16, 18, 0, 26); g.bezierCurveTo(-16, 18, -20, -14, 0, -26); g.fill();
});
const glowTex = sprite(g => {
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.6)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
});

function start() {
  const canvas = document.createElement('canvas');
  canvas.id = 'bg3d'; canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', zIndex: '-1', pointerEvents: 'none' });
  document.body.prepend(canvas);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { canvas.remove(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, .1, 200);
  camera.position.set(0, 0, 24);

  const pal = [new THREE.Color('#c9a9f0'), new THREE.Color('#b48ce6'), new THREE.Color('#ff9fca'), new THREE.Color('#f4dcff')];
  // cánh hoa
  const NP = 110, pp = new Float32Array(NP * 3), pc = new Float32Array(NP * 3), sp = [];
  for (let k = 0; k < NP; k++) {
    pp[k * 3] = (Math.random() - .5) * 46; pp[k * 3 + 1] = Math.random() * 30 - 15; pp[k * 3 + 2] = (Math.random() - .5) * 16;
    const c = pal[k % pal.length]; pc[k * 3] = c.r; pc[k * 3 + 1] = c.g; pc[k * 3 + 2] = c.b;
    sp.push({ v: .012 + Math.random() * .02, ph: Math.random() * 6.28, sw: .01 + Math.random() * .02 });
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pc, 3));
  const petals = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: .55, map: petalTex, vertexColors: true, transparent: true, opacity: .9, depthWrite: false, alphaTest: .05 }));
  scene.add(petals);
  // đom đóm
  const NF = 45, fp = new Float32Array(NF * 3), fo = [];
  for (let k = 0; k < NF; k++) {
    fo.push({ x: (Math.random() - .5) * 44, y: -13 + Math.random() * 12, z: (Math.random() - .5) * 10, a: Math.random() * 6.28, s: .3 + Math.random() * .6 });
  }
  const fGeo = new THREE.BufferGeometry();
  fGeo.setAttribute('position', new THREE.BufferAttribute(fp, 3));
  const fMat = new THREE.PointsMaterial({ size: .9, map: glowTex, color: '#ffe28a', transparent: true, opacity: .85, depthWrite: false, blending: THREE.AdditiveBlending });
  scene.add(new THREE.Points(fGeo, fMat));

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);
  let mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0, running = true;
  function frame() {
    if (!running) return;
    t += .016;
    for (let k = 0; k < NP; k++) {
      const s = sp[k];
      pp[k * 3 + 1] -= s.v; pp[k * 3] += Math.sin(t * 1.3 + s.ph) * s.sw + .006;
      if (pp[k * 3 + 1] < -16) { pp[k * 3 + 1] = 16; pp[k * 3] = (Math.random() - .5) * 46; }
    }
    pGeo.attributes.position.needsUpdate = true;
    for (let k = 0; k < NF; k++) {
      const f = fo[k];
      fp[k * 3] = f.x + Math.sin(t * f.s + f.a) * 1.6; fp[k * 3 + 1] = f.y + Math.cos(t * f.s * 1.3 + f.a) * 1.1; fp[k * 3 + 2] = f.z;
    }
    fGeo.attributes.position.needsUpdate = true;
    fMat.opacity = .6 + Math.sin(t * 2) * .25;
    camera.position.x += (mx * 2 - camera.position.x) * .03;
    camera.position.y += (-my * 1.2 - camera.position.y) * .03;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    if (!reduce) requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => {
    const vis = document.visibilityState === 'visible';
    if (vis && !running) { running = true; requestAnimationFrame(frame); } else if (!vis) running = false;
  });
  requestAnimationFrame(frame);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
