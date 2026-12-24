/* ============================================================
   Espacio de nombres global de la aplicación.
   Cada archivo registra su módulo en una de estas capas:
     core       → infraestructura (DOM, estado, router, tema)
     domain     → lógica de negocio (especies, geografía)
     components → piezas de interfaz reutilizables
     views      → pantallas completas
     games      → minijuegos
   ============================================================ */
(function (G) {
  "use strict";
  window.Guatini = G || { core: {}, domain: {}, components: {}, views: {}, games: {} };
})(window.Guatini);
