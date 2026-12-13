/* ============================================================
   Componente: tarjeta de especie para la rejilla y la portada.
   ============================================================ */
(function (G) {
  "use strict";

  const { esc } = G.core.dom;
  const { asset, thumb } = G.core.utils;

  function cardAve(sp) {
    const { estadoDe, colorEstado } = G.domain.especies;
    const estado = estadoDe(sp);
    const chips = [
      sp.atributos["Endemismo"]?.[0] && `📍 ${esc(sp.atributos["Endemismo"][0].nombre)}`,
      sp.atributos["Habitat"]?.[0] && `🌿 ${esc(sp.atributos["Habitat"][0].nombre)}`,
      sp.sonidos.length && "🔊",
      sp.videos.length && "🎬",
    ].filter(Boolean);

    return `<a class="card-ave revelar" href="#/especie/${esc(sp.id)}">
      <div class="foto">
        <img src="${esc(thumb(sp.fotos[0].ruta))}" data-fallback="${esc(asset(sp.fotos[0].ruta))}"
             alt="${esc(sp.nombre)}" loading="lazy" decoding="async">
        ${estado ? `<span class="estado" style="background:${colorEstado(estado)}">${esc(estado)}</span>` : ""}
      </div>
      <div class="info">
        <div class="nombre">${esc(sp.nombre)}</div>
        <div class="cient">${esc(sp.cientifico || "")}</div>
        <div class="mini-chips">${chips.map(c => `<span class="mini-chip">${c}</span>`).join("")}</div>
      </div>
    </a>`;
  }

  G.components.cardAve = cardAve;
})(window.Guatini);
