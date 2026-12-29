/* ============================================================
   Vista: ficha de una especie (galería, datos, audio, vídeo, mapa).
   Acepta medios locales y enlaces externos (YouTube, Vimeo, MP4…).
   ============================================================ */
(function (G) {
  "use strict";

  const { $, $$, esc, app } = G.core.dom;
  const { asset, thumb, esExterna, infoVideo, posterVideo } = G.core.utils;
  const { icono: ico } = G.core.icons;
  const esp = G.domain.especies;
  const geo = G.domain.geografia;
  const { seccionCaracteristicas, creditos, player, mapa, lightbox } = G.components;

  function hayExternos(sp) {
    return [...(sp.fotos || []), ...(sp.sonidos || []), ...(sp.videos || [])].some(m => esExterna(m.ruta));
  }

  function controlesOffline(sp) {
    const ti = G.core.i18n.t;
    const locales = G.core.pwa.contarLocales(sp);
    const total = locales.fotos + locales.audio + locales.video;
    if (!total) return "";
    const casilla = (valor, etiqueta, cantidad) =>
      `<label><input type="checkbox" name="offline-media" value="${valor}"${valor === "fotos" ? " checked" : ""}${cantidad ? "" : " disabled"}> ${esc(etiqueta)} (${cantidad})</label>`;
    return `<section class="offline-save panel">
      <div class="offline-save-heading">
        <div><h2>${ico("offline")}<span>${esc(ti("offlineSpeciesTitle"))}</span></h2>
          <p>${esc(ti("offlineSpeciesHint"))}</p>
          <p>${esc(ti("offlineReplaceHint"))}</p>
          ${hayExternos(sp) ? `<p class="offline-nota">${ico("info")}<span>${esc(ti("offlineLocalOnly"))}</span></p>` : ""}</div>
        <button type="button" class="btn-mini" id="offline-toggle">${esc(ti("offlineManage"))}</button>
      </div>
      <div id="offline-options" hidden>
        <fieldset class="offline-options">
          <legend>${esc(ti("offlineChooseMedia"))}</legend>
          ${casilla("fotos", ti("offlineFotos"), locales.fotos)}
          ${casilla("audio", ti("offlineAudio"), locales.audio)}
          ${casilla("video", ti("offlineVideo"), locales.video)}
        </fieldset>
        <div class="offline-actions">
          <button type="button" class="btn-mini" id="offline-estimate">${esc(ti("offlineEstimate"))}</button>
          <button type="button" class="btn prim" id="offline-save" disabled>${esc(ti("offlineSave"))}</button>
          <button type="button" class="btn-mini" id="offline-remove" hidden>${esc(ti("offlineRemove"))}</button>
        </div>
        <p id="offline-estimate-result" class="offline-status" role="status" aria-live="polite"></p>
        <p id="offline-operation-status" class="offline-status" role="status" aria-live="polite"></p>
      </div>
    </section>`;
  }

  function conectarOffline(sp) {
    const ti = G.core.i18n.t;
    const toggle = $("#offline-toggle");
    // La sección solo se pinta si la especie tiene medios locales.
    if (!toggle) return;
    const panel = $("#offline-options");
    const estimateButton = $("#offline-estimate");
    const saveButton = $("#offline-save");
    const removeButton = $("#offline-remove");
    const estimateOutput = $("#offline-estimate-result");
    const operationOutput = $("#offline-operation-status");
    const selectors = $$('input[name="offline-media"]');
    let estimacion = null;
    let guardando = false;

    const mostrarError = (error, destino = operationOutput) => {
      destino.textContent = error.message || ti("offlineOperationError");
    };
    const seleccion = () => Object.fromEntries(selectors.map(input => [input.value, input.checked]));
    const seleccionActual = () => JSON.stringify(seleccion());
    const bytesTexto = bytes => {
      if (!bytes) return "0 B";
      const unidades = ["B", "KB", "MB", "GB"];
      const indice = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), unidades.length - 1);
      return `${(bytes / Math.pow(1024, indice)).toFixed(indice ? 1 : 0)} ${unidades[indice]}`;
    };
    const cargarEstado = async () => {
      const resultado = await G.core.pwa.paquetesGuardados();
      const paquete = resultado.paquetes.find(item => Number(item.id) === Number(sp.id));
      removeButton.hidden = !paquete;
      if (paquete) {
        selectors.forEach(input => { input.checked = paquete.categorias.includes(input.value); });
        estimacion = null;
        saveButton.disabled = true;
        estimateOutput.textContent = "";
        operationOutput.textContent = `${ti("offlineSaved")}: ${paquete.archivos} · ${bytesTexto(paquete.bytes)}`;
      } else {
        operationOutput.textContent = ti("offlineNotSaved");
      }
    };

    toggle.addEventListener("click", async () => {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) {
        try {
          await cargarEstado();
        } catch (error) {
          mostrarError(error);
        }
      }
    });

    selectors.forEach(input => input.addEventListener("change", () => {
      estimacion = null;
      saveButton.disabled = true;
      estimateOutput.textContent = "";
    }));

    estimateButton.addEventListener("click", async () => {
      const elegidos = Object.values(seleccion()).some(Boolean);
      if (!elegidos) {
        estimateOutput.textContent = ti("offlineSelectMedia");
        return;
      }
      estimateButton.disabled = true;
      saveButton.disabled = true;
      estimateOutput.textContent = ti("offlineEstimating");
      try {
        const resultado = await G.core.pwa.estimarEspecie(sp, seleccion());
        estimacion = { seleccion: seleccionActual(), bytes: resultado.estimacion.bytes };
        const detalle = Object.keys(resultado.estimacion.bytes)
          .filter(categoria => seleccion()[categoria])
          .map(categoria => `${ti("offline" + categoria[0].toUpperCase() + categoria.slice(1))}: ${bytesTexto(resultado.estimacion.bytes[categoria])}`)
          .join(" · ");
        const desconocidos = Object.values(resultado.estimacion.desconocidos).reduce((total, cantidad) => total + cantidad, 0);
        let espacio = "";
        if (navigator.storage && navigator.storage.estimate) {
          try {
            const cuota = await navigator.storage.estimate();
            if (Number.isFinite(cuota.quota) && Number.isFinite(cuota.usage)) {
              const libre = Math.max(0, cuota.quota - cuota.usage);
              espacio = ` ${ti("offlineAvailableSpace")}: ${bytesTexto(libre)}.`;
              if (Object.values(estimacion.bytes).reduce((total, cantidad) => total + cantidad, 0) > libre) {
                espacio += ` ${ti("offlineSpaceWarning")}`;
              }
            }
          } catch (error) {
            console.warn("No se pudo consultar la cuota de almacenamiento:", error);
          }
        }
        estimateOutput.textContent = `${ti("offlineEstimateResult")}: ${detalle || "0 B"}.` +
          (desconocidos ? ` ${ti("offlineUnknownSizes")}: ${desconocidos}.` : "") + espacio;
        saveButton.disabled = false;
      } catch (error) {
        estimacion = null;
        mostrarError(error, estimateOutput);
      } finally {
        estimateButton.disabled = false;
      }
    });

    saveButton.addEventListener("click", async () => {
      if (guardando || !estimacion || estimacion.seleccion !== seleccionActual()) return;
      guardando = true;
      saveButton.disabled = true;
      estimateButton.disabled = true;
      operationOutput.textContent = ti("offlineSaving");
      try {
        const resultado = await G.core.pwa.guardarEspecie(sp, seleccion(), progreso => {
          operationOutput.textContent = `${ti("offlineSaving")}: ${progreso.completados}/${progreso.total}`;
        });
        operationOutput.textContent = `${ti("offlineSaved")}: ${resultado.archivos} · ${bytesTexto(resultado.bytes || Object.values(estimacion.bytes).reduce((total, cantidad) => total + cantidad, 0))}`;
        removeButton.hidden = false;
        estimacion = null;
        saveButton.disabled = true;
      } catch (error) {
        mostrarError(error);
        saveButton.disabled = false;
      } finally {
        guardando = false;
        estimateButton.disabled = false;
      }
    });

    removeButton.addEventListener("click", async () => {
      removeButton.disabled = true;
      try {
        await G.core.pwa.quitarEspecie(sp.id);
        removeButton.hidden = true;
        operationOutput.textContent = ti("offlineRemoved");
      } catch (error) {
        mostrarError(error);
      } finally {
        removeButton.disabled = false;
      }
    });
  }

  function pintarFoto(i) {
    const state = G.core.state;
    const sp = state.especie;
    if (!sp) return;
    const foto = (sp.fotos || [])[i];
    const img = $("#foto-principal");
    if (!img || !foto) return;

    img.src = asset(foto.ruta);
    img.alt = sp.nombre;
    $$(".thumbs img").forEach((t, j) => t.classList.toggle("sel", j === i));
    const caja = $("#creditos");
    if (caja) caja.innerHTML = creditos(foto);
  }

  function cambiarFotoDir(dir) {
    const state = G.core.state;
    if (!state.especie) return;
    const n = (state.especie.fotos || []).length;
    if (!n) return;
    state.fotoIdx = (state.fotoIdx + dir + n) % n;
    pintarFoto(state.fotoIdx);
  }

  function abrirLightbox() {
    const state = G.core.state;
    if (!state.especie) return;
    const foto = (state.especie.fotos || [])[state.fotoIdx];
    if (!foto) return;
    lightbox.abrir(state.especie, foto);
  }

  /** Bloque de un vídeo: incrusta YouTube/Vimeo, reproduce MP4 directo o enlaza. */
  function bloqueVideo(v, sp) {
    const ti = G.core.i18n.t;
    const info = infoVideo(v);
    const poster = posterVideo(v);
    const atributoPoster = poster ? ` poster="${esc(poster)}"` : "";
    let cuerpo = "";
    if (info.tipo === "youtube" || info.tipo === "vimeo") {
      cuerpo = `<div class="video-marco"><iframe src="${esc(info.embed)}"
          title="${esc(sp.nombre + " — " + ti("video"))}" loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen referrerpolicy="no-referrer"></iframe></div>
        <p class="video-enlace"><a href="${esc(info.url)}" target="_blank" rel="noopener noreferrer">${ico("externo")}<span>${esc(ti("openExternalVideo"))}</span></a></p>`;
    } else if (info.tipo === "directo") {
      cuerpo = `<video controls preload="metadata"${atributoPoster} src="${esc(info.url)}"></video>`;
    } else if (info.tipo === "enlace") {
      cuerpo = `<p class="video-enlace"><a class="btn sec" href="${esc(info.url)}" target="_blank" rel="noopener noreferrer">${ico("externo")}<span>${esc(ti("openExternalVideo"))}</span></a></p>`;
    } else {
      cuerpo = `<video controls preload="metadata"${atributoPoster}>
          <source src="${esc(info.url)}" type="video/mp4">
        </video>`;
    }
    return `<div class="panel video-item revelar">
      <h3 class="panel-titulo">${ico("video")}<span>${esc(ti("video"))}</span></h3>
      ${cuerpo}
      <div class="creditos">${creditos(v)}</div>
    </div>`;
  }

  function vistaEspecie(id) {
    const state = G.core.state;
    const ti = G.core.i18n.t;
    state.vista = "especie";

    const sp = esp.porId(id);
    if (!sp) {
      document.title = `Guatiní — ${ti("speciesNotFound")}`;
      app().innerHTML = `<p>${esc(ti("speciesNotFound"))}. <a href="#/">${esc(ti("backHome"))}</a></p>`;
      return;
    }
    state.especie = sp;
    state.fotoIdx = 0;
    document.title = `Guatiní — ${sp.nombre}`;

    const t = sp.taxonomia || {};
    const sep = `<span class="sep" aria-hidden="true">${ico("chevron")}</span>`;
    // Todos los enlaces abren el árbol en el orden que contiene a la especie
    const bread = [t.orden, t.familia, t.genero]
      .filter(Boolean)
      .map(x => `<a href="#/taxonomia" data-abrir="${esc(t.orden || "")}">${esc(x)}</a>`)
      .join(sep);

    const estado = esp.estadoDe(sp);
    const puntos = geo.avistamientosDe(
      sp,
      estado ? esp.colorEstado(estado) : esp.COLOR_SIN_ESTADO
    );
    const enRespaldo = esp.idiomaDe(sp) !== esp.idiomaCargado();
    const fotos = Array.isArray(sp.fotos) ? sp.fotos : [];
    const sonidos = Array.isArray(sp.sonidos) ? sp.sonidos : [];
    const videos = Array.isArray(sp.videos) ? sp.videos : [];
    const foto0 = fotos[0];

    app().innerHTML = `
      <a class="volver" href="#/aves">${ico("atras")}<span>${esc(ti("allBirds"))}</span></a>
      <h1>${esc(sp.nombre)} ${sp.cientifico ? `<span class="cientifico" style="font-size:1.1rem">(${esc(sp.cientifico)})</span>` : ""}</h1>
      ${bread ? `<div class="taxo-bread">${bread} ${sep} <b>${esc(sp.nombre)}</b></div>` : ""}
      ${enRespaldo ? `<p class="aviso-idioma" role="status">${ico("idioma")}<span>${esc(ti("languageFallbackNote"))}</span></p>` : ""}
      ${controlesOffline(sp)}

      <div class="detalle">
        <div>
          <div class="panel galeria revelar">
            ${foto0
              ? `<div class="principal"><img id="foto-principal" src="${esc(asset(foto0.ruta))}" alt="${esc(sp.nombre)}"></div>`
              : `<div class="principal sin-media" aria-hidden="true">${ico("fotos")}</div>`}
            ${fotos.length > 1 ? `<div class="thumbs">${fotos.map((f, i) =>
              `<img src="${esc(thumb(f.ruta))}"${esExterna(f.ruta) ? "" : ` data-fallback="${esc(asset(f.ruta))}"`} data-i="${i}" loading="lazy" alt="${esc(ti("photo"))} ${i + 1}">`).join("")}</div>` : ""}
            <div class="creditos" id="creditos"></div>
          </div>
          ${videos.map(v => bloqueVideo(v, sp)).join("")}
        </div>

        <div class="pila">
          ${seccionCaracteristicas(sp)}

          <div class="panel revelar">
            <h3 class="panel-titulo">${ico("descripcion")}<span>${esc(ti("description"))}</span></h3>
            <p class="texto-largo">${esc(sp.descripcion)}</p>
            ${sp.nidificacion ? `<h3 class="panel-titulo">${ico("nido")}<span>${esc(ti("nesting"))}</span></h3><p class="texto-largo">${esc(sp.nidificacion)}</p>` : ""}
            ${sp.dimorfismo ? `<h3 class="panel-titulo">${ico("dimorfismo")}<span>${esc(ti("dimorphism"))}</span></h3><p class="texto-largo">${esc(sp.dimorfismo)}</p>` : ""}
          </div>

          ${sonidos.length ? `<div class="panel revelar">
            <h3 class="panel-titulo">${ico("sonido")}<span>${esc(ti("songSounds"))}</span></h3>
            ${sonidos.map(s => `
              ${player.html(s.ruta)}
              <div class="creditos creditos-audio">${creditos(s)}</div>`).join("")}
          </div>` : ""}

          ${puntos.length ? `<div class="panel revelar">
            <h3 class="panel-titulo">${ico("mapa")}<span>${esc(ti("foundWhere"))}</span></h3>
            <div id="mapa-especie" class="mapa-especie"></div>
            <div class="creditos creditos-mapa">${puntos.length} ${esc(ti("sightings"))} · <kbd class="kbd-ico">${ico("atras")}</kbd> <kbd class="kbd-ico">${ico("adelante")}</kbd> ${esc(ti("browsePhotos"))}</div>
          </div>` : ""}
        </div>
      </div>`;

    pintarFoto(0);
    conectarOffline(sp);
    $$(".thumbs img").forEach(t =>
      t.addEventListener("click", () => {
        state.fotoIdx = Number(t.dataset.i);
        pintarFoto(state.fotoIdx);
      })
    );
    $("#foto-principal")?.addEventListener("click", abrirLightbox);
    if (puntos.length) {
      const contMapa = $("#mapa-especie");
      if (contMapa) {
        mapa.montar(contMapa, {
          modo: "especie",
          agrupar: false,
          pantalla: false,
          puntos,
        });
      }
    }
  }

  G.views.especie = vistaEspecie;
  G.views.especieCambiarFoto = cambiarFotoDir;
})(window.Guatini);
