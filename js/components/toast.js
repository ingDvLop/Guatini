/* ============================================================
   Componente: aviso flotante (toast).
   ============================================================ */
(function (G) {
  "use strict";

  const { $ } = G.core.dom;

  function toast(mensaje, tipo = "") {
    const contenedor = $("#toasts");
    if (!contenedor) return;
    const t = document.createElement("div");
    t.className = "toast " + tipo;
    // textContent: los avisos nunca interpretan HTML (defensa ante XSS).
    t.textContent = String(mensaje || "");
    contenedor.appendChild(t);
    setTimeout(() => {
      t.classList.add("fuera");
      setTimeout(() => t.remove(), 320);
    }, 2500);
  }

  G.components.toast = toast;
})(window.Guatini);
