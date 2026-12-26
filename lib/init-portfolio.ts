// @ts-nocheck
import { PROJECTS as P } from './data';
import { META, ALT } from './meta';
import { projectPath, siteConfig } from './site';

export async function initPortfolio(): Promise<() => void> {
  const [{ default: gsap }, { default: Lenis }] = await Promise.all([
    import('gsap'),
    import('lenis'),
  ]);
  const $ = (s: string, r: ParentNode = document) => r.querySelector(s), $$ = (s: string, r: ParentNode = document) => [...r.querySelectorAll(s)];
  
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sz = k => META[k] || [1600, 1000], ar = k => (sz(k)[0] / sz(k)[1]).toFixed(4);
  const alt = (k, p) => ALT[k] || (p ? p.name : '');
  const num = i => String(i + 1).padStart(2, '0');
  const img = (k, p, lazy = true, priority = false) => {
    const [w, h] = sz(k);
    const load = lazy ? ' loading="lazy"' : ' loading="eager"';
    const pri = priority ? ' fetchpriority="high"' : '';
    return `<img src="/img/${k}.webp" width="${w}" height="${h}" alt="${esc(alt(k, p))}"${load}${pri} decoding="async">`;
  };
  const workHref = id => projectPath(id);

  // ---------- smooth scroll on GSAP's clock (after first interaction to help initial load) ----------
  let lenis = null;
  const bootLenis = () => {
    if (lenis || reduce) return;
    lenis = new Lenis({ duration: 1.05 });
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.addEventListener('load', () => lenis.resize(), { once: true });
  };
  if (!reduce) {
    const boot = () => bootLenis();
    window.addEventListener('scroll', boot, { once: true, passive: true });
    window.addEventListener('wheel', boot, { once: true, passive: true });
    window.addEventListener('touchstart', boot, { once: true, passive: true });
    setTimeout(boot, 2500);
  }
  const toTop = () => lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
  const goTo = el => { if (!el) return; lenis ? lenis.scrollTo(el, { offset: -60, duration: 1.2 }) : el.scrollIntoView(); };

  // ---------- clock ----------
  const time = $('#time');
  const tick = () => {
    try {
      time.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' }).format(new Date());
    } catch (e) {}
  };
  tick(); const clockId = setInterval(tick, 15000);

  // ---------- home grid ----------
  const ROWS = [['gela', 'abol'], ['addis-posters', 'peel-lab'], ['abol-packaging', 'internova']];
  const byId = id => P.find(p => p.id === id);
  const tile = p => { const i = P.indexOf(p); return `<a class="tile" href="${workHref(p.id)}" data-id="${p.id}" data-fly style="--a:${ar(p.cover)}">
      <div class="im">${img(p.cover, p, i > 1, i < 2)}</div>
      <div class="cap"><span class="no">${num(i)}</span><span class="nm"><span>${esc(p.name)}</span><span aria-hidden="true">Open case study</span></span><span class="kd">${esc(p.kind)}</span></div></a>`; };
  const gridEl = $('#grid');
  if (!gridEl?.querySelector('.tile')) {
    gridEl.innerHTML = ROWS.map(r => `<div class="row">${r.map(id => tile(byId(id))).join('')}</div>`).join('');
  }
  $('#list').innerHTML = P.map((p, i) => `<li data-id="${p.id}"><a href="${workHref(p.id)}" data-id="${p.id}" data-fly data-peek="${p.cover}">
      <span class="no">${num(i)}</span><span class="nm">${esc(p.name)}</span><span class="kd">${esc(p.kind)}</span><span class="yr">${p.year}</span></a></li>`).join('');

  // filters
  const tags = ['All', ...new Set(P.flatMap(p => p.tags))];
  const count = t => t === 'All' ? P.length : P.filter(p => p.tags.includes(t)).length;
  $('#filters').innerHTML = tags.map((t, i) => `<button type="button" class="chip" data-tag="${t}" aria-pressed="${i === 0}">${t}<sup>${count(t)}</sup></button>`).join('');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return; const t = b.dataset.tag;
    $$('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
    $$('.tile, .list li').forEach(el => { const p = byId(el.dataset.id); const on = t === 'All' || p.tags.includes(t); el.classList.toggle('off', !on); const a = el.matches('a') ? el : el.querySelector('a'); a.tabIndex = on ? 0 : -1; });
  });
  // grid / index
  $$('.tg').forEach(b => b.addEventListener('click', () => {
    const list = b.dataset.view === 'list';
    $$('.tg').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#grid').hidden = list; $('#list').hidden = !list;
    lenis && lenis.resize();
    if (!reduce) gsap.fromTo(list ? '#list li' : '#grid .tile', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .04, ease: 'expo.out' });
  }));

  // ---------- archive board: justified rows ----------
  const ARCH = [['gela-glow', 'gela'], ['abol-cups', 'abol'], ['po-13', 'addis-posters'], ['pack-holder', 'abol-packaging'], ['gela-sweet', 'gela'], ['in-loam', 'internova'],
    ['abol-aframe', 'abol'], ['po-clocks', 'addis-posters'], ['gela-ceremony', 'gela'], ['pack-tona', 'abol-packaging'], ['in-cards', 'internova'], ['po-modes', 'addis-posters'],
    ['abol-bigcup', 'abol'], ['gela-roots', 'gela'], ['pack-fpouch', 'abol-packaging'], ['in-rivet', 'internova'], ['abol-menu', 'abol'], ['gela-ig1', 'gela'],
    ['pack-baraka', 'abol-packaging'], ['in-vale', 'internova'], ['abol-card', 'abol'], ['gela-still', 'gela'], ['peel-mhome', 'peel-lab'], ['po-wax', 'addis-posters']];
  const board = $('#board'); let lastW = 0;
  function layoutBoard() {
    const W = board.clientWidth; if (!W || W === lastW) return; lastW = W;
    const target = W < 700 ? 170 : W < 1100 ? 240 : 300, gap = parseFloat(getComputedStyle(board).getPropertyValue('--g')) || 14;
    const rows = []; let row = [], sum = 0;
    ARCH.forEach(([k, id]) => { const a = +ar(k); row.push([k, id, a]); sum += a; if ((W - gap * (row.length - 1)) / sum <= target) { rows.push(row); row = []; sum = 0; } });
    if (row.length) rows.push(row);
    board.innerHTML = rows.map((r, ri) => { const last = ri === rows.length - 1 && r.length < 3; return `<div class="brow"${last ? ' style="max-width:' + Math.round(r.reduce((s, x) => s + x[2], 0) * target) + 'px"' : ''}>${r.map(([k, id, a]) => { const p = byId(id); return `<a href="${workHref(id)}" style="--a:${a}" aria-label="${esc(p.name)}: ${esc(alt(k, p))}">${img(k, p)}<span aria-hidden="true">${esc(p.name)}</span></a>`; }).join('')}</div>`; }).join('');
  }
  layoutBoard(); const ro = new ResizeObserver(layoutBoard); ro.observe(board);

  // ---------- cursor label and index preview (pointer only) ----------
  const cur = $('#cursor'), peek = $('#peek');
  if (fine && !reduce) {
    const cx = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
    const px = gsap.quickTo(peek, 'x', { duration: .7, ease: 'power3' }), py = gsap.quickTo(peek, 'y', { duration: .7, ease: 'power3' });
    let over = null, overPeek = null, mx = 0, my = 0;
    const show = (el, on) => gsap.to(el, { scale: on ? 1 : (el === peek ? .9 : 0), opacity: on ? 1 : 0, duration: .45, ease: 'expo.out', overwrite: 'auto' });
    const check = () => {
      const t = document.elementFromPoint(mx, my);
      const c = t && t.closest('[data-cursor]'), k = t && t.closest('[data-peek]');
      if (c !== over) { over = c; if (c) cur.firstElementChild.textContent = c.dataset.cursor; show(cur, !!c); }
      if (k !== overPeek) { overPeek = k; if (k) peek.firstElementChild.src = '/img/' + k.dataset.peek + '.webp'; show(peek, !!k); }
    };
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; cx(mx); cy(my); px(mx + 24); py(my - peek.offsetHeight / 2); check(); }, { passive: true });
    addEventListener('scroll', check, { passive: true });
    document.addEventListener('pointerleave', () => { over = overPeek = null; show(cur, false); show(peek, false); });
  }

  // ---------- copy email ----------
  $('#copy').addEventListener('click', async () => {
    const o = $('#copied');
    try { await navigator.clipboard.writeText('abenidemiss300@gmail.com'); o.textContent = 'Copied'; } catch (e) { o.textContent = 'Select the address to copy it'; }
    setTimeout(() => o.textContent = '', 2400);
  });


  // ---------- footer wordmark: the dot of the i comes loose, follows the pointer and springs home ----------
  const wm = $('.foot-mark .wordmark'), tt = wm && $('.tt', wm);
  if (wm && tt && !reduce) {
    const chs = $$('.ch', wm);
    let fs = 0, run = false, on = 0, follow = false, px = 0, py = 0, vx = 0, vy = 0, tx = 0, ty = 0, hx = 0, hy = 0, cs = [];
    const measure = () => {
      fs = parseFloat(getComputedStyle(wm).fontSize);
      const r = tt.getBoundingClientRect(); hx = r.left + r.width / 2 - px; hy = r.top + r.height / 2 - py;
      cs = chs.map(c => { const b = c.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height * .62 }; });
    };
    const tick = () => {
      const k = gsap.ticker.deltaRatio();
      on += ((follow ? 1 : 0) - on) * Math.min(1, .08 * k);
      vx += (tx - px) * .07 * k; vy += (ty - py) * .07 * k;
      const damp = Math.pow(follow ? .74 : .82, k); vx *= damp; vy *= damp;
      px += vx * k; py += vy * k;
      const sp = Math.min(Math.hypot(vx, vy) / (fs * .06), 1), ang = Math.atan2(vy, vx) * 180 / Math.PI;
      gsap.set(tt, { x: px, y: py, rotation: sp > .02 ? ang : 0, scaleX: 1 + sp * .55 + on * .15, scaleY: 1 - sp * .3 + on * .15 });
      const dx = hx + px, dy = hy + py, reach = fs * .62;
      chs.forEach((c, i) => {
        const d = Math.hypot(cs[i].x - dx, cs[i].y - dy), n = Math.max(0, 1 - d / reach);
        gsap.set(c, { scaleY: 1 + n * n * .14 * on, skewX: (dx - cs[i].x) / reach * -6 * n * on });
      });
      if (!follow && on < .01 && Math.abs(px) + Math.abs(py) < .3 && Math.abs(vx) + Math.abs(vy) < .05) {
        px = py = vx = vy = 0; gsap.set(tt, { clearProps: 'all' }); gsap.set(chs, { clearProps: 'all' }); gsap.ticker.remove(tick); run = false;
      }
    };
    const start = () => { if (!run) { run = true; gsap.ticker.add(tick); } };
    if (fine) {
      wm.addEventListener('pointerenter', e => { measure(); follow = true; tx = e.clientX - hx; ty = e.clientY - hy; start(); });
      wm.addEventListener('pointermove', e => { if (!follow) return; tx = e.clientX - hx; ty = e.clientY - hy; });
      wm.addEventListener('pointerleave', () => { follow = false; tx = ty = 0; start(); });
    }
    wm.addEventListener('pointerdown', e => { if (!fs || !follow) measure(); if (e.pointerType !== 'mouse') { follow = false; tx = ty = 0; } vy -= fs * .09; start(); });
    addEventListener('resize', () => { if (run) measure(); }, { passive: true });
  }

  // ---------- case page ----------
  function grow(t, ks, p) {
    if (t === 'phones') return `<div class="grow phones">${ks.map(k => `<figure class="rv" style="--a:${ar(k)}">${img(k, p)}</figure>`).join('')}</div>`;
    if (t === 'tall' || t === 'offset') return ks.map(k => `<div class="grow single"><figure class="rv" style="--a:${ar(k)}">${img(k, p)}</figure></div>`).join('');
    return `<div class="grow">${ks.map(k => `<figure class="rv" style="--a:${ar(k)}">${img(k, p)}</figure>`).join('')}</div>`;
  }
  function caseHTML(p) {
    const i = P.indexOf(p), nx = P[(i + 1) % P.length];
    const meta = p.meta.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');
    let body;
    if (p.posters) {
      body = p.posters.map(o => `<section class="chap"><div class="chap-h"><h2>${esc(o.h)}</h2><p>${esc(o.p)}</p></div>
        <div class="grow"><figure class="rv" style="--a:${ar(o.k)}">${img(o.k, p)}</figure><figure class="rv" style="--a:${ar(o.k)}"><video src="/vid/${o.v}.mp4" poster="/img/${o.s}.webp" muted loop playsinline preload="none" aria-label="${esc(o.h)} poster, motion version"></video></figure></div></section>`).join('');
    } else {
      body = p.chapters.map(c => `<section class="chap"><div class="chap-h"><h2>${esc(c.h)}</h2><p>${esc(c.p)}</p></div>${c.g.map(([t, ...ks]) => grow(t, ks, p)).join('')}</section>`).join('');
    }
    return `<section class="c-head" aria-labelledby="h-case">
        <a class="back" href="/#work" aria-label="Back to all work"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M13 8H3.5M7.5 3.5 3 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>Back</span></a>
        <h1 class="c-title" id="h-case" data-in><small lang="am">${esc(p.am)}</small>${esc(p.name)}</h1>
        <p class="c-line" data-in>${esc(p.line)}</p>
      </section>
      <dl class="c-meta" data-in>${meta}</dl>
      <div class="c-cover"><div class="im" id="cover" style="aspect-ratio:${ar(p.hero || p.cover)}">${img(p.hero || p.cover, p, false)}</div></div>
      <section class="c-about"><h2 class="label">About</h2><p>${esc(p.under)}</p></section>
      ${body}
      <a class="next" href="${workHref(nx.id)}" data-id="${nx.id}" data-fly>
        <div class="chap-h"><h2>Next project</h2><p>${esc(nx.kind)}</p></div>
        <div class="next-in"><span class="next-nm">${esc(nx.name)}</span><div class="im" style="--a:${ar(nx.cover)}">${img(nx.cover, nx)}</div></div></a>`;
  }

  // reveals and videos
  let io;
  function watch(root) {
    io && io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      const el = e.target;
      if (el.tagName === 'VIDEO') { e.isIntersecting ? el.play().catch(() => {}) : el.pause(); return; }
      if (e.isIntersecting) { el.classList.add('in'); io.unobserve(el); }
    }), { rootMargin: '0px 0px -6% 0px' });
    $$('.rv', root).forEach(el => reduce ? el.classList.add('in') : io.observe(el));
    $$('video', root).forEach(v => !reduce && io.observe(v));
  }
  function intro(root, delay = 0) {
    const els = $$('[data-in]', root); if (reduce || !els.length) return;
    gsap.fromTo(els, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .07, delay });
  }

  // ---------- transitions ----------
  const curtain = $('#curtain');
  let flyFrom = null; // {src, rect}
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-fly]'); if (!a || e.metaKey || e.ctrlKey) return;
    const im = a.querySelector('.im img') || null;
    if (im && !reduce) { const r = im.getBoundingClientRect(); if (r.width > 40 && r.bottom > 0 && r.top < innerHeight) flyFrom = { src: im.currentSrc || im.src, rect: r }; }
    else if (a.dataset.peek && !reduce && peek.style.opacity !== '0') { const r = peek.getBoundingClientRect(); if (r.width) flyFrom = { src: peek.firstElementChild.src, rect: r }; }
  }, true);

  async function leave() {
    if (reduce) return;
    await gsap.to(curtain, { opacity: 1, duration: .45, ease: 'power2.inOut' });
  }
  async function enter(view) {
    if (reduce) { curtain.style.opacity = 0; return; }
    const cover = $('#cover', view);
    if (flyFrom && cover) {
      const f = document.createElement('figure'); f.className = 'fly'; f.innerHTML = `<img src="${flyFrom.src}" alt="">`;
      Object.assign(f.style, { left: flyFrom.rect.left + 'px', top: flyFrom.rect.top + 'px', width: flyFrom.rect.width + 'px', height: flyFrom.rect.height + 'px' });
      document.body.appendChild(f); cover.style.visibility = 'hidden';
      const t = cover.getBoundingClientRect();
      gsap.to(curtain, { opacity: 0, duration: .5, delay: .55 });
      intro(view, .5);
      await gsap.to(f, { left: t.left, top: t.top, width: t.width, height: t.height, duration: 1.1, ease: 'expo.inOut' });
      cover.style.visibility = ''; gsap.to(f, { opacity: 0, duration: .35, onComplete: () => f.remove() });
    } else {
      await gsap.to(curtain, { opacity: 0, duration: .6, ease: 'power2.out' });
      intro(view);
    }
    flyFrom = null;
  }

  // ---------- router ----------
  const home = $('#v-home'), cv = $('#v-case'), lost = $('#v-lost');
  const anchors = ['', 'top', 'work', 'info', 'contact', 'main'];
  const descEl = $('meta[name=description]'), baseDesc = descEl?.content || siteConfig.description;
  const baseTitle = document.title || siteConfig.title;
  let current = null, busy = false, first = true;
  const setNav = s => $$('[data-nav]').forEach(a => a.toggleAttribute('aria-current', a.dataset.nav === s));
  const pathCaseId = () => {
    const parts = location.pathname.replace(/\/$/, '').split('/').filter(Boolean);
    return parts[0] === 'work' && parts[1] ? decodeURIComponent(parts[1]) : null;
  };
  async function route() {
    const pathId = pathCaseId();
    const h = decodeURIComponent(location.hash.slice(1));
    const p = byId(pathId) || byId(h);
    const target = p ? 'case:' + p.id : anchors.includes(h) ? 'home' : pathId || h ? 'lost' : 'home';
    if (target === current) { if (target === 'home') { h && h !== 'main' && h !== 'top' ? goTo(document.getElementById(h)) : lenis ? lenis.scrollTo(0) : scrollTo(0, 0); setNav(h); } return; }
    if (busy) return; busy = true;
    const fromCase = current && current.startsWith('case:') ? current.slice(5) : null;
    if (!first) { if (!flyFrom) await leave(); else curtain.style.opacity = 0; }
    home.hidden = target !== 'home'; cv.hidden = !p; lost.hidden = target !== 'lost';
    if (p) {
      cv.innerHTML = caseHTML(p);
      document.title = `${p.name} — ${p.kind}`;
      if (descEl) descEl.content = p.line;
      if (location.pathname !== workHref(p.id)) history.replaceState(null, '', workHref(p.id));
    } else {
      cv.innerHTML = '';
      document.title = target === 'lost' ? `Not found — ${siteConfig.name}` : baseTitle;
      if (descEl) descEl.content = baseDesc;
      if (pathId && target !== 'case:' + pathId) history.replaceState(null, '', '/');
    }
    const view = p ? cv : target === 'lost' ? lost : home;
    toTop(); lenis && lenis.resize();
    let ret = null;
    if (fromCase && target === 'home' && h === 'work') { ret = $(`#grid [data-id="${fromCase}"]`); if (ret && ret.offsetParent) { lenis ? lenis.scrollTo(ret, { offset: -80, immediate: true }) : scrollTo(0, ret.getBoundingClientRect().top + scrollY - 80); } else ret = null; }
    current = target; setNav(p ? 'work' : target === 'home' ? h : '');
    watch(view);
    if (first) { intro(view); const el = target === 'home' && h && !['top', 'main'].includes(h) ? document.getElementById(h) : null; if (el) setTimeout(() => goTo(el), 80); }
    else { $('#main').focus({ preventScroll: true }); await enter(view); const el = !ret && target === 'home' && h && !['top', 'main'].includes(h) ? document.getElementById(h) : null; if (el) goTo(el); }
    if (target === 'home') layoutBoard();
    first = false; busy = false;
    const nowPath = pathCaseId();
    const nowHash = decodeURIComponent(location.hash.slice(1));
    if ((p ? p.id : null) !== nowPath || nowHash !== h) route();
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && current && current.startsWith('case:')) {
      history.pushState(null, '', '/#work');
      route();
    }
  };
  const onPop = () => route();
  const onHash = () => route();
  const onWorkClick = (e: MouseEvent) => {
    const a = (e.target as Element)?.closest('a[href^="/work/"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    history.pushState(null, '', a.getAttribute('href'));
    route();
  };
  const onHomeClick = (e: MouseEvent) => {
    const a = (e.target as Element)?.closest('a[href^="#"], a[href^="/#"]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const h = href.startsWith('/#') ? href.slice(2) : href.slice(1);
    if (!h) return;
    if (location.pathname !== '/' || location.hash.slice(1) !== h) {
      if (location.pathname !== '/' || (location.hash.slice(1) !== h && !e.metaKey)) {
        e.preventDefault();
        history.pushState(null, '', href.startsWith('/') ? href : `/#${h}`);
        route();
        return;
      }
    }
    if (location.hash.slice(1) === h) { e.preventDefault(); route(); }
  };
  window.addEventListener('hashchange', onHash);
  window.addEventListener('popstate', onPop);
  window.addEventListener('keydown', onKey);
  document.addEventListener('click', onWorkClick, true);
  document.addEventListener('click', onHomeClick);
  route();

  return () => {
    clearInterval(clockId);
    ro?.disconnect();
    io?.disconnect();
    lenis?.destroy();
    window.removeEventListener('hashchange', onHash);
    window.removeEventListener('popstate', onPop);
    window.removeEventListener('keydown', onKey);
    document.removeEventListener('click', onWorkClick, true);
    document.removeEventListener('click', onHomeClick);
  };
}

