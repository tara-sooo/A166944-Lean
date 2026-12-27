"""Round 05 checks with exact arithmetic, standard library, Python 3.10+.

The five roots and nine seeds are actual primes. The Vandermonde index tests
use finite subsets of indices only, with no simultaneous-primality claim.
"""
from fractions import Fraction as F
from importlib.util import module_from_spec, spec_from_file_location
from itertools import combinations, product
from math import gcd, isqrt, prod
from pathlib import Path
import json

spec = spec_from_file_location("round04", Path(__file__).resolve().parents[1] /
                               "round-04" / "replay.py")
prev = module_from_spec(spec)
spec.loader.exec_module(prev)
prev.D = 9
check = prev.check

ROOTS = (653069597, 854955281, 1025378261, 900838391, 1144674347)
UPPERS = (7, 7, 19, 7, 103, 313, 7, 7, 13)


def factors(n):
    out = []
    a = 2
    while a * a <= n:
        while n % a == 0:
            out.append(a)
            n //= a
        a += 1
    if n > 1:
        out.append(n)
    return out


def prime(n):
    return n >= 2 and all(n % t for t in range(2, isqrt(n) + 1))


def det(rows):
    m = [list(map(F, row)) for row in rows]
    n = len(m)
    check(all(len(row) == n for row in m), "square matrix")
    result = F(1)
    for j in range(n):
        i = next((i for i in range(j, n) if m[i][j]), None)
        if i is None:
            return F(0)
        if i != j:
            result = -result
            m[j], m[i] = m[i], m[j]
        result *= m[j][j]
        for i in range(j + 1, n):
            ratio = m[i][j] / m[j][j]
            for z in range(j, n):
                m[i][z] -= ratio * m[j][z]
    return result


def star(p, j):
    check(prime(p) and p % 6 == 5, "lower prime")
    v = factors(p + 2)
    check(len(v) == j and all(prime(u) and prime(u-2) and u % 6 == 1
                              for u in v), "upper terminal factors")
    children = {u: [] for u in v}
    children[p] = v if j > 1 else []
    ts, leaves = prev.from_matrix(p, children)
    check(v == leaves, "matrix leaves")
    f = [p+2] + [0]*(j-1) + [-2]
    check(ts == prev.traces(f), "matrix vs Newton")
    check(ts == [j*F(2, p+2)**(n//j) if n % j == 0 else F(0)
                 for n in range(1, 10)], "matrix vs star formula")
    return leaves, ts


def five_roots():
    rows = []
    for p in ROOTS:
        v, ts = star(p, 9)
        check(650000000 < p <= 1300000000 and not any(ts[:8]), "fibre")
        rows.append(dict(p=p, leaves=v, ninth=str(ts[8])))
    check(len(set(ROOTS)) == 5, "distinct labels")
    for row in rows:
        x, y = (row["leaves"].count(u) - rows[0]["leaves"].count(u)
                for u in (7, 61))
        row["projection"] = [x, y]
        row["decoded"] = [x-2*y, y-x]
    for group in (rows[1:3], rows[3:5]):
        check(det([r["projection"] for r in group]) == -1, "unimodular")
        check([r["decoded"] for r in group] == [[1, 0], [0, 1]], "arm")
    cauchy = [[F(1, q-t) for t in ROOTS[3:]] for q in ROOTS[1:3]]
    check(det(cauchy) != 0, "Cauchy determinant")
    for weights in ([[1, 1], [1, 1]], cauchy):
        for a, b, c, d in product(range(2), repeat=4):
            actual = sum(weights[i][j]*x[a]*x[b]*y[c]*y[d]
                         for i, x in enumerate(r["decoded"] for r in rows[1:3])
                         for j, y in enumerate(r["decoded"] for r in rows[3:]))
            check(actual == (weights[a][c] if a == b and c == d else 0),
                  "copy tensor")
    return dict(roots=rows, cauchy_det=str(det(cauchy)), coefficients_checked=32)


def contrasts():
    columns = []
    seeds = []
    for j, u in enumerate(UPPERS, 1):
        p = u*7**(j-1)-2
        v, ts = star(p, j)
        check(v == [7]*(j-1) + [u], "seed list")
        seeds.append(p)
        columns.append([2*t for t in ts[:8]])
    check(not any(columns[8]), "ninth contrast")
    delta = prod(F(4*j, p+2) for j, p in enumerate(seeds[:8], 1))
    check(det(columns[:8]) == delta != 0, "triangular contrasts")
    # Formal indices with h_0=1, omitting the affine offset.
    points = [[1] + [sum(columns[j][r] * i**(j+1) for j in range(8))
                     for r in range(8)] for i in range(10)]
    for indices in combinations(range(10), 9):
        check(det([points[i] for i in indices]) ==
              delta * prod(b-a for a, b in combinations(indices, 2)), "moment curve")
    checks = 0
    for s in range(1, 6):
        for pivot in range(9):
            for group in combinations([i for i in range(9) if i != pivot], s):
                cols = [[i**j - pivot**j for j in range(1, s+1)] for i in group]
                d = det(cols)
                expected = prod(b-a for a, b in combinations((pivot, *group), 2))
                check(d == expected and d % 11 != 0, "pivot minor")
                checks += 1
    return dict(seeds=seeds, contrast_det=str(delta),
                affine_minors=10, pivot_minors=checks)


def close_products():
    # A finite example in dimension two, not the k supplied by Maynard.
    B = [[321, -50], [-199, 31]]
    check(det(B) == 1, "integer basis")
    (a, b), (c, d) = B
    points = [(a*i+b*i*i, c*i+d*i*i) for i in range(5)]
    b1, b2 = (-min(col) for col in zip(*points))
    d0 = 1 + max(x+y+b1+b2 for x, y in points)
    labels = [(d0-x-y-b1-b2, x+b1, y+b2) for x, y in points]
    values = [7**v*13**x*19**y for v, x, y in labels]
    check(all(min(row) >= 0 and sum(row) == d0 for row in labels), "degree")
    check(8*max(values) < 9*min(values) and len(set(values)) == 5, "slab")
    for i, j, k in combinations(range(5), 3):
        minor = [[labels[z][col]-labels[i][col] for col in (1, 2)]
                 for z in (j, k)]
        check(det(minor) == (j-i)*(k-i)*(k-j), "basis change")
    return dict(basis=B, equal_degree=d0, labels=labels, ratio_below="9/8")


def four_forms():
    count = 0
    for a, b, c in product(range(5, 32), range(5, 32), range(1, 33)):
        for v, s, u in product((-1, 1), repeat=3):
            forms = [(1, 0), (c, 2*v), (b*c, 2*(b*v+s)),
                     (a*b*c, 2*(a*(b*v+s)+u))]
            check(all(x*t != y*r for (x, r), (y, t) in combinations(forms, 2)),
                  "four rational roots")
            count += 1
    return count

def difference(r, s, factor=1):
    out = r.copy()
    for u, v in s.items():
        out[u] = out.get(u, 0) - factor*v
        if out[u] == 0:
            del out[u]
    return out


def rank(rows):
    # Sparse elimination over Q, with the largest available colour first.
    basis = {}
    for r in rows:
        while r:
            j = max(r)
            if j not in basis:
                basis[j] = {u: F(v, r[j]) for u, v in r.items()}
                break
            r = difference(r, basis[j], r[j])
    return len(basis)


def residuals(polys):
    # All eligible pairs in this finite range, including negative tests.
    candidates = [p for p in polys if p <= 8192 and p % 6 == 5
                  and len(polys[p]) >= 3]
    pair_traces = {p: prev.traces(polys[p]) for p in candidates}
    for p in ROOTS:
        polys[p] = [p+2] + [0]*8 + [-2]
        pair_traces[p] = star(p, 9)[1]
    tested = hits = 0
    for sample in (candidates, ROOTS):
        for p, q in combinations(sample, 2):
            a = gcd(p+2, q+2)
            if a == 1 or len(polys[p]) != len(polys[q]):
                continue
            d = len(polys[p])-1
            b, c = (p+2)//a, (q+2)//a
            check(gcd(b, c) == 1, "reduced cofactors")
            # Factors of residuals from the five stars may be small upper primes.
            def degree(n):
                return sum(len(polys[u])-1 for u in factors(n))
            m = d - degree(a)
            check(m == degree(b) == degree(c) and 0 < m < d, "residual degree")
            pure = all(u % 6 == 1 and prime(u-2) for u in factors(b*c))
            ts, vs = pair_traces[p], pair_traces[q]
            check((ts[:m] == vs[:m]) == pure == (ts[:d-1] == vs[:d-1]),
                  "common forest criterion")
            check(ts[:d] != vs[:d], "final trace recovery")
            tested += 1
            hits += pure
    check(0 < hits < tested, "positive and negative cases")
    return dict(through=8192, plus_five_root_pairs=10, tested=tested, matches=hits)


def windows():
    limit = 2**19
    least = prev.sieve(limit + 2)
    polys, phi, large = {}, {}, {}
    stats = []
    for p in range(5, limit + 1):
        if least[p] != p:
            continue
        sign = 1 if p % 6 == 1 else -1
        a = p - 2*sign
        if least[a] == a:
            u = max(p, a)
            phi[p] = {u: 1}
            polys[p] = [u, 0 if p == u else -2]
            continue
        v, g = {}, [1]
        while a > 1:
            q = least[a]
            a //= q
            large[p] = q
            g = prev.multiply(g, polys[q])
            v = difference(v, phi[q], -1)
        g[-1] += 2*sign
        check(sum(g) == p and len(g) == sum(v.values())+1 and
              g[0] == prod(u**n for u, n in v.items()), "actual forest")
        polys[p], phi[p] = g, v
    for x in (2**13, 2**16, limit):
        data = {str(t): dict(endpoints=0, terminal_child=0, nonterminal_child=0)
                for t in (F(1, 1024), F(1, 128), F(1))}
        fibres, rows, complete = {}, [], set()
        for p, g in polys.items():
            if not (x//2 < p <= x):
                continue
            ts = prev.traces(g)
            val = sum(t / (j * 32**j) for j, t in enumerate(ts[:7], 1))
            check(val >= 0, "T7")
            label = ("endpoints" if p not in large else
                     "terminal_child" if large[p] not in large else "nonterminal_child")
            for t, counts in data.items():
                if val <= F(t):
                    counts[label] += 1
            if p in large and p % 6 == 5:
                rows.append(phi[p])
                check(len(g)-1 <= len(ts), 'census needs more traces')
                key = (len(g)-1, *ts[:len(g)-1])
                check(key not in complete, 'full trace collision')
                complete.add(key)
                fibres.setdefault((len(g)-1, *ts[:8]), []).append(phi[p])
        r = max(rank(difference(v, group[0]) for v in group[1:])
                for group in fibres.values())
        total = rank(rows)
        check(r < total <= len({u for v in rows for u in v}), "rank bounds")
        stats.append(dict(upper=x, both_signs=data, low_nonterminal=len(rows),
                          low_rank=total, low_max_fibre_rank_at_8=r,
                          low_max_degree=max(k[0] for k in complete)))
    return dict(through=limit, actual_trees=len(polys), windows=stats,
                residual_pairs=residuals(polys.copy()))


if __name__ == "__main__":
    print(json.dumps(dict(five=five_roots(), contrasts=contrasts(),
                          close_products=close_products(),
                          four_form_tests=four_forms(), census=windows()),
                     indent=2, sort_keys=True))
