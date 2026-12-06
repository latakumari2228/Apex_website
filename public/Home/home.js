// Apex Annual Report Vol. 07: home page script (from your file). Your ads, stories and Shark Tank photo are filled in below.
{
// ===== Settings: paste your booking link here =====
const CALENDAR_URL = ""; // e.g. "https://calendly.com/apex/growth-audit"

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero headline: split into words for the stagger
const h1 = $('#h1');
const wrapWords = node => {
  [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
        const s = document.createElement('span'); s.className = 'w'; s.textContent = t; frag.appendChild(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) { n.classList.add('w'); }
  });
};
wrapWords(h1);
$$('.w', h1).forEach((w, i) => w.style.transitionDelay = (i * 0.07) + 's');
requestAnimationFrame(() => setTimeout(() => $('.hero').classList.add('go'), 500));
setTimeout(() => $$('.hero .pm').forEach(m => m.classList.add('in')), 1500);


// Typical-agency orbit: 15 brands
const ring = $('#ring');
ring.innerHTML = Array.from({ length: 15 }, (_, i) => {
  const a = (i / 15) * Math.PI * 2, x = 50 + 41 * Math.cos(a), y = 50 + 41 * Math.sin(a);
  if (i === 4) return `<i class="you" style="left:${x}%;top:${y}%"><span>Your brand</span></i>`;
  const n = i < 4 ? i + 1 : i;
  return `<i style="left:${x}%;top:${y}%"><span><b class="bl">Brand ${n}</b><b class="bs">#${n}</b></span></i>`;
}).join('');

// Apex team ring
const roles = ['Meta strategist', 'Meta ads executive', 'Copywriter', '2 graphic designers', 'Video editor', 'Retention marketer', 'Operations manager', 'PR & influencers'];
const team = $('#team');
let lines = '';
roles.forEach((r, i) => {
  const narrow = innerWidth < 700, a = -Math.PI / 2 + (i / roles.length) * Math.PI * 2, x = 50 + (narrow ? 32 : 41) * Math.cos(a), y = 50 + (narrow ? 41 : 42) * Math.sin(a);
  const el = document.createElement('span');
  el.className = 'role'; el.textContent = r; el.style.left = x + '%'; el.style.top = y + '%';
  el.style.transitionDelay = (0.15 + i * 0.12) + 's';
  team.appendChild(el);
  lines += `<line x1="50%" y1="50%" x2="${x}%" y2="${y}%" stroke="rgba(143,176,255,.35)" stroke-width="1.5" stroke-dasharray="4 5"/>`;
});
$('#links').innerHTML = lines;

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
$$('[data-r], .m, .x, .pan, #mx, .sig, .letter').forEach(el => io.observe(el));

// Count-ups
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, to = +el.dataset.to, pre = el.dataset.pre || '', suf = el.dataset.suf || '';
  cio.unobserve(el);
  if (reduce || to < 10) return;
  const fin = el.textContent;
  const t0 = performance.now(), d = 1400;
  const step = t => { const p = Math.min(1, (t - t0) / d), v = to * (1 - Math.pow(1 - p, 3));
    el.textContent = p < 1 ? pre + Math.round(v) + suf : fin; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), { threshold: 0.6 });
$$('[data-to]').forEach(el => cio.observe(el));

// Matrix <-> cards highlight
$$('.ag').forEach(c => {
  const dot = $(`.dot[data-i="${c.dataset.i}"]`);
  const on = v => { c.classList.toggle('hl', v); dot && dot.classList.toggle('hl', v); };
  c.addEventListener('mouseenter', () => on(true)); c.addEventListener('mouseleave', () => on(false));
});
$$('.dot[data-i]').forEach(d => {
  const c = $(`.ag[data-i="${d.dataset.i}"]`);
  d.addEventListener('mouseenter', () => { d.classList.add('hl'); c.classList.add('hl'); });
  d.addEventListener('mouseleave', () => { d.classList.remove('hl'); c.classList.remove('hl'); });
});

// VSL placeholder
$('#play').addEventListener('click', () => {
  const v = $('#vsl'); v.classList.add('on');
  let p = 0; const bar = $('#vbar'), pct = $('#vpct');
  const t = setInterval(() => { p = Math.min(100, p + 2); bar.style.width = p + '%'; pct.textContent = p + '%';
    if (p === 76) $('#heroBtn').classList.add('nudge'); if (p >= 100) clearInterval(t); }, 70);
});

// Results tabs
const tabs = $$('.tab'), panels = $$('.rp');
const drawChart = box => {
  if (!box) return;
  const svg = $('svg', box), W = box.clientWidth, H = box.clientHeight;
  if (!W) return;
  const a = +box.dataset.a, b = +box.dataset.b, u = box.dataset.u || '', pre = box.dataset.pre || '';
  const pad = { l: 18, r: 70, t: 44, b: 26 }, n = 24;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const p = i / n, e = p * p * (3 - 2 * p), v = a + (b - a) * e;
    return [pad.l + p * (W - pad.l - pad.r), H - pad.b - ((v - a) / (b - a)) * (H - pad.t - pad.b) * 0.92 - 6];
  });
  const d = pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
  const area = d + ` L${pts[n][0].toFixed(1)} ${H - pad.b} L${pad.l} ${H - pad.b} Z`;
  const [sx, sy] = pts[0], [ex, ey] = pts[n];
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `<defs><linearGradient id="ga${box.dataset.l}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#255DC8" stop-opacity=".22"/><stop offset="1" stop-color="#255DC8" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#ga${box.dataset.l})"/>
    <path class="ln" d="${d}" fill="none" stroke="#255DC8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${sx}" cy="${sy}" r="5" fill="#fff" stroke="#98A1B8" stroke-width="2"/>
    <circle cx="${ex}" cy="${ey}" r="7" fill="#255DC8" stroke="#fff" stroke-width="3"/>
    <text x="${sx + 10}" y="${sy - 10}" font-family="JetBrains Mono, monospace" font-size="13" fill="#5B6275">${pre}${a}${u}</text>
    <text x="${ex + 12}" y="${ey + 5}" font-family="JetBrains Mono, monospace" font-size="15" font-weight="500" fill="#255DC8">${pre}${b}${u}</text>`;
  const ln = $('.ln', svg), L = ln.getTotalLength();
  if (!reduce) { ln.style.strokeDasharray = L; ln.style.strokeDashoffset = L; ln.getBoundingClientRect(); ln.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.3,.7,.2,1)'; ln.style.strokeDashoffset = 0; }
};
const showTab = i => {
  tabs.forEach((t, j) => t.setAttribute('aria-selected', j === i));
  panels.forEach((p, j) => p.classList.toggle('on', j === i));
  drawChart($('.chart', panels[i]));
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => { stopAuto(); showTab(i); });
  t.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      stopAuto(); showTab(n); tabs[n].focus(); tabs[n].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  });
});
let auto = null, cur = 0;
const stopAuto = () => { if (auto) { clearInterval(auto); auto = null; } };
const rio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && !auto && !reduce) {
    drawChart($('.rp.on .chart'));
    auto = setInterval(() => { cur = (cur + 1) % 2; showTab(cur); }, 8000);
    rio.disconnect();
  }
}), { threshold: 0.3 });
rio.observe($('#results'));
$('#results').addEventListener('pointerdown', stopAuto);
const cro = new ResizeObserver(() => { const c = $('.rp.on .chart'); if (c) drawChart(c); });
cro.observe($('#results .wrap'));

// Before / after switches
$$('.ba').forEach(g => {
  const btns = $$('button', g), panel = g.closest('.rp');
  btns.forEach(b => b.addEventListener('click', () => {
    stopAuto();
    btns.forEach(x => x.setAttribute('aria-pressed', x === b));
    const after = b.dataset.s === 'a';
    $$('.tile .v[data-a]', panel).forEach(v => { v.textContent = after ? v.dataset.a : v.dataset.b; v.parentElement.classList.toggle('up', after); });
  }));
});

// Revenue slider -> phase
const rev = $('#rev'), out = $('#out'), phBtn = $('#phBtn'), segs = $$('.seg'), pps = $$('.ph-p');
const MAXL = 200; // ₹1L to ₹2 Cr on a log scale
const toL = v => Math.pow(MAXL, v / 1000);
const fmt = l => l >= 100 ? '₹' + (l / 100).toFixed(l >= 1000 ? 0 : 1).replace('.0', '') + ' Cr' : '₹' + (l < 10 ? l.toFixed(1).replace('.0', '') : Math.round(l)) + 'L';
let phase = -1;
const setPhase = p => {
  if (p === phase) return; phase = p;
  segs.forEach((s, i) => s.setAttribute('aria-pressed', i === p));
  pps.forEach((x, i) => { x.classList.remove('on'); if (i === p) { void x.offsetWidth; x.classList.add('on'); $$('.m', x).forEach(m => { m.classList.remove('in'); setTimeout(() => m.classList.add('in'), 60); }); } });
};
const upd = () => {
  const l = toL(+rev.value), f = fmt(l);
  out.innerHTML = f + ' <small>/ month</small>';
  rev.style.setProperty('--p', (rev.value / 10) + '%');
  phBtn.innerHTML = 'Book my audit for a ' + f + ' brand <span class="ar">→</span>';
  setPhase(l < 10 ? 0 : l < 50 ? 1 : 2);
};
rev.addEventListener('input', upd);
const mids = [5, 22, 100];
segs.forEach((s, i) => s.addEventListener('click', () => { rev.value = Math.round(1000 * Math.log(mids[i]) / Math.log(MAXL)); upd(); }));
upd();

// Process: fill line + light steps
const steps = $$('.st'), lf = $('#lf'), stepsBox = $('#steps'), stepN = $('#stepN');
const onScroll = () => {
  const vh = innerHeight;
  const r = stepsBox.getBoundingClientRect();
  const fill = Math.max(0, Math.min(r.height - 16, vh * 0.6 - r.top));
  lf.style.height = fill + 'px';
  let lit = 0;
  steps.forEach((s, i) => { const on = s.getBoundingClientRect().top < vh * 0.62; s.classList.toggle('on', on); if (on) lit = i + 1; });
  stepN.textContent = Math.max(1, lit) + '/6';
  const h = document.documentElement.scrollHeight - vh;
};
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();



// ===== Creative archive =====
// Add your creatives here. src: the image file or link. brand: brand name. note: one line on what it did.
// Stories: video is the client reel that plays in the phone (src is its cover frame, also used for the side previews).
const FEED = [
  { src: '/images/ads/01-burger-bay-irish-track-pants.webp', brand: 'Burger Bay', note: 'Irish Track Pants · Price-drop static' },
  { src: '/images/ads/02-burger-bay-bomber-sets.webp', brand: 'Burger Bay', note: 'Bomber Sets · Sale static' },
  { src: '/images/ads/03-wabi-sabi-zoraida-blazer.webp', brand: 'Wabi Sabi', note: 'Zoraida Blazer · Celebrity look static' },
  { src: '/images/ads/04-burger-bay-rachel-tank.webp', brand: 'Burger Bay', note: 'Rachel Tank · Product launch static' },
  { src: '/images/ads/05-supervintage-winter-collection.webp', brand: 'Supervintage', note: 'Winter Collection · Collection drop' },
  { src: '/images/ads/06-musk-have-satin-kiss-dress.webp', brand: 'Musk Have', note: 'Satin Kiss Dress · Party collection static' },
  { src: '/images/ads/07-foil-collection.webp', brand: '[Brand]', note: 'Foil Collection · Offer static' },
  { src: '/images/ads/08-mids-and-lows-shades.webp', brand: 'Mids & Lows', note: 'These Shades · Product hero' },
  { src: '/images/ads/09-sneakare-shoe-cleaning-kit.webp', brand: 'Sneakare', note: 'Complete Shoe Cleaning Kit · Product explainer' }
];
const STORIES = [
  { src: '/images/stories/01-aureva-jewels-3.jpg', video: '/videos/reels/01-aureva-jewels-3.mp4', brand: 'Aureva Jewels', note: 'Model showcase · Jewellery' },
  { src: '/images/stories/02-versaga-9.jpg', video: '/videos/reels/02-versaga-9.mp4', brand: 'Versaga', note: 'Skit · Fragrance' },
  { src: '/images/stories/03-white-chalk-1.jpg', video: '/videos/reels/03-white-chalk-1.mp4', brand: 'White Chalk', note: 'Lookbook · Fashion' },
  { src: '/images/stories/04-g-6.jpg', video: '/videos/reels/04-g-6.mp4', brand: '[Brand]', note: 'Outfit styling · Fashion' },
  { src: '/images/stories/05-video-2889.jpg', video: '/videos/reels/05-video-2889.mp4', brand: 'Wabi Sabi', note: 'Lookbook · Fashion' },
  { src: '/images/stories/06-video-44569.jpg', video: '/videos/reels/06-video-44569.mp4', brand: 'Laani', note: 'Unboxing · Fashion' },
  { src: '/images/stories/07-video-70091.jpg', video: '/videos/reels/07-video-70091.mp4', brand: '[Brand]', note: 'Lookbook · Fashion' },
  { src: '/images/stories/08-video-94867.jpg', video: '/videos/reels/08-video-94867.mp4', brand: 'Nuuk', note: 'Product demo · Home' },
  { src: '/images/stories/09-video-93978.jpg', video: '/videos/reels/09-video-93978.mp4', brand: '[Brand]', note: 'Street interview · D2C' },
  { src: '/images/stories/10-video-55256.jpg', video: '/videos/reels/10-video-55256.mp4', brand: '[Brand]', note: 'UGC · Lifestyle' }
];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const media = (it, i, kind) => it.src
  ? `<img src="${esc(it.src)}" alt="${esc(it.brand)} ${kind === 9 ? 'story' : 'post'} ad" loading="lazy">`
  : `<div class="ph${kind} g${i % 5}"><span class="pn">${kind === 9 ? '9:16 story' : '1:1 static'} · ${pad(i + 1)}</span><span class="pt">${kind === 9 ? 'Your story ad goes here' : 'Your feed ad goes here'}</span></div>`;

// Feed wall: 3 drifting columns, each list doubled for a seamless loop
const cols = $$('#wall .wcol');
const groups = [[], [], []];
FEED.forEach((it, i) => groups[i % 3].push(i));
cols.forEach((col, c) => {
  const html = groups[c].map(i => `<button class="tile1" type="button" data-i="${i}" aria-label="Open ${esc(FEED[i].brand)} post">${media(FEED[i], i, 1)}<span class="tc"><b>${esc(FEED[i].brand)}</b>${esc(FEED[i].note)}</span></button>`).join('');
  col.innerHTML = html + html.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ');
});
// phones: two rows using all items
if (innerWidth < 700) {
  const half = Math.ceil(FEED.length / 2);
  [FEED.slice(0, half).map((_, k) => k), FEED.slice(half).map((_, k) => k + half)].forEach((ids, c) => {
    const html = ids.map(i => `<button class="tile1" type="button" data-i="${i}" aria-label="Open ${esc(FEED[i].brand)} post">${media(FEED[i], i, 1)}<span class="tc"><b>${esc(FEED[i].brand)}</b>${esc(FEED[i].note)}</span></button>`).join('');
    cols[c].innerHTML = html + html.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ');
  });
}
const wall = $('#wall');
let wallTap = null;
wall.addEventListener('touchstart', () => { wall.classList.add('paused'); clearTimeout(wallTap); wallTap = setTimeout(() => wall.classList.remove('paused'), 2600); }, { passive: true });

// Story player: plays each client reel in the phone, then moves on to the next one
const slidesEl = $('#slides'), barsEl = $('#bars');
const storyMedia = (it, i) => it.video
  ? `<video src="${esc(it.video)}" poster="${esc(it.src)}" muted playsinline preload="none" aria-label="${esc(it.brand)} story ad"></video>`
  : media(it, i, 9);
slidesEl.innerHTML = STORIES.map((it, i) => `<div class="slide" data-i="${i}">${storyMedia(it, i)}</div>`).join('');
barsEl.innerHTML = STORIES.map(() => '<i><b></b></i>').join('');
const slides = $$('.slide', slidesEl), bars = $$('i', barsEl);
const vids = slides.map(x => $('video', x));
const DUR = 4200; // image stories only; a video story runs for the length of its video
let si = 0, sT0 = 0, sLeft = DUR, sRun = false, sRaf = null, sInView = false, sHold = false, sMuted = true;
const peekPrev = $('#stPrevPeek'), peekNext = $('#stNextPeek');
const sndBtn = $('#sSnd');
const lbx = $('#lbx');
const curVid = () => vids[si];
const showStory = i => {
  const old = curVid(); if (old) old.pause();
  si = (i + STORIES.length) % STORIES.length;
  slides.forEach((x, j) => x.classList.toggle('on', j === si));
  bars.forEach((b, j) => { b.classList.toggle('done', j < si); $('b', b).style.width = j < si ? '100%' : '0'; });
  const it = STORIES[si];
  const v = curVid(); if (v) { v.preload = 'auto'; v.muted = sMuted; try { v.currentTime = 0; } catch (e) {} }
  $('#sBrand').textContent = it.brand; $('#sAv').textContent = (it.brand.replace(/[^A-Za-z]/g, '')[0] || 'B').toUpperCase();
  $('#sCount').textContent = pad(si + 1) + ' / ' + pad(STORIES.length); $('#sNote').textContent = it.note;
  const pi = (si - 1 + STORIES.length) % STORIES.length, ni = (si + 1) % STORIES.length;
  peekPrev.innerHTML = media(STORIES[pi], pi, 9); peekNext.innerHTML = media(STORIES[ni], ni, 9);
  if (vids[ni]) vids[ni].preload = 'metadata';
  sLeft = DUR; sT0 = performance.now();
};
const tick = t => {
  if (!sRun) return;
  const v = curVid();
  if (v) {
    if (v.duration) $('b', bars[si]).style.width = (v.currentTime / v.duration * 100) + '%';
  } else {
    const el = DUR - sLeft + (t - sT0), p = Math.min(1, el / DUR);
    $('b', bars[si]).style.width = (p * 100) + '%';
    if (p >= 1) showStory(si + 1);
  }
  sRaf = requestAnimationFrame(tick);
};
const play = () => {
  if (sRun || !sInView || sHold || lbx.classList.contains('on')) return;
  if (reduce && sMuted) return; // reduced motion: plays only after the sound button is pressed
  sRun = true; sT0 = performance.now();
  const v = curVid(); if (v) v.play().catch(() => {});
  sRaf = requestAnimationFrame(tick);
};
const pause = () => {
  if (!sRun) return; sRun = false; cancelAnimationFrame(sRaf);
  const v = curVid(); if (v) v.pause();
  sLeft = Math.max(0, sLeft - (performance.now() - sT0));
};
const go = d => { pause(); showStory(si + d); play(); };
vids.forEach((v, j) => v && v.addEventListener('ended', () => { if (j === si) go(1); }));
$('.tap.l').addEventListener('click', () => go(-1)); $('.tap.r').addEventListener('click', () => go(1));
peekPrev.addEventListener('click', () => go(-1)); peekNext.addEventListener('click', () => go(1));
sndBtn.addEventListener('click', e => {
  e.stopPropagation();
  sMuted = !sMuted; const v = curVid(); if (v) v.muted = sMuted;
  sndBtn.classList.toggle('on', !sMuted);
  sndBtn.setAttribute('aria-label', sMuted ? 'Turn sound on' : 'Turn sound off');
  sndBtn.setAttribute('aria-pressed', String(!sMuted));
  sHold = false; play();
});
const phone = $('#phone');
phone.addEventListener('pointerdown', e => { if (!e.target.closest('.tap, .snd')) { sHold = true; pause(); } });
addEventListener('pointerup', () => { if (sHold) { sHold = false; play(); } });
phone.addEventListener('mouseenter', () => { sHold = true; pause(); });
phone.addEventListener('mouseleave', () => { sHold = false; play(); });
phone.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
showStory(0);
new IntersectionObserver(es => es.forEach(e => { sInView = e.isIntersecting; sInView ? play() : pause(); }), { threshold: 0.35 }).observe(phone);

// Lightbox for feed posts (click) and stories (double-click / long view)
const lxMedia = $('#lxMedia'), lxCap = $('#lxCap');
let lxList = FEED, lxKind = 1, lxI = 0, lxFrom = null;
const lxShow = i => {
  lxI = (i + lxList.length) % lxList.length; const it = lxList[lxI];
  lxMedia.className = 'lx-m r' + lxKind; lxMedia.innerHTML = lxKind === 9 && it.video ? `<video src="${esc(it.video)}" poster="${esc(it.src)}" controls autoplay playsinline></video>` : media(it, lxI, lxKind);
  lxCap.innerHTML = `<b>${esc(it.brand)}</b> · ${esc(it.note)}`;
};
const lxOpen = (list, kind, i) => { lxFrom = document.activeElement; lxList = list; lxKind = kind; lxShow(i); lbx.classList.add('on'); pause(); $('#lxClose').focus(); };
const lxCloseF = () => { lbx.classList.remove('on'); lxMedia.innerHTML = ''; lxFrom && lxFrom.focus(); play(); };
wall.addEventListener('click', e => { const t = e.target.closest('.tile1'); if (t) lxOpen(FEED, 1, +t.dataset.i); });
phone.addEventListener('dblclick', () => lxOpen(STORIES, 9, si));
$('#lxClose').addEventListener('click', lxCloseF);
$('#lxPrev').addEventListener('click', () => lxShow(lxI - 1)); $('#lxNext').addEventListener('click', () => lxShow(lxI + 1));
lbx.addEventListener('click', e => { if (e.target === lbx) lxCloseF(); });
addEventListener('keydown', e => { if (!lbx.classList.contains('on')) return; if (e.key === 'Escape') lxCloseF(); if (e.key === 'ArrowRight') lxShow(lxI + 1); if (e.key === 'ArrowLeft') lxShow(lxI - 1); });


// ===== Shark Tank photos: add 3 photos per brand (file or link). Leave '' to show a placeholder.
const SHARK_PHOTOS = {
  0: ['', '', '/images/shark-tank/market-img1.webp'], // Burger Bay: pitch, handshake, deal
  1: ['', '', '']  // Sneakare: pitch, handshake, deal
};
$$('.pol .shot').forEach(el => {
  const [k, j] = el.dataset.shot.split('-').map(Number);
  const src = (SHARK_PHOTOS[k] || [])[j];
  const nm = k === 0 ? 'Burger Bay' : 'Sneakare';
  el.innerHTML = src ? `<img src="${esc(src)}" alt="${nm} on Shark Tank India" loading="lazy">` : `Photo: ${nm}<br>on Shark Tank India`;
});
$$('.tank-card').forEach(c => io.observe(c));

// Revenue tracker that travels with the scroll
const tIds = ['top','behind','portfolio','sharks','creatives','market','why','results','phases','process','questions','fit','founder','book-section'];
const tVals = [2, 2.2, 2.6, 2.75, 2.9, 1.6, 3.5, 12, 24, 42, 58, 72, 88, 110];
const tCaps = ["Day 0. Same ads as everyone.", "Reading the fine print.", "Checking who's winning.", "Sharks took a bite.", "Better ads, finally.", "Agency #3. Still flat.", "Found a team that cares.", "First real scale.", "Phase 2 problems. Good problems.", "Systems in place.", "Doubts, handled.", "Fit confirmed.", "Almost there.", "Your real curve gets built on the call."];
const trk = $('#trk'), trkV = $('#trkV'), trkC = $('#trkC'), trkPh = $('#trkPh'), trkP = $('#trkP'), trkA = $('#trkA'), trkM = $('#trkM');
let tTops = [], tSamples = [], lastPh = 'Phase 1', lastCap = '';
const N = 90;
const valAt = y => {
  let i = 0; while (i < tTops.length - 1 && y >= tTops[i + 1]) i++;
  if (i === tTops.length - 1) return [tVals[i], i];
  const t = Math.max(0, Math.min(1, (y - tTops[i]) / (tTops[i + 1] - tTops[i]))), e = t * t * (3 - 2 * t);
  return [tVals[i] + (tVals[i + 1] - tVals[i]) * e, i];
};
const fmtR = v => v >= 99.5 ? '₹' + (v / 100).toFixed(1).replace('.0', '') + ' Cr' : v < 10 ? '₹' + v.toFixed(1).replace('.0', '') + 'L' : '₹' + Math.round(v) + 'L';
const yOf = v => 50 - (Math.log(v / 1.4) / Math.log(115 / 1.4)) * 44;
const measure = () => {
  tTops = tIds.map(id => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + scrollY : 0; });
  const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  tSamples = Array.from({ length: N + 1 }, (_, i) => valAt((i / N) * maxS + innerHeight * 0.45)[0]);
};
const tUpd = () => {
  if (!tTops.length) measure();
  const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const [v, i] = valAt(scrollY + innerHeight * 0.45);
  const f = fmtR(v);
  trkV.textContent = f; trkM.textContent = f + '/mo ' + (i === 5 ? '↓' : '↑'); $('#trkMPh').textContent = v < 10 ? 'Phase 1' : v < 50 ? 'Phase 2' : 'Phase 3';
  if (tCaps[i] !== lastCap) { lastCap = tCaps[i]; trkC.textContent = lastCap; }
  const ph = v < 10 ? 'Phase 1' : v < 50 ? 'Phase 2' : 'Phase 3';
  if (ph !== lastPh) { lastPh = ph; trkPh.textContent = ph; [trk, $('.trkm')].forEach(x => { x.classList.add('bump'); setTimeout(() => x.classList.remove('bump'), 700); }); }
  const k = Math.min(N, Math.max(1, Math.round((scrollY / maxS) * N)));
  const pts = tSamples.slice(0, k + 1).map((sv, j) => [(j / N) * 200, yOf(j === k ? v : sv)]);
  const d = pts.map((q, j) => (j ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
  trkP.setAttribute('d', d); $('#trkMP').setAttribute('d', d);
  trkA.setAttribute('d', d + ` L${pts[pts.length - 1][0].toFixed(1)} 54 L0 54 Z`);
  trk.classList.toggle('on', scrollY > innerHeight * 0.5); $('#trkPill').classList.toggle('on', scrollY > innerHeight * 0.55);
};
new ResizeObserver(() => { measure(); tUpd(); }).observe(document.body);
addEventListener('scroll', tUpd, { passive: true });
measure(); tUpd();

// Q&A accordion + search
const qas = $$('.qa');
const toggleQa = (qa, force) => {
  const open = force !== undefined ? force : !qa.classList.contains('open');
  qa.classList.toggle('open', open); $('.q', qa).setAttribute('aria-expanded', open);
  if (open) $$('.m, .x', qa).forEach(m => setTimeout(() => m.classList.add('in'), 200));
};
qas.forEach(qa => $('.q', qa).addEventListener('click', () => toggleQa(qa)));
const q = $('#q');
q.addEventListener('input', () => {
  const t = q.value.trim().toLowerCase(); let shown = 0;
  qas.forEach(qa => { const hit = !t || qa.textContent.toLowerCase().includes(t); qa.style.display = hit ? '' : 'none'; if (hit) shown++; if (t && hit) toggleQa(qa, true); });
  $('#none').style.display = shown ? 'none' : 'block';
});
$$('.chip').forEach(c => c.addEventListener('click', () => {
  q.value = ''; q.dispatchEvent(new Event('input'));
  const qa = qas[+c.dataset.go]; qas.forEach(x => toggleQa(x, x === qa));
  qa.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
}));
addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== q && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); q.scrollIntoView({ block: 'center' }); }
});

// Fit check
const fits = $$('.fit input'), meter = $('#meter'), fitmsg = $('#fitmsg'), fitbtn = $('#fitbtn');
const msgs = ["Tick what's true. We'll wait.", "Promising. Keep going.", "Promising. Let's talk anyway.", "Very likely a fit.", "You're exactly who we built this for."];
fits.forEach(f => f.addEventListener('change', () => {
  const n = fits.filter(x => x.checked).length;
  meter.style.width = (n / 4 * 100) + '%'; fitmsg.textContent = msgs[n];
  fitbtn.classList.toggle('show', n >= 3);
}));

// Calendar skeleton (illustrative only)
$('#calgr').innerHTML = Array.from({ length: 28 }, (_, i) => `<i class="${[3, 4, 9, 11, 16, 18, 23].includes(i) ? 'o' : ''}"></i>`).join('');

// Booking modal
const modal = $('#modal'), calLink = $('#calLink');
if (CALENDAR_URL) calLink.href = CALENDAR_URL; else calLink.removeAttribute('target');
let lastFocus = null;
const openM = () => { lastFocus = document.activeElement; modal.classList.add('on'); $('#mclose').focus(); };
const closeM = () => { modal.classList.remove('on'); lastFocus && lastFocus.focus(); };
$$('.book').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openM(); }));
$('#mclose').addEventListener('click', closeM);
modal.addEventListener('click', e => { if (e.target === modal) closeM(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) closeM(); });
calLink.addEventListener('click', e => { if (!CALENDAR_URL) e.preventDefault(); });

// Mobile sticky bar: after the hero button scrolls away, hidden near the final CTA
const sticky = $('#sticky'), heroBtn = $('#heroBtn');
const visBtns = new Set();
const stickyUpd = () => {
  const heroGone = heroBtn.getBoundingClientRect().bottom < 0;
  sticky.classList.toggle('on', heroGone && visBtns.size === 0 && !document.body.classList.contains('skim-swap'));
};
const bio = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? visBtns.add(e.target) : visBtns.delete(e.target)); stickyUpd(); }, { threshold: 0.4 });
$$('.btn.book').forEach(b => { if (!b.closest('#sticky, .top, #modal')) bio.observe(b); });
addEventListener('scroll', stickyUpd, { passive: true }); stickyUpd();

// Idle toast, once
let idleT = null, toasted = false;
const resetIdle = () => { if (toasted) return; clearTimeout(idleT); idleT = setTimeout(() => {
  if (modal.classList.contains('on')) return;
  toasted = true; const t = $('#toast'); t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 4200); }, 12000); };
['scroll', 'pointermove', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, resetIdle, { passive: true }));
resetIdle();

// Tab-away title
const title0 = document.title;
document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Come back. Your ROAS misses you.' : title0; });
}


// ===== Site navigation: phone menu (added) =====
(function () {
  var nav = document.querySelector('.hnav');
  var btn = nav && nav.querySelector('.site-burger');
  if (!btn) return;
  function set(on) {
    nav.classList.toggle('menu-on', on);
    btn.setAttribute('aria-expanded', String(on));
    btn.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); set(!nav.classList.contains('menu-on')); });
  nav.querySelectorAll('[data-close]').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
