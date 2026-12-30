"""Estrae i 33 PDF inglesi dal volume A4 compilato due volte con XeLaTeX."""
import argparse
from pathlib import Path

import pymupdf as fitz


HERE = Path(__file__).resolve().parent
DEST = HERE.parents[1] / "Slide" / "QK15" / "A4"
CODES = [f"G{i:02}" for i in range(1, 6)] + [f"L{i:02}" for i in range(1, 11)]
APPENDIX = "Discussion questions and answers"


def export(doc, name, title, first, last, entries=(), index=None):
    """Le pagine del volume e quelle dei segnalibri partono da 1."""
    with fitz.open() as out:
        out.insert_pdf(doc, from_page=first - 1, to_page=last - 1, links=False)
        out.set_metadata({"title": "QK15 · " + title, "author": doc.metadata["author"]})
        if entries:
            out.set_toc([[1, label, page] for label, page in entries])
        if index:
            contents = out[index - 1]
            for label, page in entries:
                key = label.split(" · ")[0]
                hits = contents.search_for(key)
                if len(hits) != 1:
                    raise ValueError(f"{name} — voce di indice non univoca {key}")
                row = hits[0]
                row.x1 = contents.rect.width - 45
                contents.insert_link({"kind": fitz.LINK_GOTO, "from": row, "page": page - 1})
        out.save(DEST / name, garbage=4, deflate=True)


def split(source):
    with fitz.open(source) as doc:
        if len(doc) != 36:
            raise ValueError("Il volume deve contenere 16 pagine di problemi e 20 di soluzioni.")
        labels = {p: text for level, text, p in doc.get_toc() if level == 2}
        for i, code in enumerate(CODES):
            for page in (2 + i, 19 + i):
                if not labels.get(page, "").startswith(code + " · ") or code not in doc[page - 1].get_text():
                    raise ValueError(f"{code} non trovato a pagina {page}. Ricompilare due volte.")
        DEST.mkdir(parents=True, exist_ok=True)
        problems = [(labels[2 + i], 2 + i) for i in range(15)]
        solutions = [(labels[19 + i], 3 + i) for i in range(15)] + [(APPENDIX, 18)]
        discussion = [(labels[34 + i], i + 1) for i in range(3)]
        export(doc, "QK15_Problems_en.pdf", "Student worksheets", 1, 16, problems, 1)
        export(doc, "QK15_Solutions_en.pdf", "Worked solutions", 17, 36, solutions, 2)
        export(doc, "QK15_Discussion_en.pdf", APPENDIX, 34, 36, discussion)
        for i, code in enumerate(CODES):
            export(doc, f"{code}_en.pdf", labels[2 + i], 2 + i, 2 + i)
            export(doc, f"{code}_solution_en.pdf", labels[19 + i] + " · Solution", 19 + i, 19 + i)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("volume", type=Path, nargs="?", default=HERE / "QK15_A4_en.pdf")
    split(parser.parse_args().volume)
