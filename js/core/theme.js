/* ============================================================
   Tema claro/oscuro.
   El <head> aplica el tema guardado antes del primer render para
   evitar destellos; este módulo gestiona el botón y la persistencia.
   ============================================================ */
(function (G) {
  "use strict";

  const { $ } = G.core.dom;
  const { getTema, setTema } = G.core.storage;

  let boton = null;

  function pintarIcono() {
    if (!boton) return;
    boton.textContent = document.documentElement.dataset.tema === "oscuro" ? "☀️" : "🌙";
  }

  function alternar() {
    const nuevo = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
    document.documentElement.dataset.tema = nuevo;
    setTema(nuevo);
    pintarIcono();
  }

  function init() {
    if (!document.documentElement.dataset.tema) {
      document.documentElement.dataset.tema = getTema();
    }
    boton = $("#btn-tema");
    if (!boton) return;
    boton.addEventListener("click", alternar);
    pintarIcono();
  }

  G.core.theme = { init };
})(window.Guatini);
