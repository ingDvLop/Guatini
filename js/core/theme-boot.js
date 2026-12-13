/* ============================================================
   Arranque del tema.
   Se carga en el <head>, antes de las hojas de estilo, para
   aplicar el tema guardado sin destello. Sustituye al script
   inline que impedía una CSP estricta.
   ============================================================ */
(function () {
  "use strict";

  let tema = "claro";
  try {
    const guardado = localStorage.getItem("guatini_tema");
    if (guardado === "oscuro" || guardado === "claro") tema = guardado;
  } catch (e) {
    /* almacenamiento bloqueado: se usa el tema claro */
  }

  document.documentElement.dataset.tema = tema;
})();
