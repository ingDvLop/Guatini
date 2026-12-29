/* ============================================================
   Componente: tarjeta de especie para la rejilla y la portada.
   Los mini-chips usan los mismos iconos SVG que la ficha.
   ============================================================ */
(function (G) {
  "use strict";

  const { esc } = G.core.dom;
  const { asset, thumb, esExterna } = G.core.utils;
  const { icono } = G.core.icons;

  function cardAve(sp) {
    const { estadoDe, colorEstado, colorTextoEstado, nombreEstado } = G.domain.especies;
    const t = G.core.i18n.t;
    const estado = estadoDe(sp);
    const attrs = sp.atributos || {};
    const end = attrs.endemismo?.[0];
    const hab = attrs.habitat?.[0];
    const fotos = Array.isArray(sp.fotos) ? sp.fotos : [];
    const sonidos = Array.isArray(sp.sonidos) ? sp.sonidos : [];
    const videos = Array.isArray(sp.videos) ? sp.videos : [];
    const foto = fotos[0];

    const chips = [
      end && `<span class="mini-chip">${icono(end.icono || "cuba")}<span>${esc(end.nombre)}</span></span>`,
      hab && `<span class="mini-chip">${icono(hab.icono || "habitat")}<span>${esc(hab.nombre)}</span></span>`,
      sonidos.length && `<span class="mini-chip mini-chip-ico" role="img" title="${esc(t("hasAudio"))}" aria-label="${esc(t("hasAudio"))}">${icono("sonido")}</span>`,
      videos.length && `<span class="mini-chip mini-chip-ico" role="img" title="${esc(t("hasVideo"))}" aria-label="${esc(t("hasVideo"))}">${icono("video")}</span>`,
    ].filter(Boolean);

    const badge = estado
      ? `<span class="estado" style="background:${colorEstado(estado)};color:${colorTextoEstado(estado)}">${esc(nombreEstado(estado))}</span>`
      : "";
    const fallback = foto && !esExterna(foto.ruta) ? ` data-fallback="${esc(asset(foto.ruta))}"` : "";
    const imagen = foto
      ? `<img src="${esc(thumb(foto.ruta))}"${fallback} alt="${esc(sp.nombre)}" loading="lazy" decoding="async">`
      : `<span class="sin-foto-ico" aria-hidden="true">${icono("fotos")}</span>`;

    return `<a class="card-ave revelar" href="#/especie/${esc(sp.id)}">
      <div class="foto${foto ? "" : " sin-foto"}">
        ${imagen}
        ${badge}
      </div>
      <div class="info">
        <div class="nombre">${esc(sp.nombre)}</div>
        <div class="cient">${esc(sp.cientifico || "")}</div>
        <div class="mini-chips">${chips.join("")}</div>
      </div>
    </a>`;
  }

  G.components.cardAve = cardAve;
})(window.Guatini);
