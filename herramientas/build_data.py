#!/usr/bin/env python3
"""Importador legado: genera los datos de Guatiní desde la base SQLite original.

Guatiní v1.0 guardaba las especies en una base SQLite (main.db). Este script
la lee y escribe:

  · js/data/guatini.data.js  → cabecera nueva (meta, textos, filtros, especies y
                                fichas vacías), sin textos de especies;
  · js/data/especies/<slug>.es.js → una ficha en español por especie.

Las fichas en inglés y portugués (especies/<slug>.en.js y .pt.js) NO se
regeneran: son traducciones editadas a mano. Si ya existen junto al archivo
de español, la cabecera las sigue referenciando; si faltan, el sitio muestra
la ficha en español (respaldo).

Uso:
    python herramientas/build_data.py --db "ruta/a/main.db"
    python herramientas/build_data.py --db main.db --dry-run

La fuente de verdad del sitio son los archivos de js/data/; este script sirve
para reimportar el contenido original o añadir aves desde la base antigua.
"""
import argparse
import io
import json
import re
import sqlite3
import sys
import unicodedata
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DB = ROOT.parent / "Referencias" / "Guatini v1.0 Windows" / "Guatini v1.0 Windows" / "data" / "flutter_assets" / "assets" / "main.db"

IDIOMAS = ["es", "en", "pt"]
IDIOMA_BASE = "es"
ORDEN_CATEGORIAS = ("endemismo", "actividad", "abundancia", "habitat", "dieta", "conservacion")

# (clave, icono, es, en, pt)
CATEGORIAS = [
    ("endemismo", "public", "Endemismo", "Endemism", "Endemismo"),
    ("actividad", "schedule", "Actividad", "Activity", "Atividade"),
    ("abundancia", "bar_chart", "Abundancia", "Abundance", "Abundância"),
    ("habitat", "landscape", "Hábitat", "Habitat", "Habitat"),
    ("dieta", "restaurant", "Dieta", "Diet", "Dieta"),
    ("conservacion", "shield", "Conservación", "Conservation", "Conservação"),
]
CAT_CLAVE = {
    "Endemismo": "endemismo",
    "Actividad": "actividad",
    "Abundancia": "abundancia",
    "Habitat": "habitat",
    "Dieta": "dieta",
    "Conservación": "conservacion",
}

# (clave, icono, es, en, pt)
OPCIONES = {
    "endemismo": [
        ("cuba", "cuba", "Cuba", "Cuba", "Cuba"),
        ("caribe", "region", "Caribe", "Caribbean", "Caribe"),
        ("america-central", "region", "América Central", "Central America", "América Central"),
        ("america-central-caribe", "region", "América Central y el Caribe", "Central America and the Caribbean", "América Central e o Caribe"),
        ("antillas-mayores", "region", "Las Antillas Mayores", "Greater Antilles", "Grandes Antilhas"),
        ("antillas-menores", "region", "Las Antillas Menores", "Lesser Antilles", "Pequenas Antilhas"),
        ("antillas", "region", "Las Antillas", "The Antilles", "Antilhas"),
        ("cuba-espanola", "region", "Cuba y La Española", "Cuba and Hispaniola", "Cuba e Hispaniola"),
        ("cuba-bahamas", "region", "Cuba y Bahamas", "Cuba and Bahamas", "Cuba e Bahamas"),
        ("cuba-jamaica", "region", "Cuba y Jamaica", "Cuba and Jamaica", "Cuba e Jamaica"),
        ("norteamerica-caribe", "region", "América del Norte y el Caribe", "North America and the Caribbean", "América do Norte e o Caribe"),
        ("sudamerica-caribe", "region", "América del Sur y el Caribe", "South America and the Caribbean", "América do Sul e o Caribe"),
        ("americas", "region", "Las Américas", "The Americas", "As Américas"),
    ],
    "actividad": [
        ("diurno", "diurno", "Diurno", "Diurnal", "Diurno"),
        ("crepuscular", "crepuscular", "Crepuscular", "Crepuscular", "Crepuscular"),
        ("nocturno", "nocturno", "Nocturno", "Nocturnal", "Noturno"),
    ],
    "abundancia": [
        ("alto", "alto", "Alto", "High", "Alto"),
        ("medio", "medio", "Medio", "Medium", "Médio"),
        ("bajo", "bajo", "Bajo", "Low", "Baixo"),
    ],
    "habitat": [
        ("manglar", "manglar", "Manglar", "Mangrove", "Manguezal"),
        ("vegetacion-costera", "vegetacion-costera", "Vegetación costera", "Coastal vegetation", "Vegetação costeira"),
        ("humedal", "humedal", "Humedal", "Wetland", "Área úmida"),
        ("sabana", "sabana", "Sabana", "Savanna", "Savana"),
        ("pueblo", "pueblo", "Pueblo", "Town", "Povoado"),
        ("bosque", "bosque", "Bosque", "Forest", "Floresta"),
        ("pinar", "pinar", "Pinar", "Pine forest", "Pinheiral"),
    ],
    "dieta": [
        ("mamiferos", "mamifero", "Mamíferos", "Mammals", "Mamíferos"),
        ("insectos", "insecto", "Insectos", "Insects", "Insetos"),
        ("frutas", "fruta", "Frutas", "Fruits", "Frutas"),
        ("semillas", "semilla", "Semillas", "Seeds", "Sementes"),
        ("flores", "flor", "Flores", "Flowers", "Flores"),
        ("crustaceos", "crustaceo", "Crustáceos", "Crustaceans", "Crustáceos"),
        ("reptiles", "reptil", "Réptiles", "Reptiles", "Répteis"),
        ("aves", "ave", "Aves", "Birds", "Aves"),
        ("moluscos", "molusco", "Moluscos", "Molluscs", "Moluscos"),
    ],
    "conservacion": [
        ("ex", "conservacion", "Extinto", "Extinct", "Extinto"),
        ("ew", "conservacion", "Extinto en estado silvestre", "Extinct in the Wild", "Extinto na Natureza"),
        ("cr", "conservacion", "En peligro crítico", "Critically Endangered", "Em Perigo Crítico"),
        ("en", "conservacion", "En peligro", "Endangered", "Em Perigo"),
        ("vu", "conservacion", "Vulnerable", "Vulnerable", "Vulnerável"),
        ("nt", "conservacion", "Casi amenazada", "Near Threatened", "Quase Ameaçada"),
        ("lc", "conservacion", "Preocupación menor", "Least Concern", "Pouco Preocupante"),
        ("dd", "conservacion", "Datos insuficientes", "Data Deficient", "Dados Insuficientes"),
    ],
}

# nombre antiguo en español (tal como aparece en main.db) -> clave canónica
CLAVE_POR_NOMBRE = {}
for _cat, _ops in OPCIONES.items():
    for _o in _ops:
        CLAVE_POR_NOMBRE[(_cat, _o[2])] = _o[0]
        # Tolerancia a variantes de mayúsculas/acentos en la base antigua.
        _norm = unicodedata.normalize("NFKD", _o[2])
        _norm = "".join(c for c in _norm if not unicodedata.combining(c)).lower()
        CLAVE_POR_NOMBRE.setdefault((_cat, _norm), _o[0])

# (clave, icono) -> {idioma: nombre}
MAPA_OPCION = {(_cat, _o[0]): _o for _cat, _ops in OPCIONES.items() for _o in _ops}

TEXTOS_META = {
    "es": {
        "titulo": "Guatiní — Aves de Cuba",
        "descripcion": "Enciclopedia didáctica de las aves de Cuba",
        "juegos": {
            "1": {"nombre": "Seleccionar Nombre Científico", "descripcion": "Seleccione el nombre científico de una especie a partir de su nombre común y foto."},
            "2": {"nombre": "Seleccionar Foto", "descripcion": "Identifique la foto correspondiente a la especie nombrada."},
            "3": {"nombre": "Identificar Sonido", "descripcion": "Escuche atentamente y escriba el nombre del ave que emite el sonido."},
            "4": {"nombre": "Construir Nombre", "descripcion": "Construya el nombre del ave que aparece en la foto a partir de las letras dadas."},
        },
    },
    "en": {
        "titulo": "Guatiní — Birds of Cuba",
        "descripcion": "Educational encyclopedia of the birds of Cuba",
        "juegos": {
            "1": {"nombre": "Pick the Scientific Name", "descripcion": "Choose the scientific name of a species from its common name and photo."},
            "2": {"nombre": "Pick the Photo", "descripcion": "Identify the photo that matches the named species."},
            "3": {"nombre": "Identify the Sound", "descripcion": "Listen carefully and type the name of the bird making the sound."},
            "4": {"nombre": "Build the Name", "descripcion": "Build the name of the bird in the photo from the given letters."},
        },
    },
    "pt": {
        "titulo": "Guatiní — Aves de Cuba",
        "descripcion": "Enciclopédia didática das aves de Cuba",
        "juegos": {
            "1": {"nombre": "Escolher o Nome Científico", "descripcion": "Escolha o nome científico de uma espécie a partir do seu nome comum e da sua foto."},
            "2": {"nombre": "Escolher a Foto", "descripcion": "Identifique a foto correspondente à espécie mencionada."},
            "3": {"nombre": "Identificar o Som", "descripcion": "Ouça com atenção e escreva o nome da ave que emite o som."},
            "4": {"nombre": "Construir o Nome", "descripcion": "Construa o nome da ave que aparece na foto a partir das letras dadas."},
        },
    },
}

JUEGOS_META = [
    {"n": 1, "icono": "ciencia", "tipo": "select"},
    {"n": 2, "icono": "fotos", "tipo": "select"},
    {"n": 3, "icono": "escuchar", "tipo": "write", "audioDelay": 10000},
    {"n": 4, "icono": "letras", "tipo": "letters"},
]

MAPA_META = {
    "imagen": "map/cu.svg",
    "top_left_lat": 23.3,
    "top_left_long": -84.97,
    "height_lat": 3.485,
    "width_long": 10.845,
    "viewbox_w": 1000,
    "viewbox_h": 344,
}

CABECERA_COMENTARIO = (
    "/* ============================================================\n"
    "   Guatiní — datos de cabecera (sin textos de especies).\n"
    "   Contiene:\n"
    "     · meta      : colores, mapa, idiomas y juegos (icono y tipo)\n"
    "     · textos    : títulos y nombres de los juegos por idioma\n"
    "     · filtros   : categorías y opciones de los filtros por idioma\n"
    "     · especies  : lista de especies; cada una apunta a sus archivos\n"
    "                   por idioma (js/data/especies/<slug>.<idioma>.js)\n"
    "     · fichas    : se rellena al cargar los archivos de cada especie\n"
    "   Para añadir un ave: crea sus archivos por idioma y añade su\n"
    "   entrada a la lista «especies». Ver README.md.\n"
    "   ============================================================ */\n"
)


# ---------------------------------------------------------------------------
# Limpieza y utilidades
# ---------------------------------------------------------------------------

def limpiar(texto):
    """Quita artefactos de la base original («[2]», «]].») y espacios sobrantes."""
    if not texto:
        return texto
    texto = texto.replace("[2]", "")
    texto = re.sub(r"\]\]\.\s*", ". ", texto)
    return texto.strip()


def dimorfismo_es(valor):
    """Normaliza el dimorfismo en español: «Sí — ...» / «No — ...»."""
    if not valor:
        return valor
    m = re.match(r"^(Sí|No)\s*[-—–]\s*(.+)$", valor.strip())
    if not m:
        return valor.strip()
    resto = m.group(2).strip()
    resto = resto[0].lower() + resto[1:]
    resto = resto.replace("Diferencias", "diferencias")
    return f"{m.group(1)} — {resto}"


def slugify(texto):
    """Convierte un nombre común en un slug ASCII («Gavilán Cubano» → «gavilan-cubano»)."""
    normal = unicodedata.normalize("NFKD", texto or "")
    sin_acentos = "".join(c for c in normal if not unicodedata.combining(c))
    slug = re.sub(r"[^a-z0-9]+", "-", sin_acentos.lower()).strip("-")
    return slug or "especie"


def filtros_idioma(lang):
    idx = IDIOMAS.index(lang) + 2
    cats = {c[0]: c[idx] for c in CATEGORIAS}
    ops = {cat: [{"clave": o[0], "nombre": o[idx]} for o in lista] for cat, lista in OPCIONES.items()}
    return {"categorias": cats, "opciones": ops}


def nombre_cientifico_limpio(valor):
    return (valor or "").strip() or None


# ---------------------------------------------------------------------------
# Lectura de la base SQLite
# ---------------------------------------------------------------------------

def _leer_json_js(ruta, marca="const GUATINI = "):
    if not ruta.is_file():
        return None
    try:
        texto = ruta.read_text(encoding="utf-8")
        cuerpo = texto.split(marca, 1)[1].strip()
        if cuerpo.endswith(";"):
            cuerpo = cuerpo[:-1].rstrip()
        return json.loads(cuerpo)
    except Exception:
        return None


def leer_base(db):
    """Extrae las especies y categorías auxiliares de main.db."""
    con = sqlite3.connect(str(db))
    con.row_factory = sqlite3.Row
    cur = con.cursor()

    categories = {r["category_id"]: r["category_name"] for r in cur.execute("SELECT * FROM Category")}
    attributes = {r["attribute_id"]: r["attribute_name"] for r in cur.execute("SELECT * FROM Attribute")}

    inst = {}
    for r in cur.execute("SELECT * FROM Instance"):
        inst[r["instance_id"]] = {"category": r["category_id"], "attrs": {}}
    for r in cur.execute("SELECT * FROM Instance_Attribute"):
        if r["instance_id"] in inst:
            attrs = inst[r["instance_id"]]["attrs"]
            if r["attribute_id"] in attributes:
                attrs[attributes[r["attribute_id"]]] = r["value"]

    fathers, sons = {}, {}
    for r in cur.execute("SELECT * FROM Instance_Instance"):
        fathers.setdefault(r["instance_son_id"], []).append(r["instance_father_id"])
        sons.setdefault(r["instance_father_id"], []).append(r["instance_son_id"])

    def media_payload(iid, kind):
        if iid not in inst:
            return None
        a = inst[iid]["attrs"]
        if kind == "foto":
            val = a.get("Foto", "")
        elif kind == "sonido":
            val = a.get("Sonido", "")
        else:
            val = a.get("Video", "")
        val = (val or "").replace("\\", "/").strip()
        if val.startswith("assets/"):
            val = val[7:]
        if not val:
            return None
        loc = a.get("Localización", "") or ""
        lat = lon = None
        if loc.startswith("POINT("):
            try:
                nums = loc[6:].rstrip(")").split()
                lon, lat = float(nums[0]), float(nums[1])
            except Exception:
                pass
        autor = licencia = None
        for f in fathers.get(iid, []):
            if f in inst:
                cn = categories.get(inst[f]["category"], "")
                if cn == "Autor":
                    autor = inst[f]["attrs"].get("Nombre")
                elif cn == "Licencia":
                    licencia = inst[f]["attrs"].get("Nombre")
        return {
            "ruta": val,
            "fecha": a.get("Fecha") or None,
            "lat": lat,
            "lon": lon,
            "autor": autor,
            "licencia": licencia,
        }

    def get_chain(iid):
        chain = {}
        g = next((f for f in fathers.get(iid, []) if f in inst and categories.get(inst[f]["category"]) == "Género"), None)
        if g:
            chain["genero"] = inst[g]["attrs"].get("Nombre")
            fam = next((f for f in fathers.get(g, []) if f in inst and categories.get(inst[f]["category"]) == "Familia"), None)
            if fam:
                chain["familia"] = inst[fam]["attrs"].get("Nombre")
                orden = next((f for f in fathers.get(fam, []) if f in inst and categories.get(inst[f]["category"]) == "Orden"), None)
                if orden:
                    chain["orden"] = inst[orden]["attrs"].get("Nombre")
        return chain

    especies = []
    for iid, d in sorted(inst.items()):
        if categories.get(d["category"]) != "Especie":
            continue
        a = d["attrs"]
        fotos, sonidos, videos = [], [], []
        for s in sons.get(iid, []):
            if s not in inst:
                continue
            cn = categories.get(inst[s]["category"], "")
            if cn == "Foto":
                m = media_payload(s, "foto")
                if m:
                    fotos.append(m)
            elif cn == "Sonido":
                m = media_payload(s, "sonido")
                if m:
                    sonidos.append(m)
            elif cn == "Video":
                m = media_payload(s, "video")
                if m:
                    videos.append(m)
        aux = {}
        for f in fathers.get(iid, []):
            if f not in inst:
                continue
            cn = categories.get(inst[f]["category"], "")
            if cn in CAT_CLAVE:
                nombre = (inst[f]["attrs"].get("Nombre") or "").strip()
                if nombre:
                    aux.setdefault(cn, []).append(nombre)
        especies.append({
            "id": iid,
            "nombre": limpiar(a.get("Nombre", "")) or "",
            "cientifico": nombre_cientifico_limpio(a.get("Nombre Científico")),
            "descripcion": limpiar(a.get("Descripción") or "") or "",
            "nidificacion": limpiar(a.get("Nidificación") or "") or None,
            "dimorfismo": dimorfismo_es(a.get("Dimorfismo") or "") or None,
            "taxonomia": get_chain(iid),
            "atributos_db": aux,
            "fotos": fotos,
            "sonidos": sonidos,
            "videos": videos,
        })
    con.close()
    return especies


# ---------------------------------------------------------------------------
# Conversión a la nueva estructura
# ---------------------------------------------------------------------------

def _clave_atributo(cat, nombre):
    clave = CLAVE_POR_NOMBRE.get((cat, nombre))
    if clave:
        return clave
    norm = unicodedata.normalize("NFKD", nombre or "")
    norm = "".join(c for c in norm if not unicodedata.combining(c)).lower().strip()
    return CLAVE_POR_NOMBRE.get((cat, norm))


def atributos_es(sp):
    """Convierte los atributos de la base en [{clave, nombre, icono}] canónicos."""
    salida = {}
    desconocidos = []
    for cat_es, nombres in sp["atributos_db"].items():
        cat = CAT_CLAVE.get(cat_es)
        if not cat:
            continue
        valores = []
        vistos = set()
        for nombre in nombres:
            clave = _clave_atributo(cat, nombre)
            if not clave:
                desconocidos.append(f"{sp['id']} → {cat_es}: {nombre!r}")
                continue
            if clave in vistos:
                continue
            vistos.add(clave)
            op = MAPA_OPCION[(cat, clave)]
            valores.append({"clave": clave, "nombre": op[2], "icono": op[1]})
        if valores:
            salida[cat] = valores
    if desconocidos:
        raise SystemExit("Atributos sin correspondencia canónica en main.db:\n  " + "\n  ".join(desconocidos))
    return {cat: salida[cat] for cat in ORDEN_CATEGORIAS if cat in salida and salida[cat]}


def videos_con_poster(videos, raiz):
    salida = []
    for v in videos:
        v2 = dict(v)
        ruta = v2.get("ruta", "")
        if ruta and not re.match(r"^(?:https?:)?//", ruta, re.I):
            poster = ruta + ".jpg"
            if (raiz / poster).is_file():
                v2["poster"] = poster
        salida.append(v2)
    return salida


def ficha_es(sp, raiz):
    return {
        "id": sp["id"],
        "idioma": "es",
        "nombre": sp["nombre"],
        "cientifico": sp["cientifico"],
        "descripcion": sp["descripcion"],
        "nidificacion": sp["nidificacion"],
        "dimorfismo": sp["dimorfismo"],
        "taxonomia": sp["taxonomia"],
        "atributos": atributos_es(sp),
        "fotos": [dict(f) for f in sp["fotos"]],
        "sonidos": [dict(s) for s in sp["sonidos"]],
        "videos": videos_con_poster(sp["videos"], raiz),
    }


def construir(especies_db, data_dir, raiz, cabecera_previa=None, dry_run=False):
    """Escribe las fichas ES y la cabecera. Devuelve (cabecera, lista_especies, escritos)."""
    esp_dir = data_dir / "especies"
    previos_por_id = {}
    if isinstance(cabecera_previa, dict) and isinstance(cabecera_previa.get("especies"), list):
        for entrada in cabecera_previa["especies"]:
            if isinstance(entrada, dict) and "id" in entrada and isinstance(entrada.get("archivos"), dict):
                previos_por_id[entrada["id"]] = entrada["archivos"]

    if not dry_run:
        esp_dir.mkdir(parents=True, exist_ok=True)
    slugs_usados = set()
    lista_especies = []
    escritos = []
    for sp in especies_db:
        sid = sp["id"]
        slug = slugify(sp["nombre"]) or f"especie-{sid}"
        if slug in slugs_usados:
            slug = f"{slug}-{sid}"
        slugs_usados.add(slug)
        archivo_es = f"especies/{slug}.es.js"
        ficha = ficha_es(sp, raiz)
        cuerpo = json.dumps(ficha, ensure_ascii=False, indent=1)
        js = (
            f"/* Guatiní · ficha de «{ficha['nombre']}» en es (id {sid}).\n"
            f"   Archivo generado por herramientas/build_data.py; se puede editar a mano. */\n"
            f"GUATINI.fichas[{json.dumps(f'{sid}.es')}] = {cuerpo};\n"
        )
        if not dry_run:
            (data_dir / archivo_es).write_text(js, encoding="utf-8")
        escritos.append(archivo_es)

        archivos = {"es": archivo_es}
        previos = previos_por_id.get(sid, {})
        for lang in IDIOMAS[1:]:
            candidato = None
            rel_previo = previos.get(lang)
            if isinstance(rel_previo, str) and (data_dir / rel_previo.replace("\\", "/")).is_file():
                candidato = rel_previo.replace("\\", "/")
            else:
                rel = f"especies/{slug}.{lang}.js"
                if (data_dir / rel).is_file():
                    candidato = rel
            if candidato:
                archivos[lang] = candidato
        lista_especies.append({"id": sid, "archivos": archivos})

    cabecera = {
        "meta": {
            "titulo": "Guatiní",
            "colores": {"primario": "#0F4281", "acento": "#BD1522"},
            "mapa": MAPA_META,
            "idiomaPorDefecto": IDIOMA_BASE,
            "idiomas": IDIOMAS,
            "juegos": JUEGOS_META,
        },
        "textos": TEXTOS_META,
        "filtros": {lang: filtros_idioma(lang) for lang in IDIOMAS},
        "especies": lista_especies,
        "fichas": {},
    }
    js_cab = CABECERA_COMENTARIO + "const GUATINI = " + json.dumps(cabecera, ensure_ascii=False, indent=1) + ";\n"
    if not dry_run:
        data_dir.mkdir(parents=True, exist_ok=True)
        (data_dir / "guatini.data.js").write_text(js_cab, encoding="utf-8")
    return cabecera, lista_especies, escritos


def main(argv=None):
    if hasattr(sys.stdout, "reconfigure"):
        try:
            sys.stdout.reconfigure(encoding="utf-8")
        except Exception:
            sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

    parser = argparse.ArgumentParser(description="Genera la cabecera y las fichas ES de Guatiní desde la base SQLite original de Guatini v1.0.")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB, help="Ruta a main.db (por defecto, la base hermana del proyecto)")
    parser.add_argument("--output", type=Path, default=ROOT / "js" / "data" / "guatini.data.js", help="Archivo JavaScript de cabecera que se generará")
    parser.add_argument("--dry-run", action="store_true", help="Muestra el resumen sin escribir archivos")
    args = parser.parse_args(argv)

    db = args.db.resolve()
    salida = args.output.resolve()
    data_dir = salida.parent
    if not db.is_file():
        parser.error(f"No existe la base SQLite: {db}. Indica su ubicación con --db.")

    cabecera_previa = _leer_json_js(salida)
    especies_db = leer_base(db)
    cabecera, lista, escritos = construir(especies_db, data_dir, ROOT, cabecera_previa=cabecera_previa, dry_run=args.dry_run)

    print(("SIMULACIÓN: " if args.dry_run else "OK -> ") + str(salida))
    print(f"Especies: {len(lista)}; fichas ES escritas: {len(escritos)}")
    con_en = sum(1 for e in lista if "en" in e["archivos"])
    con_pt = sum(1 for e in lista if "pt" in e["archivos"])
    print(f"Traducciones existentes referenciadas: en={con_en}, pt={con_pt} (las ausentes usan respaldo en español)")

    # Aviso de medios locales inexistentes (los medios externos no se comprueban).
    faltantes = []
    total_fotos = total_sonidos = total_videos = 0
    for sp in especies_db:
        total_fotos += len(sp["fotos"])
        total_sonidos += len(sp["sonidos"])
        total_videos += len(sp["videos"])
        for m in sp["fotos"] + sp["sonidos"] + sp["videos"]:
            ruta = m.get("ruta", "")
            if ruta and not re.match(r"^(?:https?:)?//", ruta, re.I) and not (ROOT / ruta.replace("\\", "/")).is_file():
                faltantes.append(f"{sp['id']}: {ruta}")
    print(f"Medios: {total_fotos} fotos, {total_sonidos} sonidos, {total_videos} vídeos; archivos locales faltantes: {len(faltantes)}")
    for item in faltantes[:10]:
        print("  ", item)
    return 0


if __name__ == "__main__":
    sys.exit(main())
