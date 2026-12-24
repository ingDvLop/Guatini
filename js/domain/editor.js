/* ============================================================
   Dominio: editor local de aves (fase 01).
   Guarda una capa de cambios (altas, bajas y fichas completas) en
   IndexedDB con respaldo en localStorage, la aplica antes de cargar
   las fichas y prepara la exportación de la cabecera y las fichas
   modificadas en un ZIP, además de copias JSON de seguridad.
   ============================================================ */
(function (G) {
  "use strict";

  const { norm, esExterna, urlExterna, youtubeId, vimeoId } = G.core.utils;

  const IDIOMAS = ["es", "en", "pt"];
  const IDIOMA_BASE = "es";
  const CATEGORIAS = ["conservacion", "endemismo", "habitat", "dieta", "actividad", "abundancia"];
  const TIPOS_MEDIA = ["fotos", "sonidos", "videos"];
  const CAMPOS_COMUNES = ["cientifico", "taxonomia", "fotos", "sonidos", "videos"];
  const VERSION = 1;
  const RUTA_DATOS = "js/data/";
  const DB_NOMBRE = "guatini-editor";
  const DB_VERSION = 1;
  const DB_STORE = "estado";
  const DB_CLAVE = "overlay";
  const CLAVE_LOCAL = "guatini_editor_overlay";

  const ICONOS_DIETA = {
    mamiferos: "mamifero",
    reptiles: "reptil",
    aves: "ave",
    insectos: "insecto",
    frutas: "fruta",
    crustaceos: "crustaceo",
    moluscos: "molusco",
    semillas: "semilla",
    flores: "flor",
  };

  // Copia de la cabecera original ANTES de aplicar los cambios locales.
  const BASE_HEADER = clonar({
    meta: GUATINI.meta,
    textos: GUATINI.textos,
    filtros: GUATINI.filtros,
    especies: GUATINI.especies || [],
    fichas: {},
  });
  const BASE_ENTRADAS = new Map(BASE_HEADER.especies.map(e => [e.id, clonar(e)]));
  const BASE_IDS = new Set(BASE_ENTRADAS.keys());
  const BASE_SLUGS = new Set(
    BASE_HEADER.especies.map(e => slugDesdeArchivo(e.archivos && e.archivos.es)).filter(Boolean)
  );
  const MAX_ID_BASE = BASE_HEADER.especies.reduce((max, e) => Math.max(max, Number(e.id) || 0), 0);

  let overlay = vacio();
  let memoria = null;
  let listo = false;
  const enVuelo = new Map();

  /* ---------- Utilidades generales ---------- */

  function vacio() {
    return { version: VERSION, actualizado: null, eliminadas: [], nuevas: [], fichas: {} };
  }

  function clonar(valor) {
    return JSON.parse(JSON.stringify(valor));
  }

  function texto(valor) {
    return String(valor ?? "").trim();
  }

  function canonico(valor) {
    if (Array.isArray(valor)) return "[" + valor.map(canonico).join(",") + "]";
    if (valor && typeof valor === "object") {
      return "{" + Object.keys(valor).sort()
        .map(k => JSON.stringify(k) + ":" + canonico(valor[k])).join(",") + "}";
    }
    return JSON.stringify(valor);
  }

  function slugDesdeArchivo(rel) {
    const m = /^especies\/([a-z0-9-]+)\.es\.js$/.exec(String(rel ?? "").trim().replace(/\\/g, "/"));
    return m ? m[1] : "";
  }

  function archivosDeNueva(slug) {
    return {
      es: `especies/${slug}.es.js`,
      en: `especies/${slug}.en.js`,
      pt: `especies/${slug}.pt.js`,
    };
  }

  function slugDe(id) {
    const base = BASE_ENTRADAS.get(Number(id));
    if (base) return slugDesdeArchivo(base.archivos && base.archivos.es) || ("ave-" + id);
    const nueva = overlay.nuevas.find(n => n.id === Number(id));
    return nueva ? nueva.slug : "";
  }

  function slugEnUso(slug, excluirId) {
    if (BASE_SLUGS.has(slug)) return true;
    return overlay.nuevas.some(n => n.id !== excluirId && n.slug === slug);
  }

  function generarSlug(nombre, id) {
    const base = norm(nombre).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || ("ave-" + id);
    let slug = base;
    let n = 2;
    while (slugEnUso(slug, id)) {
      slug = base + "-" + n;
      n++;
    }
    return slug;
  }

  function siguienteId() {
    let max = MAX_ID_BASE;
    overlay.nuevas.forEach(n => { max = Math.max(max, Number(n.id) || 0); });
    Object.keys(overlay.fichas).forEach(k => { max = Math.max(max, Number(k) || 0); });
    return max + 1;
  }

  /* ---------- Catálogo de atributos ---------- */

  function datosFiltros(lang) {
    const todos = BASE_HEADER.filtros || {};
    return todos[lang] || todos[IDIOMA_BASE] || { categorias: {}, opciones: {} };
  }

  function catalogoCategoria(lang, cat) {
    const fl = datosFiltros(lang);
    return (fl.categorias && fl.categorias[cat]) ||
      (datosFiltros(IDIOMA_BASE).categorias && datosFiltros(IDIOMA_BASE).categorias[cat]) || cat;
  }

  function catalogoOpciones(lang, cat) {
    const fl = datosFiltros(lang);
    const ops = fl.opciones && fl.opciones[cat];
    const lista = Array.isArray(ops) && ops.length ? ops : (datosFiltros(IDIOMA_BASE).opciones && datosFiltros(IDIOMA_BASE).opciones[cat]);
    return Array.isArray(lista) ? lista.map(o => ({ clave: o.clave, nombre: o.nombre })) : [];
  }

  function opcionCatalogo(lang, cat, clave) {
    return catalogoOpciones(lang, cat).find(o => o.clave === clave) || null;
  }

  function iconoAtributo(cat, clave) {
    if (cat === "conservacion") return "conservacion";
    if (cat === "endemismo") {
      if (clave === "cuba" || String(clave).startsWith("cuba-")) return "cuba";
      return "region";
    }
    if (cat === "dieta") return ICONOS_DIETA[clave] || "dieta";
    const directos = {
      diurno: "diurno", crepuscular: "crepuscular", nocturno: "nocturno",
      alto: "alto", medio: "medio", bajo: "bajo",
      manglar: "manglar", "vegetacion-costera": "vegetacion-costera", humedal: "humedal",
      sabana: "sabana", pueblo: "pueblo", bosque: "bosque", pinar: "pinar",
    };
    if (CATEGORIAS.includes(cat) && directos[clave]) return directos[clave];
    return ICONOS_CATEGORIA[cat] || "info";
  }

  const ICONOS_CATEGORIA = {
    conservacion: "conservacion",
    endemismo: "endemismo",
    habitat: "habitat",
    dieta: "dieta",
    actividad: "actividad",
    abundancia: "abundancia",
  };

  /* ---------- Validación y construcción de fichas ---------- */

  function urlHttpsValida(url) {
    if (!/^https:\/\//i.test(url) || /\s/.test(url)) return false;
    let parsed;
    try { parsed = new URL(url); } catch (_) { return false; }
    const host = (parsed.hostname || "").toLowerCase();
    return Boolean(host && host.includes("."));
  }

  function validarVideoExterno(url, n, errores) {
    let host = "";
    try { host = new URL(url).hostname.toLowerCase(); } catch (_) { return false; }
    if (host.includes("youtube") || host === "youtu.be") {
      if (!youtubeId(url)) {
        errores.push({ clave: "editorErrVideoYoutube", n });
        return false;
      }
    } else if (host.includes("vimeo")) {
      if (!vimeoId(url)) {
        errores.push({ clave: "editorErrVideoVimeo", n });
        return false;
      }
    }
    return true;
  }

  function normalizarRutaLocal(ruta, tipo, n, errores) {
    let local = ruta.replace(/\\/g, "/");
    if (local.startsWith("assets/")) local = local.slice(7);
    const partes = local.split("/");
    if (!local || local.startsWith("/") || /^[A-Za-z]:/.test(local) ||
        partes.some(p => p === "" || p === "..")) {
      errores.push({ clave: "editorErrMediaLocal", tipo, n });
      return null;
    }
    const prefijos = tipo === "fotos"
      ? ["image/", "thumbs/image/"]
      : tipo === "sonidos" ? ["audio/"] : ["video/"];
    if (!prefijos.some(p => local.startsWith(p))) {
      errores.push({ clave: "editorErrMediaPrefix", tipo, n, prefijo: prefijos[0] });
      return null;
    }
    return local;
  }

  function normalizarRutaMedia(valor, tipo, n, errores) {
    const ruta = texto(valor);
    if (!ruta) {
      errores.push({ clave: "editorErrMediaRoute", tipo, n });
      return null;
    }
    if (esExterna(ruta)) {
      const url = urlExterna(ruta);
      if (!urlHttpsValida(url)) {
        errores.push({ clave: "editorErrMediaUrl", tipo, n });
        return null;
      }
      if (tipo === "videos" && !validarVideoExterno(url, n, errores)) return null;
      return url;
    }
    return normalizarRutaLocal(ruta, tipo, n, errores);
  }

  function normalizarRutaPoster(valor, n, errores) {
    const ruta = texto(valor);
    if (!ruta) return "";
    if (esExterna(ruta)) {
      const url = urlExterna(ruta);
      if (!urlHttpsValida(url)) {
        errores.push({ clave: "editorErrPoster", n });
        return "";
      }
      return url;
    }
    let local = ruta.replace(/\\/g, "/");
    if (local.startsWith("assets/")) local = local.slice(7);
    const partes = local.split("/");
    if (!local || local.startsWith("/") || /^[A-Za-z]:/.test(local) ||
        partes.some(p => p === "" || p === "..") ||
        !["video/", "image/", "thumbs/image/"].some(p => local.startsWith(p))) {
      errores.push({ clave: "editorErrPoster", n });
      return "";
    }
    return local;
  }

  function leerCoordenada(valor, limite) {
    if (valor === null || valor === undefined) return { ok: true, valor: null };
    if (typeof valor === "string") {
      const s = valor.trim().replace(",", ".");
      if (!s) return { ok: true, valor: null };
      const n = Number(s);
      if (!Number.isFinite(n) || n < -limite || n > limite) return { ok: false, valor: null };
      return { ok: true, valor: n };
    }
    if (typeof valor === "number" && Number.isFinite(valor) && valor >= -limite && valor <= limite) {
      return { ok: true, valor };
    }
    return { ok: false, valor: null };
  }

  /**
   * Convierte el borrador del formulario en tres fichas idénticas en sus
   * campos comunes y localizadas en sus textos y nombres de atributos.
   */
  function prepararFichas(id, borrador) {
    const errores = [];
    const numeroId = Number(id);
    const b = borrador || {};

    const cientifico = texto(b.cientifico);
    if (!cientifico) errores.push({ clave: "editorErrRequired", campoKey: "editorFieldCientifico" });

    const tax = b.taxonomia || {};
    const taxonomia = {
      genero: texto(tax.genero),
      familia: texto(tax.familia),
      orden: texto(tax.orden),
    };
    if (!taxonomia.genero) errores.push({ clave: "editorErrRequired", campoKey: "editorFieldGenero" });
    if (!taxonomia.familia) errores.push({ clave: "editorErrRequired", campoKey: "editorFieldFamilia" });
    if (!taxonomia.orden) errores.push({ clave: "editorErrRequired", campoKey: "editorFieldOrden" });

    const textos = {};
    for (const lang of IDIOMAS) {
      const tx = (b.textos && b.textos[lang]) || {};
      const nombre = texto(tx.nombre);
      const descripcion = texto(tx.descripcion);
      if (!nombre) errores.push({ clave: "editorErrRequiredLang", campoKey: "editorFieldNombre", idioma: lang });
      if (!descripcion) errores.push({ clave: "editorErrRequiredLang", campoKey: "editorFieldDescripcion", idioma: lang });
      textos[lang] = {
        nombre,
        descripcion,
        nidificacion: texto(tx.nidificacion) || null,
        dimorfismo: texto(tx.dimorfismo) || null,
      };
    }

    const seleccion = {};
    for (const cat of CATEGORIAS) {
      const orden = catalogoOpciones(IDIOMA_BASE, cat).map(o => o.clave);
      const claves = [];
      const entrada = b.seleccion && b.seleccion[cat];
      if (Array.isArray(entrada)) {
        for (const clave of entrada) {
          if (typeof clave === "string" && !claves.includes(clave)) claves.push(clave);
        }
      }
      if (!claves.length) errores.push({ clave: "editorErrAttributeRequired", categoria: cat });
      if (cat === "conservacion" && claves.length > 1) {
        errores.push({ clave: "editorErrAttributeSingle", categoria: cat });
      }
      const desconocida = claves.find(c => !orden.includes(c));
      if (desconocida) errores.push({ clave: "editorErrAttributeKey", categoria: cat, clave: desconocida });
      seleccion[cat] = orden.filter(c => claves.includes(c));
    }

    const medios = {};
    for (const tipo of TIPOS_MEDIA) {
      const entrada = Array.isArray(b.medios && b.medios[tipo]) ? b.medios[tipo] : [];
      medios[tipo] = [];
      entrada.forEach((item, idx) => {
        const n = idx + 1;
        const it = item || {};
        const ruta = normalizarRutaMedia(it.ruta, tipo, n, errores);
        let poster = "";
        if (tipo === "videos" && texto(it.poster)) {
          poster = normalizarRutaPoster(it.poster, n, errores);
        }
        const lat = leerCoordenada(it.lat, 90);
        const lon = leerCoordenada(it.lon, 180);
        if (!lat.ok) errores.push({ clave: "editorErrCoord", tipo, n, campo: "lat", min: -90, max: 90 });
        if (!lon.ok) errores.push({ clave: "editorErrCoord", tipo, n, campo: "lon", min: -180, max: 180 });
        if (lat.ok && lon.ok && ((lat.valor === null) !== (lon.valor === null))) {
          errores.push({ clave: "editorErrCoordsPair", tipo, n });
        }
        const obj = {
          ruta: ruta || "",
          fecha: texto(it.fecha),
          lat: lat.ok ? lat.valor : null,
          lon: lon.ok ? lon.valor : null,
          autor: texto(it.autor),
          licencia: texto(it.licencia),
        };
        if (tipo === "videos" && poster) obj.poster = poster;
        medios[tipo].push(obj);
      });
    }

    if (errores.length) return { fichas: null, errores };

    const fichas = {};
    for (const lang of IDIOMAS) {
      const atributos = {};
      let faltanOpciones = false;
      for (const cat of CATEGORIAS) {
        atributos[cat] = [];
        for (const clave of seleccion[cat]) {
          const op = opcionCatalogo(lang, cat, clave);
          if (!op) {
            errores.push({ clave: "editorErrAttributeKey", categoria: cat, clave });
            faltanOpciones = true;
            continue;
          }
          atributos[cat].push({ clave, nombre: op.nombre, icono: iconoAtributo(cat, clave) });
        }
      }
      if (faltanOpciones) continue;
      fichas[lang] = {
        id: numeroId,
        idioma: lang,
        nombre: textos[lang].nombre,
        cientifico,
        descripcion: textos[lang].descripcion,
        nidificacion: textos[lang].nidificacion,
        dimorfismo: textos[lang].dimorfismo,
        taxonomia: { genero: taxonomia.genero, familia: taxonomia.familia, orden: taxonomia.orden },
        atributos,
        fotos: clonar(medios.fotos),
        sonidos: clonar(medios.sonidos),
        videos: clonar(medios.videos),
      };
    }

    if (errores.length) return { fichas: null, errores };
    return { fichas, errores: [] };
  }

  function borradorDesdeFichas(porIdioma) {
    const base = porIdioma[IDIOMA_BASE] || {};
    const textos = {};
    for (const lang of IDIOMAS) {
      const f = porIdioma[lang] || {};
      textos[lang] = {
        nombre: typeof f.nombre === "string" ? f.nombre : "",
        descripcion: typeof f.descripcion === "string" ? f.descripcion : "",
        nidificacion: typeof f.nidificacion === "string" ? f.nidificacion : "",
        dimorfismo: typeof f.dimorfismo === "string" ? f.dimorfismo : "",
      };
    }
    const seleccion = {};
    for (const cat of CATEGORIAS) {
      const lista = base.atributos && Array.isArray(base.atributos[cat]) ? base.atributos[cat] : [];
      seleccion[cat] = lista.map(a => (a && typeof a.clave === "string" ? a.clave : "")).filter(Boolean);
    }
    const medios = {};
    for (const tipo of TIPOS_MEDIA) {
      const lista = Array.isArray(base[tipo]) ? base[tipo] : [];
      medios[tipo] = lista.map(it => {
        const obj = {
          ruta: it && it.ruta !== undefined && it.ruta !== null ? String(it.ruta) : "",
          fecha: it && it.fecha !== undefined && it.fecha !== null ? String(it.fecha) : "",
          autor: it && it.autor !== undefined && it.autor !== null ? String(it.autor) : "",
          licencia: it && it.licencia !== undefined && it.licencia !== null ? String(it.licencia) : "",
          lat: it && it.lat !== undefined && it.lat !== null ? String(it.lat) : "",
          lon: it && it.lon !== undefined && it.lon !== null ? String(it.lon) : "",
        };
        if (tipo === "videos" && it && it.poster) obj.poster = String(it.poster);
        return obj;
      });
    }
    const tax = base.taxonomia && typeof base.taxonomia === "object" ? base.taxonomia : {};
    return {
      cientifico: typeof base.cientifico === "string" ? base.cientifico : "",
      taxonomia: {
        genero: typeof tax.genero === "string" ? tax.genero : "",
        familia: typeof tax.familia === "string" ? tax.familia : "",
        orden: typeof tax.orden === "string" ? tax.orden : "",
      },
      textos,
      seleccion,
      medios,
    };
  }

  /* ---------- Almacenamiento (IndexedDB + localStorage + memoria) ---------- */

  function abrirDB() {
    return new Promise((resolve, reject) => {
      let terminado = false;
      let request;
      const fallar = err => {
        if (terminado) return;
        terminado = true;
        reject(err || new Error("IndexedDB no disponible"));
      };
      try {
        if (typeof indexedDB === "undefined") throw new Error("IndexedDB no disponible");
        request = indexedDB.open(DB_NOMBRE, DB_VERSION);
      } catch (error) { fallar(error); return; }
      const temporizador = setTimeout(() => fallar(new Error("IndexedDB sin respuesta")), 1500);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
      };
      request.onsuccess = () => {
        clearTimeout(temporizador);
        if (terminado) { try { request.result.close(); } catch (_) {} return; }
        terminado = true;
        resolve(request.result);
      };
      request.onerror = () => { clearTimeout(temporizador); fallar(request.error); };
      request.onblocked = () => { clearTimeout(temporizador); fallar(new Error("IndexedDB bloqueada")); };
    });
  }

  async function leerIDB() {
    const db = await abrirDB();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, "readonly");
        const req = tx.objectStore(DB_STORE).get(DB_CLAVE);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => reject(req.error || new Error("Error de lectura"));
        tx.onabort = () => reject(tx.error || new Error("Lectura abortada"));
      });
    } finally {
      try { db.close(); } catch (_) {}
    }
  }

  async function escribirIDB(serial) {
    const db = await abrirDB();
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).put(serial, DB_CLAVE);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error("Error de escritura"));
        tx.onabort = () => reject(tx.error || new Error("Escritura abortada"));
      });
    } finally {
      try { db.close(); } catch (_) {}
    }
  }

  async function leerAlmacen() {
    let idbOk = false;
    try {
      const dato = await leerIDB();
      idbOk = true;
      if (dato) return JSON.parse(dato);
    } catch (_) { /* se intenta localStorage */ }
    try {
      const local = localStorage.getItem(CLAVE_LOCAL);
      if (local) return JSON.parse(local);
    } catch (_) { /* se intenta memoria */ }
    if (!idbOk && memoria) return clonar(memoria);
    return null;
  }

  async function escribirAlmacen(datos) {
    const serial = JSON.stringify(datos);
    let persistido = false;
    try {
      localStorage.setItem(CLAVE_LOCAL, serial);
      persistido = true;
    } catch (_) {}
    try {
      await escribirIDB(serial);
      persistido = true;
    } catch (_) {}
    memoria = clonar(datos);
    return persistido;
  }

  /* ---------- Normalización de la capa local ---------- */

  function normalizarAlmacenado(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return vacio();
    const o = vacio();
    if (Array.isArray(raw.eliminadas)) {
      for (const x of raw.eliminadas) {
        if (Number.isInteger(x) && BASE_IDS.has(x) && !o.eliminadas.includes(x)) o.eliminadas.push(x);
      }
    }
    if (Array.isArray(raw.nuevas)) {
      for (const x of raw.nuevas) {
        if (!x || typeof x !== "object") continue;
        const id = Number(x.id);
        const slug = String(x.slug || "");
        if (!Number.isInteger(id) || id < 1 || BASE_IDS.has(id)) continue;
        if (o.nuevas.some(n => n.id === id || n.slug === slug)) continue;
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || BASE_SLUGS.has(slug)) continue;
        o.nuevas.push({ id, slug });
      }
    }
    const eliminadas = new Set(o.eliminadas);
    const nuevas = new Set(o.nuevas.map(n => n.id));
    if (raw.fichas && typeof raw.fichas === "object" && !Array.isArray(raw.fichas)) {
      for (const key of Object.keys(raw.fichas)) {
        if (!/^\d+$/.test(key)) continue;
        const id = Number(key);
        if (eliminadas.has(id)) continue;
        if (!BASE_IDS.has(id) && !nuevas.has(id)) continue;
        const porIdioma = raw.fichas[key];
        if (!porIdioma || typeof porIdioma !== "object" || Array.isArray(porIdioma)) continue;
        let completo = true;
        for (const lang of IDIOMAS) {
          const f = porIdioma[lang];
          if (!f || typeof f !== "object" || Array.isArray(f) || f.id !== id || f.idioma !== lang) {
            completo = false;
            break;
          }
        }
        if (!completo) continue;
        const prep = prepararFichas(id, borradorDesdeFichas(porIdioma));
        if (prep.errores.length || !prep.fichas) continue;
        o.fichas[key] = prep.fichas;
      }
    }
    const conFicha = new Set(Object.keys(o.fichas));
    o.nuevas = o.nuevas.filter(n => conFicha.has(String(n.id)));
    o.actualizado = typeof raw.actualizado === "string" ? raw.actualizado : null;
    return o;
  }

  function normalizarOverlayImportado(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    if (raw.version !== undefined && raw.version !== VERSION) return null;
    const eliminadasRaw = raw.eliminadas === undefined ? [] : raw.eliminadas;
    const nuevasRaw = raw.nuevas === undefined ? [] : raw.nuevas;
    const fichasRaw = raw.fichas === undefined ? {} : raw.fichas;
    if (!Array.isArray(eliminadasRaw) || !Array.isArray(nuevasRaw) ||
        !fichasRaw || typeof fichasRaw !== "object" || Array.isArray(fichasRaw)) return null;

    const o = vacio();
    for (const x of eliminadasRaw) {
      if (!Number.isInteger(x) || !BASE_IDS.has(x) || o.eliminadas.includes(x)) return null;
      o.eliminadas.push(x);
    }
    const eliminadas = new Set(o.eliminadas);
    const slugs = new Set();
    for (const x of nuevasRaw) {
      if (!x || typeof x !== "object" || Array.isArray(x)) return null;
      const id = x.id;
      const slug = x.slug;
      if (!Number.isInteger(id) || id < 1 || BASE_IDS.has(id) || o.nuevas.some(n => n.id === id)) return null;
      if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
      if (BASE_SLUGS.has(slug) || slugs.has(slug)) return null;
      slugs.add(slug);
      o.nuevas.push({ id, slug });
    }
    const nuevas = new Set(o.nuevas.map(n => n.id));

    for (const key of Object.keys(fichasRaw)) {
      if (!/^\d+$/.test(key)) return null;
      const id = Number(key);
      if (eliminadas.has(id)) return null;
      if (!BASE_IDS.has(id) && !nuevas.has(id)) return null;
      const porIdioma = fichasRaw[key];
      if (!porIdioma || typeof porIdioma !== "object" || Array.isArray(porIdioma)) return null;
      for (const lang of IDIOMAS) {
        const f = porIdioma[lang];
        if (!f || typeof f !== "object" || Array.isArray(f) || f.id !== id || f.idioma !== lang) return null;
      }
      for (const lang of IDIOMAS) {
        if (lang === IDIOMA_BASE) continue;
        for (const campo of CAMPOS_COMUNES) {
          if (canonico(porIdioma[lang][campo]) !== canonico(porIdioma[IDIOMA_BASE][campo])) return null;
        }
      }
      const prep = prepararFichas(id, borradorDesdeFichas(porIdioma));
      if (prep.errores.length || !prep.fichas) return null;
      o.fichas[key] = prep.fichas;
    }
    for (const n of o.nuevas) {
      if (!o.fichas[String(n.id)]) return null;
    }
    o.actualizado = typeof raw.actualizado === "string" ? raw.actualizado : new Date().toISOString();
    return o;
  }

  /* ---------- Aplicación de la capa local a los datos globales ---------- */

  function aplicarOverlay() {
    const eliminadas = new Set(overlay.eliminadas);
    const lista = [];
    for (const entrada of BASE_HEADER.especies) {
      if (!eliminadas.has(entrada.id)) lista.push(clonar(entrada));
    }
    for (const nueva of overlay.nuevas) {
      if (eliminadas.has(nueva.id) || lista.some(e => e.id === nueva.id)) continue;
      lista.push({ id: nueva.id, archivos: archivosDeNueva(nueva.slug) });
    }
    GUATINI.especies = lista;
    if (!GUATINI.fichas) GUATINI.fichas = {};
    for (const clave of Object.keys(GUATINI.fichas)) delete GUATINI.fichas[clave];
    for (const key of Object.keys(overlay.fichas)) {
      const id = Number(key);
      if (eliminadas.has(id) || !lista.some(e => e.id === id)) continue;
      for (const lang of IDIOMAS) {
        const ficha = overlay.fichas[key] && overlay.fichas[key][lang];
        if (ficha) GUATINI.fichas[key + "." + lang] = clonar(ficha);
      }
    }
  }

  async function inicializar() {
    if (listo) return resumen();
    let raw = null;
    try { raw = await leerAlmacen(); } catch (_) { raw = null; }
    overlay = normalizarAlmacenado(raw);
    aplicarOverlay();
    listo = true;
    return resumen();
  }

  /* ---------- Carga de fichas base para editar ---------- */

  function inyectarFicha(clave, rel) {
    if (GUATINI.fichas[clave]) return Promise.resolve(true);
    if (enVuelo.has(clave)) return enVuelo.get(clave);
    const promesa = new Promise(resolve => {
      const script = document.createElement("script");
      script.src = RUTA_DATOS + rel;
      script.async = false;
      script.dataset.ficha = clave;
      script.addEventListener("load", () => resolve(Boolean(GUATINI.fichas[clave])));
      script.addEventListener("error", () => { script.remove(); resolve(false); });
      document.head.appendChild(script);
    });
    enVuelo.set(clave, promesa);
    promesa.then(ok => { if (!ok) enVuelo.delete(clave); });
    return promesa;
  }

  /** Nombre original de una especie base (también si está eliminada localmente). */
  async function nombreBase(valorId, lang) {
    const id = Number(valorId);
    if (!Number.isInteger(id) || !BASE_IDS.has(id)) return "";
    const entrada = BASE_ENTRADAS.get(id);
    const idioma = IDIOMAS.includes(lang) ? lang : IDIOMA_BASE;
    const intentos = idioma === IDIOMA_BASE ? [IDIOMA_BASE] : [idioma, IDIOMA_BASE];
    for (const l of intentos) {
      const rel = entrada && entrada.archivos && entrada.archivos[l];
      if (!rel) continue;
      const clave = id + "." + l;
      if (!GUATINI.fichas[clave]) await inyectarFicha(clave, rel);
      const ficha = GUATINI.fichas[clave];
      if (ficha && ficha.nombre) return ficha.nombre;
    }
    return "";
  }

  async function cargarAve(valorId) {
    const id = Number(valorId);
    if (!Number.isInteger(id) || id < 1) return null;
    const entradaBase = BASE_ENTRADAS.get(id);
    const nueva = overlay.nuevas.find(n => n.id === id);
    if ((!entradaBase && !nueva) || overlay.eliminadas.includes(id)) return null;

    const enOverlay = overlay.fichas[String(id)];
    let fichas = {};
    if (enOverlay) {
      for (const lang of IDIOMAS) if (enOverlay[lang]) fichas[lang] = clonar(enOverlay[lang]);
    }
    if (!fichas.es && entradaBase) {
      await Promise.all(IDIOMAS.map(async lang => {
        const rel = entradaBase.archivos && entradaBase.archivos[lang];
        if (!rel) return;
        const clave = id + "." + lang;
        if (!GUATINI.fichas[clave]) await inyectarFicha(clave, rel);
        if (GUATINI.fichas[clave]) fichas[lang] = clonar(GUATINI.fichas[clave]);
      }));
    }
    if (fichas.es) {
      for (const lang of IDIOMAS) {
        if (!fichas[lang]) {
          const copia = clonar(fichas.es);
          copia.idioma = lang;
          fichas[lang] = copia;
        }
      }
    }
    if (!fichas.es) return null;
    return {
      id,
      slug: slugDe(id),
      esNueva: Boolean(nueva) && !entradaBase,
      modificada: Boolean(enOverlay),
      fichas,
    };
  }

  /* ---------- Resumen y operaciones CRUD ---------- */

  function resumen() {
    const eliminadas = overlay.eliminadas.slice();
    const eliminadasSet = new Set(eliminadas);
    const modificadas = Object.keys(overlay.fichas)
      .map(Number)
      .filter(id => BASE_IDS.has(id) && !eliminadasSet.has(id));
    const nuevas = overlay.nuevas.map(n => ({ id: n.id, slug: n.slug }));
    const total = modificadas.length + nuevas.length + eliminadas.length;
    return {
      version: VERSION,
      actualizado: overlay.actualizado,
      modificadas,
      nuevas,
      eliminadas,
      total,
      hayCambios: total > 0,
    };
  }

  function esNueva(valorId) {
    return overlay.nuevas.some(n => n.id === Number(valorId));
  }

  function estaModificada(valorId) {
    const id = Number(valorId);
    return Boolean(overlay.fichas[String(id)]) && !overlay.eliminadas.includes(id);
  }

  async function guardarAve(fichas, opciones = {}) {
    if (!fichas || !fichas[IDIOMA_BASE]) throw new Error("Ficha no válida");
    const esNuevaAve = Boolean(opciones.nueva);
    let id = Number(fichas[IDIOMA_BASE].id);
    if (esNuevaAve) {
      const yaExiste = overlay.nuevas.some(n => n.id === id);
      if (!yaExiste) {
        id = siguienteId();
        const slug = generarSlug(fichas[IDIOMA_BASE].nombre, id);
        overlay.nuevas.push({ id, slug });
      }
    } else {
      const existe = (BASE_IDS.has(id) || overlay.nuevas.some(n => n.id === id)) &&
        !overlay.eliminadas.includes(id);
      if (!Number.isInteger(id) || id < 1 || !existe) throw new Error("La especie indicada no existe");
    }
    const copia = {};
    for (const lang of IDIOMAS) {
      if (!fichas[lang]) throw new Error("Faltan textos en " + lang);
      const f = clonar(fichas[lang]);
      f.id = id;
      f.idioma = lang;
      copia[lang] = f;
    }
    overlay.fichas[String(id)] = copia;
    overlay.actualizado = new Date().toISOString();
    const persistido = await escribirAlmacen(overlay);
    return { id, slug: slugDe(id), persistido };
  }

  async function eliminarAve(valorId) {
    const id = Number(valorId);
    if (!Number.isInteger(id) || id < 1) return { ok: false };
    const eraBase = BASE_IDS.has(id);
    const eraNueva = overlay.nuevas.some(n => n.id === id);
    if (!eraBase && !eraNueva) return { ok: false };
    if (eraBase && !overlay.eliminadas.includes(id)) overlay.eliminadas.push(id);
    if (eraNueva) overlay.nuevas = overlay.nuevas.filter(n => n.id !== id);
    delete overlay.fichas[String(id)];
    overlay.actualizado = new Date().toISOString();
    const persistido = await escribirAlmacen(overlay);
    return { ok: true, id, persistido };
  }

  async function restaurarAve(valorId) {
    const id = Number(valorId);
    if (!Number.isInteger(id) || id < 1) return { ok: false };
    if (overlay.nuevas.some(n => n.id === id)) return eliminarAve(id);
    if (!BASE_IDS.has(id)) return { ok: false };
    delete overlay.fichas[String(id)];
    overlay.eliminadas = overlay.eliminadas.filter(x => x !== id);
    overlay.actualizado = new Date().toISOString();
    const persistido = await escribirAlmacen(overlay);
    return { ok: true, id, persistido };
  }

  async function reiniciar() {
    overlay = vacio();
    overlay.actualizado = new Date().toISOString();
    const persistido = await escribirAlmacen(overlay);
    return { ok: true, persistido };
  }

  /* ---------- Copias de seguridad y exportación ---------- */

  function crearCopia() {
    return {
      app: "Guatiní",
      tipo: "guatini-editor",
      version: VERSION,
      exportado: new Date().toISOString(),
      overlay: clonar(overlay),
    };
  }

  async function importarCopia(textoJson) {
    let parsed;
    try { parsed = JSON.parse(String(textoJson || "")); } catch (_) { return { ok: false, error: "formato" }; }
    let raw = parsed;
    if (parsed && typeof parsed === "object" && parsed.tipo === "guatini-editor" && parsed.overlay) {
      raw = parsed.overlay;
    } else if (parsed && typeof parsed === "object" && parsed.app === "Guatiní" && parsed.overlay) {
      raw = parsed.overlay;
    }
    const nueva = normalizarOverlayImportado(raw);
    if (!nueva) return { ok: false, error: "formato" };
    overlay = nueva;
    const persistido = await escribirAlmacen(overlay);
    return { ok: true, persistido, resumen: resumen() };
  }

  function serializarCabecera(header) {
    const comentario = [
      "/* ============================================================",
      "   Guatiní — datos de cabecera (sin textos de especies).",
      "   Generado por el editor de aves del sitio; se puede editar a mano.",
      "   Contiene meta, textos, filtros, especies y fichas vacías.",
      "   ============================================================ */",
      "",
    ].join("\n");
    return comentario + "const GUATINI = " + JSON.stringify(header, null, 1) + ";\n";
  }

  function serializarFicha(ficha) {
    const nombre = String(ficha.nombre || "").replace(/\*\//g, "* /").replace(/[\r\n]+/g, " ").trim();
    return "/* Guatiní · ficha de «" + nombre + "» en " + ficha.idioma + " (id " + ficha.id + ").\n" +
      "   Generado por el editor de aves; se puede editar a mano. */\n" +
      "GUATINI.fichas[\"" + ficha.id + "." + ficha.idioma + "\"] = " +
      JSON.stringify(ficha, null, 1) + ";\n";
  }

  const TABLA_CRC = (() => {
    const tabla = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      tabla[n] = c >>> 0;
    }
    return tabla;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = TABLA_CRC[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function crearZip(archivos) {
    const codificador = new TextEncoder();
    const ahora = new Date();
    const dosTime = ((ahora.getHours() & 31) << 11) | ((ahora.getMinutes() & 63) << 5) |
      (Math.floor(ahora.getSeconds() / 2) & 31);
    const dosDate = (((Math.max(1980, ahora.getFullYear()) - 1980) & 127) << 9) |
      (((ahora.getMonth() + 1) & 15) << 5) | (ahora.getDate() & 31);
    const partes = [];
    const centrales = [];
    let offset = 0;
    for (const archivo of archivos) {
      const nombre = codificador.encode(archivo.nombre);
      const datos = typeof archivo.contenido === "string"
        ? codificador.encode(archivo.contenido)
        : new Uint8Array(archivo.contenido);
      const crc = crc32(datos);

      const local = new Uint8Array(30 + nombre.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, datos.length, true);
      lv.setUint32(22, datos.length, true);
      lv.setUint16(26, nombre.length, true);
      lv.setUint16(28, 0, true);
      local.set(nombre, 30);

      const central = new Uint8Array(46 + nombre.length);
      const cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, datos.length, true);
      cv.setUint32(24, datos.length, true);
      cv.setUint16(28, nombre.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      central.set(nombre, 46);

      partes.push(local, datos);
      centrales.push(central);
      offset += local.length + datos.length;
    }
    const cdOffset = offset;
    let cdSize = 0;
    for (const c of centrales) cdSize += c.length;
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, centrales.length, true);
    ev.setUint16(10, centrales.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, cdOffset, true);
    ev.setUint16(20, 0, true);

    const salida = new Uint8Array(cdOffset + cdSize + 22);
    let pos = 0;
    for (const parte of partes) { salida.set(parte, pos); pos += parte.length; }
    for (const c of centrales) { salida.set(c, pos); pos += c.length; }
    salida.set(eocd, pos);
    return new Blob([salida], { type: "application/zip" });
  }

  function textoLeeme(eliminar) {
    const lineas = [
      "Guatiní · datos actualizados desde el editor de aves",
      "Generado: " + new Date().toISOString(),
      "",
      "Contenido del ZIP:",
      "- js/data/guatini.data.js (cabecera actualizada)",
      "- js/data/especies/*.js (fichas modificadas o nuevas en es, en y pt)",
      "",
      "Cómo aplicarlo:",
      "1. Descomprime este ZIP en la carpeta raíz del proyecto, sobrescribiendo los archivos existentes.",
      "2. Si eliminaste aves, borra manualmente estos archivos que ya no se usan:",
    ];
    if (eliminar.length) {
      eliminar.forEach(ruta => lineas.push("   - " + ruta));
    } else {
      lineas.push("   (no hay archivos que borrar)");
    }
    lineas.push("3. Ejecuta los validadores: python herramientas/validar_datos.py y python herramientas/validar_sitio.py");
    lineas.push("");
    lineas.push("Las fotos, audios y vídeos referenciados deben existir en el proyecto o ser URLs https válidas.");
    return lineas.join("\r\n") + "\r\n";
  }

  function exportarPaquete() {
    const eliminadas = new Set(overlay.eliminadas);
    const especies = [];
    for (const entrada of BASE_HEADER.especies) {
      if (!eliminadas.has(entrada.id)) especies.push(clonar(entrada));
    }
    for (const nueva of overlay.nuevas) {
      if (eliminadas.has(nueva.id)) continue;
      especies.push({ id: nueva.id, archivos: archivosDeNueva(nueva.slug) });
    }
    const header = {
      meta: clonar(BASE_HEADER.meta),
      textos: clonar(BASE_HEADER.textos),
      filtros: clonar(BASE_HEADER.filtros),
      especies,
      fichas: {},
    };

    const archivosZip = [
      { nombre: "js/data/guatini.data.js", contenido: serializarCabecera(header) },
    ];
    const rutas = [];
    const ids = Object.keys(overlay.fichas).map(Number).sort((a, b) => a - b);
    for (const id of ids) {
      if (eliminadas.has(id)) continue;
      const slug = slugDe(id);
      if (!slug) continue;
      const porIdioma = overlay.fichas[String(id)];
      if (!porIdioma) continue;
      for (const lang of IDIOMAS) {
        const ficha = porIdioma[lang];
        if (!ficha) throw new Error("Ficha incompleta para " + id + "." + lang);
        const rel = "js/data/especies/" + slug + "." + lang + ".js";
        archivosZip.push({ nombre: rel, contenido: serializarFicha(ficha) });
        rutas.push(rel);
      }
    }

    const eliminar = [];
    for (const entrada of BASE_HEADER.especies) {
      if (!eliminadas.has(entrada.id)) continue;
      for (const lang of IDIOMAS) {
        const rel = entrada.archivos && entrada.archivos[lang];
        if (rel) eliminar.push("js/data/" + rel.replace(/\\/g, "/"));
      }
    }
    archivosZip.push({ nombre: "LEEME.txt", contenido: textoLeeme(eliminar) });
    const blob = crearZip(archivosZip);
    return {
      nombre: "guatini-datos.zip",
      blob,
      archivos: ["js/data/guatini.data.js", ...rutas],
      eliminar,
      leeme: textoLeeme(eliminar),
    };
  }

  G.domain.editor = {
    inicializar,
    resumen,
    esNueva,
    estaModificada,
    siguienteId,
    cargarAve,
    nombreBase,
    borradorDesdeFichas,
    prepararFichas,
    guardarAve,
    eliminarAve,
    restaurarAve,
    reiniciar,
    crearCopia,
    importarCopia,
    exportarPaquete,
    catalogoCategoria,
    catalogoOpciones,
    iconoAtributo,
    IDIOMAS,
    IDIOMA_BASE,
    CATEGORIAS,
    TIPOS_MEDIA,
  };
})(window.Guatini);
