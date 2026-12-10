/* ==========================================================================
   CARDS.JS  -  shared helpers that read the project tree from content.js
   ========================================================================== */
(function () {
  var S = window.SITE, VL = window.VL;

  // Flat list of every project with its area + group attached
  VL.projects = [];
  S.areas.forEach(function (area) {
    area.groups.forEach(function (group) {
      group.projects.forEach(function (p) {
        VL.projects.push({ p: p, area: area, group: group });
      });
    });
  });
  VL.findProject = function (id) {
    for (var i = 0; i < VL.projects.length; i++) if (VL.projects[i].p.id === id) return i;
    return -1;
  };
  VL.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var arrow = '<svg viewBox="0 0 24 12" width="22" height="11" aria-hidden="true"><path d="M1 6h20M16 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // Builds one project card. opts.base = 'projects.html' when used outside the projects page.
  VL.cardEl = function (entry, opts) {
    opts = opts || {};
    var p = entry.p, base = opts.base || '';
    var a = document.createElement('a');
    a.className = 'card';
    a.href = base + '#/' + p.id;
    a.style.setProperty('--c', p.color);
    a.setAttribute('data-id', p.id);
    var stats = (p.stats || []).slice(0, 2).map(function (s) { return '<li><b>' + VL.esc(s.n) + '</b> ' + VL.esc(s.l) + '</li>'; }).join('');
    a.innerHTML =
      '<canvas class="card__wash" width="420" height="280" aria-hidden="true"></canvas>' +
      '<span class="card__year">' + VL.esc(p.year) + '</span>' +
      '<h3 class="card__title">' + VL.esc(p.title) + '</h3>' +
      '<p class="card__role">' + VL.esc(p.role) + '</p>' +
      '<p class="card__sum">' + VL.esc(p.summary) + '</p>' +
      (stats ? '<ul class="card__stats">' + stats + '</ul>' : '') +
      '<span class="card__go">' + (p.parts.length) + ' parts to explore ' + arrow + '</span>';
    // pigment wash behind the card
    var cv = a.querySelector('canvas'), g = cv.getContext('2d');
    var wash = new VL.Wash(p.color, VL.hash(p.id), { layers: 22, alpha: 0.05, variance: 0.34 });
    wash.draw(g, cv.width * 0.8, cv.height * 0.28, cv.height * 0.62, 0.9);
    wash.draw(g, cv.width * 0.2, cv.height * 1.0, cv.height * 0.34, 0.5, 1.2);
    return a;
  };
})();
