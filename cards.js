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
  // one line in the project list: title, role, year (and a short line when opts.line)
  VL.rowEl = function (entry, opts) {
    opts = opts || {};
    var p = entry.p, a = document.createElement('a');
    a.className = 'row';
    a.href = (opts.base || '') + '#/' + p.id;
    a.style.setProperty('--c', p.color);
    a.innerHTML = '<span class="row__dot"></span><span class="row__t">' + VL.esc(p.title) + '</span><span class="row__r">' + VL.esc(p.role) + '</span><span class="row__y">' + VL.esc(p.year) + '</span>' +
      (opts.line ? '<span class="row__l">' + VL.esc(p.line) + '</span>' : '');
    return a;
  };
})();
