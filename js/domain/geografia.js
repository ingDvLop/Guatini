/* ============================================================
   Dominio: geografía.
   Convierte coordenadas reales a porcentajes sobre el mapa de Cuba
   y reúne los avistamientos de cada especie.
   ============================================================ */
(function (G) {
  "use strict";

  const MAPA = GUATINI.meta.mapa;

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

  /** Todos los medios de una especie (fotos + audios + vídeos). */
  function mediosDe(sp) {
    return [...sp.fotos, ...sp.sonidos, ...sp.videos];
  }

  /** Avistamientos de una especie, listos para pintar en el mapa. */
  function avistamientosDe(sp, color) {
    return mediosDe(sp)
      .filter(m => m.lat != null && m.lon != null && dentroDeCuba(m.lon, m.lat))
      .map(m => ({
        lon: m.lon,
        lat: m.lat,
        color,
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
          puntos.push({ sp, m, color });
        }
      });
    });
    return puntos;
  }

  G.domain.geografia = { MAPA, porcentaje, dentroDeCuba, mediosDe, avistamientosDe, avistamientosGlobales };
})(window.Guatini);
