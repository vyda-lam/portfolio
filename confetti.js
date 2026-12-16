/* Hover confetti: any element with data-fx="candy" or data-fx="bts" bursts tiny PNGs.
   Edit the file lists below to add or remove pieces. */
(function () {
  var SETS = {
    candy: (function () { var a = []; for (var i = 1; i <= 20; i++) a.push('candy-' + (i < 10 ? '0' : '') + i + '.png'); return a; })(),
    bts: ['bts-01.png', 'bts-02.png', 'bts-03.png', 'bts-04.png', 'bts-05.png', 'bts-06.png']
  };
  var COUNT = { candy: 26, bts: 18 };
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:9998';
  document.body.appendChild(layer);

  var cache = {};
  function preload(kind) { if (cache[kind]) return; cache[kind] = SETS[kind].map(function (f) { var i = new Image(); i.src = f; return i; }); }

  var live = [], running = false;
  function tick(t) {
    var dt = Math.min(0.033, (t - (tick.last || t)) / 1000); tick.last = t;
    live = live.filter(function (p) {
      p.age += dt;
      p.vy += 900 * dt; p.vx *= (1 - 1.2 * dt); p.vy *= (1 - 0.6 * dt);
      p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      var k = p.age / p.life, o = k < 0.65 ? 1 : Math.max(0, 1 - (k - 0.65) / 0.35);
      p.el.style.opacity = o;
      p.el.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px) rotate(' + p.r + 'deg)';
      if (k >= 1) { p.el.remove(); return false; }
      return true;
    });
    if (live.length) requestAnimationFrame(tick); else { running = false; tick.last = 0; }
  }

  function burst(host) {
    var kind = host.getAttribute('data-fx'); if (!SETS[kind]) return;
    var now = Date.now(); if (host._fxAt && now - host._fxAt < 900) return; host._fxAt = now;
    preload(kind);
    var b = host.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    for (var n = 0; n < COUNT[kind]; n++) {
      var file = SETS[kind][Math.floor(Math.random() * SETS[kind].length)];
      var el = document.createElement('img'); el.src = file; el.alt = ''; el.draggable = false;
      var w = (kind === 'bts' ? 9 : 22) + Math.random() * (kind === 'bts' ? 8 : 16);
      el.style.cssText = 'position:absolute;left:0;top:0;height:auto;width:' + w + 'px;will-change:transform,opacity';
      layer.appendChild(el);
      var ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15, sp = 180 + Math.random() * 320;
      live.push({ el: el, x: cx - w / 2 + (Math.random() - 0.5) * b.width * 0.6, y: cy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        r: Math.random() * 360, vr: (Math.random() - 0.5) * 540, age: 0, life: 1.4 + Math.random() * 0.8 });
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  var hosts = document.querySelectorAll('[data-fx]');
  Array.prototype.forEach.call(hosts, function (h) {
    h.addEventListener('pointerenter', function () { burst(h); });
    h.addEventListener('click', function () { burst(h); });          // phones: tap
    h.addEventListener('focus', function () { burst(h); });           // keyboard
  });
  if ('requestIdleCallback' in window) requestIdleCallback(function () { preload('candy'); preload('bts'); }); else setTimeout(function () { preload('candy'); preload('bts'); }, 1500);
})();
