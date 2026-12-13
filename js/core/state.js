/* ============================================================
   Estado compartido de la interfaz.
   ============================================================ */
(function (G) {
  "use strict";

  G.core.state = {
    vista: "inicio",   // vista activa (para atajos de teclado)
    especie: null,     // especie abierta en la ficha
    fotoIdx: 0,        // foto seleccionada en la galería
  };
})(window.Guatini);
