/* Real-time 3D artwork, modelled entirely from Three.js primitives. */
import * as T from "three";

export default function initScene() {
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    document.documentElement.classList.add("no-webgl");
    return () => {};
  }
  renderer.setClearColor(0x000000, 0);

  /* ---------- materials and helpers ---------- */
  const mat = (color) => new T.MeshPhysicalMaterial({ color, roughness: .32, metalness: .05, clearcoat: .7, clearcoatRoughness: .25 });
  const NAVY = mat(0x3558c0), ORANGE = mat(0xf17623), WHITE = mat(0xffffff),
        SKY = mat(0x7ea6f2), PINK = mat(0xff5d7a), YELLOW = mat(0xffc53d),
        GREEN = mat(0x2fc48d), GREY = mat(0xc4cde0);

  function mesh(geo, material, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geo, material);
    m.position.set(x, y, z);
    return m;
  }
  function group(...children) {
    const g = new T.Group();
    if (children.length) g.add(...children);
    return g;
  }
  const sphere = (r, m, x, y, z) => mesh(new T.SphereGeometry(r, 32, 24), m, x, y, z);
  const cyl = (a, b, h, m, x, y, z) => mesh(new T.CylinderGeometry(a, b, h, 40), m, x, y, z);
  const cone = (r, h, m, x, y, z) => mesh(new T.ConeGeometry(r, h, 40), m, x, y, z);
  const torus = (r, t, m, x, y, z, arc) => mesh(new T.TorusGeometry(r, t, 20, 64, arc || Math.PI * 2), m, x, y, z);

  function extrude(shape, depth, material) {
    const bevel = Math.min(.08, depth / 3);
    const geo = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 24 });
    geo.translate(0, 0, -depth / 2);
    return new T.Mesh(geo, material);
  }
  function box(w, h, d, r, material, x = 0, y = 0, z = 0) {
    const s = new T.Shape(), l = -w / 2, b = -h / 2;
    r = Math.min(r, w / 2, h / 2);
    s.moveTo(l + r, b);
    s.lineTo(l + w - r, b); s.quadraticCurveTo(l + w, b, l + w, b + r);
    s.lineTo(l + w, b + h - r); s.quadraticCurveTo(l + w, b + h, l + w - r, b + h);
    s.lineTo(l + r, b + h); s.quadraticCurveTo(l, b + h, l, b + h - r);
    s.lineTo(l, b + r); s.quadraticCurveTo(l, b, l + r, b);
    const m = extrude(s, d, material);
    m.position.set(x, y, z);
    return m;
  }
  function polygon(points, depth, material) {
    const s = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
    return extrude(s, depth, material);
  }

  /* ---------- models ---------- */
  // The mascot from the logo: a smiling speech-bubble screen.
  function mascot() {
    const tail = polygon([[.35, -.75], [1.12, -.75], [1.12, -1.55]], .42, NAVY);
    const eyeL = sphere(.17, ORANGE, -.4, .14, .39), eyeR = sphere(.17, ORANGE, .4, .14, .39);
    eyeL.scale.set(1, 1.3, .5); eyeR.scale.copy(eyeL.scale);
    const smile = torus(.42, .055, ORANGE, 0, -.04, .38, Math.PI * .6);
    smile.rotation.z = Math.PI * 1.2;
    const g = group(box(2.3, 1.95, .5, .5, NAVY), tail, box(1.66, 1.32, .12, .2, WHITE, 0, 0, .27), eyeL, eyeR, smile);
    g.userData.eyes = [eyeL, eyeR];
    return g;
  }
  function bulb() {
    const glass = sphere(.5, mat(0xffc53d), 0, .2, 0);
    glass.material.emissive.set(0xff9a1f);
    glass.material.emissiveIntensity = .35;
    const g = group(glass, cyl(.33, .22, .3, glass.material, 0, -.25, 0), cyl(.23, .23, .14, NAVY, 0, -.46, 0), cyl(.19, .19, .12, GREY, 0, -.6, 0), sphere(.09, NAVY, 0, -.69, 0));
    for (let i = 0; i < 5; i++) {
      const a = Math.PI * (i / 4), ray = cyl(.045, .045, .26, ORANGE, Math.cos(a) * .86, .2 + Math.sin(a) * .86, 0);
      ray.rotation.z = a - Math.PI / 2;
      g.add(ray);
    }
    return g;
  }
  function chart() {
    const g = group(box(2.1, .16, .8, .08, WHITE, 0, -.75, 0));
    [[-.6, .55, SKY], [0, .95, NAVY], [.6, 1.4, ORANGE]].forEach(([x, h, m]) => g.add(box(.36, h, .36, .09, m, x, -.67 + h / 2, 0)));
    const line = new T.CatmullRomCurve3([new T.Vector3(-.95, .15, .35), new T.Vector3(-.35, .65, .35), new T.Vector3(.05, .5, .35), new T.Vector3(.8, 1.18, .35)]);
    const head = cone(.17, .34, GREEN, .91, 1.28, .35);
    head.rotation.z = -.83;
    g.add(mesh(new T.TubeGeometry(line, 40, .065, 12, false), GREEN), head);
    return g;
  }
  function target() {
    const g = group();
    [[.95, ORANGE], [.74, WHITE], [.53, ORANGE], [.32, WHITE], [.13, NAVY]].forEach(([r, m], i) => {
      const d = cyl(r, r, .14, m, 0, 0, i * .035);
      d.rotation.x = Math.PI / 2;
      g.add(d);
    });
    const tip = cone(.09, .3, GREY, 0, -.46, 0);
    tip.rotation.x = Math.PI;
    const dart = group(tip, cyl(.045, .045, .8, NAVY, 0, .06, 0));
    [0, Math.PI / 2].forEach((a) => {
      const fin = polygon([[0, .28], [.2, .46], [.2, .66], [0, .52], [-.2, .66], [-.2, .46]], .025, PINK);
      fin.rotation.y = a;
      dart.add(fin);
    });
    dart.rotation.x = Math.PI / 2;
    dart.position.z = .8;
    const holder = group(dart);
    holder.rotation.set(-.3, .35, 0);
    g.add(holder);
    return g;
  }
  function megaphone() {
    const horn = mesh(new T.CylinderGeometry(.7, .22, 1.25, 40, 1, true), ORANGE);
    horn.material = ORANGE.clone();
    horn.material.side = T.DoubleSide;
    horn.rotation.z = -Math.PI / 2;
    const rim = torus(.7, .085, WHITE, .63, 0, 0);
    rim.rotation.y = Math.PI / 2;
    const back = cyl(.27, .27, .45, NAVY, -.8, 0, 0);
    back.rotation.z = Math.PI / 2;
    const handle = box(.19, .7, .22, .08, NAVY, -.45, -.52, 0);
    handle.rotation.z = -.18;
    const g = group(horn, rim, back, handle);
    [.95, 1.25].forEach((r, i) => {
      const wave = torus(r, .045, i ? SKY : NAVY, .1, 0, 0, Math.PI / 3);
      wave.rotation.z = -Math.PI / 6;
      g.add(wave);
    });
    return g;
  }
  function heartMesh(m) {
    const s = new T.Shape();
    s.moveTo(0, -.55);
    s.bezierCurveTo(-.2, -.35, -.7, -.1, -.66, .24);
    s.bezierCurveTo(-.62, .6, -.14, .62, 0, .27);
    s.bezierCurveTo(.14, .62, .62, .6, .66, .24);
    s.bezierCurveTo(.7, -.1, .2, -.35, 0, -.55);
    return extrude(s, .25, m);
  }
  function likeBubble() {
    const heart = heartMesh(WHITE);
    heart.scale.setScalar(.65);
    heart.position.z = .2;
    return group(box(1.15, .95, .28, .3, PINK), polygon([[-.35, -.4], [0, -.4], [-.38, -.72]], .2, PINK), heart);
  }
  function coin() {
    const c = cyl(.34, .34, .1, YELLOW);
    c.rotation.x = Math.PI / 2;
    return group(c, torus(.24, .035, ORANGE, 0, 0, .06), box(.07, .26, .05, .03, ORANGE, 0, 0, .07));
  }
  function magnifier() {
    const lens = mesh(new T.CircleGeometry(.68, 48), new T.MeshPhysicalMaterial({ color: 0xbcd3ff, transparent: true, opacity: .55, roughness: .05, clearcoat: 1 }));
    const handle = cyl(.14, .14, .95, ORANGE, .91, -.91, 0);
    handle.rotation.z = Math.PI / 4;
    const bars = [[-.28, .25], [0, .45], [.28, .68]].map(([x, h]) => box(.17, h, .14, .05, NAVY, x, -.34 + h / 2, -.12));
    return group(torus(.72, .14, NAVY), lens, handle, ...bars);
  }
  function social() {
    const phone = group(box(1.15, 2.05, .18, .2, NAVY), box(.96, 1.75, .06, .1, WHITE, 0, 0, .11),
      box(.76, .68, .05, .08, SKY, 0, .27, .16), sphere(.11, YELLOW, .18, .42, .19),
      box(.76, .11, .04, .05, GREY, 0, -.28, .16), box(.5, .11, .04, .05, GREY, -.13, -.5, .16));
    const like = likeBubble();
    like.scale.setScalar(.8);
    like.position.set(.85, .65, .4);
    const h = heartMesh(ORANGE);
    h.scale.setScalar(.55);
    h.position.set(-.85, -.45, .4);
    return group(phone, like, h);
  }
  function content() {
    const page = group(box(1.4, 1.85, .14, .12, WHITE), box(.9, .18, .05, .06, ORANGE, -.1, .58, .1));
    [.22, -.06, -.34, -.62].forEach((y, i) => page.add(box(i === 3 ? .6 : 1, .1, .04, .04, GREY, i === 3 ? -.2 : 0, y, .1)));
    page.rotation.z = .09;
    const tip = cone(.16, .36, mat(0xffd9b0), 0, -.83, 0), lead = cone(.06, .13, NAVY, 0, -.96, 0);
    tip.rotation.x = lead.rotation.x = Math.PI;
    const pencil = group(cyl(.16, .16, 1.3, YELLOW), tip, lead, cyl(.17, .17, .14, GREY, 0, .72, 0), cyl(.16, .16, .22, PINK, 0, .9, 0));
    pencil.position.set(.7, -.05, .42);
    pencil.rotation.z = -.55;
    return group(page, pencil);
  }
  function envelope() {
    const flap = polygon([[-.98, .62], [.98, .62], [0, -.1]], .07, SKY);
    flap.position.z = .2;
    const badge = sphere(.27, ORANGE, 1.02, .68, .3);
    const paper = box(1.55, 1, .06, .08, WHITE, 0, .5, -.12);
    return group(box(2.1, 1.35, .24, .12, NAVY), paper, flap, badge, sphere(.09, WHITE, 1.02, .68, .56));
  }
  function browser() {
    const g = group(box(2.3, 1.65, .18, .15, NAVY), box(2.1, 1.18, .05, .06, WHITE, 0, -.13, .11));
    [PINK, YELLOW, GREEN].forEach((m, i) => g.add(sphere(.065, m, -.95 + i * .2, .64, .12)));
    g.add(box(.9, .55, .08, .08, SKY, -.48, .02, .17), box(.7, .12, .06, .05, NAVY, .52, .18, .17),
      box(.7, .09, .05, .04, GREY, .52, -.03, .17), box(.55, .2, .1, .09, ORANGE, .45, -.3, .19),
      box(1.85, .16, .06, .06, GREY, 0, -.55, .16));
    const cursor = polygon([[0, 0], [0, -.62], [.15, -.47], [.27, -.72], [.39, -.66], [.27, -.42], [.46, -.4]], .1, ORANGE);
    cursor.position.set(.72, -.38, .55);
    g.add(cursor);
    return g;
  }
  function rocket() {
    const profile = [[0, 1.45], [.22, 1.25], [.42, .9], [.52, .4], [.5, -.2], [.38, -.7], [0, -.7]].map(([x, y]) => new T.Vector2(x, y)).reverse();
    const nose = cone(.34, .52, ORANGE, 0, 1.22, 0);
    const windowRing = torus(.22, .06, NAVY, 0, .42, .52);
    const glass = sphere(.2, SKY, 0, .42, .47);
    glass.scale.z = .5;
    const body = group(mesh(new T.LatheGeometry(profile, 48), WHITE), nose, windowRing, glass, cyl(.28, .36, .22, NAVY, 0, -.8, 0));
    for (let i = 0; i < 3; i++) {
      const fin = polygon([[.36, .05], [.95, -.65], [.95, -1.05], [.36, -.7]], .1, ORANGE);
      const pivot = group(fin);
      pivot.rotation.y = i * Math.PI * 2 / 3 + Math.PI / 6;
      body.add(pivot);
    }
    const flame = group(cone(.28, .9, ORANGE, 0, -.45, 0), cone(.16, .6, YELLOW, 0, -.3, .14));
    flame.children.forEach((c) => (c.rotation.x = Math.PI));
    flame.position.y = -.9;
    body.add(flame);
    body.userData.flame = flame;
    return body;
  }

  /* ---------- line art ---------- */
  const BLUE = 0x4fb8ff, VIOLET = 0x9a6bff, MAGENTA = 0xff4fa3, AMBER = 0xff8a2b;
  const glow = (color, opacity) => new T.MeshBasicMaterial({ color, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false });
  const stroke = (color, opacity) => new T.LineBasicMaterial({ color, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false });

  // Glowing edges traced over every solid part of a model.
  function outline(model, color, opacity) {
    const meshes = [];
    model.traverse((o) => o.isMesh && meshes.push(o));
    meshes.forEach((m) => m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry, 28), stroke(color, opacity))));
    return model;
  }

  // A glowing ring with a comet running around it.
  function orbit(radius, color, tiltX, tiltY, speed) {
    const comet = group(sphere(.075, glow(0xffffff, 1), radius, 0, 0), sphere(.17, glow(color, .45), radius, 0, 0));
    for (let i = 1; i < 14; i++) {
      const a = -i * .045 * Math.sign(speed);
      comet.add(sphere(.065 * (1 - i / 15), glow(color, .8 * (1 - i / 14)), Math.cos(a) * radius, Math.sin(a) * radius, 0));
    }
    const ring = group(torus(radius, .009, glow(color, .55)), comet);
    ring.rotation.set(tiltX, tiltY, 0);
    ring.userData.tick = (t) => (comet.rotation.z = t * speed);
    return ring;
  }

  // A curved beam from a to b with light pulses travelling along it.
  function beam(a, b, color, phase) {
    const mid = a.clone().add(b).multiplyScalar(.5);
    mid.z += 1.1;
    mid.y += .35;
    const curve = new T.QuadraticBezierCurve3(a, mid, b);
    const dots = [0, .5].map(() => sphere(.06, glow(0xffffff, .95)));
    const g = group(mesh(new T.TubeGeometry(curve, 48, .012, 6, false), glow(color, .5)), ...dots);
    g.userData.tick = (t) => dots.forEach((d, i) => curve.getPoint((t * .35 + phase + i * .5) % 1, d.position));
    return g;
  }

  // Ribbons of light: many strands, each a slightly shifted wave.
  function flowView(strands, amp) {
    const scene = new T.Scene();
    const POINTS = 150, lines = [];
    const from = new T.Color(BLUE), via = new T.Color(MAGENTA), to = new T.Color(AMBER), c = new T.Color();
    for (let i = 0; i < strands; i++) {
      const geo = new T.BufferGeometry();
      const pos = new Float32Array(POINTS * 3), col = new Float32Array(POINTS * 3);
      for (let j = 0; j < POINTS; j++) {
        const u = j / (POINTS - 1);
        if (u < .5) c.lerpColors(from, via, u * 2); else c.lerpColors(via, to, u * 2 - 1);
        c.multiplyScalar(Math.pow(Math.sin(Math.PI * u), .6));
        col.set([c.r, c.g, c.b], j * 3);
      }
      geo.setAttribute("position", new T.BufferAttribute(pos, 3));
      geo.setAttribute("color", new T.BufferAttribute(col, 3));
      const line = new T.Line(geo, new T.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .42, blending: T.AdditiveBlending, depthWrite: false }));
      scene.add(line);
      lines.push(line);
    }
    return {
      scene, halfW: 6, halfH: 3.4, cover: true,
      update(t, px, py) {
        const half = this.halfH * Math.max(camera.aspect, 1) * 1.25;
        lines.forEach((line, i) => {
          const k = i / strands, pos = line.geometry.attributes.position;
          for (let j = 0; j < POINTS; j++) {
            const u = j / (POINTS - 1), x = (u * 2 - 1) * half;
            const y = -1.1 + Math.sin(u * 5.2 + t * .55 + k * 2.6) * amp * (.45 + k) + Math.sin(u * 11 - t * .4 + k * 5) * .22 + (u - .5) * 1.4 + py * .2;
            const z = Math.cos(u * 4 + t * .35 + k * 7) * 1.3 - 1;
            pos.setXYZ(j, x + px * .25 * k, y, z);
          }
          pos.needsUpdate = true;
          line.geometry.computeBoundingSphere();
        });
      }
    };
  }

  // A wireframe landscape that scrolls towards the viewer, with a glowing sun.
  function terrainView() {
    const scene = new T.Scene();
    const geo = new T.PlaneGeometry(34, 20, 56, 36);
    geo.rotateX(-Math.PI / 2);
    const colors = [], c = new T.Color(), base = geo.attributes.position;
    for (let i = 0; i < base.count; i++) {
      const u = base.getX(i) / 34 + .5;
      c.lerpColors(new T.Color(BLUE), new T.Color(MAGENTA), u);
      colors.push(c.r, c.g, c.b);
    }
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    const land = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, wireframe: true, transparent: true, opacity: .45 }));
    land.position.set(0, -2.6, -5);
    const sun = group(...[1, 1.35, 1.75, 2.2].map((r, i) => torus(r, .018, glow(i % 2 ? MAGENTA : AMBER, .75 - i * .15))));
    sun.position.set(0, -.9, -9);
    scene.add(land, sun);
    return {
      scene, halfW: 6, halfH: 3, cover: true,
      update(t, px) {
        const pos = geo.attributes.position, step = 20 / 36, shift = (t * 1.2) % step;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), row = Math.floor(i / 57), z = -10 + row * step;
          const zz = z - Math.floor(t * 1.2 / step) * step;   // the hills travel with the grid
          const valley = Math.min(1, Math.abs(x) / 7);
          pos.setY(i, (Math.sin(x * .7 + zz * .9) + Math.sin(x * .33 - zz * .55)) * .85 * valley);
        }
        pos.needsUpdate = true;
        geo.computeBoundingSphere();
        land.position.z = -5 + shift;
        land.position.x = -px * .8;
        sun.children.forEach((ring, i) => ring.scale.setScalar(1 + Math.sin(t * 2 - i * .8) * .05));
      }
    };
  }

  /* ---------- scene setup ---------- */
  function newScene() {
    const scene = new T.Scene();
    const key = new T.DirectionalLight(0xffffff, .8 * Math.PI);
    key.position.set(3, 5, 6);
    const rimA = new T.DirectionalLight(MAGENTA, .9 * Math.PI);
    rimA.position.set(-6, -1, -1);
    const rimB = new T.DirectionalLight(BLUE, .9 * Math.PI);
    rimB.position.set(6, 1, -2);
    scene.add(new T.HemisphereLight(0xffffff, 0x1b2350, .65 * Math.PI), key, rimA, rimB);
    return scene;
  }

  // Each float item bobs and sways around its resting pose.
  function floater(obj, x, y, z, scale, phase, ry = 0) {
    obj.position.set(x, y, z);
    obj.scale.setScalar(scale);
    obj.rotation.y = ry;
    obj.userData.base = { y, ry, phase };
    return obj;
  }
  function animateFloat(o, t) {
    const b = o.userData.base;
    o.position.y = b.y + Math.sin(t * 1.3 + b.phase) * .11;
    o.rotation.y = b.ry + Math.sin(t * .7 + b.phase) * .22;
  }

  function heroView() {
    const scene = newScene(), root = new T.Group();
    scene.add(root);
    const hero = outline(mascot(), 0x8fd0ff, .55);
    const satellites = [
      floater(outline(bulb(), AMBER, .5), 0, 2.25, 0, .9, 1.2),
      floater(outline(chart(), BLUE, .6), 2.4, -1.35, .3, .85, 2.4, -.35),
      floater(outline(target(), MAGENTA, .4), 2.4, 1.3, -.3, .75, 3.3, -.35),
      floater(outline(megaphone(), AMBER, .5), -2.4, 1.1, -.2, .8, 4.1, .35),
      floater(outline(likeBubble(), 0xffffff, .45), -2.35, -1.35, .4, .9, 5, .3)
    ];
    const hub = new T.Vector3(0, -.1, .2);
    const beams = satellites.map((o, i) => beam(hub, o.position.clone(), [AMBER, BLUE, MAGENTA, VIOLET, MAGENTA][i], i * .23));

    const shell = new T.IcosahedronGeometry(3.05, 2);
    const globe = new T.LineSegments(new T.WireframeGeometry(shell), stroke(VIOLET, .13));
    const nodes = new T.Points(shell, new T.PointsMaterial({ color: BLUE, size: .05, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false }));
    const planet = group(globe, nodes);
    planet.position.z = -1.6;

    const rings = [orbit(2.15, BLUE, 1.25, .25, .9), orbit(2.65, MAGENTA, 1.1, -.55, -.65), orbit(3.05, AMBER, 1.5, .1, .45)];
    const floorLines = group(...[1.1, 1.6, 2.15].map((r, i) => torus(r, .012, glow(i % 2 ? MAGENTA : BLUE, .6 - i * .15))));
    floorLines.rotation.x = Math.PI / 2;
    floorLines.position.y = -2.55;

    const coins = [floater(coin(), 1.25, -2.05, 1, .75, .7), floater(coin(), -1.15, -2.15, .6, .6, 2)];
    const floating = [floater(hero, 0, -.1, .3, 1.1, 0), ...satellites, ...coins];
    root.add(planet, floorLines, ...rings, ...beams, ...floating);

    const homes = floating.map((o) => ({ x: o.position.x, z: o.position.z, y: o.userData.base.y, s: o.scale.x }));
    const easeOutBack = (k) => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
    let born = null, spinFrom = -10, now = 0;

    return {
      scene, halfW: 3.35, halfH: 3.15,
      spin() { if (now - spinFrom > 1.4) spinFrom = now; },
      update(t, px, py) {
        now = t;
        born ??= t;
        floating.forEach((o) => animateFloat(o, t));
        // everything bursts out of the centre as the curtain lifts
        floating.forEach((o, i) => {
          const k = reduced ? 1 : Math.min(1, Math.max(0, (t - born - 1.5 - i * .09) / .9));
          const e = easeOutBack(k), home = homes[i];
          o.position.x = home.x * e;
          o.position.y *= e;
          o.position.z = home.z * e;
          o.scale.setScalar(Math.max(.001, home.s * e));
        });
        beams.forEach((b) => (b.visible = reduced || t - born > 2.6));
        const spin = Math.min(1, (t - spinFrom) / 1.4);
        if (spin < 1) hero.rotation.y += Math.PI * 2 * (1 - Math.pow(1 - spin, 3));
        rings.concat(beams).forEach((o) => o.userData.tick(t));
        planet.rotation.y = t * .09;
        planet.rotation.x = Math.sin(t * .2) * .15;
        root.rotation.y = px * .32;
        root.rotation.x = py * .16;
        const blink = t % 4 > 3.85 ? .15 : 1.3;
        hero.userData.eyes.forEach((e) => (e.scale.y = blink));
      }
    };
  }

  const BUILDERS = {
    seo: magnifier, social, ads: target, content, email: envelope, web: browser, mascot, rocket
  };
  const TINTS = { seo: BLUE, social: MAGENTA, ads: AMBER, content: VIOLET, email: BLUE, web: MAGENTA, mascot: BLUE, rocket: AMBER };

  function iconView(name, index) {
    const scene = newScene(), tint = TINTS[name], model = outline(BUILDERS[name](), name === "ads" ? 0xffffff : tint, .5);
    // centre the model so it turns around its own middle
    const center = new T.Box3().setFromObject(model).getCenter(new T.Vector3());
    model.position.sub(center);
    const pivot = group(model);
    const rings = [orbit(1.42, tint, 1.3, .35, 1.1 + index * .05), orbit(1.22, VIOLET, 1.05, -.6, -.8)];
    if (name === "rocket") {
      model.rotation.z = -.5;
      rings.push(orbit(1.75, MAGENTA, 1.45, -.2, .6));
    }
    if (name !== "mascot") scene.add(...rings);
    scene.add(floater(pivot, 0, 0, 0, 1, index * 1.1, -.25));
    const size = name === "rocket" ? [1.95, 1.85] : [1.6, 1.35];
    return {
      scene, halfW: size[0], halfH: size[1],
      update(t) {
        animateFloat(pivot, t);
        rings.forEach((o) => o.userData.tick(t + index));
        if (model.userData.flame) model.userData.flame.scale.y = 1 + Math.sin(t * 22) * .14;
      }
    };
  }

  /* ---------- render loop: one WebGL context, copied to each visible canvas ---------- */
  let frame = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const camera = new T.PerspectiveCamera(30, 1, .1, 100);
  const views = [];

  function add(canvas, view) {
    views.push(Object.assign(view, { canvas, ctx: canvas.getContext("2d"), visible: true }));
  }
  const heroScene = heroView(), heroCanvas = document.getElementById("hero3d");
  const onSpin = () => heroScene.spin();
  heroCanvas.addEventListener("pointerdown", onSpin);
  add(document.getElementById("heroLines"), flowView(34, .75));
  add(heroCanvas, heroScene);
  document.querySelectorAll("canvas.art").forEach((c, i) => add(c, iconView(c.dataset.art, i)));
  document.querySelectorAll("canvas.flow").forEach((c) => add(c, flowView(22, .6)));
  document.querySelectorAll("canvas.terrain").forEach((c) => add(c, terrainView()));

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const onMove = (e) => {
    pointer.x = (e.clientX / window.innerWidth - .5) * 2;
    pointer.y = (e.clientY / window.innerHeight - .5) * 2;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  let bufW = 0, bufH = 0;
  function draw(view, t) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(view.canvas.clientWidth * dpr), h = Math.round(view.canvas.clientHeight * dpr);
    if (!w || !h) return;
    if (view.canvas.width !== w || view.canvas.height !== h) { view.canvas.width = w; view.canvas.height = h; }
    // the shared buffer only ever grows; each view uses its bottom-left corner
    if (w > bufW || h > bufH) {
      bufW = Math.max(w, bufW); bufH = Math.max(h, bufH);
      renderer.setSize(bufW, bufH, false);
    }
    renderer.setViewport(0, 0, w, h);
    renderer.setScissor(0, 0, w, h);
    renderer.setScissorTest(true);
    camera.aspect = w / h;
    const tan = Math.tan(T.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 0, (view.cover ? view.halfH : Math.max(view.halfH, view.halfW / camera.aspect)) / tan + .8);
    camera.updateProjectionMatrix();
    view.update(t, pointer.sx, pointer.sy);
    renderer.render(view.scene, camera);
    view.ctx.clearRect(0, 0, w, h);
    view.ctx.drawImage(renderer.domElement, 0, bufH - h, w, h, 0, 0, w, h);
  }

  let io;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const v = views.find((x) => x.canvas === e.target);
      v.visible = e.isIntersecting;
      if (reduced && v.visible) draw(v, 1);
    }), { rootMargin: "120px" });
    views.forEach((v) => io.observe(v.canvas));
  }

  const still = () => views.forEach((v) => v.visible && draw(v, 1));
  if (reduced) {
    window.addEventListener("resize", still);
    still();
  } else {
    (function loop(ms) {
      pointer.sx += (pointer.x - pointer.sx) * .05;
      pointer.sy += (pointer.y - pointer.sy) * .05;
      views.forEach((v) => v.visible && draw(v, (ms || 0) / 1000));
      frame = requestAnimationFrame(loop);
    })(0);
  }

  return function dispose() {
    cancelAnimationFrame(frame);
    heroCanvas.removeEventListener("pointerdown", onSpin);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("resize", still);
    if (io) io.disconnect();
    views.forEach((v) => v.scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    }));
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
