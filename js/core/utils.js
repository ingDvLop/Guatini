/* ============================================================
   Utilidades genéricas: texto, rutas de recursos y azar.
   ============================================================ */
(function (G) {
  "use strict";

  /** Normaliza texto para comparar: minúsculas, sin tildes, sin espacios extra. */
  function norm(s) {
    return String(s ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  /** Convierte una ruta relativa de los datos en una ruta desde la raíz del sitio. */
  function asset(ruta) {
    let r = String(ruta || "").replace(/\\/g, "/");
    if (r.startsWith("assets/")) r = r.slice(7);
    return r;
  }

  /** Ruta de la miniatura de una foto (image/ -> thumbs/image/). */
  function thumb(ruta) {
    return String(ruta || "").replace(/^(?:assets\/)?image\//, "thumbs/image/");
  }

  /** Elige n elementos aleatorios sin repetición, sin tocar el original. */
  function pickRandom(arr, n, excluidos = []) {
    const pool = arr.filter(x => !excluidos.includes(x));
    const out = [];
    while (out.length < n && pool.length) {
      out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    }
    return out;
  }

  /** Devuelve una copia desordenada (Fisher-Yates). */
  function desordenar(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** Formatea segundos como m:ss. */
  function fmtTime(s) {
    s = Math.floor(s || 0);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  G.core.utils = { norm, asset, thumb, pickRandom, desordenar, fmtTime };
})(window.Guatini);
