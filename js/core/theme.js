/* ============================================================
   Tema claro/oscuro.
   El <head> aplica el tema guardado antes del primer render para
   evitar destellos; el selector de tema vive en el panel de ajustes
   (lo conecta i18n.js) y aquí solo se garantiza el valor inicial.
   ============================================================ */
(function (G) {
  "use strict";

  function init() {
    if (!document.documentElement.dataset.tema) {
      document.documentElement.dataset.tema = G.core.storage.getTema();
    }
  }

  G.core.theme = { init };
})(window.Guatini);
