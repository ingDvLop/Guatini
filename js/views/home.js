/* ============================================================
   Vista: inicio (portada) y catálogo de aves con filtros.
   Misma vista para las rutas #/ (con portada) y #/aves (sin ella).
   ============================================================ */
(function (G) {
  "use strict";

  const { $, $$, esc, app } = G.core.dom;
  const { getSesion, removeSesion } = G.core.storage;
  const esp = G.domain.especies;
  const { cardAve } = G.components;
  const toast = G.components.toast;

  const CATEGORIAS = ["Conservación", "Habitat", "Dieta", "Endemismo", "Actividad", "Abundancia"];

  function vistaHome(hero) {
    G.core.state.vista = "inicio";

    const total = esp.todas().length;
    const ti = G.core.i18n.t;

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
          <a class="btn" href="#/juegos">🎮 ${esc(ti("playLearn"))}</a>
          <a class="btn sec" href="#/mapa">🗺 ${esc(ti("viewMap"))}</a>
        </div>
      </section>` : `
      <h1>${esc(ti("homeTitle"))}</h1>`}

      <div class="toolbar">
        <input type="search" id="buscar" maxlength="80" placeholder="${esc(ti("searchBirds"))}">
        ${CATEGORIAS.map(cat => `
          <select data-filtro="${cat}">
            <option value="">${esc(cat)}: ${esc(ti("all"))}</option>
            ${esp.filtros()[cat].map(o => `<option value="${esc(o.nombre)}">${esc(o.nombre)}</option>`).join("")}
          </select>`).join("")}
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
        : `<div class="empty">🕊 ${esc(ti("noBirds"))}<br>
           <button class="btn prim" id="btn-limpiar">${esc(ti("clearFilters"))}</button></div>`;

      const limpiar = () => {
        input.value = "";
        selects.forEach(s => { s.value = ""; });
        aplicar();
      };
      $("#btn-limpiar")?.addEventListener("click", () => { limpiar(); input.focus(); });

      const activos = (input.value ? 1 : 0) + selects.filter(s => s.value).length;
      resumen.innerHTML = `${lista.length} de ${total} ${esc(ti("species"))}
        ${activos ? `<button class="btn-mini" id="btn-clear">✕ ${esc(ti("removeFilters"))}</button>` : ""}`;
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
