/* Monkeys & Cap Seller - AR scenes
   Each page i -> window.buildPage(i, stage). Units: page width = 1.
   Local axes inside `stage`: x = right, y = UP (out of the page), z = towards bottom of page. */
(function () {
  const $ = (tag, attrs, parent) => {
    const e = document.createElement(tag);
    for (const k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  let _n = 0;
  const anim = (e, prop, from, to, dur, o = {}) => {
    e.setAttribute('animation__' + (_n++),
      `property:${prop};from:${from};to:${to};dur:${dur};dir:${o.dir || 'alternate'};loop:true;easing:${o.ease || 'easeInOutSine'};delay:${o.delay || 0}`);
  };
  const v = (x, y, z) => `${x} ${y} ${z}`;
  const PX = sx => (421 + (sx - 421) * 0.72) / 842 - 0.5;   // printed-scene x -> AR x
  const CAPS = ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#8e24aa', '#fb8c00'];
  const SKIN = '#f2c29b', BR = '#8d5a2b', TN = '#f1d2a5';
  const ZF = 0.07;                                            // feet line (z) on normal pages

  function mkCap(parent, x, y, z, r, color) {
    const g = $('a-entity', { position: v(x, y, z) }, parent);
    $('a-sphere', { radius: r, 'theta-length': 90, color, material: 'side:double', segments: 12 }, g);
    $('a-cylinder', { radius: r * 1.08, height: 0.004, color, position: v(0, 0, r * 0.35), scale: '1 1 1.0' }, g);
    $('a-sphere', { radius: r * 0.1, color: '#ffffff', position: v(0, r * 0.98, 0) }, g);
    return g;
  }

  /* ---------- Ramu, the cap seller ---------- */
  function man(parent, o = {}) {
    const s = o.s || 1, eyes = o.eyes || 'open', mouth = o.mouth || 'smile';
    const g = $('a-entity', { scale: v(s, s, s) }, parent);
    const body = $('a-entity', {}, g);
    const leg = x => {
      const p = $('a-entity', { position: v(x, 0.07, 0) }, body);
      $('a-cylinder', { radius: 0.016, height: 0.07, position: '0 -0.035 0', color: '#fff8e1' }, p);
      $('a-sphere', { radius: 0.018, position: '0 -0.07 0.008', scale: '1 .55 1.5', color: SKIN }, p);
      return p;
    };
    const legL = leg(-0.022), legR = leg(0.022);
    $('a-box', { width: 0.085, height: 0.09, depth: 0.05, position: '0 0.115 0', color: '#ff7043' }, body);
    $('a-box', { width: 0.008, height: 0.085, depth: 0.052, position: '0 0.115 0', color: '#ffccbc' }, body);
    const arm = x => {
      const p = $('a-entity', { position: v(x, 0.15, 0) }, body);
      $('a-cylinder', { radius: 0.011, height: 0.07, position: '0 -0.033 0', color: '#ff7043' }, p);
      $('a-sphere', { radius: 0.014, position: '0 -0.072 0', color: SKIN }, p);
      return p;
    };
    const armL = arm(-0.05), armR = arm(0.05);
    const head = $('a-entity', { position: '0 0.205 0' }, body);
    $('a-sphere', { radius: 0.038, color: SKIN }, head);
    $('a-sphere', { radius: 0.009, position: '-0.037 0 0', color: SKIN }, head);
    $('a-sphere', { radius: 0.009, position: '0.037 0 0', color: SKIN }, head);
    if (!o.ownCap) $('a-sphere', { radius: 0.039, 'theta-length': 70, color: '#2b1b10' }, head);
    [-1, 1].forEach(sd => {
      const ex = sd * 0.014;
      if (eyes === 'closed' || eyes === 'happy') {
        $('a-box', { width: 0.014, height: 0.003, depth: 0.003, position: v(ex, 0.006, 0.035), color: '#222', rotation: eyes === 'happy' ? `0 0 ${sd * -15}` : '0 0 0' }, head);
      } else {
        const big = eyes === 'shock' ? 0.011 : 0.008;
        $('a-sphere', { radius: big, position: v(ex, 0.007, 0.03), color: '#fff' }, head);
        $('a-sphere', { radius: 0.0045, position: v(ex, 0.007, 0.038), color: '#111' }, head);
        if (eyes === 'angry') $('a-box', { width: 0.017, height: 0.004, depth: 0.003, position: v(ex, 0.02, 0.036), rotation: `0 0 ${sd * 22}`, color: '#222' }, head);
        if (eyes === 'shock') $('a-box', { width: 0.017, height: 0.003, depth: 0.003, position: v(ex, 0.026, 0.036), rotation: `0 0 ${sd * -12}`, color: '#222' }, head);
      }
    });
    $('a-box', { width: 0.034, height: 0.007, depth: 0.006, position: '0 -0.008 0.037', color: '#2b1b10' }, head);
    if (mouth === 'smile') $('a-torus', { radius: 0.009, 'radius-tubular': 0.0018, arc: 180, rotation: '0 0 180', position: '0 -0.012 0.036', color: '#7b1f1f' }, head);
    else if (mouth === 'o') $('a-sphere', { radius: 0.007, scale: '1 1.3 .6', position: '0 -0.02 0.036', color: '#7b1f1f' }, head);
    else if (mouth === 'shout') $('a-sphere', { radius: 0.011, scale: '1.2 1 .6', position: '0 -0.02 0.036', color: '#7b1f1f' }, head);
    else $('a-box', { width: 0.012, height: 0.002, depth: 0.003, position: '0 -0.02 0.036', color: '#222' }, head);
    // caps stack on head + his own red cap on top
    let top = 0.037;
    const n = o.bundle || 0;
    for (let i = 0; i < n; i++) { mkCap(head, 0, top, 0, 0.04, CAPS[i % 6]); top += 0.013; }
    if (o.ownCap) mkCap(head, 0, top, 0, 0.04, '#d50000');
    if (o.sit) { legL.setAttribute('rotation', '-90 0 0'); legR.setAttribute('rotation', '-90 0 0'); body.setAttribute('position', '0 -0.045 0'); }
    return { g, body, legL, legR, armL, armR, head };
  }
  function walk(m, speed) {
    anim(m.legL, 'rotation', '-28 0 0', '28 0 0', speed);
    anim(m.legR, 'rotation', '28 0 0', '-28 0 0', speed);
    anim(m.armL, 'rotation', '25 0 0', '-25 0 0', speed);
    anim(m.armR, 'rotation', '-25 0 0', '25 0 0', speed);
    anim(m.body, 'position', '0 0 0', '0 0.008 0', speed / 2);
  }

  /* ---------- monkey ---------- */
  function monkey(parent, o = {}) {
    const s = o.s || 1, mood = o.mood || 'smile';
    const g = $('a-entity', { scale: v(s, s, s) }, parent);
    const body = $('a-entity', {}, g);
    $('a-sphere', { radius: 0.03, position: '0 0.06 0', scale: '1 1.15 .9', color: BR }, body);
    $('a-sphere', { radius: 0.022, position: '0 0.058 0.014', scale: '1 1.1 .6', color: TN }, body);
    [-1, 1].forEach(sd => $('a-sphere', { radius: 0.012, position: v(sd * 0.016, 0.014, 0.008), scale: '1 .8 1.4', color: BR }, body));
    $('a-torus', { radius: 0.03, 'radius-tubular': 0.005, arc: 230, position: '0.03 0.05 -0.02', rotation: '0 0 -30', color: BR }, body);
    const arm = sd => {
      const p = $('a-entity', { position: v(sd * 0.032, 0.085, 0) }, body);
      $('a-cylinder', { radius: 0.008, height: 0.05, position: '0 -0.025 0', color: BR }, p);
      $('a-sphere', { radius: 0.01, position: '0 -0.052 0', color: BR }, p);
      return p;
    };
    const armL = arm(-1), armR = arm(1);
    const head = $('a-entity', { position: '0 0.12 0' }, body);
    $('a-sphere', { radius: 0.026, color: BR }, head);
    [-1, 1].forEach(sd => {
      $('a-sphere', { radius: 0.011, position: v(sd * 0.026, 0, 0), color: BR }, head);
      $('a-sphere', { radius: 0.006, position: v(sd * 0.026, 0, 0.007), color: TN }, head);
      $('a-sphere', { radius: 0.0042, position: v(sd * 0.0085, 0.006, 0.0225), color: '#111' }, head);
      if (mood === 'angry') $('a-box', { width: 0.011, height: 0.0025, depth: 0.003, position: v(sd * 0.0085, 0.013, 0.025), rotation: `0 0 ${sd * 25}`, color: '#222' }, head);
    });
    $('a-sphere', { radius: 0.018, position: '0 -0.005 0.015', scale: '1.1 .85 .7', color: TN }, head);
    if (mood === 'laugh') $('a-sphere', { radius: 0.007, position: '0 -0.014 0.027', scale: '1.3 1 .5', color: '#c62828' }, head);
    else $('a-torus', { radius: 0.006, 'radius-tubular': 0.0013, arc: 180, rotation: '0 0 180', position: '0 -0.012 0.027', color: '#3b2410' }, head);
    if (o.cap) mkCap(head, 0, 0.018, 0, 0.026, o.cap);
    return { g, body, armL, armR, head };
  }

  /* ---------- props ---------- */
  function tree(parent, x, z, s = 1) {
    const g = $('a-entity', { position: v(x, 0, z), scale: v(s, s, s) }, parent);
    $('a-cylinder', { radius: 0.022, height: 0.26, position: '0 0.13 0', color: '#7b4a21' }, g);
    $('a-cylinder', { radius: 0.007, height: 0.12, position: '-0.04 0.2 0', rotation: '0 0 55', color: '#7b4a21' }, g);
    $('a-cylinder', { radius: 0.007, height: 0.12, position: '0.04 0.19 0', rotation: '0 0 -55', color: '#7b4a21' }, g);
    [[0, .3, 0, .1, '#2e9e44'], [-.075, .26, 0, .07, '#38b04f'], [.075, .26, 0, .07, '#38b04f'], [-.03, .36, 0, .07, '#3cba54'], [.045, .36, 0, .07, '#3cba54']]
      .forEach(a => { const f = $('a-sphere', { radius: a[3], position: v(a[0], a[1], a[2]), color: a[4] }, g); anim(f, 'scale', '1 1 1', '1.04 1.04 1.04', 1800 + a[3] * 3000); });
    return g;
  }
  function sun(parent, x, y, z, hot) {
    const g = $('a-entity', { position: v(x, y, z) }, parent);
    $('a-sphere', { radius: 0.04, color: hot ? '#ff9800' : '#ffd600', material: 'shader:flat' }, g);
    const ring = $('a-torus', { radius: 0.06, 'radius-tubular': 0.004, color: hot ? '#ff6d00' : '#ffb300', 'segments-tubular': 24, material: 'shader:flat' }, g);
    anim(ring, 'rotation', '0 0 0', '0 0 360', hot ? 2500 : 6000, { dir: 'normal', ease: 'linear' });
    anim(g, 'scale', '1 1 1', hot ? '1.25 1.25 1.25' : '1.1 1.1 1.1', hot ? 700 : 1600);
    return g;
  }
  function txt(parent, value, x, y, z, color, w) {
    const t = $('a-text', { value, color, align: 'center', width: w || 0.4, position: v(x, y, z), 'wrap-count': 4, shader: 'flat' }, parent);
    return t;
  }
  function zzz(parent, x, y, z) {
    ['Z', 'Z', 'Z'].forEach((c, i) => {
      const t = txt(parent, c, x + i * 0.02, y, z, '#1a237e', 0.12 + i * 0.05);
      anim(t, 'position', v(x + i * 0.02, y, z), v(x + 0.05 + i * 0.02, y + 0.14, z), 2400, { dir: 'normal', ease: 'linear', delay: i * 600 });
    });
  }
  function basket(parent, x, z, capsN) {
    const g = $('a-entity', { position: v(x, 0, z) }, parent);
    $('a-cylinder', { radius: 0.045, height: 0.035, position: '0 0.0175 0', color: '#c68642', 'open-ended': false }, g);
    $('a-torus', { radius: 0.045, 'radius-tubular': 0.004, position: '0 0.035 0', rotation: '90 0 0', color: '#7a4a1a' }, g);
    for (let i = 0; i < capsN; i++) mkCap(g, -0.025 + i * 0.012, 0.036, 0, 0.018, CAPS[i % 6]);
    return g;
  }
  function pile(parent, x, z) {
    const g = $('a-entity', { position: v(x, 0, z) }, parent);
    for (let i = 0; i < 6; i++) {
      const c = mkCap(g, (i % 3) * 0.04 - 0.04, (i >= 3 ? 0.022 : 0), (i >= 3 ? -0.01 : 0.01), 0.026, CAPS[i]);
      anim(c, 'rotation', '0 0 -4', '0 0 4', 900 + i * 120);
    }
    return g;
  }
  function bounce(e, base, h, dur, delay) {
    anim(e, 'position', v(base[0], base[1], base[2]), v(base[0], base[1] + h, base[2]), dur, { delay: delay || 0, ease: 'easeOutQuad' });
  }
  function floatLoop(parent, color, x, y, z, delay) {
    const c = mkCap(parent, x, y, z, 0.022, color);
    anim(c, 'position', v(x, y, z), v(x + (Math.random() - .5) * .1, 0.015, z + 0.03 + Math.random() * 0.05), 1700, { dir: 'normal', ease: 'easeInQuad', delay });
    anim(c, 'rotation', '0 0 0', '0 0 360', 1700, { dir: 'normal', ease: 'linear', delay });
    return c;
  }
  function onBranch(m, tx, y) { return m; }

  /* ---------- the 10 pages ---------- */
  const S = [];

  // 1 Cover: Ramu waves, monkeys bounce in the tree
  S[0] = st => {
    sun(st, -0.38, 0.5, -0.12);
    tree(st, 0.15, 0.02, 1.15);
    const m = man(st, { s: 1.25, bundle: 4, ownCap: true });
    m.g.setAttribute('position', v(-0.14, 0, 0.18));
    anim(m.armR, 'rotation', '0 0 -150', '0 0 -95', 450);
    anim(m.body, 'position', '0 0 0', '0 0.006 0', 700);
    [[0.08, 0.33, 0.06, 0], [0.22, 0.3, 0.06, 1], [0.15, 0.43, 0.04, 3]].forEach((p, i) => {
      const k = monkey(st, { s: 1.1, cap: CAPS[p[3]], mood: 'laugh' }); k.g.setAttribute('position', v(p[0], p[1] - 0.06, p[2] + 0.07));
      bounce(k.g, [p[0], p[1] - 0.06, p[2] + 0.07], 0.025, 500 + i * 80, i * 150);
      anim(k.armR, 'rotation', '0 0 -160', '0 0 -110', 400, { delay: i * 100 });
    });
  };

  // 2 Ramu walks to the market with caps on his head
  S[1] = st => {
    sun(st, -0.38, 0.5, -0.1);
    const m = man(st, { s: 1.3, bundle: 6, ownCap: true });
    m.g.setAttribute('rotation', '0 90 0');
    anim(m.g, 'position', v(-0.33, 0, ZF + 0.03), v(0.18, 0, ZF + 0.03), 7000, { dir: 'normal', ease: 'linear' });
    walk(m, 420);
  };

  // 3 Hot sun, tired Ramu, sweat drops
  S[2] = st => {
    sun(st, -0.3, 0.45, -0.1, true);
    tree(st, 0.2, 0.0, 0.95);
    const m = man(st, { s: 1.3, bundle: 6, ownCap: true, eyes: 'angry', mouth: 'flat' });
    m.g.setAttribute('rotation', '0 90 0');
    anim(m.g, 'position', v(-0.3, 0, ZF + 0.03), v(0.02, 0, ZF + 0.03), 9000, { dir: 'normal', ease: 'linear' });
    walk(m, 800);
    anim(m.head, 'rotation', '0 0 -6', '0 0 6', 1200);
    for (let i = 0; i < 3; i++) {
      const d = $('a-sphere', { radius: 0.007, color: '#4fc3f7', scale: '1 1.5 1', material: 'shader:flat' }, m.head);
      anim(d, 'position', v(0.04 + i * 0.01, 0.03, 0.02), v(0.05 + i * 0.01, -0.13, 0.02), 900, { dir: 'normal', ease: 'easeInQuad', delay: i * 300 });
    }
  };

  // 4 Ramu sleeps under the tree, caps beside him
  S[3] = st => {
    sun(st, -0.38, 0.5, -0.1);
    tree(st, 0.016, 0.0, 1.2);
    const m = man(st, { s: 1.15, sit: true, eyes: 'closed', ownCap: true });
    m.g.setAttribute('position', v(-0.1, 0, ZF + 0.02));
    anim(m.head, 'rotation', '8 0 -8', '8 0 8', 1800);
    anim(m.body, 'rotation', '0 0 -2', '0 0 2', 1800);
    zzz(st, -0.04, 0.2, ZF + 0.03);
    pile(st, 0.2, ZF + 0.03);
    basket(st, 0.3, ZF + 0.03, 0);
  };

  // 5 Naughty monkeys sneak down the tree
  S[4] = st => {
    sun(st, 0.4, 0.5, -0.1);
    tree(st, 0.0, 0.0, 1.2);
    const m = man(st, { s: 1.15, sit: true, eyes: 'closed', ownCap: true });
    m.g.setAttribute('position', v(-0.12, 0, ZF + 0.02));
    anim(m.head, 'rotation', '8 0 -8', '8 0 8', 1800);
    zzz(st, -0.07, 0.2, ZF + 0.03);
    pile(st, 0.25, ZF + 0.03);
    [[-0.04, 0], [0.05, 1200], [0.0, 2400]].forEach((p, i) => {
      const k = monkey(st, { s: 1.2, mood: 'smile' });
      anim(k.g, 'position', v(p[0], 0.3, 0.11), v(p[0] + 0.1, 0.02, ZF + 0.04), 3600, { dir: 'normal', ease: 'easeInOutQuad', delay: p[1] });
      anim(k.body, 'rotation', '0 0 -8', '0 0 8', 500);
      anim(k.armR, 'rotation', '-50 0 0', '10 0 0', 400);
    });
  };

  // 6 Monkeys take the caps and climb back up
  S[5] = st => {
    sun(st, 0.4, 0.5, -0.1);
    tree(st, 0.1, 0.0, 1.2);
    const m = man(st, { s: 1.15, sit: true, eyes: 'closed', ownCap: true });
    m.g.setAttribute('position', v(-0.12, 0, ZF + 0.02));
    anim(m.head, 'rotation', '8 0 -8', '8 0 8', 1800);
    zzz(st, -0.07, 0.2, ZF + 0.03);
    basket(st, -0.3, ZF + 0.03, 0);
    [[0.02, 0.2], [0.2, 0.22], [0.08, 0.32], [0.16, 0.38], [-0.02, 0.35]].forEach((p, i) => {
      const k = monkey(st, { s: 1.15, cap: CAPS[i], mood: 'laugh' });
      k.g.setAttribute('position', v(p[0], p[1] - 0.04, 0.11));
      bounce(k.g, [p[0], p[1] - 0.04, 0.11], 0.03, 380 + i * 60, i * 120);
      anim(k.armL, 'rotation', '0 0 150', '0 0 100', 350, { delay: i * 90 });
      anim(k.armR, 'rotation', '0 0 -150', '0 0 -100', 350, { delay: i * 70 });
    });
  };

  // 7 Ramu wakes up: "My caps! Where are my caps?"
  S[6] = st => {
    sun(st, -0.38, 0.5, -0.1);
    tree(st, 0.2, 0.0, 1.1);
    basket(st, -0.25, ZF + 0.05, 0);
    const m = man(st, { s: 1.35, eyes: 'shock', mouth: 'o', ownCap: true });
    m.g.setAttribute('position', v(-0.03, 0, ZF + 0.03));
    bounce(m.g, [-0.03, 0, ZF + 0.03], 0.035, 350);
    anim(m.armL, 'rotation', '0 0 150', '0 0 110', 350);
    anim(m.armR, 'rotation', '0 0 -150', '0 0 -110', 350);
    anim(m.head, 'rotation', '0 -35 0', '0 35 0', 900);
    [[-0.12, 0.42, 0.45], [0.06, 0.45, 0.55], [-0.04, 0.5, 0.4]].forEach((p, i) => {
      const q = txt(st, '?', p[0], p[1], ZF + 0.05, '#d50000', p[2]);
      anim(q, 'position', v(p[0], p[1], ZF + 0.05), v(p[0], p[1] + 0.035, ZF + 0.05), 600, { delay: i * 200 });
    });
    [[0.16, 0.26], [0.26, 0.3]].forEach((p, i) => {
      const k = monkey(st, { s: 0.9, cap: CAPS[i], mood: 'laugh' }); k.g.setAttribute('position', v(p[0], p[1], 0.11));
      bounce(k.g, [p[0], p[1], 0.11], 0.02, 420, i * 150);
    });
  };

  // 8 Ramu is angry, shakes his fist; the monkeys copy him
  S[7] = st => {
    sun(st, -0.38, 0.5, -0.1, true);
    tree(st, 0.17, 0.0, 1.15);
    const m = man(st, { s: 1.35, eyes: 'angry', mouth: 'shout', ownCap: true });
    m.g.setAttribute('position', v(-0.12, 0, ZF + 0.03));
    m.armR.setAttribute('rotation', '0 0 -150');
    anim(m.armR, 'rotation', '0 0 -165', '0 0 -125', 160);
    anim(m.g, 'rotation', '0 0 -2', '0 0 2', 120);
    [[0.08, 0.2], [0.26, 0.22], [0.14, 0.33], [0.22, 0.4]].forEach((p, i) => {
      const k = monkey(st, { s: 1.15, cap: CAPS[i], mood: 'angry' });
      k.g.setAttribute('position', v(p[0], p[1] - 0.04, 0.11));
      anim(k.armR, 'rotation', '0 0 -165', '0 0 -125', 160, { delay: i * 40 });
      anim(k.g, 'rotation', '0 0 -3', '0 0 3', 120, { delay: i * 30 });
    });
  };

  // 9 Clever idea: Ramu throws his cap down, the monkeys copy and throw all caps
  S[8] = st => {
    sun(st, -0.38, 0.5, -0.1);
    tree(st, 0.2, 0.0, 1.15);
    const m = man(st, { s: 1.35, eyes: 'open', mouth: 'smile', ownCap: false });
    m.g.setAttribute('position', v(-0.15, 0, ZF + 0.03));
    anim(m.armR, 'rotation', '0 0 -160', '0 0 -60', 1800, { dir: 'normal', ease: 'easeInOutQuad' });
    // idea bulb
    const b = $('a-sphere', { radius: 0.018, position: v(-0.15, 0.48, ZF), color: '#ffeb3b', material: 'shader:flat' }, st);
    anim(b, 'scale', '1 1 1', '1.5 1.5 1.5', 500);
    // Ramu's cap flies to the ground
    const rc = mkCap(st, -0.15, 0.3, ZF + 0.03, 0.04, '#d50000');
    anim(rc, 'position', v(-0.1, 0.34, ZF + 0.03), v(0.04, 0.015, ZF + 0.08), 1800, { dir: 'normal', ease: 'easeInQuad' });
    anim(rc, 'rotation', '0 0 0', '0 0 540', 1800, { dir: 'normal', ease: 'linear' });
    [[0.12, 0.2], [0.28, 0.22], [0.2, 0.34]].forEach((p, i) => {
      const k = monkey(st, { s: 1.1, mood: 'laugh' }); k.g.setAttribute('position', v(p[0], p[1] - 0.04, 0.11));
      anim(k.armR, 'rotation', '0 0 -170', '0 0 -40', 1800, { dir: 'normal', ease: 'easeInOutQuad', delay: i * 80 });
    });
    for (let i = 0; i < 6; i++) floatLoop(st, CAPS[i], 0.1 + i * 0.035, 0.3 + (i % 3) * 0.05, 0.05, 1800 + i * 250);
  };

  // 10 Ramu happily collects his caps; everyone is happy
  S[9] = st => {
    sun(st, -0.38, 0.5, -0.1);
    tree(st, 0.22, 0.0, 1.05);
    const m = man(st, { s: 1.35, bundle: 6, eyes: 'happy', mouth: 'smile', ownCap: true });
    m.g.setAttribute('position', v(-0.1, 0, ZF + 0.03));
    bounce(m.g, [-0.1, 0, ZF + 0.03], 0.03, 420);
    anim(m.armL, 'rotation', '0 0 150', '0 0 90', 420);
    anim(m.armR, 'rotation', '0 0 -150', '0 0 -90', 420);
    basket(st, -0.3, ZF + 0.05, 0);
    [[0.08, ZF + 0.06], [0.3, ZF + 0.07]].forEach((p, i) => {
      const k = monkey(st, { s: 1.15, mood: 'smile' }); k.g.setAttribute('position', v(p[0], 0, p[1]));
      bounce(k.g, [p[0], 0, p[1]], 0.025, 500, i * 200);
      anim(k.armR, 'rotation', '0 0 -160', '0 0 -100', 500, { delay: i * 200 });
      anim(k.armL, 'rotation', '0 0 160', '0 0 100', 500, { delay: i * 200 });
    });
    for (let i = 0; i < 4; i++) {
      const h = $('a-sphere', { radius: 0.012, color: '#ff4081', material: 'shader:flat', scale: '1 1 .5' }, st);
      anim(h, 'position', v(-0.05 + i * 0.05, 0.42, ZF), v(-0.05 + i * 0.05 + 0.03, 0.58, ZF), 1800, { dir: 'normal', ease: 'linear', delay: i * 450 });
    }
    const t = txt(st, 'The End', 0.0, 0.52, ZF, '#d84315', 0.7);
    anim(t, 'scale', '1 1 1', '1.15 1.15 1.15', 700);
  };

  window.buildPage = (i, stage) => { _n = 0; S[i](stage); };
  window.clearStage = stage => { while (stage.firstChild) stage.removeChild(stage.firstChild); };
})();
