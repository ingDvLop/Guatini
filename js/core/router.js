/* ============================================================
   Router por hash (#/ruta/param).
   Las vistas se registran desde main.js; aquí solo se resuelve
   la ruta, se pinta y se marca el enlace activo de la navegación.
   ============================================================ */
(function (G) {
  "use strict";

  const { $$ } = G.core.dom;
  const rutas = {};

  const NAV_POR_RUTA = {
    "": "inicio",
    aves: "aves",
    especie: "aves",
    taxonomia: "taxonomia",
    mapa: "mapa",
    juegos: "juegos",
    juego: "juegos",
    aprendizaje: "juegos",
    editor: "",
  };

  function registrar(ruta, vista) {
    rutas[ruta] = vista;
  }

  function navegar() {
    const hash = location.hash.replace(/^#\/?/, "");
    const [ruta, param] = hash.split("/");
    // Una ruta desconocida muestra la vista 404, no la portada.
    const vista = rutas[ruta] || (ruta ? rutas["404"] : rutas[""]) || rutas[""];
    if (!vista) return;
    // Permite que componentes con recursos vivos (por ejemplo MapLibre) se liberen antes de repintar.
    document.dispatchEvent(new CustomEvent("guatini:antes-de-vista"));
    vista(param);
    // Las vistas que personalizan el título (ficha, editor y 404) lo fijan ellas mismas.
    if (ruta !== "especie" && ruta !== "editor" && ruta !== "404" && rutas[ruta]) {
      const meta = G.domain.especies && G.domain.especies.meta();
      document.title = (meta && meta.tituloPagina) || "Guatiní — Aves de Cuba";
    }
    scrollTo({ top: 0 });
    const activo = ruta === "" ? "inicio" : (NAV_POR_RUTA[ruta] || "");
    $$("#nav a").forEach(a => a.classList.toggle("active", a.dataset.nav === activo));
  }

  function iniciar() {
    addEventListener("hashchange", navegar);
    navegar();
  }

  G.core.router = { registrar, iniciar, navegar };
})(window.Guatini);
