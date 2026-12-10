/* ==========================================================================
   WATERCOLOR ENGINE
   - Wash:  an organic, layered pigment blob (used for backgrounds, loader, cards)
   - Trail: the cursor brush. Pigment is stamped along your path, bleeds outward,
            pools where the brush rests, and slowly disperses like ink in water.
   No dependencies. Everything is drawn on <canvas>.
   ========================================================================== */
(function () {
  var VL = (window.VL = window.VL || {});

  /* ---------- helpers ---------- */
  function rng(seed) {
    var s = (seed >>> 0) || 1;
    return function () {
      s = (s + 0x6d2b79f5) | 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function gauss(r) {
    var u = 0, v = 0;
    while (!u) u = r();
    while (!v) v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOut(t) { return 1 - Math.pow(1 - clamp(t, 0, 1), 3); }
  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function shade(hex, amt) { // amt -1..1, darken/lighten
    var c = hexToRgb(hex);
    return 'rgb(' + c.map(function (v) {
      return Math.round(clamp(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt, 0, 255));
    }).join(',') + ')';
  }

  /* ---------- polygon deformation (builds a hand-painted looking blob) ---------- */
  function basePoly(r, n) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2, k = 1 + (r() - 0.5) * 0.35;
      pts.push([Math.cos(a) * k, Math.sin(a) * k]);
    }
    return pts;
  }
  function deform(pts, r, depth, variance) {
    var out = pts;
    for (var d = 0; d < depth; d++) {
      var next = [];
      for (var i = 0; i < out.length; i++) {
        var a = out[i], b = out[(i + 1) % out.length];
        next.push(a);
        var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
        var off = gauss(r) * variance * len;
        next.push([(a[0] + b[0]) / 2 + (-dy / len) * off, (a[1] + b[1]) / 2 + (dx / len) * off]);
      }
      out = next;
      variance *= 0.58; // big lobes first, finer wobble after
    }
    return out;
  }

  /* ---------- Wash ---------- */
  function Wash(color, seed, opts) {
    opts = opts || {};
    var r = rng(seed || 1);
    var layers = opts.layers || 22;
    var v = opts.variance || 0.34;
    var master = deform(basePoly(r, 11), r, 4, v * 1.5);
    this.layers = [];
    this.scales = [];
    for (var i = 0; i < layers; i++) {
      this.layers.push(deform(master, r, 2, v * 0.35));
      this.scales.push(0.78 + r() * 0.22); // layers stop at different radii, so the edge feathers
    }
    this.color = color;
    this.alpha = opts.alpha || 0.05;
    this.edge = opts.edge === undefined ? 0.04 : opts.edge;
    this.edgeColor = shade(color, -0.25);
  }
  // trace a closed, smoothed path through the points (no spiky corners)
  function smoothPath(ctx, L) {
    var n = L.length, last = L[n - 1];
    ctx.beginPath();
    ctx.moveTo((last[0] + L[0][0]) / 2, (last[1] + L[0][1]) / 2);
    for (var j = 0; j < n; j++) {
      var p = L[j], q = L[(j + 1) % n];
      ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    ctx.closePath();
  }
  // Draw at (x,y) with the given radius. alpha is a 0..1 multiplier.
  Wash.prototype.draw = function (ctx, x, y, radius, alpha, rot) {
    if (radius < 0.5) return;
    var a = alpha === undefined ? 1 : alpha;
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha * a;
    var i, k;
    for (i = 0; i < this.layers.length; i++) {
      k = radius * this.scales[i];
      ctx.save(); ctx.scale(k, k);
      smoothPath(ctx, this.layers[i]);
      ctx.fill();
      ctx.restore();
    }
    if (this.edge) { // pigment collects at the wet edge
      ctx.strokeStyle = this.edgeColor;
      ctx.globalAlpha = this.edge * a;
      for (i = 0; i < this.layers.length; i += 3) {
        k = radius * this.scales[i];
        ctx.save(); ctx.scale(k, k);
        ctx.lineWidth = 1.4 / k;
        smoothPath(ctx, this.layers[i]);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
  };

  /* ---------- sprites for the brush (a Wash pre-rendered to a tiny canvas) ---------- */
  function makeSprite(color, seed, shadeAmt) {
    var S = 128, c = document.createElement('canvas');
    c.width = c.height = S;
    var g = c.getContext('2d');
    var w = new Wash(shadeAmt ? shade(color, shadeAmt) : color, seed, { layers: 18, alpha: 0.06, variance: 0.3, edge: 0.07 });
    w.draw(g, S / 2, S / 2, S * 0.4, 1);
    // granulation: pigment settling into the paper's tooth
    var r = rng(seed * 7 + 3);
    g.globalCompositeOperation = 'destination-out';
    for (var i = 0; i < 160; i++) {
      g.globalAlpha = 0.1 + r() * 0.25;
      g.beginPath();
      g.arc(r() * S, r() * S, 0.4 + r() * 1.1, 0, 6.283);
      g.fill();
    }
    return c;
  }

  /* ======================================================================
     TRAIL
     ====================================================================== */
  function Trail(opts) {
    opts = opts || {};
    var self = this;
    this.palette = opts.palette || ['#FF8161', '#FFC1A6', '#FFAD89', '#4AFFE5'];
    this.mode = 'mix';      // 'mix' drifts through the palette, or a hex colour
    this.parts = [];
    this.max = 950;
    this.last = null;
    this.speed = 0;
    this.radius = 20;
    this.mix = Math.random() * 4;
    this.lastMove = 0;
    this.lastPool = 0;
    this.inside = false;
    this.ripples = [];
    this.sprites = {};
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'trail-canvas';
    this.canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.resize = this.resize.bind(this);
    this.frame = this.frame.bind(this);
    this.resize();
    window.addEventListener('resize', this.resize);
    this.buildSprites();

    window.addEventListener('pointermove', function (e) { self.move(e.clientX, e.clientY, e.pointerType); }, { passive: true });
    window.addEventListener('pointerdown', function (e) { self.drop(e.clientX, e.clientY); }, { passive: true });
    document.addEventListener('pointerleave', function () { self.last = null; self.inside = false; });
    document.addEventListener('visibilitychange', function () { self.last = null; });
    this.raf = requestAnimationFrame(this.frame);
  }
  Trail.prototype.resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.dpr = dpr;
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.canvas.style.width = this.w + 'px';
    this.canvas.style.height = this.h + 'px';
  };
  Trail.prototype.buildSprites = function () {
    this.sprites = {};
    var self = this;
    this.palette.forEach(function (hex) {
      self.sprites[hex] = [0, 1, 2, 3].map(function (i) {
        return makeSprite(hex, hash(hex) + i * 31, [-0.12, 0, 0.1, -0.05][i]);
      });
    });
  };
  Trail.prototype.setPalette = function (list) { this.palette = list; this.buildSprites(); };
  Trail.prototype.setMode = function (mode) { this.mode = mode; };
  Trail.prototype.pickColor = function (offset) {
    if (this.mode !== 'mix') {
      if (!this.sprites[this.mode]) this.sprites[this.mode] = [0, 1, 2, 3].map(function (i, k) { return makeSprite(this.mode, hash(this.mode) + i * 31, [-0.12, 0, 0.1, -0.05][i]); }, this);
      return this.mode;
    }
    var n = this.palette.length;
    var m = (this.mix + (offset || 0) + n * 10) % n;
    var i = Math.floor(m), f = m - i;
    // pigments mingle: the next colour bleeds in as the stroke travels
    return this.palette[(Math.random() < f ? i + 1 : i) % n];
  };
  Trail.prototype.add = function (x, y, r, alpha, life, hex, grow) {
    var set = this.sprites[hex];
    if (!set) return;
    this.parts.push({
      x: x, y: y, r: r, a: alpha, age: 0, life: life,
      s: set[(Math.random() * set.length) | 0],
      rot: Math.random() * 6.283,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12 + 0.01,
      grow: grow
    });
    if (this.parts.length > this.max) this.parts.splice(0, this.parts.length - this.max);
  };
  Trail.prototype.move = function (x, y, type) {
    if (this.disabled) return;
    var now = performance.now();
    this.inside = true;
    if (this.last) {
      var dx = x - this.last.x, dy = y - this.last.y;
      var dist = Math.hypot(dx, dy);
      var dt = Math.max(1, now - this.last.t);
      var v = dist / dt; // px per ms
      this.speed = lerp(this.speed, v, 0.25);
      // slow = loaded brush pooling bigger, fast = thin dragged stroke
      var target = lerp(26, 9, clamp(this.speed / 1.8, 0, 1));
      this.radius = lerp(this.radius, target, 0.18);
      var step = Math.max(2.5, this.radius * 0.3);
      var n = Math.min(40, Math.floor(dist / step));
      var nx = -dy / (dist || 1), ny = dx / (dist || 1);
      var dry = clamp((this.speed - 0.7) / 1.2, 0, 1); // dry-brush streaking at speed
      for (var i = 1; i <= n; i++) {
        var t = i / n, px = this.last.x + dx * t, py = this.last.y + dy * t;
        this.mix += step * 0.0035;
        var hex = this.pickColor();
        this.add(px, py, this.radius * (0.9 + Math.random() * 0.25), 0.2, 3800 + Math.random() * 1600, hex, 0.75);
        // bristles
        if (Math.random() < 0.55) {
          var off = (Math.random() - 0.5) * this.radius * 1.5;
          this.add(px + nx * off, py + ny * off, this.radius * (0.2 + Math.random() * 0.14), 0.3 + dry * 0.3, 3000 + Math.random() * 1500, hex, 0.35);
        }
      }
      if (n > 0) { this.last = { x: x, y: y, t: now }; }
    } else {
      this.last = { x: x, y: y, t: now };
    }
    this.lastMove = now;
    this.pt = { x: x, y: y };
  };
  // a click lands a drop of paint and sends a ripple across the water
  Trail.prototype.drop = function (x, y) {
    if (this.disabled) return;
    var hex = this.pickColor();
    this.add(x, y, 34 + Math.random() * 12, 0.5, 5200, hex, 1.6);
    for (var i = 0; i < 5; i++) {
      var a = Math.random() * 6.283, d = 8 + Math.random() * 22;
      this.add(x + Math.cos(a) * d, y + Math.sin(a) * d, 8 + Math.random() * 12, 0.35, 4600, hex, 1.2);
    }
    this.ripples.push({ x: x, y: y, age: 0, life: 1300 });
    this.ripples.push({ x: x, y: y, age: -160, life: 1500 });
  };
  Trail.prototype.frame = function (now) {
    var self = this;
    var dt = Math.min(48, now - (this.t0 || now));
    this.t0 = now;
    var ctx = this.ctx, dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);

    // pigment pools where the brush rests
    if (this.pt && this.inside && !this.disabled) {
      var idle = now - this.lastMove;
      if (idle > 70 && idle < 1700 && now - this.lastPool > 70) {
        this.lastPool = now;
        this.add(this.pt.x, this.pt.y, this.radius * (0.8 + idle / 1400), 0.1, 4200, this.pickColor(), 1.0);
        this.speed *= 0.8;
      }
    }

    var P = this.parts, k = 0;
    for (var i = 0; i < P.length; i++) {
      var p = P[i];
      p.age += dt;
      var t = p.age / p.life;
      if (t >= 1) continue;
      P[k++] = p;
      p.x += p.vx; p.y += p.vy;
      var spread = 1 + p.grow * easeOut(t * 1.1);
      var fadeIn = clamp(p.age / 90, 0, 1);
      var fadeOut = t < 0.3 ? 1 : 1 - Math.pow((t - 0.3) / 0.7, 1.4);
      var a = p.a * fadeIn * fadeOut / (0.6 + spread * 0.4);
      var s = p.r * 2 * spread * 1.25;
      ctx.globalAlpha = a;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.drawImage(p.s, -s / 2, -s / 2, s, s);
      ctx.restore();
    }
    P.length = k;

    // water ripples
    ctx.globalAlpha = 1;
    for (var j = self.ripples.length - 1; j >= 0; j--) {
      var rp = self.ripples[j];
      rp.age += dt;
      if (rp.age < 0) continue;
      var rt = rp.age / rp.life;
      if (rt >= 1) { self.ripples.splice(j, 1); continue; }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, 8 + easeOut(rt) * 90, 0, 6.283);
      ctx.strokeStyle = 'rgba(90,40,20,' + (0.22 * (1 - rt)).toFixed(3) + ')';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    this.raf = requestAnimationFrame(this.frame);
  };
  Trail.prototype.destroy = function () {
    cancelAnimationFrame(this.raf);
    this.canvas.remove();
  };

  VL.rng = rng; VL.hash = hash; VL.clamp = clamp; VL.lerp = lerp; VL.easeOut = easeOut;
  VL.hexToRgb = hexToRgb; VL.shade = shade;
  VL.Wash = Wash; VL.Trail = Trail;
})();
