/* ============================================================
   Vista: árbol taxonómico Orden › Familia › Género › Especie.
   ============================================================ */
(function (G) {
  "use strict";

  const { esc, app } = G.core.dom;
  const { norm } = G.core.utils;
  const { getSesion, removeSesion } = G.core.storage;
  const { icono } = G.core.icons;
  const esp = G.domain.especies;

  function vistaTaxonomia() {
    G.core.state.vista = "taxonomia";

    // Orden que debe aparecer abierto (lo fija el breadcrumb de una ficha)
    const abrir = getSesion("guatini_taxo_abrir");
    removeSesion("guatini_taxo_abrir");

    const ordenes = esp.arbolTaxonomico();
    const ti = G.core.i18n.t;
    const flecha = icono("chevron", { clase: "taxo-flecha" });

    let html = `<h1>${esc(ti("taxonomy"))}</h1>
      <p class="cientifico" style="margin-top:-.4rem">${esc(ti("taxonomyHint"))}</p>
      <div class="taxo">`;

    for (const orden of Object.keys(ordenes).sort()) {
      const familias = ordenes[orden];
      const totalOrden = Object.values(familias)
        .reduce((acc, familia) => acc + Object.values(familia).reduce((b, lista) => b + lista.length, 0), 0);
      const open = abrir && norm(orden) === norm(abrir) ? "open" : "";

      const etiquetaTotal = totalOrden === 1 ? ti("speciesOne") : ti("species");
      html += `<details class="revelar" ${open}><summary>${flecha}<span>${esc(orden)}</span> <span class="mini-chip">${totalOrden} ${esc(etiquetaTotal)}</span></summary><div class="taxo-cuerpo">`;

      for (const familia of Object.keys(familias).sort()) {
        const generos = familias[familia];
        html += `<div class="nivel2"><b>${esc(familia)}</b>`;
        for (const genero of Object.keys(generos).sort()) {
          html += `<div class="aves-links"><span>${esc(genero)}</span>`;
          for (const sp of generos[genero]) {
            html += `<a href="#/especie/${esc(sp.id)}">${esc(sp.nombre)}${sp.cientifico ? `<span class="i">${esc(sp.cientifico)}</span>` : ""}</a>`;
          }
          html += `</div>`;
        }
        html += `</div>`;
      }

      html += `</div></details>`;
    }

    app().innerHTML = html + `</div>`;
  }

  G.views.taxonomia = vistaTaxonomia;
})(window.Guatini);
