/* ==========================================================================
   ABOUT.JS
   ========================================================================== */
(function () {
  var S = window.SITE, VL = window.VL, A = S.about;

  /* ---- portrait fallback ---- */
  var portrait = document.getElementById('portrait');
  var img = portrait.querySelector('img');
  function noImg() { portrait.classList.add('no-img'); }
  img.addEventListener('error', noImg);
  if (img.complete && img.naturalWidth === 0) noImg();

  /* ---- podium (3rd, 2nd, 1st) ---- */
  var podium = document.getElementById('podium');
  [
    { id: 'tide', place: '3rd', year: '2024', h: 38 },
    { id: 'att',  place: '2nd', year: '2025', h: 66 },
    { id: 'nfl',  place: '1st', year: '2026', h: 100 }
  ].forEach(function (b, i) {
    var idx = VL.findProject(b.id);
    if (idx < 0) return;
    var e = VL.projects[idx], p = e.p;
    var a = document.createElement('a');
    a.className = 'step';
    a.href = 'projects.html#/' + p.id;
    a.style.setProperty('--c', p.color);
    a.style.setProperty('--k', (b.h / 100).toFixed(2));
    a.style.setProperty('--i', i);
    a.setAttribute('data-reveal', '');
    a.innerHTML =
      '<span class="step__bar"><canvas width="360" height="360" aria-hidden="true"></canvas><b class="step__place">' + b.place + '</b></span>' +
      '<span class="step__meta"><span class="step__year">' + b.year + '</span><span class="step__title">' + VL.esc(p.title) + '</span><span class="step__role">' + VL.esc(p.role) + '</span></span>';
    var cv = a.querySelector('canvas'), g = cv.getContext('2d');
    var w = new VL.Wash(p.color, VL.hash(p.id) + 5, { layers: 24, alpha: 0.06, variance: 0.3 });
    w.draw(g, 180, 150, 190, 1);
    w.draw(g, 260, 300, 110, 0.7, 1);
    podium.appendChild(a);
  });

  /* ---- timeline ---- */
  var river = document.getElementById('river'), filters = document.getElementById('filters');
  var labels = { all: 'All', education: 'Education', leadership: 'Leadership', experience: 'Experience' };
  var cur = 'all';
  function renderRiver() {
    river.innerHTML = '';
    A.timeline.forEach(function (t, i) {
      var li = document.createElement('li');
      li.className = 'drop drop--' + t.type;
      li.setAttribute('data-type', t.type);
      li.style.setProperty('--i', i);
      li.hidden = !(cur === 'all' || cur === t.type);
      li.innerHTML =
        '<span class="drop__dot" aria-hidden="true"></span>' +
        '<div class="drop__card"><p class="drop__when">' + VL.esc(t.when) + '</p>' +
        '<h3 class="drop__org">' + VL.esc(t.org) + '</h3>' +
        '<p class="drop__role">' + VL.esc(t.role) + (t.place ? ' <span>&middot; ' + VL.esc(t.place) + '</span>' : '') + '</p>' +
        '<ul>' + t.points.map(function (x) { return '<li>' + VL.esc(x) + '</li>'; }).join('') + '</ul></div>';
      river.appendChild(li);
    });
  }
  Object.keys(labels).forEach(function (k) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'chip' + (k === cur ? ' is-on' : '');
    b.textContent = labels[k]; b.setAttribute('data-k', k); b.setAttribute('aria-pressed', k === cur);
    filters.appendChild(b);
  });
  filters.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    cur = b.getAttribute('data-k');
    filters.querySelectorAll('.chip').forEach(function (c) { var on = c === b; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); });
    river.classList.remove('swap'); void river.offsetWidth; river.classList.add('swap');
    river.querySelectorAll('.drop').forEach(function (li) { li.hidden = !(cur === 'all' || cur === li.getAttribute('data-type')); });
  });
  renderRiver();
  document.getElementById('honors').innerHTML = '<p class="eyebrow">Honors</p><ul>' + A.honors.map(function (h) { return '<li>' + VL.esc(h) + '</li>'; }).join('') + '</ul>';

  /* ---- skills as pigment swatches ---- */
  var skills = document.getElementById('skills');
  A.skills.forEach(function (g, gi) {
    var box = document.createElement('div');
    box.className = 'skillgroup';
    box.setAttribute('data-reveal', '');
    box.style.setProperty('--c', g.color);
    box.style.setProperty('--i', gi);
    box.innerHTML = '<h3>' + VL.esc(g.group) + '</h3><ul>' + g.items.map(function (it, i) {
      var tilt = ((VL.hash(it) % 7) - 3) * 0.7;
      return '<li style="--r:' + tilt + 'deg;--s:' + (0.82 + (i % 4) * 0.06).toFixed(2) + '"><span>' + VL.esc(it) + '</span></li>';
    }).join('') + '</ul>';
    skills.appendChild(box);
  });

  /* ---- interests: draggable chips floating in a pond ---- */
  var pond = document.getElementById('pond');
  var chips = [];
  var rnd = VL.rng(42);
  var colors = S.palette.map(function (c) { return c.hex; });
  A.interests.forEach(function (txt, i) {
    var c = document.createElement('div');
    c.className = 'bob';
    c.innerHTML = '<span>' + VL.esc(txt) + '</span>';
    c.style.setProperty('--c', colors[i % colors.length]);
    c.style.setProperty('--dl', (rnd() * -4).toFixed(2) + 's');
    c.style.setProperty('--du', (3.5 + rnd() * 2.5).toFixed(2) + 's');
    pond.appendChild(c);
    chips.push(c);
  });
  function layout() {
    var W = pond.clientWidth, H = pond.clientHeight, cols = Math.max(2, Math.floor(W / 190));
    chips.forEach(function (c, i) {
      if (c.__moved) return;
      var col = i % cols, row = Math.floor(i / cols);
      var x = (col + 0.1 + rnd() * 0.3) * (W / cols);
      var y = 16 + row * 92 + rnd() * 26;
      c.style.left = Math.min(x, W - c.offsetWidth - 8) + 'px';
      c.style.top = Math.min(y, H - c.offsetHeight - 8) + 'px';
    });
  }
  layout();
  window.addEventListener('resize', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  var drag = null;
  pond.addEventListener('pointerdown', function (e) {
    var c = e.target.closest('.bob'); if (!c) return;
    c.setPointerCapture(e.pointerId);
    var r = c.getBoundingClientRect(), pr = pond.getBoundingClientRect();
    drag = { c: c, dx: e.clientX - r.left, dy: e.clientY - r.top, pr: pr };
    c.classList.add('held'); c.__moved = true;
    e.preventDefault();
  });
  pond.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var c = drag.c, pr = pond.getBoundingClientRect();
    var x = VL.clamp(e.clientX - pr.left - drag.dx, 0, pr.width - c.offsetWidth);
    var y = VL.clamp(e.clientY - pr.top - drag.dy, 0, pr.height - c.offsetHeight);
    c.style.left = x + 'px'; c.style.top = y + 'px';
  });
  function release() {
    if (!drag) return;
    var c = drag.c; c.classList.remove('held');
    var ring = document.createElement('i');
    ring.className = 'ring';
    ring.style.left = (c.offsetLeft + c.offsetWidth / 2) + 'px';
    ring.style.top = (c.offsetTop + c.offsetHeight / 2) + 'px';
    pond.appendChild(ring);
    setTimeout(function () { ring.remove(); }, 1400);
    drag = null;
  }
  pond.addEventListener('pointerup', release);
  pond.addEventListener('pointercancel', release);
})();
