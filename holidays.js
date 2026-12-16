// Teksty, girlanda i opady dla aktywnego święta (motyw wybiera skrypt w <head>).
(function () {
  var root = document.documentElement;
  var id = root.dataset.holiday;
  if (!id) return;

  var dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var now = new Date();
  var nextYear = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();

  var HOLIDAYS = {
    xmas: {
      banner: '🎄 Wesołych Świąt i szczęśliwego Nowego Roku!',
      tag: '> merry_christmas.exe 🎅',
      file: 'krzysztof_swieta.png',
      footer: ' · Wesołych Świąt! 🎁',
      color: '#b81d2c',
      fx: { shape: 'dot', count: 120, colors: dark ? ['rgba(235,242,255,A)'] : ['rgba(160,185,220,A)'] }
    },
    newyear: {
      banner: '🎆 Szczęśliwego Nowego Roku ' + nextYear + '!',
      tag: '> happy_new_year.exe 🥂',
      file: 'krzysztof_' + nextYear + '.png',
      footer: ' · Szczęśliwego Nowego Roku! 🎆',
      color: '#b81d2c',
      fx: { shape: 'rect', count: 70, colors: ['rgba(241,194,50,A)', 'rgba(226,59,59,A)', 'rgba(47,191,113,A)', 'rgba(61,139,253,A)'] }
    },
    easter: {
      banner: '🐣 Wesołych Świąt Wielkanocnych! Smacznego jajka i mokrego dyngusa!',
      tag: '> wesolego_alleluja.exe 🐰',
      file: 'krzysztof_wielkanoc.png',
      footer: ' · Wesołych Świąt Wielkanocnych! 🥚',
      color: '#3f8f3a',
      fx: { shape: 'petal', count: 40, colors: ['rgba(247,168,196,A)', 'rgba(255,211,92,A)', 'rgba(143,209,138,A)'] }
    },
    maj: {
      banner: '🇵🇱 Majówka! Święto Pracy, Dzień Flagi i Święto Konstytucji 3 Maja',
      tag: '> konstytucja_3_maja.exe 🇵🇱',
      file: 'krzysztof_majowka.png',
      footer: ' · Udanej majówki! 🇵🇱',
      color: '#d4213d',
      fx: { shape: 'rect', count: 50, colors: dark ? ['rgba(255,255,255,A)', 'rgba(220,20,60,A)'] : ['rgba(220,20,60,A)', 'rgba(160,20,40,A)'] }
    },
    niepodleglosc: {
      banner: '🇵🇱 11 listopada — Narodowe Święto Niepodległości',
      tag: '> niepodlegla.exe 🇵🇱',
      file: 'krzysztof_11_listopada.png',
      footer: ' · Niech żyje Polska! 🇵🇱',
      color: '#d4213d',
      fx: { shape: 'rect', count: 50, colors: dark ? ['rgba(255,255,255,A)', 'rgba(220,20,60,A)'] : ['rgba(220,20,60,A)', 'rgba(160,20,40,A)'] }
    },
    zaduszki: {
      banner: '🕯️ Wszystkich Świętych i Zaduszki — pamiętamy',
      tag: '> pamietamy.exe [*]',
      file: 'krzysztof.png',
      footer: ' · Pamiętamy [*]',
      color: '#2a2638',
      fx: null
    }
  };

  var h = HOLIDAYS[id];
  if (!h) return;

  function fill(sel, text) {
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) els[i].textContent = text;
  }
  fill('[data-h="banner"]', h.banner);
  fill('[data-h="tag"]', h.tag);
  fill('[data-h="file"]', h.file);
  fill('[data-h="footer"]', h.footer);

  if (!dark) document.querySelector('meta[name="theme-color"]:not([media*="dark"])')?.setAttribute('content', h.color);

  // Girlanda pod nawigacją
  var lights = document.querySelector('.h-lights');
  if (lights) {
    var count = Math.max(10, Math.round(window.innerWidth / 42));
    for (var i = 0; i < count; i++) lights.appendChild(document.createElement('i'));
  }

  if (!h.fx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Opady: śnieg, płatki albo konfetti
  var cfg = h.fx;
  var canvas = document.createElement('canvas');
  canvas.className = 'h-fx';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d');
  var items = [];
  var w, hgt, dpr;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    w = window.innerWidth;
    hgt = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = hgt * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = hgt + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.round(Math.min(cfg.count, w / 12));
    while (items.length < target) items.push(make(true));
    items.length = target;
  }

  function make(anywhere) {
    var c = cfg.colors[Math.floor(Math.random() * cfg.colors.length)];
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * hgt : -12,
      r: cfg.shape === 'dot' ? 1 + Math.random() * 2.6 : 3 + Math.random() * 3,
      vy: cfg.shape === 'dot' ? 0.4 + Math.random() * 1.1 : 0.6 + Math.random() * 1.0,
      sway: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.08,
      fill: c.replace('A', (0.55 + Math.random() * 0.45).toFixed(2))
    };
  }

  function draw(p) {
    ctx.fillStyle = p.fill;
    if (cfg.shape === 'dot') {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    if (cfg.shape === 'rect') {
      ctx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
    } else {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, w, hgt);
    for (var i = 0; i < items.length; i++) {
      var p = items[i];
      p.sway += 0.01;
      p.rot += p.vr;
      p.y += p.vy;
      p.x += Math.sin(p.sway) * 0.4;
      if (p.y > hgt + 12) items[i] = p = make(false);
      draw(p);
    }
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  resize();
  tick();
})();