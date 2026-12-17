/* Webdroonix — świąteczne dodatki (girlanda, odliczanie, czapy śniegu) i 5 sekretów do znalezienia.
   Sekrety: wpisz „mikolaj”, wpisz „snieg”, kod Konami (↑↑↓↓←→←→BA), 5× kliknij zdjęcie, 7× kliknij logo w stopce (terminal).
   Na telefonie wszystko da się zrobić z terminala (7× logo w stopce). */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hol = document.documentElement.dataset.holiday;
  var zima = hol === 'xmas' || hol === 'newyear';

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function toast(t) {
    var box = $('.ww-toasty') || document.body.appendChild(el('div', 'ww-toasty'));
    var d = el('div', 'ww-toast', t); box.appendChild(d);
    setTimeout(function () { d.classList.add('out'); setTimeout(function () { d.remove(); }, 400); }, 3800);
  }

  /* ================= święta: girlanda, odliczanie, czapy śniegu ================= */
  if (zima) {
    document.documentElement.classList.add('ww-zima');
    var g = el('div', 'ww-girlanda'); g.setAttribute('aria-hidden', 'true');
    var W = 1440, sw = 160, kol = ['#f43f5e', '#fbbf24', '#34d399', '#22d3ee', '#e879f9'], path = '', lampki = '', k = 0;
    for (var x = 0; x < W; x += sw) {
      var x1 = x + sw, cx = x + sw / 2, y0 = 2, cy = 40;
      path += 'M' + x + ' ' + y0 + ' Q' + cx + ' ' + cy + ' ' + x1 + ' ' + y0 + ' ';
      for (var t = 0.16; t < 0.95; t += 0.2) {
        var bx = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * x1, by = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y0, c = kol[k++ % kol.length];
        lampki += '<g class="b" style="animation-delay:' + (-Math.random() * 1.6).toFixed(2) + 's"><rect x="' + (bx - 2.5).toFixed(1) + '" y="' + (by - 1).toFixed(1) +
          '" width="5" height="5" rx="1" fill="#2f4a3a"/><ellipse cx="' + bx.toFixed(1) + '" cy="' + (by + 8).toFixed(1) + '" rx="4.5" ry="7" fill="' + c + '" style="filter:drop-shadow(0 0 6px ' + c + ')"/></g>';
      }
    }
    g.innerHTML = '<svg viewBox="0 0 ' + W + ' 56" preserveAspectRatio="xMidYMin slice"><path d="' + path + '"/>' + lampki + '</svg>';
    var nav = $('.nav'); if (nav) nav.insertAdjacentElement('afterend', g);

    // odliczanie do Wigilii (17:00) / Nowego Roku
    var cta = $('.hero .cta');
    if (cta) {
      var od = el('p', 'ww-odlicz mono'); od.setAttribute('aria-live', 'off'); cta.insertAdjacentElement('afterend', od);
      var tik = function () {
        var n = new Date(), y = n.getFullYear(), cel, ik, nap;
        var wig = new Date(y, 11, 24, 17, 0, 0), sylw = new Date(y + (n.getMonth() === 0 ? 0 : 1), 0, 1);
        if (n < wig && n.getMonth() === 11) { cel = wig; ik = '🎄'; nap = 'do Wigilii'; }
        else if (n.getMonth() === 11) { cel = sylw; ik = '🎆'; nap = 'do Nowego Roku'; }
        else { od.textContent = '🎆 Szczęśliwego Nowego Roku ' + y + '!'; return; }
        var s = Math.max(0, Math.floor((cel - n) / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60;
        var z = function (v) { return (v < 10 ? '0' : '') + v; };
        od.innerHTML = ik + ' ' + nap + ': <b>' + d + '</b> dni <b>' + z(h) + '</b>:<b>' + z(m) + '</b>:<b>' + z(ss) + '</b>';
      };
      tik(); setInterval(tik, 1000);
    }
  }

  /* ================= sekrety ================= */
  var SEKRETY = [
    ['mikolaj', '🎅', 'Kulig Mikołaja', 'Wpisz na klawiaturze imię pewnego brodacza w czerwonym (bez polskich znaków).'],
    ['snieg', '❄️', 'Śnieżyca', 'Napisz, co pada zimą z nieba.'],
    ['konami', '🚀', 'Skok nadprzestrzenny', 'Stary kod z gier: ↑ ↑ ↓ ↓ ← → ← → B A.'],
    ['zdjecie', '📸', 'Zawrót głowy', 'Zdjęcie nie lubi, jak się je klika… zbyt często.'],
    ['terminal', '💻', 'Terminal', 'Logo na samym dole strony kryje coś dla informatyków (kliknij kilka razy).']
  ];
  var znalezione = [];
  try { znalezione = JSON.parse(localStorage.getItem('ww_sekrety') || '[]'); } catch (e) { /* prywatny tryb */ }
  var licznik = el('button', 'ww-sekrety mono'); licznik.type = 'button'; licznik.setAttribute('aria-haspopup', 'dialog');
  document.body.appendChild(licznik);
  function rysujLicznik() {
    var n = znalezione.length, all = n === SEKRETY.length;
    licznik.innerHTML = (all ? '🏆' : '🔍') + ' Sekrety <b>' + n + '/' + SEKRETY.length + '</b>';
    licznik.classList.toggle('komplet', all);
  }
  rysujLicznik();
  function znajdz(id) {
    if (znalezione.indexOf(id) >= 0) return;
    znalezione.push(id);
    try { localStorage.setItem('ww_sekrety', JSON.stringify(znalezione)); } catch (e) { /* nic */ }
    var s = SEKRETY.filter(function (x) { return x[0] === id; })[0];
    rysujLicznik(); licznik.classList.remove('pyk'); void licznik.offsetWidth; licznik.classList.add('pyk');
    toast('🔓 Sekret ' + znalezione.length + '/' + SEKRETY.length + ': ' + s[1] + ' ' + s[2]);
    if (znalezione.length === SEKRETY.length) setTimeout(function () { toast('🏆 Wszystkie sekrety! Jesteś prawdziwym Webdroonixem ✨'); fajerwerki(); }, 1200);
  }

  // okno z podpowiedziami
  var dlg = el('dialog', 'ww-dlg'); document.body.appendChild(dlg);
  licznik.addEventListener('click', function () {
    dlg.innerHTML = '<h3>🔍 Sekrety strony</h3><p class="muted">Na stronie ukryło się ' + SEKRETY.length + ' niespodzianek. Znalezione zostają w tej przeglądarce.</p><ul>' +
      SEKRETY.map(function (s) {
        var ok = znalezione.indexOf(s[0]) >= 0;
        return '<li class="' + (ok ? 'ok' : '') + '"><span>' + (ok ? s[1] : '❔') + '</span><div><b>' + (ok ? s[2] : '???') + '</b><small>' + s[3] + '</small></div></li>';
      }).join('') + '</ul><p class="muted mono" style="font-size:.78rem">Na telefonie: wszystkie sekrety odpalisz też z terminala 😉</p><button type="button" class="btn btn-glass">Zamknij</button>';
    $('button', dlg).onclick = function () { dlg.close(); };
    dlg.showModal();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  // --- 1. kulig Mikołaja
  function kulig() {
    znajdz('mikolaj');
    var s = el('div', 'ww-kulig', '🦌🦌🦌🛷🎅'); s.setAttribute('aria-hidden', 'true'); document.body.appendChild(s);
    if (!reduce) for (var i = 0; i < 6; i++) setTimeout(function () {
      var r = s.getBoundingClientRect(); var p = el('span', 'ww-prezent', ['🎁', '🎀', '🍬', '⭐'][Math.floor(Math.random() * 4)]);
      p.style.left = (r.right - 30) + 'px'; p.style.top = (r.bottom - 10) + 'px'; document.body.appendChild(p); setTimeout(function () { p.remove(); }, 2600);
    }, 900 + i * 650);
    toast('🎅 Ho ho ho! Wesołych Świąt!');
    setTimeout(function () { s.remove(); }, 7000);
  }
  // --- 2. śnieżyca
  var zamiec = null;
  function sniezyca() {
    znajdz('snieg');
    if (zamiec || reduce) { toast('❄️ Śnieżyca!'); return; }
    var cv = el('canvas', 'ww-zamiec'); cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
    var g = cv.getContext('2d'), w = cv.width = innerWidth, h = cv.height = innerHeight, p = [], koniec = Date.now() + 12000;
    for (var i = 0; i < 380; i++) p.push({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 3.6, v: 1.5 + Math.random() * 3.5, d: Math.random() * 6 });
    zamiec = true; toast('❄️ Śnieżyca! Ubierz się ciepło.');
    (function tk() {
      var t = Date.now(), a = Math.min(1, (koniec - t) / 2000);
      g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,' + (0.85 * a).toFixed(2) + ')';
      p.forEach(function (s) { s.y += s.v; s.x += 2.2 + Math.sin(t / 500 + s.d) * 1.2; if (s.y > h) { s.y = -5; s.x = Math.random() * w - 100; } if (s.x > w) s.x = -5; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 6.3); g.fill(); });
      if (t < koniec) requestAnimationFrame(tk); else { cv.remove(); zamiec = null; }
    })();
  }
  // --- 3. skok nadprzestrzenny
  function warp() {
    znajdz('konami');
    toast('🚀 Orbita: skok nadprzestrzenny!');
    if (reduce) return;
    var cv = el('canvas', 'ww-warp'); cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
    var g = cv.getContext('2d'), w = cv.width = innerWidth, h = cv.height = innerHeight, cx = w / 2, cy = h / 2, st = [], t0 = Date.now();
    for (var i = 0; i < 420; i++) st.push({ a: Math.random() * 6.283, r: Math.random() * 40, v: 2 + Math.random() * 6, c: ['#22d3ee', '#8b5cf6', '#e879f9', '#fff'][i % 4] });
    (function tk() {
      var e = (Date.now() - t0) / 1000;
      g.fillStyle = 'rgba(4,3,18,0.28)'; g.fillRect(0, 0, w, h);
      st.forEach(function (s) {
        var r0 = s.r; s.v *= 1.045; s.r += s.v;
        g.strokeStyle = s.c; g.lineWidth = 1.6; g.beginPath();
        g.moveTo(cx + Math.cos(s.a) * r0, cy + Math.sin(s.a) * r0); g.lineTo(cx + Math.cos(s.a) * s.r, cy + Math.sin(s.a) * s.r); g.stroke();
        if (s.r > Math.max(w, h)) { s.r = Math.random() * 30; s.v = 2 + Math.random() * 6; }
      });
      if (e < 3.2) requestAnimationFrame(tk); else { cv.classList.add('out'); setTimeout(function () { cv.remove(); }, 600); }
    })();
  }
  // --- 4. zdjęcie
  var foto = $('#photo'), klik = 0, kt;
  if (foto) foto.addEventListener('click', function () {
    klik++; clearTimeout(kt); kt = setTimeout(function () { klik = 0; }, 1500);
    if (klik >= 5) {
      klik = 0; znajdz('zdjecie'); toast('📸 Nie klikaj tyle, bo spadnę z orbity! 😵‍💫');
      var a = $('.avatar'); a.classList.remove('ww-krec'); void a.offsetWidth; a.classList.add('ww-krec'); fajerwerki(a);
    }
  });
  // --- 5. terminal
  var logo = $('.footer img'), lk = 0, lt;
  if (logo) { logo.style.cursor = 'pointer'; logo.addEventListener('click', function () {
    lk++; clearTimeout(lt); lt = setTimeout(function () { lk = 0; }, 2000);
    if (lk >= 7) { lk = 0; terminal(); }
  }); }
  function terminal() {
    znajdz('terminal');
    var t = $('.ww-term');
    if (!t) {
      t = el('dialog', 'ww-term mono');
      t.innerHTML = '<div class="pasek"><i></i><i></i><i></i><span>krzysztof@webdroonix: ~</span><button type="button" aria-label="Zamknij">✕</button></div><div class="ekran"></div>' +
        '<form><label>$</label><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Polecenie"></form>';
      document.body.appendChild(t);
      var ek = $('.ekran', t), inp = $('input', t);
      var pisz = function (txt, cls) { var l = el('div', cls || '', txt); ek.appendChild(l); ek.scrollTop = ek.scrollHeight; };
      var POL = {
        help: function () { pisz('Polecenia: whoami, projekty, swieta, discord, mikolaj, snieg, warp, sekrety, clear, exit'); },
        whoami: function () { pisz('krzysztof — Webdroonix. Home Assistant, serwery, boty na Discorda i strony z AI. Syców 🇵🇱'); },
        projekty: function () { pisz('→ przewijam do projektów…'); setTimeout(function () { t.close(); location.hash = '#projekty'; }, 600); },
        swieta: function () { pisz(zima ? '🎄 Wesołych Świąt i szczęśliwego Nowego Roku! 🎁' : 'Do świąt jeszcze trochę… ale choinkę można ubierać zawsze 🎄'); },
        discord: function () { pisz('Otwieram Discorda… 💬'); window.open('https://discord.gg/4ZH9V2vmgX', '_blank', 'noopener'); },
        mikolaj: function () { t.close(); kulig(); }, snieg: function () { t.close(); sniezyca(); }, warp: function () { t.close(); warp(); },
        sekrety: function () { pisz('Znalezione: ' + znalezione.length + '/' + SEKRETY.length + (znalezione.length ? ' (' + znalezione.join(', ') + ')' : '')); },
        sudo: function () { pisz('Nie jesteś na liście sudoers. Ten incydent zostanie zgłoszony Mikołajowi. 🎅', 'ww-err'); },
        clear: function () { ek.textContent = ''; }, exit: function () { t.close(); }
      };
      $('form', t).addEventListener('submit', function (e) {
        e.preventDefault(); var c = inp.value.trim().toLowerCase(); inp.value = ''; if (!c) return;
        pisz('$ ' + c, 'ww-cmd'); var f = POL[c.split(' ')[0]]; if (f) f(); else pisz('bash: ' + c + ': nie znaleziono polecenia (wpisz help)', 'ww-err');
      });
      $('.pasek button', t).onclick = function () { t.close(); };
      pisz('Webdroonix OS 6.1 — witaj w terminalu! 🐧'); pisz('Wpisz help, żeby zobaczyć polecenia.', 'muted');
    }
    t.showModal(); setTimeout(function () { $('input', t).focus(); }, 50);
  }

  // klawiatura: słowa + Konami
  var bufor = '', kon = [], KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input,textarea,[contenteditable]')) return;
    var k = (e.key || '').toLowerCase();
    kon.push(k); kon = kon.slice(-10);
    if (kon.join() === KONAMI.join()) { kon = []; warp(); return; }
    if (k.length !== 1) return;
    bufor = (bufor + k).slice(-12);
    if (/(miko(l|ł)aj|santa)$/.test(bufor)) { bufor = ''; kulig(); }
    else if (/(snieg|śnieg|snow)$/.test(bufor)) { bufor = ''; sniezyca(); }
  });

  // fajerwerki (przy komplecie i przy zdjęciu)
  function fajerwerki(przy) {
    if (reduce) return;
    var r = przy ? przy.getBoundingClientRect() : { left: innerWidth / 2 - 50, top: innerHeight / 3, width: 100, height: 0 };
    var x0 = r.left + r.width / 2, y0 = r.top + r.height / 2, kol = ['#f43f5e', '#fbbf24', '#34d399', '#22d3ee', '#a78bfa', '#fff'];
    for (var i = 0; i < 34; i++) {
      var p = el('i', 'ww-iskra'), a = Math.random() * 6.283, v = 70 + Math.random() * 170;
      p.style.cssText = 'left:' + x0 + 'px;top:' + y0 + 'px;background:' + kol[i % kol.length] + ';--dx:' + (Math.cos(a) * v).toFixed(0) + 'px;--dy:' + (Math.sin(a) * v - 40).toFixed(0) + 'px';
      document.body.appendChild(p); setTimeout(function (q) { return function () { q.remove(); }; }(p), 1400);
    }
  }
})();
