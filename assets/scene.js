/* Mundo 3D del portafolio.
   Un solo mundo con una "isla" por bloque de contenido; la cámara vuela entre ellas
   siguiendo el scroll. Uso:
     const world = PortfolioScene(canvas, { labels: [...] });
     world.setProgress(f)   // f continuo: 0 = isla 0, 1.5 = entre isla 1 y 2...
     world.setPointer(x, y) // -1..1
     world.setGallery(p)    // 0..1, gira el carrusel de proyectos
*/
(function () {
  "use strict";

  window.PortfolioScene = function (canvas, opts) {
    opts = opts || {};
    const THREE = window.THREE;
    const noop = { ok: false, setProgress() {}, setPointer() {}, setGallery() {}, resize() {}, dispose() {} };

    if (!THREE || !canvas) {
      return noop;
    }

    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    const small = () => window.innerWidth < 900;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, alpha: true, powerPreference: "high-performance" });
    } catch (error) {
      return noop;
    }

    const maxPr = coarse ? 1.35 : 1.75;
    renderer.setPixelRatio(Math.min(maxPr, window.devicePixelRatio || 1));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setClearColor(0x000000, 0);

    // ── Paleta ────────────────────────────────────────────────────────
    const C = {
      bg: 0x060d0f,
      amber: 0xf2b434,
      amberDeep: 0xd79722,
      blue: 0x648ddc,
      green: 0x71db88,
      steel: 0x1b2427,
      steelHi: 0x2b373b,
      white: 0xeff2ec,
    };

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(C.bg, 0.03);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 320);
    camera.position.set(0, 2, 12);

    scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x0b1214, 0.55));
    const key = new THREE.DirectionalLight(0xffd08a, 1.25);
    key.position.set(8, 14, 10);
    scene.add(key);
    const rim = new THREE.DirectionalLight(C.blue, 1.0);
    rim.position.set(-12, 4, -10);
    scene.add(rim);
    const glow = new THREE.PointLight(C.amber, 1.6, 26, 2);
    scene.add(glow);

    const metal = (color, o) =>
      new THREE.MeshStandardMaterial(Object.assign({ color, metalness: 0.72, roughness: 0.34 }, o || {}));
    const lineMat = (color, opacity) =>
      new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const smooth = (t) => t * t * (3 - 2 * t);
    const rand = (a, b) => a + Math.random() * (b - a);

    // Textura circular para puntos
    function dotTexture() {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d");
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(255,255,255,0.55)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      const t = new THREE.CanvasTexture(c);
      return t;
    }
    const DOT = dotTexture();
    const pointsMat = (color, size, opacity) =>
      new THREE.PointsMaterial({
        color,
        size,
        map: DOT,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });

    // ── Islas ─────────────────────────────────────────────────────────
    // pos: centro de la isla · cam: offset de cámara · look: offset del objetivo (desktop)
    const ISLANDS = [
      { pos: V(0, 0, 0), cam: V(0, 1.2, 17.5), look: V(-4.6, 0.3, 0) },
      { pos: V(30, -1, -16), cam: V(6, 9.5, 18), look: V(-5.4, 1.4, 0) },
      { pos: V(58, 2, -4), cam: V(-2, 1, 18), look: V(-5.8, 0, 0) },
      { pos: V(86, 1, -18), cam: V(2, 4.5, 17), look: V(-5.4, 0.2, 0) },
      { pos: V(114, 0, -20), cam: V(0, 3.5, 17), look: V(0, 0.5, 0) },
      { pos: V(140, 0, -4), cam: V(3, -1, 18.5), look: V(-5.6, 0.4, 0) },
      { pos: V(168, -1, -18), cam: V(-3, 6, 18), look: V(-5.6, 0.6, 0) },
      { pos: V(196, 0, -4), cam: V(2, 6.5, 18), look: V(-4.6, -0.4, 0) },
      { pos: V(224, 1, -16), cam: V(0, 1.5, 16), look: V(-4.2, 0.4, 0) },
    ];

    const islands = ISLANDS.map((def) => {
      const group = new THREE.Group();
      group.position.copy(def.pos);
      scene.add(group);
      return { def, group, update: () => {} };
    });

    // ── Ambiente global: polvo y rejilla ──────────────────────────────
    const dustCount = coarse ? 900 : 1900;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = rand(-30, 260);
      dustPos[i * 3 + 1] = rand(-9, 16);
      dustPos[i * 3 + 2] = rand(-48, 16);
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(dustGeo, pointsMat(0xc9d6d2, 0.09, 0.5));
    scene.add(dust);

    const amberDustGeo = new THREE.BufferGeometry();
    const amberPos = new Float32Array(Math.floor(dustCount / 4) * 3);
    for (let i = 0; i < amberPos.length / 3; i++) {
      amberPos[i * 3] = rand(-30, 260);
      amberPos[i * 3 + 1] = rand(-6, 12);
      amberPos[i * 3 + 2] = rand(-40, 10);
    }
    amberDustGeo.setAttribute("position", new THREE.BufferAttribute(amberPos, 3));
    const amberDust = new THREE.Points(amberDustGeo, pointsMat(C.amber, 0.12, 0.55));
    scene.add(amberDust);

    const grid = new THREE.GridHelper(480, 240, C.amberDeep, 0x2a3a3e);
    grid.position.set(112, -6.5, -10);
    grid.material.transparent = true;
    grid.material.opacity = 0.16;
    grid.material.depthWrite = false;
    scene.add(grid);

    // ── 0 · Núcleo (hero) ─────────────────────────────────────────────
    (function buildCore(island) {
      const g = island.group;
      const shell = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.7, 1)),
        lineMat(C.amber, 0.55)
      );
      const inner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.65, 0),
        metal(C.steelHi, { flatShading: true, emissive: 0x2a1b04, emissiveIntensity: 0.6 })
      );
      const heart = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 32, 32),
        new THREE.MeshBasicMaterial({ color: C.amber })
      );
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: DOT, color: C.amber, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      halo.scale.set(5.5, 5.5, 1);
      g.add(shell, inner, heart, halo);

      const rings = [];
      [
        [3.5, 0.03, 0.9, 0.2, C.white, 0.5],
        [4.1, 0.022, -0.5, 0.9, C.amber, 0.75],
        [4.75, 0.016, 1.4, -0.4, C.blue, 0.65],
      ].forEach(([r, t, rx, ry, color, op]) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, t, 8, 160),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op })
        );
        ring.rotation.set(rx, ry, 0);
        const sat = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), metal(color, { emissive: color, emissiveIntensity: 0.6 }));
        sat.position.x = r;
        ring.add(sat);
        rings.push(ring);
        g.add(ring);
      });

      const n = coarse ? 380 : 700;
      const shellGeo = new THREE.BufferGeometry();
      const sp = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
        const th = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = rand(5.4, 6.6);
        sp[i * 3] = r * Math.sin(phi) * Math.cos(th);
        sp[i * 3 + 1] = r * Math.cos(phi);
        sp[i * 3 + 2] = r * Math.sin(phi) * Math.sin(th);
      }
      shellGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
      const cloud = new THREE.Points(shellGeo, pointsMat(C.white, 0.07, 0.6));
      g.add(cloud);

      island.update = (t, a) => {
        shell.rotation.y = t * 0.12;
        shell.rotation.x = t * 0.05;
        inner.rotation.y = -t * 0.3;
        inner.rotation.z = t * 0.18;
        rings[0].rotation.z = t * 0.35;
        rings[1].rotation.z = -t * 0.25;
        rings[2].rotation.z = t * 0.18;
        cloud.rotation.y = -t * 0.04;
        const pulse = 1 + Math.sin(t * 2.2) * 0.08;
        heart.scale.setScalar(pulse);
        halo.material.opacity = 0.35 + 0.25 * a + Math.sin(t * 2.2) * 0.06;
        g.scale.setScalar(0.75 + 0.25 * a);
      };
    })(islands[0]);

    // ── 1 · Barras de valor ───────────────────────────────────────────
    (function buildBars(island) {
      const g = island.group;
      const cols = 7, rows = 5, gap = 1.05;
      const base = new THREE.Mesh(new THREE.BoxGeometry(cols * gap + 1, 0.2, rows * gap + 1), metal(C.steel, { roughness: 0.8, metalness: 0.2 }));
      base.position.y = -0.1;
      const baseEdge = new THREE.LineSegments(new THREE.EdgesGeometry(base.geometry), lineMat(C.amber, 0.35));
      baseEdge.position.copy(base.position);
      g.add(base, baseEdge);

      const barGeo = new THREE.BoxGeometry(0.72, 1, 0.72);
      barGeo.translate(0, 0.5, 0);
      const capGeo = new THREE.BoxGeometry(0.74, 0.06, 0.74);
      const bars = [];
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const highlight = (i + j) % 4 === 0;
          const bar = new THREE.Mesh(barGeo, metal(highlight ? 0x3a3020 : C.steelHi));
          const cap = new THREE.Mesh(capGeo, new THREE.MeshBasicMaterial({ color: highlight ? C.amber : 0x9fb2b6 }));
          const x = (i - (cols - 1) / 2) * gap;
          const z = (j - (rows - 1) / 2) * gap;
          bar.position.set(x, 0, z);
          cap.position.set(x, 0, z);
          const target = 0.6 + Math.pow((i + 1) / cols, 1.6) * 4.2 + Math.sin(j * 1.7) * 0.5;
          bars.push({ bar, cap, target, i, j });
          g.add(bar, cap);
        }
      }

      // Línea de tendencia flotante
      const pts = [];
      for (let i = 0; i <= 40; i++) {
        const x = (i / 40 - 0.5) * cols * gap;
        pts.push(V(x, 5.6 + Math.sin(i * 0.45) * 0.35 + (i / 40) * 1.4, -rows * 0.6));
      }
      const trend = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat(C.amber, 0.9));
      trend.geometry.setDrawRange(0, 0);
      g.add(trend);

      g.rotation.y = -0.5;

      island.update = (t, a) => {
        const grow = smooth(clamp(a * 1.25, 0, 1));
        for (const b of bars) {
          const h = Math.max(0.05, b.target * grow + Math.sin(t * 1.4 + b.i * 0.6 + b.j) * 0.12 * grow);
          b.bar.scale.y = h;
          b.cap.position.y = h + 0.03;
        }
        trend.geometry.setDrawRange(0, Math.floor(41 * grow));
        g.rotation.y = -0.5 + Math.sin(t * 0.2) * 0.12;
      };
    })(islands[1]);

    // ── 2 · Red de integración ────────────────────────────────────────
    (function buildNetwork(island) {
      const g = island.group;
      const N = 28;
      const nodes = [];
      for (let i = 0; i < N; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
        const th = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 4.2 + rand(-0.6, 0.6);
        nodes.push(V(r * Math.sin(phi) * Math.cos(th) * 1.2, r * Math.cos(phi) * 0.8, r * Math.sin(phi) * Math.sin(th)));
      }
      const hubGeo = new THREE.IcosahedronGeometry(0.28, 1);
      const nodeGeo = new THREE.SphereGeometry(0.13, 16, 16);
      nodes.forEach((p, i) => {
        const hub = i % 6 === 0;
        const m = new THREE.Mesh(
          hub ? hubGeo : nodeGeo,
          hub
            ? metal(C.amber, { emissive: C.amber, emissiveIntensity: 0.5 })
            : metal(0x9fb2b6, { emissive: C.blue, emissiveIntensity: 0.25 })
        );
        m.position.copy(p);
        g.add(m);
      });
      // Aristas: cada nodo con sus 3 vecinos más cercanos
      const edges = [];
      const seen = new Set();
      nodes.forEach((p, i) => {
        nodes
          .map((q, j) => ({ j, d: p.distanceToSquared(q) }))
          .filter((o) => o.j !== i)
          .sort((a, b) => a.d - b.d)
          .slice(0, 3)
          .forEach(({ j }) => {
            const k = i < j ? i + "-" + j : j + "-" + i;
            if (!seen.has(k)) {
              seen.add(k);
              edges.push([i, j]);
            }
          });
      });
      const ep = new Float32Array(edges.length * 6);
      edges.forEach(([i, j], k) => {
        ep.set([nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z], k * 6);
      });
      const eg = new THREE.BufferGeometry();
      eg.setAttribute("position", new THREE.BufferAttribute(ep, 3));
      g.add(new THREE.LineSegments(eg, lineMat(0x8fb0e8, 0.32)));

      // Pulsos de datos
      const P = coarse ? 30 : 56;
      const pulses = [];
      const pp = new Float32Array(P * 3);
      for (let i = 0; i < P; i++) {
        pulses.push({ e: edges[Math.floor(Math.random() * edges.length)], t: Math.random(), s: rand(0.35, 0.9), dir: Math.random() > 0.5 });
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
      const pulsePts = new THREE.Points(pg, pointsMat(C.amber, 0.32, 1));
      g.add(pulsePts);

      const tmp = V(0, 0, 0);
      let last = 0;
      island.update = (t, a) => {
        const dt = Math.min(0.05, t - last);
        last = t;
        pulses.forEach((p, i) => {
          p.t += dt * p.s;
          if (p.t >= 1) {
            p.t = 0;
            const end = p.dir ? p.e[1] : p.e[0];
            const next = edges.filter((e) => e[0] === end || e[1] === end);
            p.e = next[Math.floor(Math.random() * next.length)] || p.e;
            p.dir = p.e[0] === end;
          }
          const A = nodes[p.dir ? p.e[0] : p.e[1]];
          const B = nodes[p.dir ? p.e[1] : p.e[0]];
          tmp.copy(A).lerp(B, p.t);
          pp[i * 3] = tmp.x;
          pp[i * 3 + 1] = tmp.y;
          pp[i * 3 + 2] = tmp.z;
        });
        pg.attributes.position.needsUpdate = true;
        g.rotation.y = t * 0.08;
        g.rotation.x = Math.sin(t * 0.15) * 0.12;
        g.scale.setScalar(0.8 + 0.2 * a);
      };
    })(islands[2]);

    // ── 3 · Agente con rutinas ────────────────────────────────────────
    (function buildAgent(island) {
      const g = island.group;
      const R = 4.2;
      const dial = new THREE.Group();
      dial.rotation.x = -1.05;
      g.add(dial);

      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.2, 0),
        metal(C.steelHi, { flatShading: true, emissive: 0x2a1b04, emissiveIntensity: 0.7 })
      );
      const coreEdges = new THREE.LineSegments(new THREE.EdgesGeometry(core.geometry), lineMat(C.amber, 0.8));
      core.add(coreEdges);
      g.add(core);

      const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.03, 8, 180), new THREE.MeshBasicMaterial({ color: C.white, transparent: true, opacity: 0.35 }));
      dial.add(ring);
      for (let k = 0; k < 60; k++) {
        const major = k % 5 === 0;
        const tick = new THREE.Mesh(
          new THREE.BoxGeometry(0.04, major ? 0.42 : 0.18, 0.04),
          new THREE.MeshBasicMaterial({ color: major ? C.amber : 0x8a9a9c, transparent: true, opacity: major ? 0.9 : 0.4 })
        );
        const a = (k / 60) * Math.PI * 2;
        tick.position.set(Math.cos(a) * (R + 0.45), Math.sin(a) * (R + 0.45), 0);
        tick.rotation.z = a - Math.PI / 2;
        dial.add(tick);
      }
      const hand = new THREE.Mesh(new THREE.BoxGeometry(R - 0.3, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: C.amber }));
      hand.geometry.translate((R - 0.3) / 2, 0, 0);
      dial.add(hand);

      // Rutinas: nodos sobre el dial
      const angles = [0.35, 1.6, 2.7, 3.9, 5.2];
      const routines = angles.map((a) => {
        const node = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), metal(0x55656a, { emissive: C.amber, emissiveIntensity: 0 }));
        node.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
        dial.add(node);
        return { node, a, heat: 0 };
      });

      // Paquetes de trabajo: rutina → núcleo (ámbar) → salida (verde)
      const packets = [];
      const pkGeo = new THREE.SphereGeometry(0.11, 12, 12);
      for (let k = 0; k < 10; k++) {
        const m = new THREE.Mesh(pkGeo, new THREE.MeshBasicMaterial({ color: C.amber, transparent: true, opacity: 0 }));
        g.add(m);
        packets.push({ m, t: 1, from: V(0, 0, 0), out: V(0, 0, 0) });
      }
      const tmpW = V(0, 0, 0);
      const launch = (r) => {
        const p = packets.find((q) => q.t >= 1);
        if (!p) return;
        r.node.getWorldPosition(tmpW);
        p.from.copy(g.worldToLocal(tmpW.clone()));
        p.out.set(rand(-1, 1), rand(0.6, 1.2), rand(-1, 1)).normalize().multiplyScalar(7);
        p.t = 0;
      };

      let lastAngle = 0;
      let pulse = 0;
      let prev = 0;
      island.update = (t, a) => {
        const dt = Math.min(0.05, Math.max(0, t - prev));
        prev = t;
        const angle = (t * 0.55) % (Math.PI * 2);
        hand.rotation.z = angle;
        routines.forEach((r) => {
          const crossed = lastAngle <= angle ? r.a > lastAngle && r.a <= angle : r.a > lastAngle || r.a <= angle;
          if (crossed) {
            r.heat = 1;
            launch(r);
          }
          r.heat = Math.max(0, r.heat - dt * 0.9);
          r.node.material.emissiveIntensity = r.heat * 1.2;
          r.node.scale.setScalar(1 + r.heat * 0.4);
          r.node.rotation.set(t * 0.6, t * 0.8, 0);
        });
        lastAngle = angle;
        packets.forEach((p) => {
          if (p.t >= 1) {
            p.m.material.opacity = 0;
            return;
          }
          p.t = Math.min(1, p.t + dt * 0.6);
          if (p.t < 0.5) {
            const u = smooth(p.t / 0.5);
            p.m.position.copy(p.from).lerp(V(0, 0, 0), u);
            p.m.material.color.setHex(C.amber);
            p.m.material.opacity = 1;
            if (p.t + dt * 0.6 >= 0.5) pulse = 1;
          } else {
            const u = smooth((p.t - 0.5) / 0.5);
            p.m.position.set(0, 0, 0).lerp(p.out, u);
            p.m.material.color.setHex(C.green);
            p.m.material.opacity = 1 - u;
          }
        });
        pulse = Math.max(0, pulse - dt * 1.5);
        core.rotation.y = t * 0.5;
        core.rotation.x = Math.sin(t * 0.4) * 0.3;
        core.scale.setScalar(1 + pulse * 0.25);
        core.material.emissiveIntensity = 0.5 + pulse * 1.5;
        g.rotation.y = Math.sin(t * 0.2) * 0.25 + 0.2;
        g.scale.setScalar(0.82 + 0.18 * a);
      };
    })(islands[3]);

    // ── 4 · Carrusel de proyectos ─────────────────────────────────────
    let galleryP = 0;
    (function buildCarousel(island) {
      const g = island.group;
      const labels = (opts.labels && opts.labels.length ? opts.labels : ["Proyecto"]).slice(0, 10);
      const R = 6.4;
      const panels = [];
      labels.forEach((label, i) => {
        const c = document.createElement("canvas");
        c.width = 512;
        c.height = 320;
        const x = c.getContext("2d");
        x.fillStyle = "#0b1619";
        x.fillRect(0, 0, 512, 320);
        x.strokeStyle = "rgba(239,242,236,0.08)";
        for (let k = 0; k < 512; k += 32) {
          x.beginPath(); x.moveTo(k, 0); x.lineTo(k, 320); x.stroke();
        }
        for (let k = 0; k < 320; k += 32) {
          x.beginPath(); x.moveTo(0, k); x.lineTo(512, k); x.stroke();
        }
        x.fillStyle = "#f2b434";
        x.fillRect(0, 0, 512, 6);
        x.font = "600 22px 'Space Grotesk', Arial, sans-serif";
        x.fillStyle = "#a5afad";
        x.fillText(String(i + 1).padStart(2, "0"), 28, 48);
        x.font = "600 40px 'Space Grotesk', Arial, sans-serif";
        x.fillStyle = "#eff2ec";
        x.fillText(label, 28, 100, 456);
        // mini gráfica
        x.strokeStyle = i % 2 ? "#648ddc" : "#f2b434";
        x.lineWidth = 3;
        x.beginPath();
        for (let k = 0; k <= 24; k++) {
          const px = 28 + k * 19;
          const py = 250 - (Math.sin(k * 0.55 + i) * 26 + k * 3.2);
          k ? x.lineTo(px, py) : x.moveTo(px, py);
        }
        x.stroke();
        x.fillStyle = "rgba(242,180,52,0.18)";
        for (let k = 0; k < 6; k++) {
          const h = 20 + ((k * 37 + i * 13) % 60);
          x.fillRect(330 + k * 28, 290 - h, 18, h);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 4;

        const pivot = new THREE.Group();
        const ang = (i / labels.length) * Math.PI * 2;
        pivot.rotation.y = ang;
        const panel = new THREE.Group();
        panel.position.z = R;
        const face = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.95, side: THREE.DoubleSide }));
        const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.3, 2.1, 0.08)), lineMat(C.amber, 0.6));
        const back = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2.1, 0.06), metal(C.steel));
        back.position.z = -0.06;
        panel.add(back, face, frame);
        pivot.add(panel);
        g.add(pivot);
        panels.push({ panel, ang });
      });

      const floor = new THREE.Mesh(
        new THREE.RingGeometry(R - 0.4, R + 0.4, 96),
        new THREE.MeshBasicMaterial({ color: C.amber, transparent: true, opacity: 0.12, side: THREE.DoubleSide })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -1.6;
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 6, 8), new THREE.MeshBasicMaterial({ color: C.amber, transparent: true, opacity: 0.5 }));
      g.add(floor, core);

      let spin = 0;
      island.update = (t, a) => {
        const target = -galleryP * Math.PI * 2 * (1 - 1 / labels.length);
        spin += (target - spin) * 0.08;
        g.rotation.y = spin + t * 0.03;
        panels.forEach((p, i) => {
          p.panel.position.y = Math.sin(t * 0.8 + i) * 0.18;
        });
        g.scale.setScalar(0.82 + 0.18 * a);
      };
    })(islands[4]);

    // ── 5 · Hélice de trayectoria ─────────────────────────────────────
    (function buildHelix(island) {
      const g = island.group;
      const n = 56;
      const sGeo = new THREE.SphereGeometry(0.11, 12, 12);
      const mA = metal(C.amber, { emissive: C.amber, emissiveIntensity: 0.45 });
      const mB = metal(0x9fb2b6, { emissive: C.blue, emissiveIntensity: 0.35 });
      const rung = [];
      for (let i = 0; i < n; i++) {
        const y = (i / n - 0.5) * 11;
        const a = i * 0.36;
        const p1 = V(Math.cos(a) * 2, y, Math.sin(a) * 2);
        const p2 = V(Math.cos(a + Math.PI) * 2, y, Math.sin(a + Math.PI) * 2);
        const s1 = new THREE.Mesh(sGeo, mA);
        const s2 = new THREE.Mesh(sGeo, mB);
        s1.position.copy(p1);
        s2.position.copy(p2);
        g.add(s1, s2);
        if (i % 2 === 0) {
          rung.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
        }
      }
      const rg = new THREE.BufferGeometry();
      rg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(rung), 3));
      g.add(new THREE.LineSegments(rg, lineMat(C.white, 0.18)));
      const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 12, 8), new THREE.MeshBasicMaterial({ color: C.amber, transparent: true, opacity: 0.45 }));
      g.add(axis);
      // Anillos de hitos
      const milestones = [];
      for (let k = 0; k < 5; k++) {
        const m = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.015, 6, 96), new THREE.MeshBasicMaterial({ color: k === 4 ? C.amber : C.white, transparent: true, opacity: 0.25 }));
        m.rotation.x = Math.PI / 2;
        m.position.y = -4.4 + k * 2.2;
        milestones.push(m);
        g.add(m);
      }
      g.rotation.z = 0.28;
      island.update = (t, a) => {
        g.rotation.y = t * 0.25;
        milestones.forEach((m, k) => {
          m.material.opacity = 0.12 + 0.4 * Math.max(0, Math.sin(t * 1.2 - k * 0.8));
        });
        g.scale.setScalar(0.8 + 0.2 * a);
      };
    })(islands[5]);

    // ── 6 · Monedas: costo empleado vs. contratista ───────────────────
    (function buildCoins(island) {
      const g = island.group;
      const coinGeo = new THREE.CylinderGeometry(1, 1, 0.2, 48);
      const steelCoin = metal(0x56666b, { metalness: 0.9, roughness: 0.28 });
      const goldCoin = metal(C.amber, { metalness: 0.95, roughness: 0.22, emissive: 0x3a2400, emissiveIntensity: 0.5 });
      const stackA = [], stackB = [];
      for (let i = 0; i < 22; i++) {
        const c = new THREE.Mesh(coinGeo, steelCoin);
        c.position.set(-1.6, i * 0.22, 0);
        stackA.push(c);
        g.add(c);
      }
      for (let i = 0; i < 15; i++) {
        const c = new THREE.Mesh(coinGeo, goldCoin);
        c.position.set(1.6, i * 0.22, 0);
        stackB.push(c);
        g.add(c);
      }
      // Diferencia: anillos fantasma sobre la pila dorada
      const ghosts = [];
      for (let i = 15; i < 22; i++) {
        const r = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(1, 1, 0.2, 24)), lineMat(C.green, 0.35));
        r.position.set(1.6, i * 0.22, 0);
        ghosts.push(r);
        g.add(r);
      }
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.4, 0.18, 64), metal(C.steel, { roughness: 0.85, metalness: 0.2 }));
      plate.position.y = -0.22;
      g.add(plate);
      g.position.y -= 2.2;

      island.update = (t, a) => {
        const fill = smooth(clamp(a * 1.3, 0, 1));
        const place = (stack, delayStep) =>
          stack.forEach((c, i) => {
            const local = clamp(fill * (stack.length + 6) - i * delayStep, 0, 1);
            c.visible = local > 0.01;
            c.position.y = i * 0.22 + (1 - smooth(local)) * 4;
            c.rotation.y = t * 0.6 + i * 0.3;
          });
        place(stackA, 1);
        place(stackB, 1);
        ghosts.forEach((r, i) => {
          r.material.opacity = 0.15 + 0.3 * fill * (0.5 + 0.5 * Math.sin(t * 2 - i * 0.6));
        });
        g.rotation.y = Math.sin(t * 0.3) * 0.4 + 0.3;
      };
    })(islands[6]);

    // ── 7 · Oleoducto / proceso ───────────────────────────────────────
    (function buildPipeline(island) {
      const g = island.group;
      const curve = new THREE.CatmullRomCurve3([
        V(-7, -1.5, 2), V(-4.5, 0.6, -1), V(-1.5, -0.6, 1.5), V(1.2, 1.2, -1.2), V(4, -0.4, 1.4), V(7, 1.4, -0.8),
      ]);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, 0.26, 16, false), metal(C.steelHi, { metalness: 0.85, roughness: 0.3 }));
      const tubeWire = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 100, 0.34, 8, false),
        new THREE.MeshBasicMaterial({ color: C.amber, wireframe: true, transparent: true, opacity: 0.08 })
      );
      g.add(tube, tubeWire);

      const stations = [0.12, 0.38, 0.64, 0.9].map((u, k) => {
        const p = curve.getPointAt(u);
        const tan = curve.getTangentAt(u);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.06, 10, 48), metal(C.amber, { emissive: C.amber, emissiveIntensity: 0.3 }));
        ring.position.copy(p);
        ring.lookAt(p.clone().add(tan));
        const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.24, 24), metal(0x66767b));
        flange.position.copy(p);
        flange.quaternion.setFromUnitVectors(V(0, 1, 0), tan);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, Math.max(0.2, p.y + 4), 0.16), metal(C.steel));
        post.position.set(p.x, (p.y - 4) / 2 - 0.2, p.z);
        g.add(ring, flange, post);
        return { ring, k };
      });

      const F = coarse ? 70 : 140;
      const fp = new Float32Array(F * 3);
      const fg = new THREE.BufferGeometry();
      fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
      const offsets = Array.from({ length: F }, () => [Math.random(), rand(-0.18, 0.18), rand(-0.18, 0.18)]);
      g.add(new THREE.Points(fg, pointsMat(C.amber, 0.2, 0.95)));
      const tmp = V(0, 0, 0);
      g.rotation.y = -0.35;

      island.update = (t, a) => {
        offsets.forEach((o, i) => {
          const u = (o[0] + t * 0.06) % 1;
          curve.getPointAt(u, tmp);
          fp[i * 3] = tmp.x + o[1];
          fp[i * 3 + 1] = tmp.y + o[2];
          fp[i * 3 + 2] = tmp.z + o[1];
        });
        fg.attributes.position.needsUpdate = true;
        stations.forEach(({ ring, k }) => {
          const s = 1 + 0.18 * Math.max(0, Math.sin(t * 1.6 - k * 1.1));
          ring.scale.setScalar(s);
          ring.material.emissiveIntensity = 0.2 + 0.6 * Math.max(0, Math.sin(t * 1.6 - k * 1.1));
        });
        g.rotation.y = -0.35 + Math.sin(t * 0.18) * 0.15;
        g.scale.setScalar(0.85 + 0.15 * a);
      };
    })(islands[7]);

    // ── 8 · Globo de contacto ─────────────────────────────────────────
    (function buildGlobe(island) {
      const g = island.group;
      const R = 3.6;
      const n = coarse ? 900 : 1600;
      const gp = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
        const th = Math.PI * (1 + Math.sqrt(5)) * i;
        gp[i * 3] = R * Math.sin(phi) * Math.cos(th);
        gp[i * 3 + 1] = R * Math.cos(phi);
        gp[i * 3 + 2] = R * Math.sin(phi) * Math.sin(th);
      }
      const gg = new THREE.BufferGeometry();
      gg.setAttribute("position", new THREE.BufferAttribute(gp, 3));
      g.add(new THREE.Points(gg, pointsMat(0xbfd0cc, 0.07, 0.75)));
      g.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 48, 48), new THREE.MeshBasicMaterial({ color: 0x08141a, transparent: true, opacity: 0.85 })));

      // Bogotá aprox. como origen de los arcos
      const fromLatLon = (lat, lon, r) => {
        const phi = ((90 - lat) * Math.PI) / 180;
        const th = ((lon + 180) * Math.PI) / 180;
        return V(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
      };
      const origin = fromLatLon(4.6, -74.1, R);
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), new THREE.MeshBasicMaterial({ color: C.amber }));
      pin.position.copy(origin);
      g.add(pin);
      const targets = [[40.4, -3.7], [25.8, -80.2], [19.4, -99.1], [-33.4, -70.6], [-23.5, -46.6], [51.5, -0.1], [37.8, -122.4], [-12, -77]];
      const arcs = targets.map(([la, lo], k) => {
        const end = fromLatLon(la, lo, R);
        const mid = origin.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(R + 1.1 + origin.distanceTo(end) * 0.12);
        const pts = new THREE.QuadraticBezierCurve3(origin, mid, end).getPoints(60);
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat(k % 2 ? C.blue : C.amber, 0.85));
        g.add(line);
        return { line, k };
      });
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(R + 1.4, 0.012, 6, 160), new THREE.MeshBasicMaterial({ color: C.amber, transparent: true, opacity: 0.4 }));
      orbit.rotation.x = Math.PI / 2.4;
      g.add(orbit);
      g.rotation.set(0.25, 2.2, 0);

      island.update = (t, a) => {
        g.rotation.y = 2.2 + t * 0.1;
        arcs.forEach(({ line, k }) => {
          const cycle = (t * 0.35 + k * 0.17) % 1.4;
          line.geometry.setDrawRange(0, Math.floor(61 * clamp(cycle, 0, 1)));
        });
        orbit.rotation.z = t * 0.2;
        g.scale.setScalar(0.8 + 0.2 * a);
      };
    })(islands[8]);

    // ── Cámara ────────────────────────────────────────────────────────
    let progress = 0;
    let shown = 0;
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const camPos = V(0, 0, 0), camLook = V(0, 0, 0), curLook = V(0, 0, 0);
    const tmpA = V(0, 0, 0), tmpB = V(0, 0, 0), tmpC = V(0, 0, 0), tmpD = V(0, 0, 0);

    function frame(i, outPos, outLook) {
      const d = ISLANDS[i];
      const mobile = small();
      outPos.copy(d.pos).add(d.cam);
      if (mobile) {
        outPos.add(V(0, 0.8, 4));
        outLook.copy(d.pos).add(V(0, d.look.y + 1.4, 0));
      } else {
        outLook.copy(d.pos).add(d.look);
      }
    }

    function updateCamera() {
      const max = ISLANDS.length - 1;
      const f = clamp(shown, 0, max);
      const i = Math.min(max - 1, Math.floor(f));
      const t = smooth(clamp(f - i, 0, 1));
      frame(i, tmpA, tmpB);
      frame(i + 1, tmpC, tmpD);
      camPos.copy(tmpA).lerp(tmpC, t);
      camLook.copy(tmpB).lerp(tmpD, t);
      // Arco de vuelo: se eleva y se aleja a mitad de camino
      const arc = Math.sin(Math.PI * t);
      camPos.y += arc * 3.2;
      camPos.z += arc * 7;
      camPos.x += pointer.sx * 0.9;
      camPos.y += pointer.sy * 0.6;
      camera.position.copy(camPos);
      curLook.lerp(camLook, 0.25);
      camera.lookAt(curLook);
      glow.position.copy(ISLANDS[Math.round(f)].pos).add(V(0, 1.5, 3));
    }

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w < 600 ? 50 : w < 900 ? 44 : 36;
      camera.updateProjectionMatrix();
    }

    // ── Bucle ─────────────────────────────────────────────────────────
    let running = true;
    let raf = 0;
    const clock = new THREE.Clock();
    let time = 0;

    function tick() {
      raf = requestAnimationFrame(tick);
      if (!running) {
        return;
      }
      const dt = Math.min(0.05, clock.getDelta());
      time += reduce ? 0 : dt;
      shown += (progress - shown) * (reduce ? 1 : 0.075);
      pointer.sx += (pointer.x - pointer.sx) * 0.05;
      pointer.sy += (pointer.y - pointer.sy) * 0.05;

      islands.forEach((isl, i) => {
        const dist = Math.abs(shown - i);
        const visible = dist < 1.6;
        isl.group.visible = visible;
        if (visible) {
          isl.update(time + i * 3, clamp(1 - dist, 0, 1));
        }
      });
      dust.rotation.y = Math.sin(time * 0.03) * 0.02;
      amberDust.position.y = Math.sin(time * 0.2) * 0.4;
      updateCamera();
      renderer.render(scene, camera);
    }

    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    window.addEventListener("resize", resize, { passive: true });
    resize();
    updateCamera();
    curLook.copy(camLook);
    tick();

    return {
      ok: true,
      count: ISLANDS.length,
      setProgress(f) {
        progress = clamp(f, 0, ISLANDS.length - 1);
      },
      setPointer(x, y) {
        pointer.x = x;
        pointer.y = y;
      },
      setGallery(p) {
        galleryP = clamp(p, 0, 1);
      },
      resize,
      dispose() {
        cancelAnimationFrame(raf);
        renderer.dispose();
      },
    };
  };
})();
