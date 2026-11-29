/* Cartes vidéo en orbite autour de Mia (inspiré de ORBIT_CARDS du studio) */
{
  const stage = document.getElementById("orbit");
  if (stage) {
    const cards = [...stage.querySelectorAll(".vcard")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let paused = false, ang = 0, last = 0;
    stage.addEventListener("pointerenter", () => (paused = true));
    stage.addEventListener("pointerleave", () => (paused = false));
    const place = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!paused && !calm) ang += dt * 0.45;
      const W = stage.clientWidth, H = stage.clientHeight;
      const cw = cards[0] ? cards[0].offsetWidth : 100;
      const rx = Math.max(60, Math.min(W / 2 - cw * 0.6, 380)), ry = Math.min(H * 0.11, 64);
      cards.forEach((c, i) => {
        const a = ang + (i * Math.PI * 2) / cards.length;
        const depth = (Math.sin(a) + 1) / 2;
        const x = Math.cos(a) * rx, y = Math.sin(a) * ry + H * 0.14;
        const s = 0.62 + depth * 0.48;
        c.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)}) rotateY(${(-Math.cos(a) * 18).toFixed(1)}deg)`;
        c.style.zIndex = depth > 0.5 ? 30 : 5;
        c.style.opacity = (0.45 + depth * 0.55).toFixed(2);
        c.style.filter = depth < 0.35 ? `blur(${((0.35 - depth) * 5).toFixed(1)}px)` : "none";
        c.classList.toggle("front", depth > 0.8);
      });
    };
    const loop = (now) => { if (!document.hidden) place(now); requestAnimationFrame(loop); };
    if (calm) place(0); else requestAnimationFrame(loop);
    window.addEventListener("resize", () => place(performance.now()));
  }
}

/* Mia bouge les yeux : regard qui se déplace et clignement */
{
  const eyes = document.querySelectorAll("#miaEyes .eye");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (eyes.length && !calm) {
    const spots = [[0, 0], [-12, -4], [12, -4], [-8, 6], [10, 5], [0, -8], [0, 0]];
    let gx = 0, gy = 0, tx = 0, ty = 0, next = 0, blinkAt = 2.5, k = 0;
    const tick = (now) => {
      const t = now / 1000;
      if (t > next) { k = (k + 1) % spots.length; [tx, ty] = spots[k]; next = t + 1.2 + Math.random() * 1.6; }
      gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
      let b = 1;
      if (t > blinkAt) { const p = (t - blinkAt) / 0.16; if (p >= 1) blinkAt = t + 2.5 + Math.random() * 2.5; else b = 1 - Math.sin(p * Math.PI) * 0.92; }
      eyes.forEach((e) => {
        const x = +e.dataset.x;
        e.firstElementChild.setAttribute("transform", `translate(${(x + gx).toFixed(1)},${(248 + gy).toFixed(1)}) scale(1,${b.toFixed(3)})`);
      });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}
