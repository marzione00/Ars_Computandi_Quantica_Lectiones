"""Controlli numerici degli esempi della lezione di Shor.

Eseguire con Python 3 e NumPy. Il programma controlla i numeri riportati
nelle slide e piccole trasformate esatte. Non simula un attacco a RSA su
chiavi reali e non misura le prestazioni di un computer quantistico.
"""
from fractions import Fraction
from math import gcd, lcm, sqrt
import numpy as np


def ordine(base, modulo):
    """Ricerca esaustiva, adatta soltanto ai piccoli esempi didattici."""
    assert gcd(base, modulo) == 1
    for esponente in range(1, modulo):
        if pow(base, esponente, modulo) == 1:
            return esponente
    raise AssertionError("Un ordine coprimo deve esistere")


def controlla_rsa():
    # L'ordine del cifrato determina un esponente sufficiente a decifrarlo.
    modulo, pubblico, cifrato = 55, 3, 13
    periodo = ordine(cifrato, modulo)
    inverso = pow(pubblico, -1, periodo)
    assert periodo == 20 and inverso == 7
    assert pow(cifrato, inverso, modulo) == 7
    assert pow(7, pubblico, modulo) == cifrato
    # Il controllo del ritorno a 1 non basta, da solo, per la minimalità.
    assert pow(cifrato, 10, modulo) == 34
    assert pow(cifrato, 4, modulo) == 16
    # Un altro cifrato mostra che l'esponente così ottenuto non è universale.
    assert ordine(26, modulo) == 5
    assert pow(pubblico, -1, 5) == 2
    assert pow(26, 2, modulo) == 16
    assert pow(13, 2, modulo) != 7
    # La chiave privata costruita con phi(55)=40 funziona per tutti i resti.
    assert all(pow(pow(m, 3, 55), 27, 55) == m for m in range(55))


def controlla_fourier():
    # NumPy usa il segno positivo nell'inversa. Moltiplicando per sqrt(Q)
    # otteniamo la normalizzazione unitaria e la convenzione delle slide.
    Q = 32
    for origine in range(4):
        ampiezze = np.zeros(Q, dtype=complex)
        ampiezze[origine::4] = 1 / sqrt(8)
        trasformate = np.fft.ifft(ampiezze) * sqrt(Q)
        attese = np.zeros(Q)
        attese[::8] = .25
        assert np.allclose(abs(trasformate) ** 2, attese)
    # Il periodo 20 non divide la finestra di 4096 posizioni.
    Q, periodo, origine = 4096, 20, 1
    ampiezze = np.zeros(Q, dtype=complex)
    ampiezze[origine::periodo] = 1 / sqrt(len(ampiezze[origine::periodo]))
    probabilita = abs(np.fft.ifft(ampiezze) * sqrt(Q)) ** 2
    assert np.isclose(probabilita.sum(), 1)
    assert probabilita[614] > probabilita[613]
    assert probabilita[614] > probabilita[615]
    assert Fraction(614, 4096).limit_denominator(54) == Fraction(3, 20)
    assert abs(Fraction(614, 4096) - Fraction(3, 20)) < Fraction(1, 8192)
    assert lcm(4, 5) == 20


def controlla_fattori():
    assert [pow(12, x, 55) for x in range(5)] == [1, 12, 34, 23, 1]
    assert gcd(34 - 1, 55) == 11 and gcd(34 + 1, 55) == 5
    assert ordine(16, 55) == 5
    assert ordine(24, 55) == 10 and pow(24, 5, 55) == 54


if __name__ == '__main__':
    controlla_rsa()
    controlla_fourier()
    controlla_fattori()
    print('Esempi RSA, Fourier e fattorizzazione: verificati.')
