/* ============================================================
   Arranque de la aplicación.
   Inicializa módulos globales y registra las rutas.
   ============================================================ */
(function (G) {
  "use strict";

  const { $ } = G.core.dom;
  const router = G.core.router;

  function conectarEventosGlobales() {
    // Botón "volver arriba"
    const btnArriba = $("#btn-arriba");
    addEventListener("scroll", () => btnArriba.classList.toggle("ver", scrollY > 500), { passive: true });
    btnArriba.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

    // Cerrar el popup del mapa al hacer clic fuera
    document.addEventListener("click", e => {
      if (!e.target.closest(".popup") && !e.target.closest(".map-mark")) {
        $(".popup")?.remove();
      }
    });

    // Breadcrumb de una ficha → abrir ese orden en la taxonomía
    document.addEventListener("click", e => {
      const enlace = e.target.closest("[data-abrir]");
      if (enlace) G.core.storage.setSesion("guatini_taxo_abrir", enlace.dataset.abrir);
    });
  }

  function registrarRutas() {
    router.registrar("", () => G.views.home(true));
    router.registrar("aves", () => G.views.home(false));
    router.registrar("especie", id => G.views.especie(id));
    router.registrar("taxonomia", () => G.views.taxonomia());
    router.registrar("mapa", () => G.views.mapa());
    router.registrar("juegos", () => G.views.juegos());
    router.registrar("juego", n => G.games.engine.iniciar(n));
    router.registrar("aprendizaje", config => {
      const [tema, dificultad] = String(config || "").split("~");
      G.games.engine.iniciarAprendizaje({ tema, dificultad });
    });
    router.registrar("404", () => G.views.noEncontrada());
  }

  function iniciar() {
    G.core.theme.init();
    G.core.i18n.init();
    G.core.pwa.init();
    document.addEventListener("guatini:idioma-cambiado", () => G.core.router.navegar());
    G.components.imagenes.init();
    G.components.player.init();
    G.components.scrollfx.init();
    G.shortcuts.init();
    conectarEventosGlobales();
    registrarRutas();
    router.iniciar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})(window.Guatini);
