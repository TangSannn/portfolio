/* =========================================================
   JEREECODEE PORTFOLIO — script.js
   Semua data (skill, pengalaman, project) ada di bagian DATA
   di bawah ini, jadi gampang kamu ubah sendiri.
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;

  /* =======================================================
     DATA — EDIT DI SINI
     ======================================================= */
  const CONFIG = {
    email: 'purnomojbambang@gmail.com',
    linkedin: 'https://www.linkedin.com/in/purnomo-j-bambang-714554329/',
    cv: 'assets/Purnomo_Jeremy_Bambang_CV.pdf',
  };

  // Teks yang berganti-ganti di bawah judul hero
  const ROLES = [
    'Mahasiswa Teknik Informatika',
    'Web Developer',
    'Koordinator Kepanitiaan',
    'Fast learner & team player',
  ];

  // Marquee tech stack. icon: kelas devicon / bootstrap-icons
  const TECH_A = [
    { n: 'HTML5', t: 'WEB', i: 'devicon-html5-plain colored' },
    { n: 'CSS3', t: 'WEB', i: 'devicon-css3-plain colored' },
    { n: 'JavaScript', t: 'WEB', i: 'devicon-javascript-plain colored' },
    { n: 'Bootstrap', t: 'UI', i: 'devicon-bootstrap-plain colored' },
    { n: 'PHP', t: 'BACKEND', i: 'devicon-php-plain colored' },
    { n: 'Laravel', t: 'FRAMEWORK', i: 'devicon-laravel-plain colored' },
    { n: 'MySQL', t: 'DATABASE', i: 'devicon-mysql-plain colored' },
    { n: 'Python', t: 'BASIC', i: 'devicon-python-plain colored' },
    { n: 'C++', t: 'BASIC', i: 'devicon-cplusplus-plain colored' },
  ];
  const TECH_B = [
    { n: 'VS Code', t: 'EDITOR', i: 'devicon-vscode-plain colored' },
    { n: 'XAMPP', t: 'SERVER', i: 'bi bi-hdd-network-fill' },
    { n: 'NetBeans', t: 'IDE', i: 'devicon-netbeans-plain colored' },
    { n: 'RStudio', t: 'DATA', i: 'devicon-r-plain colored' },
    { n: 'Packet Tracer', t: 'NETWORK', i: 'bi bi-diagram-3-fill' },
    { n: 'Google Maps API', t: 'API', i: 'bi bi-geo-alt-fill' },
    { n: 'WhatsApp API', t: 'API', i: 'bi bi-whatsapp' },
    { n: 'Microsoft Office', t: 'OFFICE', i: 'bi bi-file-earmark-word-fill' },
    { n: 'Zoom & Meet', t: 'COLLAB', i: 'bi bi-camera-video-fill' },
  ];

  // Skill bar: level 1–5 (silakan sesuaikan dengan penilaianmu sendiri)
  const SKILLS = [
    { n: 'HTML & CSS', level: 4 },
    { n: 'JavaScript', level: 3 },
    { n: 'PHP & Laravel', level: 3 },
    { n: 'MySQL / Database', level: 3 },
    { n: 'Python', level: 2 },
    { n: 'C++', level: 2 },
  ];

  const TOOLKIT = [
    { g: 'LANGUAGES', c: 'var(--blue)', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python', 'C++', 'R'] },
    { g: 'FRAMEWORK', c: 'var(--pink)', items: ['Laravel', 'Bootstrap'] },
    { g: 'DATABASE', c: 'var(--green)', items: ['MySQL (XAMPP)'] },
    { g: 'API', c: 'var(--orange)', items: ['Google Maps API', 'WhatsApp API'] },
    { g: 'TOOLS', c: 'var(--yellow)', items: ['VS Code', 'Apache NetBeans', 'RStudio', 'Cisco Packet Tracer', 'Crocclip', 'Antigravity', 'Gemini', 'Claude'] },
    { g: 'OFFICE & MEET', c: 'var(--blue)', items: ['Microsoft Office', 'Zoom', 'Google Meet', 'Microsoft Teams'] },
    { g: 'SOFT SKILLS', c: 'var(--pink)', items: ['Berpikir kritis', 'Komunikasi efektif', 'Public speaking', 'Adaptif', 'Kepemimpinan'] },
  ];

  // Pengalaman (urut dari terbaru). Foto & sertifikat otomatis dari folder assets/exp/<folder>
  // photos: jumlah foto (01.jpg, 02.jpg, ...). cert: 'jpg' | 'pdf' | null
  // Kalau ada sertifikat PDF, pastikan ada juga sertifikat.jpg (preview) dan sertifikat.pdf
  const EXPERIENCES = [
    {
      id: 'mubes', folder: 'mubes', photos: 3, cert: null,
      title: 'Musyawarah Besar HIMAKA', role: 'Koordinator Lapangan',
      period: 'Sep 2026 – Okt 2026', place: 'Cengkareng, Jakarta Barat',
      tags: ['Operasional', 'Leadership', 'Koordinasi'],
      short: 'Memegang kendali teknis dan alur acara di lokasi selama sidang berlangsung.',
      text: [
        'Di Musyawarah Besar HIMAKA, saya dipercaya sebagai Koordinator Lapangan yang mengendalikan teknis operasional dan alur kegiatan di lokasi acara. Saya memastikan ruangan, fasilitas, dan operasional kepanitiaan siap digunakan, lalu mengawasi situasi serta menangani kendala teknis di lapangan secara cepat dan tepat.',
        'Saya juga menjadi jembatan komunikasi operasional antara panitia dan Kahim (Ketua Himpunan), memberikan arahan teknis, dan memimpin briefing evaluasi harian bagi seluruh divisi. Selama acara, saya turut mengawal agenda sidang, mulai dari pembahasan AD/ART, Laporan Pertanggungjawaban (LPJ), hingga serah terima jabatan Ketua dan Wakil Ketua Himpunan yang baru.',
      ],
    },
    {
      id: 'gelora', folder: 'gelora', photos: 6, cert: 'jpg',
      title: 'Karisma Gelora', role: 'Wakil Koordinator Divisi Kesehatan',
      period: 'Jul 2026 – Sep 2026', place: 'Cengkareng, Jakarta Barat',
      tags: ['Kesehatan', 'Manajemen tim', 'Pendampingan'],
      short: 'Mendampingi koordinator dan menjaga peserta tetap sehat selama rangkaian Karisma.',
      text: [
        'Di Karisma Gelora, saya menjabat sebagai Wakil Koordinator Divisi Kesehatan. Peran saya adalah mendampingi dan mewakili koordinator dalam menjalankan tugas serta tanggung jawab divisi, sekaligus membantu mengoordinasikan seluruh staf agar bisa bekerja secara efektif.',
        'Tujuan utama saya adalah memastikan peserta tetap berada dalam kondisi bersih, nyaman, dan sehat selama seluruh rangkaian kegiatan Karisma berlangsung.',
      ],
    },
    {
      id: 'funtastic', folder: 'funtastic', photos: 0, cert: null,
      title: 'Funtastic HIMAKA', role: 'Staff K4 (Keamanan, Ketertiban, Kebersihan, Kesehatan)',
      period: 'Jun 2026 – Sep 2026', place: 'Cengkareng, Jakarta Barat',
      tags: ['Keamanan', 'Ketertiban', 'Kesehatan'],
      short: 'Menjaga keamanan, ketertiban, kebersihan, dan kesehatan peserta selama perlombaan.',
      text: [
        'Sebagai Staff K4 di Funtastic HIMAKA, saya bertanggung jawab pada bidang Keamanan, Ketertiban, Kebersihan, dan Kesehatan selama kegiatan berlangsung. Saya membantu peserta menjaga kesehatan dan kenyamanan mereka selama mengikuti pertandingan dan rangkaian perlombaan.',
        'Saya juga ikut menyusun pemetaan (mapping) alur kegiatan dan alur koordinasi, lalu berjaga di titik-titik yang sudah ditentukan agar acara tetap kondusif bagi seluruh peserta dan pemain.',
      ],
    },
    {
      id: 'semnas', folder: 'semnas', photos: 3, cert: 'pdf',
      title: 'Seminar Nasional HIMAKA', role: 'Koordinator Divisi Humas',
      period: 'Apr 2026 – Jun 2026', place: 'Cengkareng, Jakarta Barat',
      tags: ['Humas', 'Komunikasi', 'Publikasi'],
      short: 'Mengoordinasikan komunikasi dengan pemateri, moderator, tamu, dan peserta seminar.',
      text: [
        'Di Seminar Nasional HIMAKA, saya menjadi Koordinator Divisi Humas yang mengoordinasikan komunikasi dengan pemateri, moderator, tamu undangan, dan peserta. Saya mengatur pengiriman surat undangan dan TOR pemateri, serta menjalankan briefing untuk pemateri dan moderator.',
        'Saya juga mengelola kebutuhan registrasi peserta, mulai dari membuat form pendaftaran sampai menyiapkan meja registrasi di hari acara. Di sisi publikasi, saya mengarahkan pembuatan caption dan konten seminar di setiap tahap, dan membuat jarkoman rapat supaya informasi kegiatan tersampaikan dengan baik kepada panitia dan peserta.',
      ],
    },
    {
      id: 'lkmm', folder: 'lkmm', photos: 6, cert: null,
      title: 'LKMM PRA-TD', role: 'Koordinator Divisi Kesehatan',
      period: 'Des 2025 – Feb 2026', place: 'Cengkareng, Jakarta Barat',
      tags: ['Kesehatan', 'Leadership', 'Perencanaan'],
      short: 'Memimpin divisi kesehatan: pendataan, logistik medis, dan penjagaan selama kegiatan.',
      text: [
        'Di LKMM PRA-TD, saya dipercaya sebagai Koordinator Divisi Kesehatan yang mengoordinasikan seluruh kebutuhan kesehatan peserta dan panitia. Sebelum acara, saya membuat dan mengelola link pendataan kesehatan, mendata obat-obatan dan perlengkapan medis yang dibutuhkan, lalu memastikan semuanya tersedia untuk pertolongan pertama.',
        'Saat acara berlangsung, saya membagi tugas PJ atau kelompok di setiap pleton, menentukan petugas yang berjaga di ruang kesehatan, dan menyusun mapping tempat berjaga pada hari pelaksanaan. Saya juga membantu memberi penanganan awal bagi peserta atau panitia yang mengalami keluhan, berkoordinasi dengan divisi lain bila ada yang butuh bantuan, dan memastikan ruang kesehatan siap dipakai sebagai tempat istirahat atau penanganan sementara.',
      ],
    },
    {
      id: 'arcana', folder: 'arcana', photos: 6, cert: 'pdf',
      title: 'Karisma Arcana', role: 'Anggota Divisi Healer',
      period: 'Jul 2025 – Sep 2025', place: 'Cengkareng, Jakarta Barat',
      tags: ['Pertolongan pertama', 'Kesiapsiagaan', 'Kerja sama tim'],
      short: 'Pengalaman kepanitiaan pertama: menjaga kesehatan peserta dan panitia.',
      text: [
        'Karisma Arcana adalah salah satu pengalaman kepanitiaan pertama saya di kampus. Sebagai anggota Divisi Healer, saya bertanggung jawab menjaga kesehatan dan memberikan pertolongan pertama kepada peserta maupun panitia selama kegiatan berlangsung.',
        'Saya mencari dan berkoordinasi dengan klinik atau fasilitas kesehatan terdekat agar kesiapsiagaan medis terjamin, dan bekerja sama dengan divisi lain supaya seluruh rangkaian acara berjalan lancar dan aman.',
      ],
    },
  ];

  // Project. image: isi path screenshot (mis. 'assets/img/sehealth.jpg') kalau sudah punya.
  const PROJECTS = [
    {
      id: 'sehealth', status: 'live', kicker: 'Website kesehatan digital',
      title: 'SeHealth', url: 'https://sehealth.infy.click/', image: '',
      color: '#2fd07c', short: 'Website kesehatan mental & fisik yang mendukung SDGs poin ke-3.',
      tags: ['PHP', 'Antigravity', 'Gemini', 'SDGs 3'],
      text: [
        'SeHealth adalah website kesehatan digital yang mendukung SDGs poin ke-3 (Good Health and Well-Being), dengan tujuan meningkatkan kepedulian pengguna terhadap kesehatan mental dan fisik. Di proyek ini saya memimpin tim: membagi tugas, mengatur alur kerja, dan memastikan proyek selesai bersama anggota tim.',
        'Website dikembangkan dengan PHP dan memanfaatkan Antigravity serta Gemini sebagai alat bantu pengembangan (AI-assisted development).',
      ],
      features: ['Tes kesehatan mental PHQ-9 dan GAD-7', 'Cek kesehatan fisik (perhitungan BMI)', 'Ruang Marah untuk menyalurkan emosi secara sehat', 'Aktivitas & Mood Tracker untuk membantu mengelola stres harian'],
    },
    {
      id: 'travling', status: 'live', kicker: 'Aplikasi wisata berbasis web',
      title: 'Travling', url: 'https://travling.gt.tc/', image: '',
      color: '#ffd21f', short: 'Aplikasi web untuk mengenal dan mencari tempat wisata populer di Yogyakarta.',
      tags: ['HTML', 'CSS', 'JavaScript', 'XAMPP', 'Google Maps API'],
      text: [
        'Travling adalah aplikasi berbasis web yang membantu wisatawan mengenal dan mencari lokasi wisata populer di Yogyakarta. Antarmukanya dibangun dengan HTML, CSS, dan JavaScript supaya mudah digunakan dan informatif.',
        'Database dikelola menggunakan XAMPP untuk mendukung fitur login dan penyimpanan data aplikasi. Lokasi wisata ditampilkan lewat integrasi Google Maps API, dalam tampilan peta 2D maupun 3D langsung di dalam website.',
      ],
      features: ['Login pengguna', 'Pencarian dan informasi tempat wisata', 'Peta 2D dan 3D dengan Google Maps API'],
    },
    {
      id: 'sedukara', status: 'wip', kicker: 'Website pemesanan kafe',
      title: 'SeduKara', url: '', image: '',
      color: '#ff4d8d', short: 'Website pemesanan mandiri untuk kafe kampus. Deploy segera hadir.',
      tags: ['Laravel', 'MySQL', 'QRIS', 'Google Maps API', 'WhatsApp API'],
      text: [
        'SeduKara adalah website pemesanan kafe berbasis Laravel untuk mengatasi antrean padat di kafe kampus akibat keterbatasan tempat, sehingga transaksi jadi lebih efisien bagi pelanggan maupun staf. Pelanggan cukup memesan secara online dengan pembayaran digital lewat QRIS, lalu mengambil pesanan di lokasi.',
        'Saya merancang dan membangun database MySQL untuk mendukung login, pemesanan, manajemen produk, dan dashboard admin. Sistem ini juga punya mode Member & Guest: member bisa mengumpulkan dan memakai Loyalty Points, sementara tamu tetap bisa bertransaksi tanpa login.',
      ],
      features: ['Riwayat transaksi dengan unduh struk PDF', 'Dashboard admin: pendapatan, pesanan, menu terlaris, member baru, jam ramai, stok menipis', 'Laporan keuangan harian, mingguan, dan bulanan', 'Google Maps API untuk lokasi & WhatsApp API untuk hubungi admin'],
    },
  ];

  /* =======================================================
     UTIL
     ======================================================= */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =======================================================
     TEMA
     ======================================================= */
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    root.setAttribute('data-bs-theme', t);
    try { localStorage.setItem('jc-theme', t); } catch (e) { /* abaikan */ }
    $('#themeText').textContent = t === 'dark' ? 'LIGHT' : 'DARK';
    $('#themeIcon').className = t === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    document.dispatchEvent(new CustomEvent('themechange'));
  }
  $('#themeBtn').addEventListener('click', () => {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
  applyTheme(root.getAttribute('data-theme') || 'light');

  /* =======================================================
     NAVBAR: progress bar, link aktif, tutup menu mobile
     ======================================================= */
  const progress = $('#progress');
  function onScroll() {
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navLinks = $$('.nav-links .nav-link');
  const sectionIds = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) secObs.observe(el); });

  $$('#mainNav a').forEach((a) => a.addEventListener('click', () => {
    const c = $('#mainNav');
    if (c.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(c).hide();
  }));

  /* =======================================================
     KURSOR CUSTOM
     ======================================================= */
  if (matchMedia('(pointer: fine)').matches && !reduceMotion) {
    const dot = $('#cursor');
    let tx = 0, ty = 0, cx = 0, cy = 0;
    addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; dot.style.opacity = 1; });
    document.addEventListener('mouseleave', () => { dot.style.opacity = 0; });
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      dot.style.left = cx + 'px'; dot.style.top = cy + 'px';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', (e) => {
      dot.classList.toggle('big', !!e.target.closest('a, button, .item-card, .thumb, .tech, input'));
    });
  }

  /* =======================================================
     HERO: teks mengetik + tilt foto
     ======================================================= */
  (function typeRoles() {
    const el = $('#roleText');
    if (reduceMotion) { el.textContent = ROLES[0]; return; }
    let r = 0, c = 0, del = false;
    function tick() {
      const word = ROLES[r];
      el.textContent = word.slice(0, c);
      let wait = del ? 35 : 80;
      if (!del && c === word.length) { del = true; wait = 1400; }
      else if (del && c === 0) { del = false; r = (r + 1) % ROLES.length; wait = 300; }
      c += del ? -1 : 1;
      setTimeout(tick, wait);
    }
    tick();
  })();

  (function tilt() {
    const wrap = $('#tilt');
    if (!wrap || reduceMotion || !matchMedia('(pointer: fine)').matches) return;
    const card = $('.photo-card', wrap);
    wrap.addEventListener('mousemove', (e) => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--ry', (x * 12) + 'deg');
      card.style.setProperty('--rx', (-y * 12) + 'deg');
    });
    wrap.addEventListener('mouseleave', () => {
      card.style.setProperty('--ry', '0deg'); card.style.setProperty('--rx', '0deg');
    });
  })();

  /* =======================================================
     TERMINAL INTERAKTIF
     ======================================================= */
  (function terminal() {
    const body = $('#termBody');
    const form = $('#termForm');
    const input = $('#termInput');
    const history = [];
    let hIdx = 0;

    function line(html, cls = '') {
      const d = document.createElement('div');
      d.className = 'ln ' + cls;
      d.innerHTML = html;
      body.appendChild(d);
      body.scrollTop = body.scrollHeight;
    }
    const link = (href, label, ext = true) => `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;

    const commands = {
      help: () => {
        line('Perintah yang tersedia:', 'yl');
        line('  about      siapa saya');
        line('  skills     kemampuan teknis');
        line('  exp        pengalaman kepanitiaan');
        line('  projects   daftar project');
        line('  contact    cara menghubungi saya');
        line('  cv         buka CV');
        line('  theme      ganti tema terang/gelap');
        line('  goto <x>   pindah ke section (about, skills, experience, projects, contact)');
        line('  clear      bersihkan layar');
      },
      about: () => {
        line('Purnomo Jeremy Bambang (Jeree)', 'pk');
        line('Mahasiswa Semester 5 Teknik Informatika, Institut Teknologi PLN.');
        line('IPK 3.96. Suka bangun website dan mimpin tim kepanitiaan.');
      },
      skills: () => {
        line('Web   : HTML, CSS, JavaScript, PHP, Laravel, Bootstrap', 'ok');
        line('Data  : MySQL (XAMPP)');
        line('Lain  : Python, C++, R, Cisco Packet Tracer');
        line('Soft  : berpikir kritis, komunikasi, public speaking', 'dim');
      },
      exp: () => {
        EXPERIENCES.forEach((e) => line(`• ${e.title} <span class="dim">— ${e.role} (${e.period})</span>`));
        line('Ketik "goto experience" untuk membuka detailnya.', 'dim');
      },
      projects: () => {
        PROJECTS.forEach((p) => line(`• ${p.title} ${p.url ? '→ ' + link(p.url, p.url) : '<span class="yl">[segera hadir]</span>'}`));
      },
      contact: () => {
        line('LinkedIn : ' + link(CONFIG.linkedin, 'purnomo-j-bambang'), 'ok');
        line('Email    : ' + link('mailto:' + CONFIG.email, CONFIG.email, false), 'ok');
      },
      cv: () => { line('Membuka CV...', 'ok'); window.open(CONFIG.cv, '_blank'); },
      theme: () => { $('#themeBtn').click(); line('Tema diganti.', 'ok'); },
      clear: () => { body.innerHTML = ''; },
      goto: (arg) => {
        const map = { home: 'hero', about: 'about', skills: 'skills', skill: 'skills', exp: 'experience', experience: 'experience', projects: 'projects', project: 'projects', contact: 'contact' };
        const id = map[(arg || '').toLowerCase()];
        if (!id) return line('Section tidak ditemukan. Coba: about, skills, experience, projects, contact.', 'pk');
        line('Menuju ' + id + '...', 'ok');
        document.getElementById(id).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      },
      sudo: (arg) => line(/hire/i.test(arg || '') ? 'Permission granted. Silakan hubungi lewat perintah "contact" :)' : 'Nice try.', 'yl'),
    };

    function run(raw) {
      const txt = raw.trim();
      if (!txt) return;
      line(`<span class="pk">jeree@portfolio:~$</span> ${txt.replace(/</g, '&lt;')}`);
      const [cmd, ...rest] = txt.split(/\s+/);
      const fn = commands[cmd.toLowerCase()];
      if (fn) fn(rest.join(' ')); else line(`command not found: ${cmd.replace(/</g, '&lt;')}. Ketik "help".`, 'pk');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      history.push(input.value); hIdx = history.length;
      run(input.value);
      input.value = '';
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' && history.length) { hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx]; e.preventDefault(); }
      if (e.key === 'ArrowDown' && history.length) { hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ''; e.preventDefault(); }
    });
    $$('.term-hints button').forEach((b) => b.addEventListener('click', () => run(b.dataset.cmd)));

    // Intro otomatis
    const intro = [
      ['<span class="pk">jeree@portfolio:~$</span> ./hello', ''],
      ['✓ Memuat profil: Purnomo Jeremy Bambang', 'ok'],
      ['✓ Status: kuliah Teknik Informatika, semester 5', 'ok'],
      ['✓ Mode: belajar, membangun, dan memimpin tim', 'ok'],
      ['Ketik <span class="yl">help</span> atau klik tombol di bawah untuk mulai.', 'dim'],
    ];
    intro.forEach(([t, c], i) => setTimeout(() => line(t, c), reduceMotion ? 0 : 500 + i * 450));
  })();

  /* =======================================================
     COUNTER ANGKA
     ======================================================= */
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || '0', 10);
      if (reduceMotion) { el.textContent = target.toFixed(dec); countObs.unobserve(el); return; }
      const t0 = performance.now(), dur = 1400;
      (function step(now) {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(dec);
        if (p < 1) requestAnimationFrame(step);
      })(t0);
      countObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('.count').forEach((el) => countObs.observe(el));

  /* =======================================================
     MARQUEE TECH STACK
     ======================================================= */
  function fillMarquee(id, list) {
    const track = $(id);
    const html = list.map((t) => `<span class="tech"><i class="${t.i}"></i>${t.n}<small>| ${t.t}</small></span>`).join('');
    track.innerHTML = html + html + html + html; // digandakan agar loop mulus
    // 4 salinan = 2 set untuk -50% translate
    track.style.setProperty('--n', list.length);
  }
  fillMarquee('#marqueeA', TECH_A);
  fillMarquee('#marqueeB', TECH_B);

  /* =======================================================
     SKILL BARS & TOOLKIT
     ======================================================= */
  (function skills() {
    const wrap = $('#skillBars');
    wrap.innerHTML = SKILLS.map((s, idx) => {
      const segs = Array.from({ length: 10 }, (_, i) => `<i class="${i < s.level * 2 ? 'on' : ''}" style="--i:${i}"></i>`).join('');
      return `<div><div class="sk-head"><span>${String(idx + 1).padStart(2, '0')} / ${s.n.toUpperCase()}</span><span>${s.level}/5</span></div><div class="sk-bar">${segs}</div></div>`;
    }).join('');
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { $$('.sk-bar', wrap).forEach((b) => b.classList.add('go')); obs.disconnect(); }
    }), { threshold: 0.3 });
    obs.observe(wrap);

    $('#toolkit').innerHTML = TOOLKIT.map((g) => `
      <div class="tk-group">
        <div class="tk-label"><span style="color:${g.c}">◆</span> ${g.g}</div>
        <div class="tk-items">${g.items.map((i) => `<span class="tk-item">${i}</span>`).join('')}</div>
      </div>`).join('');
  })();

  /* =======================================================
     MODAL (pengalaman & project)
     ======================================================= */
  const modalEl = $('#detailModal');
  const modal = new bootstrap.Modal(modalEl);
  const detailBody = $('#detailBody');
  let viewerState = null;

  const expPath = (e, f) => `assets/exp/${e.folder}/${f}`;
  function expMedia(e) {
    const items = [];
    for (let i = 1; i <= e.photos; i++) items.push({ src: expPath(e, String(i).padStart(2, '0') + '.jpg'), label: 'FOTO ' + i, cert: false });
    if (e.cert) items.push({ src: expPath(e, 'sertifikat.jpg'), label: 'SERTIFIKAT', cert: true, pdf: e.cert === 'pdf' ? expPath(e, 'sertifikat.pdf') : null });
    return items;
  }

  function renderViewer(items, title) {
    viewerState = { items, idx: 0, title };
    const thumbs = items.map((m, i) => `
      <button type="button" class="thumb ${i === 0 ? 'active' : ''}" data-i="${i}" aria-label="${m.label}">
        <img src="${m.src}" alt="" loading="lazy">${m.cert ? '<span class="tcert">SERTIFIKAT</span>' : ''}
      </button>`).join('');
    return `
      <div class="viewer">
        <a class="viewer-main" id="vMainLink" href="${items[0].src}" target="_blank" rel="noopener" title="Klik untuk buka ukuran penuh">
          <img id="vMain" src="${items[0].src}" alt="${title} - ${items[0].label}">
          <span class="sticker pink viewer-badge" id="vBadge">${items[0].label}</span>
        </a>
        ${items.length > 1 ? `
        <button type="button" class="btn-brut sm white viewer-nav prev" id="vPrev" aria-label="Sebelumnya"><i class="bi bi-chevron-left"></i></button>
        <button type="button" class="btn-brut sm white viewer-nav next" id="vNext" aria-label="Berikutnya"><i class="bi bi-chevron-right"></i></button>` : ''}
        <div class="viewer-thumbs" id="vThumbs">${thumbs}</div>
        <div id="vPdf"></div>
      </div>`;
  }
  function showMedia(i) {
    if (!viewerState) return;
    const { items, title } = viewerState;
    viewerState.idx = (i + items.length) % items.length;
    const m = items[viewerState.idx];
    const img = $('#vMain');
    img.src = m.src; img.alt = `${title} - ${m.label}`;
    $('#vMainLink').href = m.src;
    $('#vBadge').textContent = m.label;
    $$('.thumb').forEach((t, k) => t.classList.toggle('active', k === viewerState.idx));
    const act = $('.thumb.active'); if (act) act.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    $('#vPdf').innerHTML = m.pdf ? `<a class="btn-brut sm yellow mt-3" href="${m.pdf}" target="_blank" rel="noopener"><i class="bi bi-file-earmark-pdf-fill"></i> BUKA SERTIFIKAT (PDF)</a>` : '';
  }
  detailBody.addEventListener('click', (e) => {
    const th = e.target.closest('.thumb');
    if (th) return showMedia(+th.dataset.i);
    if (e.target.closest('#vPrev')) return showMedia(viewerState.idx - 1);
    if (e.target.closest('#vNext')) return showMedia(viewerState.idx + 1);
  });
  modalEl.addEventListener('keydown', (e) => {
    if (!viewerState || !$('#vMain')) return;
    if (e.key === 'ArrowLeft') showMedia(viewerState.idx - 1);
    if (e.key === 'ArrowRight') showMedia(viewerState.idx + 1);
  });
  modalEl.addEventListener('hidden.bs.modal', () => { detailBody.innerHTML = ''; viewerState = null; });

  function openExperience(id) {
    const e = EXPERIENCES.find((x) => x.id === id);
    const media = expMedia(e);
    $('#detailLabel').textContent = 'EXPERIENCE // ' + e.id.toUpperCase();
    detailBody.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-5 dm-text">
          <div class="dm-meta">
            <span class="sticker yellow">${e.period}</span>
            <span class="chip">${e.place}</span>
          </div>
          <h2 class="dm-title">${e.title}</h2>
          <div class="dm-role mb-3">${e.role}</div>
          ${e.text.map((p) => `<p>${p}</p>`).join('')}
          <div class="tags mt-3">${e.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
        <div class="col-lg-7">
          ${media.length ? renderViewer(media, e.title) : '<div class="no-doc">Dokumentasi untuk kegiatan ini belum tersedia. Segera ditambahkan.</div>'}
          ${media.length && !e.cert ? '<div class="no-doc mt-3">Kegiatan ini belum punya sertifikat, jadi yang ditampilkan hanya dokumentasi foto.</div>' : ''}
        </div>
      </div>`;
    modal.show();
    if (media.length) showMedia(0);
  }

  function openProject(id) {
    const p = PROJECTS.find((x) => x.id === id);
    $('#detailLabel').textContent = 'PROJECT // ' + p.id.toUpperCase();
    detailBody.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-7 dm-text">
          <div class="dm-meta">
            <span class="sticker ${p.status === 'live' ? 'green' : 'yellow'}">${p.status === 'live' ? '● LIVE' : '● DEPLOY SEGERA'}</span>
            <span class="chip">${p.kicker}</span>
          </div>
          <h2 class="dm-title">${p.title}</h2>
          ${p.text.map((t) => `<p>${t}</p>`).join('')}
          <div class="tags mt-3">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
          <div class="mt-4">
            ${p.url ? `<a class="btn-brut lg blue" href="${p.url}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> KUNJUNGI WEBSITE</a>` : '<span class="sticker yellow">LINK MENYUSUL</span>'}
          </div>
        </div>
        <div class="col-lg-5">
          <div class="card-brut">
            <div class="card-meta"><span class="mono">// FITUR UTAMA</span><span class="mono">${p.features.length} ITEM</span></div>
            <ul class="feature-list">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
          </div>
        </div>
      </div>`;
    viewerState = null;
    modal.show();
  }

  /* ---------- Render kartu pengalaman ---------- */
  $('#expGrid').innerHTML = EXPERIENCES.map((e) => {
    const cover = e.photos
      ? `<img src="${expPath(e, '01.jpg')}" alt="Dokumentasi ${e.title}" loading="lazy">`
      : `<div class="cover-pattern"><b>${e.title.split(' ')[0]}</b><span>DOKUMENTASI MENYUSUL</span></div>`;
    return `
    <div class="col-md-6 col-xl-4">
      <button type="button" class="item-card" data-exp="${e.id}" aria-label="Buka detail ${e.title}">
        <div class="item-cover">
          ${cover}
          <div class="cover-badges">
            <span class="badge-s">${e.period.split(' – ')[0].toUpperCase()}</span>
            ${e.cert ? '<span class="badge-s cert">SERTIFIKAT</span>' : ''}
          </div>
        </div>
        <div class="item-body">
          <span class="item-kicker">${e.role}</span>
          <h3 class="item-title">${e.title}</h3>
          <p class="item-desc">${e.short}</p>
          <div class="tags">${e.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
          <div class="item-foot"><span>${e.photos ? e.photos + ' FOTO' : 'TEKS SAJA'}</span><span>DETAIL ↗</span></div>
        </div>
      </button>
    </div>`;
  }).join('');
  $('#expCount').textContent = EXPERIENCES.length + ' ENTRIES';
  $('#expGrid').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-exp]'); if (b) openExperience(b.dataset.exp);
  });

  /* ---------- Render kartu project ---------- */
  $('#projGrid').innerHTML = PROJECTS.map((p, i) => {
    const light = p.color === '#ff4d8d' || p.color === '#2346ff';
    const cover = p.image
      ? `<img src="${p.image}" alt="Tampilan ${p.title}" loading="lazy">`
      : `<div class="cover-mock" style="--cm:${p.color}">
           <div class="bar"><i></i><i></i><i></i><em>${p.url ? p.url.replace(/^https?:\/\//, '') : 'coming-soon'}</em></div>
           <div class="hero-t ${light ? 'light' : ''}">${p.title}</div>
         </div>`;
    return `
    <div class="col-md-6 col-xl-4">
      <button type="button" class="item-card" data-proj="${p.id}" aria-label="Buka detail ${p.title}">
        <div class="item-cover">
          ${cover}
          <div class="cover-badges">
            <span class="badge-s ${p.status === 'live' ? 'live' : 'wip'}">● ${p.status === 'live' ? 'LIVE' : 'IN PROGRESS'}</span>
            <span class="badge-s">Nº ${String(i + 1).padStart(2, '0')}</span>
          </div>
        </div>
        <div class="item-body">
          <span class="item-kicker">${p.kicker}</span>
          <h3 class="item-title">${p.title}</h3>
          <p class="item-desc">${p.short}</p>
          <div class="tags">${p.tags.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join('')}</div>
          <div class="item-foot"><span>${p.url ? p.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'COMING SOON'}</span><span>DETAIL ↗</span></div>
        </div>
      </button>
    </div>`;
  }).join('');
  $('#projGrid').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-proj]'); if (b) openProject(b.dataset.proj);
  });

  /* =======================================================
     KONTAK: salin email
     ======================================================= */
  $('#copyEmail').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = CONFIG.email; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (_) { /* abaikan */ }
      t.remove();
    }
    toast('Email disalin: ' + CONFIG.email);
  });
  $('#year').textContent = new Date().getFullYear();

  /* =======================================================
     DINO GAME (autopilot + bisa dimainkan sendiri)
     ======================================================= */
  (function dino() {
    const cv = $('#dinoCanvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    const GROUND = 162;
    const modeTxt = $('#dinoModeTxt'), dayTxt = $('#dinoDayTxt'), hintTxt = $('#dinoHint'), toggleBtn = $('#dinoToggle');

    let fg = '#3b3b3b', bg = '#ffffff';
    function readColors() {
      const cs = getComputedStyle(root);
      fg = cs.getPropertyValue('--dino-fg').trim() || fg;
      bg = cs.getPropertyValue('--dino-bg').trim() || bg;
    }
    readColors();
    document.addEventListener('themechange', readColors);

    let mode = 'auto';       // 'auto' | 'play'
    let running = false;      // di-set oleh IntersectionObserver
    let state = 'run';        // 'run' | 'over' | 'idle'
    let dinoObj, obstacles, clouds, speed, score, hi = 0, frame, nextGap, last = 0, overAt = 0, night = false;

    function reset() {
      dinoObj = { x: 48, y: GROUND - 44, w: 44, h: 44, vy: 0, ground: true };
      obstacles = [];
      clouds = [{ x: 140, y: 40 }, { x: 420, y: 62 }, { x: 640, y: 30 }];
      speed = 6; score = 0; frame = 0; nextGap = 380; state = 'run'; night = false;
      dayTxt.textContent = 'DAY_MODE';
    }
    reset();

    function jump() {
      if (state === 'over') { if (mode === 'play' && performance.now() - overAt > 350) reset(); return; }
      if (dinoObj.ground) { dinoObj.vy = -10.2; dinoObj.ground = false; }
    }

    function spawn() {
      const type = Math.random();
      let o;
      if (type < 0.4) o = { w: 24, h: 38, n: 1 };
      else if (type < 0.75) o = { w: 30, h: 52, n: 1 };
      else o = { w: 56, h: 38, n: 2 };
      o.x = W + 20; o.y = GROUND - o.h;
      obstacles.push(o);
      nextGap = speed * (22 + Math.random() * 26) + o.w;
    }

    function update(f) {
      frame += f;
      score += 0.12 * f * (speed / 6);
      speed = Math.min(14, 6 + score / 180);

      // Autopilot
      if (mode === 'auto' && dinoObj.ground) {
        const nxt = obstacles.find((o) => o.x + o.w > dinoObj.x);
        if (nxt) {
          const dist = nxt.x - (dinoObj.x + dinoObj.w);
          if (dist < speed * 13 && dist > -4) jump();
        }
      }

      // Fisika
      dinoObj.vy += 0.55 * f;
      dinoObj.y += dinoObj.vy * f;
      if (dinoObj.y >= GROUND - dinoObj.h) { dinoObj.y = GROUND - dinoObj.h; dinoObj.vy = 0; dinoObj.ground = true; }

      // Rintangan
      obstacles.forEach((o) => { o.x -= speed * f; });
      obstacles = obstacles.filter((o) => o.x + o.w > -10);
      const lastO = obstacles[obstacles.length - 1];
      if (!lastO || (W - lastO.x) > nextGap) spawn();

      // Awan
      clouds.forEach((c) => { c.x -= speed * 0.25 * f; if (c.x < -60) { c.x = W + 20; c.y = 24 + Math.random() * 50; } });

      // Tabrakan (hitbox sedikit diperkecil)
      const d = { x: dinoObj.x + 8, y: dinoObj.y + 4, w: dinoObj.w - 16, h: dinoObj.h - 6 };
      for (const o of obstacles) {
        if (d.x < o.x + o.w - 3 && d.x + d.w > o.x + 3 && d.y < o.y + o.h && d.y + d.h > o.y + 3) {
          state = 'over'; overAt = performance.now(); hi = Math.max(hi, Math.floor(score));
          return;
        }
      }
      // Siang / malam tiap 600 poin
      const nightNow = Math.floor(score / 600) % 2 === 1;
      if (nightNow !== night) { night = nightNow; dayTxt.textContent = night ? 'NIGHT_MODE' : 'DAY_MODE'; }
    }

    function rect(x, y, w, h) { ctx.fillRect(Math.round(x), Math.round(y), w, h); }

    function drawDino() {
      const { x, y } = dinoObj;
      ctx.fillStyle = fgCol();
      // kepala & rahang
      rect(x + 22, y, 22, 16);
      rect(x + 30, y + 14, 14, 4);
      // badan
      rect(x + 8, y + 14, 24, 22);
      // ekor
      rect(x, y + 18, 10, 6); rect(x + 3, y + 24, 8, 6);
      // lengan
      rect(x + 30, y + 24, 8, 4);
      // kaki (animasi lari)
      const step = Math.floor(frame / 5) % 2;
      if (!dinoObj.ground || state === 'over') { rect(x + 12, y + 36, 6, 8); rect(x + 22, y + 36, 6, 8); }
      else if (step) { rect(x + 12, y + 36, 6, 8); rect(x + 22, y + 36, 6, 4); }
      else { rect(x + 12, y + 36, 6, 4); rect(x + 22, y + 36, 6, 8); }
      // mata
      ctx.fillStyle = bgInv();
      if (state === 'over') { rect(x + 33, y + 3, 6, 2); rect(x + 35, y + 3, 2, 6); } else rect(x + 34, y + 3, 4, 4);
    }
    // Warna efektif (malam = invert)
    const fgCol = () => (night ? bg : fg);
    const bgInv = () => (night ? fg : bg);

    function drawCactus(o) {
      for (let k = 0; k < o.n; k++) {
        const ox = o.x + k * (o.w / o.n);
        const w = o.n > 1 ? 24 : o.w;
        const tw = 8, tx = ox + (w - tw) / 2;
        rect(tx, o.y, tw, o.h);
        rect(ox, o.y + o.h * 0.42, (w - tw) / 2 + 2, 5);
        rect(ox, o.y + o.h * 0.22, 5, o.h * 0.25);
        rect(ox + w - (w - tw) / 2 - 2, o.y + o.h * 0.55, (w - tw) / 2 + 2, 5);
        rect(ox + w - 5, o.y + o.h * 0.35, 5, o.h * 0.25);
      }
    }

    function draw() {
      ctx.fillStyle = night ? fg : bg;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = fgCol();
      // tanah
      rect(0, GROUND, W, 2);
      for (let i = 0; i < 26; i++) {
        const gx = ((i * 83 - frame * speed * 0.9) % (W + 40) + W + 40) % (W + 40) - 20;
        rect(gx, GROUND + 6 + (i % 3) * 5, 8 + (i % 4) * 4, 2);
      }
      // awan
      ctx.globalAlpha = 0.35;
      clouds.forEach((c) => { rect(c.x, c.y, 46, 10); rect(c.x + 10, c.y - 8, 24, 8); });
      ctx.globalAlpha = 1;
      // rintangan & dino
      ctx.fillStyle = fgCol();
      obstacles.forEach(drawCactus);
      drawDino();
      // skor
      ctx.fillStyle = fgCol();
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      const s = String(Math.floor(score)).padStart(5, '0');
      ctx.fillText((hi ? 'HI ' + String(hi).padStart(5, '0') + '   ' : '') + s, W - 14, 26);
      ctx.textAlign = 'center';
      if (state === 'over') {
        ctx.font = '700 20px "JetBrains Mono", monospace';
        ctx.fillText('G A M E   O V E R', W / 2, 78);
        ctx.font = '12px "JetBrains Mono", monospace';
        ctx.fillText(mode === 'play' ? 'tekan SPASI atau ketuk untuk main lagi' : 'restart otomatis...', W / 2, 100);
      } else if (mode === 'play' && score < 3) {
        ctx.font = '12px "JetBrains Mono", monospace';
        ctx.fillText('SPASI / ↑ / ketuk untuk melompat', W / 2, 78);
      }
    }

    function loop(t) {
      requestAnimationFrame(loop);
      if (!running) { last = t; return; }
      const f = Math.min(3, (t - last) / 16.667 || 1);
      last = t;
      if (state === 'run') update(f);
      else if (state === 'over' && mode === 'auto' && performance.now() - overAt > 900) reset();
      draw();
    }
    requestAnimationFrame(loop);

    // Hanya jalan saat terlihat di layar
    new IntersectionObserver((es) => { running = es[0].isIntersecting; }, { threshold: 0.15 }).observe(cv);
    if (reduceMotion) { mode = 'play'; state = 'idle'; }

    function setMode(m) {
      mode = m; reset();
      const play = m === 'play';
      modeTxt.textContent = play ? 'PLAYER_ONE' : 'AUTO_PILOT';
      hintTxt.textContent = play ? 'SPASI / KETUK = LOMPAT' : 'AUTOPLAY';
      toggleBtn.textContent = play ? '◀ KEMBALI KE AUTO' : 'MAIN SENDIRI ▶';
      if (play) cv.focus({ preventScroll: true });
    }
    toggleBtn.addEventListener('click', () => setMode(mode === 'auto' ? 'play' : 'auto'));

    cv.addEventListener('pointerdown', (e) => { if (mode === 'play') { e.preventDefault(); jump(); } else setMode('play'); });
    addEventListener('keydown', (e) => {
      if (mode !== 'play' || !running) return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (modalEl.classList.contains('show')) return;
      if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); jump(); }
    });
  })();
})();
