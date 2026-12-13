/* ============================================================
   Dominio: especies y taxonomía.
   Toda la app consulta los datos a través de este módulo; nadie
   fuera de aquí toca el objeto GUATINI directamente.
   ============================================================ */
(function (G) {
  "use strict";

  const { norm } = G.core.utils;

  const ESTADO_COLORES = {
    "extinto": "#1a1a1a",
    "extinto en estado silvestre": "#4b3b2f",
    "en peligro critico": "#a6131f",
    "en peligro": "#d9534f",
    "vulnerable": "#e8a33d",
    "casi amenazada": "#c9c83f",
    "preocupacion menor": "#5fa35f",
    "datos insuficientes": "#9aa0a6",
  };

  const COLOR_POR_DEFECTO = "#5a6673";

  function todas() { return GUATINI.especies; }
  function meta() { return GUATINI.meta; }
  function filtros() { return GUATINI.filtros; }

  function porId(id) {
    return GUATINI.especies.find(e => e.id === Number(id)) || null;
  }

  function conFoto() { return GUATINI.especies.filter(e => e.fotos.length); }
  function conCanto() { return GUATINI.especies.filter(e => e.sonidos.length); }
  function conCientifico() { return GUATINI.especies.filter(e => e.fotos.length && e.cientifico); }

  /** Estado de conservación (primer atributo de la categoría Conservación). */
  function estadoDe(sp) {
    return sp.atributos["Conservación"]?.[0]?.nombre || null;
  }

  /** Color asociado a un estado de conservación. */
  function colorEstado(nombre) {
    return ESTADO_COLORES[norm(nombre)] || COLOR_POR_DEFECTO;
  }

  /**
   * Filtra especies por texto libre (nombre común o científico)
   * y por atributos: { "Dieta": "Semillas", ... }.
   */
  function filtrar({ texto = "", filtros = {} } = {}) {
    const t = norm(texto);
    return GUATINI.especies.filter(sp => {
      if (t && !(norm(sp.nombre).includes(t) || norm(sp.cientifico || "").includes(t))) return false;
      for (const categoria in filtros) {
        const valor = norm(filtros[categoria]);
        const coincide = (sp.atributos[categoria] || []).some(a => norm(a.nombre) === valor);
        if (!coincide) return false;
      }
      return true;
    });
  }

  /** Árbol Orden › Familia › Género › [especies]. */
  function arbolTaxonomico() {
    const ordenes = {};
    GUATINI.especies.forEach(sp => {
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
    return GUATINI.especies.filter(e =>
      (e.atributos["Endemismo"] || []).some(x => norm(x.nombre).includes("cuba"))
    ).length;
  }

  function totalFotos() {
    return GUATINI.especies.reduce((a, e) => a + e.fotos.length, 0);
  }

  function totalSonidos() {
    return GUATINI.especies.reduce((a, e) => a + e.sonidos.length, 0);
  }

  G.domain.especies = {
    todas, meta, filtros, porId,
    conFoto, conCanto, conCientifico,
    estadoDe, colorEstado,
    filtrar, arbolTaxonomico,
    totalEndemicas, totalFotos, totalSonidos,
  };
})(window.Guatini);
