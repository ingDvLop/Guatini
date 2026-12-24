/* Instalación de la aplicación y registro del modo offline. */
(function (G) {
  "use strict";

  let deferredPrompt = null;
  let instalada = false;
  let estadoInstalacion = "";
  let estadoOffline = "";

  function texto(clave) {
    return G.core.i18n.t(clave);
  }

  function enModoInstalado() {
    return window.matchMedia("(display-mode: standalone)").matches || Boolean(navigator.standalone);
  }

  /** Medios locales de una especie (los enlaces externos no se guardan offline). */
  function localesDeEspecie(sp) {
    const { esExterna } = G.core.utils;
    const local = item => item && item.ruta && !esExterna(item.ruta);
    return {
      fotos: (sp.fotos || []).filter(local),
      sonidos: (sp.sonidos || []).filter(local),
      videos: (sp.videos || []).filter(local),
    };
  }

  /** Cuenta cuántos medios locales tiene una especie (para la ficha). */
  function contarLocales(sp) {
    const locales = localesDeEspecie(sp || {});
    return {
      fotos: locales.fotos.length,
      audio: locales.sonidos.length,
      video: locales.videos.length,
    };
  }

  function recursosDeEspecie(sp) {
    const { asset, thumb } = G.core.utils;
    const locales = localesDeEspecie(sp);
    const fotos = locales.fotos.flatMap(f => [asset(f.ruta), thumb(f.ruta)]);
    const sonidos = locales.sonidos.map(s => asset(s.ruta));
    const videos = locales.videos.flatMap(v => [
      asset(v.ruta),
      ...(v.poster ? [asset(v.poster)] : [])
    ]);
    return {
      fotos: [...new Set(fotos)].map(url => ({ url, categoria: "fotos" })),
      audio: [...new Set(sonidos)].map(url => ({ url, categoria: "audio" })),
      video: [...new Set(videos)].map(url => ({ url, categoria: "video" }))
    };
  }

  function solicitudWorker(mensaje, progreso) {
    if (!window.isSecureContext || !("serviceWorker" in navigator)) {
      return Promise.reject(new Error(texto("offlineRequiresHttps")));
    }
    return navigator.serviceWorker.ready.then(registro => {
      const worker = registro.active || navigator.serviceWorker.controller;
      if (!worker) throw new Error("El service worker aún no está activo.");

      return new Promise((resolve, reject) => {
        const canal = new MessageChannel();
        const timeout = setTimeout(() => {
          canal.port1.close();
          reject(new Error("La operación offline tardó demasiado."));
        }, 300000);
        canal.port1.onmessage = event => {
          const respuesta = event.data || {};
          if (respuesta.tipo === "progreso") {
            if (progreso) progreso(respuesta);
            return;
          }
          clearTimeout(timeout);
          canal.port1.close();
          if (!respuesta.ok) reject(new Error(respuesta.error || "No se pudo completar la operación offline."));
          else resolve(respuesta);
        };
        worker.postMessage(mensaje, [canal.port2]);
      });
    });
  }

  function estimarEspecie(sp, seleccion) {
    const recursos = recursosDeEspecie(sp);
    return solicitudWorker({
      tipo: "estimar-especie",
      id: sp.id,
      recursos: Object.keys(recursos).reduce((resultado, categoria) => {
        if (seleccion[categoria]) resultado[categoria] = recursos[categoria];
        return resultado;
      }, {})
    });
  }

  function guardarEspecie(sp, seleccion, progreso) {
    const recursos = recursosDeEspecie(sp);
    return solicitudWorker({
      tipo: "guardar-especie",
      id: sp.id,
      recursos: Object.keys(recursos).reduce((resultado, categoria) => {
        if (seleccion[categoria]) resultado[categoria] = recursos[categoria];
        return resultado;
      }, {})
    }, progreso);
  }

  function quitarEspecie(id) {
    return solicitudWorker({ tipo: "quitar-especie", id });
  }

  function paquetesGuardados() {
    return solicitudWorker({ tipo: "listar-especies" });
  }

  function pintarEstado() {
    const boton = document.getElementById("btn-instalar");
    const estado = document.getElementById("install-status");
    const offline = document.getElementById("offline-status");
    if (!boton || !estado || !offline) return;

    boton.textContent = texto(instalada ? "installed" : deferredPrompt ? "install" : "installHowTo");
    boton.disabled = instalada;
    estado.textContent = texto(estadoInstalacion || (
      instalada ? "appAlreadyInstalled" : deferredPrompt ? "installReady" : "installHint"
    ));
    offline.textContent = estadoOffline ? texto(estadoOffline) : "";
  }

  function instalar() {
    if (instalada) return;
    if (!window.isSecureContext || location.protocol === "file:") {
      estadoInstalacion = "installRequiresHttps";
      pintarEstado();
      return;
    }

    if (!deferredPrompt) {
      estadoInstalacion = "installManual";
      pintarEstado();
      return;
    }

    const prompt = deferredPrompt;
    deferredPrompt = null;
    estadoInstalacion = "installing";
    pintarEstado();

    Promise.resolve().then(() => prompt.prompt()).then(() => prompt.userChoice).then(choice => {
      estadoInstalacion = choice.outcome === "accepted" ? "installAccepted" : "installDismissed";
      pintarEstado();
    }).catch(error => {
      console.error("No se pudo completar la instalación de Guatiní:", error);
      estadoInstalacion = "installFailed";
      pintarEstado();
    });
  }

  function registrarServiceWorker() {
    if (!window.isSecureContext || location.protocol === "file:") {
      estadoOffline = "offlineRequiresHttps";
      pintarEstado();
      return;
    }
    if (!("serviceWorker" in navigator)) {
      estadoOffline = "offlineUnsupported";
      pintarEstado();
      return;
    }

    navigator.serviceWorker.register("./sw.js")
      .then(() => navigator.serviceWorker.ready)
      .then(() => {
        estadoOffline = "offlineReady";
        pintarEstado();
      })
      .catch(error => {
        console.error("No se pudo activar el modo offline de Guatiní:", error);
        estadoOffline = "offlineError";
        pintarEstado();
      });
  }

  function init() {
    const boton = document.getElementById("btn-instalar");
    if (!boton) return;

    instalada = enModoInstalado();
    boton.addEventListener("click", instalar);
    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      deferredPrompt = event;
      estadoInstalacion = "";
      pintarEstado();
    });
    window.addEventListener("appinstalled", () => {
      instalada = true;
      deferredPrompt = null;
      estadoInstalacion = "appInstalled";
      pintarEstado();
    });
    document.addEventListener("guatini:idioma-cambiado", pintarEstado);

    const modoInstalado = window.matchMedia("(display-mode: standalone)");
    if (modoInstalado.addEventListener) {
      modoInstalado.addEventListener("change", () => {
        instalada = enModoInstalado();
        pintarEstado();
      });
    }

    pintarEstado();
    registrarServiceWorker();
  }

  G.core.pwa = {
    init,
    estimarEspecie,
    guardarEspecie,
    quitarEspecie,
    paquetesGuardados,
    contarLocales
  };
})(window.Guatini);
