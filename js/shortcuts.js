/* ============================================================
   Atajos de teclado globales.
     Juegos:  1–4 responder · Enter continuar
     Ficha:   ← → navegar fotos
     Siempre: Esc cerrar visor ampliado
   ============================================================ */
(function (G) {
  "use strict";

  const { $ } = G.core.dom;
  const state = G.core.state;

  function init() {
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        $(".lightbox")?.remove();
        return;
      }

      if (state.vista === "juego") {
        if (/^[1-4]$/.test(e.key)) {
          const opcion = $(`.opcion[data-idx="${Number(e.key) - 1}"]:not(:disabled)`);
          if (opcion) opcion.click();
        } else if (e.key === "Enter") {
          const siguiente = $(".btn-siguiente");
          if (siguiente && siguiente.style.display !== "none") siguiente.click();
          else $("#btn-responder")?.click();
        }
      } else if (state.vista === "especie" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        G.views.especieCambiarFoto(e.key === "ArrowRight" ? 1 : -1);
      }
    });
  }

  G.shortcuts = { init };
})(window.Guatini);
