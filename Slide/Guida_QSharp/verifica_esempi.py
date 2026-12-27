"""Prove facoltative dei 58 file Q# con il simulatore locale del QDK."""
from contextlib import redirect_stdout
from importlib.metadata import version
from io import StringIO
from pathlib import Path
import math
from qdk import qsharp

ROOT = Path(__file__).resolve().parent
if not (ROOT / "esempi").is_dir():
    ROOT = ROOT.parents[1] / "Laboratorio/Guida_QSharp_materiali/Guida_QSharp"


def format_result(value):
    if value is None:
        return "()"
    if isinstance(value, list):
        return "[" + ", ".join(map(format_result, value)) + "]"
    if isinstance(value, tuple):
        return "(" + ", ".join(map(format_result, value)) + ")"
    if isinstance(value, bool):
        return str(value).lower()
    return str(value)


def test_file(path):
    program = path.read_text(encoding="utf-8")
    key = path.name[:3]
    qsharp.init(target_profile=qsharp.TargetProfile.Unrestricted)
    seed = 5 if key == "S05" else 23
    qsharp.set_quantum_seed(seed)
    qsharp.set_classical_seed(seed)
    errors = {"F01": "Qdk.Qsc.CallableLimits.OpCall", "F02": "Qdk.Qsc.Eval.ReleasedQubitNotZero"}
    phase = "compile"
    try:
        log = StringIO()
        with redirect_stdout(log):
            qsharp.eval(program)
            phase = "run"
            if key == "E20":
                event = qsharp.eval("Main()", save_events=True)
                state = event["dumps"][0].as_dense_state()
                if len(state) != 2 or event["result"] is not None:
                    raise ValueError("E20 · stato o valore restituito inatteso")
                for z in state:
                    if (abs(z - 1 / math.sqrt(2)) > 1e-12 or abs(abs(z)**2 - .5) > 1e-12
                            or abs(math.atan2(z.imag, z.real)) > 1e-12):
                        raise ValueError("E20 · ampiezza, probabilità o fase inattesa")
                return
            result = qsharp.eval("Main()")
    except qsharp.QSharpError as exc:
        if (key in errors and errors[key] in str(exc)
                and phase == ("compile" if key == "F01" else "run")):
            return
        raise
    if key in errors:
        raise ValueError(key + " · mancata diagnostica")
    raw = program.split("// ESECUZIONE DI RIFERIMENTO\n", 1)[1].split("\n//\n", 1)[0]
    expected = "\n".join(line[3:] for line in raw.strip().splitlines())
    actual = (log.getvalue().strip() + "\n" + format_result(result)).strip()
    if actual != expected:
        raise ValueError(f"{key} · confronto con la trascrizione fallito\n{actual}\n{expected}")


if __name__ == "__main__":
    valid = sorted((ROOT / "esempi").glob("*.qs"))
    errors = sorted((ROOT / "errori").glob("*.qs"))
    if (len(valid), len(errors)) != (56, 2):
        raise SystemExit("Attesi 56 esempi e 2 file con errori intenzionali.")
    for path in valid + errors:
        test_file(path)
    print(f"QDK {version('qdk')} · 56 esempi e 2 diagnostiche verificate.")
