#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
MODDIR="$ROOT/sorgenti/moduli"
PDFMOD="$ROOT/PDF/moduli"
PDFPER="$ROOT/PDF/percorsi"
LOGDIR="$ROOT/qa/log_compilazione"
mkdir -p "$PDFMOD" "$PDFPER" "$LOGDIR"
for tex in "$MODDIR"/*.tex; do
  name="$(basename "$tex" .tex)"
  echo "== modulo: $name =="
  (cd "$MODDIR" && rm -f "$name.pdf" "$name.aux" "$name.nav" "$name.snm" "$name.out" "$name.toc" "$name.log" "$name.fls" "$name.fdb_latexmk" "$name.vrb")
  (cd "$MODDIR" && latexmk -pdf -interaction=nonstopmode -halt-on-error -file-line-error "$name.tex" > "$LOGDIR/$name.log" 2>&1)
  cp "$MODDIR/$name.pdf" "$PDFMOD/$name.pdf"
  (cd "$MODDIR" && rm -f "$name.pdf" "$name.aux" "$name.nav" "$name.snm" "$name.out" "$name.toc" "$name.log" "$name.fls" "$name.fdb_latexmk" "$name.vrb")
done

echo "== percorsi aggregati =="
pdfunite "$PDFMOD"/Q1_*.pdf "$PDFPER/Q1_Fondamenti.pdf"
pdfunite "$PDFMOD"/Q2_*.pdf "$PDFPER/Q2_Registri_Entanglement_Bell_QKD.pdf"
pdfunite "$PDFMOD"/Q3_*.pdf "$PDFPER/Q3_Algoritmi.pdf"
pdfunite "$PDFMOD"/Q4_*.pdf "$PDFPER/Q4_Hardware_Rumore_QEC.pdf"
pdfunite "$PDFMOD"/Q5_*.pdf "$PDFPER/Q5_Informazione_Quantistica.pdf"
pdfunite "$PDFMOD"/LAB_*.pdf "$PDFPER/LAB_Laboratori.pdf"
pdfunite "$PDFMOD"/A*.pdf "$PDFPER/APP_Appendici.pdf"
pdfunite "$PDFMOD"/Q1_*.pdf "$PDFMOD"/Q2_*.pdf "$PDFMOD"/Q3_*.pdf "$PDFMOD"/Q4_*.pdf "$PDFPER/CORE_Quantum_Computing.pdf"
pdfunite "$PDFMOD/Q2_05_vantaggio_qkd_laboratorio.pdf" "$PDFMOD/Q3_04_shor_period_finding.pdf" "$PDFMOD/Q5_03_holevo_capacita.pdf" "$PDFPER/CRYPTO_QKD_Shor_PostQuantum_Collegamento.pdf"
pdfunite "$PDFMOD"/Q1_*.pdf "$PDFMOD"/Q2_*.pdf "$PDFMOD"/Q3_*.pdf "$PDFMOD"/Q4_*.pdf "$PDFMOD"/Q5_*.pdf "$PDFMOD"/LAB_*.pdf "$PDFMOD"/A*.pdf "$PDFPER/MASTER_Completo_Modulare.pdf"
