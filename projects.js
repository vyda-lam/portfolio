/* PROJECTS.JS: the project list and the viewer.
   Deep links: projects.html#/nfl  or  projects.html#/nfl/3 (part 3) */
(function () {
  var S = window.SITE, VL = window.VL, esc = VL.esc;
  var main = document.getElementById('projMain'), studio = document.getElementById('studio');

  // starred projects show first; the rest wait behind a "See more projects" button
  var hasStar = false;
  S.areas.forEach(function (a) { a.groups.forEach(function (g) { g.projects.forEach(function (p) { if (p.star) hasStar = true; }); }); });
  S.areas.forEach(function (a) {
    var sec = document.createElement('section');
    sec.className = 'area'; sec.id = a.id;
    sec.innerHTML = '<h2 class="area__t"><span></span>' + esc(a.title) + '</h2>';
    var secStar = false;
    a.groups.forEach(function (g) {
      var box = document.createElement('div'); box.className = 'group';
      box.innerHTML = '<h3 class="group__t">' + esc(g.title) + '</h3>';
      var rows = document.createElement('div'), boxStar = false; rows.className = 'rows';
      g.projects.forEach(function (p) {
        var r = VL.rowEl({ p: p, area: a, group: g }, { line: true });
        if (hasStar && !p.star) r.classList.add('is-more'); else boxStar = true;
        rows.appendChild(r);
      });
      if (hasStar && !boxStar) box.classList.add('is-more'); else secStar = true;
      box.appendChild(rows); sec.appendChild(box);
    });
    if (hasStar && !secStar) sec.classList.add('is-more');
    main.appendChild(sec);
  });
  function renumber() {   // section numbers follow what is visible
    var n = 0;
    main.querySelectorAll('.area').forEach(function (sec) {
      if (getComputedStyle(sec).display === 'none') return;
      sec.querySelector('.area__t span').textContent = '0' + (++n);
    });
  }
  var moreCount = main.querySelectorAll('.row.is-more').length;
  if (moreCount) {
    var wrap = document.createElement('p'); wrap.className = 'seemore';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn btn--ghost'; btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'See more projects (' + moreCount + ')';
    btn.addEventListener('click', function () {
      var on = main.classList.toggle('show-all');
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      btn.textContent = on ? 'Show fewer projects' : 'See more projects (' + moreCount + ')';
      renumber();
      if (!on) main.scrollIntoView({ block: 'start' });
    });
    wrap.appendChild(btn); main.appendChild(wrap);
  }
  renumber();

  var cur = null, pushed = false, lastClick = null, lastFocus = null;
  document.addEventListener('pointerdown', function (e) { lastClick = { x: e.clientX, y: e.clientY }; }, true);

  function kind(src) {
    if (/\.(png|jpe?g|gif|webp|avif|svg)(\?|#|$)/i.test(src)) return 'image';
    if (/\.pdf(\?|#|$)/i.test(src)) return 'pdf';
    if (/\.(mp4|webm|mov)(\?|#|$)/i.test(src)) return 'video';
    return 'embed';
  }
  function artifact(part, p) {
    var src = part.src, alt = esc(p.title + ': ' + part.title);
    if (!src || (Array.isArray(src) && !src.length)) {
      return '<div class="art art--ph"><h3>' + esc(part.title) + '</h3><p>' + (S.showHints ? 'Artifact goes here. Set <code>src</code> for this part in <code>content.js</code>.' : 'Coming soon.') + '</p></div>';
    }
    if (Array.isArray(src)) {
      return '<div class="art art--slides" data-k="0" data-n="' + src.length + '">' +
        src.map(function (s, k) { return '<img src="' + esc(s) + '" alt="' + alt + ' ' + (k + 1) + '"' + (k ? ' hidden' : '') + '>'; }).join('') +
        (src.length > 1 ? '<div class="slides__nav"><button type="button" data-act="sprev" aria-label="Previous image">&larr;</button><span>1 / ' + src.length + '</span><button type="button" data-act="snext" aria-label="Next image">&rarr;</button></div>' : '') + '</div>';
    }
    var k = part.kind || kind(src);
    if (k === 'image') return '<img class="art art--fit" src="' + esc(src) + '" alt="' + alt + '">';
    if (k === 'video') return '<video class="art art--fit" src="' + esc(src) + '" autoplay muted controls playsinline></video>';
    if (k !== 'pdf' && /(youtube\.com\/embed|player\.vimeo\.com)/.test(src) && !/autoplay=/.test(src)) src += (src.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1&mute=1';
    return '<iframe class="art art--frame" src="' + esc(src) + (k === 'pdf' && src.indexOf('#') < 0 ? '#view=FitH' : '') + '" title="' + alt + '" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>';
  }

  // single images and videos: size the frame to the media's own proportions, so there are no side bars
  // short case study lines (Goal, Audience, Strategy, Result, Learned); a line only shows when it has text
  var CASE = [['goal', 'Goal'], ['audience', 'Audience'], ['strategy', 'Strategy'], ['result', 'Result'], ['learned', 'What I learned']];
  function caseHTML(p) {
    var rows = CASE.filter(function (c) { return p[c[0]]; });
    if (!rows.length) return '';
    return '<h3 class="label">The case</h3><dl class="case">' + rows.map(function (c) { return '<dt>' + c[1] + '</dt><dd>' + esc(p[c[0]]) + '</dd>'; }).join('') + '</dl>';
  }
  function fit(stage) {
    var m = stage.querySelector('.art--fit');
    var box = stage.querySelector('.art--slides');
    if (box) {   // slideshows: every slide keeps its own shape and edges too
      stage.classList.add('is-fit');
      box.querySelectorAll('img').forEach(function (im) {
        function sz() { if (im.naturalWidth) { im.style.setProperty('--r', im.naturalWidth + ' / ' + im.naturalHeight); im.classList.add('is-sized'); } }
        if (im.complete) sz(); else im.addEventListener('load', sz);
      });
      return;
    }
    stage.classList.toggle('is-fit', !!m);
    if (!m) return;
    function size() {
      var w = m.naturalWidth || m.videoWidth, h = m.naturalHeight || m.videoHeight;
      if (w && h) {
        m.style.setProperty('--r', w + ' / ' + h);
        if (m.tagName === 'IMG' && w < 1000) m.style.setProperty('--cap', (w * 2) + 'px');   // small logos stay crisp
        m.classList.add('is-sized');
      }
    }
    if (m.tagName === 'VIDEO') {
      m.muted = true;
      m.addEventListener('loadedmetadata', size);
      var go = m.play(); if (go && go.catch) go.catch(function () {});
      if (m.readyState >= 1) size();
    } else {
      m.addEventListener('load', size);
      if (m.complete) size();
    }
  }
  function render() {
    var e = VL.projects[cur.i], p = e.p;
    studio.innerHTML =
      '<div class="studio__shell" role="dialog" aria-modal="true" aria-labelledby="stTitle" style="--c:' + p.color + '">' +
      '<header class="studio__top"><button type="button" class="back" data-act="close">&larr; Back</button><span class="crumbs">' + esc(e.area.title) + '</span></header>' +
      '<div class="studio__body"><section class="viewer"><div class="viewer__stage" id="stage"></div>' +
      '<div class="viewer__bar"><button type="button" data-act="prev" aria-label="Previous part">&larr;</button><span id="vNow"></span><button type="button" data-act="next" aria-label="Next part">&rarr;</button></div></section>' +
      '<aside class="notes"><p class="notes__org">' + esc(p.org) + ' &middot; ' + esc(p.dates) + '</p><h2 id="stTitle">' + esc(p.title) + (p.star ? VL.star('star--title') : '') + '</h2><p class="notes__role">' + esc(p.role) + '</p>' +
      '<h3 class="label">What I did</h3><ul class="did">' + p.did.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
      caseHTML(p) +
      '<h3 class="label">In the viewer</h3><ol class="parts">' + p.parts.map(function (pt, k) {
        var head = (pt.group && (k === 0 || p.parts[k - 1].group !== pt.group)) ? '<li class="part-group">' + esc(pt.group) + '</li>' : '';
        return head + '<li class="part" data-i="' + k + '"><button type="button" class="part__btn" data-act="part" data-i="' + k + '"><span class="part__num">' + (k + 1) + '</span>' + esc(pt.title) + '</button><p class="part__d">' + esc(pt.description) + '</p></li>';
      }).join('') + '</ol></aside></div></div>';
    show(cur.part, true);
  }
  function show(k, first) {
    var p = VL.projects[cur.i].p, n = p.parts.length;
    k = (k + n) % n; cur.part = k;
    var stage = document.getElementById('stage');
    stage.innerHTML = artifact(p.parts[k], p);
    fit(stage);
    stage.classList.remove('is-in'); void stage.offsetWidth; stage.classList.add('is-in');
    document.getElementById('vNow').textContent = (k + 1) + ' / ' + n + '  ' + (p.parts[k].group ? p.parts[k].group.split(':')[0] + ': ' : '') + p.parts[k].title;
    studio.querySelectorAll('.part').forEach(function (li, i) { li.classList.toggle('is-active', i === k); });
    if (!first) history.replaceState(null, '', '#/' + p.id + '/' + (k + 1));
  }
  function open(id, part) {
    var i = VL.findProject(id); if (i < 0) return;
    var was = !studio.hidden;
    cur = { i: i, part: part || 0 };
    if (!was) {
      lastFocus = document.activeElement;
      var o = lastClick || { x: innerWidth / 2, y: innerHeight / 2 };
      studio.style.setProperty('--ox', o.x + 'px'); studio.style.setProperty('--oy', o.y + 'px');
      studio.hidden = false; render();
      document.documentElement.classList.add('studio-open');
      document.getElementById('main').inert = true;
      var hd = document.querySelector('.site-header'); if (hd) hd.inert = true;
      void studio.offsetWidth; studio.classList.add('is-open');
      setTimeout(function () { var b = studio.querySelector('.back'); if (b) b.focus({ preventScroll: true }); }, 60);
    } else render();
  }
  function hide() {
    if (studio.hidden) return;
    studio.classList.remove('is-open');
    document.documentElement.classList.remove('studio-open');
    document.getElementById('main').inert = false;
    var hd = document.querySelector('.site-header'); if (hd) hd.inert = false;
    var f = lastFocus;
    setTimeout(function () { studio.hidden = true; studio.innerHTML = ''; cur = null; if (f && f.focus) f.focus({ preventScroll: true }); }, VL.reduce ? 0 : 520);
  }
  function close() {
    if (studio.hidden) return;
    if (pushed) { pushed = false; history.back(); } else { history.replaceState(null, '', location.pathname + location.search); hide(); }
  }
  studio.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var act = b.getAttribute('data-act');
    if (act === 'close') close();
    else if (act === 'part') show(+b.getAttribute('data-i'));
    else if (act === 'prev') show(cur.part - 1);
    else if (act === 'next') show(cur.part + 1);
    else if (act === 'sprev' || act === 'snext') {
      var box = b.closest('.art--slides'), n = +box.getAttribute('data-n'), k = (+box.getAttribute('data-k') + (act === 'snext' ? 1 : -1) + n) % n;
      box.setAttribute('data-k', k);
      box.querySelectorAll('img').forEach(function (im, m) { im.hidden = m !== k; });
      box.querySelector('.slides__nav span').textContent = (k + 1) + ' / ' + n;
    }
  });
  document.addEventListener('keydown', function (e) {
    if (studio.hidden || !cur) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(cur.part + 1);
    else if (e.key === 'ArrowLeft') show(cur.part - 1);
  });
  function route(fromHash) {
    var m = /^#\/([\w-]+)(?:\/(\d+))?$/.exec(location.hash);
    if (m && VL.findProject(m[1]) >= 0) { if (fromHash && studio.hidden) pushed = true; open(m[1], m[2] ? +m[2] - 1 : 0); }
    else if (!studio.hidden) { pushed = false; hide(); }
  }
  window.addEventListener('hashchange', function () { route(true); });
  route(false);
})();
