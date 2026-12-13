/* ============================================================
   Componente: visor ampliado de fotos (lightbox).
   ============================================================ */
(function (G) {
  "use strict";

  const { esc } = G.core.dom;
  const { asset } = G.core.utils;

  function abrir(sp, foto) {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    const pie = [foto.fecha, foto.autor, foto.licencia]
      .filter(Boolean)
      .map(esc)
      .join(" · ");
    lb.innerHTML = `<img src="${esc(asset(foto.ruta))}" alt="${esc(sp.nombre)}">
      <div class="lb-pie">${esc(sp.nombre)} — ${pie}</div>`;
    lb.addEventListener("click", () => lb.remove());
    document.body.appendChild(lb);
  }

  G.components.lightbox = { abrir };
})(window.Guatini);
