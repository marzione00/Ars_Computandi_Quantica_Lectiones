"""Riesegue gli esempi e controlla le proprietà dichiarate."""
from pathlib import Path
import contextlib, io, json, runpy

root = Path(__file__).resolve().parent
checks = json.loads((root / "controlli.json").read_text(encoding="utf-8"))
for item in checks:
    stream = io.StringIO()
    with contextlib.redirect_stdout(stream):
        ns = runpy.run_path(str(root / item["file"]), run_name="__main__")
    out = stream.getvalue().strip()
    exec(item["check"], {"ns": ns, "out": out})
    print(item["id"], "OK")
print(f"{len(checks)} programmi verificati.")
