/* ============================================================
   Vista: mapa global de distribución.
   Experiencia tipo mapcn: mapa interactivo con coropleta por
   provincia, buscador, filtros, indicadores, lista de especies
   sincronizada y popups con la información de cada avistamiento.
   ============================================================ */
(function (G) {
  "use strict";

  const { $, $$, esc, app } = G.core.dom;
  const { norm, thumb } = G.core.utils;
  const { icono } = G.core.icons;
  const esp = G.domain.especies;
  const geo = G.domain.geografia;
  const { mapa } = G.components;

  function vistaMapa() {
    G.core.state.vista = "mapa";

    const ti = G.core.i18n.t;
    const ico = icono;
    const todos = geo.avistamientosGlobales();
    const familias = [...new Set(esp.todas().map(e => e.taxonomia.familia).filter(Boolean))].sort();
    const provincias = geo.provincias();
    const presentes = new Set(todos.map(p => p.estado).filter(Boolean));
    // Solo los estados que aparecen en el mapa, en el orden de la lista de conservación.
    const estados = esp.opciones("conservacion").filter(o => presentes.has(o.clave));
    const idioma = G.core.i18n.idiomaActual();
    const todosLabel = ti("all").replace(/^./, c => c.toUpperCase());

    app().innerHTML = `
      <section class="mapa-vista">
        <header class="mapa-cabecera">
          <div class="mapa-titulos">
            <h1>${esc(ti("mapTitle"))}</h1>
            <p class="mapa-subtitulo">${esc(ti("mapHint"))}</p>
          </div>
          <div class="mapa-kpis">
            <div class="mapa-kpi">
              <span class="mapa-kpi-ico">${ico("fotos")}</span>
              <span class="mapa-kpi-datos"><strong id="kpi-avistamientos">0</strong><small>${esc(ti("mapSightingsStat"))}</small></span>
            </div>
            <div class="mapa-kpi">
              <span class="mapa-kpi-ico">${ico("ave")}</span>
              <span class="mapa-kpi-datos"><strong id="kpi-especies">0</strong><small>${esc(ti("mapSpeciesStat"))}</small></span>
            </div>
            <div class="mapa-kpi">
              <span class="mapa-kpi-ico">${ico("region")}</span>
              <span class="mapa-kpi-datos"><strong id="kpi-familias">0</strong><small>${esc(ti("mapFamiliesStat"))}</small></span>
            </div>
            <div class="mapa-kpi">
              <span class="mapa-kpi-ico">${ico("ubicacion")}</span>
              <span class="mapa-kpi-datos"><strong id="kpi-provincias">0</strong><small>${esc(ti("mapProvincesStat"))}</small></span>
            </div>
          </div>
        </header>

        <div class="mapa-layout">
          <div class="mapa-marco" id="mapa-marco">
            <div id="mapa-cont" class="mapa-cont"></div>
            <div class="mapa-leyenda-densidad" id="mapa-leyenda-densidad">
              <span class="mapa-leyenda-densidad-titulo">${ico("region")}<span>${esc(ti("mapDensityLegend"))}</span></span>
              <span class="mapa-leyenda-densidad-barra" aria-hidden="true"></span>
              <span class="mapa-leyenda-densidad-escala"><span>0</span><span id="mapa-densidad-max">0</span></span>
            </div>
            <span class="mapa-ayuda-provincia" id="mapa-ayuda-provincia">${ico("info")}<span>${esc(ti("mapProvinceClickHint"))}</span></span>
          </div>

          <aside class="mapa-lateral" aria-label="${esc(ti("mapSpeciesList"))}">
            <div class="mapa-filtros">
              <label class="mapa-buscar" for="map-buscar">
                <span class="mapa-buscar-ico">${ico("buscar")}</span>
                <input id="map-buscar" type="search" autocomplete="off" spellcheck="false"
                  placeholder="${esc(ti("mapSearch"))}" aria-label="${esc(ti("mapSearch"))}">
              </label>
              <div class="mapa-campos">
                <label class="mapa-campo" for="map-familia">
                  <span class="mapa-campo-etiqueta">${ico("region")}<span>${esc(ti("family"))}</span></span>
                  <span class="mapa-select-envoltura">
                    <select id="map-familia" aria-label="${esc(ti("family"))}">
                      <option value="">${esc(todosLabel)}</option>
                      ${familias.map(f => `<option value="${esc(f)}">${esc(f)}</option>`).join("")}
                    </select>
                    <span class="mapa-select-flecha" aria-hidden="true">${ico("abajo")}</span>
                  </span>
                </label>
                <label class="mapa-campo" for="map-estado">
                  <span class="mapa-campo-etiqueta">${ico("conservacion")}<span>${esc(ti("conservation"))}</span></span>
                  <span class="mapa-select-envoltura">
                    <select id="map-estado" aria-label="${esc(ti("conservation"))}">
                      <option value="">${esc(todosLabel)}</option>
                      ${estados.map(e => `<option value="${esc(e.clave)}">${esc(e.nombre)}</option>`).join("")}
                    </select>
                    <span class="mapa-select-flecha" aria-hidden="true">${ico("abajo")}</span>
                  </span>
                </label>
              </div>
              <div class="mapa-provincia-fila">
                <label class="mapa-campo mapa-campo-provincia" for="map-provincia">
                  <span class="mapa-campo-etiqueta">${ico("ubicacion")}<span>${esc(ti("mapProvince"))}</span></span>
                  <span class="mapa-select-envoltura">
                    <select id="map-provincia" aria-label="${esc(ti("mapSelectProvince"))}">
                      <option value="">${esc(ti("mapAllProvinces"))}</option>
                      ${provincias.map(pr => `<option value="${esc(pr)}">${esc(pr)}</option>`).join("")}
                    </select>
                    <span class="mapa-select-flecha" aria-hidden="true">${ico("abajo")}</span>
                  </span>
                </label>
                <button type="button" class="mapa-limpiar" id="map-limpiar" hidden>${ico("cerrar")}<span>${esc(ti("mapClearFilters"))}</span></button>
              </div>
              <div class="mapa-resumen" id="mapa-resumen" role="status" aria-live="polite"></div>
            </div>

            <div class="mapa-lista-cabecera">
              <h2>${esc(ti("mapSpeciesList"))}</h2>
              <span>${esc(ti("mapListHint"))}</span>
            </div>
            <div class="mapa-lista" id="mapa-lista"></div>

            <div class="mapa-leyenda">
              <span class="mapa-leyenda-titulo">${esc(ti("mapConservationLegend"))}</span>
              <div class="mapa-leyenda-items">
                ${estados.map(e => `<span class="mapa-leyenda-item"><span class="dot" style="background:${esp.colorEstado(e.clave)}"></span>${esc(e.nombre)}</span>`).join("")}
              </div>
            </div>
          </aside>
        </div>
      </section>`;

    let especieActiva = null;
    let ultimasEspecies = [];
    let mapaCtrl = null;

    function filtrosActivos() {
      return Boolean(
        $("#map-buscar").value.trim() ||
        $("#map-familia").value ||
        $("#map-estado").value ||
        $("#map-provincia").value
      );
    }

    function filtrar() {
      const q = norm($("#map-buscar").value);
      const familia = norm($("#map-familia").value);
      const estado = $("#map-estado").value;
      const provincia = $("#map-provincia").value;

      const base = todos.filter(p => {
        if (familia && norm(p.sp.taxonomia.familia) !== familia) return false;
        if (estado && p.estado !== estado) return false;
        if (q) {
          const texto = norm(`${p.sp.nombre} ${p.sp.cientifico || ""}`);
          if (!texto.includes(q)) return false;
        }
        return true;
      });
      const visibles = provincia ? base.filter(p => p.provincia === provincia) : base;
      return { base, visibles };
    }

    function filaEspecie(item) {
      const { sp, puntos } = item;
      const estado = puntos[0] ? puntos[0].estado : esp.estadoDe(sp);
      const color = estado ? esp.colorEstado(estado) : esp.COLOR_SIN_ESTADO;
      const estadoNombre = estado ? esp.nombreEstado(estado) : "";
      const foto = Array.isArray(sp.fotos) ? sp.fotos[0] : null;
      const miniatura = foto
        ? `<img src="${esc(thumb(foto.ruta))}" alt="" loading="lazy">`
        : `<span class="mapa-especie-sin-foto" aria-hidden="true">${ico("fotos")}</span>`;
      const activa = especieActiva === sp.id;
      return `<button type="button" class="mapa-especie-item${activa ? " activa" : ""}" data-especie-id="${esc(sp.id)}" aria-pressed="${activa ? "true" : "false"}">
        <span class="mapa-especie-thumb${foto ? "" : " sin-foto"}">${miniatura}</span>
        <span class="mapa-especie-texto">
          <span class="mapa-especie-nombre">${esc(sp.nombre)}</span>
          <span class="mapa-especie-cientifico">${esc(sp.cientifico || "")}</span>
        </span>
        <span class="mapa-especie-lado">
          <span class="mapa-especie-punto" style="background:${color}" title="${esc(estadoNombre)}" aria-hidden="true"></span>
          <span class="mapa-especie-cuenta">${puntos.length} ${esc(ti("sightings"))}</span>
        </span>
      </button>`;
    }

    function renderLista(especiesVisibles) {
      ultimasEspecies = especiesVisibles;
      const cont = $("#mapa-lista");
      if (!especiesVisibles.length) {
        cont.innerHTML = `<div class="mapa-vacio">
          ${ico("buscar")}
          <strong>${esc(ti("mapNoResults"))}</strong>
          <span>${esc(ti("mapNoResultsHint"))}</span>
          <button type="button" class="mapa-vacio-btn" data-mapa-limpiar>${esc(ti("mapClearFilters"))}</button>
        </div>`;
        return;
      }
      cont.innerHTML = especiesVisibles.map(filaEspecie).join("");
    }

    function marcarEspecieActiva(desplazar = false) {
      $$("#mapa-lista .mapa-especie-item").forEach(btn => {
        const activa = Number(btn.dataset.especieId) === especieActiva;
        btn.classList.toggle("activa", activa);
        btn.setAttribute("aria-pressed", activa ? "true" : "false");
        if (activa && desplazar && typeof btn.scrollIntoView === "function") {
          btn.scrollIntoView({ block: "nearest" });
        }
      });
    }

    function aplicarFiltros({ origen = "filtro" } = {}) {
      const { base, visibles } = filtrar();
      const conteos = {};
      for (const p of base) {
        if (!p.provincia) continue;
        conteos[p.provincia] = (conteos[p.provincia] || 0) + 1;
      }
      const maxConteo = Math.max(0, ...Object.values(conteos));

      const porEspecie = new Map();
      for (const p of visibles) {
        let item = porEspecie.get(p.sp.id);
        if (!item) {
          item = { sp: p.sp, puntos: [] };
          porEspecie.set(p.sp.id, item);
        }
        item.puntos.push(p);
      }
      const especiesVisibles = [...porEspecie.values()].sort((a, b) =>
        (b.puntos.length - a.puntos.length) || a.sp.nombre.localeCompare(b.sp.nombre, idioma)
      );
      if (especieActiva != null && !porEspecie.has(especieActiva)) especieActiva = null;

      const familiasPresentes = new Set(visibles.map(p => p.sp.taxonomia.familia).filter(Boolean));
      const provinciasPresentes = new Set(visibles.map(p => p.provincia).filter(Boolean));
      $("#kpi-avistamientos").textContent = String(visibles.length);
      $("#kpi-especies").textContent = String(especiesVisibles.length);
      $("#kpi-familias").textContent = String(familiasPresentes.size);
      $("#kpi-provincias").textContent = String(provinciasPresentes.size);
      $("#mapa-densidad-max").textContent = String(maxConteo);
      $("#mapa-resumen").textContent = ti("mapShowingCount", { n: visibles.length, m: especiesVisibles.length });
      $("#map-limpiar").hidden = !filtrosActivos();

      renderLista(especiesVisibles);

      if (mapaCtrl) {
        mapaCtrl.actualizar({
          puntos: visibles,
          provinciaActiva: $("#map-provincia").value || null,
          conteosProvincia: conteos,
        });
        if (origen === "provincia") {
          const provincia = $("#map-provincia").value;
          if (provincia) {
            mapaCtrl.irAProvincia(provincia);
          } else if (visibles.length && visibles.length < todos.length) {
            mapaCtrl.irAPuntos(visibles);
          } else {
            mapaCtrl.centrarEnCuba();
          }
        }
      }
    }

    function seleccionarEspecie(id) {
      const item = ultimasEspecies.find(e => e.sp.id === id);
      if (!item || !mapaCtrl) return;
      especieActiva = id;
      marcarEspecieActiva(true);
      mapaCtrl.irAPuntos(item.puntos, { maxZoom: 9.5 });
      mapaCtrl.verPunto(item.puntos[0]);
    }

    function limpiarFiltros() {
      $("#map-buscar").value = "";
      $("#map-familia").value = "";
      $("#map-estado").value = "";
      $("#map-provincia").value = "";
      especieActiva = null;
      if (mapaCtrl) {
        mapaCtrl.cerrarPopup();
        aplicarFiltros();
        mapaCtrl.centrarEnCuba();
      }
    }

    function alSeleccionarProvincia(nombre) {
      const sel = $("#map-provincia");
      if (!sel) return;
      sel.value = sel.value === nombre ? "" : nombre;
      aplicarFiltros({ origen: "mapa" });
    }

    function alSeleccionarPunto(p) {
      if (!p || !p.sp) return;
      especieActiva = p.sp.id;
      marcarEspecieActiva(true);
    }

    mapaCtrl = mapa.montar($("#mapa-cont"), {
      modo: "global",
      agrupar: true,
      alSeleccionarProvincia,
      alSeleccionarPunto,
      alFallar: () => {
        $("#mapa-marco")?.classList.add("mapa-sin-provincias");
      },
    });
    if (mapaCtrl.esFallback()) $("#mapa-marco")?.classList.add("mapa-sin-provincias");

    $("#map-buscar").addEventListener("input", () => aplicarFiltros());
    $("#map-familia").addEventListener("change", () => aplicarFiltros());
    $("#map-estado").addEventListener("change", () => aplicarFiltros());
    $("#map-provincia").addEventListener("change", () => aplicarFiltros({ origen: "provincia" }));
    $("#map-limpiar").addEventListener("click", limpiarFiltros);
    $("#mapa-lista").addEventListener("click", ev => {
      if (ev.target.closest("[data-mapa-limpiar]")) {
        limpiarFiltros();
        return;
      }
      const item = ev.target.closest(".mapa-especie-item");
      if (item) seleccionarEspecie(Number(item.dataset.especieId));
    });

    aplicarFiltros();
  }

  G.views.mapa = vistaMapa;
})(window.Guatini);
