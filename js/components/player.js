/* ============================================================
   Componente: reproductor de audio propio.
   html() genera el marcado; init() engancha los clics de forma
   delegada (sirve para cualquier reproductor de la página).
   ============================================================ */
(function (G) {
  "use strict";

  const { $, esc } = G.core.dom;
  const { asset, fmtTime } = G.core.utils;
  const toast = G.components.toast;

  let audioAbierto = null; // { audio, player }

  function html(src, atributos = "") {
    return `<div class="player" data-src="${esc(asset(src))}" ${atributos}>
      <button class="p-btn" aria-label="Reproducir">▶</button>
      <div class="p-bar" aria-hidden="true"><div class="p-fill"></div></div>
      <span class="p-time">0:00</span>
    </div>`;
  }

  function resetUI(player) {
    player.classList.remove("sonando");
    $(".p-btn", player).textContent = "▶";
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
        toast("⚠️ No se pudo cargar el audio", "mal");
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
      audioAbierto.audio.play();
      player.classList.add("sonando");
      btn.textContent = "⏸";
    } else {
      audioAbierto.audio.pause();
      btn.textContent = "▶";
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
