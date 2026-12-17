/* Webdroonix — przełącznik PL / EN.
   Tłumaczy teksty strony po treści (słownik niżej) i pilnuje też tekstów dopisywanych później
   (projekty, odliczanie, sekrety, terminal). Wybór zapamiętany w localStorage „ww_lang”, podgląd: ?lang=en
   Nowy tekst na stronie = dopisz parę do EN (klucz to polski tekst ze spacjami złożonymi do jednej). */
(function () {
  'use strict';
  var EN = {
    // menu, hero
    'Niezbędnik': 'Guide', 'O mnie': 'About', 'Orbita': 'Orbita', 'Projekty': 'Projects', 'Społeczność': 'Community', 'Kanały': 'Channels',
    'online · Syców, Polska': 'online · Syców, Poland',
    'Cześć, jestem': 'Hi, I\'m', 'Buduję': 'I build', 'i dzielę się wszystkim za darmo.': 'and share everything for free.',
    'inteligentne domy': 'smart homes', 'dodatki do Home Assistanta': 'Home Assistant add-ons', 'strony z AI': 'websites with AI',
    'aplikacje': 'apps', 'boty na Discorda': 'Discord bots', 'serwery w domu': 'home servers',
    'Mam': 'I\'m',
    '. Ogarniam informatykę i serwery, piszę dodatki do Home Assistanta, buduję boty na Discorda i tworzę strony z pomocą AI.':
      '. I handle IT and servers, write Home Assistant add-ons, build Discord bots and create websites with the help of AI.',
    'to moje miejsce w sieci.': 'is my place on the web.',
    'Niezbędnik Home Assistanta →': 'Home Assistant guide (PL) →', 'Zobacz projekty': 'See projects',
    'projektów open source': 'open-source projects', 'za darmo': 'free', 'dom na Home Assistancie': 'home on Home Assistant',
    '🖥️ Serwery': '🖥️ Servers',
    'Automatyzacje': 'Automations', 'Strony z AI': 'AI websites', 'Discord boty': 'Discord bots', 'Streamy': 'Streams',
    // niezbędnik
    '01 / niezbędnik': '01 / guide', 'Zacznij tutaj:': 'Start here:', 'Niezbędnik Home Assistanta.': 'the Home Assistant guide.',
    'Mój darmowy poradnik po polsku — od pierwszej instalacji do domu, który sam o siebie dba.':
      'My free guide (in Polish) — from the first install to a home that takes care of itself.',
    'poradnik': 'guide', 'po polsku': 'in Polish', 'Niezbędnik Home Assistanta': 'Home Assistant guide',
    'Dziewięć rozdziałów, instalacja krok po kroku, gotowe automatyzacje do skopiowania, polskie integracje i wszystkie moje dodatki w jednym miejscu.':
      'Nine chapters, step-by-step installation, ready-to-copy automations, Polish integrations and all my add-ons in one place.',
    'Otwórz Niezbędnik →': 'Open the guide →',
    // o mnie
    '02 / o mnie': '02 / about me', 'Lubię wiedzieć,': 'I like to know', 'jak to działa.': 'how things work.',
    'Nazywam się': 'My name is', 'Home Assistancie': 'Home Assistant',
    '. Od zawsze grzebię w komputerach i sprawdzam, co da się z nich wycisnąć. Sieci, serwery i systemy to mój naturalny teren.':
      '. I\'ve always tinkered with computers to see how much I can get out of them. Networks, servers and operating systems are my natural habitat.',
    'Na co dzień automatyzuję dom w': 'Every day I automate my home in',
    '— światła, ogrzewanie, pralkę, robota sprzątającego i komunikaty na głośnikach. To, co zbuduję u siebie, wrzucam na GitHuba, żeby każdy mógł z tego skorzystać.':
      '— lights, heating, the washing machine, the robot vacuum and announcements on the speakers. Whatever I build for myself goes on GitHub so anyone can use it.',
    'Najwięcej frajdy daje mi zamienianie pomysłów w działające projekty z pomocą AI — od strony internetowej po aplikację na telefon.':
      'What I enjoy most is turning ideas into working projects with the help of AI — from a website to a phone app.',
    'Boty i streamy': 'Bots and streams', 'Bot Grażyna na Discorda, alerty donatów i dodatki do transmisji.': 'Grażyna, my Discord bot, donation alerts and stream add-ons.',
    'Informatyka': 'IT', 'Serwery, Proxmox, Linux, sieci i rozwiązywanie problemów.': 'Servers, Proxmox, Linux, networks and troubleshooting.',
    'Inteligentny dom': 'Smart home', 'Home Assistant, Zigbee, czujniki i automatyzacje, które naprawdę pomagają.': 'Home Assistant, Zigbee, sensors and automations that actually help.',
    'Strony i aplikacje z AI': 'Websites and apps with AI', 'Od pomysłu do gotowego projektu w jeden wieczór.': 'From an idea to a finished project in one evening.',
    // orbita
    '03 / orbita': '03 / orbita', 'Orbita —': 'Orbita —', 'cały dom w jednej aplikacji.': 'your whole home in one app.',
    'Moja własna aplikacja i motyw dla Linuxa. Wszystko w kolorach tej planety.': 'My own app and a Linux theme. All in the colours of this planet.',
    'Aplikacja Orbita': 'Orbita app',
    'Home Assistant, Stream Deck do OBS, asystentka Zofia, zdalny pulpit i wysyłanie plików między komputerami — w jednym miejscu, z powiadomieniami i świątecznym wyglądem.':
      'Home Assistant, a Stream Deck for OBS, the Zofia voice assistant, remote desktop and file sharing between computers — in one place, with notifications and a Christmas look.',
    'Pobierz Orbitę →': 'Download Orbita →', 'Kod': 'Code', 'Motyw Orbita dla Linuxa': 'Orbita theme for Linux',
    'Pulpit, ekran logowania, animacja startu systemu z planetą i księżycem na orbicie, menu GRUB, ikony i kursory. Sam przełącza się na święta.':
      'Desktop, login screen, a boot animation with a planet and an orbiting moon, GRUB menu, icons and cursors. Switches to a holiday look by itself.',
    'Kopiuj': 'Copy', 'Skopiowane ✓': 'Copied ✓', 'Zaznacz ręcznie': 'Select it manually', 'Zobacz motyw →': 'See the theme →',
    // projekty
    '04 / projekty': '04 / projects', 'Darmowe projekty': 'Free projects', 'na GitHubie.': 'on GitHub.',
    'Integracje, karty i motywy do Home Assistanta oraz aplikacje. Lista uzupełnia się sama, gdy dodaję coś nowego.':
      'Home Assistant integrations, cards and themes, plus apps. The list updates itself whenever I add something new.',
    'Ładuję projekty…': 'Loading projects…', 'Nie udało się wczytać listy — zajrzyj na GitHuba.': 'Couldn\'t load the list — check GitHub instead.',
    'Integracja': 'Integration', 'Karta': 'Card', 'Motyw': 'Theme', 'Aplikacja': 'App', 'Dodatek': 'Add-on', 'Projekt': 'Project',
    'Profil na GitHubie →': 'GitHub profile →',
    // opisy projektów (projects.json z Niezbędnika – nowe projekty zostają po polsku, dopóki ich tu nie dopiszesz)
    "Zofia – asystent głosowy": "Zofia – voice assistant",
    "Powiedz „Zofia” i steruj komputerem z Windowsem, Home Assistantem i pytaj AI. Polskie słowo budzące offline, głos Zofii. Beta.": "Say “Zofia” to control your Windows PC and Home Assistant or ask AI. Offline Polish wake word, Zofia's own voice. Beta.",
    "Discord – bot domowy": "Discord – home bot",
    "Bot Discord w Home Assistancie: rozmowa z asystentem AI, sterowanie domem, powiadomienia, świąteczny serwer jednym kliknięciem, kalendarz adwentowy, quiz, śnieżki, wspólna choinka i Mikołajki.": "A Discord bot inside Home Assistant: chat with an AI assistant, home control, notifications, a Christmas server in one click, an advent calendar, quizzes, snowball fights, a shared tree and Secret Santa.",
    "Wigilia ❄️ – motyw": "Wigilia ❄️ – theme",
    "Świąteczny motyw HA: tapeta z zimowym miasteczkiem, padający śnieg, migające lampki i karty jak oszronione szkło z czapką śniegu. Tryb jasny i ciemny.": "A Christmas HA theme: winter-town wallpaper, falling snow, twinkling lights and frosted-glass cards with snow caps. Light and dark mode.",
    "Animowane AGD i dom: pralka, suszarka, zmywarka, lodówka, piekarnik, piec, pompa ciepła, klimatyzacja, robot sprzątający i cały dom na mapie 3D.": "Animated appliances and home: washer, dryer, dishwasher, fridge, oven, boiler, heat pump, air conditioning, robot vacuum and the whole house on a 3D map.",
    "Karta „Szkoła”: plan lekcji z dowolnego kalendarza, zastępstwa nałożone na lekcje, sprawdziany, szczęśliwy numerek, odliczanie do przerwy.": "A “School” card: timetable from any calendar, substitutions shown on lessons, tests, the lucky number and a countdown to the break.",
    "EduPage – zastępstwa": "EduPage – substitutions",
    "Zastępstwa i odwołane lekcje dla Twojej klasy z EduPage, kalendarz do subskrypcji w telefonie i powiadomienia. Bez logowania.": "Substitutions and cancelled lessons for your class from EduPage, a calendar to subscribe to on your phone and notifications. No login needed.",
    "Polskie święta i dni wolne": "Polish holidays and days off",
    "Offline: czy dziś/jutro wolne, święta ruchome od Wielkanocy, najbliższy długi weekend, kalendarz świąt.": "Offline: is today/tomorrow a day off, movable feasts from Easter, the next long weekend and a holiday calendar.",
    "Proxmox – aktualizacje": "Proxmox – updates",
    "Instalowanie aktualizacji Proxmox VE z Home Assistanta: lista pakietów, pasek postępu, informacja o potrzebnym restarcie.": "Install Proxmox VE updates from Home Assistant: package list, progress bar and a notice when a reboot is needed.",
    "Parowanie Bluetooth": "Bluetooth pairing",
    "Panel jak w Zigbee2MQTT: tryb parowania, urządzenia w pobliżu z prawdziwymi nazwami, dodawanie jednym kliknięciem.": "A panel like in Zigbee2MQTT: pairing mode, nearby devices with their real names, adding in one click.",
    "Aplikacja na Windows, Androida i iPhone'a: dom z Home Assistanta, Stream Deck dla OBS, asystentka Zofia, zdalny pulpit i wysyłanie plików między komputerami. Kod jawny.": "An app for Windows, Android and iPhone: your Home Assistant home, a Stream Deck for OBS, the Zofia assistant, remote desktop and file sharing between computers. Open source.",
    // społeczność, kanały
    '05 / społeczność': '05 / community', 'Wpadnij na': 'Join us on', 'Discorda.': 'Discord.',
    'Rozmowy, pomoc i wspólne projekty — od pomysłu, przez testy, po gotowy efekt. Każdy może dołączyć.':
      'Chat, help and projects built together — from the idea, through testing, to the finished result. Everyone is welcome (mostly in Polish).',
    'Dołącz do serwera →': 'Join the server →',
    'wspólne budowanie stron z AI': 'building websites with AI together', 'automatyzacje i konfiguracje HA': 'HA automations and configs',
    'problem z komputerem? razem coś wymyślimy': 'computer trouble? we\'ll figure it out together',
    '06 / kanały': '06 / channels', 'Znajdziesz mnie': 'Find me', 'tutaj.': 'here.',
    'Serwer społeczności': 'Community server', 'Transmisje na żywo': 'Live streams', 'Filmy i poradniki': 'Videos and tutorials', 'Kod i projekty': 'Code and projects',
    // święta
    '🎄 Wesołych Świąt i szczęśliwego Nowego Roku!': '🎄 Merry Christmas and a Happy New Year!', '· Wesołych Świąt! 🎁': '· Merry Christmas! 🎁',
    '· Szczęśliwego Nowego Roku! 🎆': '· Happy New Year! 🎆',
    '🐣 Wesołych Świąt Wielkanocnych! Smacznego jajka i mokrego dyngusa!': '🐣 Happy Easter!', '· Wesołych Świąt! 🥚': '· Happy Easter! 🥚',
    '🇵🇱 Majówka! Święto Pracy, Dzień Flagi i Święto Konstytucji 3 Maja': '🇵🇱 May holidays! Labour Day, Flag Day and Constitution Day', '· Udanej majówki! 🇵🇱': '· Enjoy the May holidays! 🇵🇱',
    '🇵🇱 11 listopada — Narodowe Święto Niepodległości': '🇵🇱 11 November — Polish Independence Day', '· Niech żyje Polska! 🇵🇱': '· Long live Poland! 🇵🇱',
    '🕯️ Wszystkich Świętych i Zaduszki — pamiętamy': '🕯️ All Saints\' and All Souls\' Day — we remember', '· Pamiętamy [*]': '· We remember [*]',
    '🎄 do Wigilii:': '🎄 until Christmas Eve:', '🎆 do Nowego Roku:': '🎆 until New Year:', 'dni': 'days',
    // sekrety
    '🔍 Sekrety': '🔍 Secrets', '🏆 Sekrety': '🏆 Secrets', '🔍 Sekrety strony': '🔍 Site secrets',
    'Na stronie ukryło się 5 niespodzianek. Znalezione zostają w tej przeglądarce.': '5 surprises are hidden on this page. The ones you find are remembered in this browser.',
    'Kulig Mikołaja': 'Santa\'s sleigh ride', 'Śnieżyca': 'Blizzard', 'Skok nadprzestrzenny': 'Hyperspace jump', 'Zawrót głowy': 'Dizzy spin',
    'Wpisz na klawiaturze imię pewnego brodacza w czerwonym (bez polskich znaków).': 'Type the name of a certain bearded man in red on your keyboard.',
    'Napisz, co pada zimą z nieba.': 'Type what falls from the sky in winter.',
    'Stary kod z gier: ↑ ↑ ↓ ↓ ← → ← → B A.': 'An old game cheat code: ↑ ↑ ↓ ↓ ← → ← → B A.',
    'Zdjęcie nie lubi, jak się je klika… zbyt często.': 'The photo doesn\'t like being clicked… too often.',
    'Logo na samym dole strony kryje coś dla informatyków (kliknij kilka razy).': 'The logo at the very bottom hides something for geeks (click it a few times).',
    'Na telefonie: wszystkie sekrety odpalisz też z terminala 😉': 'On a phone: you can trigger every secret from the terminal too 😉',
    'Zamknij': 'Close', 'Polecenie': 'Command',
    '🎅 Ho ho ho! Wesołych Świąt!': '🎅 Ho ho ho! Merry Christmas!', '❄️ Śnieżyca!': '❄️ Blizzard!', '❄️ Śnieżyca! Ubierz się ciepło.': '❄️ Blizzard! Dress warmly.',
    '🚀 Orbita: skok nadprzestrzenny!': '🚀 Orbita: hyperspace jump!', '📸 Nie klikaj tyle, bo spadnę z orbity! 😵‍💫': '📸 Stop clicking or I\'ll fall out of orbit! 😵‍💫',
    '🏆 Wszystkie sekrety! Jesteś prawdziwym Webdroonixem ✨': '🏆 All secrets found! You\'re a true Webdroonix ✨',
    'Webdroonix OS 6.1 — witaj w terminalu! 🐧': 'Webdroonix OS 6.1 — welcome to the terminal! 🐧', 'Wpisz help, żeby zobaczyć polecenia.': 'Type help to see the commands.',
    'Polecenia: whoami, projekty, swieta, discord, mikolaj, snieg, warp, sekrety, clear, exit': 'Commands: whoami, projekty (projects), swieta (christmas), discord, mikolaj (santa), snieg (snow), warp, sekrety (secrets), clear, exit',
    'krzysztof — Webdroonix. Home Assistant, serwery, boty na Discorda i strony z AI. Syców 🇵🇱': 'krzysztof — Webdroonix. Home Assistant, servers, Discord bots and websites with AI. Syców 🇵🇱',
    '→ przewijam do projektów…': '→ scrolling to projects…', 'Otwieram Discorda… 💬': 'Opening Discord… 💬',
    'Do świąt jeszcze trochę… ale choinkę można ubierać zawsze 🎄': 'Christmas is still a while away… but you can decorate a tree any time 🎄',
    'Nie jesteś na liście sudoers. Ten incydent zostanie zgłoszony Mikołajowi. 🎅': 'You are not in the sudoers file. This incident will be reported to Santa. 🎅',
    // atrybuty
    'Webdroonix – na górę': 'Webdroonix – back to top', 'Sekcje': 'Sections', 'Rodzaj projektu': 'Project type',
    'Strona Niezbędnik Home Assistanta': 'Home Assistant guide website', 'Orbita na komputerze': 'Orbita on a computer', 'Orbita na telefonie': 'Orbita on a phone',
    'Motyw Orbita w GNOME': 'Orbita theme in GNOME', 'Ekran startu systemu Orbita': 'Orbita boot screen',
    'Webdroonix — Krzysztof Rusnak. Home Assistant, informatyka, boty na Discorda i strony z AI. Darmowe projekty na GitHubie, Discord, Twitch i YouTube.':
      'Webdroonix — Krzysztof Rusnak. Home Assistant, IT, Discord bots and websites with AI. Free projects on GitHub, Discord, Twitch and YouTube.',
    'Sto lat!': 'Happy birthday!'
  };
  var WZORY = [
    [/^wersja (.+)$/, 'version $1'],
    [/^Wszystkie · (\d+)$/, 'All · $1'],
    [/^(\d+) (?:lat|lata) – i właśnie dziś mam urodziny 🎂$/, '$1 years old – and today is my birthday 🎂'],
    [/^(\d+) (?:lat|lata)$/, '$1 years old'],
    [/^🎆 Szczęśliwego Nowego Roku (\d+)!$/, '🎆 Happy New Year $1!'],
    [/^🔓 Sekret (\d+\/\d+): (\S+) (.+)$/, function (m, n, ik, nazwa) { return '🔓 Secret ' + n + ': ' + ik + ' ' + (EN[nazwa] || nazwa); }],
    [/^bash: (.+): nie znaleziono polecenia \(wpisz help\)$/, 'bash: $1: command not found (type help)'],
    [/^Znalezione: (.+)$/, 'Found: $1']
  ];
  function przeklad(t) {
    var k = t.replace(/\s+/g, ' ').trim();
    if (!k) return null;
    if (EN[k] != null) return EN[k];
    for (var i = 0; i < WZORY.length; i++) if (WZORY[i][0].test(k)) return k.replace(WZORY[i][0], WZORY[i][1]);
    return null;
  }

  var ATR = ['alt', 'aria-label', 'title', 'placeholder'];
  var oryg = new WeakMap(), oAtr = new WeakMap(), dotkniete = new Set();
  var lang = 'pl';

  function tlumaczTekst(n) {
    var p = n.parentNode;
    if (!p || /^(SCRIPT|STYLE|CODE|TEXTAREA)$/.test(p.nodeName) || (p.closest && p.closest('input,.ww-jezyk'))) return;
    var t = przeklad(n.data); if (t == null) return;
    var m = n.data.match(/^\s*/)[0], k = n.data.match(/\s*$/)[0];
    var nowy = m + t + k; if (nowy === n.data) return;
    oryg.set(n, n.data);
    dotkniete.add(n); n.data = nowy;
  }
  function tlumaczAtr(e) {
    ATR.forEach(function (a) {
      var v = e.getAttribute && e.getAttribute(a); if (!v) return;
      var t = przeklad(v); if (t == null || t === v) return;
      var o = oAtr.get(e) || {}; if (!(a in o)) o[a] = v; oAtr.set(e, o); dotkniete.add(e); e.setAttribute(a, t);
    });
  }
  function przejdz(root) {
    if (root.nodeType === 3) { tlumaczTekst(root); return; }
    if (root.nodeType !== 1) return;
    tlumaczAtr(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) tlumaczTekst(n); else tlumaczAtr(n); }
  }
  var meta = document.querySelector('meta[name="description"]'), metaPL = meta && meta.content;

  var obs = new MutationObserver(function (lista) {
    if (lang !== 'en') return;
    lista.forEach(function (m) {
      if (m.type === 'characterData') tlumaczTekst(m.target);
      else if (m.type === 'attributes') tlumaczAtr(m.target);
      else m.addedNodes.forEach(przejdz);
    });
  });

  function ustaw(l, zapisz) {
    lang = l;
    document.documentElement.lang = l;
    if (zapisz) try { localStorage.setItem('ww_lang', l); } catch (e) { /* nic */ }
    if (l === 'en') {
      przejdz(document.body);
      if (meta) meta.content = EN[metaPL.replace(/\s+/g, ' ').trim()] || metaPL;
      obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATR });
    } else {
      obs.disconnect();
      dotkniete.forEach(function (n) {
        if (n.nodeType === 3) { if (oryg.has(n)) n.data = oryg.get(n); }
        else { var o = oAtr.get(n) || {}; Object.keys(o).forEach(function (a) { n.setAttribute(a, o[a]); }); oAtr.delete(n); }
      });
      dotkniete.clear();
      if (meta) meta.content = metaPL;
    }
    btn.textContent = l === 'en' ? 'PL' : 'EN';
    btn.setAttribute('aria-label', l === 'en' ? 'Przełącz na polski' : 'Switch to English');
    btn.title = btn.getAttribute('aria-label');
  }

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'ww-jezyk mono';
  btn.addEventListener('click', function () { ustaw(lang === 'en' ? 'pl' : 'en', true); });
  var cta = document.querySelector('.nav-cta');
  if (cta) cta.parentNode.insertBefore(btn, cta); else document.body.appendChild(btn);

  var q = (location.search.match(/[?&]lang=(pl|en)/) || [])[1], zap = null;
  try { zap = localStorage.getItem('ww_lang'); } catch (e) { /* nic */ }
  var start = q || zap || (/^pl\b/i.test(navigator.language || 'pl') ? 'pl' : 'en');
  ustaw(start, false);
})();
