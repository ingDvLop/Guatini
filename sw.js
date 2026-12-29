const CACHE = "guatini-shell-v17";
const RUNTIME_CACHE = "guatini-runtime-v17";
const SPECIES_CACHE_PREFIX = "guatini-species-";
const MAX_RUNTIME_IMAGES = 160;
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon/app-192.png",
  "./icon/app-512.png",
  "./ads/guatini_logo.png",
  "./map/cu.svg",
  "./css/base/reset.css",
  "./css/base/tokens.css",
  "./css/base/iconos.css",
  "./css/base/tipografia.css",
  "./css/base/movimiento.css",
  "./css/layout/shell.css",
  "./css/layout/hero.css",
  "./css/components/buttons.css",
  "./css/components/cards.css",
  "./css/components/forms.css",
  "./css/components/player.css",
  "./css/components/mapa.css",
  "./vendor/maplibre/maplibre-gl.css",
  "./css/components/media.css",
  "./css/components/games.css",
  "./css/components/feedback.css",
  "./css/views/especie.css",
  "./css/views/taxonomia.css",
  "./css/views/editor.css",
  "./js/core/theme-boot.js",
  "./js/data/guatini.data.js",
  "./js/data/mapa.geo.js",
  "./vendor/maplibre/maplibre-gl.js",
  "./js/core/namespace.js",
  "./js/core/dom.js",
  "./js/core/icons.js",
  "./js/core/utils.js",
  "./js/core/storage.js",
  "./js/core/export.js",
  "./js/core/state.js",
  "./js/core/theme.js",
  "./js/core/i18n.js",
  "./js/core/pwa.js",
  "./js/core/router.js",
  "./js/domain/especies.js",
  "./js/domain/geografia.js",
  "./js/domain/editor.js",
  "./js/components/toast.js",
  "./js/components/confetti.js",
  "./js/components/player.js",
  "./js/components/chips.js",
  "./js/components/cards.js",
  "./js/components/creditos.js",
  "./js/components/mapa.js",
  "./js/components/lightbox.js",
  "./js/components/imagenes.js",
  "./js/components/scrollfx.js",
  "./js/views/home.js",
  "./js/views/especie.js",
  "./js/views/taxonomia.js",
  "./js/views/mapa.js",
  "./js/views/juegos.js",
  "./js/views/editor.js",
  "./js/views/noencontrada.js",
  "./js/games/preguntas.js",
  "./js/games/letras.js",
  "./js/games/engine.js",
  "./js/shortcuts.js",
  "./js/main.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith("guatini-") &&
          key !== CACHE &&
          key !== RUNTIME_CACHE &&
          !key.startsWith(SPECIES_CACHE_PREFIX))
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function responder(port, datos) {
  if (port) port.postMessage(datos);
}

function validarId(id) {
  return /^\d+$/.test(String(id));
}

function normalizarRecursos(recursos) {
  const permitidos = {
    fotos: { ruta: /^(?:image|thumbs\/image)\//, extension: /\.(?:jpe?g|png|webp|avif)$/i },
    audio: { ruta: /^audio\//, extension: /\.(?:mp3|ogg|wav|m4a)$/i },
    video: { ruta: /^video\//, extension: /\.(?:mp4|webm)(?:\.jpe?g)?$/i }
  };
  const normalizados = [];
  const prefijoSitio = new URL("./", self.registration.scope).pathname;
  for (const categoria of Object.keys(recursos || {})) {
    if (!permitidos[categoria] || !Array.isArray(recursos[categoria])) {
      throw new Error("Categoría multimedia no válida.");
    }
    for (const recurso of recursos[categoria]) {
      const url = new URL(recurso.url, self.registration.scope);
      const rutaRelativa = url.pathname.slice(prefijoSitio.length);
      const regla = permitidos[categoria];
      if (url.origin !== self.location.origin ||
          !url.pathname.startsWith(prefijoSitio) ||
          !regla.ruta.test(rutaRelativa) ||
          !regla.extension.test(rutaRelativa)) {
        throw new Error("Ruta de recurso offline no válida.");
      }
      normalizados.push({ url: url.href, categoria });
    }
  }
  return [...new Map(normalizados.map(recurso => [recurso.url, recurso])).values()];
}

async function estimarRecursos(recursos) {
  const totales = { fotos: 0, audio: 0, video: 0 };
  const desconocidos = { fotos: 0, audio: 0, video: 0 };
  await Promise.all(recursos.map(async recurso => {
    try {
      const respuesta = await fetch(recurso.url, { method: "HEAD", cache: "no-store" });
      const bytes = Number(respuesta.headers.get("content-length"));
      if (respuesta.ok && Number.isFinite(bytes) && bytes >= 0) {
        totales[recurso.categoria] += bytes;
      } else {
        desconocidos[recurso.categoria]++;
      }
    } catch (error) {
      desconocidos[recurso.categoria]++;
    }
  }));
  return { bytes: totales, desconocidos };
}

async function listarPaquetes() {
  const nombres = await caches.keys();
  const paquetes = [];
  for (const nombre of nombres.filter(key => key.startsWith(SPECIES_CACHE_PREFIX))) {
    const cache = await caches.open(nombre);
    const peticiones = await cache.keys();
    const bytes = (await Promise.all(peticiones.map(async peticion => {
      const respuesta = await cache.match(peticion);
      return Number(respuesta && respuesta.headers.get("content-length")) || 0;
    }))).reduce((total, cantidad) => total + cantidad, 0);
    const id = nombre.slice(SPECIES_CACHE_PREFIX.length).split("-")[0];
    const categorias = [...new Set(peticiones.map(peticion => {
      const path = new URL(peticion.url).pathname;
      if (/\.(?:mp3|ogg|wav|m4a)$/i.test(path)) return "audio";
      if (/\.(?:mp4|webm)(?:\.jpe?g)?$/i.test(path)) return "video";
      return "fotos";
    }))];
    paquetes.push({ id, archivos: peticiones.length, bytes, categorias });
  }
  return paquetes;
}

async function manejarMensaje(event) {
  const mensaje = event.data || {};
  const port = event.ports[0];
  try {
    if (mensaje.tipo === "listar-especies") {
      responder(port, { ok: true, paquetes: await listarPaquetes() });
      return;
    }

    if (!validarId(mensaje.id)) throw new Error("Identificador de especie no válido.");
    const prefijo = SPECIES_CACHE_PREFIX + mensaje.id + "-";

    if (mensaje.tipo === "quitar-especie") {
      const nombres = await caches.keys();
      await Promise.all(nombres.filter(nombre => nombre.startsWith(prefijo)).map(nombre => caches.delete(nombre)));
      responder(port, { ok: true });
      return;
    }

    const recursos = normalizarRecursos(mensaje.recursos);
    if (!recursos.length) throw new Error("Selecciona al menos un recurso para guardar.");

    if (mensaje.tipo === "estimar-especie") {
      responder(port, { ok: true, estimacion: await estimarRecursos(recursos) });
      return;
    }

    if (mensaje.tipo !== "guardar-especie") throw new Error("Operación offline desconocida.");

    const nombreNuevo = prefijo + Date.now();
    const cacheNuevo = await caches.open(nombreNuevo);
    let bytes = 0;
    try {
      for (let indice = 0; indice < recursos.length; indice++) {
        const recurso = recursos[indice];
        const respuesta = await fetch(recurso.url, { cache: "no-store" });
        if (!respuesta.ok) throw new Error("No se pudo descargar " + new URL(recurso.url).pathname);
        const longitud = Number(respuesta.headers.get("content-length")) || 0;
        bytes += longitud;
        await cacheNuevo.put(recurso.url, respuesta);
        responder(port, { tipo: "progreso", completados: indice + 1, total: recursos.length });
      }
    } catch (error) {
      await caches.delete(nombreNuevo);
      throw error;
    }

    const nombres = await caches.keys();
    await Promise.all(nombres
      .filter(nombre => nombre.startsWith(prefijo) && nombre !== nombreNuevo)
      .map(nombre => caches.delete(nombre)));
    responder(port, { ok: true, archivos: recursos.length, bytes });
    return;
  } catch (error) {
    responder(port, { ok: false, error: error.message || "Falló la operación de almacenamiento offline." });
  }
}

self.addEventListener("message", event => {
  event.waitUntil(manejarMensaje(event));
});

async function buscarEnPaquetes(url) {
  const nombres = (await caches.keys())
    .filter(nombre => nombre.startsWith(SPECIES_CACHE_PREFIX))
    .reverse();
  for (const nombre of nombres) {
    const respuesta = await (await caches.open(nombre)).match(url.href);
    if (respuesta) return respuesta;
  }
  return null;
}

/** ¿La ruta es un archivo de ficha de especie (js/data/especies/<slug>.<idioma>.js)? */
function esDatosDeEspecie(pathname) {
  const prefijo = new URL("./", self.registration.scope).pathname;
  const relativa = pathname.startsWith(prefijo) ? pathname.slice(prefijo.length) : "";
  return /^js\/data\/especies\/[a-z0-9-]+\.(?:es|en|pt)\.js$/i.test(relativa);
}

async function responderRango(respuesta, rango) {
  const contenido = await respuesta.blob();
  const total = contenido.size;
  const partes = /^bytes=(\d*)-(\d*)$/.exec(rango);
  if (!partes || (!partes[1] && !partes[2])) {
    return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + total } });
  }

  let inicio = partes[1] ? Number(partes[1]) : Math.max(0, total - Number(partes[2]));
  let final = partes[2] && partes[1] ? Number(partes[2]) : total - 1;
  if (inicio >= total || inicio > final) {
    return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + total } });
  }
  final = Math.min(final, total - 1);
  const cuerpo = contenido.slice(inicio, final + 1);
  const headers = new Headers(respuesta.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Range", `bytes ${inicio}-${final}/${total}`);
  headers.set("Content-Length", String(final - inicio + 1));
  return new Response(cuerpo, { status: 206, statusText: "Partial Content", headers });
}

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const shell = await caches.open(CACHE);
    const rango = event.request.headers.get("range");
    const cachedSpecies = await buscarEnPaquetes(url);
    if (rango) {
      if (cachedSpecies) return responderRango(cachedSpecies, rango);
      try {
        return await fetch(event.request);
      } catch (error) {
        return new Response("Este medio no está guardado para uso sin conexión.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    }

    const esMedia = /\.(?:mp3|mp4|webm|ogg|wav|m4a)$/i.test(url.pathname);
    const esDatos = esDatosDeEspecie(url.pathname);
    const cached = await shell.match(event.request) ||
      cachedSpecies ||
      (esMedia ? null : await (await caches.open(RUNTIME_CACHE)).match(event.request));
    if (cached) return cached;

    try {
      const response = await fetch(event.request);
      const tipo = response.headers.get("content-type") || "";
      if (!esMedia && response.ok && response.type === "basic" && (/^image\//.test(tipo) || (esDatos && /javascript/i.test(tipo)))) {
        try {
          const runtime = await caches.open(RUNTIME_CACHE);
          await runtime.put(event.request, response.clone());
          const keys = await runtime.keys();
          if (keys.length > MAX_RUNTIME_IMAGES) {
            await runtime.delete(keys[0]);
          }
        } catch (error) {
          console.warn("No se pudo guardar una imagen en la caché offline:", error);
        }
      }
      return response;
    } catch (error) {
      if (event.request.mode === "navigate") {
        const home = await shell.match("./index.html");
        if (home) return home;
      }
      if (cachedSpecies) return cachedSpecies;
      return new Response("Este recurso no está disponible sin conexión.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
