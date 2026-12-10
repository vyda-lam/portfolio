/* ==========================================================================
   HOME.JS
   ========================================================================== */
(function () {
  var S = window.SITE, VL = window.VL;

  document.getElementById('heroLede').textContent = S.tagline;

  /* ---- name: letters thicken as the cursor comes near ---- */
  var name = document.getElementById('heroName');
  var letters = [];
  name.querySelectorAll('[data-split]').forEach(function (line) {
    var txt = line.textContent;
    line.textContent = '';
    for (var i = 0; i < txt.length; i++) {
      var s = document.createElement('span');
      s.className = 'ch';
      s.textContent = txt[i];
      s.setAttribute('aria-hidden', 'true');
      line.appendChild(s);
      letters.push(s);
    }
  });
  var BASE = 380, MAX = 860, REACH = 260;
  function lock() { // fix each letter's width at its widest so the line never jitters
    letters.forEach(function (l) { l.style.width = ''; l.style.fontVariationSettings = "'wght' " + MAX; });
    letters.forEach(function (l) { l._w = l.getBoundingClientRect().width; });
    letters.forEach(function (l) { l.style.width = l._w + 'px'; l.style.fontVariationSettings = "'wght' " + BASE; });
  }
  function weigh(l, k) {
    l.style.fontVariationSettings = "'wght' " + Math.round(BASE + (MAX - BASE) * k);
    l.style.transform = 'translateY(' + (-k * 8).toFixed(1) + 'px)';
  }
  var mx = -999, my = -999, pending = false, introT = null;
  function update() {
    pending = false;
    if (introT !== null) return;
    letters.forEach(function (l) {
      var r = l.getBoundingClientRect();
      var d = Math.hypot(mx - (r.left + r.width / 2), (my - (r.top + r.height / 2)) * 0.8);
      var k = 1 - VL.clamp(d / REACH, 0, 1);
      weigh(l, k * k * (3 - 2 * k));
    });
  }
  window.addEventListener('pointermove', function (e) {
    mx = e.clientX; my = e.clientY;
    if (!pending) { pending = true; requestAnimationFrame(update); }
  }, { passive: true });
  var tid;
  window.addEventListener('resize', function () { clearTimeout(tid); tid = setTimeout(lock, 200); });

  function intro() { // a wave of weight runs through the name when the page opens
    if (VL.reduce) { lock(); return; }
    lock();
    var t0 = performance.now();
    introT = 0;
    (function tick(now) {
      var t = (now - t0) / 1900;
      letters.forEach(function (l, i) {
        var q = VL.clamp(t * 1.6 - i * 0.1, 0, 1);
        weigh(l, Math.sin(q * Math.PI));
      });
      if (t < 1.5) requestAnimationFrame(tick); else { introT = null; update(); }
    })(t0);
  }
  var started = false;
  function go() { if (started) return; started = true; (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(intro); }
  if (document.body.classList.contains('ready')) go(); else document.addEventListener('vl:ready', go);

  /* ---- pots: one per area of work ---- */
  var pots = document.getElementById('pots');
  S.areas.forEach(function (a, i) {
    var n = 0; a.groups.forEach(function (g) { n += g.projects.length; });
    var link = document.createElement('a');
    link.className = 'pot';
    link.href = 'projects.html#' + a.id;
    link.style.setProperty('--c', a.color);
    link.style.setProperty('--i', i);
    link.setAttribute('data-reveal', '');
    link.innerHTML = '<span class="pot__num">0' + (i + 1) + '</span><span class="pot__title">' + VL.esc(a.title) + '</span><span class="pot__count">' + n + (n === 1 ? ' project' : ' projects') + '</span>';
    pots.appendChild(link);
  });

  /* ---- numbers ---- */
  var stats = document.getElementById('stats');
  S.highlights.forEach(function (h, i) {
    var d = document.createElement('div');
    d.className = 'stat';
    d.style.setProperty('--i', i);
    d.setAttribute('data-reveal', '');
    d.innerHTML = '<b class="stat__n">' + (h.pre || '') + '0' + (h.suf || '') + '</b><span class="stat__l">' + VL.esc(h.l) + '</span>';
    d.__onin = function () { VL.countUp(d.querySelector('.stat__n'), h.n, h); };
    stats.appendChild(d);
  });

  /* ---- featured projects (drag to scroll) ---- */
  var rail = document.getElementById('rail');
  S.featured.forEach(function (id, i) {
    var idx = VL.findProject(id);
    if (idx < 0) return;
    var c = VL.cardEl(VL.projects[idx], { base: 'projects.html' });
    c.style.setProperty('--i', i);
    rail.appendChild(c);
  });
  var down = false, sx = 0, sl = 0, moved = 0;
  rail.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = 0; sx = e.clientX; sl = rail.scrollLeft;
  });
  window.addEventListener('pointermove', function (e) {
    if (!down) return;
    moved = Math.abs(e.clientX - sx);
    rail.scrollLeft = sl - (e.clientX - sx);
    if (moved > 4) rail.classList.add('dragging');
  });
  window.addEventListener('pointerup', function () { down = false; setTimeout(function () { rail.classList.remove('dragging'); }, 0); });
  rail.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  rail.addEventListener('dragstart', function (e) { e.preventDefault(); });

  /* ---- now ---- */
  document.getElementById('nowText').textContent = S.now;
})();
