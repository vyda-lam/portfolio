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

  // selected work: plain rows
  var list = document.getElementById('work');
  S.featured.forEach(function (id) {
    var i = VL.findProject(id); if (i < 0) return;
    list.appendChild(VL.rowEl(VL.projects[i], { base: 'projects.html' }));
  });
})();
