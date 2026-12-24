/* ============================================================
   Componente: reproductor de audio propio.
   html() genera el marcado; init() engancha los clics de forma
   delegada (sirve para cualquier reproductor de la página).
   Acepta rutas locales y URLs externas (https://…).
   ============================================================ */
(function (G) {
  "use strict";

  const { $, esc } = G.core.dom;
  const { asset, fmtTime } = G.core.utils;
  const { icono } = G.core.icons;
  const toast = G.components.toast;

  let audioAbierto = null; // { audio, player }

  function html(src, atributos = "") {
    const t = G.core.i18n.t;
    const etiqueta = esc(t("playAudio"));
    return `<div class="player" data-src="${esc(asset(src))}" ${atributos}>
      <button type="button" class="p-btn" aria-label="${etiqueta}" title="${etiqueta}">${icono("reproducir")}</button>
      <div class="p-bar" aria-hidden="true"><div class="p-fill"></div></div>
      <span class="p-time">0:00</span>
    </div>`;
  }

  function pintarBoton(btn, reproduciendo) {
    if (!btn) return;
    const t = G.core.i18n.t;
    const etiqueta = t(reproduciendo ? "pauseAudio" : "playAudio");
    btn.innerHTML = icono(reproduciendo ? "pausa" : "reproducir");
    btn.setAttribute("aria-label", etiqueta);
    btn.title = etiqueta;
  }

  function resetUI(player) {
    player.classList.remove("sonando");
    pintarBoton($(".p-btn", player), false);
    $(".p-fill", player).style.width = "0";
    $(".p-time", player).textContent = "0:00";
  }

  function controlar(btn) {
    const player = btn.closest(".player");

    // Pausa el reproductor que estuviera sonando
    if (audioAbierto && audioAbierto.player !== player) {
      audioAbierto.audio.pause();
      resetUI(audioAbierto.player);
      audioAbierto = null;
    }

    if (!audioAbierto) {
      const audio = new Audio(player.dataset.src);
      audioAbierto = { audio, player };

      audio.addEventListener("timeupdate", () => {
        const total = audio.duration || 1;
        $(".p-fill", player).style.width = (audio.currentTime / total * 100) + "%";
        $(".p-time", player).textContent =
          fmtTime(audio.currentTime) + (audio.duration ? " / " + fmtTime(audio.duration) : "");
      });
      audio.addEventListener("ended", () => {
        resetUI(player);
        audioAbierto = null;
      });
      audio.addEventListener("error", () => {
        toast(G.core.i18n.t("audioError"), "mal");
        resetUI(player);
        audioAbierto = null;
      });

      // Algunos audios del juego omiten los primeros segundos (mencionan el nombre)
      const inicio = Number(player.dataset.inicio || 0);
      if (inicio) {
        audio.addEventListener("play", () => {
          if (audio.currentTime < inicio - .5) audio.currentTime = inicio;
        });
      }
    }

    if (audioAbierto.audio.paused) {
      const reproduccion = audioAbierto.audio.play();
      if (reproduccion && reproduccion.catch) reproduccion.catch(() => {});
      player.classList.add("sonando");
      pintarBoton(btn, true);
    } else {
      audioAbierto.audio.pause();
      pintarBoton(btn, false);
      player.classList.remove("sonando");
    }
  }

  function buscar(punto) {
    if (!audioAbierto || !audioAbierto.audio.duration) return;
    const barra = punto.closest(".p-bar");
    if (!barra || barra.closest(".player") !== audioAbierto.player) return;
    const rect = barra.getBoundingClientRect();
    audioAbierto.audio.currentTime = (punto.clientX - rect.left) / rect.width * audioAbierto.audio.duration;
  }

  function init() {
    document.addEventListener("click", e => {
      const btn = e.target.closest(".p-btn");
      if (btn) controlar(btn);
      if (e.target.closest(".p-bar")) buscar(e.target);
    });
  }

  G.components.player = { html, init };
})(window.Guatini);
