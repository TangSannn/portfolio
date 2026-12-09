/* =========================================================
   JEREECODEE PORTFOLIO — extras.js
   1) Musik per section (otomatis ganti saat di-scroll)
   2) Foto "live" di hero (ganti otomatis + klik/tap ganti)
   Semua pengaturan ada di bagian CONFIG masing-masing.
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* =======================================================
     1) MUSIK PER SECTION
     Lagu dipilih lewat atribut data-music di <section>,
     contoh: <section id="about" data-music="about"> -> assets/audio/about.mp3
     ======================================================= */
  const MUSIC = {
    dir: 'assets/audio/',
    clipSeconds: 60,   // hanya diputar sepanjang ini lalu diulang (atur sesukamu)
    volume: 0.45,      // 0 - 1
    crossfadeMs: 900,  // lama transisi antar lagu
    edgeFade: 1.2,     // detik fade in/out di awal & akhir klip
    start: {           // (opsional) mulai dari detik ke-berapa. contoh: about: 12
      // home: 0, about: 0, skill: 0, experience: 0, projects: 0, contact: 0,
    },
  };

  (function music() {
    const sections = [...document.querySelectorAll('section[data-music]')];
    if (!sections.length) return;

    const tracks = {};           // nama -> { el, gain, start }
    let current = null;          // nama lagu section yang sedang aktif
    let enabled = false;         // sudah dinyalakan pengunjung?
    let raf = 0, last = 0;
    let pref = null;             // 'on' | 'off' | null (belum pernah memilih)
    try { pref = localStorage.getItem('jc-music'); } catch (e) { /* abaikan */ }

    /* ---------- tombol + petunjuk ---------- */
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'musicBtn';
    btn.className = 'music-btn btn-brut yellow';
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Nyalakan atau matikan musik');
    btn.innerHTML =
      '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      '<span class="music-state mono">MUSIK OFF</span>' +
      '<span class="music-track mono" aria-hidden="true"></span>';
    const hint = document.createElement('div');
    hint.className = 'music-hint mono';
    hint.textContent = '♪ Klik di mana saja untuk menyalakan musik';
    document.body.append(btn, hint);

    const stateTxt = $('.music-state', btn);
    const trackTxt = $('.music-track', btn);

    function paintUI() {
      btn.classList.toggle('playing', enabled);
      btn.setAttribute('aria-pressed', String(enabled));
      stateTxt.textContent = enabled ? 'MUSIK ON' : 'MUSIK OFF';
      trackTxt.textContent = current ? '♪ ' + current.toUpperCase() : '';
    }

    /* ---------- bikin <audio> saat pertama dibutuhkan ---------- */
    function getTrack(name) {
      if (tracks[name]) return tracks[name];
      const el = new Audio(MUSIC.dir + name + '.mp3');
      el.preload = 'auto';
      el.volume = 0;
      const t = { el, gain: 0, start: MUSIC.start[name] || 0 };
      if (t.start) {
        el.addEventListener('loadedmetadata', () => {
          if (el.currentTime < t.start) el.currentTime = t.start;
        }, { once: true });
      }
      tracks[name] = t;
      return t;
    }

    function startTrack(name) {
      const t = getTrack(name);
      if (!t.el.paused) return Promise.resolve();
      return t.el.play();
    }

    /* ---------- loop animasi: crossfade + fade tepi klip ---------- */
    function frame(now) {
      const dt = now - last; last = now;
      let busy = false;
      for (const name in tracks) {
        const t = tracks[name];
        const goal = enabled && name === current ? 1 : 0;
        if (t.gain !== goal) {
          const step = dt / MUSIC.crossfadeMs;
          t.gain = goal > t.gain ? Math.min(goal, t.gain + step) : Math.max(goal, t.gain - step);
        }
        if (t.gain > 0 || goal > 0) {
          busy = true;
          const dur = t.el.duration;
          const len = Math.min(MUSIC.clipSeconds, isFinite(dur) ? dur - t.start : Infinity);
          const pos = t.el.currentTime - t.start;
          if (t.el.ended || pos >= len) {          // klip habis -> ulang dari awal klip
            t.el.volume = 0;
            t.el.currentTime = t.start;
            if (t.el.paused && goal) t.el.play().catch(() => {});
            continue;
          }
          const env = clamp(Math.min(pos / MUSIC.edgeFade, (len - pos) / MUSIC.edgeFade));
          t.el.volume = clamp(MUSIC.volume * t.gain * env);
        } else if (!t.el.paused) {
          t.el.pause();
        }
      }
      raf = busy ? requestAnimationFrame(frame) : 0;
    }
    function kick() {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    /* ---------- nyalakan / matikan ---------- */
    function enable(save) {
      enabled = true;
      paintUI();
      const p = current ? startTrack(current) : Promise.resolve();
      return p.then(() => {
        if (save) { try { localStorage.setItem('jc-music', 'on'); } catch (e) { /* abaikan */ } }
        hint.classList.remove('show');
        disarm();
        kick();
      }).catch(() => {           // diblokir browser -> tunggu interaksi berikutnya
        enabled = false;
        paintUI();
      });
    }
    function disable() {
      enabled = false;
      try { localStorage.setItem('jc-music', 'off'); } catch (e) { /* abaikan */ }
      hint.classList.remove('show');
      disarm();
      paintUI();
      kick();                    // fade out, lalu pause otomatis
    }
    btn.addEventListener('click', () => (enabled ? disable() : enable(true)));

    /* ---------- browser menolak autoplay: nyalakan di interaksi pertama ---------- */
    const GESTURES = ['pointerup', 'touchend', 'keydown'];
    function onGesture(e) {
      if (e.target && e.target.closest && e.target.closest('#musicBtn')) return;
      if (e.type === 'keydown' && e.key === 'Escape') return;
      enable(true);
    }
    function arm() { GESTURES.forEach((ev) => addEventListener(ev, onGesture, { passive: true })); }
    function disarm() { GESTURES.forEach((ev) => removeEventListener(ev, onGesture)); }
    if (pref !== 'off') {
      arm();
      setTimeout(() => { if (!enabled) hint.classList.add('show'); }, 1200);
      setTimeout(() => hint.classList.remove('show'), 11000);
    }

    /* ---------- pindah lagu mengikuti section di tengah layar ---------- */
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const name = e.target.dataset.music;
        if (!name || name === current) return;
        current = name;
        paintUI();
        if (enabled) { startTrack(name).catch(() => {}); kick(); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => obs.observe(s));

    /* ---------- hening saat tab disembunyikan ---------- */
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        for (const n in tracks) tracks[n].el.pause();
      } else if (enabled && current) {
        startTrack(current).catch(() => {});
        kick();
      }
    });

    paintUI();
  })();

  /* =======================================================
     2) FOTO "LIVE" DI HERO
     Ganti otomatis tiap beberapa detik, atau klik / tap foto.
     ======================================================= */
  const LIVE = {
    intervalMs: 3500,   // jeda ganti foto otomatis
    photos: [
      // pos = bagian foto yang dijaga (object-position) supaya wajah tidak terpotong
      { src: 'assets/img/profile.jpg',        pos: '50% 28%' },
      { src: 'assets/img/gallery/foto-2.jpg', pos: '50% 22%' },
      { src: 'assets/img/gallery/foto-3.jpg', pos: '50% 38%' },
      { src: 'assets/img/gallery/foto-4.jpg', pos: '45% 38%' },
      { src: 'assets/img/gallery/foto-5.jpg', pos: '50% 30%' },
    ],
  };

  (function livePhoto() {
    const box = $('#livePhoto');
    if (!box || LIVE.photos.length < 2) return;

    const n = LIVE.photos.length;
    box.textContent = '';
    box.style.setProperty('--live-dur', LIVE.intervalMs + 'ms');

    const slides = LIVE.photos.map((p, i) => {
      const img = new Image();
      img.src = p.src;
      img.alt = 'Foto Purnomo Jeremy Bambang (' + (i + 1) + ' dari ' + n + ')';
      img.className = 'slide';
      img.draggable = false;
      img.decoding = 'async';
      img.style.objectPosition = p.pos;
      box.appendChild(img);
      return img;
    });

    const bars = document.createElement('div');
    bars.className = 'live-bars';
    bars.setAttribute('aria-hidden', 'true');
    bars.innerHTML = LIVE.photos.map(() => '<span><i></i></span>').join('');
    const badge = document.createElement('div');
    badge.className = 'live-badge mono';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = '<b class="live-dot"></b>LIVE <span id="liveCount"></span>';
    box.append(bars, badge);

    const barEls = [...bars.children];
    const count = $('#liveCount', badge);
    const autoplay = !reduceMotion;

    let idx = 0, timer = 0, startedAt = 0, remaining = LIVE.intervalMs;
    let tabHidden = document.hidden, offscreen = false;

    function paint() {
      slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
      barEls.forEach((b, i) => {
        b.classList.toggle('done', i < idx);
        b.classList.toggle('run', i === idx);
      });
      count.textContent = (idx + 1) + '/' + n;
    }
    function schedule(ms) {
      clearTimeout(timer);
      if (!autoplay) return;
      remaining = ms;
      startedAt = performance.now();
      timer = setTimeout(() => go(idx + 1), ms);
    }
    function go(i) {
      idx = (i + n) % n;
      paint();
      bars.classList.remove('paused');
      schedule(LIVE.intervalMs);
    }
    function setPaused() {
      const should = tabHidden || offscreen;
      if (should && timer) {
        clearTimeout(timer); timer = 0;
        remaining = Math.max(200, remaining - (performance.now() - startedAt));
        bars.classList.add('paused');
      } else if (!should && !timer && autoplay) {
        bars.classList.remove('paused');
        schedule(remaining);
      }
    }

    // klik / tap / keyboard -> foto berikutnya
    box.addEventListener('click', () => go(idx + 1));
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
    });

    document.addEventListener('visibilitychange', () => { tabHidden = document.hidden; setPaused(); });
    new IntersectionObserver(([e]) => { offscreen = !e.isIntersecting; setPaused(); }, { threshold: 0.2 }).observe(box);

    go(0);
  })();
})();
