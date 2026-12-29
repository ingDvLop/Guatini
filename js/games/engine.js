/* ============================================================
   Motor de los minijuegos: sesión de 10 preguntas, marcador,
   progreso, resolución y pantalla final.
   ============================================================ */
(function (G) {
  "use strict";

  const { $, $$, esc, app } = G.core.dom;
  const { bestScore, saveBestScore } = G.core.storage;
  const { icono: ico } = G.core.icons;
  const esp = G.domain.especies;
  const { toast, confetti } = G.components;

  const TOTAL = 10;
  const juego = { n: null, def: null, sesion: null, aprendizaje: null };

  /* ---------- Pantalla de partida ---------- */

  function mostrarPartida() {
    const ti = G.core.i18n.t;
    const titulo = juego.aprendizaje ? ti("learningMode") : juego.def.nombre;
    const iconoJuego = juego.aprendizaje ? "aprendizaje" : juego.def.icono;
    const subtitulo = juego.aprendizaje
      ? `${ti("learningTopic" + juego.aprendizaje.tema)} · ${ti("learningDifficulty" + juego.aprendizaje.dificultad)}`
      : juego.def.descripcion;
    app().innerHTML = `
      <a class="volver" href="#/juegos">${ico("atras")}<span>${esc(ti("gamesBack"))}</span></a>
      <div class="juego-pantalla">
        <div class="juego-cab">
          <div class="juego-cab-titulo">
            <span class="juego-cab-ico" aria-hidden="true">${ico(iconoJuego)}</span>
            <div>
              <div class="titulo">${esc(titulo)}</div>
              <div class="sub">${esc(subtitulo)}</div>
            </div>
          </div>
          <div class="marcador" id="marcador"></div>
        </div>
        <div class="juego-progreso" id="progreso"></div>
        <div class="juego-caja" id="caja"></div>
        <p class="tecla">${ico("idea")}<span>${esc(ti("shortcuts"))}: <kbd>1</kbd>–<kbd>4</kbd> ${esc(ti("answer"))} · <kbd>Enter</kbd> ${esc(ti("next"))}</span></p>
      </div>`;
    pregunta();
  }

  function iniciar(n) {
    juego.n = Number(n);
    juego.def = esp.meta().juegos.find(j => j.n === juego.n);
    juego.aprendizaje = null;

    // Un número de juego inexistente no debe romper la vista: va a la 404.
    if (!Number.isInteger(juego.n) || !juego.def) {
      location.hash = "#/404";
      return;
    }

    G.core.state.vista = "juego";
    juego.sesion = { i: 0, total: TOTAL, score: 0, aciertos: 0, racha: 0, pistas: 0, marcas: [] };
    mostrarPartida();
  }

  function iniciarAprendizaje(configuracion = {}) {
    const temas = ["general", "taxonomia", "conservacion", "habitat", "dieta", "endemismo"];
    const dificultades = ["facil", "media", "dificil"];
    const tema = temas.includes(configuracion.tema) ? configuracion.tema : "general";
    const dificultad = dificultades.includes(configuracion.dificultad) ? configuracion.dificultad : "media";
    juego.n = null;
    juego.def = null;
    juego.aprendizaje = { tema, dificultad };
    juego.sesion = { i: 0, total: TOTAL, score: 0, aciertos: 0, racha: 0, pistas: 0, marcas: [] };
    G.core.state.vista = "juego";
    mostrarPartida();
  }

  function pintarMarcador() {
    const s = juego.sesion;
    const ti = G.core.i18n.t;
    $("#marcador").innerHTML = `
      <span class="pill info">${ico("aprendizaje")}<span>${esc(ti("question"))} ${Math.min(s.i + 1, s.total)}/${s.total}</span></span>
      <span class="pill">${ico("medalla")}<span>${s.score} ${esc(ti("points"))}</span></span>
      <span class="pill ok">${ico("check")}<span>${s.aciertos}</span></span>
      ${juego.aprendizaje ? `<span class="pill">${ico("idea")}<span>${esc(ti("learningHintsUsed"))}: ${s.pistas}</span></span>` : ""}
      ${s.racha >= 2 ? `<span class="pill fuego">${ico("racha")}<span>x${s.racha}</span></span>` : ""}`;
  }

  function pintarProgreso() {
    const s = juego.sesion;
    $("#progreso").innerHTML = Array.from({ length: s.total }, (_, i) =>
      `<span class="${i < s.marcas.length ? (s.marcas[i] ? "ok" : "mal") : i === s.i ? "actual" : ""}"></span>`
    ).join("");
  }

  /* ---------- Flujo de preguntas ---------- */

  function pregunta() {
    const s = juego.sesion;
    const ti = G.core.i18n.t;
    if (s.i >= s.total) return final();
    pintarMarcador();
    pintarProgreso();

    const q = juego.aprendizaje
      ? G.games.preguntas.crearAprendizaje(juego.aprendizaje)
      : G.games.preguntas.crear(juego.n);
    const caja = $("#caja");
    caja.innerHTML = `<div class="pregunta-caja">${q.html}</div>
      ${juego.aprendizaje ? `<div class="learning-tools">
        <button type="button" class="btn-mini" id="btn-learning-hint">${ico("idea")}<span>${esc(ti("learningShowHint"))}</span></button>
        <p id="learning-hint" class="learning-hint" role="status" aria-live="polite" hidden></p>
      </div>` : ""}
      <div class="feedback" role="status" aria-live="polite"></div>
      <div class="acciones-juego"><button class="btn btn-siguiente" style="display:none">${esc(ti("nextButton"))} ${ico("adelante")}</button></div>`;
    const contenedorQ = $(".pregunta-caja", caja);

    let respondido = false;
    let pistaUsada = false;

    const resolver = (ok, puntos, extra = "") => {
      if (respondido) return;
      respondido = true;
      let puntosObtenidos = 0;

      if (ok) {
        s.aciertos++;
        s.racha++;
        puntosObtenidos = Math.max(0, puntos - (pistaUsada ? 2 : 0));
        s.score += puntosObtenidos;
        s.marcas.push(true);
        if (s.racha >= 3) toast(ti("streakToast", { n: s.racha }), "ok");
      } else {
        s.racha = 0;
        s.marcas.push(false);
      }
      // El marcador se repinta antes de avanzar el índice para seguir
      // mostrando el número de la pregunta que se acaba de responder.
      pintarMarcador();
      s.i++;
      pintarProgreso();

      // Marca la opción correcta y la fallada (solo juegos de selección)
      $$(".opcion", contenedorQ).forEach(o => {
        o.disabled = true;
        if (o.dataset.c === "1") o.classList.add("cierta");
        else if (o.classList.contains("elegida")) o.classList.add("erronea");
      });

      const fb = $(".feedback", caja);
      fb.className = "feedback " + (ok ? "ok" : "mal");
      fb.innerHTML = (ok
        ? `${ico("check")} <span>${esc(ti("correct"))}! +${puntosObtenidos} ${esc(ti("points"))}</span>`
        : `${ico("error")} <span>${esc(ti("answerWas"))}: <b>${esc(q.correcta.nombre)}${q.correcta.cientifico ? ` <i>(${esc(q.correcta.cientifico)})</i>` : ""}</b></span>`
      ) + extra + (juego.aprendizaje
        ? `<p class="learning-explanation"><b>${esc(ti("learningExplanation"))}:</b> ${esc(q.explicacion)}</p>`
        : "");

      const btn = $(".btn-siguiente", caja);
      if (btn) btn.innerHTML = `${esc(ti("nextButton"))} ${ico("adelante")}`;
      if (btn) btn.style.display = "inline-flex";
      const pista = $("#btn-learning-hint", caja);
      if (pista) pista.disabled = true;
    };

    if (juego.aprendizaje) {
      $("#btn-learning-hint", caja).addEventListener("click", event => {
        if (respondido || pistaUsada) return;
        pistaUsada = true;
        s.pistas++;
        const boton = event.currentTarget;
        boton.disabled = true;
        $("#learning-hint", caja).textContent = q.pista;
        $("#learning-hint", caja).hidden = false;
        pintarMarcador();
      });
    }

    q.conectar(contenedorQ, caja, resolver);
    $(".btn-siguiente", caja).addEventListener("click", pregunta);
  }

  /* ---------- Pantalla final ---------- */

  function medallaFinal(score) {
    if (score >= 90) return `<span class="medalla oro">${ico("medalla")}</span>`;
    if (score >= 70) return `<span class="medalla oro">${ico("trofeo")}</span>`;
    if (score >= 50) return `<span class="medalla plata">${ico("trofeo")}</span>`;
    if (score >= 30) return `<span class="medalla bronce">${ico("trofeo")}</span>`;
    return `<span class="medalla nada">${ico("ave")}</span>`;
  }

  function final() {
    const ti = G.core.i18n.t;
    const s = juego.sesion;
    const nombreJuego = juego.aprendizaje
      ? `${ti("learningMode")} — ${ti("learningTopic" + juego.aprendizaje.tema)}`
      : juego.def.nombre;
    if (!juego.aprendizaje) saveBestScore(juego.n, s.score);
    const record = !juego.aprendizaje && bestScore(juego.n) === s.score && s.score > 0;
    G.core.storage.saveGameResult({
      juego: nombreJuego,
      aciertos: s.aciertos,
      puntuacion: s.score,
      record
    });

    if (record) toast(ti("newRecord") + "!", "ok");
    if (s.score >= 60) confetti();

    $("#marcador").innerHTML = "";
    $("#progreso").innerHTML = "";
    $("#caja").innerHTML = `
      <div class="final-caja">
        ${medallaFinal(s.score)}
        <div class="puntazo">${s.score} ${esc(ti("points"))}</div>
        <p>${esc(ti("correctOfFormat", { ok: s.aciertos, total: s.total }))} — <b>${esc(nombreJuego)}</b></p>
        ${juego.aprendizaje ? `<p>${esc(ti("learningHintsUsed"))}: <b>${s.pistas}</b></p>
          <p>${esc(ti("learningReviewHint"))}</p>` : record
            ? `<p class="record">${ico("trofeo")}<span>${esc(ti("newRecord"))}!</span></p>`
            : `<p>${esc(ti("recordLabel"))}: <b>${bestScore(juego.n)} ${esc(ti("points"))}</b></p>`}
        <div class="acciones-juego">
          <button class="btn" id="btn-repetir">${ico("reproducir")}<span>${esc(ti("playAgain"))}</span></button>
          <a class="btn prim" href="#/juegos">${ico("juegos")}<span>${esc(ti("chooseAnother"))}</span></a>
          <button class="btn sec" id="btn-export-json">${esc(ti("exportJson"))}</button>
          <button class="btn sec" id="btn-export-csv">${esc(ti("exportCsv"))}</button>
        </div>
      </div>`;

    $("#btn-repetir").addEventListener("click", () => {
      if (juego.aprendizaje) iniciarAprendizaje(juego.aprendizaje);
      else iniciar(juego.n);
    });
    $("#btn-export-json")?.addEventListener("click", () => G.core.exportar.exportarJson());
    $("#btn-export-csv")?.addEventListener("click", () => G.core.exportar.exportarCsv());
  }

  G.games.engine = { iniciar, iniciarAprendizaje };
})(window.Guatini);
