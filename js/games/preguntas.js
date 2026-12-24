/* ============================================================
   Generadores de preguntas.
   Cada generador devuelve:
     { correcta, html, conectar(contenedor, caja, resolver) }
   El motor solo conoce esa interfaz, no los tipos concretos.
   ============================================================ */
(function (G) {
  "use strict";

  const { $, $$, esc } = G.core.dom;
  const { thumb, norm, pickRandom, desordenar } = G.core.utils;
  const { icono: ico } = G.core.icons;
  const esp = G.domain.especies;
  const { player } = G.components;

  // El juego de sonido omite los primeros segundos del audio
  const AUDIO_DELAY = ((esp.meta().juegos || []).find(j => j.n === 3) || {}).audioDelay || 10000;

  /** Conecta las opciones de los juegos de selección (1 y 2). */
  function conectarOpciones(contenedor, resolver) {
    $$(".opcion", contenedor).forEach(o =>
      o.addEventListener("click", () => {
        o.classList.add("elegida");
        resolver(o.dataset.c === "1", 10);
      })
    );
  }

  function cientifico() {
    const ti = G.core.i18n.t;
    const pool = esp.conCientifico();
    const correcta = pool[Math.floor(Math.random() * pool.length)];
    const opciones = desordenar([
      correcta,
      ...pickRandom(esp.todas().filter(e => e.cientifico && e !== correcta), 3),
    ]);

    return {
      correcta,
      html: `<img src="${esc(thumb(correcta.fotos[0].ruta))}" alt="${esc(correcta.nombre)}"
          style="max-height:240px; border-radius:10px; margin:0 auto .6rem; object-fit:cover; width:100%">
        <div class="pregunta">${esc(ti("scientificQuestion"))} <b>${esc(correcta.nombre)}</b>?</div>
        <div class="opciones">${opciones.map((o, i) =>
          `<button class="opcion" data-c="${o === correcta ? 1 : 0}" data-idx="${i}">${esc(o.cientifico)}</button>`).join("")}</div>`,
      conectar: (contenedor, caja, resolver) => conectarOpciones(contenedor, resolver),
    };
  }

  function foto() {
    const ti = G.core.i18n.t;
    const pool = esp.conFoto();
    const correcta = pool[Math.floor(Math.random() * pool.length)];
    const opciones = desordenar([correcta, ...pickRandom(pool.filter(e => e !== correcta), 3)]);

    return {
      correcta,
      html: `<div class="pregunta">${esc(ti("photoQuestion"))} <b>${esc(correcta.nombre)}</b>${correcta.taxonomia.genero ? ` <span class="cientifico">(${esc(correcta.taxonomia.genero)})</span>` : ""}?</div>
        <div class="opciones">${opciones.map((o, i) =>
          `<button class="opcion img" data-c="${o === correcta ? 1 : 0}" data-idx="${i}"><img src="${esc(thumb(o.fotos[0].ruta))}" alt="${esc(ti("option"))} ${i + 1}"></button>`).join("")}</div>`,
      conectar: (contenedor, caja, resolver) => conectarOpciones(contenedor, resolver),
    };
  }

  function sonido() {
    const ti = G.core.i18n.t;
    const pool = esp.conCanto();
    const correcta = pool[Math.floor(Math.random() * pool.length)];

    return {
      correcta,
      html: `<div class="pregunta">${esc(ti("listenQuestion"))}</div>
        ${player.html(correcta.sonidos[0].ruta, 'data-inicio="' + AUDIO_DELAY / 1000 + '"')}
        <p class="tecla">${ico("cronometro")}<span>${esc(ti("omitHint"))}</span></p>
        <input class="resp-input" id="resp" type="text" maxlength="80" placeholder="${esc(ti("typeBird"))}" autocomplete="off">
        <div class="sugerencias" id="sugerencias"></div>
        <div class="acciones-juego"><button class="btn" id="btn-responder">${esc(ti("answerButton"))}</button></div>`,
      conectar(contenedor, caja, resolver) {
        const input = $("#resp", caja);
        const sug = $("#sugerencias", caja);
        const nombres = esp.todas().map(e => e.nombre);

        input.addEventListener("input", () => {
          const t = norm(input.value);
          if (!t) { sug.style.display = "none"; return; }
          const filtro = nombres.filter(n => norm(n).includes(t)).slice(0, 8);
          if (!filtro.length) { sug.style.display = "none"; return; }
          sug.innerHTML = filtro.map(n => `<div class="sug" data-n="${esc(n)}">${esc(n)}</div>`).join("");
          sug.style.display = "block";
          $$(".sug", sug).forEach(el =>
            el.addEventListener("mousedown", () => {
              input.value = el.dataset.n;
              sug.style.display = "none";
            })
          );
        });
        input.addEventListener("blur", () => setTimeout(() => { sug.style.display = "none"; }, 150));
        input.addEventListener("keydown", e => {
          if (e.key === "Enter") $("#btn-responder", caja).click();
        });
        input.focus();

        $("#btn-responder", caja).addEventListener("click", () => {
          const valor = input.value;
          if (!norm(valor)) { input.focus(); return; }
          const ok = norm(valor) === norm(correcta.nombre);
          input.disabled = true;
          $("#btn-responder", caja).disabled = true;
          sug.style.display = "none";
          resolver(ok, 10, ok ? "" : `<br>${esc(ti("youWrote", { texto: valor }))}`);
        });
      },
    };
  }

  function letras() {
    const ti = G.core.i18n.t;
    const pool = esp.conFoto();
    const correcta = pool[Math.floor(Math.random() * pool.length)];

    return {
      correcta,
      html: `<img src="${esc(thumb(correcta.fotos[0].ruta))}" alt="${esc(correcta.nombre)}"
          style="max-height:200px; border-radius:10px; margin:0 auto .8rem; object-fit:cover; width:100%">
        <div class="pregunta">${esc(ti("buildName"))}</div>
        <div class="letras-slots" id="slots"></div>
        <div class="letras-fichas" id="fichas"></div>
        <div class="acciones-juego"><button class="btn sec prim" id="btn-pista">${ico("idea")}<span>${esc(ti("hint"))}</span></button></div>`,
      conectar(contenedor, caja, resolver) {
        G.games.letras.montar(caja, correcta.nombre, resolver);
      },
    };
  }

  const generadores = [cientifico, foto, sonido, letras];

  function crear(n) {
    return generadores[n - 1]();
  }

  /* ---------- Modo de aprendizaje (claves canónicas traducidas) ---------- */

  const CAMPOS_APRENDIZAJE = {
    taxonomia: [
      { campo: "orden", pregunta: "learningOrderQuestion", explicacion: "learningOrderExplanation" },
      { campo: "familia", pregunta: "learningFamilyQuestion", explicacion: "learningFamilyExplanation" },
      { campo: "genero", pregunta: "learningGenusQuestion", explicacion: "learningGenusExplanation" },
    ],
    conservacion: [
      { categoria: "conservacion", pregunta: "learningConservationQuestion", explicacion: "learningConservationExplanation" },
    ],
    habitat: [
      { categoria: "habitat", pregunta: "learningHabitatQuestion", explicacion: "learningHabitatExplanation" },
    ],
    dieta: [
      { categoria: "dieta", pregunta: "learningDietQuestion", explicacion: "learningDietExplanation" },
    ],
    endemismo: [
      { categoria: "endemismo", pregunta: "learningEndemismQuestion", explicacion: "learningEndemismExplanation" },
    ],
  };

  /** Claves canónicas de los valores que la especie tiene en ese campo. */
  function valoresCampo(especie, campo) {
    if (campo.campo) return especie.taxonomia?.[campo.campo] ? [especie.taxonomia[campo.campo]] : [];
    return (especie.atributos[campo.categoria] || []).map(atributo => atributo.clave).filter(Boolean);
  }

  /** Claves posibles del campo: taxones presentes o todas las opciones del filtro. */
  function bancoCampo(campo) {
    if (campo.campo) return [...new Set(esp.todas().flatMap(ave => valoresCampo(ave, campo)))];
    return [...new Set(esp.opciones(campo.categoria).map(opcion => opcion.clave).filter(Boolean))];
  }

  function crearAprendizaje({ tema = "general", dificultad = "media" } = {}) {
    const ti = G.core.i18n.t;
    const temas = tema === "general" ? Object.keys(CAMPOS_APRENDIZAJE) : [tema];
    const cantidad = dificultad === "facil" ? 2 : dificultad === "dificil" ? 4 : 3;
    const candidatas = esp.todas().flatMap(especie => temas.flatMap(nombreTema =>
      (CAMPOS_APRENDIZAJE[nombreTema] || []).filter(campo => valoresCampo(especie, campo).length)
        .map(campo => ({ especie, campo }))
    )).filter(({ especie, campo }) => {
      const correctas = valoresCampo(especie, campo);
      return bancoCampo(campo).filter(valor => !correctas.includes(valor)).length >= cantidad - 1;
    });
    if (!candidatas.length) throw new Error("No hay datos para el tema de aprendizaje seleccionado.");

    const candidata = candidatas[Math.floor(Math.random() * candidatas.length)];
    const { especie, campo } = candidata;
    const correctas = valoresCampo(especie, campo);
    const respuesta = correctas[Math.floor(Math.random() * correctas.length)];
    const banco = bancoCampo(campo);
    const distractores = desordenar(banco.filter(valor => !correctas.includes(valor)));
    const opciones = desordenar([
      respuesta,
      ...distractores.slice(0, cantidad - 1),
    ]);

    // Los taxones ya están en su forma definitiva; los atributos se traducen
    // con el nombre localizado de la opción del filtro.
    const nombreDe = clave => campo.campo ? clave : esp.nombreOpcion(campo.categoria, clave);
    const respuestaNombre = nombreDe(respuesta);
    const textoCorrecto = campo.campo ? respuesta : correctas.map(nombreDe).join(", ");
    const explicacion = campo.campo
      ? `${ti(campo.explicacion)} ${respuestaNombre}${especie.taxonomia.orden && campo.campo !== "orden" ? ` (${especie.taxonomia.orden})` : ""}.`
      : `${ti(campo.explicacion)} ${textoCorrecto}.`;
    const pista = `${ti("learningHintStarts")} ${respuestaNombre.charAt(0)}…`;

    return {
      correcta: {
        nombre: respuestaNombre,
        cientifico: null,
      },
      explicacion,
      pista,
      html: `<div class="pregunta">${esc(ti(campo.pregunta))} <b>${esc(especie.nombre)}</b>?</div>
        <div class="opciones">${opciones.map((opcion, indice) =>
          `<button class="opcion" data-c="${opcion === respuesta ? 1 : 0}" data-idx="${indice}">${esc(nombreDe(opcion))}</button>`
        ).join("")}</div>`,
      conectar: (contenedor, caja, resolver) => conectarOpciones(contenedor, resolver),
    };
  }

  G.games.preguntas = { crear, crearAprendizaje, AUDIO_DELAY };
})(window.Guatini);
