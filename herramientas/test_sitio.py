#!/usr/bin/env python3
"""Pruebas automatizadas básicas del sitio Guatiní."""
from pathlib import Path
import json
import re
import unittest

ROOT = Path(__file__).resolve().parent.parent

class PruebasGuatini(unittest.TestCase):
    def test_archivos_pwa(self):
        manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
        self.assertEqual(manifest["name"], "Guatiní — Aves de Cuba")
        self.assertTrue((ROOT / "sw.js").exists())
        self.assertEqual(len(manifest["icons"]), 2)

    def test_manifiesto_idiomas_completo(self):
        i18n = (ROOT / "js" / "core" / "i18n.js").read_text(encoding="utf-8")
        self.assertIn("es:", i18n)
        self.assertIn("en:", i18n)
        self.assertIn('localStorage.setItem("guatini_idioma", lang)', i18n)

    def test_exportacion_implementada(self):
        export_js = (ROOT / "js" / "core" / "export.js").read_text(encoding="utf-8")
        self.assertIn("exportarJson", export_js)
        self.assertIn("exportarCsv", export_js)

    def test_accesibilidad_basica(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('class="skip-link"', html)
        self.assertIn('tabindex="-1"', html)
        self.assertIn('role="dialog"', html)

    def test_instalacion_desde_ajustes_y_pwa(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        pwa = (ROOT / "js" / "core" / "pwa.js").read_text(encoding="utf-8")
        self.assertIn('id="btn-instalar"', html)
        self.assertIn('id="install-status"', html)
        self.assertIn('id="offline-status"', html)
        self.assertIn('"beforeinstallprompt"', pwa)
        self.assertIn('"appinstalled"', pwa)
        self.assertIn('navigator.serviceWorker.register("./sw.js")', pwa)
        self.assertIn('tipo: "estimar-especie"', pwa)
        self.assertIn('tipo: "guardar-especie"', pwa)
        self.assertIn('tipo: "quitar-especie"', pwa)

    def test_modo_aprendizaje_tematico_y_explicaciones(self):
        games = (ROOT / "js" / "views" / "juegos.js").read_text(encoding="utf-8")
        questions = (ROOT / "js" / "games" / "preguntas.js").read_text(encoding="utf-8")
        engine = (ROOT / "js" / "games" / "engine.js").read_text(encoding="utf-8")
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        for topic in ("general", "taxonomia", "conservacion", "habitat", "dieta", "endemismo"):
            self.assertIn(f'value="{topic}"', games)
        for difficulty in ("facil", "media", "dificil"):
            self.assertIn(f'value="{difficulty}"', games)
        self.assertIn("crearAprendizaje", questions)
        self.assertIn("function bancoCampo(campo)", questions)
        self.assertIn("return bancoCampo(campo).filter(valor => !correctas.includes(valor)).length >= cantidad - 1;", questions)
        self.assertIn('norm(opcion) === norm(respuesta)', questions)
        self.assertIn("learning-explanation", engine)
        self.assertIn("btn-learning-hint", engine)
        self.assertIn('router.registrar("aprendizaje"', (ROOT / "js" / "main.js").read_text(encoding="utf-8"))
        self.assertIn('src="js/core/pwa.js"', html)

    def test_traducciones_de_medios_offline(self):
        i18n = (ROOT / "js" / "core" / "i18n.js").read_text(encoding="utf-8")
        species = (ROOT / "js" / "views" / "especie.js").read_text(encoding="utf-8")
        self.assertIn('offlineFotos:"Fotos"', i18n)
        self.assertIn('offlineFotos:"Photos"', i18n)
        self.assertIn('ti("offlineFotos")', species)

    def test_cache_offline_y_fallback(self):
        worker = (ROOT / "sw.js").read_text(encoding="utf-8")
        self.assertIn('"./js/core/pwa.js"', worker)
        self.assertIn('status: 503', worker)
        self.assertIn('event.request.mode === "navigate"', worker)
        self.assertIn('MAX_RUNTIME_IMAGES', worker)
        self.assertIn('responderRango(cachedSpecies, rango)', worker)
        self.assertIn('new Response(cuerpo, { status: 206', worker)
        self.assertIn('guatini-species-', worker)
        self.assertIn(r'\.(?:mp4|webm)(?:\.jpe?g)?$', worker)
        self.assertIn('"./ads/guatini_logo.png"', worker)
        shell_paths = re.findall(r'^\s*"(\./[^"]+)",?$', worker, re.MULTILINE)
        for relative in shell_paths:
            target = ROOT / relative[2:]
            self.assertTrue(target.is_file(), f"Recurso precacheado inexistente: {relative}")

    def test_csp_permite_service_worker_mismo_origen(self):
        files = [
            ROOT / "Seguridad" / "cabeceras" / "_headers",
            ROOT / "Seguridad" / "cabeceras" / "netlify.toml",
            ROOT / "Seguridad" / "cabeceras" / "vercel.json",
            ROOT / "Seguridad" / "cabeceras" / "nginx.conf",
            ROOT / "Seguridad" / "cabeceras" / "apache.htaccess",
        ]
        for path in files:
            policy = path.read_text(encoding="utf-8")
            self.assertIn("worker-src 'self'", policy, str(path))
            self.assertIn("connect-src 'self'", policy, str(path))
            self.assertNotIn("worker-src 'none'", policy, str(path))

    def test_herramientas_sin_rutas_absolutas_del_equipo(self):
        build = (ROOT / "herramientas" / "build_data.py").read_text(encoding="utf-8")
        thumbs = (ROOT / "herramientas" / "make_thumbs.py").read_text(encoding="utf-8")
        publish = (ROOT / "Seguridad" / "publicar.ps1").read_text(encoding="utf-8")
        self.assertNotIn("H:\\\\Guatini web", build)
        self.assertNotIn("H:\\\\Guatini web", thumbs)
        self.assertIn('if (-not $Fuente)     { $Fuente = $Raiz }', publish)
        self.assertIn('$Publicos = @("index.html", "manifest.webmanifest", "sw.js", "css", "js", "assets")', publish)

    def test_referencias_del_index(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        refs = re.findall(r'(?:src|href)="([^"]+)"', html)
        for ref in refs:
            if ":" in ref or ref.startswith(("#", "mailto:", "tel:")):
                continue
            self.assertTrue((ROOT / ref).exists(), "Referencia inexistente: " + ref)

    def test_recursos_del_dataset(self):
        source = (ROOT / "js" / "data" / "guatini.data.js").read_text(encoding="utf-8")
        data = json.loads(source.split("const GUATINI = ", 1)[1].strip().rstrip(";"))
        rutas = [data["meta"]["mapa"]["imagen"]]
        rutas.extend(juego["icono"] for juego in data["meta"]["juegos"])
        for especie in data["especies"]:
            rutas.extend(item["ruta"] for item in especie["fotos"] + especie["sonidos"] + especie["videos"])
            rutas.extend(item["icon"] for items in especie["atributos"].values() for item in items if item.get("icon"))
        rutas.extend(item["icon"] for items in data["filtros"].values() for item in items if item.get("icon"))
        for ruta in rutas:
            normalizada = ruta[7:] if ruta.startswith("assets/") else ruta
            self.assertTrue((ROOT / normalizada).is_file(), f"Recurso inexistente: {ruta}")

if __name__ == "__main__":
    unittest.main(verbosity=2)
