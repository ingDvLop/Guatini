/* ============================================================
   Componente: créditos de una foto, audio o vídeo.
   Muestra fecha, autor y licencia con iconos y avisa cuando el
   medio es un enlace externo (no alojado en el sitio).
   ============================================================ */
(function (G) {
  "use strict";

  const { esc } = G.core.dom;
  const { icono } = G.core.icons;
  const { esExterna } = G.core.utils;

  /**
   * @param {object} item      entrada de medios: { ruta, fecha, autor, licencia }
   * @param {object} opciones  { externo: false } para omitir la marca de enlace externo
   */
  function creditos(item, { externo = true } = {}) {
    if (!item) return "";
    const t = G.core.i18n.t;
    const partes = [];
    if (item.fecha) {
      partes.push(`<span class="credito" title="${esc(t("dateLabel"))}">${icono("calendario")} ${esc(item.fecha)}</span>`);
    }
    if (item.autor) {
      partes.push(`<span class="credito" title="${esc(t("authorLabel"))}">${icono("autor")} ${esc(item.autor)}</span>`);
    }
    if (item.licencia) {
      partes.push(`<span class="credito" title="${esc(t("licenseLabel"))}">${icono("licencia")} ${esc(item.licencia)}</span>`);
    }
    if (externo && esExterna(item.ruta)) {
      partes.push(`<span class="credito credito-externo" title="${esc(t("externalMedia"))}">${icono("externo")} ${esc(t("externalMedia"))}</span>`);
    }
    return partes.join(`<span class="credito-sep" aria-hidden="true">·</span>`);
  }

  G.components.creditos = creditos;
})(window.Guatini);
