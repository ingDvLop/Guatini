/* ============================================================
   Efectos ligados al desplazamiento:
   - progreso de lectura en el borde de la cabecera
   - cabecera compacta al abandonar el inicio
   - aparición progresiva de bloques (.revelar) al entrar en
     pantalla, con cascada para las rejillas de tarjetas
   ============================================================ */
(function (G) {
  "use strict";

  const { $ } = G.core.dom;

  let observador = null;
  const pendientes = new Set();

  /** Muestra lo que ya está dentro de la ventana (red de seguridad). */
  function revelarVisiblesAhora() {
    pendientes.forEach(el => {
      if (!el.isConnected) { pendientes.delete(el); return; }
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) {
        el.classList.add("visible");
        pendientes.delete(el);
      }
    });
  }

  function crearObservador() {
    observador = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        pendientes.delete(e.target);
        observador.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: .06 });
  }

  /** Registra los .revelar nuevos de un subárbol. */
  function observar(raiz) {
    if (!raiz) return;
    crearObservadorConFallback();
    const nuevos = raiz.querySelectorAll(".revelar:not(.visible)");
    nuevos.forEach((el, i) => {
      if (el.dataset.retardo === undefined) {
        el.dataset.retardo = "1";
        el.style.animationDelay = Math.min(i, 8) * 55 + "ms";
      }
      pendientes.add(el);
      observador.observe(el);
    });
    // Si el navegador no dispara el observer (pestaña oculta), revela
    // al menos lo que ya está en pantalla.
    setTimeout(revelarVisiblesAhora, 900);
  }

  function crearObservadorConFallback() {
    if (!observador) crearObservador();
  }

  /** Progreso de lectura + cabecera compacta. */
  function iniciarBarra() {
    const topbar = $(".topbar");
    const raiz = document.documentElement;

    const actualizar = () => {
      const recorrido = raiz.scrollHeight - innerHeight;
      const avance = recorrido > 0 ? Math.min(Math.max(scrollY / recorrido, 0), 1) : 0;
      raiz.style.setProperty("--progreso", avance.toFixed(4));
      if (topbar) topbar.classList.toggle("compacta", scrollY > 16);
      if (pendientes.size) revelarVisiblesAhora();
    };

    addEventListener("scroll", actualizar, { passive: true });
    addEventListener("resize", actualizar);

    // Altura real de la cabecera (puede cambiar si la navegación se parte en dos filas)
    if (topbar && "ResizeObserver" in window) {
      new ResizeObserver(() => {
        raiz.style.setProperty("--alto-topbar-real", topbar.offsetHeight + "px");
      }).observe(topbar);
      raiz.style.setProperty("--alto-topbar-real", topbar.offsetHeight + "px");
    }

    actualizar();
  }

  function init() {
    const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

    iniciarBarra();

    if (reducido) {
      document.querySelectorAll(".revelar").forEach(el => el.classList.add("visible"));
      return;
    }

    observar(document);

    const app = document.getElementById("app");
    if (app) {
      new MutationObserver(mutaciones => {
        if (mutaciones.some(m => m.addedNodes.length)) observar(app);
      }).observe(app, { childList: true, subtree: true });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") revelarVisiblesAhora();
    });
  }

  G.components.scrollfx = { init };
})(window.Guatini);
