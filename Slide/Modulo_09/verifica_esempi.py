"""Modulo 09. Controlli integrativi / Supplementary checks. Python >= 3.9."""
from math import cos, isclose, log2, radians, sin, sqrt
from itertools import product


def verify():
    results = []

    def check(pages, actual, expected, tolerance=1e-10):
        if not isclose(actual, expected, abs_tol=tolerance, rel_tol=0):
            raise AssertionError((pages, actual, expected))
        results.append(pages)

    # Ampiezze e fasi / Amplitudes and phases
    for z, plus in [(0.8, 0.98), (0.8j, 0.5)]:
        check("7, 14", abs(z)**2, 0.64)
        check("14, 19", abs((0.6 + z)/sqrt(2))**2, plus)
    n = 1000
    z_a, z_b = 500, 500 * 0.8**2
    z_correct = z_a + z_b
    check("8–10", z_correct, 820)
    check("9", z_a/(z_a + 500 - z_b), 25/34)
    for r, count in [(0.05, 788), (0.10, 756)]:
        check("16–18, M9.03", z_correct*(1-r)+(n-z_correct)*r, count)
        # Second calculation, conditioning on the letter first
        check("17", 500*(1-r)+500*(0.64*(1-r)+0.36*r), count)
    check("40", 500*(1+0.8*0.64), 756)
    angle = radians(60)
    theta = (angle-radians(90))/2
    check("23, M9.04", theta, radians(-15))
    check("23", (cos(theta)**2+sin(angle-theta)**2)/2, 0.9330, 5e-5)

    # Dalla base di misura all'informazione / From measurement to information
    a, b = (1, 0), (0.6, 0.8)
    u, v = (3/sqrt(10), -1/sqrt(10)), (1/sqrt(10), 3/sqrt(10))
    def probability(x, y):
        return abs(sum(i*j for i, j in zip(x, y)))**2
    joint = [[500*probability(x,y) for y in [u,v]] for x in [a,b]]
    for row, target in zip(joint, [(450,50), (50,450)]):
        for observed, expected in zip(row, target):
            check("26–28", observed, expected)
    correct = joint[0][0]+joint[1][1]
    check("27", correct-z_correct, 80)
    check("27", 100*(correct-z_correct)/(n-z_correct), 44.44, 0.005)
    check("57–58", 900*probability(a,v), 90)
    check("57–58", 100*probability(b,v), 90)
    check("64", 900*(1-cos(radians(2.95307056))**2), 2.389, 0.002)
    check("64", 100*probability(b,(sin(radians(2.95307056)),cos(radians(2.95307056)))), 68.86484, 0.00001)
    def entropy(p):
        return -sum(x*log2(x) for x in p if x)
    columns = [sum(col) for col in zip(*joint)]
    residual = sum(c/n*entropy([row[j]/c for row in joint]) for j,c in enumerate(columns))
    information = sum(x/n*log2(x*n/(sum(row)*columns[j]))
                      for row in joint for j,x in enumerate(row))
    check("127–128", residual, 0.468996, 5e-7)
    check("128", information, 1-residual)
    check("128", information, 0.531004, 5e-7)
    chi = entropy([0.8, 0.2])
    check("130", chi-information, 0.19092, 0.000005)
    # Quattro segnali / Four independent signals
    weights = sorted((0.8**(4-sum(seq))*0.2**sum(seq)
                      for seq in product((0,1), repeat=4)), reverse=True)
    check("131", sum(weights[5:11]), 0.1536)
    check("132", sum(weights[:5]), 0.8192)
    check("132 / M12 p.101", sum(weights[:5])**2, 0.67108864)
    check("132 / M12 p.101", sum(weights[:8])**2, 0.802816)
    check("33, 137", 0.5*(1+sqrt(1-abs((1+1j)/2)**2)), 0.85355, 0.000005)
    for r, target in [(0.40, 0.65),(0.20,0.575)]:
        bell = [1-r+r/4, r/4, r/4, r/4]
        check("144", sum(bell), 1)
        check("144, M9.25", (1+sum(bell[1:]))/2, target)
    print(f"Modulo 09 · {len(results)} controlli integrativi / supplementary checks OK")


if __name__ == "__main__":
    verify()
