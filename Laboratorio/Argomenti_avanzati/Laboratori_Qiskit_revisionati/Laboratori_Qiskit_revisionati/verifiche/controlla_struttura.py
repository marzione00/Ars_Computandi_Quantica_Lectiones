#!/usr/bin/env python3
"""Controlla formato, sintassi, richiami teorici e allegati dei quaderni."""
from pathlib import Path
import ast
import json
import re
import nbformat

root = Path(__file__).resolve().parents[1]
righe = []
for percorso in sorted((root / 'notebook').glob('*.ipynb')):
    nb = nbformat.read(percorso, as_version=4)
    nbformat.validate(nb)
    n_codice, n_eseguite, n_risultati = 0, 0, 0
    prosa = []
    for i, cella in enumerate(nb.cells, 1):
        if cella.cell_type == 'code':
            n_codice += 1
            ast.parse(cella.source, filename=f'{percorso.name}:cella{i}')
            compile(cella.source, f'{percorso.name}:cella{i}', 'exec')
            n_eseguite += cella.execution_count is not None
            n_risultati += bool(cella.outputs)
            assert all(o.output_type != 'error' for o in cella.outputs), (percorso.name, i)
        elif cella.cell_type == 'markdown':
            prosa.append(cella.source)
            for nome in re.findall(r'attachment:([^\s)]+)', cella.source):
                assert nome in cella.get('attachments', {}), (percorso.name, i, nome)
    testo = '\n'.join(prosa)
    assert '## Richiamo teorico' in testo, percorso.name
    assert 'Riferimenti' in testo, percorso.name
    righe.append({
        'notebook': percorso.name, 'celle_totali': len(nb.cells),
        'celle_codice': n_codice, 'celle_eseguite': n_eseguite,
        'celle_con_risultati': n_risultati, 'richiamo_teorico': True,
        'parole_prosa': len(testo.split()),
        'esecuzione': nb.metadata['revisione']['esecuzione'],
    })
risultati = Path(__file__).with_name('controllo_strutturale.json')
risultati.write_text(json.dumps(righe, ensure_ascii=False, indent=2), encoding='utf-8')
print(f'{len(righe)} quaderni validi; {sum(r["celle_codice"] for r in righe)} celle Python compilabili.')
