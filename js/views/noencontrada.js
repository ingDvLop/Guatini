/* ============================================================
   Vista: página no encontrada (404 del router por hash).
   ============================================================ */
(function (G) {
  "use strict";

  const { app, esc } = G.core.dom;
  const { icono } = G.core.icons;

  function vistaNoEncontrada() {
    G.core.state.vista = "404";
    const ti = G.core.i18n.t;
    document.title = `Guatiní — ${ti("pageNotFound")}`;

    app().innerHTML = `
      <div class="panel panel-404">
        <div class="icono-404" aria-hidden="true">${icono("brujula")}</div>
        <h1>${esc(ti("pageNotFound"))}</h1>
        <p>${esc(ti("pageNotFoundText"))}</p>
        <p class="acciones-404">
          <a class="btn prim" href="#/">${icono("atras")}<span>${esc(ti("backHome"))}</span></a>
          <a class="btn sec" href="#/aves">${icono("aves")}<span>${esc(ti("allBirdsLink"))}</span></a>
        </p>
        <p class="creditos">${esc(ti("oldLinkHint"))}</p>
      </div>`;
  }

  G.views.noEncontrada = vistaNoEncontrada;
})(window.Guatini);
