"""Comprobación local de gobierno: python3 -B tests/check_archived_views.py."""

from pathlib import Path
import unittest


class TestVistasArchivadas(unittest.TestCase):
    def test_archivos_obsoletos_en_control_erbolamm(self):
        dir_archivo = Path(__file__).resolve().parents[1] / "control-erbolamm" / "archivado-vistas"
        self.assertTrue(dir_archivo.is_dir(), f"Falta el directorio {dir_archivo}")
        for nombre in ("tareas.html", "resenas.html", "instala-tu-oficina.html", "escaparate.js"):
            self.assertTrue((dir_archivo / nombre).is_file(), f"{nombre} debe existir en archivado-vistas")


if __name__ == "__main__":
    unittest.main()
