"""Modulo 04. Verifiche degli esempi finiti a due e tre bit. Python 3.10+."""
from math import isclose, prod


def verify():
    count = 0

    def check(page, actual, expected):
        nonlocal count
        if actual != expected:
            raise AssertionError((page, actual, expected))
        count += 1

    def parity(a, b):
        return (a & b).bit_count() % 2

    # p. 28. Each pair differing only in the middle bit cancels.
    for output in (0b010, 0b011):
        terms = [(-1)**(parity(0b101, x) + parity(output, x)) for x in range(8)]
        for left in (0, 1, 4, 5):
            check(28, terms[left] + terms[left + 2], 0)
    check(38, [(-1)**parity(0b10, y)/2 for y in range(4)], [.5, .5, -.5, -.5])
    # pp. 113, 158. The repeated observation adds no constraint.
    candidates = set(range(1, 8))
    for observation, expected in [(0, set(range(1, 8))), (2, {1, 4, 5}),
                                  (2, {1, 4, 5}), (7, {5})]:
        candidates = {x for x in candidates if parity(x, observation) == 0}
        check(113, candidates, expected)
    check(158, candidates, {0b101})
    # p. 152. Compare the finite products with the rounded entries.
    a = 1 - prod(1 - 2**(j-12) for j in range(9))
    b = prod((1024 - 2*j)/(1024 - j) for j in range(66))
    for value, expected in [(a, .11967), (b, .10650)]:
        check(152, isclose(value, expected, abs_tol=5e-6), True)
        check(152, value < 1/8, True)
    print(f"Modulo 04 · {count} controlli / checks OK")


if __name__ == "__main__":
    verify()
