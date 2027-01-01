/* CHOHYUN.OS — main */
(() => {
  const S = window.SITE;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- placeholder / image ---------- */
  // project type badge — same markup on cards and case pages
  const kindTag = p => p.kind ? `<span class="kind kind--${p.kind === 'work' ? 'work' : 'personal'}">${p.kind === 'work' ? '실무 프로젝트' : '개인 프로젝트'}</span>` : '';

  function media(src, label, mono, alt) {
    if (src) return `<img src="${esc(src)}" alt="${esc(alt || label)}" loading="lazy" decoding="async">`;
    return `<div class="ph" role="img" aria-label="${esc(alt || label)} (placeholder)">
      <span class="ph__mono">${esc(mono)}</span>
      <span class="ph__label mono">[ IMG ] ${esc(label)}</span>
      <span class="ph__corner mono">+</span></div>`;
  }


  /* ---------- lab vessels (FORM LABS) ---------- */
  const VESSELS = [
    'M24 18 H96 L90 28 V140 Q90 152 78 152 H42 Q30 152 30 140 V28 Z',
    'M46 12 H74 V22 H70 V58 L104 134 Q110 150 94 152 H26 Q10 150 16 134 L50 58 V22 H46 Z',
    'M50 10 H70 V20 H66 V64 A42 42 0 1 1 54 64 V20 H50 Z'
  ];
  let vid = 0;
  function vessel(i) {
    const d = VESSELS[i % 3], id = 'v' + (vid++);
    const ticks = [0, 1, 2, 3, 4].map(n => `<path d="M${i === 2 ? 92 : 84} ${70 + n * 16}h-9"/>`).join('');
    return `<svg class="vessel" viewBox="0 0 120 160" aria-hidden="true"><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>
      <g clip-path="url(#${id})"><g class="liq"><rect width="120" height="170"/><rect class="liq__top" width="120" height="1.4"/></g>
      ${[0, 1, 2, 3].map(n => `<circle class="bub" cx="${46 + n * 9}" cy="${142 - (n % 2) * 8}" r="${1.4 + (n % 2)}" style="animation-delay:${-n * .45}s"/>`).join('')}</g>
      <path class="vessel__glass" d="${d}"/><g class="vessel__ticks">${ticks}</g></svg>`;
  }
  function labCover(p, xl) {
    return `<div class="labcover${xl ? ' labcover--xl' : ''}" role="img" aria-label="${esc(p.title)} — laboratory cover">
      <div class="labcover__top mono"><span>${esc(p.title)}® — Personal Laboratory</span><span class="labcover__on"><i></i>System online</span></div>
      <div class="labcover__word"><span>${esc(p.title)}<em>.</em></span>${xl && p.tagline ? `<small class="mono">${esc(p.tagline)}</small>` : ''}</div>
      <div class="labcover__row">${p.labs.map((l, i) => `<div class="lv lv${i + 1}">${vessel(i)}<span class="mono">${esc(l.code)}<b>${esc(l.name)}</b></span></div>`).join('')}</div>
      <div class="labcover__bot mono"><span>${pad(p.labs.length)} Laboratories</span><span>Fig. 00 / The experimental index</span></div>
      <span class="labcover__x x1">+</span><span class="labcover__x x2">+</span>
    </div>`;
  }
  function stations(p) {
    return `<section class="labs">
      <header class="labs__head"><span class="mono">Select a specimen — ${pad(p.labs.length)} labs</span>
        <h3>THREE LABS.<br><em>ONE</em> EXPERIMENT.</h3></header>
      ${p.labs.map((l, i) => {
        const tag = l.url ? 'a' : 'div';
        const attr = l.url ? `href="${esc(l.url)}" data-cursor="ENTER"` : 'aria-disabled="true"';
        return `<${tag} class="station${l.url ? '' : ' is-off'}" ${attr}>
          <span class="station__code mono">${esc(l.code)}</span>
          <span class="station__vessel">${vessel(i)}</span>
          <span class="station__main"><span class="station__name">${esc(l.name)}</span><span class="station__sub mono">${esc(l.subject)}</span></span>
          <span class="station__side"><span class="station__text">${esc(l.text)}</span>
            <span class="station__meter"><i></i></span>
            <span class="station__go mono"><span>${l.url ? 'Reaction ready' : 'Status'}</span><span>${l.url ? 'Enter lab ↗' : 'In preparation'}</span></span></span>
        </${tag}>`;
      }).join('')}
    </section>`;
  }

  /* ---------- marketing: reels feed in a phone, tap to play like Reels ---------- */
  const ICON = {
    reel: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8h18M8.5 3l3 5M14.5 3l3 5"/><path d="M10 11.5v5l4.2-2.5z" class="f"/></svg>',
    grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" class="f"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-9.2-9.4C1.6 7 4 4 7.2 4c2 0 3.4 1.1 4.8 2.8C13.4 5.1 14.8 4 16.8 4 20 4 22.4 7 21.2 10.6 19.5 15.4 12 20 12 20Z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.2A8.5 8.5 0 1 1 20.5 11.6Z"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></svg>',
    vol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" class="f"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
    mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" class="f"/><path d="m16 9.5 5 5M21 9.5l-5 5"/></svg>'
  };
  function renderMarketing() {
    const M = S.marketing, el = $('#mkt'); if (!M || !el) return;
    el.innerHTML = `
      <div class="mkt__copy">
        <p class="mkt__kick mono" data-reveal>${esc(M.kicker)}</p>
        <h2 class="mkt__title" data-reveal>${M.title.map(t => `<span>${esc(t)}</span>`).join('')}</h2>
        <p class="mkt__note" data-reveal>${esc(M.note)}</p>
        ${M.flow ? `<ol class="mkt__flow" data-reveal>${M.flow.map((f, k) => `<li><span class="mono">${pad(k + 1)} · ${esc(f.en)}</span><b>${esc(f.ko)}</b><p>${esc(f.text)}</p></li>`).join('')}</ol>` : ''}
        <dl class="mkt__stats" data-reveal>${M.stats.map(s => `<div><dt class="mono">${esc(s.label)}</dt><dd><b>${esc(s.value)}</b>${s.unit ? `<small>${esc(s.unit)}</small>` : ''}</dd><dd class="mkt__ko">${esc(s.ko)}</dd></div>`).join('')}</dl>
        <p class="mkt__tip mono" data-reveal>Tap a reel to play ▸</p>
      </div>
      <div class="mkt__phone" data-reveal>
        <div class="igp">
          <div class="igp__screen">
            <span class="igp__status mono" aria-hidden="true"><b>9:41</b><i class="igp__island"></i><span>● ● ▮</span></span>
            <div class="igp__scroll">
              <div class="igp__head">
                <span class="igp__avatar" aria-hidden="true"><span>VLOG</span></span>
                <div class="igp__id"><strong>${esc(M.series)}</strong><span><b>${esc(M.stats[0].value)}</b> 팔로워</span></div>
              </div>
              <div class="igp__tabs" role="presentation"><span aria-hidden="true">${ICON.grid}</span><span class="on" aria-hidden="true">${ICON.reel}</span></div>
              <ul class="igp__grid" aria-label="릴스 ${M.reels.length}개">${M.reels.map((r, k) => `<li><button type="button" class="igp__tile" data-reel="${k}" aria-label="${esc(r.title)} 재생" data-cursor="PLAY"><img src="${esc(r.poster)}" alt="" loading="lazy" decoding="async"><i class="igp__ic">${ICON.reel}</i><span class="igp__play">${ICON.play}</span></button></li>`).join('')}</ul>
            </div>
            <span class="igp__home" aria-hidden="true"></span>
          </div>
        </div>
      </div>`;
  }
  function reelsFx() {
    const M = S.marketing; if (!M || !$('.igp__tile')) return;
    const m = document.createElement('div');
    m.className = 'rl'; m.hidden = true; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', '릴스 재생');
    m.innerHTML = `<div class="rl__bg" data-rlx></div>
      <div class="rl__stage">
        <div class="rl__card">
          <video class="rl__v" playsinline loop preload="metadata"></video>
          <div class="rl__bar"><i></i></div>
          <span class="rl__no mono"></span>
          <button type="button" class="rl__snd" aria-label="소리 끄기">${ICON.vol}</button>
          <span class="rl__pp" aria-hidden="true">${ICON.play}</span>
          <div class="rl__cap"><span class="rl__av" aria-hidden="true">VLOG</span><div><strong>${esc(M.series)}</strong><span class="rl__t"></span></div></div>
          <div class="rl__side" aria-hidden="true"><span>${ICON.heart}</span><span>${ICON.chat}</span><span>${ICON.send}</span></div>
        </div>
        <div class="rl__nav"><button type="button" class="rl__prev" aria-label="이전 릴스">↑</button><button type="button" class="rl__next" aria-label="다음 릴스">↓</button></div>
      </div>
      <button type="button" class="rl__x" data-rlx aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
    document.body.appendChild(m);
    const v = $('.rl__v', m), bar = $('.rl__bar i', m), no = $('.rl__no', m), t = $('.rl__t', m), snd = $('.rl__snd', m), card = $('.rl__card', m);
    let cur = 0, back = null, raf = 0, muted = false;
    const tick = () => { raf = requestAnimationFrame(tick); if (v.duration) bar.style.transform = `scaleX(${(v.currentTime / v.duration).toFixed(4)})`; };
    const setSnd = () => { v.muted = muted; snd.innerHTML = muted ? ICON.mute : ICON.vol; snd.setAttribute('aria-label', muted ? '소리 켜기' : '소리 끄기'); };
    const load = k => {
      cur = (k + M.reels.length) % M.reels.length; const r = M.reels[cur];
      card.classList.remove('is-paused'); v.poster = r.poster; v.src = r.src; setSnd();
      no.textContent = `${pad(cur + 1)} / ${pad(M.reels.length)}`; t.textContent = r.title;
      v.play().catch(() => { muted = true; setSnd(); v.play().catch(() => card.classList.add('is-paused')); });
    };
    const open = k => { back = document.activeElement; m.hidden = false; root.classList.add('is-locked'); requestAnimationFrame(() => m.classList.add('is-open')); load(k); cancelAnimationFrame(raf); tick(); $('.rl__x', m).focus({ preventScroll: true }); };
    const close = () => { m.classList.remove('is-open'); v.pause(); cancelAnimationFrame(raf); root.classList.remove('is-locked'); setTimeout(() => { if (!m.classList.contains('is-open')) { m.hidden = true; v.removeAttribute('src'); v.load(); } }, reduced ? 0 : 400); back && back.focus({ preventScroll: true }); };
    $$('.igp__tile').forEach(b => b.addEventListener('click', () => open(+b.dataset.reel)));
    $$('[data-rlx]', m).forEach(b => b.addEventListener('click', close));
    v.addEventListener('click', () => { if (v.paused) { v.play(); card.classList.remove('is-paused'); } else { v.pause(); card.classList.add('is-paused'); } });
    snd.addEventListener('click', () => { muted = !muted; setSnd(); });
    $('.rl__prev', m).addEventListener('click', () => load(cur - 1));
    $('.rl__next', m).addEventListener('click', () => load(cur + 1));
    m.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); load(cur + 1); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); load(cur - 1); }
      else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); v.click(); }
    });
    let wy = 0, wl = 0; // wheel / swipe to move between reels, like the app
    m.addEventListener('wheel', e => { e.preventDefault(); wy += e.deltaY; const now = performance.now(); if (Math.abs(wy) > 60 && now - wl > 650) { load(cur + (wy > 0 ? 1 : -1)); wy = 0; wl = now; } }, { passive: false });
    let ty = null; card.addEventListener('touchstart', e => { ty = e.touches[0].clientY; }, { passive: true });
    card.addEventListener('touchend', e => { if (ty == null) return; const d = e.changedTouches[0].clientY - ty; if (Math.abs(d) > 60) load(cur + (d < 0 ? 1 : -1)); ty = null; });
  }

  /* ---------- render content ---------- */
  function render() {
    const P = S.profile;
    $('#status').textContent = P.headerStatus || P.status;
    $('#avail').textContent = P.status;

    const bandItems = S.band.map((w, i) => `<span class="${i % 2 ? 'o' : ''}">${esc(w)}</span><span class="star">✦</span>`).join('');
    $('#band').innerHTML = bandItems + bandItems + bandItems + bandItems;

    $('#portrait').innerHTML = media(S.about.portrait, 'PORTRAIT 3:4', 'C.H', P.name);
    const A = S.about;
    $('#aboutSys').innerHTML = A.sys.map((t, i) => `<span${i === 1 ? ' class="about__live"' : ''}>${i === 1 ? '<i></i>' : ''}<b data-text="${esc(t.toUpperCase())}">${esc(t.toUpperCase())}</b></span>`).join('');
    $('#aboutTitle').setAttribute('aria-label', A.title.map(t => t.replace(/\*/g, '')).join(' '));
    $('#aboutTitle').innerHTML = A.title.map(t => `<span class="line" aria-hidden="true"><span>${esc(t.toUpperCase()).replace(/\s*\*(.+?)\*/g, ' <br class="about__br"><em>$1</em>')}</span></span>`).join('');
    $('#aboutKo').innerHTML = `<h3 class="about__head" data-reveal>${esc(A.heading)}</h3>` +
      A.body.map((t, i) => `<p data-reveal style="--d:${(i + 1) * .14}s">${esc(t)}</p>`).join('') +
      (A.letterButton && S.letter ? `<button class="about__cv mono" type="button" data-reveal style="--d:.42s" data-letter data-magnetic aria-haspopup="dialog"><span>${esc(A.letterButton.label)}</span><span class="about__cv-ko">${esc(A.letterButton.ko)}</span><i aria-hidden="true">↗</i></button>` : '');
    $('#aboutKeys').innerHTML = A.keys.map((k, i) => `<li data-reveal style="--d:${i * .08}s"><span class="k__no">${pad(i + 1)}</span><span class="k__sl">/</span><span class="k__name">${esc(k)}</span></li>`).join('');
    // keyword list "A / B / C" -> unbreakable tokens with soft separators
    const kw = v => / \/ /.test(v) ? v.split(' / ').map(t => `<span class="kw">${esc(t)}</span>`).join(' <i class="sep" aria-hidden="true">/</i> ') : esc(v);
    const val = v => Array.isArray(v)
      ? `<ul${v.length > 3 && v.every(x => typeof x === 'string' && x.length <= 22) ? ' class="cols"' : ''}>${v.map(x => Array.isArray(x) ? `<li class="has-lb"><span class="lb mono">${esc(x[0])}</span><span>${kw(x[1])}</span></li>` : `<li>${kw(x)}</li>`).join('')}</ul>`
      : kw(v);
    $('#aboutExp').innerHTML = `<p class="about__label mono" data-reveal><span>Experience</span><span>실무 경험</span></p>
      <ol class="exp">${A.experience.map((t, i) => `<li data-reveal style="--d:${(i % 2) * .08}s"><span class="mono">${pad(i + 1)}</span>${esc(t)}</li>`).join('')}</ol>`;
    $('#spec').innerHTML = A.spec.map(([g, ko, rows]) => `
      <section class="spec__group" aria-label="${esc(g)}">
        <p class="about__label mono" data-reveal><span>${esc(g)}</span><span>${esc(ko)}</span></p>
        <dl>${rows.map(([k, v]) => `<div class="spec__row" data-reveal><dt>${esc(k)}</dt><dd>${val(v)}</dd></div>`).join('')}</dl>
      </section>`).join('');

    const n = S.projects.length;
    $('#workCount').textContent = `${pad(n + (S.marketing ? 1 : 0))} FILES`;
    // category groups: a heading where each category starts
    const cats = [...new Set(S.projects.map(p => p.category).filter(Boolean))];
    const catCount = c => S.projects.filter(p => p.category === c).length;
    const groupHead = (p, i) => {
      if (!p.category || (i && S.projects[i - 1].category === p.category)) return '';
      const k = cats.indexOf(p.category), n = catCount(p.category);
      return `<div class="proj-group" id="cat-${k}" data-cat="${k}"><span class="mono">${pad(k + 1)}</span><h3>${esc(p.category)}</h3><span class="mono">${pad(n)} ${n > 1 ? 'Projects' : 'Project'}</span></div>`;
    };
    $('#projects').innerHTML = S.projects.map((p, i) => groupHead(p, i) + `
      <article class="proj${i % 2 ? ' proj--alt' : ''}" data-reveal>
        <button class="proj__link" type="button" data-id="${esc(p.id)}" data-cursor="VIEW" aria-label="${esc(p.title)} — open case">
          <span class="proj__visual">
            <span class="proj__media" data-speed=".05"><span class="proj__img">${p.type === 'lab' && !p.cover ? labCover(p) : media(p.cover, 'COVER 16:10', p.title, p.title)}</span></span>
            <span class="proj__flip mono"><span>Open case file</span><span>↗</span></span>
          </span>
          <span class="proj__info">
            ${kindTag(p)}
            <span class="proj__kick mono"><span class="proj__no">${pad(i + 1)}</span>
              <span class="swap"><span>${esc(p.kicker)}</span><span>View case ↗</span></span></span>
            <span class="proj__name" data-text="${esc(p.title)}">${esc(p.title)}</span>
            <span class="proj__sum">${esc(p.summary)}</span>
            <span class="proj__meta mono"><span>${esc(p.year)}</span><span>${esc(p.role)}</span></span>
          </span>
        </button>
      </article>`).join('') + (S.marketing ? `
      <div class="proj-group" id="cat-${cats.length}" data-cat="${cats.length}"><span class="mono">${pad(cats.length + 1)}</span><h3>${esc(S.marketing.category || 'Marketing')}</h3><span class="mono">01 Project</span></div>
      <div class="mkt__grid" id="mkt"></div>` : '');
    renderMarketing();

    const mail = $('#mail');
    mail.href = `mailto:${P.email}`;
    mail.innerHTML = `<span>${esc(P.email)}</span><i>→</i>`;
    $('#links').innerHTML = P.links.map(l => `<li><a href="${esc(l.url)}"${/^https?:/.test(l.url) ? ' target="_blank" rel="noopener"' : ''}><span>${esc(l.label)}</span><i>↗</i></a></li>`).join('');
    $('#copy').textContent = `© ${new Date().getFullYear()} ${P.name} — CHOHYUN.OS`;
  }

  /* ---------- fit display type to width ---------- */
  function fit() {
    $$('[data-fit]').forEach(el => {
      el.style.fontSize = '100px';
      const widest = Math.max(...$$('.line > span', el).map(s => s.offsetWidth));
      const target = el.clientWidth * parseFloat(el.dataset.fit);
      el.style.fontSize = (100 * target / widest).toFixed(2) + 'px';
    });
  }

  /* ---------- boot ---------- */
  function boot(done) {
    const el = $('#boot');
    const key = 'chohyun-os-booted';
    if (reduced || sessionStorage.getItem(key) || /[?&]skip/.test(location.search)) { el.remove(); done(); return; }
    root.classList.add('is-booting');
    const log = $('#bootLog'), pct = $('#bootPct'), bar = $('#bootBar');
    const lines = S.boot, DUR = 2400, t0 = performance.now();
    let i = 0, finished = false;
    const finish = () => {
      if (finished) return; finished = true;
      sessionStorage.setItem(key, '1');
      log.textContent = lines.join('\n'); pct.textContent = '100'; bar.style.transform = 'scaleX(1)';
      el.classList.add('done'); root.classList.remove('is-booting');
      done();
      setTimeout(() => el.remove(), 1300);
    };
    const tick = now => {
      if (finished) return;
      const p = Math.min(1, (now - t0) / DUR);
      const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      pct.textContent = String(Math.round(e * 100)).padStart(3, '0');
      bar.style.transform = `scaleX(${e})`;
      const target = Math.min(lines.length, Math.ceil(p * lines.length * 1.1));
      while (i < target) log.textContent += lines[i++] + '\n';
      if (p < 1) requestAnimationFrame(tick); else setTimeout(finish, 380);
    };
    requestAnimationFrame(tick);
    el.addEventListener('click', finish);
    addEventListener('keydown', finish, { once: true });
  }

  /* ---------- cursor ---------- */
  function cursor() {
    if (!fine) return;
    root.classList.add('has-cursor');
    const c = $('#cursor'), dot = $('.cursor__dot', c), ring = $('.cursor__ring', c), label = $('.cursor__label', c);
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      c.classList.remove('is-hidden');
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * .16; ry += (my - ry) * .16;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('a, button, [data-cursor], .cap');
      const lab = t && t.dataset.cursor;
      c.classList.toggle('is-link', !!t && !lab);
      c.classList.toggle('is-label', !!lab);
      if (lab) label.textContent = lab;
    });
    document.addEventListener('pointerdown', () => c.classList.add('is-down'));
    document.addEventListener('pointerup', () => c.classList.remove('is-down'));
    document.documentElement.addEventListener('pointerleave', () => c.classList.add('is-hidden'));
  }

  /* ---------- magnetic ---------- */
  function magnetic() {
    if (!fine || reduced) return;
    $$('[data-magnetic]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate3d(${x * .22}px,${y * .35}px,0)`;
      });
      el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });
  }

  /* ---------- scramble ---------- */
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+';
  function scramble(el) {
    if (reduced) return;
    const final = el.dataset.text;
    let f = 0;
    cancelAnimationFrame(el._raf);
    const step = () => {
      const k = (f - 4) / 1.6;
      el.textContent = [...final].map((ch, i) => (ch === ' ' || i < k ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
      if (k < final.length) { f++; el._raf = requestAnimationFrame(step); } else el.textContent = final;
    };
    step();
  }

  /* ---------- reveal ---------- */
  function reveal() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    $$('[data-reveal], .reveal-lines').forEach(el => io.observe(el));

    const links = $$('.hdr__nav a');
    const so = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach(s => so.observe(s));
  }

  /* ---------- projects: sticky category bar — jump + scroll spy, sliding indicator ---------- */
  function workCats() {
    const bar = $('#workCats'), heads = $$('.proj-group');
    if (!bar || heads.length < 2) { bar && bar.remove(); return; }
    bar.innerHTML = `<span class="wcat__label">Category</span><div class="wcat__list">${heads.map((h, k) =>
      `<button type="button" data-k="${k}"><span>${pad(k + 1)}</span>${esc($('h3', h).textContent)}<sup>${parseInt($('.mono:last-child', h).textContent, 10)}</sup></button>`).join('')}<i class="wcat__ind" aria-hidden="true"></i></div>`;
    const list = $('.wcat__list', bar), btns = $$('button', bar), ind = $('.wcat__ind', bar);
    let cur = -1;
    const mark = k => {
      if (k === cur) return; cur = k;
      btns.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-current', i === k ? 'true' : 'false'); });
      const b = btns[k];
      ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`;
      list.scrollTo({ left: b.offsetLeft - (list.clientWidth - b.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
    };
    btns.forEach((b, k) => b.addEventListener('click', () => {
      // land the group heading just under the bar in its pinned position
      const y = heads[k].getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(bar).top) - bar.offsetHeight - 28;
      scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
      mark(k);
    }));
    let raf = 0;
    const spy = () => {
      raf = 0;
      const line = bar.getBoundingClientRect().bottom + innerHeight * .25;
      let k = 0; heads.forEach((h, i) => { if (h.getBoundingClientRect().top <= line) k = i; });
      mark(k);
      bar.classList.toggle('is-stuck', bar.getBoundingClientRect().top <= parseFloat(getComputedStyle(bar).top) + 1);
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(spy); }, { passive: true });
    addEventListener('resize', () => { const k = cur; cur = -1; mark(Math.max(0, k)); });
    requestAnimationFrame(() => { mark(0); spy(); });
  }

  /* ---------- about: scan reveal, line-by-line title, decode, tilt ---------- */
  function aboutFx() {
    const fig = $('#aboutPortrait'), sys = $('#aboutSys');
    const once = (els, margin, fn) => {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target); e.target.classList.add('in'); fn && fn(e.target);
      }), { rootMargin: `0px 0px ${margin} 0px` });
      els.forEach(el => io.observe(el));
    };
    once([fig], '-12%');
    once([sys], '-8%', el => $$('b', el).forEach((b, i) => setTimeout(() => scramble(b), 120 + i * 130)));
    // title: each line enters at its own scroll depth
    $$('#aboutTitle .line').forEach((l, i) => once([l], `-${14 + i * 10}%`));

    if (!fine || reduced) return;
    let raf = 0, tx = 0, ty = 0;
    const apply = () => {
      raf = 0;
      fig.style.setProperty('--rx', `${(-ty * 5).toFixed(2)}deg`);
      fig.style.setProperty('--ry', `${(tx * 6).toFixed(2)}deg`);
      fig.style.setProperty('--px', `${(-tx * 14).toFixed(1)}px`);
      fig.style.setProperty('--py', `${(-ty * 14).toFixed(1)}px`);
    };
    fig.addEventListener('pointermove', e => {
      const r = fig.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5;
      fig.classList.add('is-tilt');
      if (!raf) raf = requestAnimationFrame(apply);
    });
    fig.addEventListener('pointerleave', () => { tx = ty = 0; fig.classList.remove('is-tilt'); apply(); });
  }

  /* ---------- scroll motion ---------- */
  function scrollMotion(metal) {
    const progress = $('#progress');
    const heroLines = $$('.hero__title .line');
    const contactLines = $$('.contact__title .line');
    const contact = $('.contact__title');
    const band = $('#band');
    const para = $$('[data-speed]');
    let vh = innerHeight, lastY = scrollY, vel = 0, bandX = 0;
    addEventListener('resize', () => (vh = innerHeight));

    if (reduced) {
      const upd = () => {
        const max = root.scrollHeight - vh;
        progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      };
      addEventListener('scroll', upd, { passive: true }); upd();
      return;
    }

    const frame = () => {
      const y = scrollY;
      vel += (y - lastY - vel) * .15; lastY = y;
      const max = root.scrollHeight - vh;
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

      if (y < vh * 1.3) {
        heroLines.forEach((l, i) => (l.style.transform = `translate3d(${(i ? 1 : -1) * y * .32}px,0,0)`));
        metal && metal.scroll(y / vh);
      }

      para.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        el.style.transform = `translate3d(0,${(r.top + r.height / 2 - vh / 2) * -parseFloat(el.dataset.speed)}px,0)`;
      });

      const half = band.scrollWidth / 2;
      bandX -= (vel >= 0 ? 1 : -1) * (.7 + Math.min(Math.abs(vel), 60) * .35);
      if (bandX <= -half) bandX += half;
      if (bandX > 0) bandX -= half;
      band.style.transform = `translate3d(${bandX}px,0,0)`;

      const cr = contact.getBoundingClientRect();
      if (cr.top < vh && cr.bottom > 0) {
        const k = (cr.top + cr.height / 2 - vh / 2) * .18;
        contactLines.forEach((l, i) => (l.style.transform = `translate3d(${(i - 1) * k}px,0,0)`));
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* ---------- project case overlay ---------- */
  function cases() {
    const el = $('#case'), body = $('#caseContent'), scroller = $('#caseScroll');
    const main = $('#main'), hdr = $('#hdr');
    let lastFocus = null;

    // LINI first screen: brand red, a cream layer pours down (kiosk start screen look), logo + one line
    function creamPath(W, base, drips) {
      let d = `M0 0H${W}V${base}`;
      drips.sort((p, q) => q[0] - p[0]).forEach(([cx, w, L]) => {
        const r = w;
        d += `L${cx + r * 2.4} ${base}C${cx + r * 1.2} ${base} ${cx + r} ${base + r * .6} ${cx + r} ${base + r * 1.6}`
          + `V${base + L - r}A${r} ${r} 0 0 1 ${cx - r} ${base + L - r}V${base + r * 1.6}`
          + `C${cx - r} ${base + r * .6} ${cx - r * 1.2} ${base} ${cx - r * 2.4} ${base}`;
      });
      return d + `L0 ${base}Z`;
    }
    function liniHero(p, i) {
      const W = 1440, base = 70;
      const drips = [[70, 18, 70], [200, 24, 150], [320, 15, 52], [455, 21, 108], [600, 25, 118], [745, 16, 66], [880, 23, 128], [1015, 15, 58], [1150, 26, 164], [1290, 18, 86], [1405, 15, 48]];
      const drops = drips.filter(([, , L]) => L > 140).map(([cx, w, L], k) => `<circle class="lh__drop" cx="${cx}" cy="${base + L + w * .4}" r="${w * .62}" style="animation-delay:${2.6 + k * 1.3}s"/>`).join('');
      return `<header class="lh">
          <svg class="lh__cream" viewBox="0 0 ${W} 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="${creamPath(W, base, drips)}"/>${drops}</svg>
          <div class="lh__center">
            ${kindTag(p)}
            <h2 class="lh__title" id="caseTitle"><img class="lh__logo" src="${esc(p.hero.logo)}" alt="${esc(p.title)}" decoding="async" draggable="false"></h2>
            <p class="lh__lead">${esc(p.lead || p.summary)}</p>
            <p class="mono lh__kick">${pad(i + 1)} — ${esc(p.kicker)}</p>
          </div>
          <p class="lh__cue mono" aria-hidden="true">Scroll<i></i></p>
        </header>`;
    }

    // OWNFIT first screen: product photo + white wordmark
    function ownfitHero(p, i) {
      const H = p.ofHero;
      return `<header class="oh">
          <figure class="oh__img"><img src="${esc(H.img)}" alt="${esc(H.alt)}" decoding="async" fetchpriority="high"></figure>
          <div class="oh__body">
            ${kindTag(p)}
            <p class="oh__prod mono">${esc(H.product)}</p>
            <h2 class="oh__title" id="caseTitle"><img src="${esc(H.logo)}" alt="${esc(p.title)}" decoding="async" draggable="false"></h2>
            <p class="oh__tag">${esc(H.tagline)}</p>
            <p class="oh__lead">${esc(p.lead || p.summary)}</p>
            <p class="mono oh__kick">${pad(i + 1)} — ${esc(p.kicker)}</p>
          </div>
        </header>`;
    }
    // OWNFIT blocks: spec, logo, product, process, detail page, package, line-up
    function ofBlocks(p) {
      const O = p.of, z = (set, im, cls = '', inner = '') => `<button class="zz ${cls}" type="button" data-set="${set}" data-src="${esc(im.src)}" data-cap="${esc(im.caption)}" aria-label="${esc(im.caption)} 크게 보기">${inner || `<img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" decoding="async">`}</button>`;
      const head = (a, b) => `<p class="cs-head mono"><span>${esc(a)}</span><span>${esc(b)}</span></p>`;
      const out = [];
      if (O.spec) out.push(`
        <section class="cs-sec of-spec" data-nav="Spec" aria-label="Product spec">
          ${head('Product spec', O.spec.title)}
          <ul class="of-spec__list">${O.spec.items.map(([v, u, l]) => `<li class="cs-reveal"><b>${esc(v)}<small>${esc(u)}</small></b><span>${esc(l)}</span></li>`).join('')}</ul>
          ${O.spec.badge ? `<p class="of-badge mono"><i aria-hidden="true">✓</i>${esc(O.spec.badge)}</p>` : ''}
        </section>`);
      if (O.logo) { const L = O.logo; out.push(`
        <section class="cs-sec of-logo" data-nav="Logo" aria-label="Logo">
          ${head('Brand identity', L.title)}
          <div class="of-logo__grid">
            <figure class="of-logo__k cs-reveal"><img src="${esc(L.white)}" alt="OWNFIT 로고 화이트" loading="lazy"><figcaption class="mono">${esc(L.tagline)}</figcaption></figure>
            <figure class="of-logo__w cs-reveal"><img src="${esc(L.black)}" alt="OWNFIT 로고 블랙" loading="lazy"><figcaption class="mono">Black</figcaption></figure>
          </div>
          <p class="of-note">${esc(L.note)}</p>
        </section>`); }
      if (O.product) { const R = O.product; out.push(`
        <section class="cs-sec of-prod" data-nav="Product" aria-label="Main product">
          ${head('Main product', '대표 제품')}
          <div class="of-intro"><h3>${esc(R.title)}</h3><div><p>${esc(R.note)}</p>${R.credit ? `<ul class="of-credit mono" aria-label="사진 작업">${R.credit.map(([k, v]) => `<li><b>${esc(k)}</b>${esc(v)}</li>`).join('')}</ul>` : ''}</div></div>
          <div class="of-bento">${R.images.map((im, k) => z('prod', im, `of-bento__i${k ? '' : ' is-tall'}${im.wide ? ' is-wide' : ''}`, `<img src="${esc(im.src)}" alt="${esc(im.caption)}"${im.pos ? ` style="object-position:${esc(im.pos)}"` : ''} loading="lazy" decoding="async"><span class="mono">${esc(im.caption)}</span>`)).join('')}</div>
        </section>`); }
      if (O.process) { const R = O.process; out.push(`
        <section class="cs-sec of-proc" data-nav="Process" aria-label="Product development">
          ${head('Product development', R.title)}
          <p class="of-note of-note--top">${esc(R.note)}</p>
          <ol class="of-steps">${R.steps.map(([t, d], k) => `<li class="cs-reveal" style="transition-delay:${k * .06}s"><span class="mono">${pad(k + 1)}</span><b>${esc(t)}</b><em>${esc(d)}</em></li>`).join('')}</ol>
        </section>`); }
      const det = (D, nav, a, b, set) => `
        <section class="cs-sec of-det${set === 'suit' ? ' of-det--suit' : ''}" data-nav="${esc(nav)}" aria-label="${esc(nav)}">
          ${head(a, b)}
          <div class="of-det__wrap">
            <div class="of-det__phone ip"><i class="ip__btn ip__btn--l" aria-hidden="true"></i><i class="ip__btn ip__btn--r" aria-hidden="true"></i><div class="ip__screen"><span class="ip__status" aria-hidden="true"><b>9:41</b><span class="ip__island"></span><span class="ip__ic"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 16 12"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.3-1.4A10.6 10.6 0 0 0 8 .6 10.6 10.6 0 0 0 .7 3.6L2 5c1.6-1.5 3.7-2.4 6-2.4Zm0 4c1.2 0 2.3.5 3.2 1.2l1.3-1.4A6.6 6.6 0 0 0 8 4.6a6.6 6.6 0 0 0-4.5 1.8l1.3 1.4C5.7 7.1 6.8 6.6 8 6.6Zm0 4 2-2.1a2.9 2.9 0 0 0-4 0Z"/></svg><span class="ip__bat"><i></i></span></span></span><div class="of-det__frame" tabindex="0" aria-label="${esc(D.frame || '롤매트 상세페이지 — 스크롤해서 보기')}"><img src="${esc(D.src)}" alt="${esc(D.alt || 'OWNFIT 컴팩트 롤매트 상세페이지 전체')}" loading="lazy" decoding="async"></div><span class="ip__home" aria-hidden="true"></span></div><i class="of-det__bar" aria-hidden="true"><b></b></i></div>
            <div class="of-det__side">
              ${D.status ? `<span class="of-det__st mono"><i aria-hidden="true"></i>${esc(D.status)}</span>` : ''}
              <h3>${esc(D.title)}<small class="of-det__kind">상세페이지</small></h3>
              <p class="of-note">${esc(D.note)}</p>
              <ol class="of-det__toc">${D.toc.map(([t, y], k) => `<li><button type="button" data-y="${y}"><span class="mono">${pad(k + 1)}</span>${esc(t)}</button></li>`).join('')}</ol>
              ${D.more ? `<div class="of-det__more">${D.more.map(im => z(set, im, 'of-det__m', `<img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" decoding="async"><span class="mono">${esc(im.caption)}</span>`)).join('')}</div>` : ''}
              <a class="of-det__open mono" href="${esc(D.src)}" target="_blank" rel="noopener">상세페이지 원본 크기로 보기 ↗</a>
            </div>
          </div>
        </section>`;
      if (O.detail) out.push(det(O.detail, 'Detail page', 'Detail page', '상세페이지', 'det'));
      if (O.suit) out.push(det(O.suit, O.suit.nav, O.suit.nav, O.suit.label, 'suit'));
      if (O.pack) { const K = O.pack; out.push(`
        <section class="cs-sec of-pack" data-nav="Package" aria-label="Package and print">
          ${head('Package & print', K.title)}
          <p class="of-note of-note--top">${esc(K.note)}</p>
          ${K.dieline ? (() => { const D = K.dieline, tile = im => z('pack', im, 'of-die__i', `<img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" decoding="async"><span class="mono">${esc(im.caption)}</span>`);
            const flow = `<div class="of-die">
              <div class="of-die__col"><p class="of-die__st mono"><b>01</b>Dieline</p><div class="of-die__lines">${D.lines.map(tile).join('')}</div></div>
              <i class="of-die__arrow" aria-hidden="true">→</i>
              <div class="of-die__col of-die__col--made"><p class="of-die__st mono"><b>02</b>Produced</p>${tile(D.made)}</div>
            </div>`;
            return D.box ? `<div class="of-3d">
            <div class="of-3d__txt"><h4>칼선 설계부터 실제 박스까지</h4><p>직접 설계한 칼선으로 박스를 제작했습니다. 칼선 이미지를 그대로 네 면에 입혀 접은 3D 목업으로 돌려 볼 수 있어요.</p>
              ${flow}
              <div class="of-3d__ctl mono"><button type="button" data-r="-90" aria-label="왼쪽으로 90도">←</button><button type="button" data-r="90" aria-label="오른쪽으로 90도">→</button><button type="button" data-spin aria-pressed="true">Auto</button></div></div>
            <div class="of-3d__stage" tabindex="0" role="img" aria-label="OWNFIT 롤매트 박스 360도 목업 — 드래그하거나 좌우 방향키로 회전">
              <span class="of-3d__tag mono" aria-hidden="true">360° Mockup</span>
              <div class="of-3d__row">${D.box.map(b => `<div class="b3" style="--s:${b.scale}" data-iw="${b.iw}" data-x="${b.x}" data-pw="${b.pw}" data-y="${b.y}" data-ph="${b.ph}" data-src="${esc(b.src)}" title="${esc(b.name)}"><div class="b3__body">${[0, 1, 2, 3].map(k => `<i class="b3__f b3__f--s" data-k="${k}"></i>`).join('')}<i class="b3__f b3__f--t"></i><i class="b3__f b3__f--b"></i></div><span class="b3__sh" aria-hidden="true"></span></div>`).join('')}</div>
              <span class="of-3d__hint mono" aria-hidden="true">Drag to rotate</span>
            </div>
          </div>` : flow; })() : ''}
          ${K.items ? `<div class="of-pack__grid">${K.items.map(im => z('pack', im, im.ghost ? 'is-ghost' : `of-pack__i${im.wide ? ' is-wide' : ''}`, `<img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" decoding="async"><span class="mono">${esc(im.caption)}</span>`)).join('')}</div>` : ''}
          ${K.leaflet ? (() => { const F = K.leaflet, bg = s => `background-image:url('${esc(s)}')`; return `<div class="of-leaf">
            <div class="of-leaf__txt"><p class="mono">Leaflet</p><h4>${esc(F.title)}</h4><p>${esc(F.note)}</p>
              <div class="of-leaf__tabs mono" role="group" aria-label="리플렛 보기"><button type="button" data-st="0" class="is-on" aria-pressed="true">Front</button><button type="button" data-st="1" aria-pressed="false">Inside</button><button type="button" data-st="2" aria-pressed="false">Back</button></div>
              <span class="of-leaf__hint mono" aria-hidden="true"><i></i><b>Click to open</b></span>
              ${z('leaf', { src: F.inner, caption: '리플렛 속지 · 사용 방법과 관리' }, 'of-leaf__zoom mono', '펼친 면 크게 보기 ↗')}${z('leaf', { src: F.outer, caption: '리플렛 겉면 · 앞 · 뒤 표지' }, 'is-ghost', ' ')}</div>
            <div class="lf"><button class="lf__stage" type="button" aria-expanded="false" aria-label="리플렛 펼치기 (앞표지)">
              <span class="lf__book">
                <span class="lf__base"><span class="lf__face lf__in" style="${bg(F.inner)}"></span><span class="lf__face lf__rear" style="${bg(F.outer)}"></span></span>
                <span class="lf__flap"><span class="lf__face lf__front lf__whole" style="${bg(F.outer)}"></span><span class="lf__face lf__back lf__whole" style="${bg(F.inner)}"></span>${(function seg(i) { if (i > 3) return ''; const fp = ((4 + i) / 7 * 100).toFixed(3), bp = ((3 - i) / 7 * 100).toFixed(3); return `<span class="lf__seg lf__seg--${i}"><span class="lf__face lf__front" style="${bg(F.outer)};background-position:${fp}% 0"></span><span class="lf__face lf__back" style="${bg(F.inner)};background-position:${bp}% 0"></span>${seg(i + 1)}</span>`; })(0)}</span>
              </span>
            </button></div>
          </div>`; })() : ''}
        </section>`); }
      if (O.lineup) { const U = O.lineup; out.push(`
        <section class="cs-sec of-line" data-nav="Line-up" aria-label="Line-up">
          ${head('Line-up', 'Product design')}
          <div class="of-intro"><h3>${esc(U.title)}</h3><p>${esc(U.note)}</p></div>
          <div class="of-line__grid">${U.items.map((it, k) => `<article class="of-line__c cs-reveal${it.images.length > 1 ? ' is-multi' : ''}">
            <div class="of-line__imgs">${it.images.map(im => z('line' + k, im, 'of-line__img', `<img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" decoding="async">`)).join('')}</div>
            <div class="of-line__t"><p class="mono">${esc(it.name)}</p><h4>${esc(it.ko)}</h4></div>
          </article>`).join('')}</div>
        </section>`); }
      if (O.collab) { const C = O.collab, I = C.influencer;
        out.push(`
        <section class="cs-sec of-col" data-nav="Collab" aria-label="Collaboration">
          <div class="of-col__page">
            <div class="of-col__bar mono"><span>OWNFIT × Collaboration</span><span class="of-col__live"><i aria-hidden="true"></i>Ongoing</span></div>
            <div class="of-col__intro"><h3>${C.title.map(esc).join('<br>')}</h3><p>${esc(C.note)}</p></div>

            <article class="of-col__ch of-col__inf">
              <div class="of-col__txt">
                <p class="of-col__no mono"><b>01</b>Influencer</p>
                <h4>${esc(I.name)}</h4>
                <p class="of-col__role">${esc(I.role)}</p>
                <span class="of-col__chip mono">${esc(I.product)}</span>
                <p>${esc(I.text)}</p>
                <ul class="of-col__made">${I.made.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
              </div>
              <div class="of-col__pages">${I.pages.map(im => z('collab', im, 'of-col__pg cs-reveal', `<img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" decoding="async"><span class="of-col__pgl mono">${esc(im.caption)}<em>전체 보기 ↗</em></span>`)).join('')}</div>
            </article>

          </div>
        </section>`); }
      return out.join('');
    }

    // UI/UX case rebuilt from the Figma source: analysis, persona, flow, wireframe, before / after screens
    function uxBlocks(p) {
      const U = p.ux, A = U.analysis, R = U.review;
      const z = (set, im, cls = '', inner = '') => `<button class="zz ${cls}" type="button" data-set="${set}" data-src="${esc(im.src)}" data-cap="${esc(im.caption)}" aria-label="${esc(im.caption)} 크게 보기">${inner || `<img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" decoding="async">`}</button>`;
      const head = (a, b) => `<p class="cs-head mono"><span>${esc(a)}</span><span>${esc(b)}</span></p>`;
      const tabs = (list, name) => `<div class="ux-tabs mono" role="tablist" aria-label="${esc(name)}">${list.map((t, k) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${!k}"${k ? ' tabindex="-1"' : ''}>${esc(t)}</button>`).join('')}</div>`;
      const phone = (src, cap, cls = '') => `<figure class="ux-ph ${cls}">${z('scr', { src, caption: cap }, 'ux-ph__f')}<figcaption class="mono">${cls.includes('is-before') ? 'Before' : 'After'}</figcaption></figure>`;
      return `
        <section class="cs-sec ux-an" data-nav="Analysis" aria-label="App analysis">
          ${head('App analysis', '기존 앱 분석')}
          <div class="ux-intro"><h3>${esc(A.title)}</h3><p>${esc(A.note)}</p></div>
          <div class="ux-an__grid">${A.items.map((it, k) => `<article class="ux-an__c cs-reveal" style="transition-delay:${k * .05}s"><span class="mono">${pad(k + 1)}</span><h4>${esc(it.t)}</h4><ul>${it.d.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>
          <div class="ux-rv">
            <div class="ux-rv__score"><p class="mono">${esc(R.label)}</p><b>${esc(R.score)}<small>/ 5</small></b><i class="ux-rv__bar" style="--v:${(+R.score / 5).toFixed(3)}" aria-hidden="true"></i><span class="mono">${esc(R.count)}</span></div>
            <div class="ux-rv__list">${R.quotes.map(q => `<blockquote class="cs-reveal">${esc(q)}</blockquote>`).join('')}<p class="ux-rv__sum"><b class="mono">${esc(R.sumLabel)}</b>${esc(R.sum)}</p></div>
          </div>
        </section>
        <section class="cs-sec ux-ps" data-nav="Persona" aria-label="Persona">
          ${head('Persona', '사용자 시나리오')}
          <div class="ux-ps__grid">${U.persona.map(P => `<article class="ux-ps__c cs-reveal">
            <div class="ux-ps__who"><img src="${esc(P.img)}" alt="" loading="lazy" decoding="async"><div><h4>${esc(P.name)}</h4><dl>${P.info.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div></div>
            <p class="ux-ps__q">${esc(P.quote)}</p>
            <div class="ux-ps__sc"><p class="mono">Scenario</p><p>${esc(P.scene)}</p><ol>${P.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
          </article>`).join('')}</div>
        </section>
        <section class="cs-sec ux-fl" data-nav="Flow" aria-label="WorkFlow and SiteMap">
          ${head('Information architecture', 'WorkFlow / SiteMap')}
          <div class="ux-fl__top"><h3>흐름을 먼저 설계하고</h3>${tabs(U.flow.map(f => f.tab), '흐름도 보기')}</div>
          ${U.flow.map((f, k) => `<div class="ux-pane ux-fl__pane" data-pane="${k}"${k ? ' hidden' : ''}>${z('flow', f, 'ux-fl__img', `<img src="${esc(f.src)}" alt="${esc(f.caption)}" loading="lazy" decoding="async"><span class="mono">${esc(f.caption)} · 크게 보기 ↗</span>`)}</div>`).join('')}
        </section>
        <section class="cs-sec ux-wf" data-nav="Wireframe" aria-label="Wireframe">
          ${head('Wireframe', U.wire.length + ' screens')}
          <div class="ux-wf__grid">${U.wire.map((w, k) => `<figure class="cs-reveal" style="transition-delay:${(k % 6) * .04}s">${z('wf', w, 'ux-wf__i')}<figcaption class="mono"><span>${pad(k + 1)}</span>${esc(w.caption)}</figcaption></figure>`).join('')}</div>
        </section>
        <section class="cs-sec ux-rd" data-nav="Redesign" aria-label="Redesign — before and after">
          ${head('Redesign', 'Before / After')}
          <div class="ux-rd__top"><h3>기존 화면과 비교해 보세요</h3>${tabs(U.screens.map(s => s.ko), '화면 선택')}</div>
          ${U.screens.map((S, k) => `<div class="ux-pane ux-rd__pane" data-pane="${k}"${k ? ' hidden' : ''}>
            <div class="ux-rd__phones${S.before ? '' : ' is-solo'}">${S.before ? phone(S.before, `기존 ${S.ko} 화면`, 'is-before') : `<div class="ux-rd__new"><p class="mono">New feature</p><h5>기존 앱에는<br>없던 화면</h5>${S.steps ? `<ol>${S.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}</div>`}${phone(S.after, `리디자인 ${S.ko} 화면`, 'is-after')}</div>
            <div class="ux-rd__notes"><p class="mono">${pad(k + 1)} — ${esc(S.tab)}${S.badge ? `<em>${esc(S.badge)}</em>` : ''}</p><h4>${esc(S.ko)}</h4>${S.lead ? `<p class="ux-rd__lead">${esc(S.lead)}</p>` : ''}<ol>${S.notes.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>${S.parts ? `<div class="ux-rd__parts"><p class="mono">화면 구성</p><ul>${S.parts.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}</div>
          </div>`).join('')}
        </section>
        ${U.mockup ? `<figure class="ux-mock cs-reveal"><img src="${esc(U.mockup.src)}" alt="${esc(U.mockup.alt)}" loading="lazy" decoding="async"></figure>` : ''}`;
    }

    // 복이덕 BI/BX case: logo, character, line-up, inner packs, leaflet, rebuilt detail page, full page in an iPhone
    function bkBlocks(p) {
      const K = p.bk, L = K.logo, C = K.character, U = K.lineup, N = K.inner, D = K.detail;
      const part = k => N.items.find(x => x.key === k);
      const z = (set, src, cap, cls = '', inner = '') => `<button class="zz ${cls}" type="button" data-set="${set}" data-src="${esc(src)}" data-cap="${esc(cap)}" aria-label="${esc(cap)} 크게 보기">${inner || `<img src="${esc(src)}" alt="${esc(cap)}" loading="lazy" decoding="async">`}</button>`;
      const head = (a, b) => `<p class="cs-head mono"><span>${esc(a)}</span><span>${esc(b)}</span></p>`;
      const h3 = t => `<h3 class="bk-h">${t.map(x => `<span>${esc(x)}</span>`).join('')}</h3>`;
      return `
        <section class="cs-sec bk-logo" data-nav="Logo" aria-label="Logo">
          ${head('Logo', 'Brand identity')}
          <div class="bk-logo__grid">
            <figure class="bk-logo__art cs-reveal"><img src="${esc(L.src)}" alt="복이덕 로고" loading="lazy" decoding="async"></figure>
            <div class="bk-logo__txt">${h3(L.title)}<p>${esc(L.text)}</p>
              <ul class="bk-sw">${L.colors.map(([n, h]) => `<li class="cs-reveal"><i style="background:${esc(h)}"></i><b>${esc(n)}</b><span class="mono">${esc(h)}</span></li>`).join('')}</ul>
            </div>
          </div>
        </section>
        <section class="cs-sec bk-ch" data-nav="Character" aria-label="Signature character">
          ${head('Signature character', C.en)}
          <div class="bk-ch__grid">
            <figure class="bk-ch__art cs-reveal"><img src="${esc(C.src)}" alt="복이덕 캐릭터" loading="lazy" decoding="async"></figure>
            <div class="bk-ch__txt"><p class="mono">이름</p><h3>${esc(C.name)}<small>${esc(C.en)}</small></h3><p>${esc(C.text)}</p>
              <p class="mono">Used on</p><ul>${C.uses.map(u => `<li>${esc(u)}</li>`).join('')}</ul></div>
          </div>
        </section>
        <section class="cs-sec bk-lu" data-nav="Line-up" aria-label="Package line-up">
          ${head('Package design', 'Line-up · ' + pad(U.items.length))}
          <div class="bk-intro">${h3(U.title)}<p>${esc(U.text)}</p></div>
          ${U.items.map((x, k) => `<article class="bk-fl bk-fl--${esc(x.key)} cs-reveal${k % 2 ? ' is-rev' : ''}">
            <div class="bk-fl__vis">
              ${z('bklu', x.src, x.name + ' 패키지', 'bk-fl__pkg')}
              <figure class="bk-fl__ph"><img src="${esc(x.photo)}" alt="${esc(x.name)} 조리 사진" loading="lazy" decoding="async"></figure>
            </div>
            <div class="bk-fl__txt">
              <p class="mono bk-fl__no">${pad(k + 1)} — ${esc(x.tone)}</p>
              <h4>${esc(x.name)}</h4>
              <p class="bk-fl__copy">${esc(x.copy)}</p>
              ${x.more ? `<p class="bk-fl__more">${esc(x.more)}</p>` : ''}
              <ul class="bk-fl__spec mono">${x.spec.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
              ${x.levels ? `<ol class="bk-fl__lv">${x.levels.map(([a, b, c], i) => `<li style="--lv:${i + 1}"><b class="mono">${esc(a)}</b><span>${esc(b)}</span>${c ? `<em class="mono">${esc(c)}</em>` : ''}<i aria-hidden="true"></i></li>`).join('')}</ol>` : ''}
              <p class="mono bk-fl__in">In the box</p>
              <ul class="bk-fl__box">${x.box.map(b => { const q = part(b); return `<li><img src="${esc(q.src)}" alt="" loading="lazy" decoding="async"><span>${esc(q.name)}</span></li>`; }).join('')}</ul>
            </div>
          </article>`).join('')}
        </section>
        <section class="cs-sec bk-in" data-nav="Inner pack" aria-label="Inner packs">
          ${head('Package design', 'Inner pack · ' + pad(N.items.length))}
          <div class="bk-intro">${h3(N.title)}<p>${esc(N.text)}</p></div>
          <div class="bk-in__grid">${N.items.map((x, k) => `<figure class="bk-in__c${x.wide ? ' is-wide' : ''} cs-reveal" style="transition-delay:${(k % 4) * .05}s">
            ${z('bkin', x.src, x.name, 'bk-in__i')}
            <figcaption><span class="mono">${pad(k + 1)} · ${esc(x.label)}</span><b>${esc(x.name)}</b><p>${esc(x.text)}</p></figcaption>
          </figure>`).join('')}</div>
        </section>
        <section class="cs-sec bk-lf" data-nav="Leaflet" aria-label="Recipe leaflet">
          ${head('Recipe leaflet', 'Print')}
          <figure class="bk-lf__fig cs-reveal">${z('bklf', K.leaflet.src, '레시피 리플렛', 'bk-lf__i')}<figcaption><span class="mono">${esc(K.leaflet.kicker)}</span><b>${esc(K.leaflet.title)}</b><p>${esc(K.leaflet.text)}</p></figcaption></figure>
        </section>
        <section class="cs-sec bk-sp" data-nav="Detail page" aria-label="Detail page — selling points">
          ${head('Detail page', 'Selling points')}
          <div class="bk-intro">${h3(D.title)}<p>${esc(D.text)}</p></div>
          <div class="bk-pt">${D.points.map((x, k) => `<article class="bk-pt__c cs-reveal" style="transition-delay:${k * .06}s">
            <figure><img src="${esc(x.src)}" alt="${esc(x.title)}" loading="lazy" decoding="async"></figure>
            <div><span class="bk-pill mono">${esc(x.no)}</span><h4>${esc(x.title)}</h4><p>${esc(x.text)}</p></div>
          </article>`).join('')}</div>
          <div class="bk-tip">
            <h4 class="bk-tip__h">${esc(D.tips.title)}</h4>
            <svg class="bk-tip__line" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 150 C 180 20, 330 20, 420 110 S 700 220, 800 110 S 1050 10, 1210 90"/></svg>
            <ol class="bk-tip__list">${D.tips.items.map(([a, b, c, s], k) => `<li class="cs-reveal" style="transition-delay:${k * .08}s"><img src="${esc(s)}" alt="${esc(c)}" loading="lazy" decoding="async"><span class="bk-pill mono">${esc(a)}</span><p>${esc(b)}<b>${esc(c)}</b></p></li>`).join('')}</ol>
            <div class="bk-rose cs-reveal"><img src="${esc(D.tips.rose.src)}" alt="로제떡볶이" loading="lazy" decoding="async"><div><h5><em>${esc(D.tips.rose.title[0])}</em>${esc(D.tips.rose.title[1])}</h5><p>${esc(D.tips.rose.text)}</p></div></div>
          </div>
        </section>
        <section class="cs-sec bk-fp" data-nav="Full page" aria-label="Detail page — full page">
          ${head('Detail page', 'Full page')}
          <div class="bk-fp__grid">
            <div class="bk-fp__side">
              <h3 class="bk-h"><span>전체 페이지를</span><span>폰으로 넘겨 보세요</span></h3>
              <p>목차를 누르면 해당 부분으로 이동해요. 화면 안에서 직접 스크롤해도 됩니다.</p>
              <ol class="bk-toc">${D.toc.map(([a, b, i, f], k) => `<li><button type="button" data-i="${i}" data-f="${f}"${k ? '' : ' aria-current="true"'}><span class="mono">${pad(k + 1)}</span><b>${esc(a)}</b><em>${esc(b)}</em></button></li>`).join('')}</ol>
            </div>
            <div class="bk-dp__dev">
              <div class="bk-dp__phone">
                <i class="bk-dp__island" aria-hidden="true"></i>
                <div class="bk-dp__win" tabindex="0" aria-label="복이덕 상세페이지 전체 — 안에서 스크롤">
                  ${D.pages.map((s, k) => `<img src="${esc(s)}" alt="복이덕 상세페이지 ${k + 1}" loading="${k ? 'lazy' : 'eager'}" decoding="async">`).join('')}
                </div>
              </div>
              <p class="bk-dp__hint mono">화면 안에서 스크롤 ↓</p>
            </div>
          </div>
        </section>`;
    }

    // 복이덕 full page: table of contents scrolls the phone, and follows its scroll
    function bkFx() {
      const win = $('.bk-dp__win', body); if (!win) return;
      const imgs = $$('img', win), bs = $$('.bk-toc button', body);
      const at = b => { const im = imgs[+b.dataset.i]; return im ? im.offsetTop + im.offsetHeight * +b.dataset.f : 0; };
      bs.forEach(b => b.addEventListener('click', () => win.scrollTo({ top: Math.max(0, at(b) - 30), behavior: reduced ? 'auto' : 'smooth' })));
      let raf = 0;
      win.addEventListener('scroll', () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0; const y = win.scrollTop + 60; let cur = bs[0];
          bs.forEach(b => { if (at(b) <= y) cur = b; });
          bs.forEach(b => b === cur ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
        });
      }, { passive: true });
    }

    // RYUEN — detail page viewers (phone), module template, thumbnail system, homepage concept, multi-channel ops
    function ryBlocks(p, web) {
      const R = p.ry, M = R.main, T = R.thumb, O = R.ops, dir = 'assets/img/works/ryuen/';
      const head = (a, b) => `<p class="cs-head mono"><span>${esc(a)}</span><span>${esc(b)}</span></p>`;
      const intro = (t, x) => `<div class="ry-intro"><h3 class="ry-h">${t.map(s => `<span>${esc(s)}</span>`).join('')}</h3><p>${esc(x)}</p></div>`;
      const imgs = (key, hs, alt) => hs.map((h, k) => `<img src="${dir}${key}-${pad(k + 1)}.webp" alt="${esc(alt)} ${k + 1}" width="720" height="${h}" loading="lazy" decoding="async">`).join('');
      const phone = (sets, label) => `<div class="ry-dev"><div class="ry-ph"><i class="ry-ph__island" aria-hidden="true"></i>
          <div class="ry-ph__win" tabindex="0" aria-label="${esc(label)} — 화면 안에서 스크롤">${sets.map((s, k) => `<div class="ry-set" data-k="${esc(s.key)}"${k ? ' hidden' : ''}>${imgs(s.key, s.h, s.alt)}</div>`).join('')}</div>
        </div><p class="ry-dev__hint mono">화면 안에서 스크롤 ↓</p></div>`;
      const toc = (key, rows, on) => `<ol class="ry-toc" data-k="${esc(key)}"${on ? '' : ' hidden'}>${rows.map(([a, b, y], k) => `<li><button type="button" data-y="${y}"${k ? '' : ' aria-current="true"'}><span class="mono">${pad(k + 1)}</span><b>${esc(a)}</b>${b ? `<em>${esc(b)}</em>` : ''}</button></li>`).join('')}</ol>`;
      const tabs = (items, label) => `<div class="ry-tabs" role="tablist" aria-label="${esc(label)}">${items.map((x, k) => `<button type="button" role="tab" data-k="${esc(x.key)}" aria-selected="${!k}">${x.inner}</button>`).join('')}</div>`;
      const V = M.versions;
      return `
        <section class="cs-sec ry-main" data-nav="Main page" aria-label="Main detail page">
          ${head('Detail page', 'Main — 포토 우정 티셔츠')}
          ${intro(M.title, M.text)}
          <ol class="ry-pts">${M.points.map(([n, a, b], k) => `<li class="cs-reveal" style="transition-delay:${k * .06}s"><span class="mono">${esc(n)}</span><b>${esc(a)}</b><p>${esc(b)}</p></li>`).join('')}</ol>
          <div class="ry-v" data-v>
            <div class="ry-v__side">
              ${tabs(V.map(v => ({ key: v.key, inner: `<b>${esc(v.label)}</b><small>${esc(v.sub)}</small><span class="ry-sw" aria-hidden="true">${v.colors.map(c => `<i style="background:${esc(c)}"></i>`).join('')}</span>` })), '버전 선택')}
              ${V.map((v, k) => toc(v.key, v.toc, !k)).join('')}
            </div>
            ${phone(V.map(v => ({ key: v.key, h: v.h, alt: '포토 우정 티셔츠 상세페이지 ' + v.label })), '포토 우정 티셔츠 상세페이지')}
          </div>
        </section>
        <section class="cs-sec ry-th" data-nav="Thumbnail" aria-label="Thumbnail system">
          ${head('Thumbnail', '1000 × 1000 · System')}
          ${intro(T.title, T.text)}
          <div class="ry-th__grid">
            <figure class="ry-th__hero cs-reveal"><img src="${esc(T.hero)}" alt="썸네일 구성 예시 — 베이직 라운드 17수 면티" loading="lazy" decoding="async">
              ${T.rules.map(([a], k) => `<span class="ry-pin" style="left:${T.rules[k][2]}%;top:${T.rules[k][3]}%" aria-hidden="true">${k + 1}</span>`).join('')}</figure>
            <ol class="ry-rules">${T.rules.map(([a, b], k) => `<li><span class="ry-pin ry-pin--s" aria-hidden="true">${k + 1}</span><b>${esc(a)}</b><p>${esc(b)}</p></li>`).join('')}</ol>
          </div>
          <div class="ry-mq" aria-label="RYUEN 썸네일 ${T.items.length}개">${[0, 1, 2].map(r => { const row = T.items.map((s, k) => [s, k]).filter(([, k]) => k % 3 === r); const it = (dup) => row.map(([s, k]) => `<button class="zz ry-mq__i" type="button" data-set="ryth" data-src="${esc(s)}" data-cap="RYUEN 썸네일 ${k + 1}" aria-label="RYUEN 썸네일 ${k + 1} 크게 보기"${dup ? ' tabindex="-1" aria-hidden="true"' : ''}><img src="${esc(s)}" alt="${dup ? '' : 'RYUEN 썸네일 ' + (k + 1)}" loading="lazy" decoding="async"></button>`).join(''); return `<div class="ry-mq__row${r % 2 ? ' is-rev' : ''}" style="--d:${70 + r * 12}s"><div class="ry-mq__track">${it(0)}${it(1)}</div></div>`; }).join('')}</div>
        </section>
        ${web}
        <section class="cs-sec ry-ops" data-nav="Operation" aria-label="Multi-channel operation">
          ${head('Operation', 'PlayAuto 2.0 · Multi-channel')}
          ${intro(O.title, O.text)}
          <div class="ry-hub cs-reveal">
            <div class="ry-hub__in">
              <p class="mono">Design assets</p>
              <ul><li>상세페이지</li><li>썸네일</li><li>상품코드</li></ul>
            </div>
            <div class="ry-hub__core"><span class="mono">Hub</span><b>PlayAuto 2.0</b><small>채널 수집 · 연결 · 통합 관리</small></div>
            <ol class="ry-hub__out">${O.tiers.map(([a, b, xs, n], k) => `<li class="ry-tier ry-tier--${k}"><span class="mono">${esc(a)}</span><em>${esc(b)}</em><div>${xs.map(x => `<b>${esc(x)}</b>`).join('')}</div>${n ? `<small>${esc(n)}</small>` : ''}</li>`).join('')}</ol>
          </div>
          <ul class="ry-did">${O.did.map(([a, b], k) => `<li class="cs-reveal" style="transition-delay:${k * .05}s"><span class="mono">${pad(k + 1)}</span><b>${esc(a)}</b><p>${esc(b)}</p></li>`).join('')}</ul>
        </section>`;
    }

    // RYUEN viewers: tab switches the page in the phone; toc jumps and follows scroll
    function ryFx() {
      $$('.ry-v', body).forEach(v => {
        const win = $('.ry-ph__win', v), tabs = $$('.ry-tabs button', v);
        let key = tabs[0] && tabs[0].dataset.k;
        const set = () => $(`.ry-set[data-k="${key}"]`, win), list = () => $(`.ry-toc[data-k="${key}"]`, v);
        const btns = () => { const l = list(); return l ? $$('button', l) : []; };
        const at = b => { const s = set(), im = s && $('img', s); return im ? s.offsetTop + +b.dataset.y * (im.clientWidth / 800) : 0; };
        const go = (k, focus) => {
          key = tabs[k].dataset.k;
          tabs.forEach((b, i) => { b.setAttribute('aria-selected', i === k); b.tabIndex = i === k ? 0 : -1; });
          $$('.ry-set', win).forEach(s => { s.hidden = s.dataset.k !== key; });
          $$('.ry-toc', v).forEach(s => { s.hidden = s.dataset.k !== key; });
          win.scrollTop = 0; spy();
          if (focus) tabs[k].focus();
        };
        const spy = () => { const y = win.scrollTop + 60, bs = btns(); let cur = bs[0]; bs.forEach(b => { if (at(b) <= y) cur = b; }); bs.forEach(b => b === cur ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); };
        tabs.forEach((b, k) => {
          b.tabIndex = k ? -1 : 0;
          b.addEventListener('click', () => go(k));
          b.addEventListener('keydown', e => { const d = /Right|Down/.test(e.key) ? 1 : /Left|Up/.test(e.key) ? -1 : 0; if (!d) return; e.preventDefault(); go((k + d + tabs.length) % tabs.length, true); });
        });
        v.addEventListener('click', e => { const b = e.target.closest('.ry-toc button'); if (b) win.scrollTo({ top: Math.max(0, at(b) - 40), behavior: reduced ? 'auto' : 'smooth' }); });
        let raf = 0;
        win.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; spy(); }); }, { passive: true });
      });
    }

    // tab groups inside the UI/UX case (flow / redesign)
    function uxFx() {
      $$('.ux-fl, .ux-rd', body).forEach(sec => {
        const bs = $$('.ux-tabs button', sec), panes = $$('.ux-pane', sec);
        const go = n => { bs.forEach((b, k) => { b.setAttribute('aria-selected', k === n); b.tabIndex = k === n ? 0 : -1; }); panes.forEach((p, k) => { p.hidden = k !== n; }); };
        bs.forEach((b, k) => {
          b.addEventListener('click', () => go(k));
          b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const n = (k + d + bs.length) % bs.length; go(n); bs[n].focus(); });
        });
      });
    }

    function open(id) {
      const i = S.projects.findIndex(p => p.id === id);
      if (i < 0) return;
      const p = S.projects[i], next = S.projects[(i + 1) % S.projects.length];
      $('#caseIdx').textContent = `CASE ${pad(i + 1)} / ${pad(S.projects.length)} — ${p.title}`;
      el.dataset.theme = p.theme || '';
      body.innerHTML = `
        ${p.hero ? liniHero(p, i) : p.ofHero ? ownfitHero(p, i) : `<header class="case__hero">
          ${kindTag(p)}
          <p class="mono case__kick">${pad(i + 1)} — ${esc(p.kicker)}</p>
          <h2 class="case__title" id="caseTitle">${p.titleLogo ? `<img class="case__logo" src="${esc(p.titleLogo)}" alt="${esc(p.title)}">` : esc(p.title)}</h2>
          <p class="case__lead">${esc(p.lead || p.summary)}</p>
        </header>`}
        <dl class="case__meta">
          ${(p.meta || [['Client', p.client], ['Role', p.role], ['Year', p.year], ['Scope', p.tags.join(' / ')]])
            .map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${Array.isArray(v) ? esc(v[0]) + v.slice(1).map(t => `<small>${esc(t)}</small>`).join('') : esc(v)}</dd></div>`).join('')}
        </dl>
        ${p.hero || p.ofHero ? '' : p.caseCover
          ? `<figure class="case__cover case__cover--brand"><img src="${esc(p.caseCover.src)}" alt="${esc(p.caseCover.alt || p.title)}" decoding="async">${(p.caseCover.notes || []).map((n, k) => `<span class="bc-note bc-note--${k + 1} mono">${esc(n)}</span>`).join('')}</figure>`
          : `<figure class="case__cover">${p.type === 'lab' && !p.cover ? labCover(p, true) : media(p.cover, 'COVER 16:9', p.title, p.title)}</figure>`}
        ${p.slogan ? `<p class="cs-slogan" aria-label="${esc(p.slogan.join(' '))}">${p.slogan.map(l => `<span class="cs-reveal">${esc(l)}</span>`).join('')}</p>` : ''}
        <section class="case__text${p.slogan ? ' case__text--tight' : ''}" data-nav="Overview">
          ${p.sections.map((s, k) => `<div class="case__row"><h3 class="mono">${pad(k + 1)} / ${esc(s.label)}</h3>${Array.isArray(s.body) ? `<div class="case__copy">${s.body.map(t => `<p>${esc(t)}</p>`).join('')}${!k && p.touchpoints ? `<ul class="case__tags mono" aria-label="담당 영역">${p.touchpoints.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>` : `<p>${esc(s.body)}</p>`}</div>`).join('')}
        </section>
        ${caseBlocks(p)}
        ${p.type === 'lab' ? stations(p) : ''}
        <div class="case__gallery">
          ${(p.gallery || []).map((g, k) => `<figure class="g ${g.long ? 'g--long' : 'g' + (k + 1)}"><div class="g__m">${media(g.src, g.label, p.title, g.caption)}</div><figcaption class="mono">${pad(k + 1)} — ${esc(g.caption)}</figcaption></figure>`).join('')}
        </div>
        ${p.finale ? (() => {
          const F = p.finale, L = p.links || [];
          return `<section class="fin cs-reveal" aria-label="Closing">
            <img class="fin__img" src="${esc(F.src)}" alt="${esc(F.alt)}" loading="lazy" decoding="async">
            <div class="fin__body">
              <p class="fin__kick mono">${esc(F.kicker)}</p>
              <h3 class="fin__title">${F.title.map(t => `<span>${esc(t)}</span>`).join('')}</h3>
              <p class="fin__line">${esc(F.line)}</p>
              ${L.length ? `<div class="fin__links">${L.map(l => `<a href="${esc(l.url)}" data-magnetic class="mono"${!/^(#|mailto:|tel:)/.test(l.url) ? ' target="_blank" rel="noopener"' : ''}>${esc(l.label)}</a>`).join('')}</div>` : ''}
            </div>
          </section>`; })() : ''}
        ${p.finale ? '' : (() => {
          const L = p.links || (p.link ? [{ label: p.linkLabel || 'Visit live project ↗', url: p.link }] : []);
          return L.length ? `<div class="case__live">${L.map(l => `<a href="${esc(l.url)}" data-magnetic class="mono"${!/^(#|mailto:|tel:)/.test(l.url) ? ' target="_blank" rel="noopener"' : ''}>${esc(l.label)}</a>`).join('')}</div>` : '';
        })()}
        <button class="case__next" type="button" data-id="${esc(next.id)}" data-cursor="NEXT">
          <span class="mono">Next project</span><span class="case__nextname">${esc(next.title)}<i>→</i></span>
        </button>`;
      scroller.scrollTop = 0;
      if (!el.classList.contains('is-open')) lastFocus = document.activeElement;
      el.inert = false; main.inert = true; hdr.inert = true;
      root.classList.add('is-locked');
      el.classList.remove('is-open'); void el.offsetWidth; el.classList.add('is-open');
      $('#caseClose').focus({ preventScroll: true });
      $('.case__next', body).addEventListener('click', e => open(e.currentTarget.dataset.id));
      caseMotion();
      posterFx(p);
      igFx(p);
      logoFx();
      storeFx();
      shotFx(p);
      kioskFx(p);
      crossFx(p);
      liniFx(p);
      webFx();
      ofFx();
      gsBoxFx();
      uxFx();
      bkFx();
      ryFx();
      caseNav();
    }

    // optional detail blocks: stats / timeline / stores (rendered only when the project has the data)
    // row of whole images at one height; click opens the viewer
    const shots = (imgs, name) => `<div class="sh">${imgs.map(im => `<button type="button" class="sh__i" style="--r:${im.r || .8}" data-src="${esc(im.src)}" data-cap="${esc(im.caption)}" aria-label="${esc(im.caption)} 크게 보기" data-cursor="VIEW"><img src="${esc(im.src)}" alt="${esc(name)} ${esc(im.caption)}" loading="lazy" decoding="async"><span>${esc(im.caption)}</span></button>`).join('')}</div>`;
    function caseBlocks(p) {
      const B = {};
      if (p.popups) B.popups = `
        <section class="cs-sec" data-nav="Pop-up" aria-label="Pop-up stores">
          <p class="cs-head mono"><span>Pop-up stores</span><span>백화점 팝업 디자인</span></p>
          <div class="st cs-reveal">
            <div class="st__bar">
              <div class="st__tabs" role="tablist" aria-label="팝업 선택">${p.popups.map((st, k) => `<button type="button" class="st__tab${k ? '' : ' is-on'}" role="tab" aria-selected="${k ? 'false' : 'true'}" data-k="${k}"><span class="mono">${pad(k + 1)}</span>${esc(st.tab || st.ko)}</button>`).join('')}</div>
              <div class="st__nav"><span class="st__count mono"><b>01</b> / ${pad(p.popups.length)}</span><button type="button" class="st__arrow" data-dir="-1" aria-label="이전 팝업" disabled>&larr;</button><button type="button" class="st__arrow" data-dir="1" aria-label="다음 팝업">&rarr;</button></div>
            </div>
            <div class="cs-stores st__track" tabindex="0" aria-label="팝업 목록 — 좌우로 드래그">${p.popups.map((st, k) => `
              <article class="cs-store" aria-label="${esc(st.ko)}">
                <header class="cs-store__head"><span class="mono">Pop-up ${pad(k + 1)}</span><h3>${esc(st.ko)}</h3><p class="mono">${esc(st.en)}<span>${esc(st.city)}</span></p></header>
                <p class="cs-store__concept"><span class="mono">Period</span><span>${esc(st.when)} · ${esc(st.place)}</span></p>
                <div class="pu__btns" role="group" aria-label="${esc(st.ko)} 디자인 자료">${[['poster', '포스터'], ['map', '위치 안내'], ['menu', '메뉴판']].map(([ty, nm]) => { const g = st.images.filter(im => im.type === ty), c = g.length; return c ? `<button type="button" class="pu__btn" data-p="${k}" data-type="${ty}" aria-label="${esc(st.ko)} ${nm} ${c}장 크게 보기" data-cursor="VIEW"><span class="pu__thumbs">${g.map(im => `<img src="${esc(im.src)}" alt="" loading="lazy" decoding="async">`).join('')}</span><span class="pu__name">${nm}${c > 1 ? `<sup>${c}</sup>` : ''}<i aria-hidden="true">↗</i></span></button>` : ''; }).join('')}</div>
                <div class="pu__photos${st.layout ? ` pu__photos--${st.layout}` : ''}">${st.photos.map((ph, x) => `<div class="g__m">${ph.src ? `<button type="button" class="pu__ph" data-p="${k}" data-k="${x}" aria-label="${esc(st.ko)} ${esc(ph.caption || '현장 사진')} 크게 보기" data-cursor="VIEW"><img src="${esc(ph.src)}" alt="${esc(st.ko)} 팝업 현장 — ${esc(ph.caption || '')}" loading="lazy" decoding="async"></button>` : media('', `SITE PHOTO ${pad(x + 1)}`, pad(x + 1), `${st.ko} 팝업 현장 사진 ${x + 1}`)}</div>`).join('')}</div>
              </article>`).join('')}</div>
          </div>
        </section>`;
      if (p.crossSection) {
        const X = p.crossSection, total = X.groups.reduce((n, g) => n + g.items.length, 0), first = X.groups[0].items[0];
        B.crossSection = `
        <section class="cs-sec" data-nav="Product" aria-label="Product">
          <p class="cs-head mono"><span>Product Imaging</span><span>AI 생성 · 보정 단면 이미지</span></p>
          <div class="xs cs-reveal">
            <div class="xs__stage" aria-live="polite">
              <span class="xs__count mono"><b>01</b> / ${pad(X.groups[0].items.length)}</span>
              <img class="xs__img" src="${esc(first.src)}" alt="${esc(X.groups[0].name)} ${esc(first.name)} 단면" decoding="async">
              <p class="xs__name"><span class="mono">${esc(X.groups[0].name)}</span><b>${esc(first.name)}</b></p>
            </div>
            <div class="xs__side">
              <span class="xs__label mono">AI Product Imaging</span>
              <h3>${esc(X.title)}</h3>
              <p class="xs__note">${esc(X.note)}</p>
              <ul class="xs__tags">${X.tags.map(t => `<li>${esc(t)}</li>`).join('')}<li>${pad(total)}종 단면</li></ul>
              <div class="xs__tabs" role="tablist" aria-label="모찌 종류">${X.groups.map((g, a) => `<button type="button" role="tab" data-g="${a}" aria-selected="${!a}">${esc(g.name)} <span class="mono">${pad(g.items.length)}</span></button>`).join('')}</div>
              ${X.groups.map((g, a) => `<div class="xs__grid" data-g="${a}"${a ? ' hidden' : ''}>${g.items.map((it, b) => `<button type="button" class="xs__th${!a && !b ? ' is-on' : ''}" data-g="${a}" data-k="${b}" aria-label="${esc(g.name)} ${esc(it.name)}" aria-pressed="${!a && !b}"><img src="${esc(it.src)}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>`).join('')}
            </div>
          </div>
        </section>`;
      }
      if (p.giftset) {
        const G = p.giftset;
        B.giftset = `
        <section class="cs-sec" data-nav="Gift Set" aria-label="Gift Set">
          <p class="cs-head mono"><span>Gift Set</span><span>대구 중구 명소 테마 선물세트</span></p>
          <div class="gs">
            <div class="gs__intro cs-reveal">
              <div class="gs__copy">
                <span class="gs__label mono">Planning · Design · Delivery</span>
                <h3>${esc(G.title)}</h3>
                <p class="gs__sub mono">${esc(G.sub)}</p>
                <p class="gs__note">${esc(G.note)}</p>
                <ul class="gs__tags">${G.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
                ${G.proposal ? `<a class="gs__pdf" href="${esc(G.proposal.src)}" target="_blank" rel="noopener" data-cursor="OPEN"><span class="gs__pdfic mono" aria-hidden="true">PDF</span><span><b>${esc(G.proposal.label)}</b><small class="mono">Proposal · ${pad(G.proposal.pages)} pages</small></span><i aria-hidden="true">↗</i></a>` : ''}
              </div>
              ${G.hero.box3d ? (() => { const X = G.hero.box3d, f = c => `<i class="gb__f ${c}"></i>`;
                const cells = X.pouches.map((src, k) => `<div class="gb__pc" style="--c:${k % 3};--r:${(k / 3) | 0};--d:${k}"><i class="gb__cs"></i><div class="gb__pu"><img class="gb__top" src="${esc(src)}" alt="" decoding="async"><i class="gb__ao"></i>${(() => { // round mochi inside the film: a flattened dome of circular slices, each showing its own part of the art (no scaling, so it stays seamless)
                  const IW = 261.9, IH = 174.52, OY = .94, cx = IW * .509, cy = OY + IH * .45, R = IW * .26, N = 14, HT = 40;
                  return Array.from({ length: N - 1 }, (_, i) => { const t = (i + 1) / N, r = R * Math.sqrt(1 - t * t), dk = (.3 * Math.pow(1 - t, 1.4)).toFixed(3);
                    return `<i class="gb__sl" style="left:${(cx - r).toFixed(2)}px;top:${(cy - r).toFixed(2)}px;width:${(2 * r).toFixed(2)}px;height:${(2 * r).toFixed(2)}px;transform:translateZ(${(t * HT).toFixed(2)}px);background-image:${i === N - 2 ? 'radial-gradient(circle at 40% 32%,rgba(255,255,255,.4),rgba(255,255,255,0) 62%),' : ''}linear-gradient(rgba(90,10,10,${dk}),rgba(90,10,10,${dk})),url('${esc(src)}');background-size:${i === N - 2 ? '100% 100%,' : ''}100% 100%,${IW}px ${IH}px;background-position:${i === N - 2 ? '0 0,' : ''}0 0,${(r - cx).toFixed(2)}px ${(r - cy + OY).toFixed(2)}px"></i>`; }).join(''); })()}</div></div>`);
                return `<div class="gs__heroWrap"><div class="gs__hero gs__hero--box" data-cursor="DRAG"><div class="gsb" tabindex="0" role="img" aria-label="${esc(G.hero.caption)} — 모찌 6개가 하나씩 담기고, 다 담기면 드래그하거나 좌우 방향키로 360° 돌려볼 수 있어요"><div class="gsb__st"><i class="gsb__sh"></i><div class="gsb__sc"><div class="gb">
                  ${f('gb__floor')}${f('gb__wb')}${f('gb__wl')}${f('gb__dx')}${f('gb__dy gb__dy1')}${f('gb__dy gb__dy2')}${cells.join('')}${f('gb__wf')}${f('gb__wr')}${f('gb__rimb')}${f('gb__riml')}${f('gb__rim')}${f('gb__rimr')}
                  <div class="gb__f gb__lid"><i class="gb__out"></i><span class="gb__in"><img src="${esc(X.symbol)}" alt="" decoding="async"></span>${f('gb__lrim')}${f('gb__lriml')}${f('gb__lrimr')}</div>
                </div></div></div></div></div>
                <span class="gsb__hint mono" aria-hidden="true">↔ Drag to rotate</span>
                <button type="button" class="gsb__again mono" aria-label="모찌 다시 담기">↻ 다시 담기</button></div>`; })()
              : `<button type="button" class="gs__hero gs__zoom" data-g="hero" aria-label="${esc(G.hero.caption)} 크게 보기" data-cursor="VIEW"><img src="${esc(G.hero.src)}" alt="${esc(G.hero.caption)}" loading="lazy" decoding="async"></button>`}
            </div>
            <div class="gs__six cs-reveal">
              <p class="gs__h mono"><span>Six stories</span><span>중구의 길을 걷고, 여섯 가지 맛으로 기억하다</span></p>
              <ol class="gs__list">${G.items.map((it, k) => `
                <li class="gs__item" style="--c:${esc(it.color)}">
                  <button type="button" class="gs__pic gs__zoom" data-g="item" data-k="${k}" aria-label="${esc(it.name)} 패키지 크게 보기" data-cursor="VIEW"><img src="${esc(it.src)}" alt="${esc(it.name)} 개별 포장" loading="lazy" decoding="async"></button>
                  <div class="gs__txt"><b><span class="mono">${pad(k + 1)}</span>${esc(it.name)}</b><em>${esc(it.flavor)}</em><p>${esc(it.story)}</p><span class="gs__color mono"><i></i>${esc(it.colorName)}</span></div>
                </li>`).join('')}</ol>
            </div>
            <div class="gs__real cs-reveal">
              <p class="gs__h mono"><span>Delivered</span><span>중구청 답례품 실제 납품</span></p>
              <div class="gs__photos">${G.delivered.map((d, k) => `<button type="button" class="gs__ph gs__zoom" data-g="delivered" data-k="${k}" aria-label="${esc(d.caption)} 크게 보기" data-cursor="VIEW"><span class="gs__blur" style="background-image:url('${esc(d.src)}')" aria-hidden="true"></span><img src="${esc(d.src)}" alt="${esc(d.caption)}" loading="lazy" decoding="async"><span class="mono">${esc(d.caption)}</span></button>`).join('')}
                ${G.study ? `<button type="button" class="gs__ph gs__ph--study gs__zoom" data-g="study" aria-label="${esc(G.study.caption)} 크게 보기" data-cursor="VIEW"><img src="${esc(G.study.src)}" alt="${esc(G.study.caption)}" loading="lazy" decoding="async"><span class="mono">${esc(G.study.caption)}</span></button>` : ''}</div>
            </div>
          </div>
        </section>`;
      }
      if (p.oden) {
        const O = p.oden, won = n => `${n.toLocaleString('ko-KR')}원`;
        const zb = (set, im, cls, inner) => `<button class="zz ${cls}" type="button" data-set="${set}" data-src="${esc(im.src)}" data-cap="${esc(im.caption)}" aria-label="${esc(im.caption)} 크게 보기" data-cursor="VIEW">${inner || `<img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" decoding="async">`}</button>`;
        B.oden = `
        <section class="cs-sec od" data-nav="Oden Bar" aria-label="Winter oden bar">
          <p class="cs-head mono"><span>Winter Oden Bar</span><span>겨울 시즌 한정 오뎅바</span></p>
          <div class="od__intro cs-reveal">
            ${O.photos && O.photos[0] ? `<img class="od__bg" src="${esc(O.photos[0].src)}" alt="" loading="lazy" decoding="async">` : ''}
            <div class="od__copy">
              <span class="od__label mono">${esc(O.label)}</span>
              <h3>${esc(O.title)}</h3>
              <p class="od__sub">${esc(O.sub)}</p>
              <p class="od__note">${esc(O.note)}</p>
              <ul class="od__tags">${O.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
              ${O.photos && O.photos.length ? `<div class="od__store"><span class="mono">In store</span>${O.photos.map((ph, k) => zb('od-store', ph, `od__st od__st--${k}`)).join('')}</div>` : ''}
            </div>
            ${zb('od-main', O.poster, 'od__poster')}
          </div>
          <div class="od__menu cs-reveal">
            <p class="od__h mono"><span>お品書き · Menu</span><span>한 장으로 보는 메뉴판과, 재료마다 거는 메뉴 카드</span></p>
            <div class="od__menu-in">
              ${zb('od-main', O.board, 'od__board')}
              <div class="od__rail">
                <p class="od__count mono"><b>${pad(O.cards.length)}</b> Menu cards</p>
                <ul class="od__cards">${O.cards.map(c => { const cap = `${c.ja} · ${c.ko} ${c.qty} ${won(c.price)}`; return `<li>${zb('od-card', { src: c.src, caption: cap }, 'od__card', `<img src="${esc(c.src)}" alt="${esc(cap)}" loading="lazy" decoding="async">`)}<span class="od__cap"><b>${esc(c.ko)}</b><span class="mono">${won(c.price)}</span></span></li>`; }).join('')}</ul>
              </div>
            </div>
          </div>
        </section>`;
      }
      if (p.kiosk) {
        const K = p.kiosk;
        B.kiosk = `
        <section class="cs-sec" data-nav="Kiosk" aria-label="Kiosk">
          <p class="cs-head mono"><span>Kiosk</span><span>화면을 눌러 주문해 보세요</span></p>
          <div class="kk-wrap${K.credit ? ' has-credit' : ''}">
          ${K.credit ? (() => {
                        return `<aside class="kk-note cs-reveal">
            <span class="kk-note__label mono">Menu Creation</span>
            <h3>${esc(K.credit.title)}</h3>
            <p>${esc(K.credit.note)}</p>
            <ul class="kk-note__tags">${K.credit.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          </aside>`; })() : ''}
          <div class="kk cs-reveal">
            <div class="kk__body">
              <div class="kk__screen">
                <div class="kk__view kk__home is-on" data-v="home"><img src="${esc(K.main)}" alt="${esc(p.title)} 키오스크 메인 화면" loading="lazy" decoding="async"><button type="button" class="kk__start" data-go="menu">주문하기</button></div>
                <div class="kk__view kk__menu" data-v="menu" inert>
                  <header class="kk__top"><img src="${esc(K.logo)}" alt="${esc(p.title)}"><button type="button" data-go="home">처음으로</button></header>
                  <div class="kk__tabs" role="group" aria-label="메뉴 분류">${K.categories.map((g, a) => `<button type="button" data-cat="${a}" aria-pressed="${!a}">${esc(g.name)}</button>`).join('')}</div>
                  <div class="kk__list">${K.categories.map((g, a) => `<div class="kk__grid" data-g="${a}"${a ? ' hidden' : ''}>${g.items.map((it, b) => `<button type="button" class="kk__item" data-id="${a}-${b}" aria-label="${esc(it.name || `${g.name} ${pad(b + 1)}`)} ${it.price.toLocaleString('ko-KR')}원 담기"><span class="kk__pic">${it.src ? `<img src="${esc(it.src)}" alt="" loading="lazy" decoding="async">` : '<em>메뉴 사진</em>'}<b class="kk__n" hidden></b></span><span class="kk__name${it.name ? '' : ' is-empty'}">${esc(it.name || '메뉴 이름')}</span><strong>${it.price.toLocaleString('ko-KR')}원</strong></button>`).join('')}</div>`).join('')}</div>
                  <div class="kk__cart">
                    <div class="kk__chead"><span>담은 메뉴 <b class="kk__cnt">0</b></span><button type="button" class="kk__clear" disabled>전체 삭제</button></div>
                    <ul class="kk__lines"></ul>
                    <button type="button" class="kk__pay" data-go="done" disabled><span>주문하기</span><strong class="kk__sum" aria-live="polite">0원</strong></button>
                  </div>
                </div>
                <div class="kk__view kk__done" data-v="done" inert><i aria-hidden="true">✓</i><p>주문이 완료되었습니다</p><strong class="kk__total"></strong><button type="button" data-go="home">처음으로</button></div>
              </div>
              <div class="kk__deck" aria-hidden="true"><span class="kk__scan"></span><span class="kk__card"></span></div>
            </div>
            <div class="kk__stand" aria-hidden="true"></div><div class="kk__base" aria-hidden="true"></div>
          </div>
          </div>
          ${K.credit ? (() => {
            const groups = K.categories.filter(g => /모찌/.test(g.name)).map(g => ({ name: g.name, items: g.items.filter(it => it.name) })), uniq = new Set(groups.flatMap(g => g.items.map(it => it.name))).size;
            return `<div class="kk-names cs-reveal">
            <div class="kk-names__head"><span class="kk-note__label mono">Menu Naming</span><p>직접 지은 모찌 메뉴명과 AI로 만든 제품 사진</p><span class="mono">${pad(uniq)} Names</span></div>
            ${groups.map(g => `<div class="kk-names__grp"><h4>${esc(g.name)} <span class="mono">${pad(g.items.length)}</span></h4><div class="kk-mq" tabindex="0" aria-label="${esc(g.name)} 메뉴 — 좌우로 드래그"><ul>${g.items.map(it => `<li>${it.src ? `<img src="${esc(it.src)}" alt="${esc(it.name)}" loading="lazy" decoding="async">` : ''}<b>${esc(it.name)}</b></li>`).join('')}</ul></div></div>`).join('')}
          </div>`; })() : ''}
        </section>`;
      }
      if (p.menus) B.menus = `
        <section class="cs-sec" data-nav="Menu" aria-label="Menu boards">
          <p class="cs-head mono"><span>Menu boards</span><span>메뉴판 디자인</span></p>
          <div class="cs-reveal">${shots(p.menus, p.title)}</div>
        </section>`;
      if (p.logoDesign) {
        const L = p.logoDesign, A = L.anatomy;
        B.logo = `
        <section class="cs-sec ld" data-nav="Logo" aria-label="Logo design">
          <p class="cs-head mono"><span>Logo design</span><span>로고 디자인</span></p>
          <div class="ld__intro">
            <h3 class="ld__title">${L.title.map(l => `<span class="cs-reveal">${esc(l)}</span>`).join('')}</h3>
            <div class="ld__copy">${L.intro.map(t => `<p class="cs-reveal">${esc(t)}</p>`).join('')}</div>
          </div>
          <div class="ld__anatomy">
            <figure class="ld__board cs-reveal">
              <img src="${esc(A.src)}" alt="${esc(A.alt)}" loading="lazy" decoding="async">
              ${A.points.map((pt, k) => `<button type="button" class="ld__pin" style="left:${pt.x}%;top:${pt.y}%" data-k="${k}" aria-label="${pad(k + 1)} ${esc(pt.ko)}"><span>${k + 1}</span></button>`).join('')}
              <figcaption class="mono"><span>Fig. 02 — Logo anatomy</span><span>${pad(A.points.length)} elements</span></figcaption>
            </figure>
            <ol class="ld__list">${A.points.map((pt, k) => `
              <li class="cs-reveal" data-k="${k}"><span class="ld__no">${k + 1}</span>
                <div><strong class="mono">${esc(pt.title)}</strong><b>${esc(pt.ko)}</b><p>${esc(pt.body)}</p></div></li>`).join('')}</ol>
          </div>
          <div class="ld__parts">${L.parts.map((pt, k) => `
            <figure class="ld__part cs-reveal"><div class="ld__panel"><img src="${esc(pt.src)}" alt="${esc(p.title)} ${esc(pt.ko)}" loading="lazy" decoding="async"></div>
              <figcaption><span class="mono">${pad(k + 1)} / ${esc(pt.title)}</span><b>${esc(pt.ko)}</b><p>${esc(pt.body)}</p></figcaption></figure>`).join('')}</div>
          <div class="ld__sub"><p class="mono ld__label">Color</p>
            <ul class="ld__palette">${L.palette.map(c => `<li class="cs-reveal"><button type="button" class="ld__swatch" data-hex="${esc(c.hex)}" aria-label="${esc(c.name)} ${esc(c.hex)} 복사"><i style="background:${esc(c.hex)}"></i><em class="mono">Copy</em></button><span class="mono">${esc(c.name)}</span><b class="mono">${esc(c.hex)}</b><p>${esc(c.ko)}</p></li>`).join('')}</ul></div>
        </section>`;
      }
      if (p.characters) {
        const H = p.characters;
        B.characters = `
        <section class="cs-sec ch" data-nav="Character" aria-label="Character story">
          <p class="cs-head mono"><span>Character story</span><span>로고 속 세 친구</span></p>
          <div class="ch__eq cs-reveal" aria-label="린이, 모우, 찌우가 모여 LINI 심볼이 됩니다">
            <div class="ch__three">${H.cast.map((c2, k) => `${k ? '<span class="ch__op" aria-hidden="true">+</span>' : ''}<figure class="ch__who" style="--d:${k * .25}s"><img src="${esc(c2.src)}" alt="${esc(c2.name)}" loading="lazy" decoding="async"><figcaption>${esc(c2.name)}</figcaption></figure>`).join('')}</div>
            <span class="ch__op ch__op--eq" aria-hidden="true">=</span>
            <figure class="ch__logo"><img src="${esc(H.logo)}" alt="${esc(p.title)} 심볼 — 세 친구" loading="lazy" decoding="async"><figcaption class="mono">LINI Symbol</figcaption></figure>
          </div>
          <div class="ch__story cs-reveal">
            <span class="ch__tag">우리들의 이야기</span>
            <h3>${esc(H.title)}</h3>
            <p>${esc(H.story)}</p>
            <p class="ch__note">${esc(H.logoNote)}</p>
          </div>
          <ul class="ch__cast">${H.cast.map((c2, k) => `
            <li class="ch__card cs-reveal">
              <div class="ch__pic"><img src="${esc(c2.src)}" alt="${esc(c2.name)} — ${esc(c2.role)}" loading="lazy" decoding="async"></div>
              <div class="ch__body">
                <p class="ch__name"><b>${esc(c2.name)}</b><span>${esc(c2.role)}</span></p>
                <p class="ch__desc">${esc(c2.desc)}</p>
                <p class="ch__likes"><span class="mono">Likes</span>${esc(c2.likes)}</p>
              </div>
            </li>`).join('')}</ul>
          <div class="ch__day">
            <span class="ch__tag">우리들의 하루</span>
            <ol>${H.day.map((d, k) => `
              <li class="cs-reveal"><div class="ch__scene"${d.scale ? ` style="--s:${d.scale}"` : ''}><img src="${esc(d.src)}" alt="" loading="lazy" decoding="async"></div><b><span class="mono">${pad(k + 1)}</span>${esc(d.title)}</b><p>${esc(d.line)}</p></li>`).join('')}</ol>
          </div>
        </section>`;
      }
      if (p.stats) B.stats = `
        <section class="cs-sec" data-nav="Figures" aria-label="Key figures">
          <p class="cs-head mono"><span>Key figures</span><span>핵심 프로젝트 수치</span></p>
          <ul class="cs-stats">${p.stats.map(st => `
            <li class="cs-reveal"><b class="cs-num" data-to="${st.value}" data-pad="${st.pad || 0}" data-suffix="${esc(st.suffix || '')}">${String(st.value).padStart(st.pad || 0, '0')}${esc(st.suffix || '')}</b>
              <span class="mono">${esc(st.label)}</span><span class="cs-ko">${esc(st.ko)}</span></li>`).join('')}</ul>
        </section>`;
      if (p.timeline) B.timeline = `
        <section class="cs-sec" data-nav="Timeline" aria-label="Timeline">
          <p class="cs-head mono"><span>Timeline</span><span>프로젝트 타임라인</span></p>
          <ol class="cs-time">${p.timeline.map((t, k) => `
            <li class="cs-reveal"><span class="mono cs-time__no">${pad(k + 1)}</span><span class="mono cs-time__when">${t.when ? esc(t.when) : '—'}</span>
              <span class="cs-time__body"><strong class="mono">${esc(t.title)}</strong><span>${esc(t.ko)}</span></span></li>`).join('')}</ol>
        </section>`;
      if (p.posters) B.posters = `
        <section class="cs-sec" data-nav="Graphic" aria-label="Posters">
          <p class="cs-head mono"><span>Posters</span><span>드래그해서 보기</span></p>
          <div class="pz" data-cursor="DRAG">
            <div class="pz__track" tabindex="0" role="region" aria-label="Poster gallery — drag or use arrow keys">
              ${p.posters.map((po, k) => `<figure class="pz__card"><div class="pz__m"><div class="pz__in">${media(po.src, `POSTER ${pad(k + 1)}`, `P.${pad(k + 1)}`, po.caption || `${p.title} poster ${pad(k + 1)}`)}</div></div>
                <figcaption class="mono"><span>${pad(k + 1)}</span>${esc(po.caption || 'Poster')}</figcaption></figure>`).join('')}
            </div>
          </div>
          <div class="pz__foot mono"><span class="pz__count">01 / ${pad(p.posters.length)}</span><i class="pz__bar"><b></b></i><span>Drag ⟷</span></div>
        </section>`;
      if (p.instagram) {
        const ig = p.instagram, nm = ig.handle || ig.name;
        const ini = ig.name.split(/\s+/).map(w => w[0]).join('').slice(0, 2);
        const av = ig.avatar ? `<img src="${esc(ig.avatar)}" alt="" decoding="async">` : esc(ini);
        B.instagram = `
        <section class="cs-sec" data-nav="SNS" aria-label="Instagram feed">
          <p class="cs-head mono"><span>Instagram feed</span><span>인스타그램 피드</span></p>
          <div class="ig">
            <div class="ig__phone">
              <div class="ig__screen">
                <div class="ig__bar"><strong>${esc(nm)}</strong><span class="ig__dots" aria-hidden="true">···</span></div>
                <div class="ig__profile">
                  <span class="ig__avatar" aria-hidden="true"><span>${av}</span></span>
                  <div class="ig__stats">
                    <div class="ig__count"><b>${ig.posts.length}</b><span>게시물</span></div>
                    ${ig.followers != null ? `<div class="ig__count"><b>${ig.followers.toLocaleString('ko-KR')}</b><span>팔로워</span></div>` : ''}
                    ${ig.following ? `<button type="button" class="ig__count ig__follow" aria-haspopup="dialog"><b>${ig.following.length}</b><span>팔로잉</span></button>` : ''}
                  </div>
                </div>
                <div class="ig__bio"><strong>${esc(ig.name)}</strong>${ig.bio ? `<span>${esc(ig.bio)}</span>` : ''}</div>
                <div class="ig__tabs" aria-hidden="true"><span class="on"><svg viewBox="0 0 24 24"><path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18"/></svg></span><span><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 8.5v7l6-3.5z"/></svg></span><span><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c1.2-3.6 3.9-5 7-5s5.8 1.4 7 5"/></svg></span></div>
                <div class="ig__grid">${ig.posts.map((po, k) => `<button class="ig__tile" type="button" data-k="${k}" style="--i:${k}" aria-label="게시물 ${k + 1} 열기"><span class="ig__img">${media(po.src, `POST ${pad(k + 1)}`, pad(k + 1), po.caption || `${ig.name} post ${k + 1}`)}</span><span class="ig__hover mono">View post</span></button>`).join('')}</div>
              </div>
              ${ig.following ? `<div class="ig__fl" role="dialog" aria-label="팔로잉 목록" hidden>
                <header class="ig__flbar"><button type="button" class="ig__back" aria-label="프로필로 돌아가기">←</button><strong>${esc(nm)}</strong></header>
                <p class="ig__fltab">팔로잉 ${ig.following.length}</p>
                <ul class="ig__fllist">${ig.following.map(f => `<li><span class="ig__avatar ig__avatar--sm" aria-hidden="true"><span>${av}</span></span><span class="ig__flname"><strong>${esc(f.handle)}</strong><span>${esc(f.name)}</span></span><span class="ig__flbtn">팔로잉</span></li>`).join('')}</ul>
              </div>` : ''}
            </div>
          </div>
          <div class="igm" role="dialog" aria-modal="true" aria-label="Instagram post" hidden>
            <div class="igm__bg" data-igm-close></div>
            <article class="igm__card">
              <div class="igm__media"></div>
              <div class="igm__side">
                <header class="igm__head"><span class="ig__avatar ig__avatar--sm" aria-hidden="true"><span>${av}</span></span><strong>${esc(nm)}</strong><span class="igm__idx mono"></span></header>
                <p class="igm__cap"></p>
                <div class="igm__acts" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-3.2-6.4L20 4l-.6 4A8 8 0 0 1 20 12z"/></svg><svg viewBox="0 0 24 24"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></svg><svg class="r" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg></div>
              </div>
            </article>
            <button class="igm__nav igm__prev" type="button" aria-label="이전 게시물" data-cursor="PREV">←</button>
            <button class="igm__nav igm__next" type="button" aria-label="다음 게시물" data-cursor="NEXT">→</button>
            <button class="igm__close mono" type="button" data-igm-close data-cursor="CLOSE">Close ✕</button>
          </div>
        </section>`;
      }
      if (p.stores) B.stores = `
        <section class="cs-sec" data-nav="Space" aria-label="Retail space design">
          <p class="cs-head mono"><span>Retail space design</span><span>${pad(p.stores.length)} Stores</span></p>
          <div class="st cs-reveal">
            <div class="st__bar">
              <div class="st__tabs" role="tablist" aria-label="지점 선택">${p.stores.map((st, k) => `<button type="button" class="st__tab${k ? '' : ' is-on'}" role="tab" aria-selected="${k ? 'false' : 'true'}" data-k="${k}"><span class="mono">${pad(k + 1)}</span>${esc(st.ko)}</button>`).join('')}</div>
              <div class="st__nav"><span class="st__count mono"><b>01</b> / ${pad(p.stores.length)}</span><button type="button" class="st__arrow" data-dir="-1" aria-label="이전 지점" disabled>&larr;</button><button type="button" class="st__arrow" data-dir="1" aria-label="다음 지점">&rarr;</button></div>
            </div>
          <div class="cs-stores st__track" tabindex="0" aria-label="지점 목록 — 좌우로 드래그">${p.stores.map((st, k) => `
            <article class="cs-store" aria-label="${esc(st.ko)}">
              <header class="cs-store__head">
                <span class="mono">Store ${pad(k + 1)}</span>
                <h3>${esc(st.ko)}</h3>
                <p class="mono">${esc(st.en)}<span>${esc(st.city)}</span></p>
              </header>
              ${st.concept ? `<p class="cs-store__concept"><span class="mono">Concept</span><span>${esc(st.concept)}</span></p>` : ''}
              ${st.photos || st.sim ? (() => {
                const panes = [st.photos && ['photos', '완성 매장', ''], st.plan && ['plan', '사인 견적 도면', '']].filter(Boolean);
                const ph = (st.photos || []).filter(x => x.src), n = ph.length;
                return `
              ${st.role ? `<div class="ss__role">
                <span class="ss__label mono">My Role</span>
                <ul class="ss__tags">${st.role.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
                ${st.role.note ? `<p class="ss__note">${esc(st.role.note)}</p>` : ''}
              </div>` : ''}
              ${panes.length > 1 ? `<div class="ss__tabs" role="tablist" aria-label="${esc(st.ko)} 작업 과정">${panes.map(([id, nm, tool], x) => `${x ? '<i class="ss__arrow" aria-hidden="true">→</i>' : ''}<button type="button" role="tab" class="ss__tab${x ? '' : ' is-on'}" data-pane="${id}" aria-selected="${x ? 'false' : 'true'}"><span class="mono">${pad(x + 1)}</span>${nm}${tool ? `<em class="mono">${esc(tool)}</em>` : ''}</button>`).join('')}</div>`
                : `<p class="ss__single"><span class="ss__label mono">Completed Store</span><span class="mono">${pad(n)} Photos</span></p>`}
              ${st.sim ? `<button type="button" class="ss__pv" data-s="${k}" aria-label="${esc(st.ko)} ${esc(st.sim.caption)} 미리보기 — 크게 보기" data-cursor="VIEW">
                <span class="ss__pvhead"><span class="ss__label mono">3D Preview</span><em class="mono">${esc(st.sim.tool || '')} · ${pad(st.sim.images.length)} Views ↗</em></span>
                <span class="ss__pvimgs">${st.sim.images.slice(0, 3).map((im, x) => `<img src="${esc(im.src)}" alt="" loading="lazy" decoding="async">${x === 2 && st.sim.images.length > 3 ? `<b class="mono">+${st.sim.images.length - 3}</b>` : ''}`).join('')}</span>
              </button>` : ''}
              <div class="ss__panes">
                ${st.plan ? `<div class="ss__pane${panes[0][0] === 'plan' ? ' is-on' : ''}" data-pane="plan" role="tabpanel">
                  <button type="button" class="ss__plan" data-s="${k}" aria-label="${esc(st.ko)} ${esc(st.plan.caption)} 크게 보기" data-cursor="VIEW">
                    <img src="${esc(st.plan.src)}" alt="${esc(st.ko)} ${esc(st.plan.caption)}" loading="lazy" decoding="async">
                    <span class="ss__plancap"><b>${esc(st.plan.caption)}</b><i aria-hidden="true">↗</i></span>
                  </button>
                </div>` : ''}
                ${st.photos ? `<div class="ss__pane${panes[0][0] === 'photos' ? ' is-on' : ''}" data-pane="photos" role="tabpanel">
                  <div class="ss__gal ss__gal--${Math.min(n, 5)}">${ph.map((p2, x) => `<button type="button" class="ss__ph" data-s="${k}" data-k="${st.photos.indexOf(p2)}" aria-label="${esc(st.ko)} ${esc(p2.caption || '매장 사진')} 크게 보기" data-cursor="VIEW"><img src="${esc(p2.src)}" alt="${esc(st.ko)} — ${esc(p2.caption || '')}" loading="lazy" decoding="async">${p2.caption ? `<span class="ss__cap">${esc(p2.caption)}</span>` : ''}</button>`).join('')}</div>
                </div>` : ''}
              </div>`; })() : `
              <div class="cs-store__media">${(st.images || []).map(im => `<figure class="g"><div class="g__m">${media(im.src, im.label, pad(k + 1), `${st.ko} — ${im.label}`)}</div><figcaption class="mono">${esc(im.caption || im.label)}</figcaption></figure>`).join('')}</div>`}
            </article>`).join('')}</div>
          </div>
        </section>`;
      if (p.website) {
        const W = p.website, host = W.host || (W.url ? W.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '');
        const screen = (mode, w) => W.url
          ? `<iframe data-src="${esc(W.url)}" data-w="${w}" title="${esc(W.title || p.title)} — ${mode}" loading="lazy" referrerpolicy="no-referrer"></iframe>`
          : `<div class="web__ph web__ph--${mode}" aria-label="${esc(W.title || p.title)} 미리보기 자리">
              <div class="web__sk"><i class="sk-nav"></i><i class="sk-hero"></i><i class="sk-row"></i><i class="sk-row"></i><i class="sk-row"></i></div>
              <p><span class="mono">Website preview</span>링크를 연결하면 실제 홈페이지가 여기에 표시됩니다</p></div>`;
        B.website = `
        <section class="cs-sec web" data-nav="${esc(W.nav || 'Website')}" aria-label="${esc(W.head || 'Official website')}">
          <p class="cs-head mono"><span>${esc(W.head || 'Official website')}</span><span>${esc(W.title || '공식 홈페이지')}</span></p>
          ${W.note ? `<p class="web__note">${esc(W.note)}</p>` : ''}
          <div class="web__bar">
            <div class="web__seg" role="tablist" aria-label="화면 선택">
              <button type="button" class="web__mode is-on" role="tab" aria-selected="true" data-mode="pc"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="12.5" rx="1.5"/><path d="M8.5 20.5h7M12 16.5v4"/></svg>PC</button>
              <button type="button" class="web__mode" role="tab" aria-selected="false" data-mode="mobile"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 5h3"/></svg>Mobile</button>
              <i class="web__thumb" aria-hidden="true"></i>
            </div>
            ${W.url ? `<a class="web__open mono" href="${esc(W.url)}" target="_blank" rel="noopener">${esc(W.open || 'Open site ↗')}</a>` : `<span class="web__open web__open--off mono">Link coming soon</span>`}
          </div>
          <div class="web__stage cs-reveal" data-mode="pc">
            <figure class="web__pc">
              <div class="web__chrome"><span class="web__dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="web__url mono">${host ? esc(host) : 'URL —'}</span></div>
              <div class="web__screen" data-base="1440">${screen('pc', 1440)}</div>
            </figure>
            <figure class="web__mob">
              <div class="web__phone"><span class="web__island" aria-hidden="true"></span>
                <div class="web__screen web__screen--m" data-base="390" data-top="44"><span class="web__status" aria-hidden="true"><b>9:41</b><i></i></span>${screen('mobile', 390)}</div>
              </div>
            </figure>
          </div>
        </section>`;
      }
      if (p.of) return ofBlocks(p) + (B.website || '');
      if (p.ux) return uxBlocks(p);
      if (p.bk) return bkBlocks(p);
      if (p.ry) return ryBlocks(p, B.website || '');
      return ['stats', 'logo', 'crossSection', 'characters', 'stores', 'popups', 'posters', 'menus', 'kiosk', 'giftset', 'oden', 'website', 'instagram'].map(k => B[k] || '').join('');
    }

    // poster rail: 3D wheel — cards ride a cylinder, centre is lit, sides dim; drag with inertia + snap to centre
    function posterFx(p) {
      const track = $('.pz__track', body); if (!track) return;
      const cards = $$('.pz__card', track), inners = $$('.pz__in', track);
      const bar = $('.pz__bar b', body), count = $('.pz__count', body), n = cards.length;
      let raf = 0, drag = null, moved = 0, inertia = 0, idle = 0, tw = 0, cw = 0;
      const layout = () => {
        tw = track.clientWidth; cw = cards[0].offsetWidth;
        track.style.paddingInline = `${Math.max(0, (tw - cw) / 2)}px`;
      };
      const centre = i => cards[i].offsetLeft + cw / 2 - tw / 2;
      const nearest = () => {
        let b = 0, bd = Infinity;
        cards.forEach((c, i) => { const d = Math.abs(centre(i) - track.scrollLeft); if (d < bd) { bd = d; b = i; } });
        return b;
      };
      const render = () => {
        raf = 0;
        const x = track.scrollLeft, max = track.scrollWidth - tw;
        bar.style.transform = `scaleX(${max > 0 ? Math.max(.04, x / max) : 1})`;
        const R = Math.max(tw * .46, cw * 1.35);
        cards.forEach((c, i) => {
          const off = c.offsetLeft + cw / 2 - x - tw / 2;              // px from the centre line
          const a = Math.max(-1.35, Math.min(1.35, off / R));         // angle on the drum
          const dim = Math.min(.86, Math.abs(off) / (tw * .5) * .78);
          c.style.setProperty('--dim', dim.toFixed(3));
          c.style.zIndex = String(1000 - Math.round(Math.abs(off)));
          if (reduced) return;
          const dx = R * Math.sin(a) - off, dz = R * (Math.cos(a) - 1);
          c.style.transform = `perspective(1300px) translate3d(${dx.toFixed(1)}px,0,${dz.toFixed(1)}px) rotateY(${(a * 57.3).toFixed(2)}deg)`;
          if (inners[i].firstElementChild.tagName !== 'IMG') inners[i].style.transform = `translate3d(${(off / tw * -10).toFixed(2)}%,0,0) scale(1.18)`;
        });
        const b = x >= max - 2 ? n - 1 : nearest();
        count.textContent = `${pad(b + 1)} / ${pad(n)}`;
        cards.forEach((c, i) => c.classList.toggle('is-centre', i === b));
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(render); };
      const snap = i => track.scrollTo({ left: centre(i), behavior: reduced ? 'auto' : 'smooth' });
      // settle onto the nearest card once motion stops (mouse/keyboard; touch uses CSS snap)
      const settle = () => { clearTimeout(idle); idle = setTimeout(() => { if (!drag && !inertia && !matchMedia('(hover: none)').matches) { const i = nearest(); if (Math.abs(centre(i) - track.scrollLeft) > 2) snap(i); } }, 140); };
      track.addEventListener('scroll', () => { kick(); settle(); }, { passive: true });
      addEventListener('resize', () => { layout(); kick(); });

      track.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        cancelAnimationFrame(inertia); inertia = 0;
        drag = { x: e.clientX, sl: track.scrollLeft, v: 0, t: performance.now() }; moved = 0;
        track.setPointerCapture(e.pointerId); track.classList.add('is-drag');
      });
      track.addEventListener('pointermove', e => {
        if (!drag) return;
        const now = performance.now(), nx = drag.sl - (e.clientX - drag.x);
        drag.v = (nx - track.scrollLeft) / Math.max(1, now - drag.t) * 16; drag.t = now;
        moved = Math.max(moved, Math.abs(e.clientX - drag.x));
        track.scrollLeft = nx;
      });
      const end = () => {
        if (!drag) return;
        let v = drag.v; drag = null; track.classList.remove('is-drag');
        if (reduced || Math.abs(v) < 1) { settle(); return; }
        const step = () => {
          v *= .93; track.scrollLeft += v;
          if (Math.abs(v) > .6) inertia = requestAnimationFrame(step);
          else { inertia = 0; settle(); }
        };
        inertia = requestAnimationFrame(step);
      };
      track.addEventListener('pointerup', end);
      track.addEventListener('pointercancel', end);
      // click: swallow after a drag, otherwise roll the clicked card to the centre
      track.addEventListener('click', e => {
        if (moved > 6) { e.preventDefault(); e.stopPropagation(); return; }
        const c = e.target.closest('.pz__card'); if (c) snap(cards.indexOf(c));
      }, true);
      track.addEventListener('dragstart', e => e.preventDefault());
      track.addEventListener('keydown', e => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        snap(Math.max(0, Math.min(n - 1, nearest() + (e.key === 'ArrowRight' ? 1 : -1))));
      });
      layout(); track.scrollLeft = 0; render();
    }

    // instagram feed: phone reveal + post viewer
    let igKey = null;
    document.addEventListener('keydown', e => igKey && igKey(e), true);
    function igFx(p) {
      igKey = null;
      const fl = $('.ig__fl', body), fb = $('.ig__follow', body);
      if (fl && fb) {
        const shut = () => { fl.classList.remove('is-open'); fb.focus({ preventScroll: true }); setTimeout(() => { if (!fl.classList.contains('is-open')) fl.hidden = true; }, reduced ? 0 : 350); };
        fb.addEventListener('click', () => { fl.hidden = false; requestAnimationFrame(() => fl.classList.add('is-open')); $('.ig__back', fl).focus({ preventScroll: true }); });
        $('.ig__back', fl).addEventListener('click', shut);
        fl.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } });
      }
      const m = $('.igm', body); if (!m) return;
      const posts = p.instagram.posts, mediaBox = $('.igm__media', m), cap = $('.igm__cap', m), idx = $('.igm__idx', m);
      let cur = 0, opener = null;
      const show = k => {
        cur = (k + posts.length) % posts.length;
        const po = posts[cur];
        mediaBox.innerHTML = media(po.src, `POST ${pad(cur + 1)}`, pad(cur + 1), po.caption || `${p.instagram.name} post ${cur + 1}`);
        cap.innerHTML = `<strong>${esc(p.instagram.handle || p.instagram.name)}</strong> ${esc(po.caption || '')}`;
        idx.textContent = `${pad(cur + 1)} / ${pad(posts.length)}`;
        mediaBox.classList.remove('is-swap'); void mediaBox.offsetWidth; mediaBox.classList.add('is-swap');
      };
      const openM = (k, from) => {
        opener = from; show(k); m.hidden = false;
        requestAnimationFrame(() => m.classList.add('is-open'));
        $('.igm__close', m).focus({ preventScroll: true });
        igKey = e => {
          if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); closeM(); }
          else if (e.key === 'ArrowRight') show(cur + 1);
          else if (e.key === 'ArrowLeft') show(cur - 1);
        };
      };
      const closeM = () => {
        m.classList.remove('is-open'); igKey = null;
        setTimeout(() => (m.hidden = true), reduced ? 0 : 450);
        opener && opener.focus({ preventScroll: true });
      };
      $('.ig__grid', body).addEventListener('click', e => { const t = e.target.closest('.ig__tile'); if (t) openM(+t.dataset.k, t); });
      $('.igm__prev', m).addEventListener('click', () => show(cur - 1));
      $('.igm__next', m).addEventListener('click', () => show(cur + 1));
      $$('[data-igm-close]', m).forEach(b => b.addEventListener('click', closeM));
      // swipe on touch
      let sx = null;
      m.addEventListener('touchstart', e => (sx = e.touches[0].clientX), { passive: true });
      m.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); sx = null; });
      // phone rises in as it enters
      const ph = $('.ig__phone', body);
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { ph.classList.add('in'); io.disconnect(); } }), { root: scroller, rootMargin: '0px 0px -15% 0px' });
      io.observe(ph);
    }

    // logo anatomy: pins and list highlight each other
    function logoFx() {
      const sec = $('.ld', body); if (!sec) return;
      const on = k => $$('.ld__pin, .ld__list li', sec).forEach(x => x.classList.toggle('is-on', x.dataset.k === String(k)));
      const off = () => $$('.ld__pin, .ld__list li', sec).forEach(x => x.classList.remove('is-on'));
      $$('.ld__pin, .ld__list li', sec).forEach(x => {
        x.addEventListener('pointerenter', () => on(x.dataset.k));
        x.addEventListener('pointerleave', off);
        x.addEventListener('focus', () => on(x.dataset.k));
        x.addEventListener('blur', off);
      });
      $$('.ld__pin', sec).forEach(b => b.addEventListener('click', () => {
        const li = $(`.ld__list li[data-k="${b.dataset.k}"]`, sec); on(b.dataset.k);
        if (matchMedia('(max-width: 760px)').matches) li.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      }));
    }

    // stores: horizontal slider — tabs, arrows, keys, mouse drag; touch uses native scroll-snap
    // kiosk mockup: home → menu → cart → done
    // kiosk naming board: endless flowing rows, drag (mouse/touch) to move, inertia on release
    function namesFx() {
      $$('.kk-mq', body).forEach((vp, row) => {
        const ul = $('ul', vp); if (!ul || vp.dataset.on) return; vp.dataset.on = '1';
        [...ul.children].forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $$('img', c).forEach(im => im.alt = ''); ul.appendChild(c); });
        const dir = row % 2 ? 1 : -1, speed = 28; // px per second
        let x = 0, w = 0, vel = 0, drag = null, hover = false, last = performance.now(), moved = 0;
        const measure = () => { w = ul.scrollWidth / 2; };
        const wrap = () => { if (!w) return; x = ((x % w) + w) % w - w; };
        const tick = now => {
          const dt = Math.min(64, now - last) / 1000; last = now;
          if (!w) measure();
          if (!drag) {
            if (Math.abs(vel) > 8) { x += vel * dt; vel *= Math.pow(.28, dt); }
            else { vel = 0; if (!hover && !reduced) x += dir * speed * dt; }
          }
          wrap(); ul.style.transform = `translate3d(${x}px,0,0)`;
          requestAnimationFrame(tick);
        };
        vp.addEventListener('pointerdown', e => { if (e.button) return; drag = { sx: e.clientX, x0: x, t: performance.now(), lx: e.clientX }; moved = 0; vel = 0; vp.setPointerCapture(e.pointerId); vp.classList.add('is-drag'); });
        vp.addEventListener('pointermove', e => { if (!drag) return; const now = performance.now(), dx = e.clientX - drag.lx; moved += Math.abs(dx); vel = vel * .6 + (dx / Math.max(1, now - drag.t) * 1000) * .4; drag.t = now; drag.lx = e.clientX; x = drag.x0 + (e.clientX - drag.sx); });
        const end = () => { if (!drag) return; if (performance.now() - drag.t > 120) vel = 0; drag = null; vp.classList.remove('is-drag'); vel *= 1.6; if (Math.abs(vel) > 7000) vel = Math.sign(vel) * 7000; };
        vp.addEventListener('pointerup', end); vp.addEventListener('pointercancel', end);
        vp.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
        vp.addEventListener('mouseenter', () => hover = true); vp.addEventListener('mouseleave', () => hover = false);
        vp.addEventListener('focus', () => hover = true); vp.addEventListener('blur', () => hover = false);
        vp.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); vel = (e.key === 'ArrowLeft' ? 1 : -1) * 900; } });
        vp.addEventListener('dragstart', e => e.preventDefault());
        addEventListener('resize', measure);
        requestAnimationFrame(tick);
      });
    }
    function crossFx(p) {
      const x = $('.xs', body); if (!x || !p.crossSection) return;
      const X = p.crossSection, img = $('.xs__img', x), nm = $('.xs__name', x), cnt = $('.xs__count', x);
      let g = 0, k = 0, auto = !reduced, timer = 0, seen = false;
      const show = (ng, nk) => {
        if (ng === g && nk === k && img.dataset.ok) return; g = ng; k = nk; img.dataset.ok = 1;
        const it = X.groups[g].items[k];
        img.classList.remove('is-in'); void img.offsetWidth;
        img.src = it.src; img.alt = `${X.groups[g].name} ${it.name} 단면`; img.classList.add('is-in');
        $('span', nm).textContent = X.groups[g].name; $('b', nm).textContent = it.name;
        cnt.innerHTML = `<b>${pad(k + 1)}</b> / ${pad(X.groups[g].items.length)}`;
        $$('.xs__th', x).forEach(t => { const on = +t.dataset.g === g && +t.dataset.k === k; t.classList.toggle('is-on', on); t.setAttribute('aria-pressed', on); });
      };
      const tab = ng => {
        $$('.xs__tabs button', x).forEach(b => b.setAttribute('aria-selected', +b.dataset.g === ng));
        $$('.xs__grid', x).forEach(gr => gr.hidden = +gr.dataset.g !== ng);
      };
      const stop = () => { auto = false; clearInterval(timer); };
      $$('.xs__tabs button', x).forEach(b => b.addEventListener('click', () => { stop(); tab(+b.dataset.g); show(+b.dataset.g, 0); }));
      $$('.xs__th', x).forEach(t => {
        t.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { stop(); show(+t.dataset.g, +t.dataset.k); } });
        t.addEventListener('click', () => { stop(); show(+t.dataset.g, +t.dataset.k); });
      });
      const run = () => { clearInterval(timer); timer = setInterval(() => {
        let ng = g, nk = k + 1; if (nk >= X.groups[g].items.length) { nk = 0; ng = (g + 1) % X.groups.length; tab(ng); }
        show(ng, nk);
      }, 2400); };
      if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (!auto) return; if (e.isIntersecting) run(); else clearInterval(timer); }), { threshold: .35 }).observe(x);
    }
    function kioskFx(p) {
      namesFx();
      const k = $('.kk', body); if (!k) return;
      const cats = p.kiosk.categories, cart = new Map(), won = n => n.toLocaleString('ko-KR') + '원';
      const lines = $('.kk__lines', k), list = $('.kk__list', k);
      const item = id => { const [a, b] = id.split('-').map(Number), it = cats[a].items[b]; return { price: it.price, name: it.name || `${cats[a].name} ${pad(b + 1)}` }; };
      const total = () => [...cart].reduce((s, [id, q]) => s + item(id).price * q, 0);
      const render = () => {
        const n = [...cart.values()].reduce((s, q) => s + q, 0);
        lines.innerHTML = cart.size ? [...cart].map(([id, q]) => { const it = item(id); return `<li data-id="${id}"><span>${esc(it.name)}</span><div><button type="button" data-d="-1" aria-label="${esc(it.name)} 하나 빼기">−</button><b>${q}</b><button type="button" data-d="1" aria-label="${esc(it.name)} 하나 더">+</button></div><strong>${won(it.price * q)}</strong></li>`; }).join('') : '<li class="is-empty">메뉴를 눌러 담아 주세요</li>';
        $('.kk__cnt', k).textContent = n; $('.kk__sum', k).textContent = won(total());
        $('.kk__pay', k).disabled = $('.kk__clear', k).disabled = !n;
        $$('.kk__item', k).forEach(b => { const q = cart.get(b.dataset.id), e = $('.kk__n', b); e.hidden = !q; e.textContent = q || ''; });
      };
      const tab = a => { $$('[data-cat]', k).forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === a)); $$('.kk__grid', k).forEach(g => (g.hidden = g.dataset.g !== a)); list.scrollTop = 0; };
      const go = v => {
        if (v === 'done') $('.kk__total', k).textContent = won(total());
        if (v !== 'menu') { cart.clear(); render(); tab('0'); }
        $$('.kk__view', k).forEach(x => { const on = x.dataset.v === v; x.classList.toggle('is-on', on); x.inert = !on; });
        $(`[data-v="${v}"] button`, k).focus({ preventScroll: true });
      };
      k.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.go) go(b.dataset.go);
        else if (b.dataset.cat) tab(b.dataset.cat);
        else if (b.matches('.kk__clear')) { cart.clear(); render(); $('.kk__grid:not([hidden]) button', k).focus({ preventScroll: true }); }
        else if (b.matches('.kk__item')) {
          const id = b.dataset.id; cart.set(id, (cart.get(id) || 0) + 1); render();
          const li = $(`li[data-id="${id}"]`, lines); lines.scrollTop = li.offsetTop - lines.offsetTop;
        } else if (b.dataset.d) {
          const id = b.closest('li').dataset.id, q = cart.get(id) + Number(b.dataset.d), y = lines.scrollTop;
          if (q > 0) cart.set(id, q); else cart.delete(id);
          render(); lines.scrollTop = y;
          ($(`li[data-id="${id}"] [data-d="${b.dataset.d}"]`, lines) || $('.kk__grid:not([hidden]) button', k)).focus({ preventScroll: true });
        }
      });
      render();
    }
    // gift box: live CSS 3D box. the six pouches drop in one by one, then it can be turned 360° by drag / arrow keys
    function gsBoxFx() {
      const g = $('.gsb', body); if (!g) return;
      const wrap = g.closest('.gs__heroWrap'), box = $('.gb', g), sh = $('.gsb__sh', g), again = $('.gsb__again', wrap);
      const RX = 54, RZ = -9, last = $$('.gb__pc', g).pop();
      const fit = () => g.style.setProperty('--gk', g.clientWidth / 940);
      new ResizeObserver(fit).observe(g); fit();
      let rz = RZ, rx = RX, vz = 0, drag = null, raf = 0, tz = null, ready = false;
      const draw = () => {
        box.style.transform = `rotateX(${rx}deg) rotateZ(${rz}deg)`;
        const a = rz * Math.PI / 180, w = 830 * Math.abs(Math.cos(a)) + 440 * Math.abs(Math.sin(a));
        sh.style.width = (w * 1.06) + 'px'; sh.style.marginLeft = (-w * .53 - 30) + 'px';
      };
      const tick = () => {
        raf = 0;
        if (tz) { rz += (tz.z - rz) * .12; rx += (tz.x - rx) * .12; if (Math.abs(tz.z - rz) < .05 && Math.abs(tz.x - rx) < .05) { rz = tz.z; rx = tz.x; tz = null; } }
        else if (!drag && Math.abs(vz) > .02) { rz += vz; vz *= .94; }
        draw(); if (drag || tz || Math.abs(vz) > .02) raf = requestAnimationFrame(tick);
      };
      const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
      const setReady = v => { ready = v; wrap.classList.toggle('is-ready', v); };
      const fill = () => {
        setReady(false); vz = 0; drag = null;
        const k = Math.round((rz - RZ) / 360) * 360; tz = { z: RZ + k, x: RX }; go(); // turn back to the front before filling
        g.classList.remove('is-fill'); void g.offsetWidth; g.classList.add('is-fill');
      };
      last.addEventListener('animationend', e => { if (e.target.classList.contains('gb__pc')) setReady(true); });
      if (reduced) { g.classList.add('is-fill', 'is-still'); setReady(true); if (again) again.hidden = true; }
      else { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { fill(); io.disconnect(); } }, { root: scroller, threshold: .45 }); io.observe(g); }
      if (again) again.addEventListener('click', fill);
      g.addEventListener('pointerdown', e => { if (!ready || e.button > 0) return; drag = { x: e.clientX, y: e.clientY, z: rz, r: rx }; tz = null; vz = 0; g.setPointerCapture(e.pointerId); wrap.classList.add('is-drag', 'is-used'); go(); });
      g.addEventListener('pointermove', e => { if (!drag) return; const nz = drag.z - (e.clientX - drag.x) * .45; vz = reduced ? 0 : nz - rz; rz = nz; rx = Math.max(36, Math.min(72, drag.r - (e.clientY - drag.y) * .2)); });
      const end = () => { if (!drag) return; drag = null; wrap.classList.remove('is-drag'); go(); };
      g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
      g.addEventListener('keydown', e => { if (!ready || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return; e.preventDefault(); wrap.classList.add('is-used'); tz = { z: (tz ? tz.z : rz) + (e.key === 'ArrowLeft' ? 30 : -30), x: rx }; go(); });
      draw();
    }
    // image viewer for .sh rows (prev / next stay inside the same row)
    function shotFx(p) {
      if (!$('.sh, .pu__btn, .pu__ph, .ss__plan, .ss__ph, .ss__pv, .ss__tabs, .gs__zoom, .zz', body)) return;
      const m = document.createElement('div');
      m.className = 'igm vw'; m.hidden = true; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', '이미지 크게 보기');
      m.innerHTML = `<div class="igm__bg" data-x></div><figure class="vw__fig"><img alt=""><figcaption class="mono"></figcaption></figure>
        <button class="igm__nav igm__prev" type="button" aria-label="이전 이미지">←</button><button class="igm__nav igm__next" type="button" aria-label="다음 이미지">→</button><button class="igm__close mono" type="button" data-x>Close ✕</button>`;
      body.appendChild(m);
      const img = $('img', m), cap = $('figcaption', m);
      let set = [], cur = 0, back = null;
      const show = k => { cur = (k + set.length) % set.length; const b = set[cur]; img.src = b.src; img.alt = b.caption; cap.textContent = `${pad(cur + 1)} / ${pad(set.length)} — ${b.caption}`; };
      const shut = () => { m.classList.remove('is-open'); igKey = null; back.focus({ preventScroll: true }); setTimeout(() => { if (!m.classList.contains('is-open')) m.hidden = true; }, reduced ? 0 : 450); };
      const openV = (list, k, from) => {
        set = list; back = from; m.classList.toggle('is-single', list.length < 2); show(k); m.hidden = false;
        requestAnimationFrame(() => m.classList.add('is-open'));
        $('.igm__close', m).focus({ preventScroll: true });
        igKey = e => {
          if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); shut(); }
          else if (e.key === 'ArrowRight') show(cur + 1);
          else if (e.key === 'ArrowLeft') show(cur - 1);
        };
      };
      $$('.sh', body).forEach(row => { const bs = $$('.sh__i', row); bs.forEach((b, k) => b.addEventListener('click', () => openV(bs.map(x => ({ src: x.dataset.src, caption: x.dataset.cap })), k, b))); });
      $$('.pu__btn', body).forEach(b => b.addEventListener('click', () => openV(p.popups[b.dataset.p].images.filter(im => im.type === b.dataset.type), 0, b)));
      $$('.pu__ph', body).forEach(b => b.addEventListener('click', () => { const st = p.popups[b.dataset.p]; openV(st.photos.map(ph => ({ src: ph.src, caption: `${st.ko} · ${ph.caption || '현장 사진'}` })), +b.dataset.k, b); }));
      $$('.ss__plan', body).forEach(b => b.addEventListener('click', () => { const st = p.stores[b.dataset.s]; openV([{ src: st.plan.src, caption: `${st.ko} · ${st.plan.caption}` }], 0, b); }));
      $$('.ss__tabs', body).forEach(tabs => tabs.addEventListener('click', e => {
        const t = e.target.closest('.ss__tab'); if (!t) return;
        const card = tabs.closest('.cs-store'), id = t.dataset.pane;
        $$('.ss__tab', tabs).forEach(x => { const on = x === t; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); });
        $$('.ss__pane', card).forEach(pn => pn.classList.toggle('is-on', pn.dataset.pane === id));
      }));
      if (p.giftset) {
        const G = p.giftset, all = [{ src: G.hero.src, caption: G.hero.caption }, ...G.items.map(it => ({ src: it.src, caption: `${it.name} · ${it.flavor}` })), ...G.delivered, ...(G.study ? [G.study] : [])];
        const at = b => b.dataset.g === 'hero' ? 0 : b.dataset.g === 'item' ? 1 + +b.dataset.k : b.dataset.g === 'delivered' ? 1 + G.items.length + +b.dataset.k : all.length - 1;
        $$('.gs__zoom', body).forEach(b => b.addEventListener('click', () => openV(all.map(x => ({ src: x.src, caption: `선물세트 · ${x.caption}` })), at(b), b)));
      }
      $$('.ss__pv', body).forEach(b => b.addEventListener('click', () => { const st = p.stores[b.dataset.s]; openV(st.sim.images.map(im => ({ src: im.src, caption: `${st.ko} · ${st.sim.caption} · ${im.caption}` })), 0, b); }));
      $$('.ss__ph', body).forEach(b => b.addEventListener('click', () => { const st = p.stores[b.dataset.s]; openV(st.photos.filter(ph => ph.src).map(ph => ({ src: ph.src, caption: `${st.ko} · ${ph.caption || '매장 사진'}` })), st.photos.filter(ph => ph.src).indexOf(st.photos[+b.dataset.k]), b); }));
      $$('.zz', body).forEach(b => b.addEventListener('click', () => { const set = $$(`.zz[data-set="${b.dataset.set}"]`, body); openV(set.map(x => ({ src: x.dataset.src, caption: x.dataset.cap })), set.indexOf(b), b); }));
      $$('[data-x]', m).forEach(x => x.addEventListener('click', shut));
      $('.igm__prev', m).addEventListener('click', () => show(cur - 1));
      $('.igm__next', m).addEventListener('click', () => show(cur + 1));
    }
    function storeFx() { $$('.st', body).forEach(slider); }
    function slider(wrap) {
      const track = $('.st__track', wrap), cards = $$('.cs-store', track), tabs = $$('.st__tab', wrap);
      const [prev, next] = $$('.st__arrow', wrap), num = $('.st__count b', wrap), n = cards.length;
      let cur = -1, raf = 0, drag = null, moved = 0;
      const nearest = () => {
        if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 2) return n - 1;
        let b = 0; cards.forEach((c, k) => { if (Math.abs(c.offsetLeft - track.scrollLeft) < Math.abs(cards[b].offsetLeft - track.scrollLeft)) b = k; });
        return b;
      };
      const mark = k => {
        if (k === cur) return; cur = k; num.textContent = pad(k + 1);
        tabs.forEach((t, i) => { t.classList.toggle('is-on', i === k); t.setAttribute('aria-selected', i === k); });
        prev.disabled = k === 0; next.disabled = k === n - 1;
        const tl = tabs[k].parentNode;
        tl.scrollTo({ left: tabs[k].offsetLeft - tl.offsetLeft - (tl.clientWidth - tabs[k].offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
      };
      const go = k => { k = Math.max(0, Math.min(n - 1, k)); mark(k); track.scrollTo({ left: cards[k].offsetLeft, behavior: reduced ? 'auto' : 'smooth' }); };
      mark(0);
      tabs.forEach((t, k) => t.addEventListener('click', () => go(k)));
      prev.addEventListener('click', () => go(cur - 1));
      next.addEventListener('click', () => go(cur + 1));
      track.addEventListener('scroll', () => { if (drag) return; cancelAnimationFrame(raf); raf = requestAnimationFrame(() => mark(nearest())); }, { passive: true });
      track.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(cur + (e.key === 'ArrowRight' ? 1 : -1)); }
      });
      track.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        drag = { x: e.clientX, sl: track.scrollLeft, from: cur }; moved = 0;
        
      });
      track.addEventListener('pointermove', e => {
        if (!drag) return; moved = e.clientX - drag.x;
        if (Math.abs(moved) > 5 && !track.hasPointerCapture(e.pointerId)) { track.classList.add('is-drag'); track.setPointerCapture(e.pointerId); } // capture only once dragging, so images stay clickable
        track.scrollLeft = drag.sl - moved;
      });
      const end = () => {
        if (!drag) return; const from = drag.from; drag = null; track.classList.remove('is-drag');
        go(Math.abs(moved) > 60 ? from + (moved < 0 ? 1 : -1) : from);
      };
      track.addEventListener('pointerup', end); track.addEventListener('pointercancel', end);
      track.addEventListener('click', e => { if (Math.abs(moved) > 5) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
      track.addEventListener('dragstart', e => e.preventDefault());
    }

    // LINI only: cover tilt + light, slogan scroll drift, board tilt, pin reveal, copy swatch
    let liniScroll = null;
    scroller.addEventListener('scroll', () => liniScroll && liniScroll(), { passive: true });
    function heroFx() {
      const h = $('.lh', body); if (!h) return;
      let sr = 0;
      scroller.addEventListener('scroll', () => { if (sr) return; sr = requestAnimationFrame(() => { sr = 0; h.style.setProperty('--sp', Math.min(1, Math.max(0, scroller.scrollTop / h.offsetHeight)).toFixed(3)); }); }, { passive: true });
    }
    function liniFx(p) {
      if (p.theme !== 'lini') return;
      $$('.ld__swatch', body).forEach(b => b.addEventListener('click', () => {
        const hex = b.dataset.hex, em = $('em', b);
        (navigator.clipboard ? navigator.clipboard.writeText(hex) : Promise.reject()).catch(() => {}).finally(() => {
          em.textContent = 'Copied'; b.classList.add('is-copied');
          clearTimeout(b._t); b._t = setTimeout(() => { em.textContent = 'Copy'; b.classList.remove('is-copied'); }, 1300);
        });
      }));
      if (reduced) return;
      heroFx();
      // tilt + soft light following the cursor (cover + anatomy board)
      $$('.case__cover--brand, .ld__board', body).forEach(f => {
        let r = 0;
        f.addEventListener('pointermove', e => {
          if (e.pointerType !== 'mouse') return;
          cancelAnimationFrame(r); r = requestAnimationFrame(() => {
            const b = f.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
            f.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); f.style.setProperty('--my', (y * 100).toFixed(1) + '%');
            f.style.setProperty('--rx', ((.5 - y) * 6).toFixed(2) + 'deg'); f.style.setProperty('--ry', ((x - .5) * 8).toFixed(2) + 'deg');
            f.classList.add('is-tilt');
          });
        });
        f.addEventListener('pointerleave', () => { cancelAnimationFrame(r); f.classList.remove('is-tilt'); f.style.setProperty('--rx', '0deg'); f.style.setProperty('--ry', '0deg'); });
      });
      // slogan lines drift apart on scroll
      const slog = $$('.cs-slogan span', body);
      let raf = 0;
      const tick = () => {
        raf = 0;
        slog.forEach((s, k) => {
          const b = s.getBoundingClientRect(), d = (b.top + b.height / 2 - innerHeight / 2) / innerHeight;
          s.style.setProperty('--dx', (d * (k ? -1 : 1) * 90).toFixed(1) + 'px');
        });
      };
      liniScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
      liniScroll();
    }

    function ofFx() {
      // 360° box mockup built from the dieline faces
      $$('.of-3d', body).forEach(w => {
        const st = $('.of-3d__stage', w), boxes = $$('.b3', w), spinB = $('[data-spin]', w);
        const lay = () => boxes.forEach(b => {
          const d = b.dataset, H = Math.min(st.clientHeight * .74, 420) * +getComputedStyle(b).getPropertyValue('--s'), W = H * d.pw / d.ph, k = W / d.pw;
          b.style.setProperty('--w', W + 'px'); b.style.setProperty('--h', H + 'px');
          $$('.b3__f--s', b).forEach(f => { f.style.backgroundImage = `url('${d.src}')`; f.style.backgroundSize = `${d.iw * k}px auto`; f.style.backgroundPosition = `${-(+d.x + d.pw * f.dataset.k) * k}px ${-d.y * k}px`; });
        });
        lay(); addEventListener('resize', lay);
        let ang = -28, vel = 0, auto = !reduced, drag = null, seen = true, raf = 0, target = null;
        const faces = boxes.map(b => $$('.b3__f--s', b));
        const draw = () => {
          boxes.forEach(b => b.querySelector('.b3__body').style.transform = `rotateX(-12deg) rotateY(${ang}deg)`);
          faces.forEach(fs => fs.forEach((f, k) => { const c = Math.cos((ang + k * 90 - 20) * Math.PI / 180); f.style.filter = `brightness(${(.62 + .38 * Math.max(0, c)).toFixed(3)})`; }));
        };
        const tick = () => {
          raf = 0; if (!seen) return;
          if (target != null) { const d = target - ang; ang += d * .14; if (Math.abs(d) < .1) { ang = target; target = null; } }
          else if (!drag) { if (Math.abs(vel) > .02) { ang += vel; vel *= .94; } else if (auto) ang += .22; }
          draw(); if (auto || drag || target != null || Math.abs(vel) > .02) raf = requestAnimationFrame(tick);
        };
        const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
        new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) go(); }).observe(st);
        const setAuto = v => { auto = v; spinB.setAttribute('aria-pressed', v); spinB.classList.toggle('is-on', v); go(); };
        setAuto(auto);
        st.addEventListener('pointerdown', e => { drag = { x: e.clientX, a: ang, t: performance.now() }; target = null; vel = 0; st.setPointerCapture(e.pointerId); st.classList.add('is-drag'); w.classList.add('is-used'); go(); });
        st.addEventListener('pointermove', e => { if (!drag) return; const na = drag.a + (e.clientX - drag.x) * .45; vel = na - ang; ang = na; });
        const end = () => { if (!drag) return; drag = null; st.classList.remove('is-drag'); go(); };
        st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
        st.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); target = (target ?? ang) + (e.key === 'ArrowLeft' ? -30 : 30); go(); } });
        $$('[data-r]', w).forEach(btn => btn.addEventListener('click', () => { target = Math.round(((target ?? ang)) / 90) * 90 + +btn.dataset.r; w.classList.add('is-used'); go(); }));
        spinB.addEventListener('click', () => setAuto(!auto));
        draw();
      });
      $$('.of-leaf', body).forEach(w => {
        const l = $('.lf', w), b = $('.lf__stage', w), h = $('.of-leaf__hint b', w);
        const tabs = $$('.of-leaf__tabs button', w);
        const hint = ['Click to open', 'Click to turn over', 'Click to flip back'], lab = ['리플렛 펼치기 (앞표지)', '리플렛 뒤집기 (속지)', '앞표지로 돌리기 (뒷표지)'];
        let st = 0;
        const go = n => { const was = st === 1, now = n === 1; if (was !== now && !reduced) { l.classList.remove('bend-o', 'bend-c'); void l.offsetWidth; l.classList.add(now ? 'bend-o' : 'bend-c'); } st = n; l.classList.toggle('is-open', n === 1); l.classList.toggle('is-back', n === 2); w.classList.toggle('is-open', n === 1); b.setAttribute('aria-expanded', n === 1); b.setAttribute('aria-label', lab[n]); h.textContent = hint[n]; tabs.forEach((t, i) => { t.classList.toggle('is-on', i === n); t.setAttribute('aria-pressed', i === n); }); };
        b.addEventListener('click', () => go((st + 1) % 3));
        tabs.forEach((t, i) => t.addEventListener('click', () => go(i)));
      });
      $$('.of-det', body).forEach(sec => {
      const fr = $('.of-det__frame', sec); if (!fr) return;
      const img = $('img', fr), btns = $$('.of-det__toc button', sec), bar = $('.of-det__bar b', sec);
      const ys = btns.map(b => +b.dataset.y);
      btns.forEach(b => b.addEventListener('click', () => fr.scrollTo({ top: Math.max(0, +b.dataset.y * img.offsetHeight + img.offsetTop - 60), behavior: reduced ? 'auto' : 'smooth' })));
      let raf = 0;
      const upd = () => { raf = 0; const h = img.offsetHeight || 1, y = (fr.scrollTop + fr.clientHeight * .3) / h;
        let on = -1; ys.forEach((v, k) => { if (y >= v) on = k; });
        btns.forEach((b, k) => b.classList.toggle('is-on', k === on));
        if (bar) bar.style.transform = `scaleY(${Math.min(1, fr.scrollTop / Math.max(1, h - fr.clientHeight)).toFixed(3)})`; };
      fr.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
      img.addEventListener('load', upd); upd();
      });
    }

    // official website: PC / mobile mockups, iframe scaled from a real desktop / phone width
    function webFx() {
      const sec = $('.web', body); if (!sec) return;
      const stage = $('.web__stage', sec), btns = $$('.web__mode', sec), thumb = $('.web__thumb', sec);
      const fit = () => $$('.web__screen', sec).forEach(s => {
        const f = $('iframe', s); if (!f || !s.clientWidth) return;
        const base = +s.dataset.base, k = s.clientWidth / base, top = (+s.dataset.top || 0) * k;
        f.style.top = top + 'px'; f.style.width = base + 'px'; f.style.height = ((s.clientHeight - top) / k) + 'px'; f.style.transform = `scale(${k})`;
      });
      const load = mode => { const f = $(`.web__${mode === 'pc' ? 'pc' : 'mob'} iframe`, sec); if (f && !f.src) f.src = f.dataset.src; };
      const moveThumb = b => { thumb.style.width = b.offsetWidth + 'px'; thumb.style.transform = `translateX(${b.offsetLeft - 4}px)`; };
      const set = mode => {
        stage.dataset.mode = mode;
        btns.forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); if (on) moveThumb(b); });
        load(mode); requestAnimationFrame(fit);
      };
      btns.forEach(b => b.addEventListener('click', () => set(b.dataset.mode)));
      new ResizeObserver(() => { fit(); moveThumb($('.web__mode.is-on', sec)); }).observe(stage);
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); load(stage.dataset.mode); fit(); } }, { root: scroller, rootMargin: '600px 0px' });
      io.observe(sec);
      requestAnimationFrame(() => moveThumb(btns[0]));
    }

    // in-case menu: one link per [data-nav] section, smooth jump + scroll spy
    const nav = $('#caseNav');
    let spy = null;
    scroller.addEventListener('scroll', () => spy && spy(), { passive: true });
    function caseNav() {
      const secs = $$('[data-nav]', body);
      if (secs.length < 3) { nav.innerHTML = ''; spy = null; return; }
      nav.innerHTML = secs.map((s, k) => `<a href="#" data-k="${k}"><span>${pad(k + 1)}</span>${esc(s.dataset.nav)}</a>`).join('');
      const links = $$('a', nav), barH = () => $('.case__bar', el).offsetHeight;
      const topOf = s => scroller.scrollTop + s.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
      links.forEach((a, k) => a.addEventListener('click', e => {
        e.preventDefault();
        scroller.scrollTo({ top: topOf(secs[k]) - barH() - 18, behavior: reduced ? 'auto' : 'smooth' });
      }));
      let cur = -1, raf = 0;
      spy = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const y = barH() + 80;
          let k = -1; secs.forEach((s, i) => { if (s.getBoundingClientRect().top - scroller.getBoundingClientRect().top <= y) k = i; });
          if (k === cur) return; cur = k;
          links.forEach((a, i) => a.classList.toggle('is-on', i === k));
          if (k >= 0) nav.scrollTo({ left: links[k].offsetLeft - (nav.clientWidth - links[k].offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
        });
      };
      spy();
    }

    // scroll-in reveal + count-up inside the overlay scroller
    function caseMotion() {
      const items = $$('.cs-reveal, .cs-num', body);
      if (!items.length) return;
      const count = el => {
        const to = +el.dataset.to, pd = +el.dataset.pad, suf = el.dataset.suffix;
        const fmt = v => String(v).padStart(pd, '0') + suf;
        if (reduced) { el.textContent = fmt(to); return; }
        const t0 = performance.now(), dur = to > 99 ? 1600 : 1100;
        const tick = now => {
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = fmt(Math.round(to * e));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      // start numbers at zero (screen readers get the final value via aria-label)
      $$('.cs-num', body).forEach(el => {
        el.setAttribute('aria-label', el.textContent);
        if (!reduced) el.textContent = String(0).padStart(+el.dataset.pad, '0') + el.dataset.suffix;
      });
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target.classList.contains('cs-num')) count(e.target); else e.target.classList.add('in');
      }), { root: scroller, rootMargin: '0px 0px -12% 0px' });
      items.forEach(el => io.observe(el));
    }
    function close() {
      if (!el.classList.contains('is-open')) return;
      igKey = null; liniScroll = null; spy = null; nav.innerHTML = '';
      el.classList.remove('is-open');
      el.inert = true; main.inert = false; hdr.inert = false;
      root.classList.remove('is-locked');
      lastFocus && lastFocus.focus({ preventScroll: true });
    }

    $('#projects').addEventListener('click', e => {
      const b = e.target.closest('.proj__link'); if (!b) return;
      const p = S.projects.find(x => x.id === b.dataset.id);
      if (p && p.page) { root.classList.add('is-leaving'); setTimeout(() => (location.href = p.page), reduced ? 0 : 650); }
      else open(b.dataset.id);
    });
    $('#projects').addEventListener('pointerover', e => {
      const b = e.target.closest('.proj__link');
      if (b && !b.contains(e.relatedTarget)) scramble($('.proj__name', b));
    });
    $('#projects').addEventListener('focusin', e => {
      const b = e.target.closest('.proj__link'); if (b) scramble($('.proj__name', b));
    });
    $('#caseClose').addEventListener('click', close);
    $('#caseVeil')?.addEventListener('click', close);
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---------- clock ---------- */
  function clock() {
    const out = $('#clock');
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const t = () => (out.textContent = `DAEGU ${f.format(new Date())}`);
    t(); setInterval(t, 1000);
  }

  /* ---------- self introduction: floating sheet ---------- */
  function letter() {
    const L = S.letter; if (!L) return;
    const print = /[?&]clprint\b/.test(location.search);
    const dl = (L.downloads || []).map(d => `<a class="cl__dl" href="${esc(d.src)}" download><span>${esc(d.type)}</span><i aria-hidden="true">↓</i></a>`).join('');
    const sec = (s, i) => `
      <section class="cl__sec" id="cl-${i + 1}">
        <header class="cl__sh">
          <span class="cl__no">${pad(i + 1)}</span>
          <p class="mono">${esc(s.en)}</p>
          <h3>${esc(s.ko)}</h3>
        </header>
        <div class="cl__sb">
          <p class="cl__lead">${esc(s.lead)}</p>
          ${(s.body || []).map(t => `<p>${esc(t)}</p>`).join('')}
          ${s.cards ? `<div class="cl__cards">${s.cards.map(k => `<article class="cl__card"><p class="mono">${esc(k.ko)}</p><h4>${esc(k.name)}</h4><p>${esc(k.text)}</p><ul class="mono">${k.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul></article>`).join('')}</div>` : ''}
          ${s.rows ? `<dl class="cl__rows">${s.rows.map(r => `<div><dt class="mono">${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>` : ''}
          ${s.after ? `<p>${esc(s.after)}</p>` : ''}
        </div>
      </section>`;
    const el = document.createElement('div');
    el.className = 'cl'; el.hidden = !print;
    el.innerHTML = `
      <div class="cl__veil" data-close></div>
      <div class="cl__panel" role="dialog" aria-modal="true" aria-labelledby="clTitle" tabindex="-1">
        <div class="cl__bar mono">
          <span class="cl__tag"><i></i><span>${esc(L.label)}</span></span>
          <div class="cl__acts">${dl ? `<span class="cl__dlh">Download</span>${dl}` : ''}<button class="cl__x" type="button" data-close aria-label="자기소개서 닫기">Close <i aria-hidden="true">×</i></button></div>
        </div>
        <div class="cl__doc">
          <header class="cl__hero">
            <figure class="cl__ph">${L.portrait ? `<img src="${esc(L.portrait)}" alt="${esc(L.name)} 프로필 사진" loading="lazy" decoding="async">` : ''}</figure>
            <div class="cl__hb">
              <p class="cl__role mono">${esc(L.role)}</p>
              <h2 class="cl__title" id="clTitle">${L.title.map(t => `<span>${esc(t)}</span>`).join('')}</h2>
              <p class="cl__name"><b>${esc(L.name)}</b><span class="mono">${esc(L.english)}</span></p>
              <p class="cl__hl">${esc(L.headline)}</p>
              <p class="cl__intro">${esc(L.intro)}</p>
            </div>
          </header>
          <dl class="cl__facts">${L.facts.map(f => `<div><dt class="mono">${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
          <nav class="cl__toc mono" aria-label="자기소개서 목차">${L.sections.map((s, i) => `<a href="#cl-${i + 1}"><span>${pad(i + 1)}</span>${esc(s.ko)}</a>`).join('')}</nav>
          ${L.sections.map(sec).join('')}
          <section class="cl__skills">
            <p class="cl__kick mono">Core Skills <span>핵심 역량</span></p>
            <ol>${L.skills.map((k, i) => `<li><span class="mono">${pad(i + 1)}</span><b>${esc(k[0])}</b><em>${esc(k[1])}</em></li>`).join('')}</ol>
          </section>
          ${L.history ? `<section class="cl__hist">
            <p class="cl__kick mono">Education &amp; Certification <span>학력 · 교육 · 자격</span></p>
            <div class="cl__hg">${L.history.map(g => `<div class="cl__hcol"><h4><span class="mono">${esc(g[0])}</span>${esc(g[1])}</h4><ul>${g[2].map(r => `<li><span class="mono">${esc(r[0])}</span><b>${esc(r[1])}</b></li>`).join('')}</ul></div>`).join('')}</div>
          </section>` : ''}
          <footer class="cl__end">
            <p class="cl__thanks">${esc(L.closing)}</p>
            <p class="cl__sign mono"><span>${esc(L.english)}</span><span>${esc(S.profile.email || '')}</span></p>
          </footer>
        </div>
      </div>`;
    document.body.appendChild(el);
    const panel = $('.cl__panel', el), main = $('#main'), hdr = $('#hdr');
    if (print) { root.classList.add('cl-print'); return; }
    let last = null, t;
    const open = () => {
      clearTimeout(t); last = document.activeElement;
      el.hidden = false; panel.scrollTop = 0; void el.offsetWidth;
      el.classList.add('is-open'); root.classList.add('is-locked');
      main.inert = true; hdr.inert = true;
      panel.focus({ preventScroll: true });
    };
    const shut = () => {
      if (!el.classList.contains('is-open')) return;
      el.classList.remove('is-open'); root.classList.remove('is-locked');
      main.inert = false; hdr.inert = false;
      t = setTimeout(() => { el.hidden = true; }, reduced ? 0 : 500);
      if (last) last.focus({ preventScroll: true });
    };
    document.addEventListener('click', e => {
      if (e.target.closest('[data-letter]')) { e.preventDefault(); open(); }
      else if (e.target.closest('.cl [data-close]')) shut();
      const a = e.target.closest('.cl__toc a');
      if (a) { e.preventDefault(); const s = $(a.getAttribute('href'), el); panel.scrollTo({ top: s.offsetTop - $('.cl__bar', el).offsetHeight - 12, behavior: reduced ? 'auto' : 'smooth' }); }
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.stopPropagation(); shut(); }
      if (e.key === 'Tab') {
        const f = [...el.querySelectorAll('a[href], button')]; if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  /* ---------- init ---------- */
  addEventListener('pageshow', () => root.classList.remove('is-leaving'));
  render();
  fit();
  if (document.fonts) { document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }
  addEventListener('load', fit);
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 120); });

  let metal = null;
  try { metal = window.Metal && window.Metal($('#metal'), { reduced }); } catch (e) { metal = null; }
  if (!metal) $('#top').classList.add('no-gl');

  cursor();
  magnetic();
  clock();
  cases();
  workCats();
  letter();
  // content slides away under the header once past the hero (header itself stays transparent)
  (() => {
    const sh = $('#hdrShade'); if (!sh) return;
    let raf = 0;
    const upd = () => { raf = 0; sh.classList.toggle('on', scrollY > innerHeight * .7); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    upd();
  })();
  scrollMotion(metal);
  boot(() => {
    root.classList.add('is-ready');
    reveal();
    aboutFx();
    reelsFx();
  });
})();
