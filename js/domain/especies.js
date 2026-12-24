/* ============================================================
   Dominio: especies y taxonomía.
   Los datos de cada ave viven en js/data/especies/<slug>.<idioma>.js.
   Este módulo inyecta esos scripts (válidos también desde file://) y
   ofrece a la app una ficha por especie en el idioma activo, con
   vuelta al español si falta la traducción de algún archivo.
   ============================================================ */
(function (G) {
  "use strict";

  const { norm } = G.core.utils;

  const IDIOMAS = (GUATINI.meta && GUATINI.meta.idiomas) || ["es"];
  const IDIOMA_BASE = (GUATINI.meta && GUATINI.meta.idiomaPorDefecto) || "es";
  const RUTA_DATOS = "js/data/";

  /** Orden en que se muestran las categorías de características en la ficha. */
  const CATEGORIAS_FICHA = ["conservacion", "endemismo", "habitat", "dieta", "actividad", "abundancia"];
  /** Orden de los filtros del catálogo. */
  const CATEGORIAS_FILTRO = ["conservacion", "habitat", "dieta", "endemismo", "actividad", "abundancia"];

  const COLORES_ESTADO = {
    ex: "#1a1a1a",
    ew: "#4b3b2f",
    cr: "#a6131f",
    en: "#d9534f",
    vu: "#e8a33d",
    nt: "#c9c83f",
    lc: "#5fa35f",
    dd: "#9aa0a6",
  };
  const TEXTO_OSCURO_ESTADO = new Set(["vu", "nt", "lc", "dd"]);
  const COLOR_POR_DEFECTO = "#5a6673";
  const COLOR_SIN_ESTADO = "#0f4281";

  let idioma = IDIOMA_BASE;
  let idiomaSolicitado = 0;
  let fichasActuales = [];
  const idiomaDeFicha = new Map(); // id -> idioma del archivo que aportó la ficha
  const enVuelo = new Map();       // "id.idioma" -> Promise<boolean>

  function archivoDe(entrada, lang) {
    const rel = entrada && entrada.archivos && entrada.archivos[lang];
    return rel ? RUTA_DATOS + rel : null;
  }

  /** Inyecta un <script> clásico y espera a que defina GUATINI.fichas[clave]. */
  function inyectar(clave, src) {
    if (GUATINI.fichas[clave]) return Promise.resolve(true);
    if (enVuelo.has(clave)) return enVuelo.get(clave);
    const promesa = new Promise(resolve => {
      const script = document.createElement("script");
      script.src = src;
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

  /** Carga la ficha de una especie en un idioma; si falla, prueba con el idioma base. */
  async function cargarFicha(entrada, lang) {
    const clave = entrada.id + "." + lang;
    // Las fichas locales del editor (o las nuevas aves) ya están precargadas
    // en GUATINI.fichas antes de cargar el idioma, sin archivo que inyectar.
    if (GUATINI.fichas[clave]) {
      return { ficha: GUATINI.fichas[clave], idioma: lang };
    }
    const src = archivoDe(entrada, lang);
    if (src && await inyectar(clave, src)) {
      return { ficha: GUATINI.fichas[clave], idioma: lang };
    }
    if (lang === IDIOMA_BASE) return { ficha: null, idioma: null };
    const claveBase = entrada.id + "." + IDIOMA_BASE;
    const srcBase = archivoDe(entrada, IDIOMA_BASE);
    if (srcBase && await inyectar(claveBase, srcBase)) {
      return { ficha: GUATINI.fichas[claveBase], idioma: IDIOMA_BASE };
    }
    return { ficha: null, idioma: null };
  }

  /**
   * Carga todas las fichas en el idioma indicado y lo convierte en el activo.
   * Devuelve { idioma, respaldo: [ids sin traducir], obsoleto }.
   */
  async function cargarIdioma(lang) {
    const objetivo = IDIOMAS.includes(lang) ? lang : IDIOMA_BASE;
    const token = ++idiomaSolicitado;
    const entradas = GUATINI.especies || [];
    const resultados = await Promise.all(entradas.map(async entrada => {
      const r = await cargarFicha(entrada, objetivo);
      return { entrada, ficha: r.ficha, idioma: r.idioma };
    }));
    // Si mientras tanto se pidió otro idioma, esta carga ya no manda.
    if (token !== idiomaSolicitado) return { idioma, respaldo: [], obsoleto: true };
    idioma = objetivo;
    fichasActuales = [];
    idiomaDeFicha.clear();
    const respaldo = [];
    resultados.forEach(r => {
      if (!r.ficha) return;
      fichasActuales.push(r.ficha);
      idiomaDeFicha.set(r.ficha.id, r.idioma);
      if (r.idioma !== objetivo) respaldo.push(r.entrada.id);
    });
    return { idioma, respaldo, obsoleto: false };
  }

  function todas() { return fichasActuales; }

  function porId(id) {
    const n = Number(id);
    return fichasActuales.find(e => e.id === n) || null;
  }

  function idiomaCargado() { return idioma; }

  function idiomaDe(sp) { return (sp && idiomaDeFicha.get(sp.id)) || idioma; }

  function textosIdioma(lang = idioma) {
    return (GUATINI.textos && (GUATINI.textos[lang] || GUATINI.textos[IDIOMA_BASE])) || {};
  }

  /** Meta del sitio en el idioma activo, con los juegos ya traducidos. */
  function meta() {
    const base = GUATINI.meta;
    const tx = textosIdioma();
    const juegos = (base.juegos || []).map(j => {
      const loc = (tx.juegos && tx.juegos[String(j.n)]) || {};
      return { ...j, nombre: loc.nombre || "", descripcion: loc.descripcion || "" };
    });
    return {
      titulo: base.titulo,
      descripcion: tx.descripcion || "",
      tituloPagina: tx.titulo || base.titulo,
      colores: base.colores,
      mapa: base.mapa,
      idiomas: base.idiomas,
      idiomaPorDefecto: base.idiomaPorDefecto,
      juegos,
    };
  }

  /** Filtros del idioma activo: { categorias: {clave: nombre}, opciones: {categoria: [{clave, nombre}]} }. */
  function filtros() {
    const todos = GUATINI.filtros || {};
    return todos[idioma] || todos[IDIOMA_BASE] || { categorias: {}, opciones: {} };
  }

  function nombreCategoria(clave) {
    return filtros().categorias[clave] || clave;
  }

  function opciones(categoria) {
    return filtros().opciones[categoria] || [];
  }

  function nombreOpcion(categoria, clave) {
    const op = opciones(categoria).find(o => o.clave === clave);
    return op ? op.nombre : clave;
  }

  /** Estado de conservación (clave canónica, p. ej. "en") de una especie. */
  function estadoDe(sp) {
    return sp.atributos?.conservacion?.[0]?.clave || null;
  }

  function nombreEstado(clave) {
    return nombreOpcion("conservacion", clave);
  }

  /** Color asociado a un estado de conservación (por su clave canónica). */
  function colorEstado(clave) {
    return COLORES_ESTADO[clave] || COLOR_POR_DEFECTO;
  }

  /** Color de texto legible sobre el color de un estado. */
  function colorTextoEstado(clave) {
    return TEXTO_OSCURO_ESTADO.has(clave) ? "#1b2430" : "#ffffff";
  }

  function conFoto() { return fichasActuales.filter(e => e.fotos.length); }
  function conCanto() { return fichasActuales.filter(e => e.sonidos.length); }
  function conCientifico() { return fichasActuales.filter(e => e.fotos.length && e.cientifico); }

  /**
   * Filtra especies por texto libre (nombre común o científico) y por
   * atributos con claves canónicas: { endemismo: "cuba", habitat: "bosque", … }.
   */
  function filtrar({ texto = "", filtros = {} } = {}) {
    const t = norm(texto);
    return fichasActuales.filter(sp => {
      if (t && !(norm(sp.nombre).includes(t) || norm(sp.cientifico || "").includes(t))) return false;
      for (const categoria in filtros) {
        const valor = filtros[categoria];
        const coincide = (sp.atributos[categoria] || []).some(a => a.clave === valor);
        if (!coincide) return false;
      }
      return true;
    });
  }

  /** Árbol Orden › Familia › Género › [especies]. */
  function arbolTaxonomico() {
    const ordenes = {};
    fichasActuales.forEach(sp => {
      const t = sp.taxonomia || {};
      const orden = t.orden || "Sin orden";
      const familia = t.familia || "Sin familia";
      const genero = t.genero || "Sin género";
      (ordenes[orden] ??= {});
      (ordenes[orden][familia] ??= {});
      (ordenes[orden][familia][genero] ??= []).push(sp);
    });
    return ordenes;
  }

  function totalEndemicas() {
    return fichasActuales.filter(e =>
      (e.atributos.endemismo || []).some(x => x.clave === "cuba")
    ).length;
  }

  function totalFotos() {
    return fichasActuales.reduce((a, e) => a + e.fotos.length, 0);
  }

  function totalSonidos() {
    return fichasActuales.reduce((a, e) => a + e.sonidos.length, 0);
  }

  G.domain.especies = {
    cargarIdioma, todas, porId, meta, filtros,
    idiomaCargado, idiomaDe, nombreCategoria, opciones, nombreOpcion,
    conFoto, conCanto, conCientifico,
    estadoDe, nombreEstado, colorEstado, colorTextoEstado,
    filtrar, arbolTaxonomico,
    totalEndemicas, totalFotos, totalSonidos,
    IDIOMAS, IDIOMA_BASE, CATEGORIAS_FICHA, CATEGORIAS_FILTRO, COLOR_SIN_ESTADO,
  };
})(window.Guatini);
