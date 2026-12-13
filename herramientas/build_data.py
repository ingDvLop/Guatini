import sqlite3
import sys
import io
import json
import argparse
from pathlib import Path

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DB = ROOT.parent / "Referencias" / "Guatini v1.0 Windows" / "Guatini v1.0 Windows" / "data" / "flutter_assets" / "assets" / "main.db"

parser = argparse.ArgumentParser(description="Genera los datos de Guatiní desde la base SQLite original.")
parser.add_argument("--db", type=Path, default=DEFAULT_DB, help="Ruta a main.db (por defecto, la base hermana del proyecto)")
parser.add_argument("--output", type=Path, default=ROOT / "js" / "data" / "guatini.data.js", help="Archivo JavaScript que se generará")
args = parser.parse_args()
DB = args.db.resolve()
OUT = args.output.resolve()
if not DB.is_file():
    parser.error(f"No existe la base SQLite: {DB}. Indica su ubicación con --db.")

con = sqlite3.connect(str(DB))
con.row_factory = sqlite3.Row
cur = con.cursor()

categories = {r["category_id"]: r["category_name"] for r in cur.execute("SELECT * FROM Category")}
attributes = {r["attribute_id"]: r["attribute_name"] for r in cur.execute("SELECT * FROM Attribute")}

# instances: id -> {category, attrs}
inst = {}
for r in cur.execute("SELECT * FROM Instance"):
    inst[r["instance_id"]] = {"category": r["category_id"], "attrs": {}}
for r in cur.execute("SELECT * FROM Instance_Attribute"):
    if r["instance_id"] in inst:
        inst[r["instance_id"]]["attrs"][attributes[r["attribute_id"]]] = r["value"]

# links
fathers = {}   # son -> [father ids]
sons = {}      # father -> [son ids]
for r in cur.execute("SELECT * FROM Instance_Instance"):
    fathers.setdefault(r["instance_son_id"], []).append(r["instance_father_id"])
    sons.setdefault(r["instance_father_id"], []).append(r["instance_son_id"])

def aux_payload(iid):
    """Aux category instance: name + icon."""
    if iid not in inst:
        return None
    a = inst[iid]["attrs"]
    icon = (a.get("Icon") or "").replace("\\", "/")
    if icon.startswith("assets/"):
        icon = icon[7:]
    return {
        "nombre": a.get("Nombre", ""),
        "icon": icon or None,
    }

def media_payload(iid, kind):
    """Media instance: path, date, location, author, license."""
    if iid not in inst:
        return None
    a = inst[iid]["attrs"]
    val = ""
    if kind == "foto":
        val = a.get("Foto", "")
    elif kind == "sonido":
        val = a.get("Sonido", "")
    elif kind == "video":
        val = a.get("Video", "")
    val = val.replace("\\", "/").strip()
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
    # author & license via father links
    autor = licencia = None
    for f in fathers.get(iid, []):
        if f in inst:
            cn = categories[inst[f]["category"]]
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
    """Taxonomy chain: género -> familia -> orden (names + ids)."""
    chain = {}
    g = next((f for f in fathers.get(iid, []) if f in inst and categories[inst[f]["category"]] == "Género"), None)
    if g:
        chain["genero"] = inst[g]["attrs"].get("Nombre")
        fam = next((f for f in fathers.get(g, []) if f in inst and categories[inst[f]["category"]] == "Familia"), None)
        if fam:
            chain["familia"] = inst[fam]["attrs"].get("Nombre")
            orden = next((f for f in fathers.get(fam, []) if f in inst and categories[inst[f]["category"]] == "Orden"), None)
            if orden:
                chain["orden"] = inst[orden]["attrs"].get("Nombre")
    return chain

species = []
for iid, d in sorted(inst.items()):
    if categories[d["category"]] != "Especie":
        continue
    a = d["attrs"]
    fotos, sonidos, videos = [], [], []
    for s in sons.get(iid, []):
        if s not in inst:
            continue
        cn = categories[inst[s]["category"]]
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
        if f in inst:
            cn = categories[inst[f]["category"]]
            if cn in ("Actividad", "Conservación", "Dieta", "Abundancia", "Endemismo", "Habitat"):
                p = aux_payload(f)
                if p and p["nombre"]:
                    aux.setdefault(cn, []).append(p)
    sp = {
        "id": iid,
        "nombre": a.get("Nombre", ""),
        "cientifico": a.get("Nombre Científico") or None,
        "descripcion": a.get("Descripción") or "",
        "nidificacion": a.get("Nidificación") or None,
        "dimorfismo": a.get("Dimorfismo") or None,
        "taxonomia": get_chain(iid),
        "atributos": aux,
        "fotos": fotos,
        "sonidos": sonidos,
        "videos": videos,
    }
    species.append(sp)

# aux category lists for filters
filtros = {}
for cn in ("Actividad", "Conservación", "Dieta", "Abundancia", "Endemismo", "Habitat"):
    cid = next(k for k, v in categories.items() if v == cn)
    items = []
    for iid, d in sorted(inst.items()):
        if d["category"] == cid:
            items.append(aux_payload(iid))
    filtros[cn] = [i for i in items if i and i["nombre"]]

data = {
    "meta": {
        "titulo": "Guatiní",
        "descripcion": "Enciclopedia didáctica de las aves de Cuba",
        "colores": {"primario": "#0F4281", "acento": "#BD1522"},
        "mapa": {
            "imagen": "map/cu.svg",
            "top_left_lat": 23.3,
            "top_left_long": -84.97,
            "height_lat": 3.485,
            "width_long": 10.845,
            "viewbox_w": 1000,
            "viewbox_h": 344,
        },
        "juegos": [
            {
                "n": 1,
                "nombre": "Seleccionar Nombre Científico",
                "descripcion": "Seleccione el nombre científico de una especie a partir de su nombre común y foto.",
                "icono": "games/cient.png",
                "tipo": "select",
            },
            {
                "n": 2,
                "nombre": "Seleccionar Foto",
                "descripcion": "Identifique la foto correspondiente a la especie nombrada.",
                "icono": "games/select.png",
                "tipo": "select",
            },
            {
                "n": 3,
                "nombre": "Identificar Sonido",
                "descripcion": "Escuche atentamente y escriba el nombre del ave que emite el sonido.",
                "icono": "games/sonido.png",
                "tipo": "write",
                "audioDelay": 10000,
            },
            {
                "n": 4,
                "nombre": "Construir Nombre",
                "descripcion": "Construya el nombre del ave que aparece en la foto a partir de las letras dadas.",
                "icono": "games/letras.png",
                "tipo": "letters",
            },
        ],
    },
    "especies": species,
    "filtros": filtros,
}

js = "// Datos generados desde la base de datos de Guatini v1.0\n// " + json.dumps({"especies": len(species), "fotos": sum(len(s["fotos"]) for s in species), "sonidos": sum(len(s["sonidos"]) for s in species), "videos": sum(len(s["videos"]) for s in species)}, ensure_ascii=False) + "\n"
js += "const GUATINI = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"

OUT.parent.mkdir(parents=True, exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    f.write(js)

print(f"OK -> {OUT}")
print(f"Especies: {len(species)}")
con_sin_foto = [s["nombre"] for s in species if not s["fotos"]]
con_sin_sonido = [s["nombre"] for s in species if not s["sonidos"]]
print(f"Sin foto: {con_sin_foto}")
print(f"Sin sonido: {len(con_sin_sonido)} de {len(species)}")
# sanity: verify asset files referenced exist
import os
missing = []
for s in species:
    for m in s["fotos"] + s["sonidos"] + s["videos"]:
        p = ROOT / Path(m["ruta"])
        if not os.path.exists(p):
            missing.append(m["ruta"])
print(f"Archivos faltantes: {len(missing)}")
for m in missing[:10]:
    print("  ", m)
