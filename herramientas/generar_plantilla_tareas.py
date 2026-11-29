#!/usr/bin/env python3
"""Build only the allowlisted contents of the public task board template."""

from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parent.parent
GUIDE = ROOT / "plantillas/tareas/README.md"
OUTPUT = ROOT / "assets/descargas/plantilla-tareas.zip"
FOLDERS = ("por-hacer", "haciendo", "hecho", "propuestas")


def main():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory() as staging:
        template = Path(staging) / "plantilla-tareas"
        template.mkdir()
        for folder in FOLDERS:
            (template / folder).mkdir()
        (template / "README.md").write_bytes(GUIDE.read_bytes())

        # Fixed metadata, member order and storage make the archive reproducible.
        with ZipFile(OUTPUT, "w") as archive:
            for folder in FOLDERS:
                info = ZipInfo(f"{template.name}/{folder}/")
                info.create_system = 3
                info.external_attr = (0o40755 << 16) | 0x10
                archive.writestr(info, b"")
            info = ZipInfo(f"{template.name}/README.md")
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, (template / "README.md").read_bytes())


if __name__ == "__main__":
    main()
