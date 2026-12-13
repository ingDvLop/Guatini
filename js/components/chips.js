/* ============================================================
   Componente: chip de atributo (con icono o color de estado).
   ============================================================ */
(function (G) {
  "use strict";

  const { esc } = G.core.dom;
  const { asset } = G.core.utils;

  function chipAtributo(nombre, icono, fondo) {
    if (!nombre) return "";
    if (fondo) {
      return `<span class="chip estado-chip" style="background:${fondo}">${esc(nombre)}</span>`;
    }
    return `<span class="chip">${icono ? `<img src="${esc(asset(icono))}" alt="">` : ""}${esc(nombre)}</span>`;
  }

  G.components.chipAtributo = chipAtributo;
})(window.Guatini);
