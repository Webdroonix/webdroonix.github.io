// Lista projektów z Niezbędnika (ta sama, którą widać na stronie Niezbędnika) — uzupełnia się sama.
(function () {
  var list = document.querySelector('.gh-list'), bar = document.querySelector('.gh-filters');
  if (!list) return;
  var TYPES = { integration: 'Integracja', plugin: 'Karta', theme: 'Motyw', app: 'Aplikacja', addon: 'Dodatek' };
  var SRC = 'https://webdroonix.github.io/ha-niezbednik/projects.json';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function render(items, type) {
    list.textContent = '';
    items.filter(function (p) { return !type || p.type === type; }).forEach(function (p) {
      var a = el('a', 'card'); a.href = 'https://github.com/Webdroonix/' + encodeURIComponent(p.repo); a.target = '_blank'; a.rel = 'noopener';
      var t = el('span', 'gh-type', TYPES[p.type] || 'Projekt');
      if (p.beta) t.appendChild(el('span', 'gh-beta', 'beta'));
      a.appendChild(t); a.appendChild(el('h3', '', p.title || p.repo)); a.appendChild(el('p', '', p.desc || ''));
      a.appendChild(el('span', 'gh-link', 'github.com/Webdroonix/' + p.repo + ' →'));
      list.appendChild(a);
    });
  }
  fetch(SRC, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (items) {
    if (!Array.isArray(items) || !items.length) throw 'pusto';
    var types = [];
    items.forEach(function (p) { if (p.type && types.indexOf(p.type) < 0) types.push(p.type); });
    [''].concat(types).forEach(function (t, i) {
      var b = el('button', '', t ? (TYPES[t] || t) : 'Wszystkie (' + items.length + ')');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
        b.setAttribute('aria-selected', 'true'); render(items, t);
      });
      bar.appendChild(b);
    });
    render(items, '');
  }).catch(function () {
    list.textContent = '';
    list.appendChild(el('p', 'gh-empty mono', 'Nie udało się wczytać listy — zajrzyj na GitHuba albo do Niezbędnika.'));
  });
})();
