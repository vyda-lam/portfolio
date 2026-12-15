/* CARDS.JS: reads the project tree and builds the simple project rows. */
(function () {
  var S = window.SITE, VL = window.VL;
  VL.projects = [];
  S.areas.forEach(function (area) {
    area.groups.forEach(function (group) {
      group.projects.forEach(function (p) { VL.projects.push({ p: p, area: area, group: group }); });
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
  // hand-drawn star sticker for the projects I most want people to open
  VL.star = function (cls) {
    return '<svg class="star ' + (cls || '') + '" viewBox="0 0 48 48" role="img" aria-label="Starred project"><title>Starred: one of my most important projects</title>' +
      '<path class="star__bg" d="M24 4.5C25.5 9 28 14.5 30.5 18.2C35 19 41 19.4 44.6 19.9C41.2 23.6 36.4 27.4 33.2 30.4C34.4 35.3 35.6 40 36.4 44C32 41.2 27.6 38.4 24.3 36.6C20.4 38.7 15.3 41.8 11.6 44.2C12.8 39.3 13.9 34.6 14.7 30.5C11.1 27.5 6.2 23.8 3.3 20.3C8 19.6 13.6 18.8 17.9 18C20.2 13.7 22.4 8.9 24 4.5Z"/>' +
      '<path class="star__fg" d="M24 4.5C25.5 9 28 14.5 30.5 18.2C35 19 41 19.4 44.6 19.9C41.2 23.6 36.4 27.4 33.2 30.4C34.4 35.3 35.6 40 36.4 44C32 41.2 27.6 38.4 24.3 36.6C20.4 38.7 15.3 41.8 11.6 44.2C12.8 39.3 13.9 34.6 14.7 30.5C11.1 27.5 6.2 23.8 3.3 20.3C8 19.6 13.6 18.8 17.9 18C20.2 13.7 22.4 8.9 24 4.5Z"/>' +
      '<path class="star__shine" d="M19.5 17.5C21 14.5 22.2 12 23 10"/></svg>';
  };
  // one line in the project list: title, role, year (and a short line when opts.line)
  VL.rowEl = function (entry, opts) {
    opts = opts || {};
    var p = entry.p, a = document.createElement('a');
    a.className = 'row';
    a.href = (opts.base || '') + '#/' + p.id;
    a.style.setProperty('--c', p.color);
    a.innerHTML = '<span class="row__dot"></span><span class="row__t">' + VL.esc(p.title) + (p.star ? VL.star('star--row') : '') + '</span><span class="row__r">' + VL.esc(p.role) + '</span><span class="row__y">' + VL.esc(p.year) + '</span>' +
      (opts.line ? '<span class="row__l">' + VL.esc(p.line) + '</span>' : '');
    return a;
  };
})();
