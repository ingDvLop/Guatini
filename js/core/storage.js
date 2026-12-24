/* ============================================================
   Persistencia local: tema elegido, récords de los juegos y
   datos de sesión (búsqueda y árbol taxonómico).
   Todo el acceso está protegido: si el navegador bloquea el
   almacenamiento (modo privado, políticas, cuota llena), la app
   sigue funcionando con memoria temporal.
   ============================================================ */
(function (G) {
  "use strict";

  const CLAVE_TEMA = "guatini_tema";
  const CLAVE_RECORD = "guatini_best_";
  const CLAVE_HISTORIA = "guatini_game_history";
  const memoriaLocal = new Map();
  const memoriaSesion = new Map();

  /* ---------- localStorage con protección ---------- */

  function leerLocal(clave) {
    try {
      return localStorage.getItem(clave);
    } catch (e) {
      return memoriaLocal.has(clave) ? memoriaLocal.get(clave) : null;
    }
  }

  function escribirLocal(clave, valor) {
    try {
      localStorage.setItem(clave, valor);
    } catch (e) {
      memoriaLocal.set(clave, valor);
    }
  }

  /* ---------- sessionStorage con protección ---------- */

  function leerSesion(clave) {
    try {
      return sessionStorage.getItem(clave);
    } catch (e) {
      return memoriaSesion.has(clave) ? memoriaSesion.get(clave) : null;
    }
  }

  function escribirSesion(clave, valor) {
    try {
      sessionStorage.setItem(clave, valor);
    } catch (e) {
      memoriaSesion.set(clave, valor);
    }
  }

  function borrarSesion(clave) {
    try {
      sessionStorage.removeItem(clave);
    } catch (e) {
      /* sin almacenamiento disponible: se limpia la copia en memoria */
    }
    memoriaSesion.delete(clave);
  }

  /* ---------- Tema ---------- */

  function getTema() {
    return leerLocal(CLAVE_TEMA) || "claro";
  }

  function setTema(tema) {
    escribirLocal(CLAVE_TEMA, tema);
  }

  /* ---------- Récords de los juegos ---------- */

  function bestScore(n) {
    const puntos = Number(leerLocal(CLAVE_RECORD + n));
    return Number.isFinite(puntos) && puntos > 0 ? puntos : 0;
  }

  function saveBestScore(n, puntos) {
    const valor = Number(puntos);
    if (!Number.isFinite(valor) || valor <= bestScore(n)) return;
    escribirLocal(CLAVE_RECORD + n, String(valor));
  }

  /* ---------- Historial exportable de partidas ---------- */

  function getGameHistory() {
    try {
      const raw = leerLocal(CLAVE_HISTORIA);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return memoriaLocal.get(CLAVE_HISTORIA) || [];
    }
  }

  function saveGameResult(resultado) {
    const historial = getGameHistory();
    historial.unshift({
      fecha: new Date().toISOString(),
      juego: String(resultado.juego || ""),
      aciertos: Number(resultado.aciertos) || 0,
      puntuacion: Number(resultado.puntuacion) || 0,
      record: Boolean(resultado.record)
    });
    const limitado = historial.slice(0, 100);
    escribirLocal(CLAVE_HISTORIA, JSON.stringify(limitado));
  }

  G.core.storage = {
    getTema,
    setTema,
    bestScore,
    saveBestScore,
    getGameHistory,
    saveGameResult,
    getSesion: leerSesion,
    setSesion: escribirSesion,
    removeSesion: borrarSesion,
  };
})(window.Guatini);
