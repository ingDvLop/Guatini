#!/usr/bin/env python3
"""Validación sin dependencias externas: HTML, CSP, referencias locales y datos de Guatiní."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.dont_write_bytecode = True
if str(Path(__file__).resolve().parent) not in sys.path:
    sys.path.insert(0, str(Path(__file__).resolve().parent))
from validar_datos import validar as validar_fichas


class DocumentParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.local_refs = []
        self.images_without_alt = []
        self.inline_scripts = []
        self.csp = None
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
        if tag == "script" and "src" not in values:
            self.inline_scripts.append(values.get("type", "text/javascript"))
        if tag == "meta" and (values.get("http-equiv") or "").lower() == "content-security-policy":
            self.csp = values.get("content", "")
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
    if parser.lang not in ("es", "en", "pt"):
        errors.append("index.html: falta lang válido (es, en o pt)")
    if parser.main_count != 1:
        errors.append("index.html: debe existir un único <main>")
    duplicates = sorted({x for x in parser.ids if parser.ids.count(x) > 1})
    if duplicates:
        errors.append("IDs duplicados: " + ", ".join(duplicates))
    if parser.images_without_alt:
        errors.append("Imágenes sin alt: " + ", ".join(parser.images_without_alt))
    if parser.inline_scripts:
        errors.append("index.html: hay scripts inline, incompatibles con la CSP estricta")
    if not parser.csp:
        errors.append("index.html: falta la meta Content-Security-Policy")
    else:
        for directiva in ("worker-src 'self'", "connect-src 'self'", "default-src 'self' file:",
                          "script-src 'self' file:", "frame-src https://www.youtube-nocookie.com",
                          "https://player.vimeo.com", "img-src", "media-src"):
            if directiva not in parser.csp:
                errors.append(f"index.html: la CSP no contiene «{directiva}»")
        for directiva in re.findall(r"(?:img-src|media-src)\s+([^;]+)", parser.csp):
            if "https:" not in directiva:
                errors.append("index.html: img-src y media-src deben permitir https:")

    for ref in sorted(set(parser.local_refs)):
        target = (ROOT / ref.lstrip("/"))
        if not target.exists():
            errors.append("Referencia local inexistente: " + ref)
    return errors


def validar_datos():
    """Valida la cabecera, las fichas por especie/idioma y sus medios."""
    return validar_fichas(ROOT)


def main():
    errors = validar_html()
    data_errors, data_warnings = validar_datos()
    errors += data_errors
    for aviso in data_warnings:
        print("AVISO: " + aviso)
    if errors:
        print("VALIDACIÓN FALLIDA")
        for error in errors:
            print("- " + error)
        return 1
    print("VALIDACIÓN OK: HTML, CSP, referencias locales, cabecera, fichas por idioma y medios")
    return 0


if __name__ == "__main__":
    sys.exit(main())
