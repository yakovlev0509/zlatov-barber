/* ============================================================================
   script.js — вся логика сайта. Данные не здесь, а в config.js.
   Трогать этот файл обычно не нужно.
   ========================================================================== */
(function () {
  'use strict';

  var C = window.CONFIG;
  if (!C) return;

  var LANGS = ['bg', 'ru', 'uk', 'en'];
  var lang = 'bg';

  /* ---------- 1. Выбор языка --------------------------------------------- */
  function pickLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) > -1) return q;
    try {
      var saved = localStorage.getItem('zl-lang');
      if (LANGS.indexOf(saved) > -1) return saved;
    } catch (e) { /* приватный режим — просто игнорируем */ }
    /* По умолчанию всегда болгарский: это основной язык сайта и то,
       что должен видеть поисковик. Язык браузера намеренно не учитываем. */
    return 'bg';
  }

  /* ---------- 2. Ссылки-действия ----------------------------------------- */
  function links() {
    var c = C.contacts;
    return {
      booking: c.booking || '',
      ig: c.instagram ? 'https://ig.me/m/' + c.instagram : '',
      igProfile: c.instagram ? 'https://www.instagram.com/' + c.instagram + '/' : '',
      wa: c.whatsapp
        ? 'https://wa.me/' + String(c.whatsapp).replace(/\D/g, '') +
          '?text=' + encodeURIComponent(c.whatsappText[lang] || c.whatsappText.bg)
        : '',
      tel: c.phone ? 'tel:' + String(c.phone).replace(/[^\d+]/g, '') : '',
      map: C.address.mapUrl || ('https://www.google.com/maps/search/?api=1&query=' + C.address.lat + ',' + C.address.lng)
    };
  }

  function setLink(id, href) {
    var el = document.getElementById(id);
    if (!el) return;
    if (href) { el.href = href; el.classList.remove('is-hidden'); }
    else { el.classList.add('is-hidden'); }
  }

  function applyLinks() {
    var L = links();
    ['heroCta', 'bookCta', 'stickyCta', 'hdrCta', 'megaCta'].forEach(function (id) { setLink(id, L.booking); });
    setLink('igCta', L.ig);
    setLink('stickyIg', L.ig);
    setLink('waCta', L.wa);
    setLink('stickyWa', L.wa);
    setLink('telCta', L.tel);
    setLink('mapLink', L.map);
    setLink('academyCta', L.ig);

    var ig = document.getElementById('igLink');
    if (ig && L.igProfile) { ig.href = L.igProfile; ig.textContent = '@' + C.contacts.instagram; }
  }

  /* ---------- 3. Услуги --------------------------------------------------- */
  function fmtDuration(mins) {
    var t = C.i18n[lang];
    if (mins < 60) return mins + ' ' + t.min;
    var h = Math.floor(mins / 60), m = mins % 60;
    return h + ' ' + t.hour + (m ? ' ' + m + ' ' + t.min : '');
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* Строка прайса — аккордеон: название, время и цена видны всегда,
     описание и ссылка на запись раскрываются по клику. */
  var openSvc = 0;
  function renderServices() {
    var box = document.getElementById('svcs');
    if (!box) return;
    box.innerHTML = '';
    var t = C.i18n[lang];

    C.services.forEach(function (s, i) {
      var li = el('li', 'svc' + (i === openSvc ? ' is-open' : ''));
      var id = 'svc-body-' + i;

      var head = el('button', 'svc__head');
      head.type = 'button';
      head.setAttribute('aria-expanded', i === openSvc ? 'true' : 'false');
      head.setAttribute('aria-controls', id);

      head.appendChild(el('span', 'svc__idx', (i < 9 ? '0' : '') + (i + 1)));
      head.appendChild(el('h3', 'svc__name', s.name[lang] || s.name.bg));

      var price = el('span', 'svc__price');
      var num = el('span', 'svc__eur', String(s.price));
      num.setAttribute('data-count', s.price);
      price.appendChild(num);
      price.appendChild(document.createTextNode(' €'));
      if (s.priceBgn) price.appendChild(el('small', null, s.priceBgn.toFixed(2) + ' лв'));
      head.appendChild(price);

      var time = el('span', 'svc__time');
      time.appendChild(el('span', 'svc__plus'));
      time.appendChild(document.createTextNode(fmtDuration(s.mins)));
      head.appendChild(time);
      li.appendChild(head);

      var body = el('div', 'svc__body');
      body.id = id;
      var inner = el('div', 'svc__inner');
      var d = s.desc && (s.desc[lang] || s.desc.bg);
      if (d) inner.appendChild(el('p', 'svc__desc', d));
      if (C.contacts.booking) {
        var a = el('a', 'svc__book', t.svcBook);
        a.href = C.contacts.booking; a.target = '_blank'; a.rel = 'noopener';
        inner.appendChild(a);
      }
      body.appendChild(inner);
      li.appendChild(body);

      head.addEventListener('click', function () {
        var was = li.classList.contains('is-open');
        box.querySelectorAll('.svc.is-open').forEach(function (o) {
          o.classList.remove('is-open');
          o.querySelector('.svc__head').setAttribute('aria-expanded', 'false');
        });
        if (!was) { li.classList.add('is-open'); head.setAttribute('aria-expanded', 'true'); openSvc = i; }
        else openSvc = -1;
      });

      box.appendChild(li);
    });

    /* Диапазон цен в шапке секции считается сам — не разъедется с прайсом */
    var range = document.getElementById('svcsRange');
    if (range && C.services.length) {
      var ps = C.services.map(function (s) { return s.price; });
      var lo = Math.min.apply(null, ps), hi = Math.max.apply(null, ps);
      range.textContent = (lo === hi ? lo : lo + ' — ' + hi) + ' €';
    }
  }

  /* ---------- 4. Работы --------------------------------------------------- */
  function renderWorks() {
    var box = document.getElementById('works');
    if (!box) return;
    box.innerHTML = '';
    C.works.forEach(function (w, i) {
      var fig = document.createElement('figure');
      var img = document.createElement('img');
      img.src = 'images/' + w.src + '-460.webp';
      img.srcset = 'images/' + w.src + '-460.webp 460w, images/' + w.src + '-720.webp 720w';
      img.sizes = '(min-width:1280px) 400px, (min-width:640px) 31vw, 46vw';
      img.width = w.w; img.height = w.h;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = (w.alt && (w.alt[lang] || w.alt.bg)) || '';
      var frame = el('div', 'work__frame');
      frame.appendChild(img);
      fig.appendChild(frame);

      var cap = w.cap && (w.cap[lang] || w.cap.bg);
      if (cap) {
        var fc = el('figcaption');
        fc.appendChild(el('b', null, 'N°' + (i < 9 ? '0' : '') + (i + 1)));
        fc.appendChild(el('span', null, cap));
        fig.appendChild(fc);
      }

      box.appendChild(fig);
    });
  }

  /* ---------- 4a. Сертификаты и события ---------------------------------- */
  function renderEvents() {
    var sec = document.getElementById('events');
    var box = document.getElementById('eventsList');
    if (!sec || !box) return;
    var items = C.events || [];
    sec.classList.toggle('is-hidden', !items.length);
    box.innerHTML = '';
    items.forEach(function (w) {
      var li = el('li', 'ev');
      var fig = document.createElement('figure');
      var img = document.createElement('img');
      img.src = 'images/' + w.src + '-360.webp';
      img.srcset = 'images/' + w.src + '-360.webp 360w, images/' + w.src + '-640.webp 640w';
      img.sizes = '(min-width:900px) 22vw, 46vw';
      img.width = 640; img.height = 800;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = (w.alt && (w.alt[lang] || w.alt.bg)) || '';
      var frame = el('div', 'work__frame');
      frame.appendChild(img);
      fig.appendChild(frame);
      var cap = w.cap && (w.cap[lang] || w.cap.bg);
      if (cap) fig.appendChild(el('figcaption', null, cap));
      li.appendChild(fig);
      box.appendChild(li);
    });
  }

  /* ---------- 4b. Отзывы ---------------------------------------------------
     Секция появляется только если есть настоящие отзывы, либо если
     явно включён режим примера. В режиме примера каждая карточка несёт
     плашку «Пример», а над списком стоит предупреждение — опубликовать
     это как настоящие отзывы можно только намеренно. */
  function renderReviews() {
    var sec = document.getElementById('reviews');
    var list = document.getElementById('reviewsList');
    if (!sec || !list) return;

    var t = C.i18n[lang];
    var R = C.reviews || { demo: false, items: [] };
    var items = R.items || [];
    var isDemo = !items.length && R.demo === true;
    var show = items.length > 0 || isDemo;

    sec.classList.toggle('is-hidden', !show);
    if (show) sec.removeAttribute('hidden'); else sec.setAttribute('hidden', '');

    var navLink = document.getElementById('navReviews');
    if (navLink) navLink.classList.toggle('is-hidden', !show);

    var meta = document.getElementById('reviewsMeta');
    if (meta) meta.textContent = isDemo ? t.reviewsDemoBadge : (items.length ? String(items.length) : '');

    list.innerHTML = '';
    if (!show) return;

    /* Разная длина текстов — чтобы секция показывала реальный ритм колонок,
       а не три одинаковых блока */
    var demoSrc = ['Google', 'Instagram', 'Google'];
    var data = isDemo
      ? [1, 2, 3].map(function (n, i) {
          return {
            name: t.reviewsDemoName,
            source: demoSrc[i],
            text: t['reviewsDemoText' + n],
            demo: true
          };
        })
      : items.map(function (r) {
          return {
            name: r.name || '',
            source: r.source || '',
            text: (r.text && (r.text[lang] || r.text.bg)) || '',
            demo: false
          };
        });

    data.forEach(function (r) {
      var li = el('li', 'review' + (r.demo ? ' review--demo' : ''));
      if (r.demo) li.appendChild(el('span', 'review__badge', t.reviewsDemoBadge));
      li.appendChild(el('p', 'review__text', r.text));
      var who = el('p', 'review__who');
      who.appendChild(el('span', 'review__name', r.name));
      if (r.source) who.appendChild(el('span', 'review__src', r.source));
      li.appendChild(who);
      list.appendChild(li);
    });
  }

  /* ---------- 5. Тексты --------------------------------------------------- */
  function applyText() {
    var t = C.i18n[lang];
    if (!t) return;

    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t.metaDesc);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n')];
      if (v == null || typeof v !== 'string') return;
      el.textContent = v.replace(/<br>/g, ' ');
    });

    renderName(t.heroName);
    renderTape(t.tape);
    renderStats(t);

    var mega = document.querySelector('.mega__txt');
    if (mega) mega.setAttribute('data-text', mega.textContent);

    var hint = document.querySelector('#heroHint [data-i18n]');
    if (hint && window.matchMedia('(pointer:coarse)').matches) hint.textContent = t.heroHintTouch;

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var kv = pair.split(':');
        var v = t[kv[1]];
        if (v != null) el.setAttribute(kv[0].trim(), v);
      });
    });

    /* легенда карты: город и координаты берём из CONFIG,
       чтобы они менялись вместе с адресом */
    var coords =
      Math.abs(C.address.lat).toFixed(4) + '° ' + (C.address.lat >= 0 ? 'N' : 'S') + ' · ' +
      Math.abs(C.address.lng).toFixed(4) + '° ' + (C.address.lng >= 0 ? 'E' : 'W');

    var city = lang === 'en' ? C.master.cityLat : C.master.city;
    var st = C.address.street;
    var street = C.address.exact && st ? (typeof st === 'string' ? st : (st[lang] || st.bg || '')) : '';
    var place = C.address.exact && C.address.place ? C.address.place : '';

    var lp = document.getElementById('legPlaceVal');
    if (lp) lp.textContent = street ? street + ', ' + city : city + ' · ' + coords;

    var mcity = document.querySelector('.mapcard__city');
    if (mcity) mcity.textContent = city;
    var maddr = document.getElementById('mapAddr');
    if (maddr) { maddr.textContent = [place, street].filter(Boolean).join(' · '); maddr.classList.toggle('is-hidden', !street); }

    var cc = document.getElementById('contactCoord');
    if (cc) cc.textContent = coords;

    var mc = document.querySelector('.mapcard__coord');
    if (mc) mc.textContent = coords;

    var col = document.getElementById('ftrColophon');
    if (col) col.textContent = t.colophon + ' · ' + coords;

    /* адрес: показываем улицу только когда она реально есть */
    var addr = document.getElementById('addrVal');
    if (addr && street) {
      var parts = place ? [place, street] : [street];
      if (C.address.district) parts.push(C.address.district);
      parts.push(city);
      var hint = C.address.landmark && C.address.landmark[lang];
      addr.textContent = parts.join(', ') + (hint ? '. ' + hint : '');
    }

    /* график: фиксированные часы, если заполнены */
    var hrs = document.getElementById('hoursVal');
    if (hrs && !C.hours.freeSchedule && C.hours.weekly) {
      hrs.textContent = Object.keys(C.hours.weekly)
        .map(function (d) { return d.toUpperCase() + ' ' + C.hours.weekly[d]; })
        .join(' · ');
    }

    document.querySelectorAll('.lang__btn').forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    var burger = document.getElementById('burger');
    if (burger) {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-label', open ? t.menuClose : t.menuOpen);
    }
  }

  /* Имя в hero: две строки, каждая буква в своём span — для анимации входа.
     Для читалок имя целиком лежит в aria-label. */
  function renderName(v) {
    var h = document.getElementById('heroName');
    if (!h || !v) return;
    h.innerHTML = '';
    h.setAttribute('aria-label', v.replace(/<br>/g, ' '));
    v.split('<br>').forEach(function (part) {
      var line = el('span', 'hero__line');
      line.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(part, function (ch) { line.appendChild(el('span', 'hero__ch', ch)); });
      h.appendChild(line);
    });
  }

  /* Бегущая лента: список слов из config, между ними ножницы. Дублируется для бесшовного цикла. */
  function renderTape(items) {
    var row = document.getElementById('tape');
    if (!row || !items || !items.length) return;
    var sc = '<svg class="scis" viewBox="0 0 64 32"><use href="#scis"/></svg>';
    var once = items.map(function (w) {
      return '<span class="tape__item">' + String(w).replace(/[<>&]/g, '') + sc + '</span>';
    }).join('');
    row.innerHTML = once + once + once + once;
  }

  /* Цифры в «За мен» считаются из данных — не разъедутся с прайсом */
  function renderStats(t) {
    var box = document.getElementById('stats');
    if (!box) return;
    var ps = C.services.map(function (s) { return s.price; });
    var data = [
      [C.master.since, t.statSince],
      [C.services.length, t.statServices],
      [LANGS.length, t.statLangs],
      [Math.min.apply(null, ps), t.statFrom]
    ];
    box.innerHTML = '';
    data.forEach(function (d) {
      var w = el('div', 'stat');
      w.appendChild(el('dt', null, d[1]));
      var dd = el('dd', null, String(d[0]));
      dd.setAttribute('data-count', d[0]);
      w.appendChild(dd);
      box.appendChild(w);
    });
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem('zl-lang', next); } catch (e) {}
    applyText();
    renderServices();
    renderWorks();
    renderEvents();
    renderReviews();
    applyLinks();
    /* fx.js слушает это событие и заново подключает анимации к новым узлам */
    document.dispatchEvent(new CustomEvent('zl:render', { detail: { lang: lang } }));
  }

  /* ---------- 6. Меню ----------------------------------------------------- */
  function initMenu() {
    var burger = document.getElementById('burger');
    var nav = document.getElementById('nav');
    if (!burger || !nav) return;

    var lastFocused = null;

    function focusables() {
      return Array.prototype.slice.call(nav.querySelectorAll('a[href]'));
    }

    function open() {
      lastFocused = document.activeElement;
      nav.classList.add('is-open');
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', C.i18n[lang].menuClose);
      document.body.style.overflow = 'hidden';
      /* ждём кадр: пока visibility ещё hidden, элемент нельзя сфокусировать */
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          var f = focusables(); if (f[0]) f[0].focus();
        });
      });
    }
    function close() {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', C.i18n[lang].menuOpen);
      document.body.style.overflow = '';
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }
    function isOpen() { return nav.classList.contains('is-open'); }

    burger.addEventListener('click', function () { isOpen() ? close() : open(); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') close(); });

    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      /* ловушка фокуса: из открытого меню табом не выпрыгиваем */
      var f = focusables().concat([burger]);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      var a = document.activeElement;
      if (f.indexOf(a) === -1) { e.preventDefault(); first.focus(); return; }
      if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    });

    /* при переходе на десктоп меню всегда открыто как обычная навигация */
    var mq = window.matchMedia('(min-width:900px)');
    (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function () {
      if (mq.matches && isOpen()) close();
    });
  }

  /* ---------- 7. Мелочи --------------------------------------------------- */
  function initHeaderShadow() {
    var hdr = document.getElementById('hdr');
    if (!hdr) return;
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return;
      tick = true;
      requestAnimationFrame(function () {
        hdr.classList.toggle('is-stuck', window.scrollY > 24);
        tick = false;
      });
    }, { passive: true });
  }

  function initLangButtons() {
    document.querySelectorAll('.lang__btn').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang); });
    });
  }

  /* ---------- 8. Старт ---------------------------------------------------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  setLang(pickLang());
  initLangButtons();
  initMenu();
  initHeaderShadow();
})();
