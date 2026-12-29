#!/usr/bin/env python3
"""Pruebas automatizadas básicas del sitio Guatiní."""
from pathlib import Path
import json
import re
import sys
import unittest

ROOT = Path(__file__).resolve().parent.parent
TOOLS = Path(__file__).resolve().parent
sys.dont_write_bytecode = True
if str(TOOLS) not in sys.path:
    sys.path.insert(0, str(TOOLS))
from validar_datos import (  # noqa: E402
    CATEGORIAS_FICHA,
    IDIOMAS,
    leer_cabecera,
    leer_ficha,
    validar as validar_datos,
)

RE_EMOJI = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F]")


def _leer(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


class PruebasGuatini(unittest.TestCase):
    def test_archivos_pwa(self):
        manifest = json.loads(_leer("manifest.webmanifest"))
        self.assertEqual(manifest["name"], "Guatiní — Aves de Cuba")
        self.assertTrue((ROOT / "sw.js").exists())
        self.assertEqual(len(manifest["icons"]), 2)

    def test_manifiesto_idiomas_completo(self):
        i18n = _leer("js/core/i18n.js")
        self.assertIn("es:", i18n)
        self.assertIn("en:", i18n)
        self.assertIn("pt:", i18n)
        self.assertIn('const IDIOMAS = ["es", "en", "pt"];', i18n)
        self.assertIn('localStorage.setItem("guatini_idioma", lang)', i18n)
        self.assertIn("textos[lang]?.[clave] ?? textos.es[clave] ?? clave", i18n)

    def test_exportacion_implementada(self):
        export_js = _leer("js/core/export.js")
        self.assertIn("exportarJson", export_js)
        self.assertIn("exportarCsv", export_js)

    def test_accesibilidad_basica(self):
        html = _leer("index.html")
        self.assertIn('lang="es"', html)
        self.assertIn('<main id="app"', html)
        self.assertEqual(html.count("<main"), 1)
        self.assertIn('aria-live="polite"', html)
        self.assertIn("saltar", html.lower())

    def test_instalacion_desde_ajustes_y_pwa(self):
        html = _leer("index.html")
        self.assertIn('id="btn-instalar"', html)
        self.assertIn('src="js/core/pwa.js"', html)
        self.assertIn('rel="manifest"', html)

    def test_modo_aprendizaje_tematico_y_explicaciones(self):
        preguntas = _leer("js/games/preguntas.js")
        engine = _leer("js/games/engine.js")
        main = _leer("js/main.js")
        self.assertIn("crearAprendizaje", preguntas)
        self.assertIn("function bancoCampo(campo)", preguntas)
        self.assertIn("opcion === respuesta ? 1 : 0", preguntas)
        self.assertIn("learning-explanation", engine)
        self.assertIn("btn-learning-hint", engine)
        self.assertIn('router.registrar("aprendizaje"', main)

    def test_traducciones_de_medios_offline(self):
        i18n = _leer("js/core/i18n.js")
        self.assertIn('offlineFotos:"Fotos"', i18n)
        self.assertIn('offlineFotos:"Photos"', i18n)
        self.assertIn("offlineFotos:", i18n)
        self.assertEqual(i18n.count("offlineFotos:"), 3)

    def test_cache_offline_y_fallback(self):
        sw = _leer("sw.js")
        pwa = _leer("js/core/pwa.js")
        self.assertIn("APP_SHELL", sw)
        self.assertIn("caches.open(CACHE)", sw)
        self.assertIn("event.respondWith", sw)
        self.assertIn("event.request.mode === \"navigate\"", sw)
        self.assertIn("status: 503", sw)
        self.assertIn("esDatosDeEspecie", sw)
        self.assertIn("guatini-species-", sw)
        self.assertIn("esExterna", pwa)

    def test_csp_en_index(self):
        html = _leer("index.html")
        m = re.search(
            r'<meta[^>]+http-equiv="Content-Security-Policy"[^>]+content="([^"]+)"', html, re.I
        )
        if not m:
            m = re.search(
                r'<meta[^>]+content="([^"]+)"[^>]+http-equiv="Content-Security-Policy"', html, re.I
            )
        self.assertIsNotNone(m, "Falta la meta Content-Security-Policy en index.html")
        csp = m.group(1)
        self.assertIn("default-src 'self' file:", csp)
        self.assertIn("script-src 'self' file:", csp)
        self.assertIn("worker-src 'self' blob:", csp)
        self.assertIn("connect-src 'self'", csp)
        self.assertIn("frame-src https://www.youtube-nocookie.com", csp)
        self.assertIn("https://player.vimeo.com", csp)
        self.assertRegex(csp, r"img-src[^;]*https:")
        self.assertRegex(csp, r"media-src[^;]*https:")
        script_src = re.search(r"script-src([^;]*)", csp).group(1)
        self.assertNotIn("'unsafe-inline'", script_src)
        self.assertNotIn("'unsafe-eval'", script_src)
        self.assertNotIn("http:", csp.split("frame-src")[1].split(";")[0])
        # Sin scripts inline: todos los <script> deben tener src.
        for etiqueta in re.findall(r"<script\b[^>]*>", html, re.I):
            self.assertIn("src=", etiqueta, f"Script inline encontrado: {etiqueta}")

    def test_herramientas_sin_rutas_absolutas_del_equipo(self):
        for nombre in ("build_data.py", "make_thumbs.py", "validar_datos.py", "validar_sitio.py", "test_sitio.py"):
            texto = (TOOLS / nombre).read_text(encoding="utf-8")
            self.assertNotIn("H:\\Guatini", texto, nombre)
            self.assertNotIn("C:\\Users", texto, nombre)
        self.assertFalse((ROOT / "publish.ps1").exists())

    def test_referencias_del_index(self):
        html = _leer("index.html")
        refs = re.findall(r'(?:src|href)="([^"#]+)"', html)
        locales = [r for r in refs if not re.match(r"^[a-z]+:", r)]
        self.assertTrue(locales)
        for ref in locales:
            self.assertTrue((ROOT / ref.split("?")[0]).exists(), f"Referencia local inexistente en index.html: {ref}")
        scripts = re.findall(r'<script[^>]+src="([^"]+)"', html)
        self.assertGreaterEqual(len(scripts), 5)
        for src in scripts:
            self.assertTrue((ROOT / src).is_file(), f"Script inexistente: {src}")

    def test_recursos_del_dataset(self):
        errores, avisos = validar_datos(ROOT)
        self.assertEqual(errores, [], "Errores de validación de datos:\n" + "\n".join(errores))
        self.assertEqual(avisos, [], "Avisos de validación de datos:\n" + "\n".join(avisos))

    def test_cabecera_sin_textos_de_especies(self):
        datos = leer_cabecera(ROOT)
        self.assertEqual(list(datos["fichas"].keys()), [], "fichas debe estar vacío en la cabecera")
        self.assertEqual(datos["meta"]["idiomas"], list(IDIOMAS))
        self.assertEqual(datos["meta"]["idiomaPorDefecto"], "es")
        self.assertEqual(set(datos["textos"]), set(IDIOMAS))
        self.assertEqual(set(datos["filtros"]), set(IDIOMAS))
        for lang in IDIOMAS:
            self.assertIn("titulo", datos["textos"][lang])
            self.assertIn("descripcion", datos["textos"][lang])
            self.assertIn("categorias", datos["filtros"][lang])
            self.assertIn("opciones", datos["filtros"][lang])
        juegos = datos["meta"]["juegos"]
        self.assertGreaterEqual(len(juegos), 4)
        for juego in juegos:
            self.assertEqual(set(juego) - {"audioDelay"}, {"n", "icono", "tipo"})
            self.assertNotIn("nombre", juego)
            self.assertNotIn("descripcion", juego)
            for lang in IDIOMAS:
                textos_juego = datos["textos"][lang]["juegos"][str(juego["n"])]
                self.assertTrue(textos_juego["nombre"].strip())
                self.assertTrue(textos_juego["descripcion"].strip())
        self.assertTrue(datos["especies"])
        for entrada in datos["especies"]:
            self.assertEqual(set(entrada), {"id", "archivos"})
            self.assertEqual(set(entrada["archivos"]), set(IDIOMAS))
            for lang, rel in entrada["archivos"].items():
                self.assertRegex(rel, rf"^especies/[a-z0-9-]+\.{lang}\.js$")
                self.assertTrue((ROOT / "js" / "data" / rel).is_file(), rel)

    def test_fichas_por_especie_e_idioma(self):
        datos = leer_cabecera(ROOT)
        for entrada in datos["especies"]:
            sid = entrada["id"]
            fichas = {}
            for lang in IDIOMAS:
                ruta = ROOT / "js" / "data" / entrada["archivos"][lang]
                errores = []
                leida = leer_ficha(ruta, errores)
                self.assertIsNotNone(leida, f"{ruta}: {errores}")
                clave_id, clave_lang, ficha = leida
                self.assertEqual(clave_id, sid)
                self.assertEqual(clave_lang, lang)
                self.assertEqual(ficha["id"], sid)
                self.assertEqual(ficha["idioma"], lang)
                for campo in ("nombre", "cientifico", "descripcion", "nidificacion", "dimorfismo",
                              "taxonomia", "atributos", "fotos", "sonidos", "videos"):
                    self.assertIn(campo, ficha)
                self.assertEqual(set(ficha["atributos"]), set(CATEGORIAS_FICHA))
                fichas[lang] = ficha
            base = fichas["es"]
            for lang in ("en", "pt"):
                for campo in ("cientifico", "taxonomia", "fotos", "sonidos", "videos"):
                    self.assertEqual(fichas[lang][campo], base[campo], f"especie {sid}: {campo} difiere en {lang}")
                self.assertRegex(fichas[lang]["nombre"], r"\S")
                self.assertRegex(fichas[lang]["descripcion"], r"\S")
        # Al menos una especie debe tener nombres distintos entre idiomas.
        distintas = 0
        for entrada in datos["especies"]:
            nombres = set()
            for lang in IDIOMAS:
                _, _, ficha = leer_ficha(ROOT / "js" / "data" / entrada["archivos"][lang], [])
                nombres.add(ficha["nombre"])
            if len(nombres) > 1:
                distintas += 1
        self.assertGreater(distintas, 0)

    def test_selector_de_idioma_en_html(self):
        html = _leer("index.html")
        self.assertIn('id="selector-idoma"', html)
        for lang in IDIOMAS:
            self.assertIn(f'data-idioma-opcion="{lang}"', html)
        self.assertIn('data-tema-opcion="claro"', html)
        self.assertIn('data-tema-opcion="oscuro"', html)

    def test_cargar_idioma_y_respaldo(self):
        dominio = _leer("js/domain/especies.js")
        main = _leer("js/main.js")
        self.assertIn("async function cargarIdioma", dominio)
        self.assertIn("function cargarFicha", dominio)
        self.assertIn("GUATINI.fichas[clave]", dominio)
        self.assertIn('document.createElement("script")', dominio)
        self.assertIn("script.src = src", dominio)
        self.assertIn("respaldo", dominio)
        self.assertIn("obsoleto", dominio)
        self.assertIn("cargarIdioma(G.core.i18n.idiomaActual())", main)
        self.assertIn("guatini:idioma-cambiado", main)

    def test_medios_externos_y_normalizacion(self):
        utils = _leer("js/core/utils.js")
        for pieza in ("function esExterna", "function urlExterna", "function youtubeId",
                      "function vimeoId", "function infoVideo", "function posterVideo"):
            self.assertIn(pieza, utils)
        self.assertIn('"https:" + r', utils)
        self.assertIn('"https://" + r.slice(7)', utils)
        self.assertIn("youtube-nocookie.com/embed/", utils)
        self.assertIn("player.vimeo.com/video/", utils)
        especie = _leer("js/views/especie.js")
        for pieza in ("infoVideo", "seccionCaracteristicas", "posterVideo"):
            self.assertIn(pieza, especie)
        self.assertIn("<iframe", especie)
        self.assertIn("video-marco", _leer("css/components/media.css"))

    def test_iconos_svg_y_sin_emojis(self):
        icons = _leer("js/core/icons.js")
        self.assertIn("ICONOS", icons)
        self.assertIn("function pintar", icons)
        self.assertIn("data-icono", icons)
        claves = set(re.findall(r'^\s{4}"([^"]+)": \{ vb:', icons, re.M))
        self.assertGreater(len(claves), 40)
        for nombre in ("ajustes", "cerrar", "arriba", "ciencia", "fotos", "escuchar", "letras"):
            self.assertIn(nombre, claves)
        for cat in ("conservacion", "endemismo", "habitat", "dieta", "actividad", "abundancia"):
            self.assertIn(cat, claves)
        html = _leer("index.html")
        for nombre in re.findall(r'data-icono="([^"]+)"', html):
            self.assertIn(nombre, claves, f"data-icono desconocido en index.html: {nombre}")
        # Sin iconos PNG antiguos: solo se permiten el logotipo de marca y los iconos PWA.
        permitidas = {"ads/guatini_logo.png", "icon/app-192.png", "Icon.ico"}
        refs = re.findall(r'(?:src|href)="([^"]+\.(?:png|jpe?g|webp|svg|gif|ico))"', html, re.I)
        for ref in refs:
            self.assertIn(ref, permitidas, f"Imagen/icono no permitido en index.html: {ref}")
        self.assertNotRegex(html, r'games/[^"\']+\.(?:png|jpe?g|svg)')
        # Sin emojis ni pictogramas en la interfaz ni en los datos.
        archivos = [ROOT / "index.html", ROOT / "sw.js"]
        archivos += list((ROOT / "js").rglob("*.js"))
        archivos += list((ROOT / "css").rglob("*.css"))
        for ruta in archivos:
            texto = ruta.read_text(encoding="utf-8")
            encontrados = sorted(set(RE_EMOJI.findall(texto)))
            self.assertEqual(encontrados, [], f"Emoji/pictograma en {ruta.relative_to(ROOT)}: {encontrados}")

    def test_caracteristicas_con_categoria_icono_y_tooltip(self):
        chips = _leer("js/components/chips.js")
        self.assertIn("seccionCaracteristicas", chips)
        self.assertIn("chipAtributo", chips)
        self.assertIn("rasgo-cat", chips)
        self.assertIn("rasgo-cat-nombre", chips)
        self.assertIn("title=", chips)
        self.assertIn("icono", chips)
        self.assertIn("rasgo-cat", _leer("css/components/cards.css"))

    def test_sw_cachea_datos_de_especies(self):
        sw = _leer("sw.js")
        self.assertRegex(sw, r'const CACHE = "guatini-shell-v\d+";')
        self.assertRegex(sw, r'const RUNTIME_CACHE = "guatini-runtime-v\d+";')
        self.assertIn("./js/core/icons.js", sw)
        self.assertIn("./css/base/iconos.css", sw)
        self.assertIn("./js/components/creditos.js", sw)
        for ruta in re.findall(r'^\s*"(\./[^"]+)",?$', sw, re.M):
            self.assertTrue((ROOT / ruta[2:]).exists(), f"APP_SHELL apunta a un archivo inexistente: {ruta}")

    def test_editor_infraestructura_y_ajustes(self):
        html = _leer("index.html")
        self.assertIn('href="css/views/editor.css"', html)
        self.assertIn('src="js/domain/editor.js"', html)
        self.assertIn('src="js/views/editor.js"', html)
        self.assertIn('id="btn-editor-aves"', html)
        self.assertIn('href="#/editor"', html)
        self.assertIn('data-i18n="editorOpen"', html)
        main = _leer("js/main.js")
        self.assertIn("G.domain.editor.inicializar()", main)
        self.assertRegex(main, r'router\.registrar\("editor"')
        router = _leer("js/core/router.js")
        self.assertIn("editor:", router)

    def test_editor_dominio_crud_almacenamiento_y_exportacion(self):
        dominio = _leer("js/domain/editor.js")
        for pieza in (
            'const DB_NOMBRE = "guatini-editor";',
            'const CLAVE_LOCAL = "guatini_editor_overlay";',
            'const DB_STORE = "estado";',
            'const DB_CLAVE = "overlay";',
            "eliminadas: [], nuevas: [], fichas: {}",
            "function prepararFichas",
            "function borradorDesdeFichas",
            "async function cargarAve",
            "async function guardarAve",
            "async function eliminarAve",
            "async function restaurarAve",
            "async function reiniciar",
            "function crearCopia",
            "async function importarCopia",
            "function crearZip",
            "function exportarPaquete",
            "guatini-datos.zip",
            "LEEME.txt",
            "js/data/guatini.data.js",
            'tipo: "guatini-editor"',
            'image/',
            'audio/',
            'video/',
            "youtubeId",
            "vimeoId",
        ):
            self.assertIn(pieza, dominio, f"Falta en el dominio del editor: {pieza}")
        self.assertIn("G.domain.editor = {", dominio)

    def test_editor_vista_formulario_y_medios(self):
        vista = _leer("js/views/editor.js")
        for pieza in (
            'data-texto=',
            'data-compartido="cientifico"',
            'data-taxonomia="genero"',
            'data-attr-cat=',
            'data-media-accion=',
            'data-media-campo=',
            'data-accion="tab-idioma"',
            'data-accion="eliminar"',
            'data-accion="restaurar"',
            'id="editor-form"',
            'id="editor-eliminadas"',
            'id="editor-export-aviso"',
            'id="editor-importar-input"',
            'id="editor-errores"',
            "window.confirm",
            "recargarConAviso",
        ):
            self.assertIn(pieza, vista, f"Falta en la vista del editor: {pieza}")
        css = _leer("css/views/editor.css")
        for pieza in (
            ".editor-vista",
            ".editor-form",
            ".editor-tab",
            ".editor-media-item",
            ".editor-eliminadas",
            ".editor-aviso-export",
            "@media",
        ):
            self.assertIn(pieza, css, f"Falta en editor.css: {pieza}")

    def test_editor_i18n_e_iconos(self):
        i18n = _leer("js/core/i18n.js")
        for clave in (
            "editorOpen", "editorTitle", "editorSave", "editorSaving", "editorDelete",
            "editorRestore", "editorExport", "editorExportJson", "editorImport",
            "editorReset", "editorDeletedTitle", "editorDeletedHint", "editorSavedToast",
            "editorDeletedToast", "editorRestoredToast", "editorResetToast", "editorImportOk",
            "editorSaveError",
        ):
            self.assertEqual(i18n.count(clave + ":"), 3, f"La clave {clave} debe existir en es, en y pt")
        icons = _leer("js/core/icons.js")
        for nombre in ("agregar", "editar", "eliminar", "descargar", "subir", "revertir", "guardar", "abajo"):
            self.assertIn(f'"{nombre}": {{ vb:', icons, f"Falta el icono SVG del editor: {nombre}")

    def test_editor_marcadores_sin_fotos_y_sw(self):
        self.assertIn("sin-foto-ico", _leer("js/components/cards.js"))
        self.assertIn('sin-foto', _leer("js/components/cards.js"))
        self.assertIn(".foto.sin-foto", _leer("css/components/cards.css"))
        self.assertIn("principal sin-media", _leer("js/views/especie.js"))
        self.assertIn(".principal.sin-media", _leer("css/views/especie.css"))
        self.assertIn("popup-sin-foto", _leer("js/components/mapa.js"))
        self.assertIn(".popup-sin-foto", _leer("css/components/mapa.css"))
        sw = _leer("sw.js")
        for ruta in ("./css/views/editor.css", "./js/domain/editor.js", "./js/views/editor.js"):
            self.assertIn(ruta, sw)
        self.assertIn('"guatini-shell-v17"', sw)
        self.assertIn('"guatini-runtime-v17"', sw)

    def test_mapa_maplibre_local_y_csp(self):
        html = _leer("index.html")
        self.assertIn('href="vendor/maplibre/maplibre-gl.css"', html)
        self.assertIn('src="js/data/mapa.geo.js"', html)
        self.assertIn('src="vendor/maplibre/maplibre-gl.js"', html)
        self.assertLess(
            html.index('src="js/data/mapa.geo.js"'),
            html.index('src="vendor/maplibre/maplibre-gl.js"'),
        )
        self.assertLess(
            html.index('src="vendor/maplibre/maplibre-gl.js"'),
            html.index('src="js/core/namespace.js"'),
        )
        css = _leer("vendor/maplibre/maplibre-gl.css")
        self.assertIn(".maplibregl-map", css)
        vendor = _leer("vendor/maplibre/maplibre-gl.js")
        self.assertIn("maplibregl", vendor)
        self.assertIn("5.24.2", vendor)
        self.assertTrue((ROOT / "vendor/maplibre/LICENSE.txt").is_file())
        self.assertNotIn("unpkg.com", html)
        self.assertNotIn("cdn.jsdelivr.net", html)

    def test_mapa_cartografia_local_natural_earth(self):
        bruto = _leer("js/data/mapa.geo.js")
        self.assertIn("Natural Earth", bruto)
        self.assertEqual(
            set(re.findall(r"https?://[^\"\s]+", bruto)),
            {"https://www.naturalearthdata.com/"},
        )
        self.assertNotIn("tile.openstreetmap", bruto)
        self.assertNotIn("mapbox://", bruto)
        cuerpo = bruto[bruto.index("GUATINI.mapaGeo"):].split("=", 1)[1].strip()
        datos = json.loads(cuerpo.rstrip(";"))
        self.assertEqual(datos["fuente"], "Natural Earth 1:10m (dominio público)")
        self.assertEqual(len(datos["cuba"]["features"]), 1)
        self.assertEqual(len(datos["vecinos"]["features"]), 5)
        provincias = datos["provincias"]["features"]
        self.assertEqual(len(provincias), 16)
        nombres = {f["properties"]["nombre"] for f in provincias}
        self.assertIn("La Habana", nombres)
        self.assertNotIn("Ciudad de la Habana", nombres)
        self.assertEqual(set(datos["bboxes"]), nombres)
        for nombre, bbox in datos["bboxes"].items():
            self.assertEqual(len(bbox), 4, nombre)
            self.assertLess(bbox[0], bbox[2], nombre)
            self.assertLess(bbox[1], bbox[3], nombre)
            self.assertAlmostEqual(bbox[0], min(p[0] for p in self._puntos_geometria(
                next(f for f in provincias if f["properties"]["nombre"] == nombre)["geometry"])), 2)
        for coleccion in ("cuba", "vecinos", "provincias"):
            for feature in datos[coleccion]["features"]:
                self.assertIn(feature["geometry"]["type"], ("Polygon", "MultiPolygon"))
        lon0, lat0, lon1, lat1 = datos["cubaBbox"]
        self.assertLess(lon0, lon1)
        self.assertLess(lat0, lat1)
        self.assertTrue(-86 <= lon0 <= -84)
        self.assertTrue(-74 <= lon1 <= -73)

    @staticmethod
    def _puntos_geometria(geom):
        def aplanar(valor):
            if isinstance(valor[0], (int, float)):
                return [valor]
            salida = []
            for parte in valor:
                salida.extend(aplanar(parte))
            return salida
        return aplanar(geom["coordinates"])

    def test_mapa_dominio_geografia(self):
        geo = _leer("js/domain/geografia.js")
        for pieza in (
            "GUATINI.mapaGeo",
            "function provinciaDe",
            "function provincias",
            "function bboxDeProvincia",
            "function bboxDeCuba",
            "function avistamientosGlobales",
            "cacheProvincias",
            "provincia: provinciaDe(m.lon, m.lat)",
            "G.domain.geografia = {",
        ):
            self.assertIn(pieza, geo, f"Falta en geografia.js: {pieza}")

    def test_mapa_componente_maplibre_estilo_mapcn(self):
        comp = _leer("js/components/mapa.js")
        for pieza in (
            "window.maplibregl.Map",
            "window.maplibregl.Popup",
            "window.maplibregl.Marker",
            "cluster: true",
            "clusterRadius",
            "clusterMaxZoom",
            "fill-opacity",
            "mapa-cluster-etiqueta",
            "data-mapa-tooltip",
            "mapa-popup-card",
            "data-mapa-accion",
            "data-mapa-cerrar",
            "requestFullscreen",
            "fullscreenchange",
            "MutationObserver",
            "ResizeObserver",
            "function iniciarFallback",
            "mapFallbackNotice",
            "guatini:antes-de-vista",
            "maxBounds",
        ):
            self.assertIn(pieza, comp, f"Falta en el componente del mapa: {pieza}")
        self.assertNotIn("__mapaDebug", comp)
        view = _leer("js/views/mapa.js")
        for pieza in (
            "mapa.montar",
            "kpi-avistamientos",
            "kpi-especies",
            "kpi-familias",
            "kpi-provincias",
            "#map-buscar",
            "#map-familia",
            "#map-estado",
            "#map-provincia",
            "mapa-especie-item",
            "mapa-vacio",
            "irAProvincia",
            "irAPuntos",
            "centrarEnCuba",
            "alSeleccionarPunto",
            "mapa-sin-provincias",
        ):
            self.assertIn(pieza, view, f"Falta en la vista del mapa: {pieza}")
        css = _leer("css/components/mapa.css")
        for pieza in (
            ".mapa-vista",
            ".mapa-kpis",
            ".mapa-layout",
            ".mapa-controles",
            ".mapa-control",
            ".mapa-cluster-etiqueta",
            ".mapa-tooltip",
            ".mapa-popup-card",
            ".mapa-fallback",
            ".mapa-especie",
            ".mapa-sin-provincias",
            ".mapa-popup-abajo",
            ".mapa-popup-centrado",
            ".popup-sin-foto",
            "@media",
        ):
            self.assertIn(pieza, css, f"Falta en mapa.css: {pieza}")
        self.assertNotIn("http://", css)
        especie = _leer("js/views/especie.js")
        self.assertIn('id="mapa-especie"', especie)
        self.assertIn("mapa.montar(contMapa", especie)
        self.assertIn('modo: "especie"', especie)
        router = _leer("js/core/router.js")
        self.assertIn('document.dispatchEvent(new CustomEvent("guatini:antes-de-vista"))', router)
        self.assertIn('document.addEventListener("guatini:antes-de-vista", destruirTodos)', comp)

    def test_mapa_i18n_e_iconos(self):
        i18n = _leer("js/core/i18n.js")
        for clave in (
            "mapTitle", "mapHint", "mapSearch", "mapProvince", "mapAllProvinces",
            "mapClearFilters", "mapSightingsStat", "mapSpeciesStat", "mapFamiliesStat",
            "mapProvincesStat", "mapSpeciesList", "mapNoResults", "mapNoResultsHint",
            "mapConservationLegend", "mapDensityLegend", "mapDensityLow", "mapDensityHigh",
            "mapProvinceClickHint", "mapResetView", "mapZoomIn", "mapZoomOut",
            "mapFullscreen", "mapExitFullscreen", "mapLoading", "mapClose",
            "mapCoordinates", "mapTypePhoto", "mapTypeAudio", "mapTypeVideo",
            "mapCredit", "mapShowingCount", "mapSelectProvince", "mapAll", "mapListHint",
            "mapFallbackNotice", "mapAlt", "allSightings",
        ):
            self.assertEqual(i18n.count(clave + ":"), 3, f"La clave {clave} debe existir en es, en y pt")
        icons = _leer("js/core/icons.js")
        for nombre in ("acercar", "alejar", "centrar", "pantalla", "contraer"):
            self.assertIn(f'"{nombre}": {{ vb:', icons, f"Falta el icono SVG del mapa: {nombre}")

    def test_mapa_sw_v17_y_recursos_offline(self):
        sw = _leer("sw.js")
        self.assertIn('"guatini-shell-v17"', sw)
        self.assertIn('"guatini-runtime-v17"', sw)
        for ruta in (
            "./vendor/maplibre/maplibre-gl.css",
            "./vendor/maplibre/maplibre-gl.js",
            "./js/data/mapa.geo.js",
        ):
            self.assertIn(f'"{ruta}"', sw, f"APP_SHELL debe precachear {ruta}")


if __name__ == "__main__":
    unittest.main(verbosity=2)
