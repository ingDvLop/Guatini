/* ============================================================
   Vista: mapa global de distribución con filtros por familia
   y estado de conservación.
   ============================================================ */
(function (G) {
  "use strict";

  const { $, $$, esc, app } = G.core.dom;
  const { norm } = G.core.utils;
  const esp = G.domain.especies;
  const geo = G.domain.geografia;
  const { mapa } = G.components;

  function vistaMapa() {
    G.core.state.vista = "mapa";

    const puntos = geo.avistamientosGlobales();
    const familias = [...new Set(esp.todas().map(e => e.taxonomia.familia).filter(Boolean))].sort();
    const estados = [...new Set(puntos.filter(p => esp.estadoDe(p.sp)).map(p => esp.estadoDe(p.sp)))];
    const ti = G.core.i18n.t;

    app().innerHTML = `
      <h1>${esc(ti("mapTitle"))}</h1>
      <p class="cientifico" style="margin-top:-.4rem">${esc(ti("mapHint"))}</p>
      <div class="mapa-toolbar">
        <select id="map-familia">
          <option value="">${esc(ti("family"))}: ${esc(ti("all"))}</option>
          ${familias.map(f => `<option value="${esc(f)}">${esc(f)}</option>`).join("")}
        </select>
        <select id="map-estado">
          <option value="">${esc(ti("conservation"))}: ${esc(ti("all"))}</option>
          ${estados.map(e => `<option value="${esc(e)}">${esc(e)}</option>`).join("")}
        </select>
        <span class="creditos" id="map-msg" style="margin-left:auto"></span>
      </div>
      <div id="mapa-cont"></div>
      <div class="map-leyenda">
        ${estados.map(e => `<span><span class="dot" style="background:${esp.colorEstado(e)}"></span>${esc(e)}</span>`).join("")}
      </div>`;

    function filtrar() {
      const familia = norm($("#map-familia").value);
      const estado = norm($("#map-estado").value);
      $(".popup")?.remove();

      const lista = puntos.filter(p =>
        (!familia || norm(p.sp.taxonomia.familia) === familia) &&
        (!estado || norm(esp.estadoDe(p.sp)) === estado)
      );

      $("#mapa-cont").innerHTML = mapa.html(
        lista.map(p => ({ lon: p.m.lon, lat: p.m.lat, color: p.color, titulo: p.sp.nombre }))
      );
      $("#map-msg").textContent = `${lista.length} ${ti("allSightings")}`;

      $$("#mapa-cont .map-mark").forEach(dot =>
        dot.addEventListener("click", ev => {
          ev.stopPropagation();
          $(".popup")?.remove();

          const p = lista[Number(dot.dataset.i)];
          const pos = geo.porcentaje(p.m.lon, p.m.lat);

          const popup = document.createElement("div");
          popup.className = "popup";
          popup.style.left = Math.min(Math.max(pos.x, 13), 87) + "%";
          popup.style.top = Math.max(pos.y, 17) + "%";
          popup.innerHTML = mapa.popupHTML(p.sp);
          $(".mapa-foto").appendChild(popup);
        })
      );
    }

    $("#map-familia").addEventListener("change", filtrar);
    $("#map-estado").addEventListener("change", filtrar);
    filtrar();
  }

  G.views.mapa = vistaMapa;
})(window.Guatini);
