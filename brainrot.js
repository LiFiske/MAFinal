/* =========================================================================
   Pidgey Run — an ambient endless-runner for the "focus / brain-rot" panel.
   Pure canvas, no input: Pidgey auto-runs and auto-jumps over ice-cream cones,
   grabs coins, confetti drifts by. Just motion to rest your eyes on.
   window.BrainRot.start(canvas) / .stop()
   ========================================================================= */
(function () {
  "use strict";
  var cv, ctx, W = 0, H = 0, dpr = 1, raf = null, last = 0, s = null, roBound = false;

  var PALETTE = ["#36a76f", "#e2a73a", "#d64545", "#2b6cb0", "#b7338a", "#ffffff"];
  function pick() { return PALETTE[(Math.random() * PALETTE.length) | 0]; }

  function measure() {
    var r = cv.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(120, Math.round(r.width));
    H = Math.max(180, Math.round(r.height));
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function bodyR() { return Math.max(13, H * 0.05); }

  function init() {
    s = {
      t: 0, speed: 150, dist: 0, groundH: Math.max(26, H * 0.12),
      pidge: { x: W * 0.3, y: 0, vy: 0, onGround: true, leg: 0, wing: 0 },
      obstacles: [], coins: [], clouds: [], confetti: [], score: 0, groundX: 0
    };
    var i;
    for (i = 0; i < 4; i++) s.clouds.push({ x: Math.random() * W, y: 16 + Math.random() * (H * 0.35), sp: 0.25 + Math.random() * 0.3, r: 14 + Math.random() * 16 });
    for (i = 0; i < 22; i++) s.confetti.push({ x: Math.random() * W, y: Math.random() * H, sp: 0.2 + Math.random() * 0.6, c: pick(), sz: 3 + Math.random() * 4, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 5 });
    s.spawn = 0.8; s.coinT = 0.6;
  }

  function update(dt) {
    s.t += dt; s.dist += s.speed * dt;
    s.speed = 150 + Math.min(100, s.dist / 50);
    var groundY = H - s.groundH, p = s.pidge, baseY = groundY - bodyR();
    p.wing += dt * 9;
    if (p.onGround) { p.leg += dt * 11; p.y = baseY; }
    else { p.vy += 1500 * dt; p.y += p.vy * dt; if (p.y >= baseY) { p.y = baseY; p.vy = 0; p.onGround = true; } }

    s.groundX = (s.groundX - s.speed * dt) % 28;

    s.spawn -= dt;
    if (s.spawn <= 0) { s.obstacles.push({ x: W + 24, h: 20 + Math.random() * 16 }); s.spawn = 1.0 + Math.random() * 1.2; }
    s.coinT -= dt;
    if (s.coinT <= 0) { s.coins.push({ x: W + 24, y: groundY - 46 - Math.random() * 64, spin: 0, got: 0 }); s.coinT = 0.8 + Math.random() * 1.3; }

    s.obstacles.forEach(function (o) { o.x -= s.speed * dt; });
    s.obstacles = s.obstacles.filter(function (o) { return o.x > -30; });
    if (p.onGround) {
      for (var i = 0; i < s.obstacles.length; i++) { var d = s.obstacles[i].x - p.x; if (d > 4 && d < 78) { p.vy = -560; p.onGround = false; break; } }
    }
    s.coins.forEach(function (c) {
      c.x -= s.speed * dt; c.spin += dt * 6;
      if (!c.got && Math.abs(c.x - p.x) < 16 && Math.abs(c.y - p.y) < 36) { c.got = 0.001; s.score += 1; }
      if (c.got) c.got += dt * 3;
    });
    s.coins = s.coins.filter(function (c) { return c.x > -24 && c.got < 1; });
    s.clouds.forEach(function (cl) { cl.x -= s.speed * cl.sp * dt; if (cl.x < -40) { cl.x = W + 40; cl.y = 16 + Math.random() * (H * 0.35); } });
    s.confetti.forEach(function (f) { f.x -= s.speed * f.sp * dt; f.y += 12 * dt; f.rot += f.vr * dt; if (f.x < -12) f.x = W + 12; if (f.y > H) f.y = -12; });
  }

  function blob(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.2832); ctx.arc(x + r * 0.9, y + 3, r * 0.75, 0, 6.2832);
    ctx.arc(x - r * 0.9, y + 3, r * 0.7, 0, 6.2832); ctx.fill();
  }
  function cone(x, groundY, h) {
    var w = h * 0.62;
    ctx.fillStyle = "#e0a24e";
    ctx.beginPath(); ctx.moveTo(x, groundY - h); ctx.lineTo(x - w / 2, groundY); ctx.lineTo(x + w / 2, groundY); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.32, groundY - h * 0.35); ctx.lineTo(x + w * 0.32, groundY - h * 0.35);
    ctx.moveTo(x - w * 0.45, groundY - h * 0.1); ctx.lineTo(x + w * 0.45, groundY - h * 0.1);
    ctx.stroke();
  }
  function coin(c) {
    ctx.save(); ctx.translate(c.x, c.y);
    var a = 1 - (c.got || 0), sc = 1 + (c.got || 0) * 0.8;
    ctx.globalAlpha = a; ctx.scale(Math.cos(c.spin) * 0.6 + 0.6, 1); ctx.scale(sc, sc);
    ctx.fillStyle = "#f4c430"; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#ffe08a"; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, 6.2832); ctx.fill();
    ctx.restore(); ctx.globalAlpha = 1;
  }
  function drawPidge() {
    var p = s.pidge, r = bodyR(), x = p.x, y = p.y;
    var groundY = H - s.groundH;
    // shadow
    ctx.fillStyle = "rgba(0,0,0,.12)";
    var sw = r * (p.onGround ? 1.1 : 0.7);
    ctx.beginPath(); ctx.ellipse(x, groundY + 2, sw, r * 0.28, 0, 0, 6.2832); ctx.fill();
    // legs
    ctx.strokeStyle = "#e9933b"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    var sw1 = p.onGround ? Math.sin(p.leg) * r * 0.5 : r * 0.2;
    var sw2 = p.onGround ? Math.sin(p.leg + Math.PI) * r * 0.5 : -r * 0.2;
    ctx.beginPath(); ctx.moveTo(x - r * 0.2, y + r * 0.7); ctx.lineTo(x - r * 0.2 + sw1, y + r * 1.25); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + r * 0.2, y + r * 0.7); ctx.lineTo(x + r * 0.2 + sw2, y + r * 1.25); ctx.stroke();
    // body
    ctx.fillStyle = "#8b93a6"; ctx.beginPath(); ctx.ellipse(x, y, r * 1.15, r, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#9aa2b4"; ctx.beginPath(); ctx.ellipse(x - r * 0.1, y + r * 0.2, r * 0.8, r * 0.75, 0, 0, 6.2832); ctx.fill();
    // wing flap
    ctx.fillStyle = "#79818f";
    var wf = Math.sin(p.wing) * r * 0.35;
    ctx.beginPath(); ctx.ellipse(x + r * 0.15, y - r * 0.05, r * 0.55, r * 0.4 + Math.abs(wf) * 0.4, -0.5 + wf * 0.02, 0, 6.2832); ctx.fill();
    // head
    var hx = x + r * 0.95, hy = y - r * 0.85, hr = r * 0.72;
    ctx.fillStyle = "#99a1b3"; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 6.2832); ctx.fill();
    // scarf
    ctx.fillStyle = "#36a76f";
    ctx.beginPath(); ctx.ellipse(hx - hr * 0.2, hy + hr * 0.75, hr * 0.8, hr * 0.33, 0, 0, 6.2832); ctx.fill();
    ctx.fillRect(hx - hr * 0.9, hy + hr * 0.55, hr * 0.45, hr * 1.1); // dangling end
    // beak
    ctx.fillStyle = "#e9933b"; ctx.beginPath();
    ctx.moveTo(hx + hr * 0.8, hy); ctx.lineTo(hx + hr * 1.5, hy + hr * 0.12); ctx.lineTo(hx + hr * 0.8, hy + hr * 0.4); ctx.closePath(); ctx.fill();
    // eye
    ctx.fillStyle = "#20242e"; ctx.beginPath(); ctx.arc(hx + hr * 0.3, hy - hr * 0.1, hr * 0.17, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(hx + hr * 0.36, hy - hr * 0.16, hr * 0.06, 0, 6.2832); ctx.fill();
  }

  function draw() {
    var groundY = H - s.groundH;
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#d8eefb"); g.addColorStop(1, "#eaf7ef");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // confetti
    s.confetti.forEach(function (f) {
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
      ctx.globalAlpha = 0.55; ctx.fillStyle = f.c; ctx.fillRect(-f.sz / 2, -f.sz / 2, f.sz, f.sz * 0.6); ctx.restore();
    });
    ctx.globalAlpha = 1;
    // clouds
    ctx.fillStyle = "rgba(255,255,255,.9)";
    s.clouds.forEach(function (cl) { blob(cl.x, cl.y, cl.r); });
    // ground
    ctx.fillStyle = "#e7dcc3"; ctx.fillRect(0, groundY, W, s.groundH);
    ctx.fillStyle = "#d8c9a6"; ctx.fillRect(0, groundY, W, 4);
    ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 2;
    for (var gx = s.groundX; gx < W; gx += 28) { ctx.beginPath(); ctx.moveTo(gx, groundY + s.groundH * 0.5); ctx.lineTo(gx + 12, groundY + s.groundH * 0.5); ctx.stroke(); }
    // coins (behind pidge)
    s.coins.forEach(coin);
    // obstacles
    s.obstacles.forEach(function (o) { cone(o.x, groundY, o.h); });
    // pidge
    drawPidge();
    // score chip
    ctx.fillStyle = "rgba(22,26,36,.75)"; roundRect(8, 8, 62, 22, 8); ctx.fill();
    ctx.fillStyle = "#ffd166"; ctx.font = "600 12px 'IBM Plex Mono', monospace"; ctx.textBaseline = "middle";
    ctx.fillText("◆ " + s.score, 16, 20);
  }
  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function loop(ts) {
    if (!last) last = ts;
    var dt = Math.min(0.05, (ts - last) / 1000); last = ts;
    if (cv && cv.clientWidth > 0) {
      if (cv.clientWidth !== W || cv.clientHeight !== H) { measure(); if (s) { s.pidge.x = W * 0.3; s.groundH = Math.max(26, H * 0.12); } }
      update(dt); draw();
    }
    raf = requestAnimationFrame(loop);
  }

  window.BrainRot = {
    start: function (canvas) {
      if (raf && cv === canvas) return;              // already running on this canvas
      this.stop();
      cv = canvas; ctx = cv.getContext("2d");
      measure(); init(); last = 0;
      if (!roBound) { window.addEventListener("resize", function () { if (cv) measure(); }); roBound = true; }
      raf = requestAnimationFrame(loop);
    },
    stop: function () { if (raf) { cancelAnimationFrame(raf); raf = null; } }
  };
})();
