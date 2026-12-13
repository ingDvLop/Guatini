/* ============================================================
   Componente: mapa de Cuba con marcadores.
   ============================================================ */
(function (G) {
  "use strict";

  const { esc } = G.core.dom;
  const { asset, thumb } = G.core.utils;
  const geo = () => G.domain.geografia;

  /** Marcado del mapa con los puntos [{ lon, lat, color, titulo }]. */
  function html(puntos) {
    const marcas = puntos.map((p, i) => {
      const pos = geo().porcentaje(p.lon, p.lat);
      return `<button class="map-mark" data-i="${i}" title="${esc(p.titulo || "")}"
        style="left:${pos.x}%; top:${pos.y}%; background:${p.color}; animation-delay:${i * 14}ms"></button>`;
    }).join("");

    return `<div class="mapa-wrap"><div class="mapa-foto">
      <img src="${esc(asset(geo().MAPA.imagen))}" alt="Mapa de Cuba">${marcas}
    </div></div>`;
  }

  /** Contenido del popup que se abre al pulsar un marcador. */
  function popupHTML(sp) {
    return `<img src="${esc(thumb(sp.fotos[0].ruta))}" alt="">
      <div class="p-nombre">${esc(sp.nombre)}</div>
      <div class="p-cient">${esc(sp.cientifico || "")}</div>
      <a href="#/especie/${esc(sp.id)}">Ver ficha →</a>`;
  }

  G.components.mapa = { html, popupHTML };
})(window.Guatini);
