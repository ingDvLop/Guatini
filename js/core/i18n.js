/* Interfaz bilingüe español/inglés con persistencia local. */
(function (G) {
  "use strict";
  const textos = {
    es: {
      settings:"Ajustes", theme:"Tema", themeHint:"Elige la apariencia", light:"Claro", dark:"Oscuro",
      language:"Idioma", languageHint:"Elige el idioma de la interfaz",
      installApp:"Instalar aplicación", install:"Instalar", installHowTo:"Instalar / ayuda",
      installHint:"Instálala o añádela a la pantalla de inicio desde el navegador.",
      installReady:"Este navegador permite instalar la aplicación.",
      appAlreadyInstalled:"La aplicación ya está instalada.",
      installRequiresHttps:"Para instalarla necesitas abrir esta web en HTTPS (o en localhost).",
      installManual:"Abre el menú del navegador y elige «Instalar aplicación» o «Añadir a pantalla de inicio».",
      installing:"Abriendo la solicitud de instalación…", installAccepted:"Solicitud aceptada.",
      installDismissed:"Instalación cancelada. Puedes intentarlo de nuevo desde el menú del navegador.",
      installFailed:"No se pudo abrir la solicitud. Prueba desde el menú del navegador.",
      installed:"Instalada", appInstalled:"Aplicación instalada.",
      offlineReady:"Modo offline preparado: la aplicación y las imágenes visitadas se guardan automáticamente; otros medios se descargan desde cada ficha.",
      offlineUnsupported:"Este navegador no admite el modo offline de la aplicación.",
      offlineRequiresHttps:"El modo offline requiere HTTPS o localhost; no funciona al abrir el archivo directamente.",
      offlineError:"No se pudo activar el modo offline. Comprueba HTTPS y las políticas del servidor.",
      offlineSpeciesTitle:"Ficha sin conexión", offlineSpeciesHint:"Elige los medios que quieres guardar. La descarga puede usar datos móviles.",
      offlineReplaceHint:"La nueva selección sustituye los medios guardados anteriormente para esta ficha.",
      offlineManage:"Guardar para offline", offlineChooseMedia:"Contenido para descargar",
      offlineFotos:"Fotos", offlineAudio:"Audio", offlineVideo:"Vídeo",
      offlineEstimate:"Estimar espacio", offlineSave:"Descargar selección", offlineRemove:"Quitar descarga",
      offlineEstimateResult:"Tamaño estimado", offlineUnknownSizes:"Archivos sin tamaño disponible",
      offlineAvailableSpace:"Espacio disponible aproximado", offlineSpaceWarning:"La selección puede superar el espacio disponible.",
      offlineEstimating:"Calculando tamaño…", offlineSelectMedia:"Selecciona al menos un tipo de medio.",
      offlineSaving:"Guardando para uso sin conexión…", offlineSaved:"Disponible sin conexión",
      offlineNotSaved:"Esta ficha aún no está guardada para uso sin conexión.",
      offlineRemoved:"Se quitó la copia offline de esta ficha.", offlineOperationError:"No se pudo completar la operación offline.",
      learningMode:"Modo de aprendizaje", learningModeHint:"Elige un tema y dificultad. Cada respuesta incluye una explicación.",
      learningTopicLabel:"Tema", learningTopicgeneral:"General", learningTopictaxonomia:"Taxonomía",
      learningTopicconservacion:"Conservación", learningTopichabitat:"Hábitat", learningTopicdieta:"Dieta",
      learningTopicendemismo:"Endemismo", learningDifficultyLabel:"Dificultad",
      learningDifficultyfacil:"Fácil", learningDifficultymedia:"Media", learningDifficultydificil:"Difícil",
      learningStart:"Comenzar aprendizaje", learningShowHint:"Mostrar pista", learningHintStarts:"La respuesta empieza por",
      learningExplanation:"Explicación", learningHintsUsed:"Pistas usadas", learningReviewHint:"Repasa las explicaciones para reforzar lo aprendido.",
      learningOrderQuestion:"¿A qué orden pertenece", learningFamilyQuestion:"¿A qué familia pertenece",
      learningGenusQuestion:"¿A qué género pertenece", learningConservationQuestion:"¿Cuál es el estado de conservación de",
      learningHabitatQuestion:"¿Cuál de estos hábitats está registrado para", learningDietQuestion:"¿Cuál de estos elementos forma parte de la dieta de",
      learningEndemismQuestion:"¿Qué distribución de endemismo se registra para",
      learningOrderExplanation:"Su orden taxonómico es", learningFamilyExplanation:"Su familia taxonómica es",
      learningGenusExplanation:"Su género taxonómico es", learningConservationExplanation:"El estado de conservación registrado es",
      learningHabitatExplanation:"Los hábitats registrados para esta especie son",
      learningDietExplanation:"La dieta registrada para esta especie incluye",
      learningEndemismExplanation:"La distribución de endemismo registrada es",
      navHome:"Inicio", navBirds:"Aves", navTaxonomy:"Taxonomía", navMap:"Mapa", navGames:"Juegos",
      openSettings:"Abrir ajustes", closeSettings:"Cerrar ajustes", backUp:"Volver arriba",
      jsRequired:"Esta página necesita JavaScript.", footerDescription:"Enciclopedia didáctica de las aves de Cuba.",
      footerCredits:"Fotos, audios y vídeos:",
      homeTitle:"Aves de Cuba", heroTitle:"Guatiní — Aves de Cuba",
      heroDescription:"Enciclopedia didáctica de la avifauna cubana: conoce cada especie, escucha sus cantos, explora su distribución en el mapa y pon a prueba tus conocimientos con los minijuegos.",
      species:"especies", endemic:"endémicas de Cuba", photos:"fotos", sounds:"audios",
      playLearn:"Jugar y aprender", viewMap:"Ver el mapa", searchBirds:"Buscar por nombre o nombre científico…",
      all:"todos", noBirds:"No hay aves que coincidan con la búsqueda", clearFilters:"Limpiar filtros", removeFilters:"Quitar filtros", filtersCleared:"Filtros limpiados",
      allBirds:"Todas las aves", characteristics:"Características", description:"Descripción", nesting:"Nidificación", dimorphism:"Dimorfismo",
      songSounds:"Canto y sonidos", video:"Vídeo", foundWhere:"Dónde se le encuentra", sightings:"avistamiento(s)", photo:"Foto",
      taxonomy:"Taxonomía", taxonomyHint:"Orden › Familia › Género › Especie — haz clic en un ave para ver su ficha",
      miniGames:"Minijuegos", gamesHint:"Aprende jugando: cada partida tiene 10 preguntas. Tu mejor puntuación queda guardada en este navegador.",
      record:"Récord", notPlayed:"Sin jugar aún", shortcuts:"Atajos", answer:"responder", next:"siguiente", closeImage:"cerrar imagen",
      mapTitle:"Mapa de distribución", mapHint:"Avistamientos de fotos, audios y vídeos registrados en la app. Colores según estado de conservación (UICN).",
      family:"Familia", conservation:"Conservación", allSightings:"avistamiento(s)",
      pageNotFound:"Página no encontrada", pageNotFoundText:"La dirección que abriste no existe o cambió de lugar.", backHome:"Volver al inicio", allBirdsLink:"Ver todas las aves",
      oldLinkHint:"Si llegaste desde un enlace antiguo, usa la navegación superior.", speciesNotFound:"Especie no encontrada",
      question:"Pregunta", points:"pts", correct:"Correcto", answerWas:"La respuesta era", newRecord:"Nuevo récord personal",
      playAgain:"Jugar de nuevo", chooseAnother:"Elegir otro juego", recordLabel:"Récord", streak:"Racha", nextButton:"Siguiente",
      gamesBack:"Juegos", correctOf:"correctas",
      skipToContent:"Saltar al contenido principal", exportResults:"Exportar resultados", exportJson:"Descargar JSON", exportCsv:"Descargar CSV",
      noResultsExport:"Aún no hay resultados guardados",
      scientificQuestion:"¿Cuál es el nombre científico del", photoQuestion:"¿Cuál es la foto del", listenQuestion:"Escucha el sonido e identifica el ave", omitHint:"Los primeros 10 s se omiten (mencionan el nombre del ave)", typeBird:"Escribe el nombre del ave…", answerButton:"Responder", buildName:"Construye el nombre del ave de la foto", hint:"Pista (-2 pts)", option:"Opción"
    },
    en: {
      settings:"Settings", theme:"Theme", themeHint:"Choose appearance", light:"Light", dark:"Dark",
      language:"Language", languageHint:"Choose interface language",
      installApp:"Install app", install:"Install", installHowTo:"Install / help",
      installHint:"Install it or add it to your home screen from the browser.",
      installReady:"This browser can install the app.",
      appAlreadyInstalled:"The app is already installed.",
      installRequiresHttps:"Open this website over HTTPS (or localhost) to install it.",
      installManual:"Open the browser menu and choose “Install app” or “Add to Home Screen”.",
      installing:"Opening the installation prompt…", installAccepted:"Installation accepted.",
      installDismissed:"Installation cancelled. You can try again from the browser menu.",
      installFailed:"Could not open the installation prompt. Try the browser menu.",
      installed:"Installed", appInstalled:"App installed.",
      offlineReady:"Offline mode is ready: the app and visited images are saved automatically; other media can be downloaded from each species sheet.",
      offlineUnsupported:"This browser does not support the app's offline mode.",
      offlineRequiresHttps:"Offline mode requires HTTPS or localhost; it does not work when opening the file directly.",
      offlineError:"Offline mode could not start. Check HTTPS and the server policies.",
      offlineSpeciesTitle:"Offline species sheet", offlineSpeciesHint:"Choose what to save. Downloads may use mobile data.",
      offlineReplaceHint:"The new selection replaces the previously saved media for this species.",
      offlineManage:"Save for offline", offlineChooseMedia:"Content to download",
      offlineFotos:"Photos", offlineAudio:"Audio", offlineVideo:"Video",
      offlineEstimate:"Estimate storage", offlineSave:"Download selection", offlineRemove:"Remove download",
      offlineEstimateResult:"Estimated size", offlineUnknownSizes:"Files without a reported size",
      offlineAvailableSpace:"Approximate available storage", offlineSpaceWarning:"The selection may exceed available storage.",
      offlineEstimating:"Estimating size…", offlineSelectMedia:"Select at least one media type.",
      offlineSaving:"Saving for offline use…", offlineSaved:"Available offline",
      offlineNotSaved:"This species sheet is not saved offline yet.",
      offlineRemoved:"The offline copy of this species sheet was removed.", offlineOperationError:"The offline operation could not be completed.",
      learningMode:"Learning mode", learningModeHint:"Choose a topic and difficulty. Each answer includes an explanation.",
      learningTopicLabel:"Topic", learningTopicgeneral:"General", learningTopictaxonomia:"Taxonomy",
      learningTopicconservacion:"Conservation", learningTopichabitat:"Habitat", learningTopicdieta:"Diet",
      learningTopicendemismo:"Endemism", learningDifficultyLabel:"Difficulty",
      learningDifficultyfacil:"Easy", learningDifficultymedia:"Medium", learningDifficultydificil:"Hard",
      learningStart:"Start learning", learningShowHint:"Show hint", learningHintStarts:"The answer starts with",
      learningExplanation:"Explanation", learningHintsUsed:"Hints used", learningReviewHint:"Review the explanations to reinforce what you learned.",
      learningOrderQuestion:"What is the taxonomic order of", learningFamilyQuestion:"What is the taxonomic family of",
      learningGenusQuestion:"What is the taxonomic genus of", learningConservationQuestion:"What is the conservation status of",
      learningHabitatQuestion:"Which of these habitats is recorded for", learningDietQuestion:"Which of these is part of the diet of",
      learningEndemismQuestion:"Which endemism distribution is recorded for",
      learningOrderExplanation:"Its taxonomic order is", learningFamilyExplanation:"Its taxonomic family is",
      learningGenusExplanation:"Its taxonomic genus is", learningConservationExplanation:"The recorded conservation status is",
      learningHabitatExplanation:"The habitats recorded for this species are",
      learningDietExplanation:"The recorded diet for this species includes",
      learningEndemismExplanation:"The recorded endemism distribution is",
      navHome:"Home", navBirds:"Birds", navTaxonomy:"Taxonomy", navMap:"Map", navGames:"Games",
      openSettings:"Open settings", closeSettings:"Close settings", backUp:"Back to top",
      jsRequired:"This page needs JavaScript.", footerDescription:"Educational encyclopedia of the birds of Cuba.",
      footerCredits:"Photos, audio and video:",
      homeTitle:"Birds of Cuba", heroTitle:"Guatiní — Birds of Cuba",
      heroDescription:"Educational encyclopedia of Cuban birds: learn about each species, hear their songs, explore their distribution on the map, and test your knowledge with mini-games.",
      species:"species", endemic:"endemics of Cuba", photos:"photos", sounds:"audio",
      playLearn:"Play and learn", viewMap:"View the map", searchBirds:"Search by name or scientific name…",
      all:"all", noBirds:"No birds match the search", clearFilters:"Clear filters", removeFilters:"Remove filters", filtersCleared:"Filters cleared",
      allBirds:"All birds", characteristics:"Characteristics", description:"Description", nesting:"Nesting", dimorphism:"Dimorphism",
      songSounds:"Songs and sounds", video:"Video", foundWhere:"Where it is found", sightings:"sighting(s)", photo:"Photo",
      taxonomy:"Taxonomy", taxonomyHint:"Order › Family › Genus › Species — click a bird to view its profile",
      miniGames:"Mini-games", gamesHint:"Learn by playing: each game has 10 questions. Your best score is saved in this browser.",
      record:"Record", notPlayed:"Not played yet", shortcuts:"Shortcuts", answer:"answer", next:"continue", closeImage:"close image",
      mapTitle:"Distribution map", mapHint:"Sightings of photos, audio and video recorded in the app. Colors indicate IUCN conservation status.",
      family:"Family", conservation:"Conservation", allSightings:"sighting(s)",
      pageNotFound:"Page not found", pageNotFoundText:"The address you opened does not exist or has moved.", backHome:"Back to home", allBirdsLink:"View all birds",
      oldLinkHint:"If you arrived from an old link, use the navigation above.", speciesNotFound:"Species not found",
      question:"Question", points:"pts", correct:"Correct", answerWas:"The answer was", newRecord:"New personal record",
      playAgain:"Play again", chooseAnother:"Choose another game", recordLabel:"Record", streak:"Streak", nextButton:"Next",
      gamesBack:"Games", correctOf:"correct",
      skipToContent:"Skip to main content", exportResults:"Export results", exportJson:"Download JSON", exportCsv:"Download CSV",
      noResultsExport:"No saved results yet",
      scientificQuestion:"Which is the scientific name of", photoQuestion:"Which is the photo of", listenQuestion:"Listen to the sound and identify the bird", omitHint:"The first 10 seconds are omitted (they mention the bird's name)", typeBird:"Type the bird's name…", answerButton:"Answer", buildName:"Build the bird's name from the photo", hint:"Hint (-2 pts)", option:"Option"
    }
  };

  function idiomaActual() {
    try {
      const guardado = localStorage.getItem("guatini_idioma") || localStorage.getItem("guatini-language");
      return guardado === "en" ? "en" : "es";
    } catch (_) { return "es"; }
  }

  function t(clave) { return textos[idiomaActual()][clave] || textos.es[clave] || clave; }

  function pintar() {
    const lang = idiomaActual();
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
    document.querySelectorAll("[data-idioma-opcion]").forEach(b => {
      b.classList.toggle("active", b.dataset.idiomaOpcion === lang);
      b.setAttribute("aria-pressed", String(b.dataset.idiomaOpcion === lang));
    });
  }

  function setIdioma(lang) {
    if (!textos[lang]) return;
    try {
      localStorage.setItem("guatini_idioma", lang);
      localStorage.setItem("guatini-language", lang);
    } catch (_) {}
    pintar();
    document.dispatchEvent(new CustomEvent("guatini:idioma-cambiado", { detail: { lang } }));
  }

  function init() {
    const panel = document.getElementById("panel-ajustes");
    const abrir = document.getElementById("btn-ajustes");
    const cerrar = document.getElementById("btn-cerrar-ajustes");

    function toggle(force) {
      const visible = typeof force === "boolean" ? force : panel.getAttribute("aria-hidden") === "true";
      panel.setAttribute("aria-hidden", String(!visible));
      abrir.setAttribute("aria-expanded", String(visible));
    }

    abrir?.addEventListener("click", () => toggle());
    cerrar?.addEventListener("click", () => toggle(false));
    document.addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });

    document.querySelectorAll("[data-tema-opcion]").forEach(b => {
      b.addEventListener("click", () => {
        const tema = b.dataset.temaOpcion;
        document.documentElement.dataset.tema = tema;
        G.core.storage.setTema(tema);
      });
    });

    document.querySelectorAll("[data-idioma-opcion]").forEach(b => {
      b.addEventListener("click", () => setIdioma(b.dataset.idiomaOpcion));
    });

    new MutationObserver(() => {
      document.querySelectorAll("[data-tema-opcion]").forEach(b =>
        b.classList.toggle("active", b.dataset.temaOpcion === document.documentElement.dataset.tema)
      );
    }).observe(document.documentElement, { attributes:true, attributeFilter:["data-tema"] });

    pintar();
    document.querySelectorAll("[data-tema-opcion]").forEach(b =>
      b.classList.toggle("active", b.dataset.temaOpcion === document.documentElement.dataset.tema)
    );
  }

  G.core.i18n = { init, pintar, setIdioma, idiomaActual, t };
})(window.Guatini);
