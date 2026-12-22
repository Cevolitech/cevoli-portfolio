/* =====================================================================
   MICHAEL CEVOLI — APP
   Presentation and behaviour. Content lives in content.js.
   No build step, no dependencies.
   ===================================================================== */
{
const C = window.SITE_CONTENT;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const has = v => Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim());
const pad = n => String(n).padStart(2, '0');
const wait = ms => new Promise(r => setTimeout(r, ms));
const mkStore = s => ({ get(k) { try { return s().getItem(k) } catch (e) { return null } }, set(k, v) { try { s().setItem(k, v) } catch (e) {} } });
const LS = mkStore(() => localStorage), SS = mkStore(() => sessionStorage);
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const TOUCH = matchMedia('(hover: none)').matches;
const SMALL = () => innerWidth <= 820 || innerWidth / innerHeight < 0.8;
if (TOUCH) document.documentElement.classList.add('touch');

let drafts = SS.get('mc-drafts') === '1';
const vis = x => x && (x.status !== 'draft' || drafts);
const projects = () => C.projects.filter(vis);
const videos = () => C.videos.filter(vis).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
const draftTag = x => x.status === 'draft' ? '<span class="draftb">DRAFT</span>' : '';
const conceptTag = x => x.concept ? '<span class="draftb concept">CONCEPT WORK</span>' : '';
const MENU = C.menu;
const idxOf = id => MENU.findIndex(m => m.id === id);
const P = C.person;

/* ---------------- toast ---------------- */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 3200); }

/* ---------------- analytics (optional) ---------------- */
function track(name, props = {}) {
  try {
    const a = C.analytics;
    if (a.provider === 'plausible' && window.plausible) window.plausible(name, { props });
    else if (a.provider === 'ga4' && window.gtag) window.gtag('event', name.toLowerCase().replace(/\W+/g, '_'), props);
  } catch (e) {}
}
(function loadAnalytics() {
  const a = C.analytics || {};
  if (!a.id) return;
  const s = document.createElement('script');
  if (a.provider === 'plausible') {
    s.defer = true; s.dataset.domain = a.id; s.src = 'https://plausible.io/js/script.js';
    window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments) };
  } else if (a.provider === 'ga4') {
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(a.id);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments) };
    gtag('js', new Date()); gtag('config', a.id, { anonymize_ip: true });
  } else return;
  document.head.append(s);
})();
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]'); if (!a) return;
  if (a.dataset.track) track(a.dataset.track);
  if (/^https?:/.test(a.href) && a.host !== location.host) track('Outbound Link', { url: a.href });
  if (a.href.startsWith('mailto:')) track('Contact Click', { via: 'email link' });
});

/* =====================================================================
   SOUND — all synthesized in the browser (original, no files)
   ===================================================================== */
/* Background music — YouTube's official embed, shown in a visible mini window.
   Created only after the visitor turns sound on (a click), never autoplayed on load. */
const Music = {
  id: (String(C.music?.youtube || '').match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([\w-]{11})/) || [])[1] || '',
  frame: null, paused: false,
  cmd(func, args = []) { try { this.frame?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*') } catch (e) {} },
  start() {
    if (!this.id || this.frame) return;
    const box = document.getElementById('bgm');
    const f = document.createElement('iframe');
    const q = new URLSearchParams({ autoplay: '1', loop: '1', playlist: this.id, enablejsapi: '1', playsinline: '1', rel: '0', modestbranding: '1' });
    if (/^https?:/.test(location.origin)) q.set('origin', location.origin);
    f.src = `https://www.youtube-nocookie.com/embed/${this.id}?${q}`;
    f.title = 'Background music player'; f.allow = 'autoplay; encrypted-media'; f.referrerPolicy = 'strict-origin-when-cross-origin';
    const vol = () => { this.cmd('setVolume', [this.vol()]); if (this.muted) this.cmd('mute'); if (this.paused) this.cmd('pauseVideo') };
    f.addEventListener('load', () => { vol(); setTimeout(vol, 800); setTimeout(vol, 2000) });
    document.getElementById('bgmP').append(f); this.frame = f;
    document.getElementById('bgmT').textContent = C.music.title || '';
    document.getElementById('bgmL').href = `https://www.youtube.com/watch?v=${this.id}`;
    document.getElementById('bgmVol').value = this.vol(); this.setMute(this.muted);
    box.style.animation = ''; box.hidden = false; document.body.classList.add('bgm');
    track('Music', { state: 'on' });
  },
  vol() { const v = +(LS.get('mc-vol') ?? (C.music.volume ?? 35)); return Math.max(0, Math.min(100, isNaN(v) ? 35 : v)) },
  muted: LS.get('mc-mute') === '1',
  setVol(v) { LS.set('mc-vol', String(v)); this.cmd('setVolume', [v]); if (v > 0 && this.muted) this.setMute(false) },
  setMute(m) { this.muted = m; LS.set('mc-mute', m ? '1' : '0'); this.cmd(m ? 'mute' : 'unMute'); const b = document.getElementById('bgmMute'); b.setAttribute('aria-pressed', m); b.setAttribute('aria-label', m ? 'Unmute music' : 'Mute music'); document.getElementById('bgmMuteX').setAttribute('opacity', m ? '1' : '0') },
  stop() { this.paused = false; if (!this.frame) return; this.frame.remove(); this.frame = null; document.getElementById('bgm').hidden = true; document.body.classList.remove('bgm') },
  duck(on) {
    if (!this.frame) return;
    if (on && !this.paused) { this.paused = true; this.cmd('pauseVideo') }
    else if (!on && this.paused) { this.paused = false; this.cmd('playVideo') } // only resume what we paused
  },
};

const Snd = {
  on: LS.get('mc-sound') === '1', ctx: null, amb: null, ducked: false,
  init() {
    if (this.ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    try { this.ctx = new AC() } catch (e) { return false }
    this.master = this.ctx.createGain(); this.master.gain.value = .55; this.master.connect(this.ctx.destination);
    const len = this.ctx.sampleRate * 2, buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0; for (let i = 0; i < len; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5 }
    this.noise = buf; return true;
  },
  tone(f, dur, type, g, f2) {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), v = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0001, t + dur + .04);
    o.connect(v).connect(this.master); o.start(t); o.stop(t + dur + .06);
  },
  nav() { this.tone(1500, .035, 'square', .018, 1900) },
  select() { this.tone(660, .07, 'triangle', .07, 880); setTimeout(() => this.tone(990, .12, 'triangle', .055, 1320), 65) },
  back() { this.tone(700, .09, 'triangle', .05, 420) },
  whoosh() {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime, s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = this.noise; f.type = 'bandpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(3200, t + .35);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.22, t + .08); g.gain.exponentialRampToValueAtTime(.0001, t + .45);
    s.connect(f).connect(g).connect(this.master); s.start(t); s.stop(t + .5);
  },
  ambStart() {
    if (this.amb || !this.ctx) return;
    const c = this.ctx, out = c.createGain(); out.gain.value = 0; out.connect(this.master);
    const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320;
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .07; lg.gain.value = 160; lfo.connect(lg).connect(lp.frequency);
    const ng = c.createGain(); ng.gain.value = .5; s.connect(lp).connect(ng).connect(out);
    const oscs = [110, 164.81, 246.94, 329.63].map((f, i) => {
      const o = c.createOscillator(), g = c.createGain(), tr = c.createOscillator(), tg = c.createGain();
      o.type = 'sine'; o.frequency.value = f; g.gain.value = .035 / (i + 1.4);
      tr.frequency.value = .05 + i * .03; tg.gain.value = .02 / (i + 1.4); tr.connect(tg).connect(g.gain);
      o.connect(g).connect(out); o.start(); tr.start(); return [o, tr];
    });
    s.start(); lfo.start();
    out.gain.linearRampToValueAtTime(this.ducked ? 0 : .5, c.currentTime + 2.5);
    this.amb = { out, stop: () => { try { s.stop(); lfo.stop(); oscs.forEach(p => p.forEach(o => o.stop())) } catch (e) {} out.disconnect() } };
  },
  ambStop() { if (!this.amb) return; const a = this.amb; this.amb = null; a.out.gain.linearRampToValueAtTime(0, this.ctx.currentTime + .4); setTimeout(a.stop, 450) },
  duck(on) { this.ducked = on; if (this.amb) this.amb.out.gain.linearRampToValueAtTime(on ? 0 : .5, this.ctx.currentTime + .4); Music.duck(on) },
  bed() { if (Music.id) Music.start(); else this.ambStart() },
  bedStop() { Music.stop(); this.ambStop() },
  set(on) {
    this.on = on; LS.set('mc-sound', on ? '1' : '0');
    const b = $('#sndBtn'); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Sound on. Turn sound off' : 'Sound off. Turn sound on');
    $('#sndWave').setAttribute('opacity', on ? '1' : '.25');
    if (on) { if (this.init()) { this.ctx.resume?.(); this.select() } this.bed() } else this.bedStop();
  },
};
$('#sndBtn').addEventListener('click', () => Snd.set(!Snd.on));
$('#bgmX').addEventListener('click', () => Snd.set(false));
$('#bgmVol').addEventListener('input', e => Music.setVol(+e.target.value));
/* Movable music window: drag the header (mouse or touch) or focus the grip and use arrow keys. Position is remembered. */
{
  const box = $('#bgm'), hd = $('#bgmH'), grip = $('#bgmGrip');
  // positions use the box's on-screen rectangle, because phones show it scaled down (CSS transform)
  const R = () => box.getBoundingClientRect();
  const clamp = (x, y) => { const r = R(); return [Math.max(4, Math.min(innerWidth - r.width - 4, x)), Math.max(4, Math.min(innerHeight - r.height - 4, y))] };
  // play the entrance animation once per opening, so ending a drag doesn't replay it
  box.addEventListener('animationend', () => box.style.animation = 'none');
  const place = (x, y, save) => { [x, y] = clamp(x, y); box.classList.add('moved'); Object.assign(box.style, { left: x + 'px', top: y + 'px', right: 'auto', bottom: 'auto' }); if (save) LS.set('mc-bgm-pos', JSON.stringify([x / innerWidth, y / innerHeight])) };
  const reset = () => { box.classList.remove('moved'); box.style.left = box.style.top = box.style.right = box.style.bottom = ''; LS.set('mc-bgm-pos', '') };
  const restore = () => { try { const p = JSON.parse(LS.get('mc-bgm-pos') || 'null'); if (p) place(p[0] * innerWidth, p[1] * innerHeight) } catch (e) {} };
  new MutationObserver(() => { if (!box.hidden) requestAnimationFrame(restore) }).observe(box, { attributes: true, attributeFilter: ['hidden'] });
  addEventListener('resize', () => { if (!box.hidden && box.style.left) { const r = R(); place(r.left, r.top) } });
  let dx = 0, dy = 0, id = null;
  hd.addEventListener('pointerdown', e => {
    if (e.target.closest('#bgmX')) return;
    const r = R(); dx = e.clientX - r.left; dy = e.clientY - r.top; id = e.pointerId;
    box.style.animation = 'none'; place(r.left, r.top);
    hd.setPointerCapture(id); box.classList.add('drag'); e.preventDefault();
  });
  hd.addEventListener('pointermove', e => { if (e.pointerId === id) place(e.clientX - dx, e.clientY - dy) });
  const end = e => { if (e.pointerId !== id) return; id = null; box.classList.remove('drag'); const r = R(); place(r.left, r.top, true) };
  hd.addEventListener('pointerup', end); hd.addEventListener('pointercancel', end);
  hd.addEventListener('dblclick', e => { if (!e.target.closest('#bgmX')) reset() });
  grip.addEventListener('keydown', e => {
    const s = e.shiftKey ? 60 : 20, d = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key];
    if (e.key === 'Home') { e.preventDefault(); reset(); return }
    if (!d) return; e.preventDefault(); e.stopPropagation();
    const r = R(); place(r.left + d[0], r.top + d[1], true);
  });
}
$('#bgmMute').addEventListener('click', () => Music.setMute(!Music.muted));
// phones: mute sits in the header and the volume row is dropped (hardware buttons set volume)
if (TOUCH) $('#bgmH').insertBefore($('#bgmMute'), $('#bgmX'));
// Browsers only allow audio after a user gesture: restore a remembered "on" at the first interaction.
if (Snd.on) { $('#sndBtn').setAttribute('aria-pressed', 'true'); $('#sndWave').setAttribute('opacity', '1'); addEventListener('pointerdown', function f() { removeEventListener('pointerdown', f); if (Snd.on) { if (Snd.init()) Snd.ctx.resume?.(); Snd.bed() } }, { once: true }) }

/* =====================================================================
   BACKGROUND — underwater caustics, light, particles
   ===================================================================== */
const BG = (() => {
  const c = $('#bg'), x = c.getContext('2d', { alpha: false });
  const lite = SMALL() || (navigator.hardwareConcurrency || 8) <= 4;
  const OW = lite ? 96 : 160, OH = lite ? 54 : 90;
  const off = document.createElement('canvas'); off.width = OW; off.height = OH;
  const ox = off.getContext('2d'), img = ox.createImageData(OW, OH);
  let W = 0, H = 0, grad, parts = [], mx = 0, my = 0, tx = 0, ty = 0, pulse = 0, running = false, last = 0, raf;
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, lite ? 1 : 1.5);
    W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    grad = x.createLinearGradient(0, 0, W * .25, H);
    grad.addColorStop(0, '#13a0ff'); grad.addColorStop(.38, '#0047ff'); grad.addColorStop(.78, '#0015b8'); grad.addColorStop(1, '#000d42');
    const n = lite ? 26 : 64;
    parts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.2 + .5, s: Math.random() * .35 + .08, z: Math.random(), p: Math.random() * 6 }));
  }
  function caustics(t) {
    const d = img.data; let i = 0;
    for (let y = 0; y < OH; y++) {
      const v = y / OH * 4.2, fade = 1 - y / OH * .75;
      for (let xx = 0; xx < OW; xx++) {
        const u = xx / OW * 7;
        const a = Math.sin(u * 1.7 + t * .55) + Math.sin(v * 2.3 - t * .45) + Math.sin((u + v) * 1.25 + t * .37) + Math.sin(Math.hypot(u - 3.5, v - 2) * 2.1 - t * .7);
        let k = 1 - Math.min(1, Math.abs(a) * .8); k = k * k * k * k;
        const al = k * 255 * fade * (.55 + pulse * .45);
        d[i++] = 170; d[i++] = 250; d[i++] = 255; d[i++] = al;
      }
    }
    ox.putImageData(img, 0, 0);
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < (lite ? 50 : 33)) return; last = now;
    const calm = RM.matches, sp = calm ? .45 : 1; // calm mode: same scene, slower, no cursor parallax
    const t = now / 1000 * sp;
    tx += ((calm ? 0 : mx) - tx) * .05; ty += ((calm ? 0 : my) - ty) * .05; pulse *= .94;
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.fillStyle = grad; x.fillRect(0, 0, W, H);
    caustics(t);
    x.globalCompositeOperation = 'screen'; x.imageSmoothingEnabled = true; x.globalAlpha = .5;
    x.drawImage(off, -40 + tx * 18, -40 + ty * 12, W + 80, H + 80);
    // light shafts
    x.globalAlpha = 1;
    for (let k = 0; k < 4; k++) {
      const sx = W * (.2 + k * .22) + Math.sin(t * .18 + k * 1.7) * 60 + tx * 30;
      const g = x.createLinearGradient(sx, 0, sx - W * .25, H);
      g.addColorStop(0, 'rgba(200,255,255,.10)'); g.addColorStop(1, 'rgba(200,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(sx - 40, 0); x.lineTo(sx + 50 + k * 10, 0); x.lineTo(sx - W * .25 + 140, H); x.lineTo(sx - W * .25 - 60, H); x.fill();
    }
    // particles
    for (const p of parts) {
      p.y -= p.s * (1 + p.z) * sp; p.x += Math.sin(t * .8 + p.p) * .25 * sp;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W }
      x.globalAlpha = .25 + p.z * .5; x.fillStyle = p.z > .7 ? '#ffffff' : '#9ffcff';
      x.beginPath(); x.arc(p.x + tx * p.z * 26, p.y + ty * p.z * 16, p.r, 0, 6.283); x.fill();
    }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }
  function start() { if (running || document.hidden) return; running = true; raf = requestAnimationFrame(frame) }
  function stop() { running = false; cancelAnimationFrame(raf) }
  addEventListener('resize', size);
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; parallax() }, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : !document.body.classList.contains('classic') && start());
  size();
  return { start, stop, pulse() { pulse = 1 }, get mx() { return tx }, get my() { return ty } };
})();

// cursor parallax on DOM layers
const por = $('#por'), vword = $('.vword'), shardsEl = $('#shards');
por.style.setProperty('--pi', `url("${C.person.portrait}")`);
$('#porImg').src = C.person.portrait; $('#porImg').alt = C.person.portraitAlt;
let pxRaf;
function parallax() {
  if (RM.matches || pxRaf) return;
  pxRaf = requestAnimationFrame(() => {
    pxRaf = 0; const mx = BG.mx, my = BG.my;
    por.style.translate = `${mx * -22}px ${my * -14}px`;
    vword.style.translate = `${mx * 10}px 0`;
    shardsEl.style.translate = `${mx * -40}px ${my * -26}px`;
  });
}
// floating geometric fragments
shardsEl.innerHTML = Array.from({ length: SMALL() ? 6 : 11 }, (_, i) => {
  const cols = ['var(--pink)', 'var(--cyan)', 'var(--white)', 'var(--red)', 'var(--pink)'];
  const l = 4 + Math.random() * 40, tp = 8 + Math.random() * 80;
  return `<i class="shard" style="left:${l}vw;top:${tp}vh;--s:${10 + Math.random() * 26}px;--c:${cols[i % 5]};--d:${5 + Math.random() * 6}s;--dx:${(Math.random() - .5) * 60}px;--dy:${(Math.random() - .5) * 60}px;--r:${(Math.random() - .5) * 120}deg"></i>`;
}).join('');

/* =====================================================================
   HOME MENU
   ===================================================================== */
const OFF = [0, 1.5, .5, 2.3, 1.1, 2.9, 1.6, 3.5, 2.2];
const list = $('#menu-list');
list.innerHTML = MENU.map((m, i) => `<li style="--x:${OFF[i % OFF.length]}em;--i:${i}"><a class="mi" href="#${m.id}" data-i="${i}" id="mi-${m.id}"><span class="mn" aria-hidden="true">${pad(i + 1)}</span><span class="ml">${esc(m.label.toUpperCase())}</span></a></li>`).join('');
const items = $$('.mi', list);
let active = 0;

function setActive(i, opts = {}) {
  i = (i + MENU.length) % MENU.length;
  if (i === active && !opts.force) return;
  active = i;
  items.forEach((a, k) => { a.parentElement.classList.toggle('on', k === i); a.tabIndex = k === i ? 0 : -1 });
  if (!opts.silent) { Snd.nav(); BG.pulse() }
  renderPreview(MENU[i]);
  if (opts.focus) items[i].focus({ preventScroll: true });
}

function renderPreview(m) {
  const pv = $('#pv'); const ps = projects(), vs = videos();
  let body = '';
  switch (m.id) {
    case 'profile': body = `<div class="big">${esc(P.firstName.toUpperCase())} <em>${esc(P.lastName.toUpperCase())}</em></div>
      <div class="row"><b>Based in</b><span>${esc(P.location)}</span></div>
      <div class="row"><b>Education</b><span>${esc(C.profile.education[0]?.school || '')}</span></div>
      <div class="row"><b>Founder</b><span>NNMH Foundation</span></div>
      <div class="chips">${P.disciplines.map(d => `<span class="chip">${esc(d)}</span>`).join('')}</div>`; break;
    case 'experience': body = C.experience.map(e => `<div class="row"><b>${esc(e.short)}</b><span>${esc(e.dates.replace(/[A-Za-z]+ /g, ''))}</span></div>`).join(''); break;
    case 'portfolio': body = `<div class="big">${ps.length} <em>PROJECTS</em></div>${ps.slice(0, 4).map(p => `<div class="row"><b>${esc(p.title)}</b><span>${esc(p.date)}</span></div>`).join('')}`; break;
    case 'videos': body = vs.length ? `<div class="big">${vs.length} <em>${vs.length === 1 ? 'VIDEO' : 'VIDEOS'}</em></div>${vs.slice(0, 3).map(v => `<div class="row"><b>${esc(v.title)}</b><span>${esc(v.aspect)}</span></div>`).join('')}` : `<div class="big">REEL <em>IN THE EDIT</em></div><p style="margin:8px 0 0">New video work is being cut for this gallery.</p>`; break;
    case 'skills': body = C.skills.map(s => `<div class="row"><b>${esc(s.name)}</b><span>${s.items.length} abilities</span></div>`).join('') + `<div class="row"><b>Certifications</b><span>${C.certifications.length}</span></div>`; break;
    case 'results': body = C.results.filter(r => r.kind === 'marketing').slice(0, 2).map(r => `<div class="big">${esc(r.prefix)}<span data-count="${r.value}">${r.value.toLocaleString('en-US')}</span>${esc(r.suffix)}</div><div class="row"><b>${esc(r.label)}</b><span>${esc(r.sub)}</span></div>`).join(''); break;
    case 'foundation': body = `${C.foundation.logo ? `<img src="${esc(C.foundation.logo)}" alt="" style="background:#fff;padding:8px 10px;margin-bottom:10px;width:100%;height:auto">` : ''}<div class="big">SINCE <em>${esc(C.foundation.founded)}</em></div><p style="margin:8px 0 0">${esc(C.foundation.name)} — ${esc(C.foundation.role)}.</p>`; break;
    case 'resume': body = `<div class="row"><b>Latest role</b><span>${esc(C.experience[0].short)}</span></div><div class="row"><b>Education</b><span>Fairfield University</span></div><div class="row"><b>Certifications</b><span>${C.certifications.length}</span></div>`; break;
    case 'contact': body = `<div class="row"><b>Email</b><span>${esc(P.email)}</span></div><div class="row"><b>Location</b><span>${esc(P.locationLong)}</span></div>`; break;
  }
  pv.innerHTML = `<span class="pk">${pad(idxOf(m.id) + 1)} — ${esc(m.label.toUpperCase())}</span><p class="pl">${esc(m.line)}</p><div class="pbody">${body}<br><a class="open" href="#${m.id}" tabindex="-1" aria-hidden="true">Open ${esc(m.label)} →</a></div>`;
  pv.classList.remove('swap'); void pv.offsetWidth; pv.classList.add('swap');
  $$('[data-count]', pv).forEach(countUp);
  $('#hintTitle').textContent = m.label;
}

items.forEach((a, i) => {
  a.addEventListener('pointerenter', () => { if (!TOUCH) setActive(i) });
  a.addEventListener('focus', () => setActive(i));
  a.addEventListener('click', e => { e.preventDefault(); setActive(i, { silent: true }); go(MENU[i].id) });
});
$('#pv').addEventListener('click', e => { const a = e.target.closest('a.open'); if (a) { e.preventDefault(); go(MENU[active].id) } });

let busy = false;
async function go(id) {
  if (busy) return; busy = true;
  Snd.select(); Snd.whoosh(); track('Section View', { section: id });
  if (!RM.matches && !document.body.classList.contains('classic')) {
    const w = $('#wipe'); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go');
    setTimeout(() => w.classList.remove('go'), 760);
    await wait(240);
  }
  busy = false;
  if (location.hash === '#' + id) route(); else location.hash = id;
}

/* =====================================================================
   SECTIONS
   ===================================================================== */
const S = {};
const head = (id, sub) => { const i = idxOf(id), m = MENU[i]; return `<header class="sh"><span class="ghost" aria-hidden="true">${esc(m.label.toUpperCase())}</span><h2 id="ptitle" tabindex="-1"><span class="n">${pad(i + 1)}</span>${esc(m.label.toUpperCase())}</h2><p>${esc(sub || m.line)}</p></header>` };
const thumb = (word, i, img, alt = '') => img ? `<img src="${esc(img)}" alt="${esc(alt)}" loading="lazy">` : `<span class="tw v${i % 4}" aria-hidden="true"><i>${esc(word)}</i><b>${esc(word)}</b></span>`;
const catLabel = k => (C.portfolioFilters.find(f => f.key === k) || {}).label || k;

/* ---- PROFILE ---- */
S.profile = () => {
  const p = C.profile;
  return head('profile') + `<div class="prof reveal">
    <figure class="pcard" style="margin:0"><img src="${esc(P.portrait)}" alt="${esc(P.portraitAlt)}" width="792" height="805" loading="lazy"><figcaption>${esc(P.name.toUpperCase())} · ${esc(P.location)}</figcaption></figure>
    <div>
      <p class="lead">${esc(p.headline)}</p>
      <div class="prose blk">${p.bio.map(t => `<p>${esc(t)}</p>`).join('')}</div>
      ${P.linkedin ? `<div class="btns blk" style="margin-top:0"><a class="btn" href="${esc(P.linkedin)}" target="_blank" rel="noopener" data-track="Profile LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="margin-right:8px;vertical-align:-3px"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>Connect on LinkedIn ↗</a></div>` : ''}
      ${has(p.mission) ? `<div class="blk"><h3 class="k">PERSONAL MISSION</h3><p class="quote">${esc(p.mission)}</p></div>` : ''}
    </div></div>
    <div class="cols reveal" style="margin-top:20px;max-width:1240px">
      ${has(p.expertise) ? `<div class="blk"><h3 class="k">AREAS OF EXPERTISE</h3><ul class="list">${p.expertise.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      <div>
        ${has(p.education) ? `<div class="blk"><h3 class="k">EDUCATION</h3><ul class="list">${p.education.map(e => `<li><b>${esc(e.school)}</b> — ${esc(e.degree)}${e.detail ? `, ${esc(e.detail)}` : ''}</li>`).join('')}</ul></div>` : ''}
        ${has(p.leadership) ? `<div class="blk"><h3 class="k">LEADERSHIP</h3><ul class="list">${p.leadership.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      </div>
      <div>
        ${has(C.certifications) ? `<div class="blk"><h3 class="k">CERTIFICATIONS</h3><ul class="list">${C.certifications.map(c => `<li>${esc(c.name)}</li>`).join('')}</ul></div>` : ''}
        ${has(p.interests) ? `<div class="blk"><h3 class="k">PROFESSIONAL INTERESTS</h3><div class="chips">${p.interests.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div></div>` : ''}
      </div>
    </div>
    <div class="btns reveal"><a class="btn red" href="#experience">Explore experience →</a><a class="btn ghost" href="#resume">View résumé</a></div>`;
};

/* ---- EXPERIENCE ---- */
S.experience = () => head('experience', 'Five stages, newest first. Open any stage for the full brief.') + `<ol class="tl reveal">${C.experience.map((e, i) => {
  const ps = (e.projects || []).map(id => C.projects.find(p => p.id === id)).filter(vis);
  return `<li class="ti${i === 0 ? ' open' : ''}" id="xp-${e.id}">
    <span class="lv" aria-hidden="true"><span>${pad(C.experience.length - i)}</span></span>
    <button class="th" aria-expanded="${i === 0}" aria-controls="xb-${e.id}">
      <span class="co">${esc(e.company)}</span><span class="dt">${esc(e.dates)}${e.location ? `<small>${esc(e.location)}</small>` : ''}</span><span class="ro">${esc(e.role)}</span>
    </button>
    <div class="tb" id="xb-${e.id}" ${i === 0 ? '' : 'hidden'}>
      <div class="meta"><span>Industry: <b>${esc(e.industry)}</b></span>${e.location ? `<span>Location: <b>${esc(e.location)}</b></span>` : ''}</div>
      ${has(e.highlights) ? `<div class="hl">${e.highlights.map(h => `<div>${esc(h)}</div>`).join('')}</div>` : ''}
      <h4>RESPONSIBILITIES</h4><ul class="list">${e.duties.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
      ${has(e.skills) ? `<h4>SKILLS USED</h4><div class="chips">${e.skills.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</div>` : ''}
      ${ps.length ? `<h4>RELATED WORK</h4><div class="plinks">${ps.map(p => `<a class="plink" href="#project-${p.id}">${draftTag(p)}${esc(p.title)} →</a>`).join('')}</div>` : ''}
    </div></li>`;
}).join('')}</ol>`;
function bindExperience(root) {
  $$('.th', root).forEach(b => b.addEventListener('click', () => {
    const li = b.closest('.ti'), open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open); li.classList.toggle('open', open); $('#' + b.getAttribute('aria-controls')).hidden = !open;
    Snd.nav();
  }));
}
function openXp(id) {
  const li = $('#xp-' + id); if (!li) return;
  const b = $('.th', li); if (b.getAttribute('aria-expanded') !== 'true') b.click();
  li.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'start' }); b.focus({ preventScroll: true });
}

/* ---- PORTFOLIO ---- */
let pFilter = 'all';
S.portfolio = () => {
  const ps = projects();
  const used = new Set(ps.flatMap(p => p.categories));
  const fs = C.portfolioFilters.filter(f => f.key === 'all' || used.has(f.key));
  if (!fs.some(f => f.key === pFilter)) pFilter = 'all';
  return head('portfolio') + `<div class="filt" role="group" aria-label="Filter projects">${fs.map(f => `<button class="fb" data-f="${f.key}" aria-pressed="${f.key === pFilter}">${esc(f.label)}</button>`).join('')}</div>
  <p class="sr" id="pcount" aria-live="polite"></p>
  <div class="grid reveal" id="pgrid">${ps.map((p, i) => `<a class="pj" href="#project-${p.id}" data-c="${p.categories.join(' ')}">
    <div class="th2">${thumb(p.thumbWord || p.title, i, p.thumbnail, p.thumbnailAlt)}</div>
    <div class="inf"><h3>${draftTag(p)}${conceptTag(p)}${esc(p.title)}</h3><div class="o">${esc(p.org)}${p.date ? ` · ${esc(p.date)}` : ''}</div><div class="cat">${p.categories.map(catLabel).map(esc).join(' / ')}</div></div></a>`).join('')}</div>`;
};
function bindPortfolio(root) {
  const apply = () => {
    let n = 0;
    $$('.pj', root).forEach(el => { const on = pFilter === 'all' || el.dataset.c.split(' ').includes(pFilter); el.classList.toggle('gone', !on); n += on });
    $$('.fb', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === pFilter));
    $('#pcount').textContent = `${n} project${n === 1 ? '' : 's'} shown`;
  };
  $$('.fb', root).forEach(b => b.addEventListener('click', () => { pFilter = b.dataset.f; Snd.nav(); apply() }));
  apply();
}

/* ---- VIDEOS ---- */
let vFilter = 'all';
const vThumb = (v, i) => {
  const yt = v.platform === 'youtube' && ytId(v.url);
  const src = v.thumbnail || (yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : '');
  return src ? `<img src="${esc(src)}" alt="" loading="lazy">` : `<span class="tw v${(i + 1) % 4}" aria-hidden="true"><i>PLAY</i><b>${esc((v.title || '').split(/\s+/)[0].toUpperCase())}</b></span>`;
};
const ARS = { '16:9': '16/9', '9:16': '9/16', '1:1': '1/1', '4:5': '4/5' };
const vTile = (v, i) => `<a class="vt" href="#video-${v.id}" data-c="${(v.category || []).join(' ')}">
  <div class="vth" style="aspect-ratio:${v.aspect === '9:16' ? '4/5' : (ARS[v.aspect] || '16/9')}">${vThumb(v, i)}<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg></span><span class="ar">${esc(v.aspect || '16:9')}</span></div>
  <h3>${draftTag(v)}${esc(v.title)}</h3><div class="o">${[v.client, v.date].filter(Boolean).map(esc).join(' · ')}</div></a>`;
S.videos = () => {
  const vs = videos();
  if (!vs.length) return head('videos') + `<div class="empty reveal"><h3>REEL IN THE EDIT BAY</h3><p>I've been editing video for seven years. New work is being cut for this gallery — in the meantime, the campaigns behind it are in the portfolio, or ask me for samples directly.</p><div class="btns"><a class="btn red" href="#portfolio">See the portfolio →</a><a class="btn ghost" href="#contact">Ask for samples</a></div></div>`;
  const reel = C.showreel.videoId && vs.find(v => v.id === C.showreel.videoId);
  const feat = vs.filter(v => v.featured && v !== reel);
  const used = new Set(vs.flatMap(v => v.category || []));
  const fs = C.videoFilters.filter(f => f.key === 'all' || used.has(f.key));
  return head('videos') +
    (reel ? `<div class="reel reveal"><h3 class="k">${esc(C.showreel.title.toUpperCase())}</h3>${vTile(reel, 0)}<p>${esc(C.showreel.line)}</p></div>` : '') +
    (feat.length ? `<div class="blk reveal"><h3 class="k">FEATURED</h3><div class="vg">${feat.map(vTile).join('')}</div></div>` : '') +
    `<h3 class="k">ALL VIDEOS</h3>${fs.length > 2 ? `<div class="filt" role="group" aria-label="Filter videos">${fs.map(f => `<button class="fb" data-f="${f.key}" aria-pressed="${f.key === vFilter}">${esc(f.label)}</button>`).join('')}</div>` : ''}
    <div class="vg reveal" id="vgrid">${vs.map(vTile).join('')}</div>`;
};
function bindVideos(root) {
  const apply = () => { $$('#vgrid .vt', root).forEach(el => el.classList.toggle('gone', !(vFilter === 'all' || el.dataset.c.split(' ').includes(vFilter)))); $$('.fb', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === vFilter)) };
  $$('.fb', root).forEach(b => b.addEventListener('click', () => { vFilter = b.dataset.f; Snd.nav(); apply() }));
  apply();
}

/* ---- SKILLS ---- */
S.skills = () => head('skills', 'Choose a discipline to see its abilities — and where each was put to work.') + `<div class="sk reveal">
  <div class="skl" role="tablist" aria-label="Skill categories" aria-orientation="vertical">${C.skills.map((s, i) => `<button class="st" role="tab" id="st-${s.id}" aria-controls="sp" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="gl" aria-hidden="true">${esc(s.glyph)}</span><b>${esc(s.name)}</b></button>`).join('')}</div>
  <div class="skp" id="sp" role="tabpanel" aria-labelledby="st-${C.skills[0].id}"></div></div>
  ${has(C.experienceYears) ? `<div class="blk reveal" style="margin-top:40px"><h3 class="k">BY THE YEARS</h3><div class="yrs">${C.experienceYears.map(y => `<div><b>${esc(y.value)}</b><span>${esc(y.label)}</span></div>`).join('')}</div></div>` : ''}
  ${has(C.tools) ? `<div class="blk reveal"><h3 class="k">TOOLS &amp; PLATFORMS</h3><div class="tools">${C.tools.map(t => `<div><h4>${esc(t.group.toUpperCase())}</h4><div class="chips">${t.items.map(i => `<span class="chip">${esc(i)}</span>`).join('')}</div></div>`).join('')}</div></div>` : ''}
  <div class="blk reveal" style="margin-top:40px"><h3 class="k">CERTIFICATIONS</h3><div class="certs">${C.certifications.map(c => `<div class="cert"><b>${esc(c.name)}</b>${c.issuer ? `<span>${esc(c.issuer)}</span>` : ''}</div>`).join('')}</div></div>`;
function skillPanel(i) {
  const s = C.skills[i], sp = $('#sp');
  sp.setAttribute('aria-labelledby', 'st-' + s.id);
  sp.innerHTML = `<h3>${esc(s.name.toUpperCase())}</h3><ul class="ab">${s.items.map((x, k) => `<li style="--i:${k}">${esc(x)}</li>`).join('')}</ul>
   ${has(s.evidence) ? `<h4 class="k">WHERE I'VE USED IT</h4><ul class="ev">${s.evidence.map(e => {
     const xp = C.experience.find(x => x.id === e.ref);
     const link = e.ref === 'certs' ? '' : xp ? `<button data-xp="${xp.id}">${esc(xp.short)} →</button>` : '';
     return `<li><span>${esc(e.text)}</span>${link}</li>`;
   }).join('')}</ul>` : ''}`;
}
function bindSkills(root) {
  const tabs = $$('.st', root);
  const sel = (i, focus) => { tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1 }); skillPanel(i); if (focus) tabs[i].focus(); Snd.nav() };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => sel(i));
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); e.stopPropagation(); sel((i + d + tabs.length) % tabs.length, true) }
    });
  });
  root.addEventListener('click', e => { const b = e.target.closest('[data-xp]'); if (b) { pendingXp = b.dataset.xp; go('experience') } });
  skillPanel(0);
}
let pendingXp = null;

/* ---- RESULTS ---- */
const fmt = (r, n) => r.prefix + Math.round(n).toLocaleString('en-US') + r.suffix;
const dotsFor = m => {
  if (!m) return '';
  const full = Math.floor(m), part = m - full;
  let h = '<i class="b" style="--i:0"></i>';
  for (let k = 1; k < full; k++) h += `<i style="--i:${k}"></i>`;
  if (part > .05) h += `<i class="p" style="--i:${full}"></i>`;
  return h;
};
S.results = () => {
  const mk = C.results.filter(r => r.kind === 'marketing'), np = C.results.filter(r => r.kind === 'nonprofit'), fin = C.results.filter(r => r.kind === 'financial');
  const card = (r, f) => `<article class="rm${f ? ' fin' : r.kind === 'nonprofit' ? ' npf' : ''}">
    <div><div class="rorg">${esc(r.org)}</div><div class="rv" aria-hidden="true"><span data-count="${r.value}" data-pre="${esc(r.prefix)}" data-suf="${esc(r.suffix)}">${esc(fmt(r, r.value))}</span></div>
      <h3 class="rl"><span class="sr">${esc(fmt(r, r.value))} </span>${esc(r.label.toUpperCase())}</h3><div class="rsub">${esc(r.sub)}</div></div>
    <div>${f ? `<p class="warn">Financial responsibility — not advertising spend, revenue generated or a marketing budget.</p>` : ''}
      <p class="rc">${esc(r.context)}</p>
      ${r.multiplier ? `<div class="dots wait" role="img" aria-label="Scale: 1 square is the starting level; ${r.multiplier} squares is the level reached">${dotsFor(r.multiplier)}</div><div class="dl">Each square = the starting level. Pink square = where it began. ${r.multiplier}× in total.</div>` : ''}
      ${r.project && vis(C.projects.find(p => p.id === r.project)) ? `<p style="margin:14px 0 0"><a class="plink" href="#project-${r.project}">Read the case study →</a></p>` : ''}
    </div></article>`;
  return head('results') + `<div class="rs reveal"><p class="band">MARKETING PERFORMANCE</p>${mk.map(r => card(r)).join('')}
    ${np.length ? `<p class="band" style="margin-top:20px">NONPROFIT IMPACT</p>${np.map(r => card(r)).join('')}` : ''}
    ${fin.length ? `<p class="band" style="margin-top:20px">FINANCIAL &amp; OPERATIONAL RESPONSIBILITY</p>${fin.map(r => card(r, true)).join('')}` : ''}</div>`;
};
function countUp(el) {
  const to = +el.dataset.count, pre = el.dataset.pre ?? '', suf = el.dataset.suf ?? '';
  if (RM.matches || !to) { el.textContent = pre + to.toLocaleString('en-US') + suf; return }
  const t0 = performance.now(), dur = 1500;
  const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 4; el.textContent = pre + Math.round(to * e).toLocaleString('en-US') + suf; if (k < 1) requestAnimationFrame(step) };
  requestAnimationFrame(step);
}
function bindResults(root) {
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; io.unobserve(en.target);
    $$('[data-count]', en.target).forEach(countUp); $$('.dots', en.target).forEach(d => d.classList.remove('wait'));
  }), { root: $('#pscroll'), threshold: .25 });
  $$('.rm', root).forEach(el => io.observe(el));
  cleanups.push(() => io.disconnect());
}

/* ---- FOUNDATION ---- */
S.foundation = () => {
  const f = C.foundation, ev = (f.events || []).filter(vis);
  const nm = f.name.replace(/^The /, '');
  const links = [[f.donate, 'Donate'], [f.website, 'Visit nnmhf.org'], [f.instagram, 'Instagram'], [f.linkedin, 'LinkedIn']].filter(l => has(l[0]));
  return head('foundation') + `<div class="fd reveal">${f.mark ? `<div class="fmark" aria-hidden="true" style="--mi:url('${esc(f.mark)}')"><i class="ga"></i><i class="gb"></i><img src="${esc(f.mark)}" alt=""></div>` : ''}
   <div class="fh"><div>${f.logo ? `<a class="flogo" href="${esc(f.website || '#foundation')}" target="_blank" rel="noopener"><img src="${esc(f.logo)}" alt="${esc(f.name)} logo" width="924" height="297"></a>` : ''}<h3 class="nm">THE <span>${esc(nm.toUpperCase())}</span></h3><p class="lead" style="margin-bottom:12px">${esc(f.role)} · since ${esc(f.founded)}</p>${C.results.filter(r => r.kind === 'nonprofit').map(r => `<p style="margin:0 0 16px"><span style="font:400 clamp(40px,5vw,64px)/1 var(--disp);color:var(--white);text-shadow:4px 4px 0 var(--pink)">${esc(fmt(r, r.value))}</span> <span style="font:italic 700 19px/1.2 var(--cond);color:var(--ice)">${esc(r.sub.replace(/^More than \$[\d,]+ in /, ''))}</span></p>`).join('')}<div class="prose"><p>${esc(f.mission)}</p><p>${esc(f.personal)}</p></div></div>
     <p class="quote">${esc(C.profile.mission)}</p></div>
   <div class="blk"><h3 class="k">INITIATIVES</h3><div class="ini">${f.initiatives.map(x => `<div><b>${esc(x.name)}</b><p>${esc(x.text)}</p>${x.link ? `<p style="margin-top:8px"><a href="${esc(x.link)}" target="_blank" rel="noopener" style="color:var(--cyan)">Learn more ↗</a></p>` : ''}</div>`).join('')}</div></div>
   ${ev.length ? `<div class="blk"><h3 class="k">EVENT RECAPS</h3>${ev.map(e => `<article class="blk"><h4 style="font:400 26px/1 var(--disp);margin:0 0 6px">${draftTag(e)}${esc(e.title)}</h4><div class="o" style="color:var(--ice);margin-bottom:8px">${esc(e.date || '')}</div>${e.text ? `<p>${esc(e.text)}</p>` : ''}${has(e.photos) ? `<div class="gal">${e.photos.map(ph => `<img src="${esc(ph.src)}" alt="${esc(ph.alt || '')}" loading="lazy">`).join('')}</div>` : ''}${has(e.videos) ? `<div class="vg" style="margin-top:12px">${e.videos.map(id => C.videos.find(v => v.id === id)).filter(vis).map(vTile).join('')}</div>` : ''}</article>`).join('')}</div>` : ''}
   ${has(f.future) ? `<div class="blk"><h3 class="k">WHAT'S NEXT</h3><p class="prose">${esc(f.future)}</p></div>` : ''}
   <div class="blk"><h3 class="k">WAYS TO SUPPORT</h3><div class="btns">${links.map(([u, l], i) => `<a class="btn${i ? ' ghost' : ' red'}" href="${esc(u)}" target="_blank" rel="noopener">${l} ↗</a>`).join('')}<a class="btn${links.length ? ' ghost' : ' red'}" href="#contact" data-reason="Nonprofit Inquiry">Get in touch about the foundation →</a></div>${f.email ? `<p style="margin-top:14px;color:var(--ice)">Foundation email: <a href="mailto:${esc(f.email)}">${esc(f.email)}</a></p>` : ''}</div>
  </div>`;
};

/* ---- RESUME ---- */
const resumeHTML = () => `<article class="paper" id="paper" aria-label="Résumé">
  <h3>${esc(P.name.toUpperCase())}</h3><p class="t">${esc(P.title)}</p>
  <p class="c"><span>${esc(P.locationLong)}</span><a href="mailto:${esc(P.email)}">${esc(P.email)}</a>${P.linkedin ? `<a href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : ''}</p>
  <h4>KEY ACCOMPLISHMENTS</h4><ul>${C.results.map(r => `<li><b>${esc(r.label)}:</b> ${esc(r.kind === 'financial' ? 'Managed a ' + fmt(r, r.value) + ' operating account (financial responsibility)' : r.sub)} — ${esc(r.org)}</li>`).join('')}</ul>
  <h4>EXPERIENCE</h4>${C.experience.map(e => `<div class="job"><div class="jh"><b>${esc(e.company)}</b><span>${esc(e.dates)}${e.location ? ' · ' + esc(e.location) : ''}</span></div><div class="jr">${esc(e.role)}</div><ul>${[...e.highlights, ...e.duties].map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>`).join('')}
  <h4>EDUCATION</h4>${C.profile.education.map(e => `<p style="margin:0"><b>${esc(e.school)}</b> — ${esc(e.degree)}${e.detail ? ', ' + esc(e.detail) : ''}</p>`).join('')}
  <h4>CERTIFICATIONS</h4><ul>${C.certifications.map(c => `<li>${esc(c.name)}</li>`).join('')}</ul>
  <h4>SKILLS</h4><div class="sk2">${C.skills.map(s => `<b>${esc(s.name)}</b><span>${s.items.map(esc).join(', ')}</span>`).join('')}</div>
  ${has(C.tools) ? `<h4>TOOLS &amp; PLATFORMS</h4><div class="sk2">${C.tools.map(t => `<b>${esc(t.group)}</b><span>${t.items.map(esc).join(', ')}</span>`).join('')}</div>` : ''}
</article>`;
S.resume = () => {
  const r = C.resume;
  const bar = r.pdf
    ? `<a class="btn red" href="${esc(r.pdf)}" download data-track="Resume Download">Download résumé (PDF)</a><a class="btn ghost" href="${esc(r.pdf)}" target="_blank" rel="noopener" data-track="Resume Open">Open in new tab ↗</a>${r.updated ? `<span style="color:var(--ice)">Updated ${esc(r.updated)}</span>` : ''}`
    : `<button class="btn red" id="printCv">Save as PDF</button><a class="btn ghost" href="mailto:${esc(P.email)}?subject=${encodeURIComponent('Résumé request')}">Request the PDF by email</a>`;
  return head('resume') + `<div class="rbar reveal">${bar}</div>${r.pdf ? `<iframe class="pdf" src="${esc(r.pdf)}#view=FitH" title="Michael Cevoli résumé PDF" loading="lazy"></iframe><h3 class="k" style="max-width:900px">WEB VERSION</h3>` : ''}${resumeHTML()}`;
};
function bindResume(root) {
  $('#printCv', root)?.addEventListener('click', () => { track('Resume Download', { via: 'print' }); try { window.print() } catch (e) { toast('Printing is blocked in this preview — it works on the live site.') } });
}

/* ---- CONTACT ---- */
const REASONS = ['Employment Opportunity', 'Freelance Project', 'Marketing Consultation', 'Creative Collaboration', 'Nonprofit Inquiry', 'Other'];
let presetReason = '';
S.contact = () => head('contact', 'Hiring, a project or the foundation — tell me what you have in mind.') + `<div class="ct reveal">
  <div><h3>LET'S CREATE SOMETHING.</h3>
    <div class="mail"><a href="mailto:${esc(P.email)}" id="mailLink">${esc(P.email)}</a><button class="btn" id="copyMail" type="button">Copy email</button></div>
    <div class="cinfo"><div>${esc(P.name)} <span>— ${esc(P.title)}</span></div><div><span>Location:</span> ${esc(P.locationLong)}</div>${P.linkedin ? `<div><span>LinkedIn:</span> <a href="${esc(P.linkedin)}" target="_blank" rel="noopener">${esc(P.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a></div>` : ''}</div>
    <div class="btns"><a class="btn red" href="#resume" data-track="Resume Shortcut">Download résumé</a></div>
  </div>
  <form class="cf" id="cform" novalidate>
    <div class="fr"><div class="f"><label for="f-name">NAME</label><input id="f-name" name="name" autocomplete="name" required aria-describedby="e-name"><div class="er" id="e-name"></div></div>
    <div class="f"><label for="f-email">EMAIL</label><input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="e-email"><div class="er" id="e-email"></div></div></div>
    <div class="fr"><div class="f"><label for="f-company">COMPANY <small>(optional)</small></label><input id="f-company" name="company" autocomplete="organization"></div>
    <div class="f"><label for="f-reason">REASON FOR CONTACTING</label><select id="f-reason" name="reason" required aria-describedby="e-reason"><option value="">Choose one…</option>${REASONS.map(r => `<option${r === presetReason ? ' selected' : ''}>${r}</option>`).join('')}</select><div class="er" id="e-reason"></div></div></div>
    <div class="f"><label for="f-msg">MESSAGE</label><textarea id="f-msg" name="message" required aria-describedby="e-msg"></textarea><div class="er" id="e-msg"></div></div>
    <div class="hp" aria-hidden="true"><label for="f-hp">Leave this field empty</label><input id="f-hp" name="company_website" tabindex="-1" autocomplete="off"></div>
    <div class="sub"><button class="btn red" id="fsend" type="submit">${C.contactForm.provider === 'none' ? 'Write the email →' : 'Send message →'}</button>${C.contactForm.provider === 'none' ? `<small style="color:#39446b">Opens your email app with your message ready to send.</small>` : ''}</div>
    <div id="fstat" class="fs" role="status" aria-live="polite" hidden></div>
  </form></div>`;
async function copyText(t, ok = 'Copied.') { try { await navigator.clipboard.writeText(t); toast(ok) } catch (e) { toast('Copy blocked — select the text and copy it manually.') } }
function bindContact(root) {
  presetReason = '';
  const f = $('#cform', root), t0 = Date.now(), st = $('#fstat', root), btn = $('#fsend', root);
  $('#copyMail', root).addEventListener('click', () => { copyText(P.email, 'Email address copied.'); track('Contact Click', { via: 'copy email' }) });
  const fields = { name: $('#f-name'), email: $('#f-email'), reason: $('#f-reason'), message: $('#f-msg') };
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.',
    reason: v => !!v || 'Please choose a reason.',
    message: v => v.trim().length >= 10 || 'Please write at least a sentence (10+ characters).',
  };
  const check = k => { const r = rules[k](fields[k].value), el = fields[k]; const bad = r !== true; el.setAttribute('aria-invalid', bad); $('#e-' + (k === 'message' ? 'msg' : k)).textContent = bad ? r : ''; return !bad };
  Object.keys(fields).forEach(k => {
    fields[k].addEventListener('blur', () => fields[k].value && check(k));
    // re-check while typing so errors clear before the visitor reaches Send (avoids layout jumps under the pointer)
    ['input', 'change'].forEach(ev => fields[k].addEventListener(ev, () => fields[k].getAttribute('aria-invalid') === 'true' && check(k)));
  });
  const show = (cls, html) => { st.className = 'fs ' + cls; st.innerHTML = html; st.hidden = false };
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if ($('#f-hp').value) return; // honeypot: bots fill hidden fields; silently ignore
    const okAll = Object.keys(fields).map(check).every(Boolean);
    if (!okAll) { fields[Object.keys(fields).find(k => fields[k].getAttribute('aria-invalid') === 'true')].focus(); return }
    if (Date.now() - t0 < 2500) { show('bad', 'That was very fast — please take a moment and try again.'); return }
    const d = Object.fromEntries(new FormData(f)); delete d.company_website;
    const cfg = C.contactForm;
    if (cfg.provider === 'none' || (cfg.provider === 'formspree' && !cfg.endpoint) || (cfg.provider === 'web3forms' && !cfg.accessKey)) {
      const body = `${d.message}\n\n— ${d.name}${d.company ? ', ' + d.company : ''}\n${d.email}`;
      const href = `mailto:${P.email}?subject=${encodeURIComponent(`${d.reason} — ${d.name}`)}&body=${encodeURIComponent(body)}`;
      const a = document.createElement('a'); a.href = href; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove();
      track('Contact Form', { reason: d.reason, via: 'email app' });
      show('info', `<b>Nothing has been sent yet.</b> Your email app should open with this message ready — press Send there. If it didn't open, copy the message and email it to <b>${esc(P.email)}</b>.<br><button type="button" class="btn" id="copyMsg">Copy message</button>`);
      $('#copyMsg').addEventListener('click', () => copyText(`To: ${P.email}\nSubject: ${d.reason} — ${d.name}\n\n${body}`, 'Message copied.'));
      return;
    }
    btn.disabled = true; btn.innerHTML = '<span class="spin" aria-hidden="true"></span> Sending…'; f.setAttribute('aria-busy', 'true'); st.hidden = true;
    try {
      let res;
      if (cfg.provider === 'netlify') res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', ...d }).toString() });
      else if (cfg.provider === 'formspree') res = await fetch(cfg.endpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
      else if (cfg.provider === 'web3forms') res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ access_key: cfg.accessKey, subject: `${d.reason} — ${d.name}`, ...d }) });
      if (!res || !res.ok) throw new Error('HTTP ' + (res && res.status));
      track('Contact Form', { reason: d.reason, via: cfg.provider });
      show('ok', `<b>Message sent.</b> Thanks, ${esc(d.name.split(' ')[0])} — I'll reply to ${esc(d.email)}.`);
      f.reset(); Object.values(fields).forEach(el => el.removeAttribute('aria-invalid'));
    } catch (err) {
      show('bad', `<b>Your message couldn't be sent.</b> Nothing was lost — please email <a href="mailto:${esc(P.email)}">${esc(P.email)}</a> directly, or try again.`);
    } finally { btn.disabled = false; btn.textContent = 'Send message →'; f.removeAttribute('aria-busy') }
  });
}
document.addEventListener('click', e => { const a = e.target.closest('[data-reason]'); if (a) presetReason = a.dataset.reason });

const BIND = { experience: bindExperience, portfolio: bindPortfolio, videos: bindVideos, skills: bindSkills, results: bindResults, resume: bindResume, contact: bindContact };
let cleanups = [];

/* =====================================================================
   PANEL (interactive view section container)
   ===================================================================== */
const panel = $('#panel'), pbody = $('#pbody'), pscroll = $('#pscroll'), stage = $('#stage');
let current = null;

function openSection(id) {
  const classic = document.body.classList.contains('classic');
  document.title = `${MENU[idxOf(id)].label} — ${P.name}`;
  if (classic) { const el = $('#c-' + id); if (el) el.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' }); current = id; return }
  if (current === id && !panel.hidden) return;
  cleanups.forEach(f => f()); cleanups = [];
  const first = panel.hidden;
  current = id; setActive(idxOf(id), { silent: true });
  pbody.innerHTML = S[id](); BIND[id]?.(pbody);
  pscroll.scrollTop = 0;
  $('#secCount').textContent = `${pad(idxOf(id) + 1)} / ${pad(MENU.length)}`;
  panel.hidden = false; panel.classList.remove('out');
  if (first) { panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in') }
  else { pbody.classList.remove('swapin'); void pbody.offsetWidth }
  document.body.classList.add('sec'); stage.inert = true; stage.setAttribute('aria-hidden', 'true');
  if (pendingXp && id === 'experience') { const x = pendingXp; pendingXp = null; setTimeout(() => openXp(x), 120) }
  else setTimeout(() => $('#ptitle')?.focus({ preventScroll: true }), first ? 80 : 0);
}
function closeSection() {
  document.title = `${P.name} — ${P.title}, New Jersey`;
  if (panel.hidden) { current = null; return }
  cleanups.forEach(f => f()); cleanups = [];
  current = null; Snd.back();
  stage.inert = false; stage.removeAttribute('aria-hidden'); document.body.classList.remove('sec');
  const done = () => { panel.hidden = true; panel.classList.remove('out', 'in'); pbody.innerHTML = '' };
  if (RM.matches) done(); else { panel.classList.add('out'); setTimeout(done, 320) }
  items[active]?.focus({ preventScroll: true });
}
const home = () => { if (location.hash && location.hash !== '#menu') location.hash = 'menu'; else route() };
$('#backBtn').addEventListener('click', home);
const stepSec = d => go(MENU[(idxOf(current) + d + MENU.length) % MENU.length].id);
$('#prevSec').addEventListener('click', () => stepSec(-1));
$('#nextSec').addEventListener('click', () => stepSec(1));
// swipe between sections on touch
{
  let sx = 0, sy = 0, ok = false;
  panel.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; ok = !e.target.closest('.filt,.skl,input,textarea,select,iframe,video,.pdf') }, { passive: true });
  panel.addEventListener('touchend', e => { if (!ok || !$('#modal').hidden) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; if (Math.abs(dx) > 80 && Math.abs(dy) < 50) stepSec(dx < 0 ? 1 : -1) }, { passive: true });
}

/* =====================================================================
   MODAL — case studies and the video player
   ===================================================================== */
const modal = $('#modal'), mbody = $('#mbody');
let modalPushed = false, returnFocus = null, modalKind = null, modalId = null;

function openModal(html, kind, id) {
  returnFocus = document.activeElement?.closest?.('.pj,.vt,.plink') ? document.activeElement : returnFocus;
  modalKind = kind; modalId = id;
  mbody.innerHTML = html; mbody.scrollTop = 0;
  modal.hidden = false; modal.classList.remove('in'); void modal.offsetWidth; modal.classList.add('in');
  panel.inert = true; stage.inert = true; $('#top').inert = true; $('#classic').inert = true;
  setTimeout(() => $('#mtitle')?.focus({ preventScroll: true }), 50);
}
function closeModal(fromRoute) {
  if (modal.hidden) return;
  stopMedia(); mbody.innerHTML = ''; modal.hidden = true;
  panel.inert = false; $('#top').inert = false; $('#classic').inert = false; if (panel.hidden) stage.inert = false;
  const back = modalKind === 'video' ? 'videos' : 'portfolio';
  modalKind = null; modalId = null;
  if (!fromRoute) { if (modalPushed) history.back(); else location.replace('#' + (current || back)) }
  modalPushed = false;
  if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
}
$('#mClose').addEventListener('click', () => { Snd.back(); closeModal() });
modal.addEventListener('click', e => { if (e.target === modal || e.target === mbody) { closeModal() } });
// trap focus inside the dialog
modal.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const f = $$('a[href],button:not([disabled]),iframe,video,[tabindex]:not([tabindex="-1"])', modal).filter(el => el.offsetParent !== null);
  if (!f.length) return; const a = f[0], z = f[f.length - 1];
  if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
});

function projectHTML(p) {
  const ps = projects(), i = ps.indexOf(p), prev = ps[(i - 1 + ps.length) % ps.length], next = ps[(i + 1) % ps.length];
  const sec = (t, body) => body ? `<h3>${t}</h3>${body}` : '';
  const par = s => has(s) ? `<p>${esc(s)}</p>` : '';
  const vids = (p.videos || []).map(id => C.videos.find(v => v.id === id)).filter(vis);
  return `<article class="cs">
    <div class="hero">${thumb(p.thumbWord || p.title, Math.max(0, C.projects.indexOf(p)), p.thumbnail, p.thumbnailAlt)}</div>
    ${p.status === 'draft' && p.note ? `<p class="tnote">${esc(p.note)}</p>` : ''}
    <h2 id="mtitle" tabindex="-1">${draftTag(p)}${conceptTag(p)}${esc(p.title)}</h2>
    <div class="mrow">${p.org ? `<span>${esc(p.org)}</span>` : ''}${p.date ? `<span>${esc(p.date)}</span>` : ''}<span>${p.categories.map(catLabel).map(esc).join(' / ')}</span></div>
    ${has(p.results) ? `<div class="res">${p.results.map(r => `<div><b>${esc(r.value)}</b><span>${esc(r.label)}</span></div>`).join('')}</div>` : ''}
    ${sec('OVERVIEW', par(p.overview))}${sec('THE CHALLENGE', par(p.challenge))}${sec('TARGET AUDIENCE', par(p.audience))}${sec('CREATIVE STRATEGY', par(p.strategy))}
    ${sec('MY ROLE', has(p.role) ? `<ul class="list">${p.role.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : '')}
    ${sec('EXECUTION', par(p.execution))}
    ${sec('TOOLS', has(p.tools) ? `<div class="chips">${p.tools.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>` : '')}
    ${sec('GALLERY', has(p.gallery) ? `<div class="gal">${p.gallery.map(g => `<a href="${esc(g.src)}" target="_blank" rel="noopener"><img src="${esc(g.src)}" alt="${esc(g.alt || '')}" loading="lazy"></a>`).join('')}</div>` : '')}
    ${sec('VIDEO', vids.length ? `<div class="vg">${vids.map(vTile).join('')}</div>` : '')}
    ${sec('LINKS', has(p.links) ? `<div class="btns">${p.links.map(l => `<a class="btn ghost" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</div>` : '')}
    ${sec('DOWNLOADS', has(p.downloads) ? `<div class="btns">${p.downloads.map(l => `<a class="btn ghost" href="${esc(l.url)}" download>${esc(l.label)} ↓</a>`).join('')}</div>` : '')}
    ${ps.length > 1 ? `<nav class="cnav" aria-label="More projects"><a class="btn ghost" href="#project-${prev.id}" data-swap>← ${esc(prev.title)}</a><a class="btn" href="#project-${next.id}" data-swap>${esc(next.title)} →</a></nav>` : ''}
  </article>`;
}
function openProject(id, pushed) {
  const p = C.projects.find(x => x.id === id);
  if (!vis(p)) { toast('That project isn’t available.'); location.replace('#portfolio'); return }
  if (pushed !== undefined) modalPushed = pushed;
  openModal(projectHTML(p), 'project', id);
  document.title = `${p.title} — ${P.name}`; track('Project View', { project: id });
}

/* ---- video embedding ---- */
function ytId(u) { const m = String(u).match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/); return m && m[1] }
const vimeoId = u => (String(u).match(/vimeo\.com\/(?:video\/)?(\d+)/) || [])[1];
const ttId = u => (String(u).match(/\/video\/(\d+)/) || [])[1];
const igCode = u => (String(u).match(/instagram\.com\/(?:reel|p|tv)\/([\w-]+)/) || [])[1];
const PLATFORM = { youtube: 'YouTube', vimeo: 'Vimeo', tiktok: 'TikTok', instagram: 'Instagram', file: 'video file' };
function embedFor(v) {
  const title = esc(v.title);
  const ifr = src => `<iframe src="${esc(src)}" title="${title}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  switch (v.platform) {
    case 'youtube': { const id = ytId(v.url); return id && ifr(`https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&modestbranding=1&enablejsapi=1&cc_load_policy=1`) }
    case 'vimeo': { const id = vimeoId(v.url); return id && ifr(`https://player.vimeo.com/video/${id}?dnt=1&title=0&byline=0`) }
    case 'tiktok': { const id = ttId(v.url); return id && ifr(`https://www.tiktok.com/player/v1/${id}?music_info=1&description=0`) }
    case 'instagram': { const c = igCode(v.url); return c && ifr(`https://www.instagram.com/p/${c}/embed/`) }
    case 'file': return `<video controls playsinline preload="metadata" ${v.thumbnail ? `poster="${esc(v.thumbnail)}"` : ''}><source src="${esc(v.url)}" type="${/\.webm($|\?)/i.test(v.url) ? 'video/webm' : 'video/mp4'}">${v.captions ? `<track kind="captions" src="${esc(v.captions)}" srclang="en" label="English" default>` : ''}</video>`;
  }
  return '';
}
function sizeVbox() {
  const box = $('.vbox', mbody); if (!box) return;
  const [w, h] = (box.dataset.ar || '16:9').split(':').map(Number);
  const maxW = Math.min(innerWidth - 32, 1100), maxH = innerHeight * (innerWidth < 700 ? .66 : .72);
  const extra = +(box.dataset.extra || 0); // Instagram's embed adds a header and footer around the video
  let W = maxW, H = W * h / w + extra; if (H > maxH) { H = maxH; W = (H - extra) * w / h }
  box.style.width = W + 'px'; box.style.height = H + 'px';
}
addEventListener('resize', sizeVbox);
function videoHTML(v) {
  const vs = videos(), i = vs.indexOf(v), prev = vs[(i - 1 + vs.length) % vs.length], next = vs[(i + 1) % vs.length];
  const emb = embedFor(v), ext = v.platform !== 'file' && v.url;
  const rel = vs.filter(x => x !== v && (x.category || []).some(c => (v.category || []).includes(c))).slice(0, 3);
  const m = v.metrics || {};
  const rows = [['Client', v.client], ['Date', v.date], ['My role', v.contribution], ['Views', m.views], ['Engagement', m.engagement], ['Results', m.results], ['Format', v.aspect]].filter(r => has(r[1]));
  return `<div class="vp"><div class="vstage"><div class="vbox" data-ar="${esc(v.aspect || '16:9')}" data-extra="${v.platform === 'instagram' ? 150 : 0}">${emb || ''}
    ${!emb ? `<div class="vfall"><div><p style="font:400 28px/1 var(--disp);margin:0 0 14px">WATCH ON ${esc((PLATFORM[v.platform] || 'the web').toUpperCase())}</p><a class="btn red" href="${esc(v.url)}" target="_blank" rel="noopener">Open video ↗</a></div></div>` : ''}</div></div>
    <div class="vmeta"><div><h2 id="mtitle" tabindex="-1">${draftTag(v)}${esc(v.title)}</h2>${has(v.description) ? `<p>${esc(v.description)}</p>` : ''}
      ${ext ? `<p style="font-size:14px;color:var(--ice)">Not playing? Some platforms limit embedding. <a href="${esc(v.url)}" target="_blank" rel="noopener">Watch on ${esc(PLATFORM[v.platform])} ↗</a></p>` : ''}</div>
      <div>${rows.length ? `<dl>${rows.map(([k, val]) => `<dt>${k.toUpperCase()}</dt><dd>${esc(val)}</dd>`).join('')}</dl>` : ''}
      ${vs.length > 1 ? `<div class="btns" style="margin-top:16px"><a class="btn ghost" href="#video-${prev.id}" data-swap aria-label="Previous video: ${esc(prev.title)}">← Prev</a><a class="btn" href="#video-${next.id}" data-swap aria-label="Next video: ${esc(next.title)}">Next →</a></div>` : ''}</div></div>
    ${rel.length ? `<div class="vrel"><h3 class="k">RELATED</h3><div class="vg">${rel.map(vTile).join('')}</div></div>` : ''}</div>`;
}
function openVideo(id, pushed) {
  const v = C.videos.find(x => x.id === id);
  if (!vis(v)) { toast('That video isn’t available.'); location.replace('#videos'); return }
  if (pushed !== undefined) modalPushed = pushed;
  stopMedia();
  openModal(videoHTML(v), 'video', id); sizeVbox();
  document.title = `${v.title} — ${P.name}`; track('Video Play', { video: id, platform: v.platform });
  Snd.duck(true);
  const el = $('video', mbody);
  if (el) { el.addEventListener('ended', () => track('Video Complete', { video: id })); el.addEventListener('play', () => Snd.duck(true)) }
}
function stopMedia() {
  $$('video', mbody).forEach(v => { try { v.pause(); v.removeAttribute('src'); v.load() } catch (e) {} });
  $$('iframe', mbody).forEach(f => f.remove()); // removing the iframe stops YouTube/Vimeo/TikTok/Instagram playback
  Snd.duck(false);
}
// Prev/next inside the modal replace the current entry so Back still closes the dialog in one step.
mbody.addEventListener('click', e => { const a = e.target.closest('a[data-swap]'); if (a) { e.preventDefault(); location.replace(a.getAttribute('href')) } });

/* =====================================================================
   CLASSIC VIEW
   ===================================================================== */
function renderClassic() {
  const el = $('#classic'), ps = projects(), vs = videos();
  el.innerHTML = `<section class="chero" aria-label="Introduction"><div class="in"><div>
      <h1>${esc(P.name.toUpperCase())}</h1><p class="t">${esc(P.title)}</p><p class="g">${esc(P.tagline)} · ${esc(P.location)}</p>
      <div class="btns"><a class="btn red" href="#resume" data-track="Resume Shortcut">Résumé</a><a class="btn" href="mailto:${esc(P.email)}">${esc(P.email)}</a>${P.linkedin ? `<a class="btn ghost" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ''}</div></div>
      <img src="${esc(P.portrait)}" alt="${esc(P.portraitAlt)}" width="792" height="805"></div></section>
    <section class="cs2" id="c-results"><h2>KEY RESULTS</h2><div class="kpis">${C.results.map(r => `<div class="kpi${r.kind === 'financial' ? ' fin' : ''}"><b>${esc(fmt(r, r.value))}</b><span>${esc(r.label)}</span><small>${esc(r.kind === 'financial' ? 'Financial responsibility at ' + r.org + ' — not ad spend or revenue' : r.sub + ' · ' + r.org)}</small></div>`).join('')}</div></section>
    <section class="cs2" id="c-profile"><h2>PROFILE</h2><p class="lead">${esc(C.profile.headline)}</p><div class="prose">${C.profile.bio.map(t => `<p>${esc(t)}</p>`).join('')}</div></section>
    <section class="cs2" id="c-portfolio"><h2>FEATURED WORK</h2><div class="grid">${ps.map((p, i) => `<a class="pj" href="#project-${p.id}"><div class="th2">${thumb(p.thumbWord || p.title, i, p.thumbnail, p.thumbnailAlt)}</div><div class="inf"><h3>${draftTag(p)}${conceptTag(p)}${esc(p.title)}</h3><div class="o">${esc(p.org)}${p.date ? ' · ' + esc(p.date) : ''}</div></div></a>`).join('')}</div></section>
    <section class="cs2" id="c-experience"><h2>EXPERIENCE</h2>${C.experience.map(e => `<div class="cjob"><h3>${esc(e.company)}</h3><div class="r">${esc(e.role)}</div><div class="d">${esc(e.dates)}${e.location ? ' · ' + esc(e.location) : ''} · ${esc(e.industry)}</div><ul>${e.highlights.map(h => `<li class="hl">${esc(h)}</li>`).join('')}${e.duties.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>`).join('')}</section>
    ${vs.length ? `<section class="cs2" id="c-videos"><h2>VIDEO</h2><div class="vg">${vs.map(vTile).join('')}</div></section>` : `<div id="c-videos"></div>`}
    <section class="cs2" id="c-skills"><h2>SKILLS</h2><div class="cols">${C.skills.map(s => `<div><h3 class="k">${esc(s.name.toUpperCase())}</h3><ul class="list">${s.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
      ${has(C.tools) ? `<h3 class="k" style="margin-top:28px">TOOLS &amp; PLATFORMS</h3><div class="tools">${C.tools.map(t => `<div><h4>${esc(t.group.toUpperCase())}</h4><div class="chips">${t.items.map(i => `<span class="chip">${esc(i)}</span>`).join('')}</div></div>`).join('')}</div>` : ''}
      <h3 class="k" style="margin-top:28px">CERTIFICATIONS</h3><div class="certs">${C.certifications.map(c => `<div class="cert"><b>${esc(c.name)}</b>${c.issuer ? `<span>${esc(c.issuer)}</span>` : ''}</div>`).join('')}</div></section>
    <section class="cs2" id="c-foundation"><h2>FOUNDATION</h2>${C.foundation.logo ? `<a class="flogo" href="${esc(C.foundation.website || '#')}" target="_blank" rel="noopener"><img src="${esc(C.foundation.logo)}" alt="${esc(C.foundation.name)} logo" width="924" height="297"></a>` : ''}<p class="lead">${esc(C.foundation.name)}</p><div class="prose"><p>${esc(C.foundation.role)} · since ${esc(C.foundation.founded)}. ${esc(C.foundation.mission)}</p></div>${C.foundation.website ? `<a class="btn ghost" href="${esc(C.foundation.website)}" target="_blank" rel="noopener">Visit nnmhf.org ↗</a>` : ''}</section>
    <section class="cs2" id="c-resume"><h2>RÉSUMÉ</h2><div class="rbar">${C.resume.pdf ? `<a class="btn red" href="${esc(C.resume.pdf)}" download data-track="Resume Download">Download PDF</a><a class="btn ghost" href="${esc(C.resume.pdf)}" target="_blank" rel="noopener">Open in new tab ↗</a>` : `<button class="btn red" id="printCv2">Save as PDF</button>`}</div>${resumeHTML()}</section>
    <section class="cs2" id="c-contact"><h2>LET'S CREATE SOMETHING.</h2><div class="mail"><a href="mailto:${esc(P.email)}">${esc(P.email)}</a><button class="btn" id="copyMail2">Copy email</button></div><p class="cinfo"><span>${esc(P.locationLong)}</span></p><a class="btn red" href="#contact" id="toForm">Use the contact form →</a></section>`;
  $('#printCv2')?.addEventListener('click', () => { try { window.print() } catch (e) { toast('Printing is blocked in this preview — it works on the live site.') } });
  $('#copyMail2').addEventListener('click', () => copyText(P.email, 'Email address copied.'));
  $('#toForm').addEventListener('click', e => { e.preventDefault(); setView(false); location.hash = 'contact' });
}
function setView(classic, remember = true) {
  document.body.classList.toggle('classic', classic);
  const b = $('#viewBtn'); b.setAttribute('aria-pressed', classic);
  b.querySelector('.lbl').innerHTML = classic ? 'Interactive<span class="lbl-long"> view</span>' : 'Classic<span class="lbl-long"> view</span>';
  if (remember) LS.set('mc-view', classic ? 'classic' : 'interactive');
  if (classic) {
    BG.stop(); if (!panel.hidden) { panel.hidden = true; panel.classList.remove('in', 'out'); pbody.innerHTML = ''; document.body.classList.remove('sec'); stage.inert = false }
    renderClassic(); $('#classic').hidden = false; current = null;
    const h = location.hash.slice(1); if ($('#c-' + h)) $('#c-' + h).scrollIntoView(); else scrollTo(0, 0);
  } else {
    $('#classic').hidden = true; $('#classic').innerHTML = ''; BG.start(); route();
  }
  track('View Mode', { mode: classic ? 'classic' : 'interactive' });
}
$('#viewBtn').addEventListener('click', () => setView(!document.body.classList.contains('classic')));

/* =====================================================================
   ROUTER — #profile, #project-id, #video-id …
   ===================================================================== */
let lastHash = location.hash;
function route() {
  const prevHash = lastHash; lastHash = location.hash;
  const h = decodeURIComponent(location.hash.slice(1));
  const fromPage = prevHash !== location.hash;
  if (h.startsWith('project-') || h.startsWith('video-')) {
    const kind = h.startsWith('project-') ? 'project' : 'video', id = h.slice(kind.length + 1);
    if (!document.body.classList.contains('classic')) openSection(kind === 'project' ? 'portfolio' : 'videos');
    const alreadyOpen = !modal.hidden;
    if (kind === 'project') openProject(id, alreadyOpen ? undefined : fromPage && !!prevHash);
    else openVideo(id, alreadyOpen ? undefined : fromPage && !!prevHash);
    return;
  }
  closeModal(true);
  if (MENU.some(m => m.id === h)) openSection(h); else closeSection();
}
addEventListener('hashchange', route);

/* ---------------- global keyboard ---------------- */
addEventListener('keydown', e => {
  if (!$('#intro').hidden) { if (!['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) { e.preventDefault(); endIntro() } return }
  const tag = e.target.tagName, typing = /INPUT|TEXTAREA|SELECT/.test(tag) || e.target.isContentEditable;
  if (e.key === 'D' && e.shiftKey && !typing) {
    drafts = !drafts; SS.set('mc-drafts', drafts ? '1' : '0'); $('#dbadge').hidden = !drafts;
    toast(drafts ? 'Draft preview on — drafts are labelled DRAFT.' : 'Draft preview off.');
    if (document.body.classList.contains('classic')) renderClassic(); else { renderPreview(MENU[active]); if (current) { const c = current; current = null; openSection(c) } }
    return;
  }
  if (e.key === 'Escape') {
    if (!modal.hidden) { e.preventDefault(); Snd.back(); closeModal(); return }
    if (!panel.hidden && !typing) { e.preventDefault(); home(); return }
  }
  if (typing || !modal.hidden || document.body.classList.contains('classic')) return;
  if (panel.hidden) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); setActive(active + 1, { focus: true }) }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); setActive(active - 1, { focus: true }) }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0, { focus: true }) }
    else if (e.key === 'End') { e.preventDefault(); setActive(MENU.length - 1, { focus: true }) }
    else if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a,button')) { e.preventDefault(); go(MENU[active].id) }
  } else if (!e.target.closest('[role=tablist],.filt')) {
    if (e.key === 'ArrowRight' && e.altKey) stepSec(1);
    if (e.key === 'ArrowLeft' && e.altKey) stepSec(-1);
  }
});
// wheel on home steps through the menu
let wheelLock = 0;
stage.addEventListener('wheel', e => { if (!panel.hidden || Date.now() < wheelLock || Math.abs(e.deltaY) < 12) return; wheelLock = Date.now() + 180; setActive(active + (e.deltaY > 0 ? 1 : -1)) }, { passive: true });

/* =====================================================================
   INTRO (≤ 2.3 s, skippable, once per session)
   ===================================================================== */
const intro = $('#intro');
let introT;
function endIntro() {
  if (intro.hidden) return; clearTimeout(introT);
  SS.set('mc-intro', '1');
  intro.classList.add('out'); setTimeout(() => intro.hidden = true, 480);
  document.documentElement.style.setProperty('--d0', '120ms');
  restartEntrance();
}
function restartEntrance() { $$('.menu li, .por').forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '' }) }
$('#skipIntro').addEventListener('click', e => { e.stopPropagation(); endIntro() });
intro.addEventListener('click', endIntro);

/* =====================================================================
   BOOT
   ===================================================================== */
$('#dbadge').hidden = !drafts;
setActive(0, { silent: true, force: true });
const startClassic = LS.get('mc-view') === 'classic';
const deep = !!location.hash && location.hash !== '#menu';
if (startClassic) setView(true, false);
else {
  BG.start();
  const showIntro = !RM.matches && !deep && !(C.site.introOncePerSession && SS.get('mc-intro'));
  if (showIntro) { intro.hidden = false; document.documentElement.style.setProperty('--d0', '2000ms'); introT = setTimeout(endIntro, 1900) }
  route();
}
}
