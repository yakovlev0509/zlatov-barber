/* ============================================================================
   fx.js — вся анимация сайта. Данных здесь нет, они в config.js.
   Если этот файл не загрузится, сайт останется полностью рабочим и читаемым:
   скрытые начальные состояния включаются только классом .fx, который ставит
   сам этот файл.

   Движок: Anime.js (vendor/anime.umd.min.js, MIT) — таймлайны, стаггер, счётчики.
   Поле волос в первом экране — собственный код на Canvas 2D.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var A = window.anime || null;
  var REDUCED = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var FINE = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var booted = false;

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(a, b, v) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  /* Плавное изменение числа. Через Anime.js, а если его нет — свой rAF. */
  function tween(from, to, ms, onUpdate, onDone, ease) {
    if (A && A.animate) {
      var o = { v: from };
      return A.animate(o, {
        v: to, duration: ms, ease: ease || 'inOutQuad',
        onUpdate: function () { onUpdate(o.v); },
        onComplete: function () { onUpdate(to); if (onDone) onDone(); }
      });
    }
    var t0 = performance.now();
    (function step(now) {
      var k = clamp((now - t0) / ms, 0, 1);
      var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      onUpdate(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step); else if (onDone) onDone();
    })(t0);
  }

  /* ---------- 1. Ножницы: <use> заменяем на живые группы ---------------------
     Внутри <use> лезвиями нельзя управлять по отдельности для каждого экземпляра,
     поэтому содержимое символа копируется прямо в svg. */
  function inlineScissors(scope) {
    var sym = document.getElementById('scis');
    if (!sym) return;
    $$('svg.scis', scope).forEach(function (svg) {
      if (svg.querySelector('use')) svg.innerHTML = sym.innerHTML;
    });
  }

  /* ---------- 2. Появление при прокрутке ------------------------------------ */
  var io = null;
  function tagReveal() {
    var groups = [
      ['.sec__title', 'rv-title'],
      ['.sec__num, .sec__meta, .sec__note, .lead, .about__text > p, .stage__text > p, .stage__text > .btn, ' +
       '.price__cat, .svc, .fact, .contact__actions, .mapcard, .stat, .mega, .about__fig, .ftr__row, .swipe-hint', 'rv'],
      /* rv-card — только метка «в кадре»: у каждого блока своя анимация в styles.css */
      ['.work, .rvw, .ev, .score, .stage__fig, .stage__fact', 'rv-card']
    ];
    groups.forEach(function (g) {
      $$(g[0]).forEach(function (el) {
        if (el.classList.contains('rv') || el.classList.contains('rv-title') || el.classList.contains('rv-card')) return;
        if (el.closest('.hero')) return;
        el.classList.add(g[1]);
        /* соседи появляются по очереди */
        var sibs = el.parentElement ? $$(':scope > .' + g[1], el.parentElement) : [];
        var i = Math.max(0, sibs.indexOf(el));
        if (el.classList.contains('work')) i = i % 4;
        el.style.setProperty('--d', Math.min(i, 6) * 0.07 + 's');
        if (booted || REDUCED || !io) { el.classList.add('is-in'); return; }
        /* clip-path на самом элементе обнуляет его пересечение с экраном,
           поэтому для таких элементов следим за родителем */
        var trig = g[1] === 'rv-title' ? el.parentElement : el;
        (trig._rv = trig._rv || []).push(el);
        io.observe(trig);
      });
    });
  }

  function initReveal() {
    if ('IntersectionObserver' in window && !REDUCED) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          (en.target._rv || [en.target]).forEach(function (el) { el.classList.add('is-in'); });
          io.unobserve(en.target);
        });
      }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
    }
    tagReveal();
  }

  /* ---------- 3. Счётчики --------------------------------------------------- */
  function initCounters() {
    if (REDUCED || !('IntersectionObserver' in window)) return;
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target, n = parseFloat(el.getAttribute('data-count'));
        if (isNaN(n)) return;
        var from = n > 1000 ? n - 22 : 0;
        tween(from, n, 1300, function (v) { el.textContent = String(Math.round(v)); }, null, 'outExpo');
      });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach(function (el) { cio.observe(el); });
  }

  /* ---------- 4. Поле волос: машинка выстригает фейд ------------------------
     Каждый «волос» — короткий штрих. Длина штриха = длина волоса.
     Внизу 0 (точки), наверху полная длина — это и есть фейд.
     При загрузке машинка проходит три раза и выстригает переход,
     дальше на компьютере курсор работает как машинка, а на телефоне
     (мышки нет) машинка сама бродит по фону и стрижёт. Волосы отрастают.
     Машинка лежит под текстом и фото (z-index в styles.css). */
  function initHair() {
    var hero = $('.hero'), cv = document.getElementById('hair'), clip = document.getElementById('clipper');
    if (!hero || !cv || !cv.getContext) return null;
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, dpr = 1, step = 15, strands = [], n = 0;
    var running = false, visible = true;
    var cutter = { on: false, x: 0, y: 0, r: 60, band: 0 };   // активная машинка
    var ptr = { x: 0, y: 0, tx: 0, ty: 0, ang: 0, live: false, seen: false };
    var auto = false;
    /* свободный ход машинки на телефоне */
    var roam = { on: false, x: 0, y: 0, tx: 0, ty: 0, h: Math.PI, sp: 90, until: 0, last: 0 };

    function base(y) { return smooth(0.95, 0.36, y / H); }

    function build(fresh) {
      var r = hero.getBoundingClientRect();
      W = Math.round(r.width); H = Math.round(r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      step = W < 700 ? 12 : 15;
      strands = [];
      var seed = 7;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      for (var y = step / 2; y < H; y += step) {
        for (var x = step / 2; x < W; x += step) {
          var sx = x + (rnd() - .5) * step * .9, sy = y + (rnd() - .5) * step * .9;
          var ang = Math.PI / 2 + .55 * Math.sin(sx * .0042 + sy * .0021) + .35 * Math.sin(sy * .011 - sx * .0031) + (rnd() - .5) * .4;
          var b = base(sy);
          strands.push({
            x: sx, y: sy, c: Math.cos(ang), s: Math.sin(ang),
            len: step * (1.3 + rnd() * .9),
            l: fresh ? 1 : b, t: fresh ? 1 : b, b: b, heat: 0, grow: 0
          });
        }
      }
      n = strands.length;
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var i, s, L;
      /* обычные волосы одним путём */
      ctx.lineWidth = 1; ctx.lineCap = 'round';
      ctx.strokeStyle = W < 700 ? 'rgba(239,232,216,.17)' : 'rgba(239,232,216,.25)';
      ctx.beginPath();
      for (i = 0; i < n; i++) {
        s = strands[i];
        if (s.heat > .05) continue;
        if (s.l < .09) { ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + 1.3, s.y + 1.3); continue; }
        L = s.len * s.l;
        ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + s.c * L, s.y + s.s * L);
      }
      ctx.stroke();
      /* только что срезанные — золотом, тремя ступенями яркости */
      for (var k = 0; k < 3; k++) {
        var lo = .05 + k * .32, hi = k === 2 ? 2 : lo + .32;
        ctx.strokeStyle = 'rgba(226,176,74,' + (.3 + k * .3) + ')';
        ctx.lineWidth = 1 + k * .25;
        ctx.beginPath();
        for (i = 0; i < n; i++) {
          s = strands[i];
          if (s.heat <= lo || s.heat > hi) continue;
          L = Math.max(1.2, s.len * s.l);
          ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + s.c * L, s.y + s.s * L);
        }
        ctx.stroke();
      }
    }

    function tick(now) {
      if (!running) return;
      var i, s, busy = false, dx, dy, d2;

      /* машинка под курсором догоняет курсор с небольшой инерцией */
      if (ptr.live) {
        var px = ptr.x, py = ptr.y;
        ptr.x += (ptr.tx - ptr.x) * .28; ptr.y += (ptr.ty - ptr.y) * .28;
        var vx = ptr.x - px, vy = ptr.y - py;
        if (vx * vx + vy * vy > .6) {
          var target = Math.atan2(vy, vx) + Math.PI / 2, da = target - ptr.ang;
          while (da > Math.PI) da -= 2 * Math.PI;
          while (da < -Math.PI) da += 2 * Math.PI;
          ptr.ang += da * .18;
          busy = true;
        }
        cutter.on = true; cutter.x = ptr.x; cutter.y = ptr.y; cutter.r = 56; cutter.band = 0;
        placeClipper(ptr.x, ptr.y, ptr.ang);
      }

      if (roam.on && !auto) {
        var dt = Math.min(50, now - (roam.last || now)) / 1000; roam.last = now;
        var ddx = roam.tx - roam.x, ddy = roam.ty - roam.y;
        if (ddx * ddx + ddy * ddy < 2500 || now > roam.until) { roamTarget(now); ddx = roam.tx - roam.x; ddy = roam.ty - roam.y; }
        var want = Math.atan2(ddy, ddx), dh = want - roam.h;
        while (dh > Math.PI) dh -= 2 * Math.PI;
        while (dh < -Math.PI) dh += 2 * Math.PI;
        /* поворачивает плавно и слегка рыскает — ход получается живой, не по линейке */
        roam.h += clamp(dh, -2.4 * dt, 2.4 * dt) + Math.sin(now * .0021) * .9 * dt;
        roam.x += Math.cos(roam.h) * roam.sp * dt; roam.y += Math.sin(roam.h) * roam.sp * dt;
        cutter.on = true; cutter.x = roam.x; cutter.y = roam.y; cutter.r = W < 700 ? 38 : 50; cutter.band = 0;
        placeClipper(roam.x, roam.y, roam.h + Math.PI / 2);
        busy = true;
      }

      var r2 = cutter.r * cutter.r;
      for (i = 0; i < n; i++) {
        s = strands[i];
        if (cutter.on) {
          dx = s.x - cutter.x; dy = s.y - cutter.y;
          if (cutter.band) {
            /* проход при загрузке: режет полосой до длины фейда на этой высоте */
            if (dx > -cutter.r && dx < 18 && dy > -cutter.band && dy < cutter.band && s.t > s.b) { s.t = s.b; s.heat = 1; }
          } else {
            d2 = dx * dx + dy * dy;
            if (d2 < r2 && s.t > .03) { s.t = Math.min(s.t, s.b * .12); s.heat = 1; s.grow = now + 2600 + (i % 7) * 120; }
          }
        }
        if (s.grow && now > s.grow) { s.grow = 0; s.t = s.b; }
        if (s.l !== s.t) {
          var k = s.t < s.l ? .34 : .035;
          s.l += (s.t - s.l) * k;
          if (Math.abs(s.t - s.l) < .004) s.l = s.t; else busy = true;
        }
        if (s.heat > 0) { s.heat -= .022; if (s.heat < 0) s.heat = 0; else busy = true; }
        if (s.grow) busy = true;
      }
      draw();
      if (busy || auto || roam.on || (ptr.live && Math.abs(ptr.tx - ptr.x) + Math.abs(ptr.ty - ptr.y) > .5)) requestAnimationFrame(tick);
      else running = false;
    }
    function start() { if (!running && visible) { running = true; requestAnimationFrame(tick); } }

    function roamTarget(now) {
      roam.tx = W * (.04 + Math.random() * .92);
      roam.ty = H * (.14 + Math.random() * .8);
      roam.sp = (W < 700 ? 78 : 110) * (.8 + Math.random() * .5);
      roam.until = now + 5200;
    }
    function startRoam(x, y, h) {
      roam.x = x; roam.y = y; roam.h = h; roam.last = 0; roam.on = true;
      roamTarget(performance.now());
      if (clip) clip.classList.add('is-on');
      start();
    }

    function placeClipper(x, y, ang) {
      if (!clip) return;
      clip.style.transformOrigin = '24px 8px';
      clip.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + ang.toFixed(3) + 'rad)';
    }

    /* Три прохода машинки снизу вверх: сначала короче, потом длиннее */
    function autoPass(done) {
      if (REDUCED) { strands.forEach(function (s) { s.l = s.t = s.b; }); draw(); if (done) done(); return; }
      auto = true; start();
      var rows = [0.90, 0.72, 0.54], i = 0;
      placeClipper(-70, rows[0] * H, Math.PI / 2);   // сначала ставим за край, потом показываем
      if (clip) clip.classList.add('is-on');
      (function pass() {
        if (i >= rows.length) {
          auto = false; cutter.on = false;
          strands.forEach(function (s) { s.t = Math.min(s.t, s.b); });
          /* без мышки машинка не уходит, а продолжает стричь сама */
          if (!FINE) startRoam(i % 2 ? W + 70 : -70, rows[rows.length - 1] * H, i % 2 ? Math.PI : 0);
          else { if (clip) clip.classList.remove('is-on'); start(); }
          if (done) done();
          return;
        }
        var y = rows[i] * H, ltr = i % 2 === 0;
        var x0 = ltr ? -70 : W + 70, x1 = ltr ? W + 70 : -70;
        cutter.band = H * 0.125; cutter.r = 64; cutter.y = y; cutter.on = true;
        tween(x0, x1, 620 + W * .28, function (v) {
          /* вправо режем передней кромкой, влево — зеркально */
          cutter.x = ltr ? v : v + 46;
          placeClipper(v, y, ltr ? Math.PI / 2 : -Math.PI / 2);
        }, function () { i++; pass(); }, 'inOutSine');
      })();
    }

    /* курсор и палец */
    function local(e) { var r = hero.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function overControl(e) { return !!(e.target && e.target.closest && e.target.closest('a,button')); }
    if (!REDUCED && FINE) {
      hero.addEventListener('pointermove', function (e) {
        if (auto) return;
        var p = local(e);
        ptr.tx = p.x; ptr.ty = p.y;
        if (!ptr.live) { ptr.x = p.x; ptr.y = p.y; }
        var show = e.pointerType !== 'touch' && !overControl(e);
        ptr.live = !overControl(e);
        if (clip) clip.classList.toggle('is-on', show);
        if (!ptr.live) cutter.on = false;
        if (!ptr.seen && ptr.live) {
          ptr.seen = true;
          var hint = document.getElementById('heroHint');
          if (hint) setTimeout(function () { hint.classList.add('is-done'); }, 2500);
        }
        start();
      }, { passive: true });
      var leave = function () {
        ptr.live = false; cutter.on = false;
        if (clip && !auto) clip.classList.remove('is-on');
      };
      hero.addEventListener('pointerleave', leave);
      hero.addEventListener('pointerup', function (e) { if (e.pointerType === 'touch') leave(); });
      hero.addEventListener('pointercancel', leave);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        roam.last = 0;
        if (visible) start(); else running = false;
      }).observe(hero);
    }

    var rt = 0, lastW = 0;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        var r = hero.getBoundingClientRect();
        /* на телефоне высота окна прыгает при прокрутке — перестраиваем только по ширине */
        if (Math.abs(r.width - lastW) < 2 && Math.abs(r.height - H) < 80) return;
        lastW = r.width; build(false); draw();
      }, 180);
    });

    build(true);
    lastW = W;
    draw();
    return {
      autoPass: autoPass,
      fit: function () { if (Math.abs(hero.getBoundingClientRect().height - H) > 4) { build(!auto ? false : true); draw(); } }
    };
  }

  /* ---------- 5. Вход первого экрана ---------------------------------------- */
  function heroIn(hair) {
    var chars = $$('.hero__ch');
    var rest = $$('.hero__kick, .hero__lead, .hero__act, .legend, .hero__hint, .hero__tag');
    var mirror = $('.hero__mirror');

    if (REDUCED || !A) {
      if (hair) hair.autoPass();
      return;
    }
    chars.forEach(function (c) { c.style.transform = 'translateY(115%)'; });
    rest.forEach(function (r) { r.style.opacity = '0'; });

    A.animate(chars, {
      translateY: ['115%', '0%'], duration: 1000, ease: 'outExpo',
      delay: A.stagger(34, { start: 80 }),
      onComplete: function () { chars.forEach(function (c) { c.style.transform = ''; }); }
    });
    A.animate(rest, {
      opacity: [0, 1], translateY: [18, 0], duration: 800, ease: 'outQuart',
      delay: A.stagger(90, { start: 520 }),
      onComplete: function () { rest.forEach(function (r) { r.style.opacity = ''; r.style.transform = ''; }); }
    });
    /* страховка: что бы ни случилось с движком, текст первого экрана будет виден */
    setTimeout(function () {
      chars.forEach(function (c) { c.style.transform = ''; });
      rest.forEach(function (r) { r.style.opacity = ''; r.style.transform = ''; });
    }, 3200);
    if (mirror && mirror.animate) {
      mirror.animate(
        [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }],
        { duration: 1300, delay: 260, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }
      );
      var img = mirror.querySelector('img');
      if (img) img.animate(
        [{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }],
        { duration: 1700, delay: 260, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }
      );
    }
    if (hair) setTimeout(function () { hair.fit(); hair.autoPass(); }, 420);
  }

  /* ---------- 6. Интро: ножницы разрезают экран ------------------------------ */
  function intro(done) {
    var seen = false;
    try { seen = sessionStorage.getItem('zl-intro') === '1'; sessionStorage.setItem('zl-intro', '1'); } catch (e) {}
    if (seen || REDUCED) { done(); return; }

    var box = document.createElement('div');
    box.className = 'intro is-snip';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML =
      '<div class="intro__h intro__h--t"></div><div class="intro__h intro__h--b"></div>' +
      '<span class="intro__word">ZLATOV</span><span class="intro__dash"></span>' +
      '<svg class="scis intro__scis" viewBox="0 0 64 32" width="64" height="32"></svg>';
    document.body.appendChild(box);
    var sym = document.getElementById('scis');
    if (sym) box.querySelector('svg').innerHTML = sym.innerHTML;
    var top = box.querySelector('.intro__h--t'), bot = box.querySelector('.intro__h--b');
    var word = box.querySelector('.intro__word');

    tween(-0.04, 1.06, 820, function (v) { box.style.setProperty('--p', v); }, function () {
      box.classList.remove('is-snip');
      box.querySelector('.intro__scis').style.opacity = '0';
      word.style.transition = 'opacity .3s'; word.style.opacity = '0';
      var ease = 'cubic-bezier(.76,0,.24,1)';
      top.style.transition = bot.style.transition = 'transform .85s ' + ease;
      top.style.transform = 'translateY(-101%)'; bot.style.transform = 'translateY(101%)';
      setTimeout(done, 240);
      setTimeout(function () { box.remove(); }, 1000);
    }, 'inOutQuad');
  }

  /* ---------- 7. Прокрутка: рейка, разрезы, sticky, параллакс ---------------- */
  function initScroll() {
    var rail = document.getElementById('rail'), railScis = rail && rail.querySelector('.scis');
    var sticky = document.getElementById('sticky'), hero = $('.hero');
    var portrait = $('.hero__mirror img'), word = $('.ftr__word');
    var idle = 0, tick = false;
    var wordTo = 0, wordNow = 0, wordRaf = 0;
    function wordStep() {
      wordNow += (wordTo - wordNow) * 0.12;
      if (Math.abs(wordTo - wordNow) < 0.05) { wordNow = wordTo; wordRaf = 0; }
      else wordRaf = requestAnimationFrame(wordStep);
      word.style.transform = 'translate3d(' + wordNow.toFixed(2) + 'px,0,0)';
    }

    function update() {
      tick = false;
      var y = window.scrollY, vh = window.innerHeight;
      var max = Math.max(1, document.documentElement.scrollHeight - vh);
      if (rail) rail.style.setProperty('--p', clamp(y / max, 0, 1).toFixed(4));
      if (sticky && hero) sticky.classList.toggle('is-on', y > hero.offsetHeight * 0.55);
      if (!REDUCED) {
        if (portrait && y < vh * 1.2) portrait.style.translate = '0 ' + (y * 0.07).toFixed(1) + 'px';
        if (word) {
          /* цель считаем от родителя (он не двигается), а само слово плавно догоняет её */
          var r = word.parentElement.getBoundingClientRect();
          if (r.top < vh && r.bottom > 0) { wordTo = Math.round((r.top - vh * .5) * 0.06); if (!wordRaf) wordRaf = requestAnimationFrame(wordStep); }
        }
      }
    }
    window.addEventListener('scroll', function () {
      if (railScis && !REDUCED) {
        railScis.classList.add('is-snip');
        clearTimeout(idle);
        idle = setTimeout(function () { railScis.classList.remove('is-snip'); }, 180);
      }
      if (!tick) { tick = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    /* линии отреза между секциями: ножницы проходят один раз, когда линия видна */
    var cuts = $$('.cut');
    if (REDUCED || !('IntersectionObserver' in window)) {
      cuts.forEach(function (c) { c.style.setProperty('--p', 1); var s = c.querySelector('.scis'); if (s) s.style.display = 'none'; });
      return;
    }
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var c = en.target;
        c.classList.add('is-snip');
        tween(0, 1.04, 1700, function (v) { c.style.setProperty('--p', v.toFixed(4)); }, function () {
          c.classList.remove('is-snip');
          var sc = c.querySelector('.scis');
          if (sc) { sc.style.transition = 'opacity .4s'; sc.style.opacity = '0'; }
        }, 'inOutSine');
      });
    }, { rootMargin: '0px 0px -18% 0px', threshold: 1 });
    cuts.forEach(function (c) { cio.observe(c); });
  }

  /* ---------- 8. Сцена: прожектор идёт за курсором --------------------------- */
  function initStage() {
    var st = $('.stage');
    if (!st || REDUCED) return;
    var cur = { x: 30, y: 20 }, to = { x: 30, y: 20 }, raf = 0;
    function loop() {
      cur.x += (to.x - cur.x) * .08; cur.y += (to.y - cur.y) * .08;
      st.style.setProperty('--mx', cur.x.toFixed(2) + '%');
      st.style.setProperty('--my', cur.y.toFixed(2) + '%');
      raf = (Math.abs(to.x - cur.x) + Math.abs(to.y - cur.y) > .05) ? requestAnimationFrame(loop) : 0;
    }
    function go(x, y) { to.x = x; to.y = y; if (!raf) raf = requestAnimationFrame(loop); }
    if (FINE) {
      st.addEventListener('pointermove', function (e) {
        var r = st.getBoundingClientRect();
        go((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100);
      }, { passive: true });
    } else {
      /* на телефоне прожектор ведёт прокрутка */
      window.addEventListener('scroll', function () {
        var r = st.getBoundingClientRect(), vh = window.innerHeight;
        if (r.bottom < 0 || r.top > vh) return;
        var p = clamp((vh - r.top) / (vh + r.height), 0, 1);
        go(20 + p * 60, 10 + p * 30);
      }, { passive: true });
    }
  }

  /* ---------- 8a. Работы и сцена: наклон плитки и параллакс ---------------------
     Наклон — только с мышью. Параллакс: фото внутри плитки едет медленнее
     страницы, контурная надпись на сцене уезжает вбок. */
  function initWorks() {
    if (REDUCED) return;
    var box = $('#works');
    if (box && FINE) {
      box.addEventListener('pointermove', function (e) {
        var w = e.target.closest && e.target.closest('.work');
        if (!w) return;
        var r = w.getBoundingClientRect();
        var k = w.classList.contains('work--big') ? 4 : 8;
        w.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * k).toFixed(2) + 'deg');
        w.style.setProperty('--rx', (((e.clientY - r.top) / r.height - .5) * -k).toFixed(2) + 'deg');
        w.classList.add('is-tilt');
      }, { passive: true });
      box.addEventListener('pointerout', function (e) {
        var w = e.target.closest && e.target.closest('.work');
        if (!w || (e.relatedTarget && w.contains(e.relatedTarget))) return;
        w.classList.remove('is-tilt');
        w.style.setProperty('--rx', '0deg'); w.style.setProperty('--ry', '0deg');
      }, { passive: true });
    }

    var st = $('.stage'), tick = false;
    function update() {
      tick = false;
      var vh = window.innerHeight;
      $$('.work').forEach(function (w) {
        var r = w.getBoundingClientRect();
        if (r.bottom < -60 || r.top > vh + 60) return;
        var p = clamp(((r.top + r.height / 2) - vh / 2) / vh, -1, 1);
        w.style.setProperty('--py', (p * -5.5).toFixed(2) + '%');
      });
      if (st) {
        var s = st.getBoundingClientRect();
        if (s.bottom > 0 && s.top < vh) {
          st.style.setProperty('--gx', (-clamp((vh - s.top) / (vh + s.height), 0, 1) * 42).toFixed(2) + '%');
        }
      }
    }
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
    document.addEventListener('zl:render', function () { setTimeout(update, 30); });
  }

  /* ---------- 9. Магнитная главная кнопка ------------------------------------ */
  function initMagnet() {
    if (!FINE || REDUCED) return;
    $$('.btn--xl').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        b.style.transform = 'translate(' + (dx * .18).toFixed(1) + 'px,' + (dy * .28).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- Старт ----------------------------------------------------------- */
  inlineScissors(document);
  var hair = initHair();
  initReveal();
  initScroll();
  initStage();
  initWorks();
  initMagnet();

  /* Интро создаётся до снятия «шторки», чтобы контент не мигнул */
  intro(function () { heroIn(hair); initCounters(); });
  root.classList.add('fx');
  booted = true;

  /* смена языка перерисовывает списки — подключаем анимации к новым узлам */
  document.addEventListener('zl:render', function () {
    inlineScissors(document);
    tagReveal();
    if (hair) setTimeout(hair.fit, 60);
  });
})();
