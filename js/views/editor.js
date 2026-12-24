/* ============================================================
   Vista: editor local de aves (fase 01).
   Lista, búsqueda, alta/edición completa por idiomas, selección de
   características canónicas, medios, exportación ZIP/JSON e
   importación de copias de seguridad.
   ============================================================ */
(function (G) {
  "use strict";

  const { $, $$, esc, app } = G.core.dom;
  const { norm, asset, thumb, esExterna, infoVideo, posterVideo } = G.core.utils;
  const { icono: ico } = G.core.icons;
  const { toast } = G.components;
  const editor = G.domain.editor;
  const esp = G.domain.especies;
  const ti = G.core.i18n.t;

  const CLAVE_FLASH = "guatini_editor_flash";
  const TIPOS_MEDIA = [
    { tipo: "fotos", icono: "fotos", etiqueta: "editorMediaFotos", singular: "editorMediaFoto", agregar: "editorAddFoto", placeholder: "editorPlaceholderFoto" },
    { tipo: "sonidos", icono: "sonido", etiqueta: "editorMediaSonidos", singular: "editorMediaSonido", agregar: "editorAddSonido", placeholder: "editorPlaceholderSonido" },
    { tipo: "videos", icono: "video", etiqueta: "editorMediaVideos", singular: "editorMediaVideo", agregar: "editorAddVideo", placeholder: "editorPlaceholderVideo" },
  ];

  const estado = {
    vista: "",
    claveForm: "",
    borrador: null,
    meta: null,
    idiomaActivo: "es",
    errores: [],
    guardando: false,
    busqueda: "",
    cargando: false,
    token: 0,
  };
  let recargando = false;

  /* ---------- Utilidades de la vista ---------- */

  function idiomaUI() {
    const actual = G.core.i18n.idiomaActual();
    return editor.IDIOMAS.includes(actual) ? actual : editor.IDIOMA_BASE;
  }

  function tipoMedia(tipo) {
    return TIPOS_MEDIA.find(t => t.tipo === tipo) || TIPOS_MEDIA[0];
  }

  function itemMediaVacio(tipo) {
    const item = { ruta: "", fecha: "", lat: "", lon: "", autor: "", licencia: "" };
    if (tipo === "videos") item.poster = "";
    return item;
  }

  function borradorNuevo() {
    const seleccion = {};
    editor.CATEGORIAS.forEach(cat => { seleccion[cat] = []; });
    const textos = {};
    editor.IDIOMAS.forEach(lang => {
      textos[lang] = { nombre: "", descripcion: "", nidificacion: "", dimorfismo: "" };
    });
    const medios = {};
    editor.TIPOS_MEDIA.forEach(tipo => { medios[tipo] = []; });
    return {
      cientifico: "",
      taxonomia: { genero: "", familia: "", orden: "" },
      textos,
      seleccion,
      medios,
    };
  }

  function listaLimpia(valor) {
    return Array.isArray(valor) ? valor : [];
  }

  function etiquetaIdioma(lang) {
    return String(lang || "").toUpperCase();
  }

  function mostrarFlash() {
    const raw = G.core.storage.getSesion(CLAVE_FLASH);
    if (!raw) return;
    G.core.storage.removeSesion(CLAVE_FLASH);
    try {
      const flash = JSON.parse(raw);
      if (flash && flash.clave) {
        toast(ti(flash.clave, flash.datos || {}), flash.tipo || "ok");
      }
    } catch (_) { /* aviso corrupto: se ignora */ }
  }

  function recargarConAviso(clave, datos, irALista) {
    recargando = true;
    try {
      G.core.storage.setSesion(CLAVE_FLASH, JSON.stringify({
        clave,
        datos: datos || {},
        tipo: "ok",
      }));
    } catch (_) {}
    if (irALista && location.hash !== "#/editor") location.hash = "#/editor";
    location.reload();
  }

  /* ---------- Traducción de errores de validación ---------- */

  function formatearError(err) {
    const uiLang = idiomaUI();
    const datos = {};
    if (err.campoKey) datos.campo = ti(err.campoKey);
    if (err.idioma) datos.idioma = etiquetaIdioma(err.idioma);
    if (err.categoria) datos.categoria = editor.catalogoCategoria(uiLang, err.categoria);
    if (err.clave) datos.clave = err.clave;
    if (err.tipo) datos.tipo = ti(tipoMedia(err.tipo).singular);
    if (err.prefijo) datos.prefijo = err.prefijo;
    if (err.n !== undefined) datos.n = err.n;
    if (err.min !== undefined) datos.min = err.min;
    if (err.max !== undefined) datos.max = err.max;
    if (err.campo === "lat" || err.campo === "lon") {
      datos.campo = ti(err.campo === "lat" ? "editorFieldLat" : "editorFieldLon");
    }
    return ti(err.clave, datos);
  }

  /* ---------- HTML de la lista ---------- */

  function htmlFilaAve(sp) {
    const nueva = editor.esNueva(sp.id);
    const modificada = editor.estaModificada(sp.id);
    const fotos = listaLimpia(sp.fotos);
    const foto = fotos[0];
    const imagen = foto
      ? `<img src="${esc(thumb(foto.ruta))}"${esExterna(foto.ruta) ? "" : ` data-fallback="${esc(asset(foto.ruta))}"`} alt="" loading="lazy" decoding="async">`
      : `<span class="editor-sin-foto" aria-hidden="true">${ico("fotos")}</span>`;
    const badges = [
      nueva ? `<span class="editor-badge nueva">${esc(ti("editorBadgeNew"))}</span>` : "",
      modificada && !nueva ? `<span class="editor-badge editada">${esc(ti("editorBadgeEdited"))}</span>` : "",
    ].filter(Boolean).join("");
    const tax = sp.taxonomia || {};
    const taxLinea = [tax.orden, tax.familia, tax.genero].filter(Boolean).join(" · ");
    return `<div class="editor-ave" data-id="${esc(sp.id)}">
      <div class="editor-ave-foto">${imagen}</div>
      <div class="editor-ave-info">
        <div class="editor-ave-nombre"><span>${esc(sp.nombre)}</span>${badges}</div>
        <div class="editor-ave-cient">${esc(sp.cientifico || "")}</div>
        ${taxLinea ? `<div class="editor-ave-tax">${esc(taxLinea)}</div>` : ""}
      </div>
      <div class="editor-ave-acciones">
        <a class="btn-mini" href="#/editor/${esc(sp.id)}">${ico("editar")}<span>${esc(ti("editorEdit"))}</span></a>
        <button type="button" class="btn-mini" data-accion="eliminar" data-id="${esc(sp.id)}" data-nombre="${esc(sp.nombre)}">${ico("eliminar")}<span>${esc(ti("editorDelete"))}</span></button>
        ${modificada && !nueva ? `<button type="button" class="btn-mini" data-accion="restaurar" data-id="${esc(sp.id)}" data-nombre="${esc(sp.nombre)}">${ico("revertir")}<span>${esc(ti("editorRestore"))}</span></button>` : ""}
      </div>
    </div>`;
  }

  function htmlListaFiltrada(lista, total) {
    if (!lista.length) {
      return `<div class="empty">
        <span class="empty-ico" aria-hidden="true">${ico("sin-resultados")}</span>
        <p>${esc(total ? ti("editorNoBirds") : ti("editorEmptyCatalog"))}</p>
      </div>`;
    }
    return lista.map(htmlFilaAve).join("");
  }

  function htmlEliminadas(eliminadas) {
    if (!eliminadas.length) return "";
    return `<section class="panel editor-eliminadas" aria-labelledby="editor-eliminadas-titulo">
      <h2 class="editor-seccion-titulo" id="editor-eliminadas-titulo">${ico("eliminar")}<span>${esc(ti("editorDeletedTitle"))}</span></h2>
      <p class="editor-ayuda">${esc(ti("editorDeletedHint"))}</p>
      ${eliminadas.map(id => `<div class="editor-ave editor-ave-eliminada">
        <div class="editor-ave-foto editor-ave-foto-eliminada">${ico("eliminar")}</div>
        <div class="editor-ave-info">
          <div class="editor-ave-nombre"><span data-nombre-eliminada="${id}">${esc("#" + id)}</span></div>
          <div class="editor-ave-cient">ID ${id}</div>
        </div>
        <div class="editor-ave-acciones">
          <button type="button" class="btn-mini" data-accion="restaurar" data-id="${id}" data-nombre="#${id}">${ico("revertir")}<span>${esc(ti("editorRestore"))}</span></button>
        </div>
      </div>`).join("")}
    </section>`;
  }

  function resumenTexto(totales) {
    if (!totales.total) return ti("editorChangesNone");
    if (totales.total === 1) return ti("editorChangeOne");
    return ti("editorChangeMany", { n: totales.total });
  }

  function vistaLista() {
    estado.vista = "lista";
    estado.claveForm = "";
    estado.borrador = null;
    estado.meta = null;
    estado.errores = [];
    estado.cargando = false;
    estado.guardando = false;

    const res = editor.resumen();
    const todas = esp.todas();
    document.title = `Guatiní — ${ti("editorTitle")}`;

    app().innerHTML = `<div class="editor-vista editor-lista-vista">
      <div class="editor-cabecera">
        <div>
          <h1 class="editor-titulo">${ico("editar")}<span>${esc(ti("editorTitle"))}</span></h1>
          <p class="editor-lead">${esc(ti("editorLead"))}</p>
        </div>
        <div class="editor-estado ${res.hayCambios ? "con-cambios" : ""}">
          <span class="editor-pill">${ico("editar")}<span id="editor-resumen-cambios">${esc(resumenTexto(res))}</span></span>
          <span class="editor-pill">${ico("aves")}<span id="editor-count">${esc(ti("editorCount", { n: todas.length, total: todas.length }))}</span></span>
        </div>
      </div>
      <p class="editor-nota">${ico("info")}<span>${esc(ti("editorLocalNote"))}</span></p>

      <div class="editor-acciones panel">
        <div class="editor-acciones-grupo">
          <a class="btn prim" href="#/editor/nueva">${ico("agregar")}<span>${esc(ti("editorAdd"))}</span></a>
          <button type="button" class="btn-mini" id="editor-exportar"${res.hayCambios ? "" : " disabled"} title="${esc(ti("editorExportInstructions"))}">${ico("descargar")}<span>${esc(ti("editorExport"))}</span></button>
          <button type="button" class="btn-mini" id="editor-exportar-json">${ico("descargar")}<span>${esc(ti("editorExportJson"))}</span></button>
        </div>
        <div class="editor-acciones-grupo">
          <button type="button" class="btn-mini" id="editor-importar">${ico("subir")}<span>${esc(ti("editorImport"))}</span></button>
          <button type="button" class="btn-mini" id="editor-reiniciar"${res.hayCambios ? "" : " disabled"}>${ico("revertir")}<span>${esc(ti("editorReset"))}</span></button>
          <input type="file" id="editor-importar-input" accept=".json,application/json" hidden>
        </div>
      </div>
      <div id="editor-export-aviso" class="editor-aviso-export" role="status" hidden></div>

      <div class="toolbar editor-buscar">
        <label class="filtro-campo filtro-buscar">
          <span class="filtro-ico" aria-hidden="true">${ico("buscar")}</span>
          <input type="search" id="editor-buscar" maxlength="80" placeholder="${esc(ti("editorSearch"))}" aria-label="${esc(ti("editorSearch"))}" value="${esc(estado.busqueda)}">
        </label>
      </div>

      <div class="editor-lista" id="editor-lista"></div>
      <div id="editor-eliminadas">${htmlEliminadas(res.eliminadas)}</div>
    </div>`;

    const raiz = $(".editor-vista");
    const inputBuscar = $("#editor-buscar");
    const contenedorLista = $("#editor-lista");
    const cuenta = $("#editor-count");

    const filtradas = () => {
      const q = norm(estado.busqueda);
      if (!q) return todas;
      return todas.filter(sp => norm(sp.nombre).includes(q) || norm(sp.cientifico || "").includes(q));
    };

    const actualizarLista = () => {
      const lista = filtradas();
      contenedorLista.innerHTML = htmlListaFiltrada(lista, todas.length);
      if (cuenta) cuenta.textContent = ti("editorCount", { n: lista.length, total: todas.length });
    };

    inputBuscar?.addEventListener("input", () => {
      estado.busqueda = inputBuscar.value;
      actualizarLista();
    });
    actualizarLista();

    // Nombres de las aves base eliminadas localmente (se cargan de sus archivos).
    const token = estado.token;
    res.eliminadas.forEach(id => {
      editor.nombreBase(id, idiomaUI()).then(nombre => {
        if (!nombre || token !== estado.token) return;
        const nodo = raiz.querySelector(`[data-nombre-eliminada="${id}"]`);
        if (nodo) nodo.textContent = nombre;
        const boton = raiz.querySelector(`[data-accion="restaurar"][data-id="${id}"]`);
        if (boton) boton.dataset.nombre = nombre;
      }).catch(() => {});
    });

    const exportarAviso = $("#editor-export-aviso");
    const mostrarAvisoExportacion = paquete => {
      if (!paquete || !exportarAviso) return;
      const borrar = paquete.eliminar.length
        ? `<div class="editor-export-borrar"><strong>${esc(ti("editorExportDeleteList"))}</strong><ul>${paquete.eliminar.map(r => `<li><code>${esc(r)}</code></li>`).join("")}</ul></div>`
        : "";
      exportarAviso.hidden = false;
      exportarAviso.innerHTML = `<strong>${esc(ti("editorExportDone"))}</strong>
        <p>${esc(ti("editorExportInstructions"))}</p>${borrar}`;
    };

    $("#editor-exportar")?.addEventListener("click", () => {
      if (!editor.resumen().hayCambios) {
        toast(ti("editorExportNoChanges"));
        return;
      }
      try {
        const paquete = editor.exportarPaquete();
        G.core.exportar.descargar(paquete.nombre, paquete.blob, "application/zip");
        mostrarAvisoExportacion(paquete);
        toast(ti("editorExportDone"), "ok");
      } catch (error) {
        console.error("No se pudo exportar el paquete:", error);
        toast(ti("editorExportError"), "mal");
      }
    });

    $("#editor-exportar-json")?.addEventListener("click", () => {
      try {
        const copia = editor.crearCopia();
        G.core.exportar.descargar(
          "guatini-editor-copia.json",
          JSON.stringify(copia, null, 2),
          "application/json;charset=utf-8"
        );
        toast(ti("editorJsonDone"), "ok");
      } catch (error) {
        console.error("No se pudo exportar la copia JSON:", error);
        toast(ti("editorExportError"), "mal");
      }
    });

    const inputImportar = $("#editor-importar-input");
    $("#editor-importar")?.addEventListener("click", () => inputImportar?.click());
    inputImportar?.addEventListener("change", () => {
      const archivo = inputImportar.files && inputImportar.files[0];
      inputImportar.value = "";
      if (!archivo) return;
      if (!window.confirm(ti("editorImportConfirm"))) return;
      const lector = new FileReader();
      lector.onload = async () => {
        try {
          const resultado = await editor.importarCopia(String(lector.result || ""));
          if (!resultado || !resultado.ok) {
            toast(ti("editorImportError"), "mal");
            return;
          }
          recargarConAviso("editorImportOk");
        } catch (error) {
          console.error("No se pudo importar la copia:", error);
          toast(ti("editorImportError"), "mal");
        }
      };
      lector.onerror = () => toast(ti("editorImportError"), "mal");
      lector.readAsText(archivo, "utf-8");
    });

    $("#editor-reiniciar")?.addEventListener("click", async () => {
      if (!editor.resumen().hayCambios) return;
      if (!window.confirm(ti("editorResetConfirm"))) return;
      try {
        const resultado = await editor.reiniciar();
        if (!resultado || !resultado.ok) {
          toast(ti("editorResetError"), "mal");
          return;
        }
        recargarConAviso("editorResetToast");
      } catch (error) {
        console.error("No se pudieron descartar los cambios:", error);
        toast(ti("editorResetError"), "mal");
      }
    });

    raiz.addEventListener("click", e => {
      const boton = e.target.closest("[data-accion]");
      if (!boton) return;
      const accion = boton.dataset.accion;
      const id = Number(boton.dataset.id);
      const nombre = boton.dataset.nombre || ("#" + id);
      if (accion === "eliminar") {
        eliminarAve(id, nombre, boton);
      } else if (accion === "restaurar") {
        restaurarAve(id, nombre, boton);
      }
    });
  }

  /* ---------- Operaciones CRUD con confirmación ---------- */

  async function eliminarAve(id, nombre, boton) {
    if (!window.confirm(ti("editorConfirmDelete", { nombre }))) return;
    if (boton) boton.disabled = true;
    try {
      const resultado = await editor.eliminarAve(id);
      if (!resultado || !resultado.ok) {
        if (boton) boton.disabled = false;
        toast(ti("editorDeleteError"), "mal");
        return;
      }
      recargarConAviso("editorDeletedToast");
    } catch (error) {
      console.error("No se pudo eliminar el ave:", error);
      if (boton) boton.disabled = false;
      toast(ti("editorDeleteError"), "mal");
    }
  }

  async function restaurarAve(id, nombre, boton) {
    if (!window.confirm(ti("editorRestoreConfirm", { nombre }))) return;
    if (boton) boton.disabled = true;
    try {
      const resultado = await editor.restaurarAve(id);
      if (!resultado || !resultado.ok) {
        if (boton) boton.disabled = false;
        toast(ti("editorRestoreError"), "mal");
        return;
      }
      recargarConAviso("editorRestoredToast");
    } catch (error) {
      console.error("No se pudo restaurar el ave:", error);
      if (boton) boton.disabled = false;
      toast(ti("editorRestoreError"), "mal");
    }
  }

  /* ---------- HTML del formulario ---------- */

  function htmlTextosIdioma() {
    const lang = estado.idiomaActivo;
    const tx = estado.borrador.textos[lang] || { nombre: "", descripcion: "", nidificacion: "", dimorfismo: "" };
    const esBase = lang === editor.IDIOMA_BASE;
    const req = esBase ? " required" : "";
    const opcional = `<span class="editor-opcional">${esc(ti("editorOptional"))}</span>`;
    const copiar = esBase ? "" : `<div class="editor-copiar">
          <button type="button" class="btn-mini" data-accion="copiar-es">${ico("descripcion")}<span>${esc(ti("editorCopyFromEs"))}</span></button>
          <small>${esc(ti("editorCopyFromEsHint"))}</small>
        </div>`;
    return `<div class="editor-textos-lang" data-lang="${esc(lang)}">
      <div class="${esBase ? "" : "editor-grid-2"}">
        <label class="editor-campo">
          <span class="editor-etiqueta">${esc(ti("editorFieldNombre"))} <span class="editor-lang-tag">${esc(etiquetaIdioma(lang))}</span></span>
          <input type="text" data-texto="${esc(lang)}.nombre" value="${esc(tx.nombre)}" maxlength="140" autocomplete="off"${req}>
        </label>
        ${copiar}
      </div>
      <label class="editor-campo">
        <span class="editor-etiqueta">${esc(ti("editorFieldDescripcion"))} <span class="editor-lang-tag">${esc(etiquetaIdioma(lang))}</span></span>
        <textarea rows="5" data-texto="${esc(lang)}.descripcion"${req}>${esc(tx.descripcion)}</textarea>
      </label>
      <div class="editor-grid-2">
        <label class="editor-campo">
          <span class="editor-etiqueta">${esc(ti("editorFieldNidificacion"))} ${opcional}</span>
          <textarea rows="3" data-texto="${esc(lang)}.nidificacion">${esc(tx.nidificacion)}</textarea>
        </label>
        <label class="editor-campo">
          <span class="editor-etiqueta">${esc(ti("editorFieldDimorfismo"))} ${opcional}</span>
          <textarea rows="3" data-texto="${esc(lang)}.dimorfismo">${esc(tx.dimorfismo)}</textarea>
        </label>
      </div>
    </div>`;
  }

  function htmlTabsIdioma() {
    return editor.IDIOMAS.map(lang => {
      const activo = lang === estado.idiomaActivo;
      return `<button type="button" role="tab" class="editor-tab${activo ? " active" : ""}" data-accion="tab-idioma" data-lang="${esc(lang)}" aria-selected="${activo}" id="editor-tab-${esc(lang)}">${esc(etiquetaIdioma(lang))}</button>`;
    }).join("");
  }

  function htmlAtributos() {
    const uiLang = idiomaUI();
    return editor.CATEGORIAS.map(cat => {
      const nombreCat = editor.catalogoCategoria(uiLang, cat);
      const opciones = editor.catalogoOpciones(uiLang, cat);
      const seleccion = new Set(estado.borrador.seleccion[cat] || []);
      const esRadio = cat === "conservacion";
      const iconoCat = editor.iconoAtributo(cat, opciones[0] ? opciones[0].clave : "");
      return `<fieldset class="editor-attr-grupo">
        <legend>
          <span class="editor-attr-cat">${ico(iconoCat)}<span>${esc(nombreCat)}</span></span>
          ${esRadio ? `<small>${esc(ti("editorSingleChoice"))}</small>` : ""}
        </legend>
        <div class="editor-attr-opciones">
          ${opciones.map(op => `<label class="editor-attr-opcion">
            <input type="${esRadio ? "radio" : "checkbox"}"${esRadio ? ` name="editor-attr-${esc(cat)}"` : ""} data-attr-cat="${esc(cat)}" data-attr-clave="${esc(op.clave)}" value="${esc(op.clave)}"${seleccion.has(op.clave) ? " checked" : ""}>
            <span class="editor-attr-ico">${ico(editor.iconoAtributo(cat, op.clave))}</span>
            <span>${esc(op.nombre)}</span>
          </label>`).join("")}
        </div>
      </fieldset>`;
    }).join("");
  }

  function htmlPreviewMedia(tipo, item, idx) {
    const ruta = String((item && item.ruta) || "").trim();
    if (!ruta) {
      return `<span class="editor-media-placeholder" aria-hidden="true">${ico(tipoMedia(tipo).icono)}</span>`;
    }
    if (tipo === "fotos") {
      const fallback = esExterna(ruta) ? "" : ` data-fallback="${esc(asset(ruta))}"`;
      return `<img src="${esc(thumb(ruta))}"${fallback} alt="" loading="lazy" decoding="async">`;
    }
    if (tipo === "sonidos") {
      return `<audio controls preload="metadata" src="${esc(asset(ruta))}"></audio>`;
    }
    const video = { ruta, poster: item.poster || "" };
    const info = infoVideo(video);
    if (info.tipo === "youtube" || info.tipo === "vimeo") {
      return `<div class="video-marco editor-video-marco"><iframe src="${esc(info.embed)}"
        title="${esc(ti("editorMediaVideo") + " " + (idx + 1))}" loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen referrerpolicy="no-referrer"></iframe></div>`;
    }
    if (info.tipo === "enlace") {
      return `<div class="editor-media-enlace">${ico("externo")}<span>${esc(info.url)}</span></div>`;
    }
    const poster = posterVideo(video);
    return `<video controls preload="metadata"${poster ? ` poster="${esc(poster)}"` : ""} src="${esc(info.url)}"></video>`;
  }

  function htmlItemMedia(tipo, item, idx, total) {
    const def = tipoMedia(tipo);
    const valor = campo => esc(item && item[campo] !== undefined && item[campo] !== null ? item[campo] : "");
    const boton = (accion, icono, etiqueta, deshabilitado) =>
      `<button type="button" class="btn-mini editor-media-btn" data-media-accion="${accion}" data-media-tipo="${esc(tipo)}" data-media-idx="${idx}" title="${esc(ti(etiqueta))}" aria-label="${esc(ti(etiqueta))}"${deshabilitado ? " disabled" : ""}>${ico(icono)}</button>`;
    return `<div class="editor-media-item" data-media-tipo="${esc(tipo)}" data-media-idx="${idx}">
      <div class="editor-media-item-cab">
        <strong>${esc(ti(def.singular))} ${idx + 1}</strong>
        <div class="editor-media-btns">
          ${boton("subir", "arriba", "editorMoveUp", idx === 0)}
          ${boton("bajar", "abajo", "editorMoveDown", idx >= total - 1)}
          ${boton("quitar", "eliminar", "editorRemoveMedia", false)}
        </div>
      </div>
      <div class="editor-media-cuerpo">
        <div class="editor-media-preview" data-media-preview="${esc(tipo)}">${htmlPreviewMedia(tipo, item, idx)}</div>
        <div class="editor-media-campos">
          <label class="editor-campo editor-media-ruta">
            <span class="editor-etiqueta">${esc(ti("editorFieldRuta"))}</span>
            <input type="text" data-media-tipo="${esc(tipo)}" data-media-idx="${idx}" data-media-campo="ruta" value="${valor("ruta")}" placeholder="${esc(ti(def.placeholder))}" maxlength="600" autocomplete="off">
          </label>
          ${tipo === "videos" ? `<label class="editor-campo editor-media-poster">
            <span class="editor-etiqueta">${esc(ti("editorFieldPoster"))}</span>
            <input type="text" data-media-tipo="${esc(tipo)}" data-media-idx="${idx}" data-media-campo="poster" value="${valor("poster")}" placeholder="${esc(ti("editorPlaceholderPoster"))}" maxlength="600" autocomplete="off">
          </label>` : ""}
          <label class="editor-campo">
            <span class="editor-etiqueta">${esc(ti("dateLabel"))}</span>
            <input type="text" data-media-tipo="${esc(tipo)}" data-media-idx="${idx}" data-media-campo="fecha" value="${valor("fecha")}" maxlength="80" autocomplete="off">
          </label>
          <label class="editor-campo">
            <span class="editor-etiqueta">${esc(ti("editorFieldLat"))}</span>
            <input type="text" inputmode="decimal" data-media-tipo="${esc(tipo)}" data-media-idx="${idx}" data-media-campo="lat" value="${valor("lat")}" maxlength="20" autocomplete="off">
          </label>
          <label class="editor-campo">
            <span class="editor-etiqueta">${esc(ti("editorFieldLon"))}</span>
            <input type="text" inputmode="decimal" data-media-tipo="${esc(tipo)}" data-media-idx="${idx}" data-media-campo="lon" value="${valor("lon")}" maxlength="20" autocomplete="off">
          </label>
          <label class="editor-campo">
            <span class="editor-etiqueta">${esc(ti("authorLabel"))}</span>
            <input type="text" data-media-tipo="${esc(tipo)}" data-media-idx="${idx}" data-media-campo="autor" value="${valor("autor")}" maxlength="180" autocomplete="off">
          </label>
          <label class="editor-campo">
            <span class="editor-etiqueta">${esc(ti("licenseLabel"))}</span>
            <input type="text" data-media-tipo="${esc(tipo)}" data-media-idx="${idx}" data-media-campo="licencia" value="${valor("licencia")}" maxlength="180" autocomplete="off">
          </label>
        </div>
      </div>
    </div>`;
  }

  function htmlMedios(tipo) {
    const lista = listaLimpia(estado.borrador.medios[tipo]);
    if (!lista.length) return `<p class="editor-media-vacio">${esc(ti("editorMediaEmpty"))}</p>`;
    return lista.map((item, idx) => htmlItemMedia(tipo, item, idx, lista.length)).join("");
  }

  function vistaFormulario() {
    estado.vista = "form";
    const meta = estado.meta;
    const esAlta = meta.esNueva && !meta.modificada;
    const titulo = ti(esAlta ? "editorNewTitle" : "editorEditTitle");
    document.title = `Guatiní — ${titulo}`;

    app().innerHTML = `<div class="editor-vista editor-formulario-vista">
      <a class="volver" href="#/editor">${ico("atras")}<span>${esc(ti("editorBackToList"))}</span></a>
      <div class="editor-cabecera">
        <div>
          <h1 class="editor-titulo">${ico(esAlta ? "agregar" : "editar")}<span>${esc(titulo)}</span></h1>
          ${!esAlta && meta.slug ? `<p class="editor-sub"><code>js/data/especies/${esc(meta.slug)}.&lt;idioma&gt;.js</code></p>` : ""}
        </div>
        <div class="editor-estado">
          ${!esAlta ? `<span class="editor-pill">${ico("editar")}<span>${esc("ID " + meta.id)}</span></span>` : ""}
          ${estado.meta.esNueva ? `<span class="editor-badge nueva">${esc(ti("editorBadgeNew"))}</span>` : ""}
          ${!estado.meta.esNueva && estado.meta.modificada ? `<span class="editor-badge editada">${esc(ti("editorBadgeEdited"))}</span>` : ""}
        </div>
      </div>

      <form id="editor-form" class="editor-form" novalidate>
        <div id="editor-errores" class="editor-errores" role="alert" hidden></div>

        <section class="panel editor-seccion">
          <h2 class="editor-seccion-titulo">${ico("idioma")}<span>${esc(ti("editorSectionLanguage"))}</span></h2>
          <p class="editor-ayuda">${esc(ti("editorSectionLanguageHint"))}</p>
          <div class="editor-tabs" role="tablist" aria-label="${esc(ti("editorSectionLanguage"))}" id="editor-tabs">${htmlTabsIdioma()}</div>
          <div id="editor-textos-panel" role="tabpanel" aria-labelledby="editor-tab-${esc(estado.idiomaActivo)}">${htmlTextosIdioma()}</div>
        </section>

        <section class="panel editor-seccion">
          <h2 class="editor-seccion-titulo">${ico("ciencia")}<span>${esc(ti("editorSectionShared"))}</span></h2>
          <p class="editor-ayuda">${esc(ti("editorSectionSharedHint"))}</p>
          <div class="editor-grid-2">
            <label class="editor-campo">
              <span class="editor-etiqueta">${esc(ti("editorFieldCientifico"))}</span>
              <input type="text" data-compartido="cientifico" value="${esc(estado.borrador.cientifico)}" maxlength="180" autocomplete="off">
            </label>
          </div>
          <div class="editor-grid-3">
            <label class="editor-campo">
              <span class="editor-etiqueta">${esc(ti("editorFieldGenero"))}</span>
              <input type="text" data-taxonomia="genero" value="${esc(estado.borrador.taxonomia.genero)}" maxlength="120" autocomplete="off">
            </label>
            <label class="editor-campo">
              <span class="editor-etiqueta">${esc(ti("editorFieldFamilia"))}</span>
              <input type="text" data-taxonomia="familia" value="${esc(estado.borrador.taxonomia.familia)}" maxlength="120" autocomplete="off">
            </label>
            <label class="editor-campo">
              <span class="editor-etiqueta">${esc(ti("editorFieldOrden"))}</span>
              <input type="text" data-taxonomia="orden" value="${esc(estado.borrador.taxonomia.orden)}" maxlength="120" autocomplete="off">
            </label>
          </div>
        </section>

        <section class="panel editor-seccion">
          <h2 class="editor-seccion-titulo">${ico("rasgos")}<span>${esc(ti("editorSectionAttributes"))}</span></h2>
          <p class="editor-ayuda">${esc(ti("editorSectionAttributesHint"))}</p>
          <div class="editor-attr-grid">${htmlAtributos()}</div>
        </section>

        <section class="panel editor-seccion">
          <h2 class="editor-seccion-titulo">${ico("fotos")}<span>${esc(ti("editorSectionMedia"))}</span></h2>
          <p class="editor-ayuda">${esc(ti("editorSectionMediaHint"))}</p>
          ${TIPOS_MEDIA.map(def => `<div class="editor-media-bloque">
            <div class="editor-media-cab">
              <h3>${ico(def.icono)}<span>${esc(ti(def.etiqueta))}</span></h3>
              <button type="button" class="btn-mini" data-media-accion="agregar" data-media-tipo="${esc(def.tipo)}">${ico("agregar")}<span>${esc(ti(def.agregar))}</span></button>
            </div>
            <div class="editor-media-lista" id="editor-medios-${esc(def.tipo)}">${htmlMedios(def.tipo)}</div>
          </div>`).join("")}
        </section>

        <div class="editor-pie">
          <div class="editor-pie-izq">
            ${!esAlta ? `<button type="button" class="btn-mini editor-peligro" data-accion="eliminar" data-id="${esc(meta.id)}" data-nombre="${esc(estado.borrador.textos[editor.IDIOMA_BASE]?.nombre || ("#" + meta.id))}">${ico("eliminar")}<span>${esc(ti("editorDelete"))}</span></button>` : ""}
          </div>
          <div class="editor-pie-der">
            <a class="btn-mini" href="#/editor">${esc(ti("editorCancel"))}</a>
            <button type="submit" class="btn prim" id="editor-guardar"${estado.guardando ? " disabled" : ""}>${ico("guardar")}<span>${esc(ti(estado.guardando ? "editorSaving" : "editorSave"))}</span></button>
          </div>
        </div>
      </form>
    </div>`;

    conectarFormulario();
  }

  /* ---------- Interacción del formulario ---------- */

  function actualizarPanelTextos() {
    const tabs = $("#editor-tabs");
    if (tabs) tabs.innerHTML = htmlTabsIdioma();
    const panel = $("#editor-textos-panel");
    if (panel) {
      panel.innerHTML = htmlTextosIdioma();
      panel.setAttribute("aria-labelledby", `editor-tab-${estado.idiomaActivo}`);
    }
  }

  function pintarMedios(tipo) {
    const contenedor = $(`#editor-medios-${tipo}`);
    if (contenedor) contenedor.innerHTML = htmlMedios(tipo);
  }

  function actualizarPreviewMedia(tipo, idx) {
    const item = listaLimpia(estado.borrador?.medios?.[tipo])[idx];
    if (!item) return;
    const nodo = $(`.editor-media-item[data-media-tipo="${tipo}"][data-media-idx="${idx}"] .editor-media-preview`);
    if (nodo) nodo.innerHTML = htmlPreviewMedia(tipo, item, idx);
  }

  function estadoGuardando(activo) {
    estado.guardando = activo;
    const boton = $("#editor-guardar");
    if (!boton) return;
    boton.disabled = activo;
    const span = boton.querySelector("span");
    if (span) span.textContent = ti(activo ? "editorSaving" : "editorSave");
  }

  async function guardarFormulario() {
    if (estado.guardando || !estado.borrador || !estado.meta) return;
    const meta = estado.meta;
    const esAlta = meta.esNueva && !meta.modificada;
    const id = esAlta ? editor.siguienteId() : meta.id;
    const preparado = editor.prepararFichas(id, estado.borrador);
    const caja = $("#editor-errores");
    if (preparado.errores.length) {
      estado.errores = preparado.errores;
      if (caja) {
        caja.hidden = false;
        caja.innerHTML = `<strong>${esc(ti("editorErrorsTitle"))}</strong><ul>${preparado.errores.map(err => `<li>${esc(formatearError(err))}</li>`).join("")}</ul>`;
        caja.scrollIntoView({ block: "nearest" });
      }
      return;
    }
    estado.errores = [];
    if (caja) {
      caja.hidden = true;
      caja.innerHTML = "";
    }
    estadoGuardando(true);
    try {
      const resultado = await editor.guardarAve(preparado.fichas, { nueva: esAlta });
      if (!resultado || !resultado.persistido) {
        estadoGuardando(false);
        toast(ti("editorSaveError"), "mal");
        return;
      }
      recargarConAviso("editorSavedToast", {}, true);
    } catch (error) {
      console.error("No se pudo guardar el ave:", error);
      estadoGuardando(false);
      toast(ti("editorSaveError"), "mal");
    }
  }

  function conectarFormulario() {
    const form = $("#editor-form");
    if (!form) return;

    form.addEventListener("submit", e => {
      e.preventDefault();
      guardarFormulario();
    });

    form.addEventListener("input", e => {
      const el = e.target;
      if (!el || !estado.borrador) return;
      if (el.dataset.texto) {
        const partes = el.dataset.texto.split(".");
        const lang = partes[0];
        const campo = partes[1];
        if (estado.borrador.textos[lang]) estado.borrador.textos[lang][campo] = el.value;
      } else if (el.dataset.compartido === "cientifico") {
        estado.borrador.cientifico = el.value;
      } else if (el.dataset.taxonomia) {
        estado.borrador.taxonomia[el.dataset.taxonomia] = el.value;
      } else if (el.dataset.mediaCampo) {
        const tipo = el.dataset.mediaTipo;
        const idx = Number(el.dataset.mediaIdx);
        const campo = el.dataset.mediaCampo;
        const item = listaLimpia(estado.borrador.medios[tipo])[idx];
        if (item) item[campo] = el.value;
      }
    });

    form.addEventListener("change", e => {
      const el = e.target;
      if (!el || !estado.borrador) return;
      if (el.dataset.attrCat) {
        const cat = el.dataset.attrCat;
        const clave = el.dataset.attrClave;
        if (!Array.isArray(estado.borrador.seleccion[cat])) estado.borrador.seleccion[cat] = [];
        if (cat === "conservacion") {
          if (el.checked) estado.borrador.seleccion[cat] = [clave];
          else if (estado.borrador.seleccion[cat][0] === clave) estado.borrador.seleccion[cat] = [];
        } else {
          const conjunto = new Set(estado.borrador.seleccion[cat]);
          if (el.checked) conjunto.add(clave);
          else conjunto.delete(clave);
          estado.borrador.seleccion[cat] = [...conjunto];
        }
        return;
      }
      if (el.dataset.mediaCampo === "ruta" || el.dataset.mediaCampo === "poster") {
        const tipo = el.dataset.mediaTipo;
        const idx = Number(el.dataset.mediaIdx);
        const item = listaLimpia(estado.borrador.medios[tipo])[idx];
        if (item && el.dataset.mediaCampo === "poster") item.poster = el.value;
        if (item && el.dataset.mediaCampo === "ruta") item.ruta = el.value;
        actualizarPreviewMedia(tipo, idx);
      }
    });

    form.addEventListener("click", e => {
      const boton = e.target.closest("button");
      if (!boton || !estado.borrador) return;

      if (boton.dataset.accion === "tab-idioma") {
        const lang = boton.dataset.lang;
        if (editor.IDIOMAS.includes(lang)) {
          estado.idiomaActivo = lang;
          actualizarPanelTextos();
        }
        return;
      }

      if (boton.dataset.accion === "copiar-es") {
        const destino = estado.idiomaActivo;
        if (destino === editor.IDIOMA_BASE) return;
        const origen = estado.borrador.textos[editor.IDIOMA_BASE];
        const tx = estado.borrador.textos[destino];
        ["nombre", "descripcion", "nidificacion", "dimorfismo"].forEach(campo => {
          tx[campo] = origen[campo] || "";
        });
        actualizarPanelTextos();
        return;
      }

      if (boton.dataset.accion === "eliminar") {
        eliminarAve(Number(boton.dataset.id), boton.dataset.nombre || "", boton);
        return;
      }

      if (boton.dataset.mediaAccion) {
        const tipo = boton.dataset.mediaTipo;
        const accion = boton.dataset.mediaAccion;
        const idx = Number(boton.dataset.mediaIdx);
        if (!estado.borrador.medios[tipo]) estado.borrador.medios[tipo] = [];
        const lista = estado.borrador.medios[tipo];
        if (accion === "agregar") {
          lista.push(itemMediaVacio(tipo));
          pintarMedios(tipo);
          const entradas = $$(`#editor-medios-${tipo} [data-media-campo="ruta"]`);
          entradas[entradas.length - 1]?.focus();
        } else if (accion === "quitar" && idx >= 0 && idx < lista.length) {
          lista.splice(idx, 1);
          pintarMedios(tipo);
        } else if (accion === "subir" && idx > 0) {
          [lista[idx - 1], lista[idx]] = [lista[idx], lista[idx - 1]];
          pintarMedios(tipo);
        } else if (accion === "bajar" && idx >= 0 && idx < lista.length - 1) {
          [lista[idx + 1], lista[idx]] = [lista[idx], lista[idx + 1]];
          pintarMedios(tipo);
        }
      }
    });
  }

  /* ---------- Carga de la vista ---------- */

  function vistaNoEncontrada() {
    document.title = `Guatiní — ${ti("speciesNotFound")}`;
    app().innerHTML = `<div class="editor-vista">
      <a class="volver" href="#/editor">${ico("atras")}<span>${esc(ti("editorBackToList"))}</span></a>
      <div class="panel panel-404">
        <span class="icono-404" aria-hidden="true">${ico("sin-resultados")}</span>
        <h1>${esc(ti("speciesNotFound"))}</h1>
        <div class="acciones-404"><a class="btn prim" href="#/editor">${esc(ti("editorBackToList"))}</a></div>
      </div>
    </div>`;
  }

  function vistaCargando() {
    document.title = `Guatiní — ${ti("editorTitle")}`;
    app().innerHTML = `<div class="editor-vista">
      <a class="volver" href="#/editor">${ico("atras")}<span>${esc(ti("editorBackToList"))}</span></a>
      <div class="panel editor-cargando" role="status">${ico("aves")}<span>${esc(ti("editorLoading"))}</span></div>
    </div>`;
  }

  async function cargarFormulario(id, token) {
    try {
      const ave = await editor.cargarAve(id);
      if (token !== estado.token) return;
      if (!ave) {
        estado.cargando = false;
        vistaNoEncontrada();
        return;
      }
      estado.borrador = editor.borradorDesdeFichas(ave.fichas);
      estado.meta = ave;
      estado.cargando = false;
      estado.idiomaActivo = idiomaUI();
      vistaFormulario();
    } catch (error) {
      console.error("No se pudo cargar el ave para editar:", error);
      if (token !== estado.token) return;
      estado.cargando = false;
      vistaNoEncontrada();
    }
  }

  function vistaEditor(param) {
    if (recargando) return;
    const token = ++estado.token;
    G.core.state.vista = "editor";
    mostrarFlash();

    const ruta = String(param || "").trim();
    if (!ruta) {
      estado.busqueda = estado.busqueda || "";
      vistaLista();
      return;
    }

    const clave = ruta === "nueva" ? "nueva" : (/^\d+$/.test(ruta) ? String(Number(ruta)) : "");
    if (!clave) {
      estado.vista = "form";
      estado.borrador = null;
      estado.cargando = false;
      vistaNoEncontrada();
      return;
    }

    // Cambio de idioma de la interfaz sobre el mismo formulario: conservar borrador.
    if (estado.vista === "form" && estado.claveForm === clave && estado.borrador) {
      vistaFormulario();
      return;
    }

    estado.vista = "form";
    estado.claveForm = clave;
    estado.borrador = null;
    estado.meta = null;
    estado.errores = [];
    estado.guardando = false;

    if (clave === "nueva") {
      estado.cargando = false;
      estado.borrador = borradorNuevo();
      estado.meta = { id: editor.siguienteId(), slug: "", esNueva: true, modificada: false };
      estado.idiomaActivo = editor.IDIOMA_BASE;
      vistaFormulario();
      return;
    }

    estado.cargando = true;
    estado.idiomaActivo = idiomaUI();
    vistaCargando();
    cargarFormulario(clave, token);
  }

  G.views.editor = vistaEditor;
})(window.Guatini);
