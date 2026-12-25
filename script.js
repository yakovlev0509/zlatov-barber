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

  /* Прайс: три колонки (коса / брада / комплекси). Строка — короткое название,
     время и цена. Нажатие раскрывает описание и ссылку на запись.
     По умолчанию всё свёрнуто, чтобы весь список помещался на один экран. */
  var openSvc = -1;
  var CATS = [['hair', 'catHair'], ['beard', 'catBeard'], ['pack', 'catPack']];

  function renderServices() {
    var box = document.getElementById('svcs');
    if (!box) return;
    box.innerHTML = '';
    var t = C.i18n[lang];
    var n = 0;

    CATS.forEach(function (cat) {
      var items = C.services.filter(function (s) { return (s.cat || 'hair') === cat[0]; });
      if (!items.length) return;

      var col = el('div', 'price__col');
      var h = el('h3', 'price__cat');
      h.appendChild(el('span', null, t[cat[1]]));
      h.appendChild(el('i', null, (items.length < 10 ? '0' : '') + items.length));
      col.appendChild(h);
      var ul = el('ul', 'price__list');

      items.forEach(function (s) {
        var i = C.services.indexOf(s);
        var li = el('li', 'svc' + (i === openSvc ? ' is-open' : ''));
        li.style.setProperty('--i', n++);
        var id = 'svc-body-' + i;
        var full = s.name[lang] || s.name.bg;
        var short = (s.short && (s.short[lang] || s.short.bg)) || full;

        var head = el('button', 'svc__head');
        head.type = 'button';
        head.setAttribute('aria-expanded', i === openSvc ? 'true' : 'false');
        head.setAttribute('aria-controls', id);
        head.setAttribute('aria-label', full + ', ' + fmtDuration(s.mins) + ', ' + s.price + ' €');

        var name = el('span', 'svc__name');
        name.appendChild(el('span', 'svc__nm', short));
        if (s.top) name.appendChild(el('em', 'svc__top', t.svcTop));
        head.appendChild(name);
        head.appendChild(el('span', 'svc__dots'));
        head.appendChild(el('span', 'svc__time', fmtDuration(s.mins)));
        var price = el('span', 'svc__price');
        var num = el('b', null, String(s.price));
        num.setAttribute('data-count', s.price);
        price.appendChild(num);
        price.appendChild(document.createTextNode(' €'));
        head.appendChild(price);
        li.appendChild(head);

        var body = el('div', 'svc__body');
        body.id = id;
        var inner = el('div', 'svc__inner');
        var meta = el('p', 'svc__full', full);
        if (s.priceBgn) meta.appendChild(el('span', null, s.priceBgn.toFixed(2) + ' лв'));
        inner.appendChild(meta);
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

        ul.appendChild(li);
      });
      col.appendChild(ul);
      box.appendChild(col);
    });

    /* Диапазон цен в шапке секции считается сам — не разъедется с прайсом */
    var range = document.getElementById('svcsRange');
    if (range && C.services.length) {
      var ps = C.services.map(function (s) { return s.price; });
      var lo = Math.min.apply(null, ps), hi = Math.max.apply(null, ps);
      range.textContent = (lo === hi ? lo : lo + ' — ' + hi) + ' €';
    }
    var from = document.getElementById('heroFromVal');
    if (from && C.services.length) from.textContent = Math.min.apply(null, C.services.map(function (s) { return s.price; })) + ' €';
  }

  /* ---------- 4. Работы ---------------------------------------------------
     Плитка: 2 крупных кадра (big: true) и обычные. Нажатие открывает фото крупно. */
  function renderWorks() {
    var box = document.getElementById('works');
    if (!box) return;
    box.innerHTML = '';
    var t = C.i18n[lang];
    C.works.forEach(function (w, i) {
      var fig = el('figure', 'work' + (w.big ? ' work--big' : ''));
      fig.style.setProperty('--i', i);
      var btn = el('button', 'work__btn');
      btn.type = 'button';
      var cap = (w.cap && (w.cap[lang] || w.cap.bg)) || '';
      btn.setAttribute('aria-label', t.workOpen + (cap ? ': ' + cap : ''));
      btn.setAttribute('data-idx', i);

      var img = document.createElement('img');
      img.src = 'images/' + w.src + '-460.webp';
      img.srcset = 'images/' + w.src + '-460.webp 460w, images/' + w.src + '-720.webp 720w' +
        (w.big ? ', images/' + w.src + '-1080.webp 1080w' : '');
      img.sizes = w.big ? '(min-width:900px) 620px, 92vw' : '(min-width:900px) 300px, 46vw';
      img.width = w.w; img.height = w.h;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = (w.alt && (w.alt[lang] || w.alt.bg)) || '';
      var frame = el('div', 'work__frame');
      frame.appendChild(img);
      btn.appendChild(frame);
      btn.appendChild(el('span', 'work__blade'));
      btn.appendChild(el('span', 'work__corners'));
      fig.appendChild(btn);

      var fc = el('figcaption', 'work__cap');
      fc.appendChild(el('b', null, 'N°' + (i < 9 ? '0' : '') + (i + 1)));
      if (cap) fc.appendChild(el('span', null, cap));
      fig.appendChild(fc);
      box.appendChild(fig);
    });
  }

  /* Просмотр фото крупно: стрелки, Esc, свайп. Создаётся один раз. */
  var lb = null, lbIdx = 0, lbLast = null;
  function lbShow(i) {
    var n = C.works.length;
    lbIdx = (i + n) % n;
    var w = C.works[lbIdx];
    var img = lb.querySelector('img');
    img.src = 'images/' + w.src + (w.big ? '-1080' : '-720') + '.webp';
    img.alt = (w.alt && (w.alt[lang] || w.alt.bg)) || '';
    var cap = (w.cap && (w.cap[lang] || w.cap.bg)) || '';
    lb.querySelector('.lb__cap').textContent = 'N°' + (lbIdx < 9 ? '0' : '') + (lbIdx + 1) + (cap ? ' — ' + cap : '');
    lb.querySelector('.lb__count').textContent = (lbIdx + 1) + ' / ' + n;
    img.classList.remove('is-swap');
    void img.offsetWidth;
    img.classList.add('is-swap');
  }
  function lbClose() {
    if (!lb || !lb.classList.contains('is-open')) return;
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lbLast && lbLast.focus) lbLast.focus();
  }
  function lbOpen(i, from) {
    var t = C.i18n[lang];
    if (!lb) {
      lb = el('div', 'lb');
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.innerHTML =
        '<button type="button" class="lb__x" data-act="close"></button>' +
        '<button type="button" class="lb__nav lb__nav--p" data-act="prev"></button>' +
        '<figure class="lb__fig"><img alt="" decoding="async"><figcaption><span class="lb__cap"></span><span class="lb__count"></span></figcaption></figure>' +
        '<button type="button" class="lb__nav lb__nav--n" data-act="next"></button>';
      document.body.appendChild(lb);
      lb.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act]');
        if (b) {
          var act = b.getAttribute('data-act');
          if (act === 'close') lbClose(); else lbShow(lbIdx + (act === 'next' ? 1 : -1));
        } else if (!e.target.closest('.lb__fig')) lbClose();
      });
      document.addEventListener('keydown', function (e) {
        if (!lb.classList.contains('is-open')) return;
        if (e.key === 'Escape') lbClose();
        else if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
        else if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
        else if (e.key === 'Tab') {
          var f = Array.prototype.slice.call(lb.querySelectorAll('button'));
          var k = f.indexOf(document.activeElement);
          e.preventDefault();
          f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
      });
      var sx = null;
      lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', function (e) {
        if (sx == null) return;
        var dx = e.changedTouches[0].clientX - sx; sx = null;
        if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1));
      }, { passive: true });
    }
    lb.querySelector('.lb__x').setAttribute('aria-label', t.lbClose);
    lb.querySelector('.lb__nav--p').setAttribute('aria-label', t.lbPrev);
    lb.querySelector('.lb__nav--n').setAttribute('aria-label', t.lbNext);
    lbLast = from || document.activeElement;
    lbShow(i);
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb__x').focus();
  }
  function initLightbox() {
    var box = document.getElementById('works');
    if (!box) return;
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.work__btn');
      if (b) lbOpen(parseInt(b.getAttribute('data-idx'), 10) || 0, b);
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
    var tilt = [-4, 2.5, -2, 3.5, -3, 2];
    items.forEach(function (w, i) {
      var li = el('li', 'ev');
      li.style.setProperty('--r', tilt[i % tilt.length] + 'deg');
      li.style.setProperty('--i', i);
      var fig = document.createElement('figure');
      var img = document.createElement('img');
      img.src = 'images/' + w.src + '-360.webp';
      img.srcset = 'images/' + w.src + '-360.webp 360w, images/' + w.src + '-640.webp 640w';
      img.sizes = '(min-width:900px) 22vw, 60vw';
      img.width = 640; img.height = 800;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = (w.alt && (w.alt[lang] || w.alt.bg)) || '';
      fig.appendChild(img);
      var cap = w.cap && (w.cap[lang] || w.cap.bg);
      if (cap) fig.appendChild(el('figcaption', null, cap));
      li.appendChild(fig);
      box.appendChild(li);
    });
  }

  function renderFacts() {
    var box = document.getElementById('academyFacts');
    if (!box) return;
    box.innerHTML = '';
    (C.i18n[lang].academyFacts || []).forEach(function (f, i) {
      var li = el('li', 'stage__fact');
      li.appendChild(el('b', null, '0' + (i + 1)));
      li.appendChild(el('span', null, f));
      box.appendChild(li);
    });
  }

  /* ---------- 4b. Отзывы ---------------------------------------------------
     Только настоящие отзывы из config.js. Текст выводится как есть,
     на языке клиента. Пустой список — секция не показывается.
     Карточки разные: длинный отзыв — светлый лист, короткий — золотая записка,
     остальные чередуют тёмную карточку и «набросок» пунктиром. */
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6l-5.9 3.2 1.2-6.6L2.5 9.6l6.6-.9z"/></svg>';
  function stars(n) {
    var w = el('span', 'stars');
    w.setAttribute('role', 'img');
    w.setAttribute('aria-label', n + ' / 5');
    var h = '';
    for (var i = 0; i < 5; i++) h += '<i class="' + (i < n ? 'is-on' : '') + '" style="--s:' + i + '">' + STAR + '</i>';
    w.innerHTML = h;
    return w;
  }
  function fmtDate(iso) {
    if (!iso) return '';
    try {
      return new Date(iso + 'T12:00:00').toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) { return iso; }
  }

  function renderReviews() {
    var sec = document.getElementById('reviews');
    var list = document.getElementById('reviewsList');
    if (!sec || !list) return;

    var t = C.i18n[lang];
    var R = C.reviews || { items: [] };
    var items = (R.items || []).filter(function (r) { return r && r.text; });
    var show = items.length > 0;

    sec.classList.toggle('is-hidden', !show);
    if (show) sec.removeAttribute('hidden'); else sec.setAttribute('hidden', '');
    var navLink = document.getElementById('navReviews');
    if (navLink) navLink.classList.toggle('is-hidden', !show);

    var meta = document.getElementById('reviewsMeta');
    if (meta) meta.textContent = R.source || '';

    list.innerHTML = '';
    var score = document.getElementById('reviewsScore');
    if (score) score.innerHTML = '';
    if (!show) return;

    var sum = 0;
    items.forEach(function (r) { sum += (r.stars || 5); });
    var avg = sum / items.length;
    if (score) {
      var big = el('b', 'score__num', avg.toFixed(1).replace('.', lang === 'en' ? '.' : ','));
      score.appendChild(big);
      var side = el('div', 'score__side');
      side.appendChild(stars(Math.round(avg)));
      side.appendChild(el('span', 'score__lbl', t.reviewsAvg));
      side.appendChild(el('span', 'score__cnt', items.length + ' ' + t.reviewsFrom));
      score.appendChild(side);
    }

    var tilt = [-2.2, 1.6, -1.2, 2.4, -1.8, 1.1, -2.6, 1.9, -0.9];
    var alt = 0;
    items.forEach(function (r, i) {
      var len = r.text.length;
      var kind = len > 130 ? 'paper' : len < 24 ? 'note' : (alt++ % 2 ? 'sketch' : 'ink');
      var li = el('li', 'rvw rvw--' + kind);
      li.style.setProperty('--r', tilt[i % tilt.length] + 'deg');
      li.appendChild(el('span', 'rvw__tape'));
      li.appendChild(stars(r.stars || 5));
      var q = el('blockquote', 'rvw__text', r.text);
      li.appendChild(q);
      var who = el('p', 'rvw__who');
      who.appendChild(el('b', null, r.name || ''));
      var d = fmtDate(r.date);
      if (d) who.appendChild(el('span', null, d));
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
      [C.master.years || (new Date().getFullYear() - C.master.since), t.statYears],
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
    renderFacts();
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
  initLightbox();
  initHeaderShadow();
})();
