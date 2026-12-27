# Guatiní — Aves de Cuba (web)

Enciclopedia didáctica de las aves de Cuba en HTML, CSS y JavaScript sin compilación ni base de datos en tiempo de ejecución. Funciona abriendo `index.html` (`file://`) o sirviéndola por HTTP. La interfaz y las fichas están en español (`es`), inglés (`en`) y portugués (`pt`).

## Estructura del proyecto

```
index.html                  Página única con la CSP estricta y los scripts por capas
manifest.webmanifest        Manifiesto PWA
sw.js                       Service Worker (shell + runtime + paquetes offline por especie)
css/                        Estilos por capas: base/, layout/, components/, views/ (incluye editor.css)
js/
  data/
    guatini.data.js         Cabecera: meta, textos, filtros, lista de especies y fichas vacías
    mapa.geo.js             Cartografía vectorial local: Cuba, 16 provincias y países vecinos
    especies/<slug>.<lang>.js  Una ficha por especie e idioma (es, en, pt)
  core/                     namespace, dom, icons, utils, storage, export, state, theme-boot,
                            theme, i18n, pwa, router
  domain/                   especies.js (carga de fichas, respaldo, filtros, estados),
                            editor.js (ajustes locales, validación, copias y ZIP), geografia.js
  components/               toast, confetti, player, chips, cards, creditos, mapa, lightbox,
                            imagenes, scrollfx
  views/                    home, especie, taxonomia, mapa, juegos, editor, noencontrada
  games/                    preguntas.js, letras.js, engine.js
  shortcuts.js, main.js     Atajos de teclado y arranque
image/, thumbs/image/       Fotos originales y miniaturas
audio/, video/              Audios y vídeos locales (los pósteres de vídeo son <ruta>.jpg)
map/                        Mapa SVG de Cuba (respaldo sin MapLibre/WebGL)
vendor/maplibre/            MapLibre GL JS 5.24.2 incluido localmente (JS UMD, CSS y licencia)
icon/, ads/                 Iconos PWA y logotipo de marca
games/                      Iconos PNG antiguos sin uso (sustituidos por SVG en línea)
herramientas/               Validadores, pruebas y utilidades de datos
.agents/skills/mapcn/       Habilidad mapcn instalada (referencia de diseño del mapa)
skills-lock.json            Registro de la habilidad instalada y su origen
```

Capas de carga en `index.html` (scripts clásicos, el orden importa): datos → core → dominio → componentes → vistas → juegos → arranque. Las fichas de especies no se cargan en `index.html`: las inyecta `js/domain/especies.js` como etiquetas `<script>` clásicas, una por especie e idioma, para que funcionen tanto con `file://` como con la CSP estricta (sin scripts inline ni `fetch` de datos).

## Modelo de datos

### Cabecera: `js/data/guatini.data.js`

Define la constante global `GUATINI` con **solo** metadatos, textos de interfaz/juegos, filtros y la lista de especies; no contiene textos de especies.

```js
const GUATINI = {
  meta: {
    titulo: "Guatiní",
    colores: { primario: "#0F4281", acento: "#BD1522" },
    mapa: { imagen: "map/cu.svg", top_left_lat: 23.3, top_left_long: -84.97,
            height_lat: 3.485, width_long: 10.845, viewbox_w: 1000, viewbox_h: 344 },
    idiomaPorDefecto: "es",
    idiomas: ["es", "en", "pt"],
    juegos: [
      { n: 1, icono: "ciencia", tipo: "select" },
      { n: 2, icono: "fotos", tipo: "select" },
      { n: 3, icono: "escuchar", tipo: "write", audioDelay: 10000 },
      { n: 4, icono: "letras", tipo: "letters" }
    ]
  },
  textos: {
    es: {
      titulo: "Guatiní — Aves de Cuba",
      descripcion: "Enciclopedia didáctica de las aves de Cuba",
      juegos: { "1": { nombre: "…", descripcion: "…" }, "2": { … }, "3": { … }, "4": { … } }
    },
    en: { … },
    pt: { … }
  },
  filtros: {
    es: {
      categorias: { conservacion: "Conservación", habitat: "Hábitat", … },
      opciones: { conservacion: [{ clave: "lc", nombre: "Preocupación menor" }, …], … }
    },
    en: { … },
    pt: { … }
  },
  especies: [
    { id: 187, archivos: { es: "especies/gavilan-cubano.es.js",
                           en: "especies/gavilan-cubano.en.js",
                           pt: "especies/gavilan-cubano.pt.js" } },
    …
  ],
  fichas: {}   // se rellena al cargar los archivos de cada especie
};
```

- `meta.juegos` solo lleva `n`, `icono` (nombre del registro de iconos), `tipo` (`select`, `write` o `letters`) y, opcionalmente, `audioDelay`. Los nombres y descripciones de los juegos están en `textos.<idioma>.juegos`.
- `filtros.<idioma>.opciones` usa claves canónicas estables (`lc`, `bosque`, `insectos`, `cuba`…) que son las mismas en todos los idiomas; lo que cambia por idioma es el `nombre`.
- Las categorías de filtro son: `conservacion`, `habitat`, `dieta`, `endemismo`, `actividad`, `abundancia`.

### Ficha por especie e idioma: `js/data/especies/<slug>.<lang>.js`

Cada archivo asigna una entrada a `GUATINI.fichas` con la clave `"<id>.<idioma>"`:

```js
/* Guatiní · ficha de «Tocororo» en es (id 202). */
GUATINI.fichas["202.es"] = {
  id: 202,
  idioma: "es",
  nombre: "Tocororo",
  cientifico: "Priotelus temnurus",
  descripcion: "…",
  nidificacion: "…",
  dimorfismo: "No — …",
  taxonomia: { genero: "Priotelus", familia: "Trogonidae", orden: "Trogoniformes" },
  atributos: {
    conservacion: [{ clave: "lc", nombre: "Preocupación menor", icono: "conservacion" }],
    endemismo: [{ clave: "cuba", nombre: "Cuba", icono: "cuba" }],
    habitat: [{ clave: "bosque", nombre: "Bosque", icono: "bosque" }, …],
    dieta: [{ clave: "frutas", nombre: "Frutas", icono: "fruta" }, …],
    actividad: [{ clave: "diurno", nombre: "Diurno", icono: "diurno" }],
    abundancia: [{ clave: "medio", nombre: "Medio", icono: "medio" }]
  },
  fotos:   [{ ruta: "image/…jpg", fecha: "…", lat: 22.1, lon: -80.2, autor: "…", licencia: "…" }],
  sonidos: [{ ruta: "audio/…mp3", fecha: "…", lat: 22.1, lon: -80.2, autor: "…", licencia: "…" }],
  videos:  [{ ruta: "video/…mp4", poster: "video/…mp4.jpg", fecha: "…", lat: …, lon: …, autor: "…", licencia: "…" }]
};
```

Qué se traduce y qué no:

- **Localizado** (puede variar en cada idioma): `nombre`, `descripcion`, `nidificacion`, `dimorfismo` y el `nombre` de cada atributo en `atributos`.
- **Común** (debe ser idéntico en los tres archivos de la especie): `cientifico`, `taxonomia`, `fotos`, `sonidos` y `videos`.
- En `atributos`, cada valor es `{ clave, nombre, icono }`: `clave` debe existir en `filtros.<idioma>.opciones.<categoria>`, `nombre` debe coincidir con el nombre de esa opción en el idioma de la ficha e `icono` debe existir en el registro de `js/core/icons.js`. Las seis categorías (`conservacion`, `endemismo`, `habitat`, `dieta`, `actividad`, `abundancia`) deben estar presentes.
- Los medios (`fotos`, `sonidos`, `videos`) son listas; cada elemento lleva `ruta` y metadatos opcionales (`fecha`, `lat`, `lon`, `autor`, `licencia`); los vídeos admiten además `poster`.

### Carga, idiomas y respaldo

`js/domain/especies.js` expone la API de datos:

- `cargarIdioma(lang)` inyecta los scripts de las fichas de ese idioma y devuelve una promesa `{ idioma, respaldo, obsoleto }`. `respaldo` es la lista de ids de especies que no tenían archivo en el idioma pedido y se mostraron en español. Las fichas ya cargadas se cachean en memoria.
- Si un idioma no tiene archivo para una especie (o el archivo falla al cargar), se usa la ficha en `es` y la vista muestra un aviso de respaldo. Si un idioma no tiene archivos de especie, la interfaz sigue traducida y las fichas caen a `es`.
- Otras funciones: `todas()`, `porId(id)`, `idiomaDe(sp)`, `idiomaCargado()`, `meta()`, `filtros()`, `nombreCategoria(cat)`, `opciones(cat)`, `nombreOpcion(cat, clave)`, `estadoDe(sp)`, `nombreEstado(clave)`, `colorEstado(clave)`, `colorTextoEstado(clave)`, `filtrar({ texto, filtros })`, `arbolTaxonomico()`, `totalEndemicas()`, `totalFotos()`, `totalSonidos()`, `conFoto()`, `conCanto()`, `conCientifico()`, y las constantes `IDIOMAS`, `IDIOMA_BASE`, `CATEGORIAS_FICHA`, `CATEGORIAS_FILTRO`, `COLOR_SIN_ESTADO`.
- El selector de idioma está en el panel de ajustes (botones `ES`, `EN`, `PT`); guarda la preferencia en `localStorage` (`guatini_idioma` y `guatini-language`) y emite el evento `guatini:idioma-cambiado`, que `main.js` atiende recargando las fichas del nuevo idioma y volviendo a pintar la vista.
- Los textos de la interfaz están en `js/core/i18n.js` (`G.core.i18n.t(clave, datos)`); se interpolan los marcadores `{nombre}`. El orden de búsqueda es `textos[lang][clave] ?? textos.es[clave] ?? clave`.

## Mapa de distribución

El mapa global (`#/mapa`) se rediseñó siguiendo los patrones de la habilidad **mapcn** (`AnmolSaini16/mapcn`, instalada en `.agents/skills/mapcn/` y registrada en `skills-lock.json`), adaptados a JavaScript y CSS clásicos sin React, Tailwind ni compilación. Los archivos principales son `js/views/mapa.js` (vista, indicadores, filtros, lista y sincronización), `js/components/mapa.js` (MapLibre, capas, clústeres, coropletas, popups, controles y respaldo), `css/components/mapa.css` y `js/domain/geografia.js`. La ficha de cada especie incluye además un mini-mapa interactivo en `#mapa-especie`.

- **MapLibre local**: `vendor/maplibre/` incluye MapLibre GL JS **5.24.2** en formato UMD (`maplibre-gl.js`, `maplibre-gl.css` y `LICENSE.txt`), cargado antes de las capas de la aplicación. No usa CDN, teselas remotas ni estilos externos; el Service Worker precachea el motor y la cartografía para funcionar sin conexión. La CSP permite `worker-src 'self' blob:` porque MapLibre crea su *worker* desde un `blob:` local.
- **Cartografía vectorial local**: `js/data/mapa.geo.js` define `GUATINI.mapaGeo` con el contorno de Cuba, las 16 provincias (con `La Habana` en lugar de `Ciudad de la Habana`), países vecinos (Haití, Estados Unidos, Bahamas, Jamaica e Islas Caimán), cajas delimitadoras por provincia y de Cuba, y el crédito de **Natural Earth 1:10m** (dominio público). `geografia.js` localiza cada avistamiento en su provincia mediante geometría local con caché, sin red.
- **Aspecto e información**: cabecera con indicadores de avistamientos, especies, familias y provincias; buscador y filtros de familia, conservación y provincia; coropleta de densidad por provincia (según los filtros que no son de provincia) con tooltip al pasar el cursor y filtrado al hacer clic; marcadores agrupados con los colores de estado de conservación y etiquetas de conteo; tarjeta de popup con foto o marcador sin foto, tipo de medio, fecha, autor, provincia, coordenadas, enlace a la ficha y botón de cierre; controles flotantes de acercar, alejar, centrar en Cuba y pantalla completa (cuando el navegador la permite); indicador de carga y crédito cartográfico.
- **Lista sincronizada y móvil**: la lista lateral se ordena por cantidad de avistamientos y resume los resultados; al elegir una especie se ajusta la vista a sus puntos (con zoom máximo limitado) y se abre su popup. El diseño se apila en pantallas estrechas, respeta el tema claro/oscuro en vivo y se actualiza al cambiar de idioma. El mapa básico SVG (`map/cu.svg`) queda como respaldo automático si MapLibre o WebGL no están disponibles, con aviso visible y las mismas funciones de filtrado y popup.

## Editor de aves (Ajustes → Abrir editor)

El editor integrado vive en `js/domain/editor.js` (datos y lógica) y `js/views/editor.js` y `css/views/editor.css` (interfaz). Se abre desde el botón **Abrir editor** del panel de ajustes o directamente en `#/editor`. Permite **agregar, editar, eliminar y restaurar** aves y todo lo que se informa de ellas:

- **Lista**: buscador por nombre común o científico, contador, insignias **Nueva** / **Modificada**, fotos en miniatura (o marcador SVG si no hay fotos), sección de **aves eliminadas** con su nombre original para restaurarlas y resumen de cambios locales.
- **Formulario**: pestañas de idioma `es`, `en`, `pt` (con botón para copiar los textos desde español); nombre común y descripción obligatorios en los tres idiomas; nidificación y dimorfismo opcionales (se guardan como `null` si quedan vacíos); nombre científico, género, familia y orden compartidos; características por las seis categorías canónicas (conservación con selección única; el resto con casillas; al menos una opción por categoría; los nombres traducidos y los iconos se reconstruyen desde el catálogo de filtros); y medios (`fotos`, `sonidos`, `videos`) con alta, baja, reordenación, vista previa, póster de vídeo y metadatos (`fecha`, `lat`, `lon`, `autor`, `licencia`).
- **Medios y validación**: las fotos/sonidos/vídeos admiten rutas locales con prefijo correcto (`image/` o `thumbs/image/`, `audio/`, `video/`; se normaliza `assets/`) o URLs externas `https://` con dominio válido y sin espacios; YouTube y Vimeo exigen un identificador válido; `lat`/`lon` deben ir juntos y dentro de rango (`-90..90`, `-180..180`). Los medios compartidos se guardan idénticos en los tres idiomas.
- **Altas nuevas**: el editor asigna el siguiente `id` numérico (máximo actual + 1) y genera un `<slug>` ASCII único a partir del nombre en español; las ediciones posteriores conservan `id` y `slug`. Las aves sin fotos usan marcadores SVG en la tarjeta del catálogo, la galería de la ficha y el popup del mapa.
- **Persistencia local**: los cambios se guardan en el navegador en IndexedDB (`guatini-editor`, almacén `estado`, clave `overlay`) con espejo en `localStorage` (`guatini_editor_overlay`) y respaldo en memoria si el almacenamiento no está disponible. El *overlay* tiene la forma `{ version: 1, actualizado, eliminadas: [ids], nuevas: [{ id, slug }], fichas: { "<id>": { es, en, pt } } }` y se precarga en `js/domain/especies.js` antes de cargar las fichas, por lo que se aplica en todas las vistas. Tras guardar, eliminar, restaurar, descartar o importar se recarga la página con un aviso breve (flash en `sessionStorage`). Funciona también desde `file://` (con almacenamiento propio de ese origen).
- **Copia de seguridad JSON**: *Descargar copia JSON* genera `guatini-editor-copia.json` con `{ app: "Guatiní", tipo: "guatini-editor", version: 1, exportado, overlay }`; *Importar copia* lo valida, normaliza y sustituye los cambios locales (previa confirmación).
- **Exportar cambios para el proyecto**: *Exportar cambios* construye en el navegador `guatini-datos.zip` (ZIP sin compresión) con `js/data/guatini.data.js` actualizado (lista `especies` y `fichas: {}`), los tres archivos `js/data/especies/<slug>.<lang>.js` de cada ave nueva o modificada y un `LEEME.txt` con instrucciones y la lista de archivos de especies eliminadas que deben borrarse a mano. Para incorporarlo al proyecto: descomprime el ZIP en la raíz sobrescribiendo archivos, borra los archivos indicados en `LEEME.txt` si eliminaste aves y ejecuta los validadores.

## Cómo añadir un ave

### Desde el editor

1. Abre **Ajustes → Abrir editor** (`#/editor`) y pulsa **Agregar ave**.
2. Completa los textos en español, inglés y portugués, los datos compartidos, las seis categorías de características y los medios. Si dejas algún campo obligatorio vacío o una ruta inválida, el formulario muestra los errores sin perder lo escrito.
3. Guarda el ave. Los cambios quedan en tu navegador (IndexedDB/localStorage) y se aplican al instante en catálogo, fichas, taxonomía y mapa.
4. Descarga la copia JSON si quieres conservar tus cambios o pasarlos a otro navegador. Cuando quieras publicarlos en el proyecto, pulsa **Exportar cambios**, aplica el ZIP como se explica arriba, borra los archivos listados en `LEEME.txt` si eliminaste aves y ejecuta los validadores.

### A mano

1. Elige un `id` numérico nuevo (los actuales van del 187 al 212; el editor usaría el siguiente libre) y un `<slug>` ASCII en minúsculas (por ejemplo `carpintero-cubano`).
2. Crea `js/data/especies/<slug>.es.js` con la ficha completa en español. Copia la estructura de una ficha existente y respeta los nombres de los campos.
3. Crea `js/data/especies/<slug>.en.js` y `js/data/especies/<slug>.pt.js` con los textos traducidos, manteniendo **idénticos** `cientifico`, `taxonomia`, `fotos`, `sonidos` y `videos`, y usando el mismo `id` cambiando `idioma` y la clave (`"<id>.en"`, `"<id>.pt"`). Si todavía no tienes traducción, puedes omitir esos archivos y el sitio mostrará la ficha en español con aviso de respaldo. El editor, en cambio, requiere nombre y descripción en los tres idiomas.
4. Añade la entrada a la lista `especies` de `js/data/guatini.data.js`:

```js
{ id: 213, archivos: {
    es: "especies/carpintero-cubano.es.js",
    en: "especies/carpintero-cubano.en.js",
    pt: "especies/carpintero-cubano.pt.js"
} }
```

5. Si el ave usa un valor de atributo que aún no existe en los filtros, añade la opción en `filtros.<idioma>.opciones` para los tres idiomas con la **misma `clave`** y el nombre traducido, y usa esa clave e icono en `atributos`. Si el icono no existe, añádelo a `js/core/icons.js` (ver más abajo).
6. Si añades fotos locales, crea la miniatura con `python herramientas/make_thumbs.py` (opcional; si falta, la interfaz usa la foto original) y ejecuta los validadores.

## Media local o externa

Cada elemento de `fotos`, `sonidos` y `videos` tiene una `ruta` que puede ser una ruta local relativa al sitio o una URL externa `https://`. La responsabilidad de que el enlace sea válido, accesible y permita incrustación es del editor.

### Rutas locales

Rutas relativas a la raíz del sitio, con barras `/`:

- Fotos: `image/<archivo>.jpg` (miniatura opcional en `thumbs/image/<archivo>.jpg`).
- Sonidos: `audio/<archivo>.mp3`.
- Vídeos: `video/<archivo>.mp4`. Si existe `video/<archivo>.mp4.jpg`, se usa como póster; también puedes indicar `poster` explícitamente (ruta local o URL `https://`).

### URLs externas

```js
// Imagen externa
{ "ruta": "https://upload.wikimedia.org/wikipedia/commons/…/foto.jpg", "autor": "…", "licencia": "…" }

// Audio externo (se reproduce en el reproductor de audio)
{ "ruta": "https://www.w3schools.com/html/horse.mp3" }

// Vídeo en YouTube: watch?v=ID, youtu.be/ID, shorts/ID o embed/ID
{ "ruta": "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }

// Vídeo en Vimeo: vimeo.com/ID o player.vimeo.com/video/ID
{ "ruta": "https://vimeo.com/76979871" }

// Archivo de vídeo directo (.mp4, .webm, .ogv, .mov, .m4v): se reproduce con <video controls>
{ "ruta": "https://example.com/video/ave.mp4", "poster": "https://example.com/video/ave.jpg" }

// Cualquier otra URL https: se muestra como botón «Abrir vídeo externo»
{ "ruta": "https://example.com/pagina-del-video" }
```

Normalización y comportamiento (`js/core/utils.js`):

- `http://…` se eleva automáticamente a `https://…` y las URLs relativas al protocolo `//host/…` pasan a `https://host/…`; la CSP solo permite `https:` para imágenes, audio y vídeo externos.
- `esExterna(ruta)` detecta URLs externas; `urlExterna`, `youtubeId`, `vimeoId`, `infoVideo` e `posterVideo` centralizan la interpretación.
- YouTube se incrusta con `https://www.youtube-nocookie.com/embed/<ID>`; Vimeo con `https://player.vimeo.com/video/<ID>`; los archivos directos con `<video controls>` y su póster si existe; el resto se abre en una pestaña nueva.
- La descarga para uso sin conexión (`js/core/pwa.js`) solo incluye medios locales del mismo origen; los recursos externos se omiten y el Service Worker rechaza cualquier URL de otro origen.

## Iconos

Todos los iconos de la interfaz son SVG en línea de estilo Material Symbols; no se usan emojis, pictogramas Unicode ni los antiguos PNG de `games/` o `icon/` (salvo el logotipo de marca `ads/guatini_logo.png` y los iconos de la aplicación PWA `icon/app-192.png`, `icon/app-512.png`, `Icon.ico`).

- El registro está en `js/core/icons.js`: `ICONOS` asocia cada nombre con su `viewBox` y sus trazos (`d`).
- `G.core.icons.icono(nombre, opciones)` devuelve el `<svg>` en línea; si el nombre no existe usa el icono de reserva (`descripcion`).
- `G.core.icons.pintar(raiz)` rellena los elementos estáticos con `data-icono="<nombre>"` (por ejemplo los botones de ajustes, cerrar y volver arriba de `index.html`). Se ejecuta automáticamente al cargar.
- Para añadir un icono, agrega una entrada nueva a `ICONOS` con su `vb` y su `d` (24×24, estilo Material Symbols) y úsala en los datos (`icono` de atributos o juegos) o en HTML (`data-icono`).
- En la ficha de especie, la sección «Características» muestra una tarjeta por categoría con el icono de la categoría y su nombre visible; dentro, cada valor es un chip con su icono SVG, su texto y un tooltip `title="Categoría: Valor"` que aclara qué significa el icono.

## Service Worker y uso sin conexión

- `sw.js` precachea el shell (`APP_SHELL`): HTML, CSS (incluidos los estilos del editor y de MapLibre), JS (incluido el editor, MapLibre GL JS y `js/data/mapa.geo.js`), mapa SVG, logotipo e iconos PWA con los nombres de caché `guatini-shell-v17` y `guatini-runtime-v17`. El mapa interactivo y su cartografía local funcionan sin conexión una vez instalado el shell.
- En tiempo de ejecución se cachean las imágenes visitadas (con límite `MAX_RUNTIME_IMAGES`) y los scripts de fichas de especies (`js/data/especies/<slug>.<idioma>.js`), que se reconocen con `esDatosDeEspecie`. Así las fichas ya visitadas siguen disponibles sin conexión.
- La descarga de paquetes offline por especie (`pwa.js` + mensajes al SW) solo acepta medios locales del mismo origen (fotos, audio y vídeo) y guarda cada paquete en una caché `guatini-species-<id>-…`.
- Si cambias cualquier archivo incluido en `APP_SHELL`, sube el número de versión en `const CACHE = "guatini-shell-vN"` y `const RUNTIME_CACHE = "guatini-runtime-vN"` para invalidar las cachés antiguas.
- El Service Worker y la instalación PWA requieren HTTP/HTTPS; desde `file://` el sitio funciona, pero sin caché offline ni instalación.

## Seguridad y `file://`

`index.html` incluye una CSP estricta:

```
default-src 'self' file:; script-src 'self' file:; worker-src 'self' blob:;
style-src 'self' 'unsafe-inline' file:;
img-src 'self' data: file: blob: https:;
media-src 'self' file: blob: https:;
frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com;
font-src 'self' file:; connect-src 'self';
object-src 'none'; base-uri 'none'; form-action 'none'
```

No hay scripts inline (el tema inicial se aplica desde `js/core/theme-boot.js`), y las fichas de especies se cargan con etiquetas `<script src>` clásicas para no necesitar `fetch` ni `eval`. Los estilos inline permitidos por `style-src` se usan solo para variables CSS de color de estado y el texto de `<noscript>`. `worker-src 'self' blob:` permite el *worker* local que crea MapLibre GL JS a partir de un `blob:`; no se carga código ni cartografía remotos, y todo sigue funcionando desde `file://`.

## Herramientas de `herramientas/`

Solo requieren Python 3; `make_thumbs.py` necesita además Pillow.

| Herramienta | Uso |
| --- | --- |
| `validar_datos.py` | Comprueba la cabecera (sin fichas ni textos de especies), la existencia de cada archivo por idioma, la estructura de las fichas, los atributos canónicos (clave, nombre e icono), la coherencia de medios/taxonomía/científico entre idiomas, los archivos locales y las URLs externas, y que los iconos existan en `icons.js`. `python herramientas/validar_datos.py` |
| `validar_sitio.py` | Valida `index.html` (`lang`, `<main>`, ids únicos, `alt`, referencias locales, CSP sin scripts inline) y llama al validador de datos. `python herramientas/validar_sitio.py` |
| `test_sitio.py` | Pruebas `unittest` del sitio: PWA, i18n es/en/pt, CSP, exportación, aprendizaje, datos por especie/idioma, medios externos, iconos SVG sin emojis, características, editor de aves (infraestructura, dominio, formulario, exportación/importación, marcadores sin fotos), mapa (MapLibre local, cartografía Natural Earth, dominio geográfico, componente/vista, respaldo, i18n e iconos) y caché offline v17. `python herramientas/test_sitio.py` |
| `make_thumbs.py` | Genera las miniaturas de `image/` en `thumbs/image/` (máximo 520 px). `python herramientas/make_thumbs.py` |
| `build_data.py` | Importador legado desde la base SQLite de Guatini v1.0 (`main.db`). Genera la cabecera y las fichas en español; conserva y referencia las fichas `en`/`pt` existentes. Opciones: `--db`, `--output`, `--dry-run`. `python herramientas/build_data.py --dry-run` |

## Ejecutar el sitio

- Directo: abre `index.html` en el navegador (`file://`).
- Servidor local: `python -m http.server 8765 --bind 127.0.0.1` y visita `http://127.0.0.1:8765/`.
- Antes de entregar cambios: `python herramientas/validar_datos.py`, `python herramientas/validar_sitio.py` y `python herramientas/test_sitio.py`.

## Créditos

Proyecto Guatiní (CUJAE). Fotos, audios y vídeos: Nils Navarro Pacheco, Juan Carlos Sepúlveda Peña e Internet; las licencias y autorías de cada medio figuran en la propia ficha.

Mapa: cartografía de **Natural Earth** 1:10m (dominio público, <https://www.naturalearthdata.com/>), incluida localmente en `js/data/mapa.geo.js`; motor **MapLibre GL JS 5.24.2** (licencia BSD-3-Clause en `vendor/maplibre/LICENSE.txt`); patrones de diseño adaptados de la habilidad **mapcn** de Anmol Saini (`AnmolSaini16/mapcn`).
