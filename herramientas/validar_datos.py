#!/usr/bin/env python3
"""Valida los datos de Guatiní sin dependencias externas.

Comprueba:
  · la cabecera js/data/guatini.data.js (meta, textos, filtros, especies y fichas vacías);
  · que cada especie tenga sus archivos por idioma en js/data/especies/;
  · que cada ficha tenga id e idioma correctos, textos localizados, taxonomía,
    atributos canónicos (clave, nombre e icono) y medios idénticos entre idiomas;
  · que los medios locales existan y las URLs externas sean https válidas
    (YouTube y Vimeo reconocibles, vídeos directos o enlaces);
  · que los iconos usados existan en el registro de js/core/icons.js.

Uso: python herramientas/validar_datos.py
La función validar(raiz) devuelve (errores, avisos) y la usan validar_sitio.py y test_sitio.py.
"""
from pathlib import Path
from urllib.parse import urlsplit
import json
import re
import sys


ROOT = Path(__file__).resolve().parent.parent

IDIOMAS = ("es", "en", "pt")
IDIOMA_BASE = "es"
CATEGORIAS_FICHA = ("conservacion", "endemismo", "habitat", "dieta", "actividad", "abundancia")
CATEGORIAS_FILTRO = ("conservacion", "habitat", "dieta", "endemismo", "actividad", "abundancia")
TIPOS_JUEGO = ("select", "write", "letters")
EXT_VIDEO_DIRECTO = (".mp4", ".webm", ".ogv", ".mov", ".m4v")
CAMPOS_FICHA = (
    "id", "idioma", "nombre", "cientifico", "descripcion", "nidificacion",
    "dimorfismo", "taxonomia", "atributos", "fotos", "sonidos", "videos",
)
CAMPOS_COMUNES = ("cientifico", "taxonomia", "fotos", "sonidos", "videos")
CAMPOS_MEDIA = ("fecha", "autor", "licencia")

RE_ICONO = re.compile(r'^\s{4}"([^"]+)": \{ vb:', re.M)
RE_FICHA = re.compile(r'^GUATINI\.fichas\["(\d+)\.([a-z]+)"\]\s*=\s*')
RE_COMENTARIO_INICIAL = re.compile(r'^(?:\s|/\*.*?\*/|//[^\n]*(?:\n|$))*', re.S)
RE_YOUTUBE = re.compile(
    r"(?:youtu\.be/|youtube(?:-nocookie)?\.com/(?:watch\?(?:.*&)?v=|embed/|shorts/|live/|v/))([A-Za-z0-9_-]{11})"
)
RE_VIMEO = re.compile(r"(?:player\.)?vimeo\.com/(?:video/)?(\d+)")
RE_URL = re.compile(r"^(?:https?:)?//", re.I)


# ---------------------------------------------------------------------------
# Lectura de los archivos JavaScript con datos
# ---------------------------------------------------------------------------

def _json_tras_marca(texto, marca, donde, errores):
    """Extrae el objeto JSON que sigue a «marca» y termina en «;»."""
    i = texto.find(marca)
    if i == -1:
        errores.append(f"{donde}: no se encontró «{marca.strip()}»")
        return None
    cuerpo = texto[i + len(marca):].strip()
    if cuerpo.endswith(";"):
        cuerpo = cuerpo[:-1].rstrip()
    try:
        return json.loads(cuerpo)
    except json.JSONDecodeError as e:
        errores.append(f"{donde}: JSON no válido ({e.msg}, línea {e.lineno})")
        return None


def leer_cabecera(raiz=None):
    """Devuelve el objeto de la cabecera (lanza ValueError si no se puede leer)."""
    raiz = Path(raiz) if raiz else ROOT
    ruta = raiz / "js" / "data" / "guatini.data.js"
    texto = ruta.read_text(encoding="utf-8")
    errores = []
    datos = _json_tras_marca(texto, "const GUATINI = ", "guatini.data.js", errores)
    if datos is None:
        raise ValueError("; ".join(errores))
    return datos


def leer_ficha(ruta, errores):
    """Lee js/data/especies/<slug>.<idioma>.js y devuelve (id, idioma, ficha)."""
    ruta = Path(ruta)
    donde = ruta.name
    texto = ruta.read_text(encoding="utf-8").lstrip("\ufeff")
    inicio = RE_COMENTARIO_INICIAL.match(texto)
    resto = texto[inicio.end():] if inicio else texto
    m = RE_FICHA.match(resto)
    if not m:
        errores.append(f"{donde}: debe contener GUATINI.fichas[\"<id>.<idioma>\"] = {{…}};")
        return None
    clave_id, clave_lang = m.group(1), m.group(2)
    cuerpo = resto[m.end():].strip()
    if not cuerpo.endswith(";"):
        errores.append(f"{donde}: falta el «;» final")
        return None
    cuerpo = cuerpo[:-1].rstrip()
    try:
        ficha = json.loads(cuerpo)
    except json.JSONDecodeError as e:
        errores.append(f"{donde}: JSON no válido ({e.msg}, línea {e.lineno})")
        return None
    if not isinstance(ficha, dict):
        errores.append(f"{donde}: la ficha debe ser un objeto")
        return None
    return int(clave_id), clave_lang, ficha


# ---------------------------------------------------------------------------
# Utilidades de validación
# ---------------------------------------------------------------------------

def _texto(valor):
    return isinstance(valor, str) and bool(valor.strip())


def _es_externa(ruta):
    return isinstance(ruta, str) and bool(RE_URL.match(ruta.strip()))


def _normalizar_ruta_local(ruta):
    r = ruta.strip().replace("\\", "/")
    if r.startswith("assets/"):
        r = r[7:]
    return r


def _ruta_local(raiz, ruta):
    """Devuelve la ruta en disco o None si la ruta local no es segura."""
    if not _texto(ruta):
        return None
    r = _normalizar_ruta_local(ruta)
    if not r or r.startswith("/") or re.match(r"^[A-Za-z]:", r):
        return None
    if any(parte in ("", "..") for parte in r.split("/")):
        return None
    return raiz / r


def _validar_url_externa(url, donde, errores, avisos):
    """Valida una URL externa y la devuelve normalizada (o None si no es válida)."""
    if not _texto(url):
        errores.append(f"{donde}: URL externa vacía")
        return None
    u = url.strip()
    if u.startswith("//"):
        avisos.append(f"{donde}: URL relativa al protocolo; se usará https:{u[:48]}")
        u = "https:" + u
    elif re.match(r"^http://", u, re.I):
        avisos.append(f"{donde}: URL http://; se convertirá a https:// ({u[:56]})")
        u = "https://" + u[7:]
    elif not re.match(r"^https://", u, re.I):
        errores.append(f"{donde}: URL externa no permitida (solo https://): {url}")
        return None
    if re.search(r"\s", u):
        errores.append(f"{donde}: la URL contiene espacios: {url}")
        return None
    partes = urlsplit(u)
    host = (partes.hostname or "").lower()
    if not host or "." not in host:
        errores.append(f"{donde}: URL sin dominio válido: {url}")
        return None
    return u


def _validar_video_externo(url, donde, errores, avisos):
    host = (urlsplit(url).hostname or "").lower()
    if "youtube" in host or host == "youtu.be":
        if not RE_YOUTUBE.search(url):
            errores.append(f"{donde}: URL de YouTube sin identificador de vídeo válido: {url}")
    elif "vimeo" in host:
        if not RE_VIMEO.search(url):
            errores.append(f"{donde}: URL de Vimeo sin identificador de vídeo válido: {url}")
    else:
        extension = Path(urlsplit(url).path).suffix.lower()
        if extension not in EXT_VIDEO_DIRECTO:
            avisos.append(f"{donde}: vídeo externo sin extensión directa; se mostrará como enlace: {url}")


def _validar_recurso(raiz, ruta, donde, errores, avisos, tipo="archivo"):
    """Valida una ruta local o URL externa (fotos, sonidos, vídeos, pósteres, mapa)."""
    if not _texto(ruta):
        errores.append(f"{donde}: falta la ruta")
        return
    if _es_externa(ruta):
        url = _validar_url_externa(ruta, donde, errores, avisos)
        if url and tipo == "video":
            _validar_video_externo(url, donde, errores, avisos)
        return
    destino = _ruta_local(raiz, ruta)
    if destino is None:
        errores.append(f"{donde}: ruta local no válida: {ruta}")
    elif not destino.is_file():
        errores.append(f"{donde}: no existe el archivo local: {ruta}")


def _validar_item_media(raiz, item, tipo, donde, errores, avisos):
    if not isinstance(item, dict):
        errores.append(f"{donde}: cada medio debe ser un objeto")
        return
    if "ruta" not in item:
        errores.append(f"{donde}: falta «ruta»")
    else:
        _validar_recurso(raiz, item.get("ruta"), f"{donde}.ruta", errores, avisos, "video" if tipo == "videos" else "archivo")
    for campo in CAMPOS_MEDIA:
        if campo in item and item[campo] is not None and not isinstance(item[campo], str):
            errores.append(f"{donde}.{campo}: debe ser texto o null")
    for campo, limite in (("lat", 90), ("lon", 180)):
        if campo in item and item[campo] is not None:
            valor = item[campo]
            if isinstance(valor, bool) or not isinstance(valor, (int, float)):
                errores.append(f"{donde}.{campo}: debe ser un número o null")
            elif not -limite <= valor <= limite:
                errores.append(f"{donde}.{campo}: fuera de rango ({valor})")
    if "poster" in item and item["poster"] not in (None, ""):
        if not _texto(item["poster"]):
            errores.append(f"{donde}.poster: debe ser texto")
        else:
            _validar_recurso(raiz, item["poster"], f"{donde}.poster", errores, avisos)


def _validar_atributos(ficha, lang, opciones, iconos, donde, errores):
    atributos = ficha.get("atributos")
    if not isinstance(atributos, dict):
        errores.append(f"{donde}: «atributos» debe ser un objeto por categoría")
        return
    claves_cat = set(atributos)
    esperadas = set(CATEGORIAS_FICHA)
    if claves_cat != esperadas:
        faltan = ", ".join(sorted(esperadas - claves_cat)) or "ninguna"
        sobran = ", ".join(sorted(claves_cat - esperadas)) or "ninguna"
        errores.append(f"{donde}.atributos: categorías incorrectas (faltan: {faltan}; sobran: {sobran})")
    for cat in CATEGORIAS_FICHA:
        if cat not in atributos:
            continue
        lista = atributos[cat]
        if not isinstance(lista, list) or not lista:
            errores.append(f"{donde}.atributos.{cat}: debe ser una lista no vacía")
            continue
        vistas = set()
        for i, item in enumerate(lista):
            lugar = f"{donde}.atributos.{cat}[{i}]"
            if not isinstance(item, dict):
                errores.append(f"{lugar}: debe ser un objeto {{clave, nombre, icono}}")
                continue
            if set(item) != {"clave", "nombre", "icono"}:
                errores.append(f"{lugar}: campos incorrectos ({', '.join(sorted(item))}); se esperan clave, nombre e icono")
            clave, nombre, icono = item.get("clave"), item.get("nombre"), item.get("icono")
            if not _texto(clave) or not _texto(nombre) or not _texto(icono):
                errores.append(f"{lugar}: clave, nombre e icono deben ser texto no vacío")
                continue
            if clave in vistas:
                errores.append(f"{lugar}: clave repetida «{clave}»")
            vistas.add(clave)
            nombres = opciones.get(lang, {}).get(cat, {})
            if clave not in nombres:
                errores.append(f"{lugar}: la clave «{clave}» no existe en filtros.{lang}.opciones.{cat}")
            elif nombres[clave] != nombre:
                errores.append(f"{lugar}: el nombre «{nombre}» no coincide con filtros.{lang}.opciones.{cat}.{clave} («{nombres[clave]}»)")
            if icono not in iconos:
                errores.append(f"{lugar}: el icono «{icono}» no existe en js/core/icons.js")
            if cat == "conservacion" and icono != "conservacion":
                errores.append(f"{lugar}: los atributos de conservación deben usar el icono «conservacion»")


def _validar_ficha(raiz, ficha, sid, lang, opciones, iconos, errores, avisos):
    donde = f"especie {sid} [{lang}]"
    faltan = [c for c in CAMPOS_FICHA if c not in ficha]
    if faltan:
        errores.append(f"{donde}: faltan campos: {', '.join(faltan)}")
    for campo in ("nombre", "cientifico", "descripcion"):
        if campo in ficha and not _texto(ficha[campo]):
            errores.append(f"{donde}.{campo}: debe ser texto no vacío")
    for campo in ("nidificacion", "dimorfismo"):
        valor = ficha.get(campo)
        if valor is not None and not isinstance(valor, str):
            errores.append(f"{donde}.{campo}: debe ser texto o null")
        elif isinstance(valor, str) and not valor.strip():
            avisos.append(f"{donde}.{campo}: texto vacío")

    taxonomia = ficha.get("taxonomia")
    if not isinstance(taxonomia, dict):
        errores.append(f"{donde}.taxonomia: debe ser un objeto con genero, familia y orden")
    else:
        for nivel in ("genero", "familia", "orden"):
            if not _texto(taxonomia.get(nivel)):
                errores.append(f"{donde}.taxonomia.{nivel}: falta o está vacío")

    _validar_atributos(ficha, lang, opciones, iconos, donde, errores)

    for tipo in ("fotos", "sonidos", "videos"):
        lista = ficha.get(tipo)
        if not isinstance(lista, list):
            errores.append(f"{donde}.{tipo}: debe ser una lista")
            continue
        for i, item in enumerate(lista):
            _validar_item_media(raiz, item, tipo, f"{donde}.{tipo}[{i}]", errores, avisos)


# ---------------------------------------------------------------------------
# Validación completa
# ---------------------------------------------------------------------------

def validar(raiz=None):
    """Valida cabecera, fichas, iconos y medios. Devuelve (errores, avisos)."""
    raiz = Path(raiz) if raiz else ROOT
    errores, avisos = [], []

    # 1. Registro de iconos
    icons_js = raiz / "js" / "core" / "icons.js"
    if not icons_js.is_file():
        errores.append("Falta js/core/icons.js")
        iconos = set()
    else:
        iconos = set(RE_ICONO.findall(icons_js.read_text(encoding="utf-8")))
        if not iconos:
            errores.append("No se encontraron iconos en js/core/icons.js")

    # 2. Cabecera
    ruta_cabecera = raiz / "js" / "data" / "guatini.data.js"
    if not ruta_cabecera.is_file():
        errores.append("Falta js/data/guatini.data.js")
        return errores, avisos
    datos = _json_tras_marca(ruta_cabecera.read_text(encoding="utf-8"), "const GUATINI = ", "guatini.data.js", errores)
    if not isinstance(datos, dict):
        if datos is not None:
            errores.append("guatini.data.js: la cabecera debe ser un objeto")
        return errores, avisos

    for clave in ("meta", "textos", "filtros", "especies", "fichas"):
        if clave not in datos:
            errores.append(f"guatini.data.js: falta «{clave}»")
    for clave in ("meta", "textos", "filtros"):
        if clave in datos and not isinstance(datos[clave], dict):
            errores.append(f"guatini.data.js: «{clave}» debe ser un objeto")
            return errores, avisos
    if "especies" in datos and not isinstance(datos["especies"], list):
        errores.append("guatini.data.js: «especies» debe ser una lista")
        return errores, avisos
    if "fichas" in datos and datos["fichas"] != {}:
        errores.append("guatini.data.js: «fichas» debe estar vacío en la cabecera (se rellena al cargar las fichas)")
    if any(c not in datos for c in ("meta", "textos", "filtros", "especies")):
        return errores, avisos

    meta, textos, filtros, especies = datos["meta"], datos["textos"], datos["filtros"], datos["especies"]

    # 3. meta
    if not _texto(meta.get("titulo")):
        errores.append("meta.titulo: falta o está vacío")
    colores = meta.get("colores")
    if not isinstance(colores, dict) or not all(_texto(colores.get(c)) for c in ("primario", "acento")):
        errores.append("meta.colores: debe incluir primario y acento")
    mapa = meta.get("mapa")
    if not isinstance(mapa, dict):
        errores.append("meta.mapa: debe ser un objeto")
    elif "imagen" not in mapa:
        errores.append("meta.mapa.imagen: falta la imagen")
    else:
        _validar_recurso(raiz, mapa.get("imagen"), "meta.mapa.imagen", errores, avisos)

    idiomas = meta.get("idiomas")
    if not isinstance(idiomas, list) or not idiomas or not all(isinstance(x, str) for x in idiomas):
        errores.append("meta.idiomas: debe ser una lista de códigos de idioma")
        idiomas = list(IDIOMAS)
    else:
        for lang in IDIOMAS:
            if lang not in idiomas:
                errores.append(f"meta.idiomas: falta el idioma «{lang}»")
        for lang in idiomas:
            if lang not in IDIOMAS:
                avisos.append(f"meta.idiomas: idioma no reconocido por la interfaz: {lang}")
        if len(set(idiomas)) != len(idiomas):
            errores.append("meta.idiomas: hay idiomas repetidos")
    idioma_base = meta.get("idiomaPorDefecto")
    if idioma_base != IDIOMA_BASE:
        errores.append(f"meta.idiomaPorDefecto: debe ser «{IDIOMA_BASE}»")
    if idioma_base not in idiomas:
        errores.append("meta.idiomaPorDefecto: no está en meta.idiomas")

    juegos = meta.get("juegos")
    numeros_juegos = set()
    if not isinstance(juegos, list) or not juegos:
        errores.append("meta.juegos: debe ser una lista no vacía")
        juegos = []
    for i, juego in enumerate(juegos):
        lugar = f"meta.juegos[{i}]"
        if not isinstance(juego, dict):
            errores.append(f"{lugar}: debe ser un objeto")
            continue
        n = juego.get("n")
        if isinstance(n, bool) or not isinstance(n, int) or n < 1:
            errores.append(f"{lugar}.n: debe ser un entero positivo")
        elif str(n) in numeros_juegos:
            errores.append(f"{lugar}.n: número de juego repetido ({n})")
        else:
            numeros_juegos.add(str(n))
        icono = juego.get("icono")
        if not _texto(icono):
            errores.append(f"{lugar}.icono: falta el icono")
        elif icono not in iconos:
            errores.append(f"{lugar}.icono: el icono «{icono}» no existe en js/core/icons.js")
        if juego.get("tipo") not in TIPOS_JUEGO:
            errores.append(f"{lugar}.tipo: debe ser uno de {', '.join(TIPOS_JUEGO)}")
        for campo in ("nombre", "descripcion"):
            if campo in juego:
                errores.append(f"{lugar}.{campo}: los textos de los juegos van en «textos», no en «meta»")

    # 4. textos
    for lang in idiomas:
        tx = textos.get(lang)
        if not isinstance(tx, dict):
            errores.append(f"textos.{lang}: falta")
            continue
        for campo in ("titulo", "descripcion"):
            if not _texto(tx.get(campo)):
                errores.append(f"textos.{lang}.{campo}: falta o está vacío")
        tjuegos = tx.get("juegos")
        if not isinstance(tjuegos, dict):
            errores.append(f"textos.{lang}.juegos: debe ser un objeto indexado por número de juego")
        else:
            for n in sorted(numeros_juegos):
                jt = tjuegos.get(n)
                if not isinstance(jt, dict):
                    errores.append(f"textos.{lang}.juegos.{n}: falta")
                    continue
                for campo in ("nombre", "descripcion"):
                    if not _texto(jt.get(campo)):
                        errores.append(f"textos.{lang}.juegos.{n}.{campo}: falta o está vacío")
            for n in sorted(set(tjuegos) - numeros_juegos):
                avisos.append(f"textos.{lang}.juegos.{n}: no corresponde a ningún juego de meta.juegos")

    # 5. filtros
    opciones = {}  # lang -> cat -> {clave: nombre}
    for lang in idiomas:
        fl = filtros.get(lang)
        if not isinstance(fl, dict):
            errores.append(f"filtros.{lang}: falta")
            continue
        cats = fl.get("categorias")
        if not isinstance(cats, dict):
            errores.append(f"filtros.{lang}.categorias: debe ser un objeto")
            continue
        if set(cats) != set(CATEGORIAS_FILTRO):
            faltan = ", ".join(sorted(set(CATEGORIAS_FILTRO) - set(cats))) or "ninguna"
            sobran = ", ".join(sorted(set(cats) - set(CATEGORIAS_FILTRO))) or "ninguna"
            errores.append(f"filtros.{lang}.categorias: categorías incorrectas (faltan: {faltan}; sobran: {sobran})")
        for cat, nombre in cats.items():
            if not _texto(nombre):
                errores.append(f"filtros.{lang}.categorias.{cat}: nombre vacío")
        ops = fl.get("opciones")
        if not isinstance(ops, dict):
            errores.append(f"filtros.{lang}.opciones: debe ser un objeto")
            continue
        if set(ops) != set(cats):
            errores.append(f"filtros.{lang}.opciones: las categorías no coinciden con filtros.{lang}.categorias")
        opciones[lang] = {}
        for cat in ops:
            lista = ops[cat]
            if not isinstance(lista, list) or not lista:
                errores.append(f"filtros.{lang}.opciones.{cat}: debe ser una lista no vacía")
                continue
            mapa_ops = {}
            for i, op in enumerate(lista):
                lugar = f"filtros.{lang}.opciones.{cat}[{i}]"
                if not isinstance(op, dict):
                    errores.append(f"{lugar}: debe ser {{clave, nombre}}")
                    continue
                if set(op) != {"clave", "nombre"}:
                    errores.append(f"{lugar}: campos incorrectos ({', '.join(sorted(op))}); se esperan clave y nombre")
                clave, nombre = op.get("clave"), op.get("nombre")
                if not _texto(clave) or not _texto(nombre):
                    errores.append(f"{lugar}: clave y nombre deben ser texto no vacío")
                    continue
                if clave in mapa_ops:
                    errores.append(f"{lugar}: clave repetida «{clave}»")
                mapa_ops[clave] = nombre
            opciones[lang][cat] = mapa_ops

    # Las claves de los filtros deben ser las mismas en todos los idiomas.
    idiomas_con_filtros = [lang for lang in idiomas if lang in opciones]
    if idiomas_con_filtros:
        referencia = opciones[idiomas_con_filtros[0]]
        for lang in idiomas_con_filtros[1:]:
            for cat in CATEGORIAS_FILTRO:
                a, b = set(referencia.get(cat, {})), set(opciones[lang].get(cat, {}))
                if a != b:
                    errores.append(
                        f"filtros.{lang}.opciones.{cat}: las claves no coinciden con {idiomas_con_filtros[0]} "
                        f"(faltan: {', '.join(sorted(a - b)) or 'ninguna'}; sobran: {', '.join(sorted(b - a)) or 'ninguna'})"
                    )

    # 6. Lista de especies
    if not especies:
        errores.append("especies: la lista está vacía")
    ids_vistos = set()
    referenciados = set()
    entradas = []
    for i, entrada in enumerate(especies):
        lugar = f"especies[{i}]"
        if not isinstance(entrada, dict):
            errores.append(f"{lugar}: debe ser un objeto {{id, archivos}}")
            continue
        sid = entrada.get("id")
        if isinstance(sid, bool) or not isinstance(sid, int) or sid < 1:
            errores.append(f"{lugar}.id: debe ser un entero positivo")
            continue
        lugar = f"especie {sid}"
        if sid in ids_vistos:
            errores.append(f"{lugar}: id repetido")
            continue
        ids_vistos.add(sid)
        extras = set(entrada) - {"id", "archivos"}
        if extras:
            errores.append(f"{lugar}: la entrada de «especies» solo debe tener id y archivos (sobran: {', '.join(sorted(extras))})")
        archivos = entrada.get("archivos")
        if not isinstance(archivos, dict):
            errores.append(f"{lugar}: falta «archivos»")
            continue
        for lang in archivos:
            if lang not in idiomas:
                errores.append(f"{lugar}.archivos.{lang}: idioma no declarado en meta.idiomas")
        if IDIOMA_BASE not in archivos:
            errores.append(f"{lugar}.archivos: falta el idioma base «{IDIOMA_BASE}»")
        for lang in idiomas:
            if lang == IDIOMA_BASE or lang in archivos:
                continue
            if lang in IDIOMAS:
                avisos.append(f"{lugar}: sin archivo en «{lang}»; se mostrará la ficha en {IDIOMA_BASE}")
        for lang, rel in archivos.items():
            if lang not in idiomas:
                continue
            if not _texto(rel):
                errores.append(f"{lugar}.archivos.{lang}: ruta vacía")
                continue
            rel_normal = rel.strip().replace("\\", "/")
            if rel_normal.startswith("/") or ".." in rel_normal.split("/"):
                errores.append(f"{lugar}.archivos.{lang}: ruta no permitida «{rel}»")
                continue
            if not rel_normal.startswith("especies/") or not rel_normal.endswith(f".{lang}.js"):
                avisos.append(f"{lugar}.archivos.{lang}: se esperaba «especies/<slug>.{lang}.js» y se encontró «{rel}»")
            referenciados.add(rel_normal)
            if not (raiz / "js" / "data" / rel_normal).is_file():
                errores.append(f"{lugar}.archivos.{lang}: no existe js/data/{rel_normal}")
        entradas.append((sid, archivos))

    # 7. Fichas por especie e idioma
    fichas = {}  # sid -> {lang: ficha}
    for sid, archivos in entradas:
        for lang in idiomas:
            if lang not in archivos:
                continue
            rel = archivos[lang]
            if not _texto(rel):
                continue
            ruta = raiz / "js" / "data" / rel.strip().replace("\\", "/")
            if not ruta.is_file():
                continue  # ya se avisó arriba
            leida = leer_ficha(ruta, errores)
            if leida is None:
                continue
            id_ficha, lang_ficha, ficha = leida
            donde_archivo = f"js/data/{rel}"
            if id_ficha != sid or lang_ficha != lang or ficha.get("id") != sid or ficha.get("idioma") != lang:
                errores.append(
                    f"{donde_archivo}: id/idioma no coinciden con la cabecera "
                    f"(clave {id_ficha}.{lang_ficha}, ficha {ficha.get('id')}.{ficha.get('idioma')}, esperado {sid}.{lang})"
                )
            _validar_ficha(raiz, ficha, sid, lang, opciones, iconos, errores, avisos)
            fichas.setdefault(sid, {})[lang] = ficha

    # 8. Coherencia entre idiomas: científico, taxonomía y medios idénticos
    for sid, por_idioma in fichas.items():
        disponibles = [lang for lang in idiomas if lang in por_idioma]
        if not disponibles:
            continue
        base = por_idioma[disponibles[0]]
        for lang in disponibles[1:]:
            otra = por_idioma[lang]
            for campo in CAMPOS_COMUNES:
                if campo in base and campo in otra and base[campo] != otra[campo]:
                    errores.append(f"especie {sid}: «{campo}» debe ser idéntico en todos los idiomas ({disponibles[0]} ≠ {lang})")

    # 9. Archivos de especies no referenciados en la cabecera
    carpeta = raiz / "js" / "data" / "especies"
    if carpeta.is_dir():
        for archivo in sorted(carpeta.glob("*.js")):
            rel = "especies/" + archivo.name
            if rel not in referenciados:
                avisos.append(f"js/data/{rel}: archivo no referenciado en la cabecera")

    return errores, avisos


def main():
    errores, avisos = validar(ROOT)
    for aviso in avisos:
        print("AVISO: " + aviso)
    if errores:
        print("VALIDACIÓN DE DATOS FALLIDA")
        for error in errores:
            print("- " + error)
        return 1
    print("VALIDACIÓN DE DATOS OK: cabecera, fichas por idioma, iconos y medios")
    return 0


if __name__ == "__main__":
    sys.exit(main())
