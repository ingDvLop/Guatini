/* ============================================================
   Utilidades DOM: selectores cortos y escapado de HTML.
   ============================================================ */
(function (G) {
  "use strict";

  const $ = (sel, cont = document) => cont.querySelector(sel);
  const $$ = (sel, cont = document) => [...cont.querySelectorAll(sel)];

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  G.core.dom = {
    $,
    $$,
    esc,
    app: () => document.getElementById("app"),
  };
})(window.Guatini);
