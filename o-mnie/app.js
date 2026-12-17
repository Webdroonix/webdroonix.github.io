/* Webdroonix — gwiazdy, animacje, projekty z GitHuba, wersja Orbity i święta (wszystko automatycznie) */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  $('#year').textContent = new Date().getFullYear();

  /* ---------- gwiazdy ---------- */
  var sky = $('#sky'), ctx = sky.getContext('2d'), stars = [], W, H, DPR;
  function size() {
    DPR = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    sky.width = W * DPR; sky.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var n = Math.round(W * H / 5200); stars = [];
    for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + 0.2,
      t: Math.random() * 6.28, s: 0.004 + Math.random() * 0.012, d: Math.random() * 0.35 + 0.05,
      c: ['#ffffff', '#c4f1ff', '#e9d5ff', '#fbcfe8'][Math.floor(Math.random() * 4)] });
  }
  var shoot = null, scrollY0 = 0;
  function frame() {
    ctx.clearRect(0, 0, W, H);
    var sy = window.scrollY;
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i]; s.t += s.s;
      var y = (s.y - sy * s.d) % H; if (y < 0) y += H;
      ctx.globalAlpha = 0.35 + Math.sin(s.t) * 0.35 + 0.3; ctx.fillStyle = s.c;
      ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.283); ctx.fill();
    }
    if (!shoot && Math.random() < 0.004) shoot = { x: Math.random() * W * 0.7 + W * 0.2, y: Math.random() * H * 0.4, l: 0 };
    if (shoot) {
      shoot.l += 14; var a = Math.max(0, 1 - shoot.l / 420);
      var g = ctx.createLinearGradient(shoot.x - shoot.l, shoot.y + shoot.l * 0.45, shoot.x - shoot.l + 90, shoot.y + shoot.l * 0.45 - 40);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,' + a + ')');
      ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath();
      ctx.moveTo(shoot.x - shoot.l, shoot.y + shoot.l * 0.45); ctx.lineTo(shoot.x - shoot.l + 90, shoot.y + shoot.l * 0.45 - 40); ctx.stroke();
      if (a <= 0) shoot = null;
    }
    ctx.globalAlpha = 1;
    if (!reduce) requestAnimationFrame(frame);
  }
  addEventListener('resize', size); size(); frame();

  /* ---------- pojawianie się przy przewijaniu ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' }) : null;
  function watch(n) { if (io && !reduce) io.observe(n); else n.classList.add('in'); }
  $$('.reveal').forEach(watch);

  /* ---------- poświata pod kursorem ---------- */
  document.addEventListener('pointermove', function (e) {
    var t = e.target.closest && e.target.closest('.tile, .project');
    if (!t) return;
    var r = t.getBoundingClientRect();
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* ---------- zmieniające się hasło ---------- */
  var words = ['inteligentne domy', 'dodatki do Home Assistanta', 'strony z AI', 'aplikacje', 'boty na Discorda', 'serwery w domu'];
  var rb = $('.rotator b'), wi = 0;
  if (rb && !reduce) setInterval(function () {
    rb.classList.add('out');
    setTimeout(function () { wi = (wi + 1) % words.length; rb.textContent = words[wi]; rb.classList.remove('out'); }, 350);
  }, 2600);

  /* ---------- kopiowanie komendy ---------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.parentNode.querySelector('code').textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () {
        b.textContent = 'Skopiowane ✓'; setTimeout(function () { b.textContent = 'Kopiuj'; }, 1800);
      }).catch(function () { b.textContent = 'Zaznacz ręcznie'; });
    });
  });

  /* ---------- wersja Orbity (sama z serwera wydań) ---------- */
  fetch('https://webdroonix.github.io/orbita-wydania/latest.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })
    .then(function (j) { var v = $('[data-orbita-ver]'); if (v && j.version) v.textContent = 'wersja ' + j.version; }).catch(function () {});

  /* ---------- projekty z Niezbędnika (lista uzupełnia się sama) ---------- */
  var TYPES = { integration: 'Integracja', plugin: 'Karta', theme: 'Motyw', app: 'Aplikacja', addon: 'Dodatek' };
  var box = $('.projects'), bar = $('.filters');
  function render(items, type) {
    box.textContent = '';
    items.filter(function (p) { return !type || p.type === type; }).forEach(function (p, i) {
      var a = el('a', 'project'); a.href = 'https://github.com/Webdroonix/' + encodeURIComponent(p.repo);
      a.target = '_blank'; a.rel = 'noopener'; a.style.animationDelay = (i * 0.04) + 's';
      var top = el('div', 'top'); top.appendChild(el('span', 'badge', TYPES[p.type] || 'Projekt'));
      if (p.beta) top.appendChild(el('span', 'badge beta', 'beta'));
      a.appendChild(top); a.appendChild(el('h3', '', p.title || p.repo)); a.appendChild(el('p', '', p.desc || ''));
      a.appendChild(el('span', 'link', p.repo + ' →'));
      box.appendChild(a);
    });
  }
  fetch('https://webdroonix.github.io/ha-niezbednik/projects.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
    .then(function (items) {
      if (!Array.isArray(items) || !items.length) throw 'pusto';
      var c = $('[data-count="projects"]'); if (c) c.textContent = items.length + (items.length >= 10 ? '+' : '');
      var types = []; items.forEach(function (p) { if (p.type && types.indexOf(p.type) < 0) types.push(p.type); });
      [''].concat(types).forEach(function (t, i) {
        var b = el('button', '', t ? (TYPES[t] || t) : 'Wszystkie · ' + items.length);
        b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(i === 0));
        b.addEventListener('click', function () {
          $$('button', bar).forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
          b.setAttribute('aria-selected', 'true'); render(items, t);
        });
        bar.appendChild(b);
      });
      render(items, '');
    })
    .catch(function () { box.textContent = ''; box.appendChild(el('p', 'muted mono', 'Nie udało się wczytać listy — zajrzyj na GitHuba.')); });

  /* ---------- wiek: rośnie sam w urodziny (16 maja) ---------- */
  (function () {
    var n = new Date(), lat = n.getFullYear() - 2009 - ((n.getMonth() < 4 || (n.getMonth() === 4 && n.getDate() < 16)) ? 1 : 0);
    var j = lat % 10, d = lat % 100, slowo = (j >= 2 && j <= 4 && (d < 12 || d > 14)) ? 'lata' : 'lat';
    var w = $('#wiek'); if (!w) return;
    w.textContent = lat + ' ' + slowo;
    if (n.getMonth() === 4 && n.getDate() === 16) { w.textContent += ' – i właśnie dziś mam urodziny 🎂'; w.title = 'Sto lat!'; }
  })();

  /* ---------- święta (włączane automatycznie w <head>) ---------- */
  var id = document.documentElement.dataset.holiday;
  if (!id) return;
  var ny = new Date().getMonth() === 11 ? new Date().getFullYear() + 1 : new Date().getFullYear();
  var HOL = {
    xmas: { banner: '🎄 Wesołych Świąt i szczęśliwego Nowego Roku!', tag: 'merry_christmas.exe 🎅', footer: ' · Wesołych Świąt! 🎁',
      fx: { shape: 'dot', n: 110, c: ['rgba(235,242,255,A)'] } },
    newyear: { banner: '🎆 Szczęśliwego Nowego Roku ' + ny + '!', tag: 'happy_new_year.exe 🥂', footer: ' · Szczęśliwego Nowego Roku! 🎆',
      fx: { shape: 'rect', n: 70, c: ['rgba(241,194,50,A)', 'rgba(226,59,59,A)', 'rgba(47,191,113,A)', 'rgba(61,139,253,A)'] } },
    easter: { banner: '🐣 Wesołych Świąt Wielkanocnych! Smacznego jajka i mokrego dyngusa!', tag: 'wesolego_alleluja.exe 🐰', footer: ' · Wesołych Świąt! 🥚',
      fx: { shape: 'petal', n: 40, c: ['rgba(247,168,196,A)', 'rgba(255,211,92,A)', 'rgba(143,209,138,A)'] } },
    maj: { banner: '🇵🇱 Majówka! Święto Pracy, Dzień Flagi i Święto Konstytucji 3 Maja', tag: 'konstytucja_3_maja.exe 🇵🇱', footer: ' · Udanej majówki! 🇵🇱',
      fx: { shape: 'rect', n: 50, c: ['rgba(255,255,255,A)', 'rgba(220,20,60,A)'] } },
    niepodleglosc: { banner: '🇵🇱 11 listopada — Narodowe Święto Niepodległości', tag: 'niepodlegla.exe 🇵🇱', footer: ' · Niech żyje Polska! 🇵🇱',
      fx: { shape: 'rect', n: 50, c: ['rgba(255,255,255,A)', 'rgba(220,20,60,A)'] } },
    zaduszki: { banner: '🕯️ Wszystkich Świętych i Zaduszki — pamiętamy', tag: 'pamietamy.exe [*]', footer: ' · Pamiętamy [*]', fx: null }
  };
  var h = HOL[id]; if (!h) return;
  if (id === 'xmas' || id === 'newyear') { var ph = $('#photo'); if (ph) ph.src = 'assets/krzysztof-swieta.jpg'; }
  $('.banner').hidden = false;
  $$('[data-h="banner"]').forEach(function (n) { n.textContent = h.banner; });
  $$('[data-h="tag"]').forEach(function (n) { n.textContent = h.tag; });
  $$('[data-h="footer"]').forEach(function (n) { n.textContent = h.footer; });
  if (!h.fx || reduce) return;
  var cv = el('canvas', 'h-fx'); cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
  var g = cv.getContext('2d'), it = [], w, hh;
  function mk(any) {
    return { x: Math.random() * w, y: any ? Math.random() * hh : -12, r: h.fx.shape === 'dot' ? 1 + Math.random() * 2.4 : 3 + Math.random() * 3,
      vy: 0.4 + Math.random() * 1.1, sw: Math.random() * 6.28, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.08,
      f: h.fx.c[Math.floor(Math.random() * h.fx.c.length)].replace('A', (0.5 + Math.random() * 0.5).toFixed(2)) };
  }
  function rs() {
    var d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; hh = innerHeight;
    cv.width = w * d; cv.height = hh * d; cv.style.width = w + 'px'; cv.style.height = hh + 'px'; g.setTransform(d, 0, 0, d, 0, 0);
    var n = Math.round(Math.min(h.fx.n, w / 12)); while (it.length < n) it.push(mk(true)); it.length = n;
  }
  function tk() {
    g.clearRect(0, 0, w, hh);
    for (var i = 0; i < it.length; i++) {
      var p = it[i]; p.sw += 0.01; p.rot += p.vr; p.y += p.vy; p.x += Math.sin(p.sw) * 0.4;
      if (p.y > hh + 12) it[i] = p = mk(false);
      g.fillStyle = p.f;
      if (h.fx.shape === 'dot') { g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.283); g.fill(); continue; }
      g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
      if (h.fx.shape === 'rect') g.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
      else { g.beginPath(); g.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 6.283); g.fill(); }
      g.restore();
    }
    requestAnimationFrame(tk);
  }
  addEventListener('resize', rs); rs(); tk();
})();
