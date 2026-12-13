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
      A.body.map((t, i) => `<p data-reveal style="--d:${(i + 1) * .14}s">${esc(t)}</p>`).join('');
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

    $('#caps').innerHTML = S.capabilities.map((c, i) => `
      <li class="cap" tabindex="0" data-reveal>
        <span class="cap__no mono">${pad(i + 1)}</span>
        <h3 class="cap__title"><span class="cap__i">I</span><span class="cap__verb" data-text="${esc(c.verb)}">${esc(c.verb)}</span></h3>
        <span class="cap__arrow" aria-hidden="true">↗</span>
        <div class="cap__body"><div><div class="cap__inner">
          <p>${esc(c.text)}</p>
          <ul class="mono">${c.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        </div></div></div>
      </li>`).join('');

    const n = S.projects.length;
    $('#workCount').textContent = `${pad(n)} FILES`;
    $('#workSup').textContent = `(${pad(n)})`;
    $('#projects').innerHTML = S.projects.map((p, i) => `
      <article class="proj${i % 2 ? ' proj--alt' : ''}" data-reveal>
        <button class="proj__link" type="button" data-id="${esc(p.id)}" data-cursor="VIEW" aria-label="${esc(p.title)} — open case">
          <span class="proj__visual">
            <span class="proj__media" data-speed=".05"><span class="proj__img">${p.type === 'lab' && !p.cover ? labCover(p) : media(p.cover, 'COVER 16:10', p.title, p.title)}</span></span>
            <span class="proj__flip mono"><span>Open case file</span><span>↗</span></span>
          </span>
          <span class="proj__info">
            <span class="proj__kick mono"><span class="proj__no">${pad(i + 1)}</span>
              <span class="swap"><span>${esc(p.kicker)}</span><span>View case ↗</span></span></span>
            <span class="proj__name" data-text="${esc(p.title)}">${esc(p.title)}</span>
            <span class="proj__sum">${esc(p.summary)}</span>
            <span class="proj__meta mono"><span>${esc(p.year)}</span><span>${esc(p.role)}</span></span>
          </span>
        </button>
      </article>`).join('');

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

    function open(id) {
      const i = S.projects.findIndex(p => p.id === id);
      if (i < 0) return;
      const p = S.projects[i], next = S.projects[(i + 1) % S.projects.length];
      $('#caseIdx').textContent = `CASE ${pad(i + 1)} / ${pad(S.projects.length)} — ${p.title}`;
      body.innerHTML = `
        <header class="case__hero">
          <p class="mono case__kick">${pad(i + 1)} — ${esc(p.kicker)}</p>
          <h2 class="case__title" id="caseTitle">${esc(p.title)}</h2>
          <p class="case__lead">${esc(p.lead || p.summary)}</p>
        </header>
        <dl class="case__meta">
          ${(p.meta || [['Client', p.client], ['Role', p.role], ['Year', p.year], ['Scope', p.tags.join(' / ')]])
            .map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${Array.isArray(v) ? esc(v[0]) + v.slice(1).map(t => `<small>${esc(t)}</small>`).join('') : esc(v)}</dd></div>`).join('')}
        </dl>
        <figure class="case__cover">${p.type === 'lab' && !p.cover ? labCover(p, true) : media(p.cover, 'COVER 16:9', p.title, p.title)}</figure>
        ${p.slogan ? `<p class="cs-slogan" aria-label="${esc(p.slogan.join(' '))}">${p.slogan.map(l => `<span class="cs-reveal">${esc(l)}</span>`).join('')}</p>` : ''}
        <section class="case__text${p.slogan ? ' case__text--tight' : ''}">
          ${p.sections.map((s, k) => `<div class="case__row"><h3 class="mono">${pad(k + 1)} / ${esc(s.label)}</h3>${Array.isArray(s.body) ? `<div class="case__copy">${s.body.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : `<p>${esc(s.body)}</p>`}</div>`).join('')}
        </section>
        ${caseBlocks(p)}
        ${p.type === 'lab' ? stations(p) : ''}
        <div class="case__gallery">
          ${(p.gallery || []).map((g, k) => `<figure class="g ${g.long ? 'g--long' : 'g' + (k + 1)}"><div class="g__m">${media(g.src, g.label, p.title, g.caption)}</div><figcaption class="mono">${pad(k + 1)} — ${esc(g.caption)}</figcaption></figure>`).join('')}
        </div>
        ${(() => {
          const L = p.links || (p.link ? [{ label: p.linkLabel || 'Visit live project ↗', url: p.link }] : []);
          return L.length ? `<div class="case__live">${L.map(l => `<a href="${esc(l.url)}" data-magnetic class="mono"${/^https?:/.test(l.url) ? ' target="_blank" rel="noopener"' : ''}>${esc(l.label)}</a>`).join('')}</div>` : '';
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
    }

    // optional detail blocks: stats / timeline / stores (rendered only when the project has the data)
    function caseBlocks(p) {
      let h = '';
      if (p.stats) h += `
        <section class="cs-sec" aria-label="Key figures">
          <p class="cs-head mono"><span>Key figures</span><span>핵심 프로젝트 수치</span></p>
          <ul class="cs-stats">${p.stats.map(st => `
            <li class="cs-reveal"><b class="cs-num" data-to="${st.value}" data-pad="${st.pad || 0}" data-suffix="${esc(st.suffix || '')}">${String(st.value).padStart(st.pad || 0, '0')}${esc(st.suffix || '')}</b>
              <span class="mono">${esc(st.label)}</span><span class="cs-ko">${esc(st.ko)}</span></li>`).join('')}</ul>
        </section>`;
      if (p.timeline) h += `
        <section class="cs-sec" aria-label="Timeline">
          <p class="cs-head mono"><span>Timeline</span><span>프로젝트 타임라인</span></p>
          <ol class="cs-time">${p.timeline.map((t, k) => `
            <li class="cs-reveal"><span class="mono cs-time__no">${pad(k + 1)}</span><span class="mono cs-time__when">${t.when ? esc(t.when) : '—'}</span>
              <span class="cs-time__body"><strong class="mono">${esc(t.title)}</strong><span>${esc(t.ko)}</span></span></li>`).join('')}</ol>
        </section>`;
      if (p.stores) h += `
        <section class="cs-sec" aria-label="Retail space design">
          <p class="cs-head mono"><span>Retail space design</span><span>${pad(p.stores.length)} Stores</span></p>
          <div class="cs-stores">${p.stores.map((st, k) => `
            <article class="cs-store cs-reveal">
              <header class="cs-store__head">
                <span class="mono">Store ${pad(k + 1)}</span>
                <h3>${esc(st.ko)}</h3>
                <p class="mono">${esc(st.en)}<span>${esc(st.city)}</span></p>
              </header>
              ${st.concept ? `<p class="cs-store__concept"><span class="mono">Concept</span><span>${esc(st.concept)}</span></p>` : ''}
              <div class="cs-store__media">${(st.images || []).map(im => `<figure class="g"><div class="g__m">${media(im.src, im.label, pad(k + 1), `${st.ko} — ${im.label}`)}</div><figcaption class="mono">${esc(im.caption || im.label)}</figcaption></figure>`).join('')}</div>
            </article>`).join('')}</div>
        </section>`;
      return h;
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
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---------- clock ---------- */
  function clock() {
    const out = $('#clock');
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const t = () => (out.textContent = `DAEGU ${f.format(new Date())}`);
    t(); setInterval(t, 1000);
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
  scrollMotion(metal);
  boot(() => {
    root.classList.add('is-ready');
    reveal();
    aboutFx();
  });
  // capabilities: tap to toggle on touch
  $('#caps').addEventListener('click', e => { const c = e.target.closest('.cap'); if (c && !fine) c.classList.toggle('is-on'); });
})();
