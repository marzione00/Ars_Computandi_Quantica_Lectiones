"""Verifica degli esempi condivisi fra i Moduli 17–24.

Eseguire con Python 3, NumPy, SciPy, scikit-learn e threadpoolctl.
Gli otto file verifica.py rimangono eseguibili separatamente.
Marzio De Corato e Danilo Bruschi · GPL-3.0
"""
from importlib.util import module_from_spec, spec_from_file_location
from itertools import product
from math import ceil, pi
from pathlib import Path

import numpy as np
from threadpoolctl import threadpool_limits

ROOT = Path(__file__).resolve().parents[1]


def modulo(n):
    path = ROOT / "Slide" / f"Modulo_{n}" / "verifica.py"
    spec = spec_from_file_location(f"qml_{n}", path)
    m = module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def confronta(a, b, tol=1e-10):
    np.testing.assert_allclose(a, b, rtol=0, atol=tol, equal_nan=False)


def quadrato(m17, m18, m19, m20):
    vertici, y = m17.vertices()
    confronta(vertici, m19.X)
    confronta(m17.ridge(), np.diag([4, 1]))
    # La seconda variabile del modello lineare è x1*x2/2.
    peso = m18.regression()[1, 1]
    confronta(peso, 1)
    gram = m18.spectral()[1]
    confronta(gram, m19.kernel(vertici))
    duale = np.linalg.solve(gram + .25*np.eye(4), y)
    confronta(duale, 2*y)
    griglia = np.array(list(product(np.linspace(-1, 1, 21), repeat=2)))
    circuito = np.array([m17.circuit(x) for x in griglia])
    confronta(m19.kernel(griglia) @ duale, circuito)
    confronta(m20.forward(pi/4, griglia)[0], circuito)
    confronta(m19.kernel(vertici) @ duale, peso*y/2)
    punto = np.array([.5, .2])
    confronta([peso*punto.prod()/2, m17.circuit(punto)], [.05, .059865], 5e-7)
    t, f, _, perdita = m19.update()
    confronta(t, pi/4 - .2*m20.grad(pi/4))
    confronta(m20.forward(t, vertici)[0], f*y)
    confronta(m20.loss(t), perdita)
    print("17–20 · Matrice di Gram e previsioni su 441 punti · OK")


def campioni(m17, m19, m20, m21):
    # Le righe di prova 321–400 restano fuori dalla selezione degli iperparametri.
    totali = np.zeros(6, dtype=int)
    for seme in range(2026, 2046):
        x, pulite, y = m17.data(seme)
        for a, b in zip((x, pulite, y), m21.data(seme)):
            np.testing.assert_array_equal(a, b)
        x20, y20 = m20.dataset(seme)
        np.testing.assert_array_equal(x20, x)
        np.testing.assert_array_equal(y20, y)
        metriche, parametri, punteggi, _, _ = m21.evaluate(x, y, 240, 80, "ABSKVC")
        confronta(m17.run(seme), metriche[:2, 0])
        lam, accuratezza, mse = m19.experiment(seme)
        # M19 usa MSE e M21 usa metà MSE, a parità di dati e di penalità.
        confronta([lam, accuratezza, mse],
                  [parametri[3], metriche[3, 0], 2*metriche[3, 1]], 1e-8)
        passo, t, _, _, _, perdita, acc = m20.trial(seme)
        confronta(passo, parametri[4])
        confronta([acc, perdita], metriche[4])
        confronta(punteggi[4], m20.forward(t, x[320:])[0])
        confronta(punteggi[4], punteggi[5])
        np.testing.assert_array_equal(punteggi[1] > 0, punteggi[4] > 0)
        totali += (m21.labels(punteggi) == y[320:]).sum(axis=1)
    np.testing.assert_array_equal(totali, [800, 1459, 1387, 1328, 1459, 1459])
    print("17, 19–21 · Risposte corrette su 1600, ordine A B S K V C", totali)
    varianza = m21.resolution()[2]
    confronta(m20.budget(), [2*ceil(400*varianza/eps**2) for eps in (.005, .0025)])
    print("20–21 · Due configurazioni per il gradiente · OK")


def sorgenti(m17, m22, m23, m24):
    # Il disaccordo q di M22 riguarda due bit. p in M23 pesa il segno meno.
    # Per questa preparazione q=p solo scegliendo la base opportuna.
    confronta(m17.bell(), m22.P)
    confronta(m22.distinguish(0)[-1], m23.discriminate(1))
    confronta(m23.bell(.5), np.diag(m22.law(0)))
    for p in np.linspace(0, 1, 101):
        rho = m23.bell(p)
        dopo = m24.apply(m24.outer(m24.phi), np.array([1-p, 0, 0, p]), True)
        confronta(dopo, rho)
        confronta(m23.pair_dist(rho, "X", "X"), m22.law(p))
        confronta(m23.pair_dist(rho, "Z", "Z"), [.5, 0, 0, .5])
        confronta(m23.mean(rho, m23.op("XX")), 1-2*p)
        confronta(m23.mean(rho, m23.op("ZZ")), 1)
    # Il modello con quattro operazioni richiede anche il peso di Y.
    rho = m24.apply(m24.outer(m24.phi), m24.weights, True)
    discordi = m23.pair_dist(rho, "X", "X")[[1, 2]].sum()
    confronta(discordi, .15)
    confronta(m24.invert_flips(m24.flip_probs(m24.weights))[3], .10)
    print("17, 22–24 · 101 miscele di Bell e canale di Pauli · OK")


def main():
    m17, m18, m19, m20, m21, m22, m23, m24 = map(modulo, range(17, 25))
    with threadpool_limits(limits=1):
        quadrato(m17, m18, m19, m20)
        campioni(m17, m19, m20, m21)
        sorgenti(m17, m22, m23, m24)


if __name__ == "__main__":
    main()
