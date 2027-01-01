/* FORM LABS detail page — interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ACCENT = '#C1FF55';

  /* ---------- floating sheet: X, Esc or a click outside the sheet slides it down and returns to the portfolio ---------- */
  const leave = e => {
    if (e) e.preventDefault();
    if (root.classList.contains('is-leaving')) return;
    root.classList.add('is-leaving');
    setTimeout(() => { location.href = 'index.html#work'; }, reduced ? 0 : 520);
  };
  $('#dpClose')?.addEventListener('click', leave);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#pv') && !$('#pv').hidden) return; if (e.key === 'Escape' && !document.querySelector('details[open]:focus-within')) leave(e); });
  document.body.addEventListener('click', e => { if (e.target === document.body) leave(e); });

  /* ---------- lab preview: open the live lab inside a desktop mockup instead of leaving the page ---------- */
  (() => {
    const pv = $('#pv'); if (!pv) return;
    const frame = $('#pvFrame'), view = $('#pvView'), name = $('#pvName'), url = $('#pvUrl'), open = $('#pvOpen'), tabsPv = $$('.dp-pv__tabs button', pv);
    const BASE = 1440, NAMES = { 'brand-lab.html': 'BRAND LAB', 'sign-lab.html': 'SIGN LAB', 'chemistry-lab.html': 'MBTI LAB' };
    let last = null;
    const fit = () => { const w = view.clientWidth, h = view.clientHeight; if (!w) return; const k = w / BASE; frame.style.width = BASE + 'px'; frame.style.height = (h / k) + 'px'; frame.style.transform = `scale(${k})`; };
    new ResizeObserver(fit).observe(view);
    const load = u => {
      const file = u.split('/').pop();
      name.textContent = NAMES[file] || 'FORM LABS';
      url.textContent = 'form-lab / ' + (file || 'index.html');
      open.href = u;
      tabsPv.forEach(b => { const on = b.dataset.u === u; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      pv.style.setProperty('--pvac', getComputedStyle(tabsPv.find(b => b.dataset.u === u) || tabsPv[0]).getPropertyValue('--ac'));
      if (frame.getAttribute('src') !== u) { pv.classList.add('is-loading'); frame.src = u; }
    };
    frame.addEventListener('load', () => pv.classList.remove('is-loading'));
    const show = u => {
      last = document.activeElement; pv.hidden = false; root.classList.add('pv-open');
      requestAnimationFrame(() => { pv.classList.add('is-open'); fit(); });
      load(u); $('.dp-close', pv).focus({ preventScroll: true });
    };
    const hide = () => { pv.classList.remove('is-open'); root.classList.remove('pv-open'); setTimeout(() => { if (!pv.classList.contains('is-open')) pv.hidden = true; }, reduced ? 0 : 450); last && last.focus({ preventScroll: true }); };
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="https://eomchohyeon.github.io/form-lab/"]');
      if (!a || pv.contains(a) || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); show(a.href);
    });
    tabsPv.forEach(b => b.addEventListener('click', () => load(b.dataset.u)));
    $$('[data-pvx]', pv).forEach(b => b.addEventListener('click', hide));
    pv.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); hide(); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pv.hidden) hide(); });
  })();

  /* ---------- vessels (with sloshing liquid) ---------- */
  const SHAPES = [
    'M24 18 H96 L90 28 V140 Q90 152 78 152 H42 Q30 152 30 140 V28 Z',
    'M46 12 H74 V22 H70 V58 L104 134 Q110 150 94 152 H26 Q10 150 16 134 L50 58 V22 H46 Z',
    'M50 10 H70 V20 H66 V64 A42 42 0 1 1 54 64 V20 H50 Z'
  ];
  $$('[data-vessel]').forEach((el, n) => {
    const i = +el.dataset.vessel, d = SHAPES[i], id = 'dv' + n;
    el.innerHTML = `<svg class="vessel" viewBox="0 0 120 160" aria-hidden="true"><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>
      <g clip-path="url(#${id})"><g class="slosh"><g class="liq"><rect x="-40" width="200" height="190"/><rect class="liq__top" x="-40" width="200" height="1.4"/></g></g>
      ${[0, 1, 2, 3].map(k => `<circle class="bub" cx="${46 + k * 9}" cy="${142 - (k % 2) * 8}" r="${1.4 + (k % 2)}" style="animation-delay:${-k * .45}s"/>`).join('')}</g>
      <path class="vessel__glass" d="${d}"/><g class="vessel__ticks">${[0, 1, 2, 3, 4].map(k => `<path d="M${i === 2 ? 92 : 84} ${70 + k * 16}h-9"/>`).join('')}</g></svg>`;
  });
  if (!reduced) {
    const sloshes = $$('.slosh');
    let lastX = null, ang = 0, vel = 0, target = 0;
    addEventListener('pointermove', e => {
      if (lastX !== null) target = clamp((e.clientX - lastX) * -.9, -16, 16);
      lastX = e.clientX;
    }, { passive: true });
    (function loop() {
      vel += (target - ang) * .08; vel *= .86; ang += vel; target *= .9;
      const t = `rotate(${ang.toFixed(2)}deg)`;
      sloshes.forEach(s => (s.style.transform = t));
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- text scramble (keeps <br>/<em>) ---------- */
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/*+';
  function scramble(el) {
    if (reduced || el._done) return; el._done = true;
    const nodes = [];
    const walk = n => n.childNodes.forEach(c => (c.nodeType === 3 ? c.textContent.trim() && nodes.push([c, c.textContent]) : walk(c)));
    walk(el);
    let f = 0;
    const total = Math.max(...nodes.map(([, t]) => t.length)) * 1.4 + 8;
    const step = () => {
      nodes.forEach(([n, t]) => {
        const k = (f - 6) / 1.4;
        n.textContent = [...t].map((ch, i) => (ch === ' ' || /[가-힣]/.test(ch) || i < k ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
      });
      if (f++ < total) requestAnimationFrame(step); else nodes.forEach(([n, t]) => (n.textContent = t));
    };
    step();
  }

  /* ---------- reveal + counters ---------- */
  const count = el => {
    const to = +el.dataset.count, padN = +(el.dataset.pad || 0), suf = el.dataset.suffix || '';
    const fmt = v => String(v).padStart(padN, '0') + suf;
    if (reduced || to === 0) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1500;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(to * e));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target;
    t.classList.add('in');
    $$('[data-count]', t).forEach(count);
    $$('.dp-head h2, .dp-labhead h2, .dp-end h2', t).forEach(scramble);
    if (t.matches('.dp-head, .dp-labhead')) scramble($('h2', t));
    io.unobserve(t);
  }), { rootMargin: '0px 0px -12% 0px' });
  $$('[data-reveal]').forEach(el => io.observe(el));

  /* ---------- tabs + section accent ---------- */
  const tabs = $$('.dp-tabs a');
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    tabs.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (e.target.dataset.spy || e.target.id)));
    root.style.setProperty('--cur', getComputedStyle(e.target).getPropertyValue('--ac').trim() || ACCENT);
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section').forEach(s => so.observe(s));

  /* ---------- labs: one lab at a time, switched by the tab cards (and the Brand / Sign / MBTI links in the top bar) ---------- */
  const labTabs = $$('.dp-labs__tab'), labIds = labTabs.map(t => t.dataset.lab);
  const showLab = (id, jump) => {
    if (!labIds.includes(id)) return;
    $$('.dp-labbar button').forEach(b => { const on = b.dataset.lab === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    labTabs.forEach(t => { const on = t.dataset.lab === id; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    labIds.forEach(l => { const sec = document.getElementById(l); if (sec) sec.hidden = l !== id; });
    const sec = document.getElementById(id);
    $$('[data-reveal]', sec).forEach(el => io.observe(el));
    dispatchEvent(new Event('resize'));
    if (jump) (jump === 'panel' ? sec : $('#labs')).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + id);
  };
  labTabs.forEach((t, k) => {
    t.addEventListener('click', () => showLab(t.dataset.lab));
    t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const n = labTabs[(k + d + labTabs.length) % labTabs.length]; showLab(n.dataset.lab); n.focus(); });
  });
  tabs.forEach(a => { const id = a.getAttribute('href').slice(1); if (labIds.includes(id)) a.addEventListener('click', e => { e.preventDefault(); showLab(id, true); }); });
  // sticky switcher in the header + "next lab" at the end of each lab: change labs without scrolling back up
  $$('.dp-labbar button, .dp-nextlab').forEach(b => b.addEventListener('click', () => showLab(b.dataset.lab, 'panel')));
  const labbarOn = () => {
    const cur = labIds.map(l => document.getElementById(l)).find(x => x && !x.hidden), top = $('#labs').getBoundingClientRect().top;
    root.classList.toggle('in-labs', !!cur && top < innerHeight * .25 && cur.getBoundingClientRect().bottom > innerHeight * .35);
  };
  addEventListener('scroll', labbarOn, { passive: true }); labbarOn();
  $$('.dp-labbar button').forEach(b => { const on = b.dataset.lab === labIds[0]; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  if (labIds.includes(location.hash.slice(1))) { showLab(location.hash.slice(1)); requestAnimationFrame(() => $('#labs').scrollIntoView()); }
  root.style.setProperty('--cur', ACCENT);

  /* ---------- progress, test-tube, sticky CTA ---------- */
  const progress = $('#progress'), buy = $('#buy'), end = $('.dp-end');
  const tubeLiq = $('#tubeLiq'), tubePct = $('#tubePct');
  const onScroll = () => {
    const max = root.scrollHeight - innerHeight, p = max > 0 ? scrollY / max : 0;
    progress.style.transform = `scaleX(${p})`;
    tubeLiq.style.transform = `translateY(${(1 - p) * 100}%)`;
    tubePct.textContent = String(Math.round(p * 100)).padStart(3, '0') + '%';
    buy.classList.toggle('show', scrollY > innerHeight * .6 && end.getBoundingClientRect().top > innerHeight * .9);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- cursor ---------- */
  if (fine) {
    root.classList.add('has-cursor');
    const c = $('#cursor'), dot = $('.cursor__dot', c), ring = $('.cursor__ring', c), label = $('.cursor__label', c);
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate3d(${mx}px,${my}px,0)`; }, { passive: true });
    (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; requestAnimationFrame(loop); })();
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('a, button, summary, input, canvas, .frame, [data-cursor]');
      const lab = t && (t.dataset.cursor || (t.matches('.frame') ? 'VIEW' : t.matches('canvas') ? 'DRAW' : ''));
      c.classList.toggle('is-link', !!t && !lab);
      c.classList.toggle('is-label', !!lab);
      if (lab) label.textContent = lab;
    });
  }

  /* ---------- click reaction bubbles ---------- */
  if (!reduced) addEventListener('pointerdown', e => {
    if (e.target.closest('input, canvas, textarea')) return;
    const col = getComputedStyle(root).getPropertyValue('--cur').trim() || ACCENT;
    for (let i = 0; i < 9; i++) {
      const b = document.createElement('i');
      b.className = 'fx-bub';
      const s = 4 + Math.random() * 10;
      b.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;width:${s}px;height:${s}px;border-color:${col};--dx:${(Math.random() - .5) * 120}px;--dy:${-40 - Math.random() * 120}px;animation-delay:${i * 18}ms`;
      document.body.append(b);
      setTimeout(() => b.remove(), 1200);
    }
  });

  /* ---------- 3D tilt frames ---------- */
  if (fine && !reduced) $$('.frame').forEach(f => {
    f.addEventListener('pointermove', e => {
      const r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      f.style.transform = `perspective(1400px) rotateX(${(.5 - y) * 5}deg) rotateY(${(x - .5) * 7}deg)`;
      f.style.setProperty('--gx', x * 100 + '%'); f.style.setProperty('--gy', y * 100 + '%');
      f.classList.add('is-tilt');
    });
    f.addEventListener('pointerleave', () => { f.style.transform = ''; f.classList.remove('is-tilt'); });
  });

  /* ---------- magnetic ---------- */
  if (fine && !reduced) $$('[data-magnetic]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .3}px,0)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });

  /* ---------- BRAND: DNA mini experiment ---------- */
  (() => {
    const input = $('#dnaIn'); if (!input) return;
    const sym = $('#dnaSym'), word = $('#dnaWord'), code = $('#dnaCode'), meta = $('#dnaMeta'), bars = $('#dnaBars'), out = $('#dnaOut');
    const FONTS = ['Neo Grotesk', 'Geometric Sans', 'Wide Display', 'Condensed', 'Mono Tech', 'Round Display'];
    const hash = str => { let h = 2166136261; for (const ch of str) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
    const render = () => {
      const name = (input.value.trim() || 'FORM').toUpperCase();
      const h = hash(name), r = k => ((h >>> (k * 4)) & 255) / 255;
      const pts = 3 + (h % 7), inner = .32 + r(1) * .5, rot = r(2) * 360, rings = 1 + (h >> 9) % 3;
      let poly = '';
      for (let i = 0; i < pts * 2; i++) {
        const a = (Math.PI * i) / pts + (rot * Math.PI) / 180, rr = i % 2 ? 46 * inner : 46;
        poly += `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)} `;
      }
      sym.innerHTML = `<polygon points="${poly}" />${Array.from({ length: rings }, (_, k) => `<circle r="${10 + k * 7}" />`).join('')}<circle class="core" r="3"/>`;
      const traits = [['모던함', r(3)], ['직선', r(4)], ['역동성', r(5)]];
      bars.innerHTML = traits.map(([k, v]) => `<li><span>${k}</span><i style="--v:${v.toFixed(2)}"></i><b>${String(Math.round(v * 100)).padStart(3, '0')}</b></li>`).join('');
      word.textContent = name;
      word.style.fontWeight = Math.round(300 + traits[0][1] * 600);
      word.style.fontStretch = Math.round(75 + traits[2][1] * 50) + '%';
      word.style.letterSpacing = (traits[1][1] * .12 - .06).toFixed(3) + 'em';
      code.textContent = `DNA-${(h & 0xffff).toString(16).toUpperCase().padStart(4, '0')} / P${pts} R${rings}`;
      meta.textContent = `${FONTS[h % FONTS.length]} · W${word.style.fontWeight}`;
      out.classList.remove('pop'); void out.offsetWidth; out.classList.add('pop');
    };
    input.addEventListener('input', render);
    render();
  })();

  /* ---------- SIGN: signature pad with replay ---------- */
  (() => {
    const cv = $('#pad'); if (!cv) return;
    const ctx = cv.getContext('2d'), hint = $('#padHint');
    let strokes = [], cur = null, playing = false;
    const size = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(strokes);
    };
    const line = (pts, upto = pts.length) => {
      if (upto < 2) return;
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < upto - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      ctx.lineTo(pts[upto - 1].x, pts[upto - 1].y); ctx.stroke();
    };
    function draw(list, partial) {
      const r = cv.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1; ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.moveTo(24, r.height * .68); ctx.lineTo(r.width - 24, r.height * .68); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.lineCap = ctx.lineJoin = 'round';
      list.forEach(s => line(s));
      if (partial) line(partial[0], partial[1]);
    }
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    cv.addEventListener('pointerdown', e => {
      if (playing) return;
      cv.setPointerCapture(e.pointerId); cur = [pos(e)]; strokes.push(cur); hint.classList.add('off');
    });
    cv.addEventListener('pointermove', e => {
      const p = pos(e);
      $('#padX').textContent = String(Math.round(p.x)).padStart(3, '0');
      $('#padY').textContent = String(Math.round(p.y)).padStart(3, '0');
      if (cur) { cur.push(p); draw(strokes); }
    });
    const up = () => { cur = null; $('#padN').textContent = strokes.length; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    $('#padClear').addEventListener('click', () => { strokes = []; draw(strokes); hint.classList.remove('off'); up(); });
    $('#padReplay').addEventListener('click', () => {
      if (playing || !strokes.length) return;
      playing = true;
      let si = 0, pi = 0;
      const step = () => {
        pi += 3;
        if (pi >= strokes[si].length) { si++; pi = 0; }
        if (si >= strokes.length) { playing = false; draw(strokes); return; }
        draw(strokes.slice(0, si), [strokes[si], pi]);
        requestAnimationFrame(step);
      };
      step();
    });
    addEventListener('resize', size); size();
  })();

  /* ---------- MBTI: reaction chamber ---------- */
  (() => {
    const box = $('#react'); if (!box) return;
    const TYPES = ['INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP', 'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP'];
    const RX = [
      ['POLARITY', '상극의 끌림'], ['SPARK', '스파크 반응'], ['CATALYST', '촉매 반응'], ['HARMONY', '조화 반응'], ['RESONANCE', '완전 공명']
    ];
    const state = { a: 'INFP', b: 'ENTJ' };
    const update = () => {
      const n = [...state.a].filter((ch, i) => ch === state.b[i]).length;
      $('#reactShare').textContent = `Shared ${n}/4`;
      $('#reactName').textContent = RX[n][0];
      $('#reactKo').textContent = RX[n][1];
      $('#reactBar').style.transform = `scaleX(${.12 + n * .22})`;
      const out = $('.dp-reagent--out', box);
      out.classList.remove('boom'); void out.offsetWidth; out.classList.add('boom');
    };
    $$('[data-side]', box).forEach(btn => btn.addEventListener('click', () => {
      const side = btn.dataset.side;
      let t; do { t = TYPES[(Math.random() * 16) | 0]; } while (t === state[side]);
      state[side] = t;
      const s = $('strong', btn);
      if (reduced) s.textContent = t;
      else {
        let k = 0;
        const spin = () => { s.textContent = k < 8 ? TYPES[(Math.random() * 16) | 0] : t; if (k++ < 8) setTimeout(spin, 45); else update(); };
        spin(); return;
      }
      update();
    }));
    update();
  })();

  requestAnimationFrame(() => root.classList.add('is-ready'));
})();
