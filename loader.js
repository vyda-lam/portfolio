/* ==========================================================================
   LOADER  -  runs once per visit on index.html
   Pigment blooms into wet paper while a counter climbs. At 100 the paper
   floods with colour, the name appears, and the page drains away.
   Add ?intro to the URL (index.html?intro) to replay it.
   ========================================================================== */
(function () {
  var VL = window.VL;
  var root = document.getElementById('loader');
  if (!root || !document.documentElement.classList.contains('loading')) return;

  var canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
  var numEl = root.querySelector('.loader__num');
  var capEl = root.querySelector('.loader__cap');
  var skipBtn = root.querySelector('.loader__skip');
  var w, h, dpr;

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  size();
  window.addEventListener('resize', size);

  var blooms = [
    { x: .30, y: .46, r: .30, c: '#B5451B', s: 0.00, e: .38, seed: 11 },
    { x: .68, y: .36, r: .26, c: '#D49A2A', s: .16,  e: .58, seed: 23 },
    { x: .56, y: .70, r: .28, c: '#C77B6B', s: .36,  e: .78, seed: 37 },
    { x: .22, y: .76, r: .22, c: '#C9B99A', s: .52,  e: .90, seed: 41 },
    { x: .82, y: .72, r: .18, c: '#3B4A6B', s: .66,  e: 1.0, seed: 53 }
  ].map(function (b) { b.wash = new VL.Wash(b.c, b.seed, { layers: 20, alpha: 0.042, variance: 0.3 }); return b; });
  var flood = new VL.Wash('#B5451B', 77, { layers: 26, alpha: 0.1, variance: 0.12, edge: 0 });

  var captions = ['wetting the paper', 'mixing burnt orange', 'adding a little more water', 'letting it bleed', 'blotting the edges', 'almost dry'];
  var loaded = false, skipped = false, p = 0, phase = 'build', t0 = performance.now(), ft0 = 0;
  var DUR = 3900;

  function markLoaded() { loaded = true; }
  if (document.readyState === 'complete') markLoaded(); else window.addEventListener('load', markLoaded);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(markLoaded, 50); });
  setTimeout(markLoaded, 7000); // never get stuck

  skipBtn.addEventListener('click', function () { skipped = true; });

  function pad(n) { return ('00' + n).slice(-3); }

  function draw(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#F4EEE3';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'multiply';
    var base = Math.sqrt(w * h);

    var i, b, q, wob;
    for (i = 0; i < blooms.length; i++) {
      b = blooms[i];
      q = VL.clamp((p - b.s) / (b.e - b.s), 0, 1);
      if (q <= 0) continue;
      wob = Math.sin(now / 900 + i * 2) * 4;
      b.wash.draw(ctx, b.x * w + wob, b.y * h + Math.cos(now / 1100 + i) * 4, b.r * base * (0.1 + 0.9 * VL.easeOut(q)), 1, now / 14000 * (i % 2 ? 1 : -1));
    }

    if (phase === 'finale') {
      ctx.globalCompositeOperation = 'source-over';
      var ft = VL.clamp((now - ft0) / 1250, 0, 1);
      var far = Math.hypot(w, h) * 0.95;
      flood.draw(ctx, w / 2, h / 2, far * (0.05 + 0.95 * VL.easeOut(ft)), 1);
      if (ft > 0.7) { // make sure the corners are covered
        ctx.globalAlpha = (ft - 0.7) / 0.3;
        ctx.fillStyle = '#B5451B';
        ctx.fillRect(0, 0, w, h);
      }
    }
  }

  function leave() {
    phase = 'leaving';
    root.classList.add('leaving');
    VL.sess('vl_seen', '1');
    setTimeout(function () { VL.ready(); }, 250);
    setTimeout(function () { root.remove(); VL.ready(); }, 1250);
  }

  function loop(now) {
    if (phase === 'build') {
      var t = (now - t0) / (skipped ? 500 : DUR);
      var target = VL.clamp(t, 0, 1);
      // gentle, uneven pace so it feels like real loading
      target = target + 0.035 * Math.sin(target * 15) * (1 - target);
      var cap = loaded ? 1 : 0.9;
      p = Math.max(p, Math.min(target, cap));
      if (skipped) p = Math.min(1, p + 0.04);
      numEl.textContent = pad(Math.floor(p * 100));
      capEl.textContent = captions[Math.min(captions.length - 1, Math.floor(p * captions.length))];
      if (p >= 0.999 && loaded) {
        p = 1;
        numEl.textContent = '100';
        phase = 'finale'; ft0 = now;
        root.classList.add('finale');
        setTimeout(leave, skipped ? 500 : 2100);
      }
    }
    draw(now);
    if (phase !== 'leaving' || root.parentNode) requestAnimationFrame(loop);
  }

  if (VL.reduce) { // reduced motion: no animation, just continue
    VL.sess('vl_seen', '1');
    root.remove();
    VL.ready();
    return;
  }
  requestAnimationFrame(loop);
  setTimeout(function () { if (root.parentNode) { root.remove(); VL.ready(); } }, 15000); // safety net
})();
