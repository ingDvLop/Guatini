/* ============================================================
   Componente: carga segura de imágenes.
   Sustituye a los atributos inline onload/onerror (bloqueados
   por una CSP estricta) por listeners globales:
     - añade .ok cuando la imagen termina de cargar;
     - usa data-fallback si la miniatura falla.
   ============================================================ */
(function (G) {
  "use strict";

  let instalado = false;

  function esImagen(nodo) {
    return !!nodo && nodo.tagName === "IMG";
  }

  function init() {
    if (instalado) return;
    instalado = true;

    // load y error no burbujean: se escuchan en fase de captura.
    document.addEventListener("load", e => {
      if (esImagen(e.target)) e.target.classList.add("ok");
    }, true);

    document.addEventListener("error", e => {
      const img = e.target;
      if (!esImagen(img)) return;
      const respaldo = img.dataset.fallback;
      if (respaldo && img.dataset.fallbackAplicado !== "1") {
        img.dataset.fallbackAplicado = "1";
        img.src = respaldo;
        return;
      }
      // Sin respaldo (p. ej. una foto externa caída): se marca para que la
      // tarjeta deje de mostrar el brillo de carga.
      img.classList.add("rota");
    }, true);
  }

  G.components.imagenes = { init };
})(window.Guatini);
