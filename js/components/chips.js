/* ============================================================
   Componente: etiquetas de atributos y panel de características.
   Cada chip lleva su icono SVG y su texto; el nombre visible de la
   categoría y el título (title) aclaran qué significa cada icono.
   ============================================================ */
(function (G) {
  "use strict";

  const { esc } = G.core.dom;
  const { icono: ico } = G.core.icons;

  /**
   * Etiqueta genérica: icono SVG + texto.
   * opciones: { titulo, clase, fondo, colorTexto }
   */
  function chip({ icono: nombreIcono, texto, titulo = "", clase = "", fondo = "", colorTexto = "" }) {
    if (!texto) return "";
    const estilo = fondo ? ` style="--estado-fondo:${fondo};--estado-texto:${colorTexto || "#fff"}"` : "";
    const clases = ("chip " + clase).trim();
    return `<span class="${clases}"${estilo}${titulo ? ` title="${esc(titulo)}"` : ""}>` +
      `${nombreIcono ? ico(nombreIcono) : ""}<span class="chip-texto">${esc(texto)}</span></span>`;
  }

  /**
   * Chip de un atributo de especie: { clave, nombre, icono }.
   * Si recibe «categoria» añade el nombre de la categoría al tooltip.
   */
  function chipAtributo(atributo, categoria = "") {
    if (!atributo || !atributo.nombre) return "";
    const esp = G.domain.especies;
    const nombreCat = categoria ? esp.nombreCategoria(categoria) : "";
    const titulo = nombreCat ? `${nombreCat}: ${atributo.nombre}` : atributo.nombre;
    if (categoria === "conservacion") {
      return chip({
        icono: atributo.icono || "conservacion",
        texto: atributo.nombre,
        titulo,
        clase: "estado-chip",
        fondo: esp.colorEstado(atributo.clave),
        colorTexto: esp.colorTextoEstado(atributo.clave),
      });
    }
    return chip({ icono: atributo.icono || "descripcion", texto: atributo.nombre, titulo });
  }

  /**
   * Panel «Características»: una tarjeta por categoría con su icono y
   * su nombre visible, y dentro los chips con el valor de cada rasgo.
   */
  function seccionCaracteristicas(sp) {
    const esp = G.domain.especies;
    const t = G.core.i18n.t;
    const tarjetas = [];
    esp.CATEGORIAS_FICHA.forEach(cat => {
      const valores = (sp.atributos && sp.atributos[cat]) || [];
      if (!valores.length) return;
      const nombreCat = esp.nombreCategoria(cat);
      const chips = valores.map(a => chipAtributo(a, cat)).join("");
      tarjetas.push(`<div class="rasgo-cat rasgo-${esc(cat)}">
        <div class="rasgo-cat-cab">
          <span class="rasgo-cat-ico" aria-hidden="true">${ico(cat)}</span>
          <span class="rasgo-cat-nombre">${esc(nombreCat)}</span>
        </div>
        <div class="rasgos-chips">${chips}</div>
      </div>`);
    });

    const cabecera = `<div class="rasgos-cab">
      <h3 class="rasgos-titulo">${ico("rasgos")}<span>${esc(t("characteristics"))}</span></h3>
      <p class="rasgos-ayuda">${ico("info")}<span>${esc(t("characteristicsHint"))}</span></p>
    </div>`;

    const etiqueta = esc(t("characteristics"));
    return `<section class="panel rasgos revelar" aria-label="${etiqueta}">
      ${cabecera}
      <div class="rasgos-grid">${tarjetas.join("")}</div>
    </section>`;
  }

  G.components.chipAtributo = chipAtributo;
  G.components.seccionCaracteristicas = seccionCaracteristicas;
})(window.Guatini);
