/* ABOUT.JS */
(function () {
  var S = window.SITE, esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var portrait = document.getElementById('portrait'), img = portrait.querySelector('img');
  function noImg() { portrait.classList.add('no-img'); }
  img.addEventListener('error', noImg);
  if (img.complete && img.naturalWidth === 0) noImg();

  var groups = { education: 'Education', leadership: 'Leadership', experience: 'Experience' };
  var html = '';
  Object.keys(groups).forEach(function (k) {
    html += '<h2 class="label">' + groups[k] + '</h2><div class="rows rows--plain">';
    S.about.timeline.filter(function (t) { return t.type === k; }).forEach(function (t) {
      html += '<div class="row row--static"><span class="row__t">' + esc(t.org) + '</span><span class="row__r">' + esc(t.role) + '</span><span class="row__y">' + esc(t.when) + '</span></div>';
    });
    html += '</div>';
  });
  document.getElementById('timeline').innerHTML = html;
  document.getElementById('tools').textContent = S.about.skills;
})();
