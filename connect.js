/* ==========================================================================
   CONNECT.JS
   The "bottle" form has no server. It builds an email and hands it to the
   visitor's mail app (mailto:). To use a real form service later, see README.
   ========================================================================== */
(function () {
  var S = window.SITE, VL = window.VL;
  var $ = function (id) { return document.getElementById(id); };

  var mail = $('emailLink');
  mail.href = 'mailto:' + S.email;
  mail.textContent = S.email;
  $('liLink').href = S.linkedin;
  if (S.resumeUrl) { var r = $('resumeLink'); r.href = S.resumeUrl; r.hidden = false; }
  var meta = [S.location];
  if (S.phone) meta.push(S.phone);
  $('metaLine').textContent = meta.join('  ·  ');

  $('copyBtn').addEventListener('click', function () {
    var b = this;
    function done() { var t = b.textContent; b.textContent = 'Copied'; setTimeout(function () { b.textContent = t; }, 1600); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(S.email).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = S.email; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
      ta.remove();
    }
  });

  var form = $('bottleForm'), note = $('formNote'), sail = $('sail'), bottle = $('bottle');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim(), msg = form.message.value.trim(), em = form.email.value.trim();
    if (!name || !msg) {
      note.hidden = false;
      note.textContent = 'Add your name and a message and I will be happy to read it.';
      (name ? form.message : form.name).focus();
      return;
    }
    note.hidden = true;
    var body = 'Hi Vyda,\n\n' + msg + '\n\n' + name + (em ? '\n' + em : '');
    var href = 'mailto:' + S.email + '?subject=' + encodeURIComponent('Hello from ' + name + ' (via your portfolio)') + '&body=' + encodeURIComponent(body);

    form.hidden = true;
    sail.hidden = false;
    bottle.classList.add('sailing');
    $('sailMsg').textContent = 'Your note is on its way.';
    $('sailSub').textContent = '';
    setTimeout(function () {
      $('sailSub').innerHTML = 'If your email app did not open, <button type="button" class="linkish" id="copyAgain">copy my address</button> or <button type="button" class="linkish" id="again">write another</button>.';
      $('again').addEventListener('click', function () {
        sail.hidden = true; form.hidden = false; bottle.classList.remove('sailing');
      });
      $('copyAgain').addEventListener('click', function () { $('copyBtn').click(); this.textContent = 'copied'; });
    }, VL.reduce ? 0 : 2300);
    setTimeout(function () { window.location.href = href; }, VL.reduce ? 100 : 1900);
  });
})();
