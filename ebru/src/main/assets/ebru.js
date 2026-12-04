'use strict';
// «Ебру» — мармурування на воді. Кожна крапля фарби — замкнений многокутник.
// Нова крапля розсуває все навколо: |p'-c|² = |p-c|² + r² (зберігає площу, як справжня фарба на воді).
// Шило й гребінь зсувають точки вздовж руху з вагою (λ/(d+λ))². Після кожного кроку ребра доподілюються.
(function () {
  const Q = new URLSearchParams(location.search);
  const cv = document.getElementById('tray'), ctx = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1;

  const PALETTES = [
    { name: 'Стамбул', base: '#efe6d2', inks: ['#1f3b73', '#c8a04a', '#9e2b25', '#5d7a5a', '#e9dcc0', '#2b2a33'] },
    { name: 'Писанка', base: '#f3e3b5', inks: ['#b01e23', '#141414', '#e2a72e', '#2c6e3f', '#f6efd9', '#5a2d82'] },
    { name: 'Карпати', base: '#eef0e6', inks: ['#2f5d3a', '#8fb06a', '#c9a227', '#7a4a2a', '#d8e2cf', '#3c5a7a'] },
    { name: 'Море', base: '#e8f1f3', inks: ['#0d3b66', '#3aa6b9', '#9ad1d4', '#f4d35e', '#ffffff', '#1b998b'] },
    { name: 'Захід', base: '#fbeee0', inks: ['#d7263d', '#f46036', '#ffb347', '#7b2d8b', '#2e294e', '#fff1d0'] },
    { name: 'Ніч', base: '#14161f', inks: ['#e8e1c8', '#5b8bd9', '#d4af37', '#a33b5c', '#2f8f83', '#2a3360'] },
  ];
  const TOOLS = [
    { id: 'drop', name: 'Крапля', svg: '<path d="M12 3c3 4.5 6 7.7 6 11a6 6 0 0 1-12 0c0-3.3 3-6.5 6-11z"/>' },
    { id: 'spray', name: 'Бризки', svg: '<circle cx="7" cy="8" r="1.6"/><circle cx="15" cy="6" r="1.2"/><circle cx="12" cy="13" r="2.2"/><circle cx="6" cy="16" r="1.3"/><circle cx="18" cy="14" r="1.6"/><circle cx="14" cy="19" r="1.1"/>' },
    { id: 'stylus', name: 'Шило', svg: '<path d="M4 20 L17 7"/><path d="M15 5l4 4"/><path d="M17 7l2-2"/>' },
    { id: 'comb', name: 'Гребінь', svg: '<path d="M3 7h18"/><path d="M5 7v11M9 7v11M13 7v11M17 7v11M21 7v8"/>' },
    { id: 'vortex', name: 'Вихор', svg: '<path d="M12 12c0-1.5 1.5-2 2.5-1.2 1.5 1.2.8 3.8-1.3 4.2-3 .6-5-2.2-4.3-4.9.9-3.5 5.2-4.7 8-2.6 3.4 2.6 2.6 8.2-1.4 9.6"/>' },
  ];

  // ---------- стан ----------
  const st = {
    drops: [],            // {c: колір, e: колір краю, p: [x0,y0,x1,y1,...]}
    pal: 0, ink: 0, auto: false, tool: 'drop', R: 34, vdir: 1, sound: true,
  };
  const undo = [];
  const anims = [];       // крапля, що росте
  const ripples = [];
  const jobs = [];        // візерунки-генератори
  const ptrs = new Map();
  let dirty = true, autoIdx = 0;

  function load(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  // ---------- кольори ----------
  function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgb(a) { return 'rgb(' + a.map(v => Math.max(0, Math.min(255, Math.round(v)))).join(',') + ')'; }
  function inkPair(hex) {
    const c = hex2rgb(hex), j = (Math.random() - .5) * 14;
    const f = c.map(v => v + j);
    const lum = (c[0] * .3 + c[1] * .59 + c[2] * .11);
    const e = lum > 200 ? f.map(v => v * .9) : f.map(v => v * .72);
    return { c: rgb(f), e: rgb(e) };
  }
  function nextInk() {
    const inks = PALETTES[st.pal].inks;
    if (st.auto) { autoIdx = (autoIdx + 1) % inks.length; return inks[autoIdx]; }
    return inks[st.ink];
  }

  // ---------- геометрія ----------
  function circle(cx, cy, r) {
    const n = Math.max(16, Math.ceil(2 * Math.PI * r / 4)), p = new Array(n * 2);
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; p[i * 2] = cx + Math.cos(a) * r; p[i * 2 + 1] = cy + Math.sin(a) * r; }
    return p;
  }
  function addDrop(cx, cy, r, hex) { const k = inkPair(hex); st.drops.push({ c: k.c, e: k.e, p: circle(cx, cy, r) }); }

  // крапля: розсуває всі точки від центру
  function opDrop(cx, cy, dr2) {
    for (const d of st.drops) {
      const p = d.p;
      for (let i = 0; i < p.length; i += 2) {
        const dx = p[i] - cx, dy = p[i + 1] - cy, q = dx * dx + dy * dy;
        if (q < 1e-9) continue;
        const s = Math.sqrt(1 + dr2 / q);
        p[i] = cx + dx * s; p[i + 1] = cy + dy * s;
      }
    }
    dirty = true;
  }
  // шило: точка (ax,ay) рухається на (vx,vy)
  function opStylus(ax, ay, vx, vy, lam) {
    const cut = lam * 40;
    for (const d of st.drops) {
      const p = d.p;
      for (let i = 0; i < p.length; i += 2) {
        const dx = p[i] - ax, dy = p[i + 1] - ay;
        if (dx > cut || dx < -cut || dy > cut || dy < -cut) continue;
        let w = lam / (Math.sqrt(dx * dx + dy * dy) + lam); w *= w;
        p[i] += vx * w; p[i + 1] += vy * w;
      }
    }
    dirty = true;
  }
  // гребінь: зубці на прямій через (ax,ay) з напрямом n, крок sp; рух (vx,vy)
  function opComb(ax, ay, nx, ny, sp, vx, vy, lam) {
    const L = Math.hypot(vx, vy) || 1, mx = vx / L, my = vy / L;
    for (const d of st.drops) {
      const p = d.p;
      for (let i = 0; i < p.length; i += 2) {
        const dx = p[i] - ax, dy = p[i + 1] - ay;
        const s = dx * nx + dy * ny, t = dx * mx + dy * my;
        const ds = s - Math.round(s / sp) * sp;
        let w = lam / (Math.sqrt(ds * ds + t * t) + lam); w *= w;
        p[i] += vx * w; p[i + 1] += vy * w;
      }
    }
    dirty = true;
  }
  // нескінченні паралельні лінії (як у Лу та ін., «Mathematical marbling»)
  function opLines(mx, my, sp, off, alpha, lam, alt, wave) {
    const nx = -my, ny = mx;
    for (const d of st.drops) {
      const p = d.p;
      for (let i = 0; i < p.length; i += 2) {
        const x = p[i], y = p[i + 1];
        let s = x * nx + y * ny - off, slope = 0;
        if (wave) { const t = x * mx + y * my, k = 2 * Math.PI / wave.L; s -= wave.A * Math.sin(t * k + wave.ph); slope = wave.A * k * Math.cos(t * k + wave.ph); }
        const k0 = Math.floor(s / sp);
        let w = 0;
        for (let j = k0 - 2; j <= k0 + 3; j++) {
          const dd = Math.abs(s - j * sp);
          w += (alt && (j & 1) ? -1 : 1) * lam / (dd + lam);
        }
        const a = alpha * w, nrm = 1 / Math.sqrt(1 + slope * slope);
        p[i] += (mx + nx * slope) * a * nrm; p[i + 1] += (my + ny * slope) * a * nrm;
      }
    }
    dirty = true;
  }
  function opVortex(cx, cy, ang, lam) {
    for (const d of st.drops) {
      const p = d.p;
      for (let i = 0; i < p.length; i += 2) {
        const dx = p[i] - cx, dy = p[i + 1] - cy, r = Math.sqrt(dx * dx + dy * dy);
        const a = ang * lam / (r + lam), c = Math.cos(a), s = Math.sin(a);
        p[i] = cx + dx * c - dy * s; p[i + 1] = cy + dx * s + dy * c;
      }
    }
    dirty = true;
  }

  // доподіл довгих ребер, проріджування надто густих, видалення того, що попливло за край
  function refine() {
    let total = 0;
    for (const d of st.drops) total += d.p.length >> 1;
    const MAX = 4.5 + Math.max(0, total - 40000) / 22000, MIN = .7, M = 60, x0 = -M, y0 = -M, x1 = W + M, y1 = H + M;
    const out = [];
    for (const d of st.drops) {
      const p = d.p, n = p.length >> 1, q = [];
      let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
      let lx = p[(n - 1) * 2], ly = p[(n - 1) * 2 + 1];
      for (let i = 0; i < n; i++) {
        const x = p[i * 2], y = p[i * 2 + 1];
        const dx = x - lx, dy = y - ly, L2 = dx * dx + dy * dy;
        if (L2 < MIN * MIN && q.length > 4) continue;
        const inside = (x > x0 && x < x1 && y > y0 && y < y1) || (lx > x0 && lx < x1 && ly > y0 && ly < y1);
        if (inside && L2 > MAX * MAX && q.length) {
          const k = Math.min(64, Math.ceil(Math.sqrt(L2) / MAX));
          for (let j = 1; j < k; j++) q.push(lx + dx * j / k, ly + dy * j / k);
        }
        q.push(x, y); lx = x; ly = y;
        if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y;
      }
      if (q.length < 6) continue;
      if (bx1 < 0 || by1 < 0 || bx0 > W || by0 > H) continue;
      // крапля, що повністю накриває воду, робить усе під нею невидимим — старіші можна прибрати
      d.p = q; d.cov = bx0 < -M && by0 < -M && bx1 > W + M && by1 > H + M;
      out.push(d);
    }
    let lastCov = 0;
    for (let i = out.length - 1; i > 0; i--) if (out[i].cov) { lastCov = i; break; }
    st.drops = lastCov ? out.slice(lastCov) : out;
  }

  // ---------- малювання ----------
  let glare = null;
  function makeGlare() {
    glare = document.createElement('canvas'); glare.width = cv.width; glare.height = cv.height;
    const g = glare.getContext('2d');
    const lg = g.createLinearGradient(0, 0, glare.width, glare.height);
    lg.addColorStop(0, 'rgba(255,255,255,0.10)'); lg.addColorStop(.35, 'rgba(255,255,255,0)');
    lg.addColorStop(.6, 'rgba(255,255,255,0.04)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = lg; g.fillRect(0, 0, glare.width, glare.height);
    // край ванночки
    const s = DPR, b = 14 * s;
    const sh = (x, y, w, h, x2, y2) => { const gr = g.createLinearGradient(x, y, x2, y2); gr.addColorStop(0, 'rgba(40,25,10,0.32)'); gr.addColorStop(1, 'rgba(40,25,10,0)'); g.fillStyle = gr; g.fillRect(x, y, w, h); };
    sh(0, 0, glare.width, b, 0, b); sh(0, glare.height - b, glare.width, b, 0, glare.height - b);
    sh(0, 0, b, glare.height, b, 0); sh(glare.width - b, 0, b, glare.height, glare.width - b, 0);
  }
  function draw() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.fillStyle = PALETTES[st.pal].base; ctx.fillRect(0, 0, W, H);
    // пропускаємо все, що повністю накрите пізнішою краплею
    let from = 0;
    for (let i = st.drops.length - 1; i >= 0; i--) if (st.drops[i].cov) { from = i; break; }
    ctx.lineWidth = .9; ctx.lineJoin = 'round';
    for (let k = from; k < st.drops.length; k++) {
      const d = st.drops[k], p = d.p;
      ctx.beginPath(); ctx.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
      ctx.closePath();
      ctx.fillStyle = d.c; ctx.fill();
      ctx.strokeStyle = d.e; ctx.globalAlpha = .45; ctx.stroke(); ctx.globalAlpha = 1;
    }
    for (const r of ripples) {
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.5 * (1 - r.t)) + ')'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r0 + r.t * 50, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (glare) ctx.drawImage(glare, 0, 0);
  }

  function resize() {
    W = innerWidth; H = innerHeight; DPR = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    makeGlare(); dirty = true;
  }

  // ---------- звук ----------
  let ac = null;
  function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (ac && ac.state === 'suspended') ac.resume(); }
  function plip(size) {
    if (!st.sound || !ac) return;
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    const f = 1300 - Math.min(1, size / 90) * 800 + Math.random() * 120;
    o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .35, t + .09);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + .005); g.gain.exponentialRampToValueAtTime(0.0001, t + .16);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .2);
  }

  // ---------- дії ----------
  function snapshot() {
    undo.push(st.drops.map(d => ({ c: d.c, e: d.e, p: d.p.slice() })));
    if (undo.length > 14) undo.shift();
  }
  function dropAt(x, y, R, held) {
    addDrop(x, y, 1.2, nextInk());
    anims.push({ x, y, rem: R * R, cur: 1.44, max: R * 4.5, held, t0: performance.now() });
    ripples.push({ x, y, r0: R * .6, t: 0 });
    plip(R);
  }
  function instantDrop(x, y, r, hex) { opDrop(x, y, r * r); addDrop(x, y, r, hex || nextInk()); }

  function stepAnims(now) {
    for (let i = anims.length - 1; i >= 0; i--) {
      const a = anims[i];
      let dr2 = 0;
      if (a.rem > 0) { dr2 = Math.max(4, a.rem * .38); if (dr2 > a.rem) dr2 = a.rem; a.rem -= dr2; }
      else if (a.held && a.held() && now - a.t0 > 300) {
        const r = Math.sqrt(a.cur); if (r < a.max) dr2 = (r + 1.6) * (r + 1.6) - a.cur;
      } else { anims.splice(i, 1); continue; }
      if (dr2 > 0) { opDrop(a.x, a.y, dr2); a.cur += dr2; }
    }
    for (let i = ripples.length - 1; i >= 0; i--) { ripples[i].t += .06; dirty = true; if (ripples[i].t >= 1) ripples.splice(i, 1); }
  }

  // ---------- візерунки ----------
  const rnd = (a, b) => a + Math.random() * (b - a);
  const PATTERNS = [
    { id: 'rozsyp', name: 'Розсип', about: 'Сотні крапель усіх барв укривають воду — основа для всього іншого.', gen: function* () {
      const inks = PALETTES[st.pal].inks, N = 150, r0 = Math.sqrt(W * H / N) * .62;
      for (let i = 0; i < N; i++) {
        instantDrop(rnd(-20, W + 20), rnd(-20, H + 20), r0 * rnd(.6, 1.15), inks[(Math.random() * inks.length) | 0]);
        if (i % 5 === 4) { plip(30); yield; }
      }
    } },
    { id: 'gelgit', name: 'Гель-гіт', about: 'Шило ходить туди-сюди: спершу згори вниз, потім упоперек. Класичні «язики».', gen: function* () {
      const sp = Math.max(W, H) / 13, N = 22;
      for (let f = 0; f < N; f++) { opLines(0, 1, sp, 0, sp * 1.1 / N, 7, true); yield; }
      for (let f = 0; f < N; f++) { opLines(1, 0, sp, sp / 2, sp * 1.1 / N, 7, true); yield; }
    } },
    { id: 'shevron', name: 'Шеврон', about: 'Смуги туди-сюди, а потім густий гребінь в один бік — виходять ялинки.', gen: function* () {
      const sp = Math.max(W, H) / 12, N = 20;
      for (let f = 0; f < N; f++) { opLines(0, 1, sp, 0, sp * 1.2 / N, 7, true); yield; }
      for (let f = 0; f < N; f++) { opLines(1, 0, sp / 2.5, 0, sp * 1.6 / N, 5, false); yield; }
    } },
    { id: 'hvyli', name: 'Хвилі', about: 'Гребінь пливе хвилястою лінією й закручує смуги в морські хвилі.', gen: function* () {
      const sp = Math.max(W, H) / 14, N = 22;
      for (let f = 0; f < N; f++) { opLines(0, 1, sp, 0, sp * 1.1 / N, 7, true); yield; }
      const wave = { A: sp * .7, L: sp * 3.2, ph: 0 };
      for (let f = 0; f < N; f++) { opLines(1, 0, sp / 2, 0, sp * 1.4 / N, 6, false, wave); yield; }
    } },
    { id: 'pavych', name: 'Павич', about: 'Найгарніший турецький візерунок «тавус»: гель-гіт, густий гребінь і хвиля.', gen: function* () {
      const sp = Math.max(W, H) / 16, N = 18;
      for (let f = 0; f < N; f++) { opLines(0, 1, sp, 0, sp * 1.1 / N, 7, true); yield; }
      for (let f = 0; f < N; f++) { opLines(1, 0, sp, sp / 2, sp * 1.1 / N, 7, true); yield; }
      for (let f = 0; f < N; f++) { opLines(0, 1, sp / 3, 0, sp * .9 / N, 4, true); yield; }
      const wave = { A: sp * .5, L: sp * 2.4, ph: 1 };
      for (let f = 0; f < N; f++) { opLines(1, 0, sp * 1.2, 0, sp * 2.2 / N, 10, false, wave); yield; }
    } },
    { id: 'ravlyk', name: 'Равлик', about: 'Велика спіраль посередині: усе на воді закручується, як мушля.', gen: function* () {
      const cx = W / 2, cy = H / 2, lam = Math.min(W, H) * .35;
      for (let f = 0; f < 48; f++) { opVortex(cx, cy, st.vdir * .16 * Math.sin(Math.PI * (f + .5) / 48), lam); yield; }
    } },
    { id: 'romashky', name: 'Ромашки', about: 'Кільця фарби, а шило тягне від краю до серця — розпускаються квіти.', gen: function* () {
      const inks = PALETTES[st.pal].inks, R = Math.min(W, H) * .045, n = 5;
      const centers = [];
      for (let i = 0; i < n; i++) centers.push([W * (.15 + .7 * (i + .5) / n) + rnd(-30, 30), H * (i % 2 ? .62 : .36) + rnd(-25, 25)]);
      const a = (Math.random() * inks.length) | 0, b = (a + 2) % inks.length, c = (a + 3) % inks.length;
      for (const [x, y] of centers) {
        for (let k = 0; k < 6; k++) { instantDrop(x, y, R * (1 - k * .06), inks[[a, b, c][k % 3]]); if (k % 2) yield; }
        plip(40);
      }
      for (const [x, y] of centers) {
        const ring = R * Math.sqrt(6) * 1.15, petals = 8;
        for (let j = 0; j < petals; j++) {
          const ang = j / petals * Math.PI * 2, sx = x + Math.cos(ang) * ring * 1.25, sy = y + Math.sin(ang) * ring * 1.25;
          const steps = 18;
          for (let s = 0; s < steps; s++) {
            const px = sx + (x - sx) * s / steps, py = sy + (y - sy) * s / steps;
            opStylus(px, py, (x - sx) / steps, (y - sy) / steps, 5);
          }
          yield;
        }
      }
    } },
    { id: 'sertsya', name: 'Серця', about: 'Кільця двох барв, а шило проходить крізь серце кожного згори вниз — виходять сердечка.', gen: function* () {
      const red = pickInk(hueScore(0)), lite = pickInk(c => (c[0] + c[1] + c[2]) / 3 - Math.abs(c[0] - c[2]) * .3, [red]);
      const R = Math.min(W, H) * .05, cols = W > H ? 4 : 3, rows = 2, cs = [];
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++)
        cs.push([W * (i + .5 + (j % 2 ? .25 : -.25) * (cols > 3 ? 1 : 0)) / cols, H * (j + .5) / rows + rnd(-10, 10)]);
      yield* rings(cs, R, [red, lite], 7);
      for (const [x, y] of cs) {
        const ring = R * Math.sqrt(7) * 1.05;
        yield* pull(x, y - ring * 1.5, x, y + ring * 1.7, 22, 6);
      }
    } },
    { id: 'tyulpany', name: 'Тюльпани', about: 'Ебру-квітка «лале»: кільця, три рухи шилом знизу вгору, зелене стебло й листя.', gen: function* () {
      const red = pickInk(hueScore(0)), gold = pickInk(hueScore(45), [red]), green = pickInk(hueScore(120), [red, gold]);
      const R = Math.min(W, H) * .045, n = W > H ? 5 : 3, cs = [];
      for (let i = 0; i < n; i++) cs.push([W * (i + .5) / n + rnd(-15, 15), H * .36 + (i % 2 ? 1 : -1) * H * .05]);
      yield* rings(cs, R, [red, gold, red], 6);
      for (const [x, y] of cs) {
        const ring = R * Math.sqrt(6) * 1.05;
        // пелюстки: шило від серця вгору й за край — три гострі кінчики
        yield* pull(x, y + ring * .2, x, y - ring * 1.6, 22, 6);
        for (const sx of [-1, 1]) yield* pull(x + sx * ring * .5, y + ring * .1, x + sx * ring * .62, y - ring * 1.35, 18, 5);
      }
      for (const [x, y] of cs) {
        const ring = R * Math.sqrt(6) * 1.05, y0 = y + ring * 1.02, y1 = Math.min(H - 20, y + ring * 4.2), m = 24;
        // стебло — ланцюжок зелених крапель, які шило зливає в лінію
        for (let k = 0; k <= m; k++) { instantDrop(x + Math.sin(k * .35) * 3, y0 + (y1 - y0) * k / m, R * .22, green); if (k % 4 === 3) yield; }
        yield* pull(x, y0 + 2, x, y1 + R * .6, 22, 6);
        for (const s of [-1, 1]) {
          const lx = x + s * R * .85, ly = y0 + (y1 - y0) * (s < 0 ? .55 : .72);
          instantDrop(lx, ly, R * .55, green); yield;
          yield* pull(lx - s * R * .5, ly + R * .4, lx + s * R * 1.3, ly - R * 1.4, 16, 6);
        }
      }
    } },
    { id: 'yalynky', name: 'Ялинки', about: 'Зимовий візерунок: смужки фарби, які шило знизу вгору згинає в гілки ялинки, зірка й сніжок.', gen: function* () {
      const green = pickInk(hueScore(130)), green2 = pickInk(hueScore(100), [green]);
      const lite = pickInk(c => c[0] + c[1] + c[2], [green, green2]), gold = pickInk(hueScore(48), [green, green2, lite]);
      const brown = pickInk(hueScore(25), [green, green2, lite]);
      const R = Math.min(W, H) * .05, n = W > H ? 5 : 3, cs = [];
      for (let i = 0; i < n; i++) cs.push([W * (i + .5) / n + rnd(-12, 12), H * .47 + (i % 2 ? H * .05 : -H * .03)]);
      for (const [x, y] of cs) {
        // поверхи-смужки: внизу ширші, вгорі вужчі; лінію з крапель шило потім зігне вгору «ялинкою»
        const T = 9, top = y - R * 3.1, bot = y + R * 2.1, r = R * .26;
        for (let t = 0; t < T; t++) {
          const k = t / (T - 1), ly = top + (bot - top) * k, half = R * (.25 + 1.7 * k), m = Math.max(1, Math.round(half / (r * .9)));
          for (let j = -m; j <= m; j++) instantDrop(x + half * j / m, ly, r, t % 2 ? green2 : green);
          if (t % 2) yield;
        }
        plip(30);
      }
      for (const [x, y] of cs) {
        const top = y - R * 3.1, bot = y + R * 2.1;
        yield* pull(x, bot + R * .8, x, top - R * .6, 30, 9);
        const by = bot + R * .5;
        instantDrop(x, by, R * .3, brown); yield;
        yield* pull(x, by - R * .3, x, by + R * .9, 8, 4);
        instantDrop(x, top - R * 1.45, R * .28, gold); yield;
      }
      // сніжок
      for (let i = 0; i < 90; i++) {
        instantDrop(rnd(0, W), rnd(0, H), R * rnd(.05, .12), lite);
        if (i % 6 === 5) { plip(8); yield; }
      }
    } },
  ];
  // кільця з крапель навколо центрів: перша барва знадвору
  function* rings(cs, R, cols, k) {
    for (const [x, y] of cs) {
      for (let j = 0; j < k; j++) { instantDrop(x, y, R, cols[j % cols.length]); if (j % 2) yield; }
      plip(40);
    }
  }
  // шило від (x0,y0) до (x1,y1) за n кадрів
  function* pull(x0, y0, x1, y1, n, lam) {
    const steps = n * 3, dx = (x1 - x0) / steps, dy = (y1 - y0) / steps;
    for (let s = 0; s < steps; s++) {
      opStylus(x0 + dx * s, y0 + dy * s, dx, dy, lam);
      if (s % 3 === 2) yield;
    }
  }
  // обрати фарбу з набору, що найкраще пасує (більша оцінка), крім уже взятих
  function hueScore(h0) {
    return c => {
      const mx = Math.max(...c), mn = Math.min(...c), sat = mx ? (mx - mn) / mx : 0;
      let h = 0;
      if (mx !== mn) {
        if (mx === c[0]) h = 60 * (((c[1] - c[2]) / (mx - mn) + 6) % 6);
        else if (mx === c[1]) h = 60 * ((c[2] - c[0]) / (mx - mn) + 2);
        else h = 60 * ((c[0] - c[1]) / (mx - mn) + 4);
      }
      const dh = Math.min(Math.abs(h - h0), 360 - Math.abs(h - h0));
      return sat * 100 - dh + (mx > 60 ? 10 : 0);
    };
  }
  function pickInk(score, not) {
    let best = null, bs = -1e9;
    for (const h of PALETTES[st.pal].inks) {
      if (not && not.includes(h)) continue;
      const s = score(hex2rgb(h)); if (s > bs) { bs = s; best = h; }
    }
    return best || PALETTES[st.pal].inks[0];
  }
  function runPattern(id) {
    const p = PATTERNS.find(p => p.id === id); if (!p) return;
    snapshot(); hideHint(); jobs.push(p.gen());
  }

  // ---------- дотики ----------
  function hideHint() { const h = document.getElementById('hint'); if (h && h.style.opacity !== '0') h.style.opacity = 0; }
  cv.addEventListener('pointerdown', e => {
    audio(); hideHint();
    if (ptrs.size === 0) snapshot();
    try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    const s = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, down: true, t: 0, n: null };
    ptrs.set(e.pointerId, s);
    if (st.tool === 'drop') dropAt(s.x, s.y, st.R, () => s.down);
  });
  cv.addEventListener('pointermove', e => {
    const s = ptrs.get(e.pointerId); if (!s) return;
    const x = e.clientX, y = e.clientY;
    if (st.tool === 'stylus' || st.tool === 'comb') {
      const dx = x - s.x, dy = y - s.y, L = Math.hypot(dx, dy);
      if (L < .5) return;
      if (st.tool === 'comb' && !s.n) {
        if (Math.hypot(x - s.sx, y - s.sy) < 8) return;
        const a = Math.hypot(x - s.sx, y - s.sy); s.n = [-(y - s.sy) / a, (x - s.sx) / a];
      }
      const k = Math.ceil(L / 3);
      for (let i = 0; i < k; i++) {
        const ax = s.x + dx * i / k, ay = s.y + dy * i / k;
        if (st.tool === 'stylus') opStylus(ax, ay, dx / k, dy / k, 7);
        else opComb(ax, ay, s.n[0], s.n[1], Math.max(18, st.R * 1.1), dx / k, dy / k, 6);
      }
    }
    s.x = x; s.y = y;
  });
  const up = e => { const s = ptrs.get(e.pointerId); if (s) s.down = false; ptrs.delete(e.pointerId); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  function stepPointers(now) {
    for (const s of ptrs.values()) {
      if (st.tool === 'spray' && now - s.t > 55) {
        s.t = now; const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * st.R * 1.6;
        instantDrop(s.x + Math.cos(a) * d, s.y + Math.sin(a) * d, st.R * rnd(.12, .32));
        if (Math.random() < .5) plip(10);
      }
      if (st.tool === 'vortex') opVortex(s.x, s.y, st.vdir * .05, st.R * 1.6);
    }
  }

  // ---------- цикл ----------
  let last = 0, saveT = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    if (now - last < 32) return;
    last = now;
    stepAnims(now); stepPointers(now);
    if (jobs.length) { const r = jobs[0].next(); if (r.done) jobs.shift(); }
    if (dirty) { refine(); draw(); dirty = false; saveT = now; }
    else if (saveT && now - saveT > 4000) { saveT = 0; saveWork(); }
  }

  // ---------- збереження ----------
  function saveWork() {
    const drops = st.drops.map(d => ({ c: d.c, e: d.e, p: d.p.map(v => Math.round(v * 2)) }));
    const s = JSON.stringify({ W, H, drops });
    if (s.length < 2500000) { try { localStorage.setItem('ebru.work', s); } catch (e) {} }
  }
  function loadWork() {
    const w = load('ebru.work', null);
    if (!w || !w.drops) return false;
    const kx = W / (w.W || W), ky = H / (w.H || H);
    st.drops = w.drops.map(d => ({ c: d.c, e: d.e, p: d.p.map((v, i) => v / 2 * (i & 1 ? ky : kx)) }));
    return st.drops.length > 0;
  }
  function saveSettings() { save('ebru.set', { pal: st.pal, ink: st.ink, auto: st.auto, tool: st.tool, R: st.R, sound: st.sound, vdir: st.vdir }); }

  // ---------- відбиток ----------
  let paperTex = null;
  function makePaper(w, h) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), im = g.createImageData(w, h), D = im.data;
    for (let i = 0; i < w * h; i++) {
      const n = 238 + Math.random() * 17;
      D[i * 4] = n; D[i * 4 + 1] = n - 4; D[i * 4 + 2] = n - 12; D[i * 4 + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    g.globalAlpha = .06; g.strokeStyle = '#8a7350';
    for (let i = 0; i < w * h / 900; i++) {   // волокна
      const x = Math.random() * w, y = Math.random() * h, a = Math.random() * Math.PI;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); g.stroke();
    }
    return c;
  }
  function makePrint() {
    const k = Math.min(1, 900 / W), w = Math.round(W * k), h = Math.round(H * k);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    // без відблиску води
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const gl = glare; glare = null; draw(); glare = gl;
    g.drawImage(cv, 0, 0, w, h);
    if (!paperTex || paperTex.width !== w || paperTex.height !== h) paperTex = makePaper(w, h);
    g.globalCompositeOperation = 'multiply'; g.drawImage(paperTex, 0, 0);
    g.globalCompositeOperation = 'source-over';
    const vg = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .3, w / 2, h / 2, Math.max(w, h) * .75);
    vg.addColorStop(0, 'rgba(255,250,240,0)'); vg.addColorStop(1, 'rgba(255,250,240,0.22)');
    g.fillStyle = vg; g.fillRect(0, 0, w, h);
    dirty = true;
    return c.toDataURL('image/jpeg', .82);
  }
  function addToGallery(img) {
    const gal = load('ebru.gallery', []);
    const now = new Date();
    gal.unshift({ d: now.toISOString().slice(0, 10), pal: PALETTES[st.pal].name, img });
    while (gal.length > 24) gal.pop();
    while (gal.length && !save('ebru.gallery', gal)) gal.pop();
  }
  function doPrint() {
    if (!st.drops.length) { flash('Спершу накрапайте фарби на воду'); return; }
    jobs.length = 0;
    const paper = document.getElementById('paper'); paper.classList.add('down');
    setTimeout(() => {
      const img = makePrint(); addToGallery(img);
      snapshot(); st.drops = []; dirty = true; saveWork();
      showView(img, 'Готово! Аркуш висить у галереї. Вода знову чиста — фарба лишилась на папері.', [
        ['Скасувати й повернути фарбу', () => { doUndo(); closeView(); }],
        ['До галереї', () => { closeView(); openGallery(); }],
        ['Нова картина', closeView, true]]);
      paper.classList.remove('down');
    }, 900);
  }
  function showView(img, cap, btns) {
    document.getElementById('viewImg').src = img; document.getElementById('viewCap').textContent = cap;
    const row = document.getElementById('viewRow'); row.innerHTML = '';
    for (const [t, f, big] of btns) { const b = document.createElement('button'); b.textContent = t; if (big) b.className = 'big'; b.onclick = f; row.appendChild(b); }
    document.getElementById('view').classList.add('show');
  }
  function closeView() { document.getElementById('view').classList.remove('show'); }

  function flash(t) { const h = document.getElementById('hint'); h.innerHTML = t; h.style.opacity = 1; setTimeout(() => h.style.opacity = 0, 1800); }

  function doUndo() { if (undo.length) { st.drops = undo.pop(); jobs.length = 0; anims.length = 0; dirty = true; } }

  // ---------- інтерфейс ----------
  const $ = id => document.getElementById(id);
  function buildUI() {
    const tools = $('tools'); tools.innerHTML = '';
    for (const t of TOOLS) {
      const b = document.createElement('button'); b.className = 'tool' + (st.tool === t.id ? ' on' : '');
      b.innerHTML = '<svg viewBox="0 0 24 24">' + t.svg + '</svg>' + t.name;
      b.onclick = () => { st.tool = t.id; saveSettings(); buildUI(); };
      tools.appendChild(b);
    }
    const chips = $('chips'); chips.innerHTML = '';
    PALETTES[st.pal].inks.forEach((c, i) => {
      const b = document.createElement('button'); b.className = 'chip' + (!st.auto && st.ink === i ? ' on' : '');
      b.style.background = c; b.onclick = () => { st.ink = i; st.auto = false; saveSettings(); buildUI(); };
      chips.appendChild(b);
    });
    const a = document.createElement('button'); a.className = 'chip auto' + (st.auto ? ' on' : ''); a.title = 'По черзі всі барви';
    a.onclick = () => { st.auto = !st.auto; saveSettings(); buildUI(); }; chips.appendChild(a);
    $('bPal').textContent = PALETTES[st.pal].name + ' ▾';
    $('size').value = st.R;
    $('szL').textContent = st.tool === 'comb' ? 'Крок зубців' : st.tool === 'vortex' ? 'Сила вихору' : 'Розмір';
    $('bSnd').textContent = st.sound ? '🔊' : '🔇';
    const ov = $('optVortex');
    ov.classList.toggle('show', st.tool === 'vortex');
    ov.style.bottom = ($('bar').offsetHeight + 24) + 'px';
    ov.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.dir === st.vdir));
  }
  $('optVortex').querySelectorAll('button').forEach(b => b.onclick = () => { st.vdir = +b.dataset.dir; saveSettings(); buildUI(); });
  $('bPal').onclick = () => { st.pal = (st.pal + 1) % PALETTES.length; saveSettings(); buildUI(); dirty = true; };
  $('size').oninput = e => { st.R = +e.target.value; saveSettings(); };
  $('bUndo').onclick = doUndo;
  $('bClear').onclick = () => { if (!st.drops.length) return; snapshot(); st.drops = []; jobs.length = 0; anims.length = 0; dirty = true; };
  $('bPrint').onclick = doPrint;
  $('bSnd').onclick = () => { st.sound = !st.sound; saveSettings(); buildUI(); };
  $('bPat').onclick = () => $('mPat').classList.add('show');
  $('bLog').onclick = openLog;
  $('bGal').onclick = openGallery;
  document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('.modal').classList.remove('show'));
  document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.classList.remove('show'); }));
  (function () {
    const box = $('pats');
    for (const p of PATTERNS) {
      const b = document.createElement('button'); b.innerHTML = '<b>' + p.name + '</b><span>' + p.about + '</span>';
      b.onclick = () => { $('mPat').classList.remove('show'); audio(); runPattern(p.id); };
      box.appendChild(b);
    }
  })();
  function openLog() {
    const box = $('logs'); box.innerHTML = '';
    for (const e of (window.CHANGELOG || [])) {
      const d = document.createElement('div'); d.className = 'log';
      d.innerHTML = '<i>День ' + e.day + ' · ' + e.date + '</i><b></b><p></p>';
      d.querySelector('b').textContent = e.title; d.querySelector('p').textContent = e.text;
      box.appendChild(d);
    }
    try { if (window.Ebru) $('ver').textContent = '«Ебру» росте в Лабораторії Claude · версія ' + window.Ebru.version(); } catch (e) {}
    $('mLog').classList.add('show');
  }
  function openGallery() {
    const box = $('gal'); box.innerHTML = '';
    const gal = load('ebru.gallery', []);
    if (!gal.length) box.innerHTML = '<div class="empty">Поки порожньо. Зробіть картину на воді й натисніть «Відбиток».</div>';
    gal.forEach((g, i) => {
      const d = document.createElement('div');
      d.innerHTML = '<img alt=""><div>' + g.d + ' · ' + (g.pal || '') + '</div>';
      d.querySelector('img').src = g.img;
      d.onclick = () => {
        $('mGal').classList.remove('show');
        showView(g.img, g.d + ' · ' + (g.pal || ''), [
          ['Видалити', () => { const a = load('ebru.gallery', []); a.splice(i, 1); save('ebru.gallery', a); closeView(); openGallery(); }],
          ['Назад до галереї', () => { closeView(); openGallery(); }, true]]);
      };
      box.appendChild(d);
    });
    $('mGal').classList.add('show');
  }

  window.pauseAll = () => { saveWork(); };
  window.resumeAll = () => { dirty = true; };
  addEventListener('resize', () => { resize(); buildUI(); });
  addEventListener('pagehide', saveWork);

  // ---------- старт ----------
  const firstRun = load('ebru.set', null) == null;
  Object.assign(st, load('ebru.set', {}));
  if (Q.has('pal')) st.pal = (+Q.get('pal')) % PALETTES.length;
  if (Q.has('tool')) st.tool = Q.get('tool');
  resize(); buildUI();
  const demo = Q.get('demo');
  if (demo) {
    hideHint();
    jobs.push(PATTERNS[0].gen());
    for (const id of demo.split(',')) if (id !== 'rozsyp') { const p = PATTERNS.find(p => p.id === id); if (p) jobs.push(p.gen()); }
  } else if (loadWork()) hideHint();
  else if (firstRun) { hideHint(); jobs.push(PATTERNS[0].gen(), PATTERNS[4].gen()); saveSettings(); }
  if (Q.has('log')) openLog();
  if (Q.has('pat')) $('mPat').classList.add('show');
  if (Q.has('gal')) openGallery();
  requestAnimationFrame(frame);

  // для тестів
  window.__e = {
    st, PATTERNS, runPattern, doPrint, makePrint, dropAt, instantDrop, opStylus, opComb, opVortex, refine,
    flush() { let n = 0; while (jobs.length && n++ < 2000) { const r = jobs[0].next(); if (r.done) jobs.shift(); refine(); } while (anims.length && n++ < 4000) { stepAnims(performance.now()); refine(); } dirty = true; },
    count() { return st.drops.reduce((a, d) => a + d.p.length / 2, 0); },
  };
})();
