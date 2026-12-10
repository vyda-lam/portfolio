/* ==========================================================================
   SITE.JS  -  shared across every page
   Builds the header, footer, colour dock, page transitions, paper washes,
   scroll reveals and the cursor trail. Page-specific code lives in
   home.js / about.js / projects.js / connect.js.
   ========================================================================== */
(function () {
  var S = window.SITE, VL = window.VL;
  var page = document.body.getAttribute('data-page') || 'home';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = window.matchMedia('(pointer: coarse)').matches;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function store(k, v) {
    try { if (v === undefined) return window.localStorage.getItem(k); window.localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function sess(k, v) {
    try { if (v === undefined) return window.sessionStorage.getItem(k); if (v === null) window.sessionStorage.removeItem(k); else window.sessionStorage.setItem(k, v); } catch (e) { return null; }
  }
  VL.el = el; VL.store = store; VL.sess = sess; VL.reduce = reduce; VL.coarse = coarse;

  /* ---------------- header + footer ---------------- */
  var file = (location.pathname.split('/').pop() || 'index.html');
  function isActive(href) { return href === file || (file === '' && href === 'index.html'); }

  var squiggle = '<svg class="nav-link__ink" viewBox="0 0 60 8" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M1 5 C 8 1, 14 8, 21 4 S 35 1, 41 5 S 54 7, 59 3"/></svg>';

  function buildChrome() {
    var header = el('header', 'site-header');
    var links = S.nav.map(function (n) {
      return '<a class="nav-link' + (isActive(n.href) ? ' is-active' : '') + '" href="' + n.href + '"' + (isActive(n.href) ? ' aria-current="page"' : '') + '>' + n.label + squiggle + '</a>';
    }).join('');
    header.innerHTML =
      '<a class="brand" href="index.html" aria-label="' + S.name + ', home"><span class="brand__dot" aria-hidden="true"></span><span class="brand__name">' + S.name + '</span></a>' +
      '<nav class="site-nav" aria-label="Main">' + links + '</nav>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobileMenu"><span>Menu</span></button>';
    document.body.insertBefore(header, document.body.firstChild);

    var menu = el('div', 'mobile-menu');
    menu.id = 'mobileMenu';
    menu.hidden = true;
    menu.innerHTML = '<nav aria-label="Mobile">' + S.nav.map(function (n, i) {
      return '<a href="' + n.href + '" style="--i:' + i + '"><span class="mm-num">0' + (i + 1) + '</span>' + n.label + '</a>';
    }).join('') + '</nav>';
    document.body.insertBefore(menu, header.nextSibling);
    var btn = header.querySelector('.menu-btn');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open);
      menu.hidden = !open;
      document.body.classList.toggle('menu-open', open);
    });

    var footer = el('footer', 'site-footer');
    footer.innerHTML =
      '<div class="site-footer__inner">' +
      '<p class="site-footer__big">Thanks for stopping by.</p>' +
      '<p>&copy; ' + new Date().getFullYear() + ' ' + S.name + '. Made with water, pigment and a lot of open tabs.</p>' +
      '<p class="site-footer__links"><a href="mailto:' + S.email + '">' + S.email + '</a><a href="' + S.linkedin + '" target="_blank" rel="noopener">LinkedIn</a></p>' +
      '</div>';
    document.body.appendChild(footer);

    // page transition layers
    for (var i = 0; i < 2; i++) {
      var w = el('div', 'wipe wipe--' + (i + 1));
      w.setAttribute('aria-hidden', 'true');
      document.body.appendChild(w);
    }

    // paper washes canvas (sits behind everything)
    var pc = el('canvas', 'paper-canvas');
    pc.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(pc, document.body.firstChild);
  }

  /* ---------------- paper washes ---------------- */
  var BG = {
    home:     [[.10, .16, .30, '#FFC1A6'], [.90, .10, .26, '#FFAD89'], [.84, .74, .34, '#FF8161'], [.04, .90, .24, '#4AFFE5'], [.50, .52, .18, '#FFC1A6']],
    about:    [[.92, .20, .30, '#4AFFE5'], [.06, .62, .28, '#FFC1A6'], [.80, .88, .30, '#FFAD89'], [.30, .06, .18, '#00D6B7']],
    projects: [[.04, .12, .28, '#FFC1A6'], [.96, .50, .30, '#FF8161'], [.30, .96, .26, '#00B298'], [.70, .04, .16, '#FFAD89']],
    connect:  [[.18, .30, .30, '#FFAD89'], [.88, .30, .26, '#4AFFE5'], [.50, .96, .34, '#00B298'], [.06, .90, .22, '#FFC1A6']]
  };
  var washes = [], paperProg = 0, paperCanvas, paperCtx;
  function setupPaper() {
    paperCanvas = document.querySelector('.paper-canvas');
    paperCtx = paperCanvas.getContext('2d');
    washes = (BG[page] || BG.home).map(function (b, i) {
      return { x: b[0], y: b[1], r: b[2], w: new VL.Wash(b[3], 101 + i * 17 + page.length, { layers: 22, alpha: 0.05, variance: 0.36 }) };
    });
    sizePaper();
    var tid;
    window.addEventListener('resize', function () { clearTimeout(tid); tid = setTimeout(function () { sizePaper(); drawPaper(paperProg); }, 150); });
  }
  function sizePaper() {
    var dpr = 1; // soft shapes do not need high resolution
    paperCanvas.width = Math.round(window.innerWidth * dpr);
    paperCanvas.height = Math.round(window.innerHeight * dpr);
  }
  function drawPaper(p) {
    var w = paperCanvas.width, h = paperCanvas.height, base = Math.sqrt(w * h);
    paperCtx.setTransform(1, 0, 0, 1, 0, 0);
    paperCtx.clearRect(0, 0, w, h);
    paperCtx.globalAlpha = 1;
    washes.forEach(function (o, i) {
      var q = VL.clamp(p * 1.4 - i * 0.12, 0, 1);
      var e = VL.easeOut(q);
      // washes breathe slightly once settled
      o.w.draw(paperCtx, o.x * w, o.y * h, o.r * base * (0.15 + 0.85 * e), 0.55 * e);
    });
  }
  function growPaper() {
    if (reduce) { paperProg = 1; drawPaper(1); return; }
    var t0 = performance.now(), dur = 2000;
    (function tick(now) {
      paperProg = VL.clamp((now - t0) / dur, 0, 1);
      drawPaper(paperProg);
      if (paperProg < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* ---------------- page transitions ---------------- */
  var WIPE_COLORS = { 'index.html': '#FFAD89', 'about.html': '#FFC1A6', 'projects.html': '#FF8161', 'connect.html': '#4AFFE5' };
  function wipes() { return document.querySelectorAll('.wipe'); }

  function navigate(href, x, y, color) {
    if (reduce) { location.href = href; return; }
    var ws = wipes();
    var origin = x + 'px ' + y + 'px';
    ws[0].style.background = '#FFD5BF';
    ws[1].style.background = color;
    ws.forEach(function (w, i) {
      w.style.transition = 'none';
      w.style.clipPath = 'circle(0px at ' + origin + ')';
      void w.offsetWidth;
      w.style.transition = 'clip-path ' + (i ? 780 : 700) + 'ms cubic-bezier(.65,.02,.2,1) ' + (i ? 110 : 0) + 'ms';
      w.style.clipPath = 'circle(150vmax at ' + origin + ')';
    });
    sess('vl_wipe', JSON.stringify({ x: x, y: y, color: color, t: Date.now() }));
    setTimeout(function () { location.href = href; }, 860);
  }
  function wipeIn(done) {
    var raw = sess('vl_wipe'), info = null;
    try { info = raw && JSON.parse(raw); } catch (e) { info = null; }
    sess('vl_wipe', null);
    if (!info || Date.now() - info.t > 5000 || reduce) { done(); return; }
    var ws = wipes(), origin = info.x + 'px ' + info.y + 'px';
    ws[0].style.background = '#FFD5BF';
    ws[1].style.background = info.color;
    ws.forEach(function (w) {
      w.style.transition = 'none';
      w.style.clipPath = 'circle(150vmax at ' + origin + ')';
    });
    void document.body.offsetWidth;
    requestAnimationFrame(function () {
      ws.forEach(function (w, i) {
        w.style.transition = 'clip-path ' + (i ? 700 : 820) + 'ms cubic-bezier(.65,.02,.2,1) ' + (i ? 0 : 140) + 'ms';
        w.style.clipPath = 'circle(0px at ' + origin + ')';
      });
      setTimeout(done, 380);
    });
  }
  function bindLinks() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      var u;
      try { u = new URL(a.href, location.href); } catch (err) { return; }
      if (u.protocol !== location.protocol || u.origin !== location.origin) return;
      if (u.pathname === location.pathname) { document.body.classList.remove('menu-open'); return; }
      e.preventDefault();
      var f = u.pathname.split('/').pop() || 'index.html';
      var x = e.clientX || window.innerWidth / 2, y = e.clientY || 40;
      if (!e.clientX && a.getBoundingClientRect) { var r = a.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
      navigate(u.href, x, y, WIPE_COLORS[f] || '#FF8161');
    });
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) wipes().forEach(function (w) { w.style.transition = 'none'; w.style.clipPath = 'circle(0px at 50% 50%)'; });
    });
  }

  /* ---------------- brush dock ---------------- */
  var trail = null;
  function buildDock() {
    var dock = el('div', 'dock');
    dock.setAttribute('role', 'group');
    dock.setAttribute('aria-label', 'Brush colour');
    var html = '<span class="dock__label">Brush</span>';
    html += '<button type="button" class="swatch swatch--mix" data-mode="mix" aria-label="Mixed colours" title="Mix"></button>';
    S.palette.forEach(function (c) {
      html += '<button type="button" class="swatch" data-mode="' + c.hex + '" style="--c:' + c.hex + '" aria-label="' + c.name + '" title="' + c.name + '"></button>';
    });
    dock.innerHTML = html;
    document.body.appendChild(dock);
    var saved = store('vl_brush') || 'mix';
    function set(mode, announce) {
      if (trail) trail.setMode(mode);
      dock.querySelectorAll('.swatch').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mode') === mode); });
      store('vl_brush', mode);
      document.documentElement.style.setProperty('--brush', mode === 'mix' ? S.palette[0].hex : mode);
    }
    dock.addEventListener('click', function (e) {
      var b = e.target.closest('.swatch');
      if (b) set(b.getAttribute('data-mode'));
    });
    set(saved);
    return set;
  }

  function buildTip() {
    if (coarse || reduce) return;
    var tip = el('div', 'brush-tip');
    tip.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tip);
    var x = -100, y = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; tip.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', function () { tip.classList.remove('on'); });
    document.addEventListener('pointerover', function (e) {
      tip.classList.toggle('hot', !!(e.target.closest && e.target.closest('a, button, [role="button"], input, textarea, .card, .pot, .chip, .part, .thumb')));
    });
    (function loop() {
      x += (tx - x) * 0.25; y += (ty - y) * 0.25;
      tip.style.transform = 'translate3d(' + (x - 9) + 'px,' + (y - 9) + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- reveal + count-up ---------------- */
  VL.observe = function (root) {
    root = root || document;
    var items = root.querySelectorAll('[data-reveal]:not(.in)');
    if (!('IntersectionObserver' in window) || reduce) { items.forEach(function (n) { n.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); if (en.target.__onin) en.target.__onin(); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (n) { io.observe(n); });
  };
  VL.countUp = function (node, to, o) {
    o = o || {};
    var dec = o.dec || 0, pre = o.pre || '', suf = o.suf || '';
    function fmt(v) { return pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suf; }
    if (reduce) { node.textContent = fmt(to); return; }
    var t0 = performance.now(), dur = 1500;
    (function tick(now) {
      var t = VL.clamp((now - t0) / dur, 0, 1);
      node.textContent = fmt(to * VL.easeOut(t));
      if (t < 1) requestAnimationFrame(tick); else node.textContent = fmt(to);
    })(t0);
  };

  /* ---------------- ready ---------------- */
  var readied = false, inited = false, pendingReady = false;
  VL.ready = function () {
    if (!inited) { pendingReady = true; return; }
    if (readied) return; readied = true;
    document.body.classList.add('ready');
    document.documentElement.classList.remove('loading');
    growPaper();
    VL.observe();
    document.dispatchEvent(new CustomEvent('vl:ready'));
  };

  /* ---------------- init ---------------- */
  function init() {
    document.title = document.title || S.name;
    buildChrome();
    setupPaper();
    bindLinks();
    if (!reduce) trail = new VL.Trail({ palette: S.palette.map(function (c) { return c.hex; }) });
    VL.trail = trail;
    buildDock();
    buildTip();
    inited = true;
    if (pendingReady) { VL.ready(); return; }
    // pages that show the intro call VL.ready themselves once the loader finishes
    if (document.documentElement.classList.contains('loading')) return;
    wipeIn(function () { VL.ready(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
