// Generated from the lune 3D model source. Classic script (no modules) so the app opens with a double-click.
(function(){
// lune logo outlines, traced from the Figma component "Logo / lune" (Size=Large), SVG units (251 x 81, y down).
const LOGO_SIZE = [251, 81];
const LOGO = [{"part":"moon","color":"#f4f1ea","shapes":[{"outer":[[38,2.5],[38.25,2.5],[38.5,2.5],[38.75,2.51],[39,2.51],[39.24,2.52],[39.49,2.53],[34.39,5.6],[29.95,9.53],[26.31,14.21],[23.56,19.52],[21.83,25.36],[21.23,31.59],[22.38,40.16],[25.63,47.86],[30.67,54.38],[37.19,59.42],[44.89,62.67],[53.46,63.82],[56.79,63.65],[60.01,63.16],[63.13,62.35],[66.11,61.25],[68.94,59.87],[71.62,58.23],[67.93,63.91],[63.31,68.84],[57.89,72.88],[51.78,75.92],[45.11,77.84],[38,78.5],[27.9,77.14],[18.82,73.31],[11.13,67.37],[5.19,59.68],[1.36,50.6],[0,40.5],[1.36,30.4],[5.19,21.32],[11.13,13.63],[18.82,7.69],[27.9,3.86],[38,2.5]],"holes":[]}]},{"part":"star","color":"#5ac8fa","shapes":[{"outer":[[59.49,10.1],[61.18,14.74],[63.46,18.8],[66.33,22.26],[69.79,25.13],[73.85,27.41],[78.49,29.1],[73.85,30.79],[69.79,33.07],[66.33,35.94],[63.46,39.4],[61.18,43.46],[59.49,48.1],[57.8,43.46],[55.52,39.4],[52.65,35.94],[49.19,33.07],[45.13,30.79],[40.49,29.1],[45.13,27.41],[49.19,25.13],[52.65,22.26],[55.52,18.8],[57.8,14.74],[59.49,10.1]],"holes":[]}]},{"part":"wordmark","color":"#f4f1ea","shapes":[{"outer":[[111.8,70],[111.8,11.68],[120.71,11.68],[120.71,70],[111.8,70]],"holes":[]},{"outer":[[144.97,70.81],[143.35,70.75],[141.79,70.57],[140.29,70.26],[138.85,69.84],[137.46,69.29],[136.14,68.62],[134.91,67.85],[133.78,66.99],[132.73,66.03],[131.78,64.99],[130.92,63.85],[130.14,62.63],[129.5,61.3],[128.97,59.91],[128.56,58.46],[128.27,56.94],[128.1,55.36],[128.04,53.72],[128.04,31.12],[136.95,31.12],[136.95,53.31],[136.97,54.24],[137.05,55.11],[137.17,55.95],[137.34,56.73],[137.57,57.48],[137.84,58.17],[138.18,58.8],[138.58,59.37],[139.01,59.9],[139.49,60.37],[140.02,60.8],[140.59,61.17],[141.23,61.49],[141.91,61.76],[142.62,61.96],[143.36,62.11],[144.15,62.19],[144.97,62.22],[146.21,62.16],[147.35,61.97],[148.39,61.66],[149.32,61.22],[150.15,60.65],[150.88,59.96],[151.52,59.12],[152.05,58.17],[152.46,57.12],[152.75,55.96],[152.93,54.69],[152.99,53.31],[152.99,31.12],[161.9,31.12],[161.9,53.72],[161.83,55.39],[161.65,56.99],[161.35,58.52],[160.92,59.98],[160.38,61.38],[159.71,62.71],[158.96,63.93],[158.12,65.07],[157.18,66.11],[156.14,67.07],[155.02,67.93],[153.79,68.7],[152.49,69.35],[151.12,69.87],[149.68,70.28],[148.18,70.58],[146.61,70.75],[144.97,70.81]],"holes":[]},{"outer":[[195.88,70],[195.88,47.56],[195.81,46.31],[195.6,45.12],[195.26,44.02],[194.77,42.99],[194.14,42.04],[193.37,41.16],[192.52,40.4],[191.59,39.77],[190.58,39.28],[189.48,38.93],[188.31,38.72],[187.05,38.65],[186.21,38.68],[185.39,38.78],[184.6,38.94],[183.85,39.16],[183.13,39.44],[182.44,39.79],[181.79,40.19],[181.19,40.64],[180.63,41.14],[180.13,41.69],[179.68,42.3],[179.28,42.95],[178.93,43.64],[178.65,44.36],[178.43,45.11],[178.27,45.9],[178.18,46.71],[178.14,47.56],[174.66,45.62],[174.72,44.16],[174.88,42.77],[175.15,41.43],[175.53,40.15],[176.01,38.93],[176.61,37.76],[177.29,36.64],[178.06,35.61],[178.91,34.66],[179.85,33.8],[180.86,33.03],[181.95,32.34],[183.13,31.72],[184.36,31.21],[185.64,30.82],[186.96,30.54],[188.32,30.37],[189.73,30.31],[191.16,30.37],[192.54,30.56],[193.86,30.88],[195.13,31.32],[196.34,31.89],[197.5,32.58],[198.6,33.35],[199.61,34.19],[200.54,35.11],[201.39,36.11],[202.16,37.18],[202.85,38.33],[203.44,39.5],[203.93,40.69],[204.31,41.89],[204.58,43.12],[204.74,44.36],[204.79,45.62],[204.79,70],[195.88,70]],"holes":[]},{"outer":[[169.23,70],[169.23,31.12],[178.14,31.12],[178.14,70],[169.23,70]],"holes":[]},{"outer":[[230.29,70.81],[228.38,70.74],[226.53,70.52],[224.74,70.16],[223.02,69.66],[221.36,69.01],[219.76,68.22],[218.27,67.27],[216.89,66.22],[215.61,65.06],[214.43,63.79],[213.36,62.41],[212.39,60.93],[211.57,59.36],[210.9,57.72],[210.38,56.03],[210.01,54.27],[209.79,52.45],[209.72,50.56],[209.79,48.68],[210.01,46.86],[210.38,45.11],[210.9,43.43],[211.57,41.82],[212.39,40.27],[213.33,38.79],[214.38,37.41],[215.53,36.14],[216.78,34.98],[218.14,33.93],[219.6,32.98],[221.16,32.17],[222.78,31.5],[224.46,30.98],[226.19,30.61],[227.97,30.38],[229.8,30.31],[231.58,30.38],[233.28,30.59],[234.91,30.94],[236.46,31.43],[237.95,32.05],[239.36,32.82],[240.71,33.71],[241.96,34.7],[243.11,35.8],[244.15,37],[245.09,38.3],[245.92,39.71],[246.67,41.2],[247.27,42.76],[247.75,44.38],[248.08,46.08],[248.29,47.84],[248.35,49.67],[248.35,50],[248.34,50.33],[248.31,50.66],[248.28,51],[248.24,51.35],[248.19,51.69],[248.16,52.02],[248.12,52.37],[248.07,52.73],[248.01,53.1],[247.94,53.48],[247.87,53.88],[215.95,53.88],[215.95,46.59],[243.25,46.59],[239.93,49.51],[239.85,48.35],[239.7,47.26],[239.5,46.23],[239.25,45.26],[238.93,44.35],[238.55,43.51],[238.12,42.73],[237.63,42.02],[237.07,41.37],[236.46,40.78],[235.8,40.25],[235.07,39.79],[234.31,39.39],[233.49,39.07],[232.62,38.82],[231.68,38.64],[230.69,38.53],[229.64,38.49],[228.53,38.53],[227.47,38.65],[226.46,38.86],[225.5,39.14],[224.59,39.5],[223.73,39.95],[222.92,40.47],[222.18,41.06],[221.5,41.71],[220.89,42.43],[220.33,43.22],[219.84,44.08],[219.42,44.97],[219.08,45.93],[218.81,46.94],[218.62,48],[218.5,49.13],[218.46,50.32],[218.5,51.51],[218.63,52.65],[218.83,53.74],[219.11,54.78],[219.48,55.77],[219.92,56.72],[220.44,57.6],[221.03,58.42],[221.68,59.17],[222.41,59.85],[223.2,60.46],[224.05,61.01],[224.97,61.45],[225.93,61.82],[226.93,62.1],[227.98,62.3],[229.07,62.43],[230.21,62.47],[231.19,62.44],[232.15,62.35],[233.08,62.2],[233.99,62],[234.87,61.74],[235.72,61.41],[236.56,61.04],[237.36,60.6],[238.11,60.12],[238.81,59.58],[239.47,58.98],[240.09,58.34],[245.76,64.09],[244.78,65.15],[243.74,66.12],[242.62,67],[241.44,67.79],[240.19,68.5],[238.88,69.11],[237.51,69.63],[236.12,70.05],[234.7,70.38],[233.26,70.62],[231.79,70.76],[230.29,70.81]],"holes":[]}]}];

// lune — sit-down e-scooter, built to real scale.  (v2: blended screen head, 10 in wheels, shaped saddle)
// Units: millimetres. Axes: +X = forward, +Y = up, +Z = rider's right. Ground is y = 0.
//
// Key sizes (mm)
//   wheels      10 in (254 dia, 65 wide)     wheelbase 1000
//   deck        640 long x 190 wide x 55 thick, 105 off the ground
//   seat top    650 off the ground
//   handlebar   1035 high, 620 wide
//   screen      iPhone 16 size: display 66 x 143 (body 71.6 x 147.6), tilted 45 deg toward the rider,
//               set into a head that grows smoothly out of the round stem


const DIMENSIONS = {
  wheelDiameter: 254, tyreWidth: 65, wheelbase: 1000,
  deckLength: 640, deckWidth: 190, deckThickness: 55, deckHeight: 105,
  seatHeight: 650, handlebarHeight: 1030, handlebarWidth: 620,
  screenDisplay: [66, 143], screenTilt: 45,
};

function buildScooter(THREE, opts = {}) {
  const root = new THREE.Group();
  root.name = 'lune_scooter';
  const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
  const deg = (d) => (d * Math.PI) / 180;
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };

  // ---------- materials ----------
  const M = (name, color, o = {}) =>
    Object.assign(new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.1 }), { name }, o);
  const mat = {
    frame: M('frame_black_matte', 0x1c1e22, { roughness: 0.62, metalness: 0.15 }),
    satin: M('trim_black_satin', 0x0f1013, { roughness: 0.38, metalness: 0.2 }),
    white: M('fender_white_gloss', 0xf3f4f6, { roughness: 0.16 }),
    tyre: M('tyre_rubber', 0x121212, { roughness: 0.92 }),
    rim: M('rim_graphite', 0x2b2e33, { roughness: 0.35, metalness: 0.6 }),
    grip: M('grip_rubber', 0x151515, { roughness: 0.9 }),
    seat: M('seat_vegan_leather', 0x1e1f22, { roughness: 0.5 }),
    seatBase: M('seat_base_plastic', 0x0d0e10, { roughness: 0.7 }),
    piping: M('seat_piping', 0x2a2c30, { roughness: 0.45 }),
    logoCream: M('logo_cream_glow', 0xf4f1ea, { roughness: 0.4, emissive: new THREE.Color(0xf4f1ea), emissiveIntensity: 0.35 }),
    logoStar: M('logo_star_blue', 0x5ac8fa, { roughness: 0.3, emissive: new THREE.Color(0x5ac8fa), emissiveIntensity: 0.9 }),
    mode: M('led_mode_light', 0x2f7bff, { emissive: new THREE.Color(0x2f7bff), emissiveIntensity: 1.4 }),
    blue: M('led_blue', 0x2f7bff, { emissive: new THREE.Color(0x2f7bff), emissiveIntensity: 1.4 }),
    amber: M('light_amber', 0xffa22b, { emissive: new THREE.Color(0xff8a00), emissiveIntensity: 1 }),
    red: M('light_red', 0xff2b2b, { emissive: new THREE.Color(0xff1010), emissiveIntensity: 1 }),
    head: M('headlight_white', 0xffffff, { emissive: new THREE.Color(0xffffff), emissiveIntensity: 1 }),
    glass: M('screen_cover_glass', 0x050608, { roughness: 0.05, metalness: 0.3 }),
    screen: M('screen_interface', 0xffffff, { roughness: 0.1, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.85 }),
    mirror: M('mirror_glass', 0x9fb0c4, { roughness: 0.12, metalness: 0.55, emissive: new THREE.Color(0x1a2433), emissiveIntensity: 0.6 }),
    chrome: M('metal_brushed', 0xb8bdc3, { roughness: 0.28, metalness: 0.9 }),
    pad: M('unlock_pad', 0x26292f, { roughness: 0.3 }),
    deckMat: M('deck_grip_tape', 0x18191b, { roughness: 1 }),
  };
  root.userData.modeLightMaterial = mat.mode;
  if (opts.screenTexture) { mat.screen.map = opts.screenTexture; mat.screen.emissiveMap = opts.screenTexture; }

  const add = (geo, m, name, pos, rot, parent = root) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.name = name;
    if (pos) mesh.position.copy(pos);
    if (rot) mesh.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
    parent.add(mesh);
    return mesh;
  };
  const both = (fn) => { fn(1, 'R'); fn(-1, 'L'); };

  // Tapered tube along a curve with oval section (zScale squashes across Z).
  const taperTube = (points, rFn, segs = 64, radial = 24, zScale = 1, closed = false) => {
    const curve = new THREE.CatmullRomCurve3(points, closed, 'centripetal');
    const g = new THREE.TubeGeometry(curve, segs, 1, radial, closed);
    const p = g.attributes.position;
    for (let i = 0; i <= segs; i++) {
      const c = curve.getPointAt(i / segs), r = rFn(i / segs);
      for (let j = 0; j <= radial; j++) {
        const k = i * (radial + 1) + j;
        const off = V(p.getX(k), p.getY(k), p.getZ(k)).sub(c).multiplyScalar(r);
        off.z *= zScale;
        p.setXYZ(k, c.x + off.x, c.y + off.y, c.z + off.z);
      }
    }
    g.computeVertexNormals();
    return { g, curve };
  };
  const roundRect = (w, h, r) => {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  const roundBox = (w, h, d, r, bevel) => {
    const b = Math.min(bevel, d / 2 - 0.3, w / 2 - 0.3, h / 2 - 0.3);
    const iw = w - 2 * b, ih = h - 2 * b;
    const g = new THREE.ExtrudeGeometry(roundRect(iw, ih, Math.max(Math.min(r - b, iw / 2 - 0.1, ih / 2 - 0.1), 0.3)), {
      depth: Math.max(d - 2 * b, 0.2), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 4, curveSegments: 12,
    });
    g.translate(0, 0, -Math.max(d - 2 * b, 0.2) / 2);
    return g;
  };
  // Revolve a closed (r, h) profile around the wheel axis (Z). a0/a1 in degrees, 0 = forward, 90 = up.
  const revolve = (profile, segs, a0 = 0, a1 = 360) => {
    const g = new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), segs, deg(a0 + 90), deg(a1 - a0));
    g.rotateX(Math.PI / 2);
    g.computeVertexNormals();
    return g;
  };

  // ---------- wheels (10 in) ----------
  const R = 127, FRONT_X = 500, REAR_X = -500;
  const tyreProfile = [
    [96, -27], [102, -31.5], [112, -32.5], [120, -30.5], [125, -25], [127, -18],
    [127, -14], [124.5, -12.5], [124.5, -8.5], [127, -7], [127, -2], [125, -1], [125, 1], [127, 2],
    [127, 7], [124.5, 8.5], [124.5, 12.5], [127, 14], [127, 18], [125, 25], [120, 30.5], [112, 32.5],
    [102, 31.5], [96, 27], [96, -27],
  ];
  const rimProfile = [[86, -25], [94, -29], [97, -27], [96, -23], [91, -19], [89, 0], [91, 19], [96, 23], [97, 27], [94, 29], [86, 25], [86, -25]];
  const wheel = (x, label, rear) => {
    const g = new THREE.Group(); g.name = `wheel_${label}`; g.position.set(x, R, 0); root.add(g);
    add(revolve(tyreProfile, 96), mat.tyre, `tyre_${label}`, null, null, g);
    add(revolve(rimProfile, 96), mat.rim, `rim_${label}`, null, null, g);
    const hubR = rear ? 62 : 40;
    add(new THREE.CylinderGeometry(hubR, hubR, rear ? 62 : 58, 48), rear ? mat.frame : mat.rim, rear ? `hub_motor_${label}` : `hub_${label}`, null, [Math.PI / 2], g);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + (rear ? 0.26 : 0);
      const len = 90 - hubR + 4;
      add(roundBox(len, 13, 9, 4, 2), mat.rim, `spoke_${label}_${i + 1}`, V(Math.cos(a) * (hubR + len / 2 - 2), Math.sin(a) * (hubR + len / 2 - 2), 0), [0, 0, a], g);
    }
    both((s, side) => { if (rear || s > 0) add(new THREE.TorusGeometry(rear ? 52 : 34, 2.2, 8, 64), mat.mode, `hub_ring_${label}_${side}`, V(0, 0, s * (rear ? 31.5 : 29.5)), null, g); });
    if (!rear) {
      add(revolve([[45, -1], [72, -1], [72, 1], [45, 1], [45, -1]], 64), mat.chrome, `brake_disc_${label}`, V(0, 0, -36), null, g);
      add(roundBox(34, 22, 18, 5, 3), mat.satin, `brake_caliper_${label}`, V(-52, 50, -38), [0, 0, deg(45)], g);
    }
    add(new THREE.CylinderGeometry(9, 9, 100, 16), mat.chrome, `axle_${label}`, null, [Math.PI / 2], g);
    return g;
  };
  wheel(FRONT_X, 'front', false);
  wheel(REAR_X, 'rear', true);

  // fenders: curved shells (C-section) that hug the tyre
  const fenderProfile = [
    [138, -40], [144, -41], [150, -36], [153, -21], [154, 0], [153, 21], [150, 36], [144, 41], [138, 40],
    [139, 37], [144, 35.5], [148, 21], [149, 0], [148, -21], [144, -35.5], [139, -37], [138, -40],
  ];
  add(revolve(fenderProfile, 72, 8, 152), mat.white, 'fender_front', V(FRONT_X, R, 0));
  add(revolve(fenderProfile, 72, 22, 202), mat.white, 'fender_rear', V(REAR_X, R, 0));
  const tl = deg(176);
  add(roundBox(8, 30, 56, 6, 2.5), mat.red, 'tail_light', V(REAR_X + 154 * Math.cos(tl), R + 154 * Math.sin(tl), 0), [0, 0, tl]);
  both((s, side) => add(roundBox(30, 10, 6, 3, 1.5), mat.frame, `fender_stay_rear_${side}`, V(REAR_X - 80, R + 118, s * 44), [0, 0, deg(-35)]));

  // ---------- deck ----------
  const deckGeo = new THREE.ExtrudeGeometry(roundRect(640 - 20, 190 - 20, 40), {
    depth: 55 - 20, bevelEnabled: true, bevelThickness: 10, bevelSize: 10, bevelSegments: 6, curveSegments: 20,
  });
  deckGeo.rotateX(-Math.PI / 2);
  add(deckGeo, mat.frame, 'deck', V(0, 105 + 10, 0));
  add(roundBox(570, 156, 1.6, 30, 0.6), mat.deckMat, 'deck_grip_tape', V(-5, 160.8, 0), [-Math.PI / 2]);
  both((s, side) => add(roundBox(300, 5, 3, 2.4, 1.2), mat.mode, `deck_led_strip_${side}`, V(-75, 134, s * 95.5)));
  // lune logo on both deck sides (real outlines from the Figma logo), reading front-to-back correctly on each side
  const logo = (widthMM, depth, name) => {
    const k = widthMM / LOGO_SIZE[0], grp = new THREE.Group(); grp.name = name;
    for (const part of LOGO) {
      const shapes = part.shapes.map((sh) => {
        const shape = new THREE.Shape(sh.outer.map(([x, y]) => new THREE.Vector2((x - LOGO_SIZE[0] / 2) * k, (LOGO_SIZE[1] / 2 - y) * k)));
        sh.holes.forEach((h) => shape.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2((x - LOGO_SIZE[0] / 2) * k, (LOGO_SIZE[1] / 2 - y) * k)))));
        return shape;
      });
      const g = new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: false, curveSegments: 4 });
      add(g, part.part === 'star' ? mat.logoStar : mat.logoCream, `${name}_${part.part}`, null, null, grp);
    }
    return grp;
  };
  both((s, side) => {
    const L = logo(96, 1.2, `logo_deck_${side}`);
    L.position.set(200, 133, s * 95.2);
    L.rotation.y = s > 0 ? 0 : Math.PI; // faces outward; readable from either side
    root.add(L);
  });
  add(roundBox(540, 150, 18, 30, 8), mat.satin, 'battery_tray', V(0, 100, 0), [-Math.PI / 2]);

  // rear swing arms
  both((s, side) => {
    const { g } = taperTube([V(-300, 132, s * 46), V(-410, 128, s * 46), V(REAR_X, R, s * 46)], (t) => 18 - 5 * t, 32, 20, 0.8);
    add(g, mat.frame, `rear_arm_${side}`);
  });

  // kickstand (folded, left side)
  const ks = taperTube([V(-60, 112, -92), V(-150, 100, -98), V(-250, 92, -100)], () => 7, 16, 10);
  add(ks.g, mat.satin, 'kickstand_L');

  // ---------- stem (oval, tapered) ----------
  const stemPts = [V(250, 140), V(380, 178), V(460, 330), V(456, 560), V(430, 780), V(412, 880)];
  const r0 = 46, r1 = 33, ZS = 0.85;
  const stem = taperTube(stemPts, (t) => lerp(r0, r1, smooth(0, 1, t)), 120, 48, ZS);
  add(stem.g, mat.frame, 'stem');
  const base = add(new THREE.SphereGeometry(r0, 32, 20), mat.frame, 'stem_base_blend', stemPts[0]);
  base.scale.set(1.2, 0.8, ZS);
  both((s, side) => {
    const { g } = taperTube([V(458, 430, s * 34), V(452, 600, s * 32), V(433, 760, s * 29)], () => 2.2, 32, 8);
    add(g, mat.mode, `stem_led_strip_${side}`);
  });

  // ---------- screen head: grows out of the round stem into the tilted screen frame ----------
  const tilt = deg(DIMENSIONS.screenTilt);
  const n1 = V(-Math.cos(tilt), Math.sin(tilt), 0); // screen faces the rider
  // Like the sketch: the round stem flares straight up (a funnel / wedge, not a curved swoop)
  // and is cut at the top by the slanted screen plane.
  const START_T = 0.965;                                   // flare starts a little below the stem top
  const C0 = stem.curve.getPointAt(START_T);
  const n0 = stem.curve.getTangentAt(START_T).normalize(); // stem axis
  const A0 = V(n0.y, -n0.x, 0);                          // forward, perpendicular to the axis
  const rStart = lerp(r0, r1, smooth(0, 1, START_T));
  const C1 = V(398.1, 1015, 0); // screen centre (fixed) // screen centre
  const along1 = V(n1.y, -n1.x, 0), Z = V(0, 0, 1);
  const HA = 43, HB = 83, EX = 5.5; // face: 86 across x 166 along (rounded rectangle)
  const RINGS = 44, MSEG = 72;
  const se = (th, a, b, ex) => {
    const co = Math.cos(th), si = Math.sin(th);
    return [a * Math.sign(co) * Math.pow(Math.abs(co), 2 / ex), b * Math.sign(si) * Math.pow(Math.abs(si), 2 / ex)];
  };
  const facePt = (th, ia = 0, lift = 0) => {
    const [u, v] = se(th, HA - ia, HB - ia * (HB / HA), EX);
    return C1.clone().addScaledVector(Z, u).addScaledVector(along1, v).addScaledVector(n1, lift);
  };
  {
    const rings = [];
    for (let i = 0; i <= RINGS; i++) {
      const t = i / RINGS, s = Math.pow(t, 1.5), ring = [];
      for (let j = 0; j < MSEG; j++) {
        const th = (j / MSEG) * Math.PI * 2;
        const [u0, v0] = se(th, rStart * ZS, rStart, 2);
        const F = facePt(th).sub(C0);
        const uF = F.dot(Z), vF = F.dot(A0), hF = F.dot(n0);
        ring.push(C0.clone().addScaledVector(n0, hF * t).addScaledVector(Z, lerp(u0, uF, s)).addScaledVector(A0, lerp(v0, vF, s)));
      }
      rings.push(ring);
    }
    const ringAt = (ia, lift) => Array.from({ length: MSEG }, (_, j) => facePt((j / MSEG) * Math.PI * 2, ia, lift));
    rings.push(ringAt(1.6, 2.2)); // soft roll-over onto the face
    rings.push(ringAt(4, 3.2));
    const pos = [], idx = [];
    rings.forEach((r) => r.forEach((p) => pos.push(p.x, p.y, p.z)));
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < MSEG; j++) {
      const a = i * MSEG + j, b = i * MSEG + ((j + 1) % MSEG), c = a + MSEG, d = b + MSEG;
      idx.push(a, b, d, a, d, c);
    }
    const centre = C1.clone().addScaledVector(n1, 3.2); const ci = pos.length / 3; pos.push(centre.x, centre.y, centre.z);
    const last = (rings.length - 1) * MSEG;
    for (let j = 0; j < MSEG; j++) idx.push(last + j, last + ((j + 1) % MSEG), ci);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    add(g, mat.frame, 'screen_head');
  }
  // glass + display sit flush in the face
  const basis = new THREE.Matrix4().makeBasis(V(0, 0, 1), along1, n1);
  const face = new THREE.Group(); face.name = 'screen_unit';
  face.position.copy(C1).addScaledVector(n1, 3.25); face.quaternion.setFromRotationMatrix(basis); root.add(face);
  add(roundBox(76, 156, 0.8, 12, 0.3), mat.glass, 'screen_cover_glass', V(0, 0, 0.4), null, face);
  add(new THREE.PlaneGeometry(66, 143), mat.screen, 'screen_display_iphone16', V(0, 0, 0.9), null, face);

  // light strip wrapping the front of the stem right where it flares into the screen head
  {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const ph = deg(-105 + (210 * i) / 40);
      const rr = rStart + 1.6;
      pts.push(C0.clone().addScaledVector(n0, 2).addScaledVector(A0, rr * Math.cos(ph)).addScaledVector(Z, rr * ZS * Math.sin(ph)));
    }
    const strip = taperTube(pts, (t) => 2.6 * (1 - 0.6 * Math.pow(Math.abs(2 * t - 1), 6)), 120, 10, 1);
    add(strip.g, mat.mode, 'head_transition_light_strip');
  }

  // ---------- front fork + lights ----------
  add(roundBox(46, 34, 110, 10, 6), mat.frame, 'fork_crown', V(462, 330, 0));
  both((s, side) => {
    const { g } = taperTube([V(462, 330, s * 48), V(480, 225, s * 48), V(FRONT_X, R, s * 48)], (t) => 14 - 3 * t, 32, 20, 0.85);
    add(g, mat.frame, `fork_leg_${side}`);
  });
  const hlRot = [0, 0, Math.PI / 2 - deg(7)];
  add(new THREE.CylinderGeometry(30, 32, 16, 48), mat.satin, 'headlight_bezel', V(472, 760, 0), hlRot);
  add(new THREE.CylinderGeometry(25, 25, 3, 48), mat.head, 'headlight_lens', V(480, 761, 0), hlRot);
  // tap-to-unlock sign: rider side of the stem, just below the screen head (padlock + contactless waves)
  {
    let t = 0.8; for (let k = 0; k < 40; k++) { const y = stem.curve.getPointAt(t).y; t += (836 - y) / 1200; }
    const c = stem.curve.getPointAt(t), tg = stem.curve.getTangentAt(t).normalize();
    const nrm = V(-tg.y, tg.x, 0); // faces back toward the rider
    const r = lerp(r0, r1, smooth(0, 1, t));
    const sign = new THREE.Group(); sign.name = 'tap_to_unlock_sign';
    sign.position.copy(c).addScaledVector(nrm, r - 1.2);
    sign.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, 1), tg, nrm));
    root.add(sign);
    add(roundBox(30, 38, 2.4, 8, 0.8), mat.pad, 'unlock_pad', V(0, 0, 0.9), null, sign);
    add(roundBox(13, 10.5, 1.6, 2.2, 0.5), mat.blue, 'unlock_icon_lock_body', V(-4, -4, 2.6), null, sign);
    add(new THREE.TorusGeometry(4.2, 1.15, 8, 24, Math.PI), mat.blue, 'unlock_icon_lock_shackle', V(-4, 1.3, 2.6), null, sign);
    [4.5, 7.5, 10.5].forEach((rad, i) => add(new THREE.TorusGeometry(rad, 1, 8, 24, Math.PI / 2), mat.blue, `unlock_icon_wave_${i + 1}`, V(2, -4, 2.6), [0, 0, -Math.PI / 4], sign));
  }

  // ---------- handlebar ----------
  const HB_Y = 1030; // grip height; the bar dips into the head below the screen
  const bar = taperTube(
    [V(352, HB_Y - 8, -310), V(372, HB_Y - 6, -160), V(404, HB_Y - 22, -60), V(422, HB_Y - 34, 0), V(404, HB_Y - 22, 60), V(372, HB_Y - 6, 160), V(352, HB_Y - 8, 310)],
    () => 13.5, 120, 24);
  add(bar.g, mat.frame, 'handlebar');
  both((s, side) => {
    add(new THREE.CylinderGeometry(17.5, 17, 120, 40), mat.grip, `grip_${side}`, V(357, HB_Y - 5, s * 245), [Math.PI / 2, 0, 0]);
    add(new THREE.TorusGeometry(18, 3, 10, 40), mat.grip, `grip_flange_${side}`, V(361, HB_Y - 4, s * 184));
    add(new THREE.CylinderGeometry(16, 16, 14, 40), mat.amber, `turn_signal_${side}`, V(352, HB_Y - 8, s * 314), [Math.PI / 2]);
    add(new THREE.CylinderGeometry(22, 22, 32, 40), mat.satin, `control_pod_${side}`, V(371, HB_Y - 6, s * 162), [Math.PI / 2]);
    const lever = taperTube([V(382, HB_Y - 10, s * 172), V(404, HB_Y - 18, s * 198), V(409, HB_Y - 24, s * 300)], (t) => 5.5 - 1.5 * t, 40, 12, 0.7);
    add(lever.g, mat.satin, `brake_lever_${side}`);
    const cable = taperTube([V(384, HB_Y - 16, s * 158), V(425, HB_Y - 60, s * 120), V(440, HB_Y - 120, s * 40), V(445, HB_Y - 170, s * 16)], () => 2.6, 48, 8);
    add(cable.g, mat.satin, `brake_cable_${side}`);
  });
  // ---------- mirrors: car-style wing mirrors on short arms out of the sides of the screen head ----------
  {
    // housing: flat glass side toward the rider, rounded aero shell toward the front, taller at the outer end
    const shell = (side) => {
      const g = new THREE.SphereGeometry(1, 64, 32);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const outer = side > 0 ? (z + 1) / 2 : (1 - z) / 2; // 0 = inner end (near the screen), 1 = outer end
        const X = x < 0 ? x * 5 : Math.pow(x, 0.8) * 24;
        const Y = Math.sign(y) * Math.pow(Math.abs(y), 0.55) * 25 * (0.82 + 0.3 * outer);
        const Z = Math.sign(z) * Math.pow(Math.abs(z), 0.55) * 47;
        p.setXYZ(i, X, Y, Z);
      }
      g.computeVertexNormals();
      return g;
    };
    both((s, side) => {
      const grp = new THREE.Group(); grp.name = `mirror_${side}`;
      grp.position.set(382, 1136, s * 232);
      grp.rotation.set(0, s * deg(10), 0);
      root.add(grp);
      add(shell(s), mat.frame, `mirror_housing_${side}`, null, null, grp);
      add(roundBox(84, 40, 1, 12, 0.4), mat.mirror, `mirror_glass_${side}`, V(-5.8, 1, s * 3), [0, -Math.PI / 2, 0], grp);
      add(roundBox(4, 5, 34, 2.5, 1), mat.amber, `mirror_turn_repeater_${side}`, V(14, -6, s * 26), [0, s * deg(-8), 0], grp);
      // arm: leaves the side of the head just behind the screen face and sweeps out and up to the housing
      const a0 = C1.clone().addScaledVector(n1, -22); a0.z = s * 36;
      const arm = taperTube([a0, V(406, 1048, s * 92), V(396, 1098, s * 150), V(387, 1128, s * 194)], (t) => lerp(11, 7, t), 40, 16, 1);
      add(arm.g, mat.frame, `mirror_arm_${side}`);
    });
  }

  // right (+Z): Auto-mode button on top, thumb throttle below
  add(new THREE.CylinderGeometry(10, 10, 7, 32), mat.blue, 'auto_mode_button_R', V(371, HB_Y + 19, 162));
  add(roundBox(28, 34, 10, 5, 2.5), mat.satin, 'thumb_throttle_R', V(356, HB_Y - 34, 182), [0, 0, deg(-25)]);
  // left (-Z): two turn-signal paddles below, bell on top
  add(roundBox(20, 24, 8, 4, 2), mat.satin, 'turn_paddle_left_L', V(360, HB_Y - 34, -148), [0, 0, deg(-20)]);
  add(roundBox(20, 24, 8, 4, 2), mat.satin, 'turn_paddle_right_L', V(358, HB_Y - 34, -176), [0, 0, deg(-20)]);
  add(new THREE.SphereGeometry(13, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat.chrome, 'bell_L', V(371, HB_Y + 16, -162));

  // ---------- seat (wide bicycle-style saddle: broad rounded rear, narrower nose, thick underside) ----------
  const SEAT_X = -255, SEAT_TOP = 650, L2 = 160, SC = SEAT_X + 30; // saddle centre sits a little ahead of the post
  const halfW = (s) => lerp(132, 44, smooth(0.3, 0.8, s));                 // 264 wide at the back -> 88 at the nose
  const crown = (s) => lerp(54, 38, smooth(0.3, 0.95, s)) + 5 * smooth(0.16, 0, s); // slight rear kick-up
  const saddle = (scaleTop, bottom, inset) => {
    const g = new THREE.SphereGeometry(1, 112, 56);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const s = (x + 1) / 2;
      const hw = halfW(s) - inset;
      const Z = Math.sign(z) * Math.pow(Math.abs(z), 0.7) * hw;
      const dip = 1 - 0.08 * Math.exp(-(((s - 0.45) / 0.2) ** 2)) * (1 - Math.abs(z));
      const Y = y > 0 ? Math.pow(y, 0.6) * crown(s) * dip * scaleTop : y * bottom;
      p.setXYZ(i, x * (L2 - inset), Y, Z);
    }
    g.computeVertexNormals();
    return g;
  };
  const seatY = SEAT_TOP - 59;
  add(saddle(1, 16, 0), mat.seat, 'seat_cushion', V(SC, seatY, 0));
  add(saddle(0.05, 34, 4), mat.seatBase, 'seat_base_shell', V(SC, seatY - 8, 0));
  {
    const pts = [];
    for (let i = 0; i < 72; i++) {
      const th = (i / 72) * Math.PI * 2, x = Math.cos(th), s = (x + 1) / 2;
      const z = Math.sign(Math.sin(th)) * Math.pow(Math.abs(Math.sin(th)), 0.7) * halfW(s);
      pts.push(V(SC + x * L2 * 0.995, seatY + 1.5, z * 0.995));
    }
    const pip = taperTube(pts, () => 2.8, 288, 8, 1, true);
    add(pip.g, mat.piping, 'seat_piping');
  }
  // thick mount under the saddle, tapering into a slightly thicker post
  add(roundBox(150, 34, 112, 14, 8), mat.satin, 'seat_mount', V(SEAT_X + 5, seatY - 50, 0));
  add(new THREE.CylinderGeometry(34, 25, 40, 48), mat.frame, 'seat_mount_taper', V(SEAT_X, seatY - 87, 0));
  const postTop = seatY - 105, postBot = 160;
  add(new THREE.CylinderGeometry(22, 22, postTop - postBot, 48), mat.frame, 'seat_post', V(SEAT_X, (postTop + postBot) / 2, 0));
  add(new THREE.CylinderGeometry(30, 38, 42, 48), mat.frame, 'seat_post_base', V(SEAT_X, 176, 0));
  add(new THREE.CylinderGeometry(27, 27, 24, 48), mat.satin, 'seat_post_clamp', V(SEAT_X, 400, 0));
  add(roundBox(54, 11, 9, 4, 2), mat.satin, 'seat_quick_release', V(SEAT_X + 40, 400, 18), [0, deg(-20), 0]);

  return root;
}

window.buildScooter = buildScooter;
})();
