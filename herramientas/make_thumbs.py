import argparse
from pathlib import Path
import sys
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
parser = argparse.ArgumentParser(description="Genera miniaturas para las fotografías del sitio.")
parser.add_argument("--source", type=Path, default=ROOT / "image", help="Carpeta de fotos originales")
parser.add_argument("--destination", type=Path, default=ROOT / "thumbs" / "image", help="Carpeta de salida")
args = parser.parse_args()
SRC = args.source.resolve()
DST = args.destination.resolve()
if not SRC.is_dir():
    parser.error(f"No existe la carpeta de imágenes: {SRC}")
DST.mkdir(parents=True, exist_ok=True)

count = 0
total_in = total_out = 0
errors = []
for src_path in SRC.iterdir():
    if not src_path.is_file() or src_path.suffix.lower() not in (".jpg", ".jpeg", ".png"):
        continue
    dst_path = DST / src_path.name
    try:
        with Image.open(src_path) as source:
            if src_path.suffix.lower() in (".jpg", ".jpeg"):
                img = source.convert("RGB")
                img.thumbnail((520, 520))
                img.save(dst_path, "JPEG", quality=80, optimize=True)
            else:
                img = source.convert("RGBA")
                img.thumbnail((520, 520))
                img.save(dst_path, "PNG", optimize=True)
        count += 1
        total_in += src_path.stat().st_size
        total_out += dst_path.stat().st_size
    except (OSError, ValueError) as error:
        errors.append((src_path.name, error))

print(f"{count} miniaturas | {total_in/1e6:.1f} MB -> {total_out/1e6:.1f} MB")
for name, error in errors:
    print(f"ERROR {name}: {error}", file=sys.stderr)
if errors:
    sys.exit(1)
