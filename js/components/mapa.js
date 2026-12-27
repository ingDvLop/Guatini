/* ============================================================
   Componente: mapa de Cuba con MapLibre GL (estilo mapcn).
   Adaptación sin build de los patrones de mapcn (Map blank,
   MapGeoJSON, MapClusterLayer, MapMarker, MapPopup y MapControls):
   mapa vectorial local sin conexión, coropletas por provincia,
   marcadores agrupados, popups y controles flotantes.
   ============================================================ */
(function (G) {
  "use strict";

  const { esc } = G.core.dom;
  const { asset, thumb } = G.core.utils;
  const { icono } = G.core.icons;
  const geo = () => G.domain.geografia;
  const ti = () => G.core.i18n.t;

  const instancias = new Set();
  let escuchaRuta = false;

  function asegurarEscuchaRuta() {
    if (escuchaRuta) return;
    escuchaRuta = true;
    document.addEventListener("guatini:antes-de-vista", destruirTodos);
  }

  function destruirTodos() {
    [...instancias].forEach(ctrl => ctrl.destruir());
  }

  /* ---------- Mapa SVG básico (respaldo sin MapLibre) ---------- */

  /** Marcado del mapa SVG con los puntos [{ lon, lat, color, titulo }]. */
  function html(puntos = []) {
    const t = ti();
    const marcas = puntos.map((p, i) => {
      const pos = geo().porcentaje(p.lon, p.lat);
      const titulo = p.titulo || "";
      return `<button type="button" class="map-mark" data-i="${i}" title="${esc(titulo)}" aria-label="${esc(titulo)}"
        style="left:${pos.x}%; top:${pos.y}%; background:${esc(p.color || "#0f4281")}; animation-delay:${i * 14}ms"></button>`;
    }).join("");

    return `<div class="mapa-wrap"><div class="mapa-foto">
      <img src="${esc(asset(geo().MAPA.imagen))}" alt="${esc(t("mapAlt"))}">${marcas}
    </div></div>`;
  }

  /* ---------- Popup enriquecido ---------- */

  function tipoDeMedio(sp, m) {
    if (!sp || !m) return null;
    if (Array.isArray(sp.sonidos) && sp.sonidos.includes(m)) return "audio";
    if (Array.isArray(sp.videos) && sp.videos.includes(m)) return "video";
    if (Array.isArray(sp.fotos) && sp.fotos.includes(m)) return "foto";
    return null;
  }

  /**
   * Contenido del popup de un avistamiento.
   * Acepta (sp, punto, opciones), (punto, opciones) o (sp) por compatibilidad.
   */
  function popupHTML(sp, punto = null, opciones = {}) {
    if (sp && sp.sp) {
      if (punto && !punto.m && punto.lon === undefined && punto.lat === undefined) {
        opciones = punto;
      }
      punto = sp;
      sp = sp.sp;
    } else if (punto && !punto.m && punto.lon === undefined && punto.lat === undefined && !punto.sp) {
      opciones = punto;
      punto = null;
    }
    if (!sp) return "";
    const t = ti();
    const esp = G.domain.especies;
    const m = punto && punto.m ? punto.m : null;
    const estado = (punto && Object.prototype.hasOwnProperty.call(punto, "estado"))
      ? punto.estado : esp.estadoDe(sp);
    const fotos = Array.isArray(sp.fotos) ? sp.fotos : [];
    const foto = fotos[0];
    const imagen = foto
      ? `<img src="${esc(thumb(foto.ruta))}" alt="" loading="lazy">`
      : `<div class="popup-sin-foto" aria-hidden="true">${icono("fotos")}</div>`;

    const estadoHTML = estado
      ? `<div class="mapa-popup-estado"><span class="dot" style="background:${esp.colorEstado(estado)}"></span><span>${esc(esp.nombreEstado(estado))}</span></div>`
      : "";

    const tipo = tipoDeMedio(sp, m);
    const tipos = {
      foto: { icono: "fotos", texto: t("mapTypePhoto") },
      audio: { icono: "sonido", texto: t("mapTypeAudio") },
      video: { icono: "video", texto: t("mapTypeVideo") },
    };
    const tipoInfo = tipo ? tipos[tipo] : null;
    const fecha = m && m.fecha ? String(m.fecha) : "";
    const autor = m && m.autor ? String(m.autor) : "";
    const provincia = punto && punto.provincia ? String(punto.provincia) : "";
    const lat = punto && typeof punto.lat === "number" ? punto.lat
      : (m && typeof m.lat === "number" ? m.lat : null);
    const lon = punto && typeof punto.lon === "number" ? punto.lon
      : (m && typeof m.lon === "number" ? m.lon : null);

    const filas = [];
    if (tipoInfo || fecha) {
      filas.push(`<div class="mapa-popup-fila">
        <span class="mapa-popup-etiqueta">${tipoInfo ? `${icono(tipoInfo.icono)}<span>${esc(tipoInfo.texto)}</span>` : ""}</span>
        ${fecha ? `<span class="mapa-popup-valor">${icono("calendario")}<span>${esc(fecha)}</span></span>` : ""}
      </div>`);
    }
    if (autor) {
      filas.push(`<div class="mapa-popup-fila">
        <span class="mapa-popup-etiqueta">${icono("autor")}<span>${esc(t("authorLabel"))}</span></span>
        <span class="mapa-popup-valor">${esc(autor)}</span>
      </div>`);
    }
    if (provincia) {
      filas.push(`<div class="mapa-popup-fila">
        <span class="mapa-popup-etiqueta">${icono("ubicacion")}<span>${esc(t("mapProvince"))}</span></span>
        <span class="mapa-popup-valor">${esc(provincia)}</span>
      </div>`);
    }
    const coords = (lat != null && lon != null)
      ? `<div class="mapa-popup-coords">${esc(t("mapCoordinates"))}: ${esc(lat.toFixed(3))}, ${esc(lon.toFixed(3))}</div>`
      : "";
    const enlace = opciones.mostrarEnlace !== false && sp.id != null
      ? `<a class="mapa-popup-enlace" href="#/especie/${esc(sp.id)}">${esc(t("viewSheet"))}${icono("adelante")}</a>`
      : "";

    return `<article class="mapa-popup-card">
      <button type="button" class="mapa-popup-cerrar" data-mapa-cerrar aria-label="${esc(t("mapClose"))}" title="${esc(t("mapClose"))}">${icono("cerrar")}</button>
      <div class="mapa-popup-media">${imagen}</div>
      <div class="mapa-popup-cuerpo">
        <div class="mapa-popup-nombre">${esc(sp.nombre || "")}</div>
        <div class="mapa-popup-cient">${esc(sp.cientifico || "")}</div>
        ${estadoHTML}
        ${filas.length ? `<div class="mapa-popup-datos">${filas.join("")}</div>` : ""}
        ${coords}
        ${enlace}
      </div>
    </article>`;
  }

  /* ---------- Paleta del mapa (claro / oscuro) ---------- */

  function paleta(tema) {
    if (tema === "oscuro") {
      return {
        fondo: "#0b1728", vecinos: "#122236", vecinosBorde: "#1d334d", tierra: "#1a2c44",
        prov0: "#1a2c44", prov1: "#244a73", prov2: "#3d73ad",
        borde: "#33506f", bordeHover: "#5f95d1", bordeElegido: "#9bcbfa",
        hover: "#274766", elegida: "#2a537f", costa: "#5d83ab",
        cluster1: "#3d7fd1", cluster2: "#2e6bb8", cluster3: "#1f569e", clusterBorde: "#e8edf4",
        puntoBorde: "#f1f6fc",
      };
    }
    return {
      fondo: "#e7f1fa", vecinos: "#dbe8f4", vecinosBorde: "#bfd3e5", tierra: "#f8fafc",
      prov0: "#f2f7fc", prov1: "#c6def7", prov2: "#7fb3e6",
      borde: "#adc8e0", bordeHover: "#3b82d6", bordeElegido: "#14549e",
      hover: "#d7e9fb", elegida: "#9cc8f2", costa: "#7fa0c1",
      cluster1: "#3b82d6", cluster2: "#2563b8", cluster3: "#0f4281", clusterBorde: "#ffffff",
      puntoBorde: "#ffffff",
    };
  }

  function prepararProvincias() {
    const fuente = geo().GEO && geo().GEO.provincias;
    if (!fuente) return { type: "FeatureCollection", features: [] };
    return {
      type: "FeatureCollection",
      features: fuente.features.map((f, i) => ({
        type: "Feature",
        id: i + 1,
        properties: { id: i + 1, nombre: f.properties.nombre },
        geometry: f.geometry,
      })),
    };
  }

  function expresionesProvincia(pal, conteos) {
    const cuentas = conteos || {};
    const valores = Object.values(cuentas).filter(n => typeof n === "number" && isFinite(n));
    const max = Math.max(1, ...valores);
    const pares = Object.entries(cuentas).flatMap(([nombre, n]) => [nombre, Number(n) || 0]);
    const expresionConteo = pares.length ? ["match", ["get", "nombre"], ...pares, 0] : 0;
    const paradas = max === 1
      ? [0, pal.prov0, 1, pal.prov2]
      : [0, pal.prov0, max / 2, pal.prov1, max, pal.prov2];
    const base = ["interpolate", ["linear"], expresionConteo, ...paradas];
    const relleno = ["case",
      ["boolean", ["feature-state", "selected"], false], pal.elegida,
      ["boolean", ["feature-state", "hover"], false], pal.hover,
      base,
    ];
    const borde = ["case",
      ["boolean", ["feature-state", "selected"], false], pal.bordeElegido,
      ["boolean", ["feature-state", "hover"], false], pal.bordeHover,
      pal.borde,
    ];
    const ancho = ["case",
      ["boolean", ["feature-state", "selected"], false], 2.8,
      ["boolean", ["feature-state", "hover"], false], 1.6,
      0.75,
    ];
    return { relleno, borde, ancho };
  }

  /* ---------- Montaje interactivo ---------- */

  function montar(contenedor, opciones = {}) {
    asegurarEscuchaRuta();
    destruirTodos();

    const cfg = Object.assign({
      modo: "global",
      agrupar: true,
      controles: true,
      pantalla: true,
    }, opciones);
    const geoLocal = geo();
    const provinciasGeo = prepararProvincias();
    const idPorNombre = {};
    provinciasGeo.features.forEach(f => { idPorNombre[f.properties.nombre] = f.properties.id; });

    const temaInicial = document.documentElement.dataset.tema === "oscuro" ? "oscuro" : "claro";
    let puntos = Array.isArray(cfg.puntos) ? cfg.puntos.slice() : [];
    let provinciaActiva = cfg.provinciaActiva || null;
    let conteosProvincia = cfg.conteosProvincia || {};
    let temaActual = temaInicial;
    let fuenteActual = null;
    let oidMap = new Map();
    let map = null;
    let popup = null;
    let popupAbierto = null;
    let popupPendiente = null;
    let popupFallback = null;
    let etiquetas = new Map();
    let observerTema = null;
    let observerTam = null;
    let temporizadorCarga = null;
    let rafEtiquetas = 0;
    let provHoverId = null;
    let modoFallback = false;
    let cargado = false;
    let destruido = false;

    const raiz = document.createElement("div");
    raiz.className = "mapa-interactivo" + (cfg.modo === "especie" ? " mapa-interactivo-mini" : "");
    raiz.dataset.modo = cfg.modo;

    const botonPantalla = cfg.pantalla !== false && cfg.modo !== "especie"
      ? `<button type="button" class="mapa-control" data-mapa-accion="pantalla" aria-label="${esc(ti()("mapFullscreen"))}" title="${esc(ti()("mapFullscreen"))}">${icono("pantalla")}</button>`
      : "";
    const controlesHTML = cfg.controles !== false ? `<div class="mapa-controles" role="group" aria-label="${esc(ti()("mapTitle"))}">
      <button type="button" class="mapa-control" data-mapa-accion="acercar" aria-label="${esc(ti()("mapZoomIn"))}" title="${esc(ti()("mapZoomIn"))}">${icono("acercar")}</button>
      <button type="button" class="mapa-control" data-mapa-accion="alejar" aria-label="${esc(ti()("mapZoomOut"))}" title="${esc(ti()("mapZoomOut"))}">${icono("alejar")}</button>
      <button type="button" class="mapa-control" data-mapa-accion="centrar" aria-label="${esc(ti()("mapResetView"))}" title="${esc(ti()("mapResetView"))}">${icono("centrar")}</button>
      ${botonPantalla}
    </div>` : "";

    raiz.innerHTML = `
      <div class="mapa-lienzo" data-mapa-lienzo></div>
      <div class="mapa-cargando" data-mapa-cargando role="status" aria-live="polite">
        <span class="mapa-cargando-puntos" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>${esc(ti()("mapLoading"))}</span>
      </div>
      ${controlesHTML}
      <div class="mapa-credito">${esc(ti()("mapCredit"))}</div>
      <div class="mapa-tooltip" data-mapa-tooltip hidden></div>`;

    contenedor.innerHTML = "";
    contenedor.appendChild(raiz);

    const lienzo = raiz.querySelector("[data-mapa-lienzo]");
    const tooltip = raiz.querySelector("[data-mapa-tooltip]");

    /* ----- Fuente de avistamientos ----- */

    function construirFuente() {
      oidMap = new Map();
      const features = puntos.map((p, i) => {
        const oid = String(i);
        oidMap.set(oid, p);
        return {
          type: "Feature",
          properties: { oid, color: p.color || "#0f4281" },
          geometry: { type: "Point", coordinates: [p.lon, p.lat] },
        };
      });
      fuenteActual = { type: "FeatureCollection", features };
      return fuenteActual;
    }

    /* ----- Estilo y capas ----- */

    function construirEstilo(pal, fuente) {
      const expr = expresionesProvincia(pal, conteosProvincia);
      const capas = [
        { id: "fondo", type: "background", paint: { "background-color": pal.fondo } },
        {
          id: "vecinos-relleno", type: "fill", source: "vecinos",
          paint: { "fill-color": pal.vecinos },
        },
        {
          id: "vecinos-borde", type: "line", source: "vecinos",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: { "line-color": pal.vecinosBorde, "line-width": 0.5 },
        },
        {
          id: "cuba-relleno", type: "fill", source: "cuba",
          paint: { "fill-color": pal.tierra },
        },
        {
          id: "provincias-relleno", type: "fill", source: "provincias",
          paint: {
            "fill-color": expr.relleno,
            // El coropleto pesa en la vista general y se suaviza al acercarse.
            "fill-opacity": ["interpolate", ["linear"], ["zoom"], 7, 0.92, 10.5, 0.62],
          },
        },
        {
          id: "provincias-borde", type: "line", source: "provincias",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: { "line-color": expr.borde, "line-width": expr.ancho },
        },
        {
          id: "cuba-borde", type: "line", source: "cuba",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: { "line-color": pal.costa, "line-width": 1.2 },
        },
      ];
      if (cfg.agrupar) {
        capas.push({
          id: "grupos", type: "circle", source: "avistamientos",
          filter: ["has", "point_count"],
          paint: {
            "circle-color": ["step", ["get", "point_count"], pal.cluster1, 5, pal.cluster2, 12, pal.cluster3],
            "circle-radius": ["step", ["get", "point_count"], 18, 5, 23, 12, 29],
            "circle-stroke-color": pal.clusterBorde,
            "circle-stroke-width": 2.5,
            "circle-opacity": 0.96,
          },
        });
      }
      const capaPuntos = {
        id: "puntos", type: "circle", source: "avistamientos",
        paint: {
          "circle-color": ["get", "color"],
          "circle-radius": ["interpolate", ["linear"], ["zoom"], 4, 4.4, 8, 6.2, 12, 8.2],
          "circle-stroke-color": pal.puntoBorde,
          "circle-stroke-width": 2,
        },
      };
      if (cfg.agrupar) capaPuntos.filter = ["!", ["has", "point_count"]];
      capas.push(capaPuntos);
      const fuentes = {
        vecinos: { type: "geojson", data: geoLocal.GEO.vecinos || { type: "FeatureCollection", features: [] } },
        cuba: { type: "geojson", data: geoLocal.GEO.cuba },
        provincias: { type: "geojson", data: provinciasGeo, promoteId: "id" },
        avistamientos: Object.assign(
          { type: "geojson", data: fuente },
          cfg.agrupar ? { cluster: true, clusterMaxZoom: 11, clusterRadius: 46 } : {}
        ),
      };
      return { version: 8, sources: fuentes, layers: capas };
    }

    function capasPuntos() {
      return cfg.agrupar ? ["grupos", "puntos"] : ["puntos"];
    }

    function cambiarCursor(valor) {
      if (!map) return;
      try { map.getCanvas().style.cursor = valor; } catch (_) {}
    }

    function paddingMapa(base) {
      if (cfg.modo === "especie") return Math.max(12, base - 18);
      return raiz.clientWidth < 520 ? Math.max(14, base - 8) : base;
    }

    function boundsDePuntos(lista) {
      let oeste = Infinity, sur = Infinity, este = -Infinity, norte = -Infinity;
      for (const p of lista || []) {
        if (!p || typeof p.lon !== "number" || typeof p.lat !== "number") continue;
        oeste = Math.min(oeste, p.lon);
        este = Math.max(este, p.lon);
        sur = Math.min(sur, p.lat);
        norte = Math.max(norte, p.lat);
      }
      return isFinite(oeste) ? [[oeste, sur], [este, norte]] : null;
    }

    /* ----- Carga, tema y datos ----- */

    function ocultarCargando() {
      raiz.classList.add("mapa-listo");
    }

    function aplicarColorProvincias() {
      if (!map || !cargado) return;
      const expr = expresionesProvincia(paleta(temaActual), conteosProvincia);
      map.setPaintProperty("provincias-relleno", "fill-color", expr.relleno);
      map.setPaintProperty("provincias-borde", "line-color", expr.borde);
      map.setPaintProperty("provincias-borde", "line-width", expr.ancho);
    }

    function aplicarTema() {
      if (!map || !cargado) return;
      const pal = paleta(temaActual);
      map.setPaintProperty("fondo", "background-color", pal.fondo);
      map.setPaintProperty("vecinos-relleno", "fill-color", pal.vecinos);
      map.setPaintProperty("vecinos-borde", "line-color", pal.vecinosBorde);
      map.setPaintProperty("cuba-relleno", "fill-color", pal.tierra);
      map.setPaintProperty("cuba-borde", "line-color", pal.costa);
      aplicarColorProvincias();
      if (cfg.agrupar) {
        map.setPaintProperty("grupos", "circle-color",
          ["step", ["get", "point_count"], pal.cluster1, 5, pal.cluster2, 12, pal.cluster3]);
        map.setPaintProperty("grupos", "circle-stroke-color", pal.clusterBorde);
      }
      map.setPaintProperty("puntos", "circle-stroke-color", pal.puntoBorde);
    }

    function aplicarDatosFuente() {
      if (!map) return;
      const fuente = map.getSource("avistamientos");
      if (fuente) fuente.setData(fuenteActual);
      programarEtiquetas();
    }

    function aplicarEstadoProvincia() {
      if (!map || !cargado) return;
      for (const [nombre, id] of Object.entries(idPorNombre)) {
        try {
          map.setFeatureState({ source: "provincias", id }, { selected: nombre === provinciaActiva });
        } catch (_) {}
      }
    }

    function alCargarMapa() {
      if (destruido || !map) return;
      cargado = true;
      clearTimeout(temporizadorCarga);
      ocultarCargando();
      aplicarDatosFuente();
      aplicarTema();
      aplicarEstadoProvincia();
      if (cfg.modo === "especie" && puntos.length) {
        const bounds = boundsDePuntos(puntos);
        if (bounds) {
          map.fitBounds(bounds, { padding: paddingMapa(28), maxZoom: 9.5, duration: 0 });
        } else {
          centrarEnCuba(false);
        }
      } else {
        centrarEnCuba(false);
      }
      requestAnimationFrame(() => {
        if (!map || destruido) return;
        map.resize();
        sincronizarEtiquetas();
      });
      if (popupPendiente) {
        const p = popupPendiente;
        popupPendiente = null;
        abrirPopupPunto(p, { notificar: false });
      }
      if (typeof cfg.alCargar === "function") cfg.alCargar();
    }

    /* ----- Etiquetas de los grupos (los glifos no necesitan PBF) ----- */

    function programarEtiquetas() {
      if (!cfg.agrupar || modoFallback || rafEtiquetas || destruido) return;
      rafEtiquetas = requestAnimationFrame(() => {
        rafEtiquetas = 0;
        sincronizarEtiquetas();
      });
    }

    function sincronizarEtiquetas() {
      if (!map || !cargado || !cfg.agrupar || modoFallback || destruido) return;
      let features = [];
      try { features = map.querySourceFeatures("avistamientos"); } catch (_) { features = []; }
      const vistos = new Set();
      for (const f of features) {
        const props = f.properties;
        if (!props || props.cluster !== true || !f.geometry || !Array.isArray(f.geometry.coordinates)) continue;
        const id = props.cluster_id;
        const clave = id != null
          ? String(id)
          : `${props.point_count}|${f.geometry.coordinates[0].toFixed(3)}|${f.geometry.coordinates[1].toFixed(3)}`;
        if (vistos.has(clave)) continue;
        vistos.add(clave);
        let item = etiquetas.get(clave);
        if (!item) {
          const el = document.createElement("span");
          el.className = "mapa-cluster-etiqueta";
          el.setAttribute("aria-hidden", "true");
          const marker = new window.maplibregl.Marker({ element: el, anchor: "center" })
            .setLngLat(f.geometry.coordinates)
            .addTo(map);
          item = { el, marker };
          etiquetas.set(clave, item);
        } else {
          item.marker.setLngLat(f.geometry.coordinates);
        }
        const texto = String(props.point_count);
        if (item.el.textContent !== texto) item.el.textContent = texto;
      }
      for (const [clave, item] of [...etiquetas.entries()]) {
        if (!vistos.has(clave)) {
          try { item.marker.remove(); } catch (_) {}
          etiquetas.delete(clave);
        }
      }
    }

    /* ----- Tooltip y estados hover ----- */

    function mostrarTooltip(htmlContenido) {
      if (!tooltip) return;
      tooltip.innerHTML = htmlContenido;
      tooltip.hidden = false;
    }

    function ocultarTooltip() {
      if (!tooltip) return;
      tooltip.hidden = true;
      tooltip.innerHTML = "";
    }

    function posicionarTooltip(e) {
      if (!tooltip) return;
      const ancho = raiz.clientWidth || 0;
      const x = Math.max(72, Math.min(e.point.x, Math.max(72, ancho - 72)));
      tooltip.style.left = x + "px";
      tooltip.style.top = e.point.y + "px";
    }

    function limpiarHoverProvincia() {
      if (provHoverId != null && map && cargado) {
        try {
          map.setFeatureState({ source: "provincias", id: provHoverId }, { hover: false });
        } catch (_) {}
      }
      provHoverId = null;
    }

    function hoverProvincia(feature) {
      const id = Number(feature.properties.id);
      if (provHoverId === id) return;
      limpiarHoverProvincia();
      if (!map || !cargado) return;
      provHoverId = id;
      try { map.setFeatureState({ source: "provincias", id }, { hover: true }); } catch (_) {}
    }

    function limpiarHover() {
      limpiarHoverProvincia();
      cambiarCursor("");
      ocultarTooltip();
    }

    function alMoverMapa(e) {
      if (!map || !cargado || modoFallback) return;
      const capas = capasPuntos();
      const hitPunto = map.queryRenderedFeatures(e.point, { layers: capas })[0];
      if (hitPunto) {
        cambiarCursor("pointer");
        limpiarHoverProvincia();
        if (hitPunto.layer.id === "grupos") {
          mostrarTooltip(`<strong>${esc(String(hitPunto.properties.point_count))} ${esc(ti()("allSightings"))}</strong>`);
        } else {
          const p = oidMap.get(String(hitPunto.properties.oid));
          if (p) {
            const fecha = p.m && p.m.fecha ? String(p.m.fecha) : "";
            mostrarTooltip(`<strong>${esc(p.sp.nombre)}</strong>${fecha ? `<span>${esc(fecha)}</span>` : ""}`);
          }
        }
        posicionarTooltip(e);
        return;
      }
      const hitProv = map.queryRenderedFeatures(e.point, { layers: ["provincias-relleno"] })[0];
      if (hitProv) {
        const interactiva = cfg.modo === "global" && typeof cfg.alSeleccionarProvincia === "function";
        cambiarCursor(interactiva ? "pointer" : "");
        hoverProvincia(hitProv);
        const nombre = hitProv.properties.nombre;
        const cuenta = Number(conteosProvincia[nombre] || 0);
        mostrarTooltip(`<strong>${esc(nombre)}</strong>
          <span>${esc(String(cuenta))} ${esc(ti()("allSightings"))}</span>
          ${interactiva ? `<em>${esc(ti()("mapProvinceClickHint"))}</em>` : ""}`);
        posicionarTooltip(e);
        return;
      }
      limpiarHover();
    }

    /* ----- Popup MapLibre ----- */

    function abrirPopupPunto(p, { notificar = true } = {}) {
      if (!p || modoFallback) return;
      if (!map) return;
      if (!cargado) { popupPendiente = p; return; }
      if (!popup) {
        popup = new window.maplibregl.Popup({
          closeButton: false,
          closeOnClick: false,
          offset: 16,
          maxWidth: "none",
          className: "mapa-popup-maplibre",
        });
      }
      popup
        .setLngLat([p.lon, p.lat])
        .setHTML(popupHTML(p.sp, p, { mostrarEnlace: cfg.modo !== "especie" }))
        .addTo(map);
      popupAbierto = p;
      if (notificar && typeof cfg.alSeleccionarPunto === "function") cfg.alSeleccionarPunto(p);
    }

    function cerrarPopup() {
      if (popup) {
        try { popup.remove(); } catch (_) {}
      }
      popupAbierto = null;
      popupPendiente = null;
    }

    /* ----- Clics y zoom en grupos ----- */

    function expandirGrupo(feature) {
      const fuente = map && map.getSource("avistamientos");
      if (!fuente || typeof fuente.getClusterExpansionZoom !== "function") return;
      const id = feature.properties.cluster_id;
      const coords = feature.geometry.coordinates;
      Promise.resolve(fuente.getClusterExpansionZoom(id))
        .then(zoom => {
          if (!map || destruido) return;
          map.easeTo({ center: coords, zoom: Math.min(Number(zoom) + 0.2, 14), duration: 450 });
        })
        .catch(() => {});
    }

    function alClickMapa(e) {
      if (!map || !cargado || modoFallback) return;
      const hitPunto = map.queryRenderedFeatures(e.point, { layers: capasPuntos() })[0];
      if (hitPunto) {
        if (hitPunto.layer.id === "grupos") {
          expandirGrupo(hitPunto);
          return;
        }
        const p = oidMap.get(String(hitPunto.properties.oid));
        if (p) abrirPopupPunto(p);
        return;
      }
      const hitProv = map.queryRenderedFeatures(e.point, { layers: ["provincias-relleno"] })[0];
      if (hitProv) {
        if (cfg.modo === "global" && typeof cfg.alSeleccionarProvincia === "function") {
          cfg.alSeleccionarProvincia(hitProv.properties.nombre);
        } else {
          cerrarPopup();
        }
        return;
      }
      cerrarPopup();
    }

    /* ----- Controles y pantalla completa ----- */

    function centrarEnCuba(animar = true) {
      if (modoFallback || !map || !cargado) return;
      const b = geoLocal.bboxDeCuba();
      map.fitBounds([[b[0], b[1]], [b[2], b[3]]], {
        padding: paddingMapa(18),
        duration: animar ? 650 : 0,
      });
    }

    function irAProvincia(nombre) {
      if (modoFallback || !map || !cargado) return;
      const bb = geoLocal.bboxDeProvincia(nombre);
      if (!bb) { centrarEnCuba(); return; }
      map.fitBounds([[bb[0], bb[1]], [bb[2], bb[3]]], {
        padding: paddingMapa(46),
        maxZoom: 9,
        duration: 650,
      });
    }

    function irAPuntos(lista, opcionesFit = {}) {
      if (modoFallback || !map || !cargado) return;
      const bounds = boundsDePuntos(lista && lista.length ? lista : puntos);
      if (!bounds) return;
      const base = opcionesFit.padding != null
        ? opcionesFit.padding : (cfg.modo === "especie" ? 28 : 68);
      map.fitBounds(bounds, {
        padding: paddingMapa(base),
        maxZoom: opcionesFit.maxZoom || (cfg.modo === "especie" ? 10 : 11),
        duration: opcionesFit.duration != null ? opcionesFit.duration : 650,
      });
    }

    function alternarPantalla() {
      try {
        if (document.fullscreenElement === raiz) {
          if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        } else if (raiz.requestFullscreen) {
          raiz.requestFullscreen().catch(() => {});
        }
      } catch (_) {}
    }

    function alCambiarPantalla() {
      const activa = document.fullscreenElement === raiz;
      const btn = raiz.querySelector('[data-mapa-accion="pantalla"]');
      if (btn) {
        const etiqueta = activa ? ti()("mapExitFullscreen") : ti()("mapFullscreen");
        btn.setAttribute("aria-label", etiqueta);
        btn.title = etiqueta;
        btn.innerHTML = icono(activa ? "contraer" : "pantalla");
      }
      setTimeout(() => { if (map && !destruido) map.resize(); }, 60);
    }

    function alClickRaiz(ev) {
      const cerrar = ev.target.closest("[data-mapa-cerrar]");
      if (cerrar) {
        ev.preventDefault();
        if (modoFallback) cerrarPopupFallback();
        else cerrarPopup();
        return;
      }
      const control = ev.target.closest("[data-mapa-accion]");
      if (!control) return;
      ev.preventDefault();
      const accion = control.dataset.mapaAccion;
      if (accion === "acercar") { if (map) map.zoomIn({ duration: 220 }); }
      else if (accion === "alejar") { if (map) map.zoomOut({ duration: 220 }); }
      else if (accion === "centrar") centrarEnCuba();
      else if (accion === "pantalla") alternarPantalla();
    }

    function alKeyRaiz(ev) {
      if (ev.key !== "Escape") return;
      if (modoFallback) cerrarPopupFallback();
      else cerrarPopup();
    }

    raiz.addEventListener("click", alClickRaiz);
    raiz.addEventListener("keydown", alKeyRaiz);

    /* ----- Respaldo SVG si MapLibre no está disponible o falla ----- */

    function limpiarMapa() {
      if (popup) {
        try { popup.remove(); } catch (_) {}
        popup = null;
      }
      for (const item of etiquetas.values()) {
        try { item.marker.remove(); } catch (_) {}
      }
      etiquetas.clear();
      if (map) {
        const m = map;
        map = null;
        try { m.remove(); } catch (_) {}
      }
      cargado = false;
    }

    function renderFallback() {
      const cuerpo = raiz.querySelector("[data-mapa-fallback-cuerpo]");
      if (!cuerpo) return;
      cuerpo.innerHTML = html(puntos);
      popupFallback = null;
    }

    function cerrarPopupFallback() {
      if (popupFallback) popupFallback.remove();
      raiz.querySelector(".mapa-popup-fallback")?.remove();
      popupFallback = null;
    }

    function abrirPopupFallback(p) {
      cerrarPopupFallback();
      const foto = raiz.querySelector(".mapa-foto");
      if (!foto || !p) return;
      const pos = geoLocal.porcentaje(p.lon, p.lat);
      const anchoFoto = foto.clientWidth || 1;
      const altoFoto = foto.clientHeight || 1;
      const x = (pos.x / 100) * anchoFoto;
      const y = (pos.y / 100) * altoFoto;
      const el = document.createElement("div");
      el.className = "popup mapa-popup-fallback";
      el.innerHTML = popupHTML(p.sp, p, { mostrarEnlace: cfg.modo !== "especie" });
      foto.appendChild(el);
      const ancho = el.offsetWidth || 274;
      const alto = el.offsetHeight || 240;
      const medio = ancho / 2 + 6;
      el.style.left = Math.min(Math.max(x, medio), Math.max(medio, anchoFoto - medio)) + "px";
      if (y - 12 - alto >= 4) {
        el.style.top = y + "px";
      } else if (y + 12 + alto <= altoFoto - 4) {
        el.classList.add("mapa-popup-abajo");
        el.style.top = y + "px";
      } else {
        el.classList.add("mapa-popup-centrado");
        el.style.top = Math.max(4, Math.min(altoFoto - alto - 4, (altoFoto - alto) / 2)) + "px";
      }
      popupFallback = el;
      if (typeof cfg.alSeleccionarPunto === "function") cfg.alSeleccionarPunto(p);
    }

    function alClickFallback(ev) {
      const cerrar = ev.target.closest("[data-mapa-cerrar]");
      if (cerrar) {
        ev.preventDefault();
        ev.stopPropagation();
        cerrarPopupFallback();
        return;
      }
      const btn = ev.target.closest(".map-mark");
      if (!btn) return;
      ev.stopPropagation();
      const p = puntos[Number(btn.dataset.i)];
      if (p) abrirPopupFallback(p);
    }

    function iniciarFallback(motivo) {
      if (destruido || modoFallback) return;
      modoFallback = true;
      clearTimeout(temporizadorCarga);
      observerTema?.disconnect();
      observerTema = null;
      observerTam?.disconnect();
      observerTam = null;
      document.removeEventListener("fullscreenchange", alCambiarPantalla);
      limpiarMapa();
      raiz.classList.add("mapa-es-fallback", "mapa-listo");
      raiz.innerHTML = `<div class="mapa-fallback">
        <p class="mapa-fallback-aviso" role="status">${icono("info")}<span>${esc(ti()("mapFallbackNotice"))}</span></p>
        <div data-mapa-fallback-cuerpo></div>
      </div>`;
      const cuerpo = raiz.querySelector("[data-mapa-fallback-cuerpo]");
      cuerpo.addEventListener("click", alClickFallback);
      renderFallback();
      if (typeof cfg.alFallar === "function") cfg.alFallar(motivo || "error");
    }

    /* ----- Arranque de MapLibre ----- */

    function iniciarMapa() {
      const fuente = construirFuente();
      const estilo = construirEstilo(paleta(temaActual), fuente);
      const b = geoLocal.bboxDeCuba();
      const centro = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
      try {
        map = new window.maplibregl.Map({
          container: lienzo,
          style: estilo,
          center: centro,
          zoom: 5.3,
          minZoom: 4,
          maxZoom: 14,
          // Límite amplio: no debe forzar zoom al encajar Cuba en pantallas verticales.
          maxBounds: [[-100, 4], [-58, 40]],
          attributionControl: false,
          dragRotate: false,
          touchPitch: false,
          pitchWithRotate: false,
          renderWorldCopies: false,
          fadeDuration: 0,
          antialias: true,
        });
      } catch (_) {
        map = null;
        iniciarFallback("init");
        return;
      }

      map.on("load", alCargarMapa);
      map.on("error", () => { if (!cargado && !destruido) iniciarFallback("error"); });
      map.on("mousemove", alMoverMapa);
      map.on("click", alClickMapa);
      map.on("moveend", sincronizarEtiquetas);
      map.on("sourcedata", e => {
        if (e.sourceId === "avistamientos" && e.isSourceLoaded) programarEtiquetas();
      });
      map.on("idle", () => {
        ocultarCargando();
        sincronizarEtiquetas();
      });
      map.on("dragstart", limpiarHover);
      map.getCanvas().addEventListener("mouseleave", limpiarHover);

      temporizadorCarga = setTimeout(() => {
        if (!cargado && !destruido) iniciarFallback("timeout");
      }, 8000);

      observerTema = new MutationObserver(() => {
        const nuevo = document.documentElement.dataset.tema === "oscuro" ? "oscuro" : "claro";
        if (nuevo === temaActual) return;
        temaActual = nuevo;
        if (map && cargado) aplicarTema();
      });
      observerTema.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });

      if ("ResizeObserver" in window) {
        observerTam = new ResizeObserver(() => {
          if (map && !destruido) map.resize();
        });
        observerTam.observe(lienzo);
      }
      document.addEventListener("fullscreenchange", alCambiarPantalla);
    }

    /* ----- API pública del controlador ----- */

    function actualizar(datos) {
      if (destruido) return;
      const cfgDatos = Array.isArray(datos) ? { puntos: datos } : (datos || {});
      if (Array.isArray(cfgDatos.puntos)) puntos = cfgDatos.puntos.slice();
      if (Object.prototype.hasOwnProperty.call(cfgDatos, "provinciaActiva")) {
        provinciaActiva = cfgDatos.provinciaActiva || null;
      }
      if (Object.prototype.hasOwnProperty.call(cfgDatos, "conteosProvincia")) {
        conteosProvincia = cfgDatos.conteosProvincia || {};
      }
      construirFuente();
      if (modoFallback) { renderFallback(); return; }
      cerrarPopup();
      if (!map || !cargado) return;
      aplicarDatosFuente();
      aplicarEstadoProvincia();
      aplicarColorProvincias();
      programarEtiquetas();
    }

    function verPunto(p) {
      if (!p || destruido) return;
      if (modoFallback) { abrirPopupFallback(p); return; }
      abrirPopupPunto(p, { notificar: false });
    }

    function seleccionarProvincia(nombre) {
      provinciaActiva = nombre || null;
      if (cargado && !modoFallback) aplicarEstadoProvincia();
    }

    function destruir() {
      if (destruido) return;
      destruido = true;
      clearTimeout(temporizadorCarga);
      if (rafEtiquetas) cancelAnimationFrame(rafEtiquetas);
      observerTema?.disconnect();
      observerTam?.disconnect();
      observerTema = null;
      observerTam = null;
      document.removeEventListener("fullscreenchange", alCambiarPantalla);
      raiz.removeEventListener("click", alClickRaiz);
      raiz.removeEventListener("keydown", alKeyRaiz);
      popupFallback?.remove();
      limpiarMapa();
      raiz.remove();
      instancias.delete(controlador);
    }

    const controlador = {
      actualizar,
      irAPuntos,
      irAProvincia,
      centrarEnCuba,
      verPunto,
      cerrarPopup,
      seleccionarProvincia,
      esFallback: () => modoFallback,
      destruir,
    };
    instancias.add(controlador);

    if (!(window.maplibregl && window.maplibregl.Map && geoLocal.GEO)) {
      iniciarFallback("sin-maplibre");
    } else {
      iniciarMapa();
    }
    construirFuente();

    return controlador;
  }

  G.components.mapa = { html, popupHTML, montar, destruir: destruirTodos };
})(window.Guatini);
