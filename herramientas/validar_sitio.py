#!/usr/bin/env python3
"""Validación sin dependencias externas: HTML, referencias locales e integridad básica."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parent.parent

class DocumentParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.local_refs = []
        self.images_without_alt = []
        self.lang = None
        self.main_count = 0

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "html":
            self.lang = values.get("lang")
        if "id" in values:
            self.ids.append(values["id"])
        if tag == "main":
            self.main_count += 1
        if tag == "img" and "alt" not in values:
            self.images_without_alt.append(values.get("src", "<sin src>"))
        for attr in ("src", "href"):
            value = values.get(attr)
            if not value:
                continue
            parsed = urlsplit(value)
            if parsed.scheme or value.startswith(("#", "mailto:", "tel:")):
                continue
            self.local_refs.append(unquote(parsed.path))


def validar_html():
    parser = DocumentParser()
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    parser.feed(html)
    errors = []
    if parser.lang not in ("es", "en"):
        errors.append("index.html: falta lang válido")
    if parser.main_count != 1:
        errors.append("index.html: debe existir un único <main>")
    duplicates = sorted({x for x in parser.ids if parser.ids.count(x) > 1})
    if duplicates:
        errors.append("IDs duplicados: " + ", ".join(duplicates))
    if parser.images_without_alt:
        errors.append("Imágenes sin alt: " + ", ".join(parser.images_without_alt))

    for ref in sorted(set(parser.local_refs)):
        target = (ROOT / ref.lstrip("/"))
        if not target.exists():
            errors.append("Referencia local inexistente: " + ref)
    return errors


def validar_datos():
    errors = []
    data = ROOT / "js" / "data" / "guatini.data.js"
    text = data.read_text(encoding="utf-8") if data.exists() else ""
    if not text:
        errors.append("Falta js/data/guatini.data.js")
    if not re.search(r'["\\n ]*especies["\\n ]*:', text):
        errors.append("El archivo de datos no expone especies")
    return errors


def main():
    errors = validar_html() + validar_datos()
    if errors:
        print("VALIDACIÓN FALLIDA")
        for error in errors:
            print("- " + error)
        return 1
    print("VALIDACIÓN OK: HTML, referencias locales y datos básicos")
    return 0

if __name__ == "__main__":
    sys.exit(main())
