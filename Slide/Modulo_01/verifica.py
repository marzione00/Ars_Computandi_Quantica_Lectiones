"""Modulo 01. Moto, distribuzione binomiale e polarizzazione. Python 3."""
from cmath import exp
from math import comb, cos, isclose, pi, sin


def verify():
    count = 0

    def check(page, value, expected):
        nonlocal count
        if not isclose(value, expected, abs_tol=1e-12, rel_tol=0):
            raise AssertionError((page, value, expected))
        count += 1

    # pp. 38–39. Position uses the velocity at the beginning of each step.
    for steps, position, error in [(4, 1.375, .125), (8, 1.4375, .0625)]:
        x, v, dt = 1., 0., 1 / steps
        for _ in range(steps):
            x, v = x + v * dt, v + dt
        check(38, v, 1)
        check(38, x, position)
        check(38, 1 + .5 - x, error)
    # p. 82. Flipping one uniformly chosen bit changes the parity every time.
    weights = [comb(8, k) / 256 for k in range(9)]
    check(82, weights[4], 70/256)
    following = [0.] * 9
    for k, p in enumerate(weights):
        if k:
            following[k - 1] += p * k / 8
        if k < 8:
            following[k + 1] += p * (8 - k) / 8
    for actual, expected in zip(following, weights):
        check(82, actual, expected)
    check(82, sum(weights[::2]), .5)
    # pp. 214, 230, 242. The same two plates surround a relative phase.
    angle = pi/8
    c, s = cos(2 * angle), sin(2 * angle)
    check(214, 2 * angle - pi/4, 0)
    for k in range(9):
        phase = k * pi/4
        a = c*c + s*s * exp(1j*phase)
        b = c*s * (1 - exp(1j*phase))
        check(242, abs(a)**2, cos(phase/2)**2)
        check(242, abs(a)**2 + abs(b)**2, 1)
    print(f"Modulo 01 · {count} controlli / checks OK")


if __name__ == "__main__":
    verify()
