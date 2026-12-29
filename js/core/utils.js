/* ============================================================
   Utilidades genéricas: texto, rutas de recursos (locales o
   externas), vídeo en línea y azar.
   ============================================================ */
(function (G) {
  "use strict";

  const RE_EXTERNA = /^(?:https?:)?\/\//i;
  const RE_VIDEO_DIRECTO = /\.(?:mp4|webm|ogv|mov|m4v)$/i;

  /** Normaliza texto para comparar: minúsculas, sin tildes, sin espacios extra. */
  function norm(s) {
    return String(s ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  /** ¿La ruta es una URL externa (http://, https:// o //)? */
  function esExterna(ruta) {
    return RE_EXTERNA.test(String(ruta ?? "").trim());
  }

  /** Normaliza una URL externa: // y http:// se convierten en https://. */
  function urlExterna(ruta) {
    const r = String(ruta ?? "").trim();
    if (r.startsWith("//")) return "https:" + r;
    if (/^http:\/\//i.test(r)) return "https://" + r.slice(7);
    return r;
  }

  /** Convierte una ruta de los datos en una ruta utilizable (local o URL https). */
  function asset(ruta) {
    let r = String(ruta ?? "").trim();
    if (esExterna(r)) return urlExterna(r);
    r = r.replace(/\\/g, "/");
    if (r.startsWith("assets/")) r = r.slice(7);
    return r;
  }

  /** Miniatura de una foto local (image/ -> thumbs/image/); las externas se usan tal cual. */
  function thumb(ruta) {
    const r = String(ruta ?? "").trim();
    if (esExterna(r)) return urlExterna(r);
    return asset(r).replace(/^image\//, "thumbs/image/");
  }

  /** Identificador de un vídeo de YouTube (youtu.be, watch, embed, shorts, live). */
  function youtubeId(url) {
    const m = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/
      .exec(String(url ?? ""));
    return m ? m[1] : null;
  }

  /** Identificador de un vídeo de Vimeo (vimeo.com/ID, player.vimeo.com/video/ID). */
  function vimeoId(url) {
    const m = /(?:player\.)?vimeo\.com\/(?:video\/)?(\d+)/.exec(String(url ?? ""));
    return m ? m[1] : null;
  }

  /**
   * Clasifica el vídeo de una entrada { ruta }:
   *   local    → archivo del sitio
   *   youtube  → se incrusta con youtube-nocookie.com/embed/ID
   *   vimeo    → se incrusta con player.vimeo.com/video/ID
   *   directo  → URL externa a .mp4/.webm/.ogv/.mov/.m4v (se reproduce con <video>)
   *   enlace   → otra URL externa: se ofrece como enlace
   */
  function infoVideo(video) {
    const ruta = String((video && video.ruta) || "").trim();
    if (!esExterna(ruta)) return { tipo: "local", url: asset(ruta) };
    const url = urlExterna(ruta);
    const yt = youtubeId(url);
    if (yt) return { tipo: "youtube", id: yt, url, embed: `https://www.youtube-nocookie.com/embed/${yt}` };
    const vm = vimeoId(url);
    if (vm) return { tipo: "vimeo", id: vm, url, embed: `https://player.vimeo.com/video/${vm}` };
    const sinParametros = url.split(/[?#]/)[0];
    if (RE_VIDEO_DIRECTO.test(sinParametros)) return { tipo: "directo", url };
    return { tipo: "enlace", url };
  }

  /** Póster de un vídeo: campo «poster» opcional o, en vídeos locales, ruta + ".jpg". */
  function posterVideo(video) {
    if (!video) return "";
    if (video.poster && String(video.poster).trim()) return asset(video.poster);
    if (esExterna(video.ruta)) return "";
    return asset(video.ruta + ".jpg");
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

  G.core.utils = {
    norm, esExterna, urlExterna, asset, thumb,
    youtubeId, vimeoId, infoVideo, posterVideo,
    pickRandom, desordenar, fmtTime,
  };
})(window.Guatini);
