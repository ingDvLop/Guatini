/* ============================================================
   Componente: confeti de celebración (canvas temporal).
   ============================================================ */
(function (G) {
  "use strict";

  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const c = document.createElement("canvas");
    c.className = "confeti";
    c.width = innerWidth;
    c.height = innerHeight;
    document.body.appendChild(c);

    const ctx = c.getContext("2d");
    const colores = ["#0f4281", "#bd1522", "#f4b400", "#2e7d32", "#ffffff"];
    const piezas = Array.from({ length: 130 }, () => ({
      x: Math.random() * c.width,
      y: -20 - Math.random() * c.height * .6,
      w: 5 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vx: -1.5 + Math.random() * 3,
      vy: 2.5 + Math.random() * 3,
      rot: Math.random() * Math.PI,
      vr: -.12 + Math.random() * .24,
      color: colores[Math.floor(Math.random() * colores.length)],
    }));

    const inicio = performance.now();
    (function frame() {
      const t = performance.now() - inicio;
      ctx.clearRect(0, 0, c.width, c.height);
      piezas.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += .05;
        p.rot += p.vr;
        if (p.y > c.height + 30) {
          p.y = -20;
          p.vy = 2 + Math.random() * 2;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (t < 3800 && document.body.contains(c)) requestAnimationFrame(frame);
      else c.remove();
    })();
  }

  G.components.confetti = confetti;
})(window.Guatini);
