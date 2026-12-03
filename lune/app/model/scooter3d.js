// lune 3D scooter for the app prototype.
// One WebGL canvas that moves between screens (Home, Tap, Unlocking, Unlocked).
// Classic script: lune-app.html calls  window.createScooter3D(THREE, { RoomEnvironment })
//
// Camera poses are { t: [x, y, z] look-at point in mm, a: angle in degrees around the scooter
// (0 = looking at the front/headlight, 180 = rider view from behind), el: elevation in degrees, R: distance in mm }.

window.createScooter3D = function (THREE, { RoomEnvironment }) {
  // ---------- renderer / scene ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.className = 'scooter3d';

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(26, 1, 10, 20000);
  const sun = new THREE.DirectionalLight(0xffffff, 1.2);
  sun.position.set(800, 2000, 1200);
  scene.add(sun);

  // ---------- the scooter's own screen (Figma designs drawn onto a canvas texture) ----------
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 393 * 2; screenCanvas.height = 852 * 2;
  const sctx = screenCanvas.getContext('2d');
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = 8;
  const imgs = {};
  function setScreen(key) {
    const src = (window.SCOOTER_SCREENS || {})[key];
    if (!src) return;
    const draw = () => {
      sctx.fillStyle = '#000'; sctx.fillRect(0, 0, screenCanvas.width, screenCanvas.height);
      sctx.drawImage(imgs[key], 0, 0, screenCanvas.width, screenCanvas.height);
      screenTex.needsUpdate = true;
    };
    if (imgs[key] && imgs[key].complete) draw();
    else { imgs[key] = new Image(); imgs[key].onload = draw; imgs[key].src = src; }
  }

  const scooter = window.buildScooter(THREE, { screenTexture: screenTex });
  scene.add(scooter);

  // ---------- lights that change with the scooter's mode ----------
  // manual = normal blue glow, auto = brighter blue, warning = yellow, emergency = red
  const LIGHTS = {
    locked:      { color: 0x2f7bff, glow: 0.12, ground: 0,    pulse: 0 },
    unlocked:    { color: 0x5cc8ff, glow: 1.9,  ground: 0.55, pulse: 0 },
    manual:      { color: 0x2f7bff, glow: 1.1,  ground: 0.35, pulse: 0 },
    auto:        { color: 0x5cc8ff, glow: 2.6,  ground: 0.7,  pulse: 0 },
    warning:     { color: 0xffc21a, glow: 2.2,  ground: 0.6,  pulse: 1.2 },
    emergency:   { color: 0xff2020, glow: 2.6,  ground: 0.75, pulse: 3 },
    battery_low: { color: 0x2f7bff, glow: 1.1,  ground: 0.35, pulse: 0 },
  };
  const gc = document.createElement('canvas'); gc.width = gc.height = 256;
  const gx = gc.getContext('2d'); const rg = gx.createRadialGradient(128, 128, 0, 128, 128, 128);
  rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
  gx.fillStyle = rg; gx.fillRect(0, 0, 256, 256);
  const groundGlow = new THREE.Mesh(new THREE.PlaneGeometry(1500, 520), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
  groundGlow.rotation.x = -Math.PI / 2; groundGlow.position.y = 1; scene.add(groundGlow);
  const glowLights = [[-500, 127, 60], [-500, 127, -60], [500, 127, 60], [0, 110, 110], [0, 110, -110]].map(([x, y, z]) => {
    const l = new THREE.PointLight(0x2f7bff, 0, 500, 2); l.position.set(x, y, z); scene.add(l); return l;
  });
  // soft contact shadow under the scooter
  const sc = document.createElement('canvas'); sc.width = sc.height = 256;
  const sx = sc.getContext('2d'), sg = sx.createRadialGradient(128, 128, 0, 128, 128, 128);
  sg.addColorStop(0, 'rgba(0,0,0,0.55)'); sg.addColorStop(0.6, 'rgba(0,0,0,0.25)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
  sx.fillStyle = sg; sx.fillRect(0, 0, 256, 256);
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(1600, 480), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  contact.rotation.x = -Math.PI / 2; contact.position.y = 0.5; scene.add(contact);

  let light = { ...LIGHTS.locked }, lightFrom = { ...light }, lightTo = light, lightT0 = 0, lightMs = 1;
  const col = new THREE.Color(), colA = new THREE.Color(), colB = new THREE.Color();
  function setLights(mode, ms = 600) {
    lightFrom = { ...light }; lightTo = LIGHTS[mode] || LIGHTS.manual; lightT0 = performance.now(); lightMs = Math.max(1, ms);
  }
  function updateLights(now) {
    const k = Math.min(1, (now - lightT0) / lightMs);
    colA.setHex(lightFrom.color); colB.setHex(lightTo.color); col.copy(colA).lerp(colB, k);
    light = { color: col.getHex(), glow: lightFrom.glow + (lightTo.glow - lightFrom.glow) * k, ground: lightFrom.ground + (lightTo.ground - lightFrom.ground) * k, pulse: lightTo.pulse };
    const p = light.pulse ? 0.55 + 0.45 * Math.abs(Math.sin(now / 1000 * Math.PI * light.pulse / 2)) : 1;
    const mm = scooter.userData.modeLightMaterial;
    mm.color.copy(col); mm.emissive.copy(col); mm.emissiveIntensity = light.glow * p;
    groundGlow.material.color.copy(col); groundGlow.material.opacity = light.ground * p;
    glowLights.forEach((l) => { l.color.copy(col); l.intensity = 9000 * light.glow * p; });
  }

  // ---------- camera poses + tweens ----------
  let pose = { t: [0, 530, 0], a: 45, el: 10, R: 3350 };
  function applyPose(p) {
    const a = p.a * Math.PI / 180, el = p.el * Math.PI / 180;
    camera.position.set(p.t[0] + p.R * Math.cos(el) * Math.cos(a), p.t[1] + p.R * Math.sin(el), p.t[2] + p.R * Math.cos(el) * Math.sin(a));
    camera.lookAt(p.t[0], p.t[1], p.t[2]);
  }
  const ease = { inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), out: (t) => 1 - Math.pow(1 - t, 3), linear: (t) => t };
  let tween = null;
  function setPose(p) { tween = null; pose = clonePose(p); }
  function clonePose(p) { return { t: [...p.t], a: p.a, el: p.el, R: p.R }; }
  // Animate the camera; angles go the direction you give them (e.g. 45 -> 360 spins +315 degrees).
  function animateTo(to, ms = 1200, { delay = 0, easing = 'inOut' } = {}) {
    return new Promise((resolve) => {
      tween = { from: clonePose(pose), to: clonePose(to), t0: performance.now() + delay, ms, easing: ease[easing] || ease.inOut, resolve };
    });
  }
  function updateTween(now) {
    if (!tween || now < tween.t0) return;
    const k = Math.min(1, (now - tween.t0) / tween.ms), e = tween.easing(k), A = tween.from, B = tween.to, L = (x, y) => x + (y - x) * e;
    pose = { t: [L(A.t[0], B.t[0]), L(A.t[1], B.t[1]), L(A.t[2], B.t[2])], a: L(A.a, B.a), el: L(A.el, B.el), R: L(A.R, B.R) };
    if (k >= 1) { const r = tween.resolve; tween = null; pose.a = ((pose.a % 360) + 360) % 360; r(); }
  }

  // ---------- drag to rotate (only when enabled, only while the finger/mouse is down) ----------
  let dragOn = false, dragging = false, lastX = 0;
  canvas.addEventListener('pointerdown', (e) => { if (!dragOn || tween) return; dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.classList.add('dragging'); });
  canvas.addEventListener('pointermove', (e) => { if (!dragging) return; pose.a = (pose.a - (e.clientX - lastX) * 0.5 + 360) % 360; lastX = e.clientX; });
  const endDrag = () => { dragging = false; canvas.classList.remove('dragging'); };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  function enableDrag(on) { dragOn = on; canvas.classList.toggle('draggable', on); if (!on) endDrag(); }
  function nudge(deg, ms = 350) { if (tween) return; animateTo({ ...pose, a: pose.a + deg }, ms, { easing: 'out' }); }

  // ---------- mounting into a screen slot ----------
  let host = null;
  const ro = new ResizeObserver(() => resize());
  function mount(el) { if (host === el) return; host = el; el.appendChild(canvas); ro.disconnect(); ro.observe(el); resize(); }
  function resize() {
    if (!host) return;
    const w = host.clientWidth || 1, h = host.clientHeight || 1;
    renderer.setSize(w, h, false); canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  // where a named part of the scooter is on screen, in CSS pixels inside the canvas
  const v = new THREE.Vector3();
  function project(name) {
    const o = scooter.getObjectByName(name); if (!o) return null;
    o.getWorldPosition(v); v.project(camera);
    return { x: (v.x + 1) / 2 * canvas.clientWidth, y: (1 - v.y) / 2 * canvas.clientHeight };
  }

  const frameCbs = new Set();
  renderer.setAnimationLoop((now) => {
    updateTween(now); applyPose(pose); updateLights(now);
    renderer.render(scene, camera);
    frameCbs.forEach((f) => f(now));
  });

  setScreen('locked'); setLights('locked', 1);
  return {
    canvas, mount, setPose, animateTo, enableDrag, nudge, setScreen, setLights, project,
    get pose() { return clonePose(pose); },
    onFrame(f) { frameCbs.add(f); return () => frameCbs.delete(f); },
  };
};
