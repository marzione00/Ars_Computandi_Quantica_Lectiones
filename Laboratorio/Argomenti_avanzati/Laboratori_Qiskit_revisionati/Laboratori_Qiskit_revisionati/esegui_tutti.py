#!/usr/bin/env python3
"""Esegue i quaderni in interpreti Jupyter separati, salvandoli in eseguiti/."""
from __future__ import annotations

import argparse
import ast
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
import time


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--solo', help='Prefisso del quaderno, per esempio 04')
    parser.add_argument('--kernel', default='python3', help='Nome del kernel Jupyter')
    parser.add_argument('--timeout', type=int, default=600,
                        help='Limite in secondi per ciascuna cella')
    args = parser.parse_args()
    if args.timeout <= 0:
        parser.error('Specificare un limite positivo per ciascuna cella.')
    root = Path(__file__).resolve().parent
    percorsi = sorted((root / 'notebook').glob('*.ipynb'))
    if args.solo:
        percorsi = [p for p in percorsi if p.name.startswith(args.solo)]
    if not percorsi:
        parser.error('Il prefisso richiesto deve corrispondere a un quaderno presente.')
    try:
        import nbformat
        from nbclient import NotebookClient
    except ImportError:
        print('Installare le dipendenze con: python -m pip install -r requirements.txt',
              file=sys.stderr)
        return 2

    destinazione = root / 'eseguiti'
    destinazione.mkdir(exist_ok=True)
    registro = []
    for percorso in percorsi:
        quaderno = nbformat.read(percorso, as_version=4)
        nbformat.validate(quaderno)
        for i, cella in enumerate(quaderno.cells, 1):
            if cella.cell_type == 'code':
                ast.parse(cella.source, filename=f'{percorso.name}:cella{i}')
                cella.outputs = []
                cella.execution_count = None
        print('Esecuzione:', percorso.name, flush=True)
        inizio = time.perf_counter()
        stato, errore = 'eseguito', None
        try:
            NotebookClient(quaderno, timeout=args.timeout, kernel_name=args.kernel,
                           allow_errors=False,
                           resources={'metadata': {'path': str(root)}}).execute()
        except Exception as exc:
            stato, errore = 'interrotto_con_errore', f'{type(exc).__name__}: {exc}'
            print(errore, file=sys.stderr)
        esito = {
            'notebook': percorso.name,
            'stato': stato,
            'kernel': args.kernel,
            'data_utc': datetime.now(timezone.utc).isoformat(),
            'secondi': round(time.perf_counter() - inizio, 3),
            'errore': errore,
            'file': str(Path('eseguiti') / percorso.name),
        }
        quaderno.metadata.setdefault('revisione', {})['esecuzione'] = stato
        quaderno.metadata['esecuzione_locale'] = esito
        nbformat.write(quaderno, destinazione / percorso.name)
        registro.append(esito)
        (destinazione / 'registro_esecuzione.json').write_text(
            json.dumps(registro, ensure_ascii=False, indent=2), encoding='utf-8')
        print(f'{stato}: {esito["file"]}', flush=True)
        if errore:
            print('La copia conserva le celle completate e il messaggio che ha interrotto la prova.')
            return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
