/* ============================================================
   Dominio: geografía.
   Convierte coordenadas reales a porcentajes sobre el mapa de Cuba,
   reúne los avistamientos de cada especie y localiza su provincia
   con la cartografía local (Natural Earth, sin conexión).
   ============================================================ */
(function (G) {
  "use strict";

  const MAPA = GUATINI.meta.mapa;
  const GEO = (typeof GUATINI !== "undefined" && GUATINI.mapaGeo) || null;
  const PROVINCIAS = GEO && GEO.provincias ? GEO.provincias.features : [];
  const BBOXES = (GEO && GEO.bboxes) || {};
  const cacheProvincias = new Map();

  /** Coordenadas (lon, lat) → porcentaje (x, y) sobre la imagen del mapa. */
  function porcentaje(lon, lat) {
    return {
      x: ((lon - MAPA.top_left_long) / MAPA.width_long) * 100,
      y: ((MAPA.top_left_lat - lat) / MAPA.height_lat) * 100,
    };
  }

  /** Descarta coordenadas claramente fuera del entorno de Cuba. */
  function dentroDeCuba(lon, lat) {
    return lon >= MAPA.top_left_long - .5 && lon <= MAPA.top_left_long + MAPA.width_long + .5 &&
           lat >= MAPA.top_left_lat - MAPA.height_lat - .5 && lat <= MAPA.top_left_lat + .5;
  }

  /* ---------- Provincias (geometrías locales) ---------- */

  function enAnillo(lon, lat, anillo) {
    let dentro = false;
    for (let i = 0, j = anillo.length - 1; i < anillo.length; j = i++) {
      const xi = anillo[i][0], yi = anillo[i][1];
      const xj = anillo[j][0], yj = anillo[j][1];
      const cruza = ((yi > lat) !== (yj > lat)) &&
        (lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi);
      if (cruza) dentro = !dentro;
    }
    return dentro;
  }

  function enGeometriaProvincia(lon, lat, geom) {
    if (!geom) return false;
    const poligonos = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
    for (const poligono of poligonos) {
      if (!poligono || !poligono.length) continue;
      if (!enAnillo(lon, lat, poligono[0])) continue;
      let enHueco = false;
      for (let i = 1; i < poligono.length; i++) {
        if (enAnillo(lon, lat, poligono[i])) { enHueco = true; break; }
      }
      if (!enHueco) return true;
    }
    return false;
  }

  /** Provincia que contiene un punto (lon, lat), o null si cae fuera. */
  function provinciaDe(lon, lat) {
    if (!PROVINCIAS.length || typeof lon !== "number" || typeof lat !== "number") return null;
    const clave = `${Math.round(lon * 1000)},${Math.round(lat * 1000)}`;
    if (cacheProvincias.has(clave)) return cacheProvincias.get(clave);
    let nombre = null;
    for (const f of PROVINCIAS) {
      const n = f.properties && f.properties.nombre;
      const bb = BBOXES[n];
      if (bb && (lon < bb[0] - .01 || lon > bb[2] + .01 || lat < bb[1] - .01 || lat > bb[3] + .01)) continue;
      if (enGeometriaProvincia(lon, lat, f.geometry)) { nombre = n; break; }
    }
    cacheProvincias.set(clave, nombre);
    return nombre;
  }

  /** Lista ordenada de provincias de la cartografía local. */
  function provincias() {
    return PROVINCIAS.map(f => f.properties.nombre).filter(Boolean);
  }

  function bboxDeProvincia(nombre) {
    const bb = BBOXES[nombre];
    return Array.isArray(bb) ? bb.slice() : null;
  }

  /** Bounding box de Cuba [oeste, sur, este, norte]. */
  function bboxDeCuba() {
    if (GEO && Array.isArray(GEO.cubaBbox)) return GEO.cubaBbox.slice();
    return [MAPA.top_left_long, MAPA.top_left_lat - MAPA.height_lat,
      MAPA.top_left_long + MAPA.width_long, MAPA.top_left_lat];
  }

  /** Todos los medios de una especie (fotos + audios + vídeos). */
  function mediosDe(sp) {
    return [...sp.fotos, ...sp.sonidos, ...sp.videos];
  }

  /** Avistamientos de una especie, listos para pintar en el mapa. */
  function avistamientosDe(sp, color) {
    const estado = G.domain.especies.estadoDe(sp);
    return mediosDe(sp)
      .filter(m => m.lat != null && m.lon != null && dentroDeCuba(m.lon, m.lat))
      .map(m => ({
        sp,
        m,
        lon: m.lon,
        lat: m.lat,
        color,
        estado,
        provincia: provinciaDe(m.lon, m.lat),
        titulo: `${sp.nombre} (${m.fecha || "s/fecha"})`,
      }));
  }

  /** Avistamientos de todas las especies, con referencia a su especie. */
  function avistamientosGlobales() {
    const puntos = [];
    G.domain.especies.todas().forEach(sp => {
      const estado = G.domain.especies.estadoDe(sp);
      const color = estado ? G.domain.especies.colorEstado(estado) : "#0f4281";
      mediosDe(sp).forEach(m => {
        if (m.lat != null && m.lon != null && dentroDeCuba(m.lon, m.lat)) {
          puntos.push({
            sp,
            m,
            lon: m.lon,
            lat: m.lat,
            color,
            estado,
            provincia: provinciaDe(m.lon, m.lat),
          });
        }
      });
    });
    return puntos;
  }

  G.domain.geografia = {
    MAPA,
    GEO,
    porcentaje,
    dentroDeCuba,
    provinciaDe,
    provincias,
    bboxDeProvincia,
    bboxDeCuba,
    mediosDe,
    avistamientosDe,
    avistamientosGlobales,
  };
})(window.Guatini);
