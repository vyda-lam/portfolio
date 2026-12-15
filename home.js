/* HOME.JS */
(function () {
  var S = window.SITE, VL = window.VL;
  document.getElementById('heroLede').textContent = S.tagline;

  // name: letters thicken as the cursor comes near
  var letters = [];
  document.querySelectorAll('#heroName [data-split]').forEach(function (line) {
    var txt = line.textContent; line.textContent = '';
    for (var i = 0; i < txt.length; i++) {
      var s = document.createElement('span');
      s.className = 'ch'; s.textContent = txt[i]; s.setAttribute('aria-hidden', 'true');
      line.appendChild(s); letters.push(s);
    }
  });
  var BASE = 360, MAX = 860, REACH = 240, mx = -999, my = -999, pending = false, intro = false;
  function lock() {
    letters.forEach(function (l) { l.style.width = ''; l.style.fontVariationSettings = "'wght' " + MAX; });
    letters.forEach(function (l) { l._w = l.getBoundingClientRect().width; });
    letters.forEach(function (l) { l.style.width = l._w + 'px'; l.style.fontVariationSettings = "'wght' " + BASE; });
  }
  function weigh(l, k) { l.style.fontVariationSettings = "'wght' " + Math.round(BASE + (MAX - BASE) * k); }
  function update() {
    pending = false; if (intro) return;
    letters.forEach(function (l) {
      var r = l.getBoundingClientRect();
      var k = 1 - VL.clamp(Math.hypot(mx - (r.left + r.width / 2), (my - (r.top + r.height / 2)) * 0.8) / REACH, 0, 1);
      weigh(l, k * k * (3 - 2 * k));
    });
  }
  window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; if (!pending) { pending = true; requestAnimationFrame(update); } }, { passive: true });
  var tid; window.addEventListener('resize', function () { clearTimeout(tid); tid = setTimeout(lock, 200); });
  function start() {
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
      lock(); if (VL.reduce) return;
      var t0 = performance.now(); intro = true;
      (function tick(now) {
        var t = (now - t0) / 1700;
        letters.forEach(function (l, i) { weigh(l, Math.sin(VL.clamp(t * 1.6 - i * 0.1, 0, 1) * Math.PI)); });
        if (t < 1.5) requestAnimationFrame(tick); else { intro = false; update(); }
      })(t0);
    });
  }
  if (document.body.classList.contains('ready')) start(); else document.addEventListener('vl:ready', start, { once: true });

  // selected work: automatic preview carousel, three cards at a time, the middle one emphasized.
  // Every card takes the exact shape of its own image, so nothing sits on a background with side bars.
  var deck = document.getElementById('work'), SECS = 5, SIDE = 0.78, GAP = 22;
  function coverOf(p) {
    if (p.cover) return p.cover;
    for (var i = 0; i < p.parts.length; i++) {
      var s = p.parts[i].src; if (Array.isArray(s)) s = s[0];
      if (s && /\.(png|jpe?g|gif|webp|avif|svg)(\?|#|$)/i.test(s)) return s;
    }
    return '';
  }
  var items = S.featured.map(function (id) { var i = VL.findProject(id); return i < 0 ? null : VL.projects[i].p; }).filter(Boolean);
  if (items.length) {
    var n = items.length, cur = 0, esc = VL.esc, ratio = items.map(function () { return 16 / 9; });
    deck.setAttribute('role', 'region'); deck.setAttribute('aria-roledescription', 'carousel'); deck.setAttribute('aria-label', 'Selected work');
    deck.style.setProperty('--dur', SECS + 's');
    deck.innerHTML =
      '<div class="deck__stage">' + items.map(function (p, i) {
        var img = coverOf(p);
        return '<a class="deck__card" href="projects.html#/' + esc(p.id) + '" style="--c:' + esc(p.color) + '" aria-label="' + esc(p.title) + '">' +
          (img ? '<img src="' + esc(img) + '" alt="" draggable="false">' : '<span class="deck__ph">' + esc(p.title) + '</span>') + (p.star ? VL.star('star--card') : '') + '</a>';
      }).join('') + '</div>' +
      '<a class="deck__cap" href="#"><span class="deck__t"></span><span class="deck__r"></span><span class="deck__l"></span></a>' +
      '<div class="deck__ctl"><button type="button" class="deck__btn" data-d="-1" aria-label="Previous project">&larr;</button>' +
      '<div class="deck__dots">' + items.map(function (p, i) { return '<button type="button" class="deck__dot" data-i="' + i + '" aria-label="Show ' + esc(p.title) + '"><i></i></button>'; }).join('') + '</div>' +
      '<button type="button" class="deck__btn" data-d="1" aria-label="Next project">&rarr;</button></div>';
    var stage = deck.querySelector('.deck__stage'), cards = deck.querySelectorAll('.deck__card'), dots = deck.querySelectorAll('.deck__dot'),
        cap = deck.querySelector('.deck__cap'), capT = cap.children[0], capR = cap.children[1], capL = cap.children[2];
    function rel(i) { var r = ((i - cur) % n + n) % n; return r > n / 2 ? r - n : r; }   // -1, 0, 1 ... around the circle
    function layout() {
      var W = stage.clientWidth, c = ratio[cur], l = ratio[(cur - 1 + n) % n], r = ratio[(cur + 1) % n];
      var h = W < 640 ? (W * 0.66) / c : (W - 2 * GAP) / (c + SIDE * (l + r));      // fit all three inside the row
      h = Math.min(h, 330);
      stage.style.height = h + 'px';
      var wc = h * c, cx = (W - wc) / 2;
      cards.forEach(function (el, i) {
        var d = rel(i), w = h * ratio[i], x, sc = 1, vis = Math.abs(d) <= 1 || n <= 3;
        if (n === 2 && d !== 0) d = 1;
        if (d === 0) x = cx;
        else if (d < 0) { sc = SIDE; x = cx - GAP - w * (1 + SIDE) / 2; }
        else { sc = SIDE; x = cx + wc + GAP - w * (1 - SIDE) / 2; }
        el.style.width = w + 'px'; el.style.height = h + 'px';
        el.style.transform = 'translateX(' + x + 'px) scale(' + sc + ')';
        el.classList.toggle('is-on', d === 0); el.classList.toggle('is-side', d !== 0);
        el.style.opacity = d === 0 ? 1 : (vis ? .55 : 0); el.style.pointerEvents = vis ? '' : 'none';
        el.style.zIndex = d === 0 ? 2 : 1; el.tabIndex = d === 0 ? 0 : -1; el.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
      });
    }
    function go(k) {
      cur = (k + n) % n;
      var p = items[cur]; capT.textContent = p.title; capR.textContent = p.role + ' \u00b7 ' + p.year; capL.textContent = p.line;
      cap.href = 'projects.html#/' + p.id;
      dots.forEach(function (d, i) {
        var on = i === cur; d.classList.toggle('is-on', on); d.setAttribute('aria-current', on ? 'true' : 'false');
        var f = d.firstChild; f.style.animation = 'none'; void f.offsetWidth; f.style.animation = '';   // restart the progress bar
      });
      layout();
    }
    cards.forEach(function (el, i) {
      var im = el.querySelector('img');
      if (im) { var done = function () { if (im.naturalWidth) { ratio[i] = im.naturalWidth / im.naturalHeight; layout(); } }; if (im.complete) done(); else im.addEventListener('load', done); }
      el.addEventListener('click', function (e) { if (!el.classList.contains('is-on')) { e.preventDefault(); go(i); } });   // side cards come to the middle first
    });
    deck.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-d')) go(cur + +b.getAttribute('data-d')); else if (b.hasAttribute('data-i')) go(+b.getAttribute('data-i'));
    });
    deck.addEventListener('animationend', function (e) { if (e.target.parentNode && e.target.parentNode.classList.contains('is-on')) go(cur + 1); });
    var hov = false, foc = false, vis = true;
    function sync() { deck.classList.toggle('is-paused', hov || foc || !vis); }
    deck.addEventListener('pointerenter', function () { hov = true; sync(); });
    deck.addEventListener('pointerleave', function () { hov = false; sync(); });
    deck.addEventListener('focusin', function () { foc = true; sync(); });
    deck.addEventListener('focusout', function () { foc = false; sync(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; sync(); }, { threshold: 0.35 }).observe(deck);
    var sx = null;   // swipe on touch screens
    deck.addEventListener('pointerdown', function (e) { sx = e.pointerType === 'touch' ? e.clientX : null; });
    deck.addEventListener('pointerup', function (e) { if (sx != null && Math.abs(e.clientX - sx) > 50) go(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
    window.addEventListener('resize', layout);
    go(0);
  }
})();
