/* ==========================================================================
   PROJECTS.JS
   1. Renders the nested index (left) and the nested sections (right).
   2. Opens a "studio" for a project: artifact viewer + part-by-part notes.
   Deep links:  projects.html#/nfl   or   projects.html#/nfl/3  (part 3)
   ========================================================================== */
(function () {
  var S = window.SITE, VL = window.VL, esc = VL.esc;
  var tree = document.getElementById('tree');
  var main = document.getElementById('projMain');
  var studio = document.getElementById('studio');

  /* ---------------- the index (tree) ---------------- */
  var th = '<p class="tree__label">Index</p><ul class="tree__root">';
  S.areas.forEach(function (a, ai) {
    th += '<li class="tree__area" style="--c:' + a.color + '"><div class="tree__row"><button type="button" class="tree__toggle" aria-expanded="true" aria-label="Collapse ' + esc(a.title) + '"></button><a class="tree__link" href="#' + a.id + '" data-spy="' + a.id + '"><span class="tree__n">0' + (ai + 1) + '</span>' + esc(a.title) + '</a></div><ul>';
    a.groups.forEach(function (g) {
      th += '<li class="tree__group"><a class="tree__link tree__link--g" href="#g-' + g.id + '" data-spy="g-' + g.id + '">' + esc(g.title) + '</a><ul>';
      g.projects.forEach(function (p) {
        th += '<li><a class="tree__link tree__link--p" href="#/' + p.id + '">' + esc(p.title) + '</a></li>';
      });
      th += '</ul></li>';
    });
    th += '</ul></li>';
  });
  th += '</ul>';
  tree.innerHTML = th;
  tree.addEventListener('click', function (e) {
    var t = e.target.closest('.tree__toggle');
    if (!t) return;
    var open = t.getAttribute('aria-expanded') !== 'true';
    t.setAttribute('aria-expanded', open);
    t.closest('.tree__area').classList.toggle('is-closed', !open);
  });

  /* ---------------- the nested sections ---------------- */
  S.areas.forEach(function (a, ai) {
    var sec = document.createElement('section');
    sec.className = 'area';
    sec.id = a.id;
    sec.style.setProperty('--c', a.color);
    var count = 0; a.groups.forEach(function (g) { count += g.projects.length; });
    sec.innerHTML =
      '<header class="area__head" data-reveal><span class="area__num">0' + (ai + 1) + '</span><div><h2>' + esc(a.title) + '</h2><p>' + esc(a.blurb) + '</p></div><span class="area__count">' + count + (count === 1 ? ' project' : ' projects') + '</span></header>';
    a.groups.forEach(function (g) {
      var gr = document.createElement('div');
      gr.className = 'group';
      gr.id = 'g-' + g.id;
      gr.innerHTML = '<div class="group__head" data-reveal><h3>' + esc(g.title) + '</h3>' + (g.blurb ? '<p>' + esc(g.blurb) + '</p>' : '') + '</div>';
      var cards = document.createElement('div');
      cards.className = 'cards';
      g.projects.forEach(function (p, pi) {
        var c = VL.cardEl({ p: p, area: a, group: g });
        c.setAttribute('data-reveal', '');
        c.style.setProperty('--i', pi);
        cards.appendChild(c);
      });
      gr.appendChild(cards);
      sec.appendChild(gr);
    });
    main.appendChild(sec);
  });

  /* scroll spy for the index */
  if ('IntersectionObserver' in window) {
    var links = {};
    tree.querySelectorAll('[data-spy]').forEach(function (l) { links[l.getAttribute('data-spy')] = l; });
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      var firstGroup = null, firstArea = null;
      main.querySelectorAll('.group').forEach(function (g) { if (!firstGroup && visible[g.id]) firstGroup = g.id; });
      main.querySelectorAll('.area').forEach(function (g) { if (!firstArea && visible[g.id]) firstArea = g.id; });
      Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-current', k === firstGroup || k === firstArea); });
    }, { rootMargin: '-25% 0px -55% 0px' });
    main.querySelectorAll('.area, .group').forEach(function (n) { spy.observe(n); });
  }

  /* ======================================================================
     STUDIO (artifact viewer)
     ====================================================================== */
  var cur = null;           // { i: project index, part: 0-based }
  var pushed = false;       // did we arrive here by a click (so Back can close)?
  var lastClick = null, lastFocus = null;
  var N = VL.projects.length;

  document.addEventListener('pointerdown', function (e) { lastClick = { x: e.clientX, y: e.clientY }; }, true);

  function guessKind(src) {
    if (/\.(png|jpe?g|gif|webp|avif|svg)(\?|#|$)/i.test(src)) return 'image';
    if (/\.pdf(\?|#|$)/i.test(src)) return 'pdf';
    if (/\.(mp4|webm|mov)(\?|#|$)/i.test(src)) return 'video';
    return 'embed';
  }

  function placeholder(part, p, i, total) {
    var hint = S.showHints
      ? '<p class="ph__hint"><b>Artifact goes here.</b>' + (part.ask ? ' Suggested: ' + esc(part.ask) + '.' : '') + ' Add the file path or link to <code>src</code> in <code>js/content.js</code>.</p>'
      : '<p class="ph__hint">Artifact coming soon.</p>';
    return '<div class="art art--ph" style="--c:' + p.color + '"><canvas class="ph__wash" width="760" height="480" aria-hidden="true"></canvas>' +
      '<div class="ph__inner"><span class="ph__kicker">Part ' + (i + 1) + ' of ' + total + '</span><h3 class="ph__title">' + esc(part.title) + '</h3>' + hint + '</div></div>';
  }

  function artifact(part, p, i, total) {
    var src = part.src;
    if (!src || (Array.isArray(src) && !src.length)) return placeholder(part, p, i, total);
    var alt = esc(p.title + ': ' + part.title);
    if (Array.isArray(src)) {
      return '<div class="art art--slides" data-k="0" data-n="' + src.length + '">' +
        src.map(function (s, k) { return '<img src="' + esc(s) + '" alt="' + alt + ' (' + (k + 1) + ' of ' + src.length + ')"' + (k ? ' hidden' : '') + '>'; }).join('') +
        '<div class="slides__nav"><button type="button" data-act="sprev" aria-label="Previous image">&larr;</button><span>1 / ' + src.length + '</span><button type="button" data-act="snext" aria-label="Next image">&rarr;</button></div></div>';
    }
    var kind = part.kind || guessKind(src);
    if (kind === 'image') return '<img class="art art--img" src="' + esc(src) + '" alt="' + alt + '">';
    if (kind === 'video') return '<video class="art art--video" src="' + esc(src) + '" controls playsinline></video>';
    if (kind === 'pdf') return '<iframe class="art art--frame" src="' + esc(src) + '#view=FitH" title="' + alt + '"></iframe>';
    return '<iframe class="art art--frame" src="' + esc(src) + '" title="' + alt + '" allowfullscreen loading="lazy"></iframe>';
  }

  function drawPh(root, p, i) {
    var cv = root.querySelector('.ph__wash');
    if (!cv) return;
    var g = cv.getContext('2d');
    var w = new VL.Wash(p.color, VL.hash(p.id) + i * 13, { layers: 24, alpha: 0.06, variance: 0.32 });
    w.draw(g, cv.width * (0.72 + (i % 3) * 0.05), cv.height * 0.3, cv.height * 0.55, 0.85);
    w.draw(g, cv.width * (0.2 + (i % 2) * 0.1), cv.height * 0.95, cv.height * 0.35, 0.55, 2);
  }

  function renderStudio() {
    var e = VL.projects[cur.i], p = e.p, total = p.parts.length;
    var statsHtml = (p.stats || []).map(function (s) { return '<li><b>' + esc(s.n) + '</b><span>' + esc(s.l) + '</span></li>'; }).join('');
    studio.innerHTML =
      '<div class="studio__shell" role="dialog" aria-modal="true" aria-labelledby="stTitle" style="--c:' + p.color + '">' +
      '<header class="studio__top">' +
        '<button type="button" class="back" data-act="close">&larr; All projects</button>' +
        '<p class="crumbs">' + esc(e.area.title) + ' <span>/</span> ' + esc(e.group.title) + '</p>' +
        '<div class="studio__pn"><button type="button" data-act="prevproj" aria-label="Previous project">&larr;</button><span>' + (cur.i + 1) + ' / ' + N + '</span><button type="button" data-act="nextproj" aria-label="Next project">&rarr;</button></div>' +
      '</header>' +
      '<div class="studio__body">' +
        '<section class="viewer" aria-label="Artifact viewer">' +
          '<div class="viewer__stage" id="stage"></div>' +
          '<div class="viewer__bar"><button type="button" data-act="prev" aria-label="Previous part">&larr;</button><span class="viewer__now" id="vNow" aria-live="polite"></span><button type="button" class="fsbtn" data-act="fs">Full screen</button><button type="button" data-act="next" aria-label="Next part">&rarr;</button></div>' +
          '<ol class="viewer__thumbs">' + p.parts.map(function (pt, k) { return '<li><button type="button" class="thumb" data-act="part" data-i="' + k + '"><span>' + (k + 1) + '</span>' + esc(pt.title) + '</button></li>'; }).join('') + '</ol>' +
        '</section>' +
        '<aside class="notes">' +
          '<p class="notes__org">' + esc(p.org) + ' <span>&middot;</span> ' + esc(p.dates) + '</p>' +
          '<h2 id="stTitle" class="notes__title">' + esc(p.title) + '</h2>' +
          '<p class="notes__role">' + esc(p.role) + '</p>' +
          '<p class="notes__sum">' + esc(p.summary) + '</p>' +
          (statsHtml ? '<ul class="notes__stats">' + statsHtml + '</ul>' : '') +
          (p.result ? '<p class="notes__result">' + esc(p.result) + '</p>' : '') +
          '<h3 class="notes__h">Walk through</h3>' +
          '<ol class="parts">' + p.parts.map(function (pt, k) {
            return '<li class="part" data-i="' + k + '"><button type="button" class="part__btn" data-act="part" data-i="' + k + '" aria-expanded="false"><span class="part__num">' + (k + 1) + '</span><span class="part__title">' + esc(pt.title) + '</span></button><div class="part__body"><div><p>' + esc(pt.description) + '</p></div></div></li>';
          }).join('') + '</ol>' +
          ((p.tools && p.tools.length) ? '<div class="notes__tools">' + p.tools.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
        '</aside>' +
      '</div></div>';
    showPart(cur.part, true);
  }

  function showPart(k, first) {
    var e = VL.projects[cur.i], p = e.p, total = p.parts.length;
    k = VL.clamp(k, 0, total - 1);
    cur.part = k;
    var stage = document.getElementById('stage');
    var swap = function () {
      stage.innerHTML = artifact(p.parts[k], p, k, total);
      drawPh(stage, p, k);
      stage.classList.remove('is-in'); void stage.offsetWidth; stage.classList.add('is-in');
    };
    swap();
    document.getElementById('vNow').textContent = (k + 1) + ' / ' + total + '  ' + p.parts[k].title;
    studio.querySelectorAll('.part').forEach(function (li, n) {
      var on = n === k;
      li.classList.toggle('is-active', on);
      li.querySelector('.part__btn').setAttribute('aria-expanded', on);
    });
    studio.querySelectorAll('.thumb').forEach(function (b, n) { b.classList.toggle('is-active', n === k); b.setAttribute('aria-current', n === k ? 'true' : 'false'); });
    if (!first) history.replaceState(null, '', '#/' + p.id + '/' + (k + 1));
  }

  function openStudio(id, part, fromEvent) {
    var i = VL.findProject(id);
    if (i < 0) return;
    var wasOpen = !studio.hidden;
    cur = { i: i, part: part || 0 };
    if (!wasOpen) {
      lastFocus = document.activeElement;
      var o = lastClick || { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      studio.style.setProperty('--ox', o.x + 'px');
      studio.style.setProperty('--oy', o.y + 'px');
      studio.hidden = false;
      renderStudio();
      document.documentElement.classList.add('studio-open');
      document.getElementById('main').inert = true;
      var hd = document.querySelector('.site-header'); if (hd) hd.inert = true;
      void studio.offsetWidth;
      studio.classList.add('is-open');
      setTimeout(function () { var b = studio.querySelector('.back'); if (b) b.focus({ preventScroll: true }); }, 60);
    } else {
      renderStudio();
      var body = studio.querySelector('.studio__body'); if (body) body.scrollTop = 0;
    }
  }
  function hideStudio() {
    if (studio.hidden) return;
    studio.classList.remove('is-open');
    document.documentElement.classList.remove('studio-open');
    document.getElementById('main').inert = false;
    var hd = document.querySelector('.site-header'); if (hd) hd.inert = false;
    var f = lastFocus;
    setTimeout(function () { studio.hidden = true; studio.innerHTML = ''; cur = null; if (f && f.focus) f.focus({ preventScroll: true }); }, VL.reduce ? 0 : 520);
  }
  function closeStudio() {
    if (studio.hidden) return;
    if (pushed) { pushed = false; history.back(); }
    else { history.replaceState(null, '', location.pathname + location.search); hideStudio(); }
  }
  function goProject(delta) {
    var i = (cur.i + delta + N) % N;
    var id = VL.projects[i].p.id;
    history.replaceState(null, '', '#/' + id);
    openStudio(id, 0);
  }

  studio.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var act = b.getAttribute('data-act'), total = VL.projects[cur.i].p.parts.length;
    if (act === 'close') closeStudio();
    else if (act === 'part') showPart(parseInt(b.getAttribute('data-i'), 10));
    else if (act === 'prev') showPart((cur.part - 1 + total) % total);
    else if (act === 'next') showPart((cur.part + 1) % total);
    else if (act === 'prevproj') goProject(-1);
    else if (act === 'nextproj') goProject(1);
    else if (act === 'fs') {
      var st = document.getElementById('stage');
      try { if (st.requestFullscreen) st.requestFullscreen(); } catch (err) { /* ignore */ }
    } else if (act === 'sprev' || act === 'snext') {
      var box = b.closest('.art--slides'), n = +box.getAttribute('data-n'), k = +box.getAttribute('data-k');
      k = (k + (act === 'snext' ? 1 : -1) + n) % n;
      box.setAttribute('data-k', k);
      box.querySelectorAll('img').forEach(function (im, m) { im.hidden = m !== k; });
      box.querySelector('.slides__nav span').textContent = (k + 1) + ' / ' + n;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (studio.hidden || !cur) return;
    var total = VL.projects[cur.i].p.parts.length;
    if (e.key === 'Escape') { if (!document.fullscreenElement) closeStudio(); }
    else if (e.key === 'ArrowRight') showPart((cur.part + 1) % total);
    else if (e.key === 'ArrowLeft') showPart((cur.part - 1 + total) % total);
  });

  /* ---------------- hash routing ---------------- */
  function parseHash() {
    var m = /^#\/([\w-]+)(?:\/(\d+))?$/.exec(location.hash);
    return m ? { id: m[1], part: m[2] ? parseInt(m[2], 10) - 1 : 0 } : null;
  }
  function route(fromHashChange) {
    var h = parseHash();
    if (h && VL.findProject(h.id) >= 0) {
      if (fromHashChange && studio.hidden) pushed = true;
      openStudio(h.id, h.part);
    } else if (!studio.hidden) {
      pushed = false;
      hideStudio();
    }
  }
  window.addEventListener('hashchange', function () { route(true); });
  route(false);
})();
