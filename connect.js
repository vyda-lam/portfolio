/* CONNECT.JS */
(function () {
  var S = window.SITE, $ = function (id) { return document.getElementById(id); };
  $('emailLink').href = 'mailto:' + S.email; $('emailLink').textContent = S.email;
  $('liLink').href = S.linkedin;
  if (S.resumeUrl) { $('resumeLink').href = S.resumeUrl; $('resumeLink').hidden = false; }
  $('metaLine').textContent = [S.location, S.phone].filter(Boolean).join('  ·  ');
  $('copyBtn').addEventListener('click', function () {
    var b = this, t = b.textContent;
    function done() { b.textContent = 'Copied'; setTimeout(function () { b.textContent = t; }, 1500); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(S.email).then(done);
    else { var ta = document.createElement('textarea'); ta.value = S.email; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); }
  });
})();
