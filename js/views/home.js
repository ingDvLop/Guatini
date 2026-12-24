/* ============================================================
   Vista: inicio (portada) y catálogo de aves con filtros.
   Misma vista para las rutas #/ (con portada) y #/aves (sin ella).
   Los filtros usan claves canónicas y se traducen con esp.filtros().
   ============================================================ */
(function (G) {
  "use strict";

  const { $, $$, esc, app } = G.core.dom;
  const { getSesion, removeSesion } = G.core.storage;
  const { icono: ico } = G.core.icons;
  const esp = G.domain.especies;
  const { cardAve } = G.components;
  const toast = G.components.toast;

  function vistaHome(hero) {
    G.core.state.vista = "inicio";

    const total = esp.todas().length;
    const ti = G.core.i18n.t;
    const categorias = esp.filtros().categorias || {};

    app().innerHTML = `
      ${hero ? `
      <section class="hero">
        <img class="hero-logo" src="ads/guatini_logo.png" alt="Guatiní">
        <div class="hero-text">
          <h1>${esc(ti("heroTitle"))}</h1>
          <p>${esc(ti("heroDescription"))}</p>
          <div class="hero-stats">
            <span class="stat"><b>${total}</b> ${esc(ti("species"))}</span>
            <span class="stat"><b>${esp.totalEndemicas()}</b> ${esc(ti("endemic"))}</span>
            <span class="stat"><b>${esp.totalFotos()}</b> ${esc(ti("photos"))}</span>
            <span class="stat"><b>${esp.totalSonidos()}</b> ${esc(ti("sounds"))}</span>
          </div>
          <div class="hero-acciones">
            <a class="btn" href="#/juegos">${ico("juegos")}<span>${esc(ti("playLearn"))}</span></a>
            <a class="btn sec" href="#/mapa">${ico("mapa")}<span>${esc(ti("viewMap"))}</span></a>
          </div>
        </div>
      </section>` : `
      <h1>${esc(ti("homeTitle"))}</h1>`}

      <div class="toolbar">
        <label class="filtro-campo filtro-buscar">
          <span class="filtro-ico" aria-hidden="true">${ico("buscar")}</span>
          <input type="search" id="buscar" maxlength="80" placeholder="${esc(ti("searchBirds"))}" aria-label="${esc(ti("searchBirds"))}">
        </label>
        ${esp.CATEGORIAS_FILTRO.map(cat => `
          <label class="filtro-campo">
            <span class="filtro-ico" aria-hidden="true" title="${esc(categorias[cat] || cat)}">${ico(cat)}</span>
            <select data-filtro="${esc(cat)}" aria-label="${esc(categorias[cat] || cat)}">
              <option value="">${esc(categorias[cat] || cat)}: ${esc(ti("all"))}</option>
              ${esp.opciones(cat).map(o => `<option value="${esc(o.clave)}">${esc(o.nombre)}</option>`).join("")}
            </select>
          </label>`).join("")}
      </div>
      <div class="resumen-filtros" id="resumen"></div>
      <div class="grid-aves" id="grid"></div>`;

    const input = $("#buscar");
    const selects = $$("[data-filtro]");
    const grid = $("#grid");
    const resumen = $("#resumen");

    function aplicar() {
      const filtros = {};
      selects.forEach(s => { if (s.value) filtros[s.dataset.filtro] = s.value; });
      const lista = esp.filtrar({ texto: input.value, filtros });

      grid.innerHTML = lista.length
        ? lista.map(cardAve).join("")
        : `<div class="empty">
             <span class="empty-ico" aria-hidden="true">${ico("sin-resultados")}</span>
             <p>${esc(ti("noBirds"))}</p>
             <button class="btn prim" id="btn-limpiar">${ico("limpiar-filtros")}<span>${esc(ti("clearFilters"))}</span></button>
           </div>`;

      const limpiar = () => {
        input.value = "";
        selects.forEach(s => { s.value = ""; });
        aplicar();
      };
      $("#btn-limpiar")?.addEventListener("click", () => { limpiar(); input.focus(); });

      const activos = (input.value ? 1 : 0) + selects.filter(s => s.value).length;
      resumen.innerHTML = `<span class="resumen-cuenta">${ico("aves")}<span>${esc(ti("showingCount", { n: lista.length, total }))}</span></span>
        ${activos ? `<button class="btn-mini" id="btn-clear">${ico("limpiar-filtros")}<span>${esc(ti("removeFilters"))}</span></button>` : ""}`;
      $("#btn-clear")?.addEventListener("click", () => {
        limpiar();
        toast(ti("filtersCleared"));
      });
    }

    input.addEventListener("input", aplicar);
    selects.forEach(s => s.addEventListener("change", aplicar));
    aplicar();

    // Búsqueda predefinida (llega desde otras vistas)
    const predef = getSesion("guatini_buscar");
    if (predef) {
      removeSesion("guatini_buscar");
      input.value = predef;
      aplicar();
    }
  }

  G.views.home = vistaHome;
})(window.Guatini);
