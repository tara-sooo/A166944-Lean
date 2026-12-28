"""Local contractions on the two axes of a complete grid, including a mod-2 obstruction."""
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd, prod
from check_tensor import capped, check, determinant, local_pivots, order
import json


def contract(rows, weights):
    r, d = len(rows[0]), len(weights[0])
    return [[sum(v[i]*v[j]*w[a][b] for v, w in zip(rows, weights))
             for j in range(r) for b in range(d)] for i in range(r) for a in range(d)]


def scalar(rows, p):
    want = [2*x for x in local_pivots(rows, p)]
    return [aa for aa in product(range(p), repeat=len(rows))
            if local_pivots(contract(rows, [[[x]] for x in aa]), p) == want]


def monomials(labels, d):
    return [[x**(d-i)*y**i for i in range(d+1)] for x, y in labels]


def maximal_gcd(rows):
    k = len(rows)
    return gcd(*(determinant([[v[j] for j in js] for v in rows])
                 for js in combinations(range(len(rows[0])), k)))


def formula(rows, d):
    gs = [gcd(x, y) for x, y in rows]
    normal = [(x//g, y//g) for (x, y), g in zip(rows, gs)]
    return prod(gs)**d * prod(abs(x*v-y*u) for (x, y), (u, v) in combinations(normal, 2))


def triangular(roots):
    """Evaluate opposite triangular maps on all 66 shifted labels."""
    rows = [(b+2, c+2) for b, c in combinations(roots, 2)]
    labels = [(x//gcd(x, y), y//gcd(x, y)) for x, y in rows]
    m, d = len(rows), len(rows)-1
    check(len(set(labels)) == m and max(u for u, v in labels) <
          2*min(u for u, v in labels), "one denominator band")
    linear = []
    for u, v in labels:
        a = pow(u, -1, v)
        linear.append((a, (1-u*a)//v))
    for i, (x, y) in enumerate(rows):
        u, v = labels[i]
        k = gcd(x, y)**(2*d) * prod(abs(s*v-t*u)
                                     for j, (s, t) in enumerate(labels) if i != j)
        check(0 < k * 3**d <= x**(2*d), "height saving")
        for j, (a, b) in enumerate(linear):
            lower = (a*x+b*y)**(d-j)*prod(s*y-t*x for s, t in labels[:j])
            upper = (a*x+b*y)**(d-m+1+j)*prod(s*y-t*x for s, t in labels[j+1:])
            check((i >= j or lower == 0) and (i <= j or upper == 0), "triangular")
            if i == j:
                check(abs(lower*upper) == k, "diagonal coefficient")
    return dict(labels=m, degree=d, entries_checked=2*m*m, saving_factor_per_axis="3^65")


def main():
    roots = capped()['roots']
    # Two horizontal rows and two vertical rows. Each pair has a shared pivot.
    axes = [[(roots[i]+2, roots[j]+2) for j in (i+1, i+2)] for i in (0, 3)]
    labels = [[(x//gcd(x, y), y//gcd(x, y)) for x, y in a] for a in axes]
    check(len({F(y, x) for a in labels for x, y in a}) == 4, "four labels")
    # Multiplication by 1 and by t in the basis (1,t) of F2[t]/(t^2+t+1).
    weights = [[[1, 0], [0, 1]], [[0, 1], [1, 1]]]
    report = []
    for a in labels:
        e = local_pivots(a, 2)
        check(not scalar(a, 2), "no scalar contraction modulo 2")
        good = scalar(a, 3)
        check(bool(good), "a scalar contraction modulo 3")
        doubled = local_pivots(contract(a, weights), 2)
        check(doubled == [2*s for s in e for _ in range(2)], "auxiliary factor")
        report.append(dict(labels=a, at_two=e, ones=local_pivots(contract(a, [[[1]], [[1]]]), 2),
                           block=doubled, at_three=local_pivots(a, 3), scalar_mod_three=good))
    # Include nonprimitive rows and denominators that are nonunits locally.
    cases = axes + labels + [[(3, 5), (6, 7), (5, 12)], [(6, 10), (15, 24), (35, 45), (6, 9)]]
    checks = 0
    for a in cases:
        for d in range(len(a)-1, 7):
            v = monomials(a, d)
            for k in range(1, len(a)+1):
                actual = gcd(*(maximal_gcd(vv) for vv in combinations(v, k)))
                expected = gcd(*(formula(z, d) for z in combinations(a, k)))
                check(actual == expected > 0, "projective divisor formula")
                checks += 1
    return dict(axes=report, determinantal_divisors=checks, triangular=triangular(roots))


if __name__ == '__main__':
    print(json.dumps(main(), indent=2, sort_keys=True))
