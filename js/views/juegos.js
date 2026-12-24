/* ============================================================
   Vista: selección de minijuegos (con récord guardado).
   Los iconos de cada juego salen del registro SVG (meta.juegos).
   ============================================================ */
(function (G) {
  "use strict";

  const { esc, app } = G.core.dom;
  const { bestScore } = G.core.storage;
  const { icono: ico } = G.core.icons;
  const esp = G.domain.especies;

  function vistaJuegos() {
    G.core.state.vista = "juegos";
    const ti = G.core.i18n.t;

    app().innerHTML = `
      <h1>${esc(ti("miniGames"))}</h1>
      <p class="cientifico" style="margin-top:-.4rem">${esc(ti("gamesHint"))}</p>
      <form class="learning-setup" id="learning-setup">
        <div class="learning-cab">
          <span class="learning-ico" aria-hidden="true">${ico("aprendizaje")}</span>
          <div>
            <h2>${esc(ti("learningMode"))}</h2>
            <p>${esc(ti("learningModeHint"))}</p>
          </div>
        </div>
        <label for="learning-topic">${esc(ti("learningTopicLabel"))}
          <select id="learning-topic">
            <option value="general" data-i18n="learningTopicgeneral">${esc(ti("learningTopicgeneral"))}</option>
            <option value="taxonomia" data-i18n="learningTopictaxonomia">${esc(ti("learningTopictaxonomia"))}</option>
            <option value="conservacion" data-i18n="learningTopicconservacion">${esc(ti("learningTopicconservacion"))}</option>
            <option value="habitat" data-i18n="learningTopichabitat">${esc(ti("learningTopichabitat"))}</option>
            <option value="dieta" data-i18n="learningTopicdieta">${esc(ti("learningTopicdieta"))}</option>
            <option value="endemismo" data-i18n="learningTopicendemismo">${esc(ti("learningTopicendemismo"))}</option>
          </select>
        </label>
        <label for="learning-difficulty">${esc(ti("learningDifficultyLabel"))}
          <select id="learning-difficulty">
            <option value="facil" data-i18n="learningDifficultyfacil">${esc(ti("learningDifficultyfacil"))}</option>
            <option value="media" data-i18n="learningDifficultymedia">${esc(ti("learningDifficultymedia"))}</option>
            <option value="dificil" data-i18n="learningDifficultydificil">${esc(ti("learningDifficultydificil"))}</option>
          </select>
        </label>
        <button class="btn prim" type="submit">${ico("aprendizaje")}<span>${esc(ti("learningStart"))}</span></button>
      </form>
      <div class="juegos-grid">
        ${esp.meta().juegos.map(j => `
        <a class="juego-card revelar" href="#/juego/${j.n}">
          <span class="juego-ico" aria-hidden="true">${ico(j.icono, { clase: "juego-svg" })}</span>
          <div class="j-nombre">${esc(j.nombre)}</div>
          <div class="j-desc">${esc(j.descripcion)}</div>
          <div class="j-best">${bestScore(j.n)
            ? `${ico("trofeo")}<span>${esc(ti("record"))}: ${bestScore(j.n)} ${esc(ti("points"))}</span>`
            : `<span>${esc(ti("notPlayed"))}</span>`}</div>
        </a>`).join("")}
      </div>
      <p class="tecla">${ico("idea")}<span>${esc(ti("shortcuts"))}: <kbd>1</kbd>–<kbd>4</kbd> ${esc(ti("answer"))} · <kbd>Enter</kbd> ${esc(ti("next"))} · <kbd>Esc</kbd> ${esc(ti("closeImage"))}</span></p>`;

    document.getElementById("learning-setup").addEventListener("submit", event => {
      event.preventDefault();
      const tema = document.getElementById("learning-topic").value;
      const dificultad = document.getElementById("learning-difficulty").value;
      location.hash = `#/aprendizaje/${tema}~${dificultad}`;
    });
  }

  G.views.juegos = vistaJuegos;
})(window.Guatini);
