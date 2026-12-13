/* ============================================================
   Vista: página no encontrada (404 del router por hash).
   ============================================================ */
(function (G) {
  "use strict";

  const { app, esc } = G.core.dom;

  function vistaNoEncontrada() {
    G.core.state.vista = "404";
    const ti = G.core.i18n.t;
    document.title = "Guatiní — Página no encontrada";

    app().innerHTML = `
      <div class="panel" style="max-width:640px;margin:2rem auto;text-align:center">
        <div style="font-size:2.6rem;line-height:1" aria-hidden="true">🧭</div>
        <h1 style="margin-top:.6rem">${esc(ti("pageNotFound"))}</h1>
        <p>${esc(ti("pageNotFoundText"))}</p>
        <p>
          <a class="btn prim" href="#/">${esc(ti("backHome"))}</a>
          <a class="btn sec" href="#/aves">${esc(ti("allBirdsLink"))}</a>
        </p>
        <p class="creditos">${esc(ti("oldLinkHint"))}</p>
      </div>`;
  }

  G.views.noEncontrada = vistaNoEncontrada;
})(window.Guatini);
