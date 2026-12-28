"""Exact rational tests for the square, shifted matrices and disjoint gaps."""
from fractions import Fraction as F
from itertools import combinations
from math import gcd, prod
from pathlib import Path
import json
import sys

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "round-07"))
from replay import by_trace, check, determinant, order, pencil, traces, upper


def invariant_orders(m):
    """Use all minors, stopping at the first identically vanishing size."""
    factors, last = [], 1
    for j in range(1, len(m)+1):
        sets = list(combinations(range(len(m)), j))
        g = 0
        for ii in sets:
            for jj in sets:
                g = gcd(g, determinant([[m[i][t] for t in jj] for i in ii]))
        if not g:
            break
        check(g % last == 0, "determinantal divisor")
        factors.append(g // last)
        last = g
    return {p: [order(s, p) for s in factors] for p in (2, 3)}


def greedy(zs, p):
    chosen, costs = [], []
    left = set(zs)
    check(all(z.denominator % p for z in left), "unit denominators")
    while left:
        cost, z = min((sum(order((x-z).numerator, p) for x in chosen), z)
                      for z in left)
        chosen.append(z)
        costs.append(cost)
        left.remove(z)
    return costs


def local_pivots(matrix, p):
    """Local Smith orders by always pivoting at a least valuation."""
    rows = [list(map(F, row)) for row in matrix]
    result = []
    while rows:
        pick = min(((order(x.numerator, p)-order(x.denominator, p), i, j)
                    for i, row in enumerate(rows) for j, x in enumerate(row) if x),
                   default=None)
        if pick is None:
            break
        e, i, j = pick
        result.append(e)
        pivot = rows.pop(i)
        lead = pivot.pop(j)
        for row in rows:
            k = row.pop(j)/lead
            if k:
                for a, v in enumerate(pivot):
                    row[a] -= k*v
    check(result == sorted(result), "Smith order")
    return result


def tensor(rows, shift):
    d = len(rows)-1
    matrix = [[(b+shift)**(d-j)*(c+shift)**j for j in range(d+1)] for b, c in rows]
    zs = {F(c+shift, b+shift) for b, c in rows}
    orders = invariant_orders(matrix)
    for p in (2, 3):
        check(orders[p] == greedy(zs, p) == local_pivots(matrix, p), "Smith orders")
        check(all(e >= j for j, e in enumerate(orders[p])), "contact")
    return dict(rank=len(zs), orders=orders)


def square(edges):
    """Group the four outside legs. Duplicate columns are dropped."""
    d = len(edges)-1
    matrix, labels = [], set()
    for b, c in edges:
        for p, q in edges:
            if len({b, c, p, q}) < 4 or (b+2)*(q+2) == (c+2)*(p+2):
                continue
            labels.add((F(c+2, b+2), F(q+2, p+2)))
            matrix.append([(b+2)**(2*d-i)*(c+2)**i * (p+2)**(2*d-j)*(q+2)**j
                           for i in range(2*d+1) for j in range(2*d+1)])
    bound = sorted(i+j for i in range(2*d+1) for j in range(2*d+1))[:len(labels)]
    data = dict(rows=len(matrix), rank=len(labels), lower=bound, orders={})
    for p in (2, 3):
        seq = local_pivots(matrix, p)
        check(len(seq) == len(labels), "grouped rank")
        check(all(a >= b for a, b in zip(seq, bound)), "bivariate bound")
        data["orders"][p] = seq
    return data


def spacing(points):
    """Exact additive version of the six-label bin argument."""
    edges = [(points[j]-points[i], {i, j})
             for i, j in combinations(range(len(points)), 2)]
    lengths = {z for z, _ in edges}
    candidates = [abs(x-y) for (x, a), (y, b) in combinations(edges, 2)
                  if x != y and a.isdisjoint(b)]
    d = min(candidates)
    check(all(sum(z <= x < z+d for x in lengths) <= 6 for z in lengths), "bin")
    check(d*len(lengths) <= 12*(points[-1]-points[0]), "spacing")


def row(i, j, degree):
    check(2**35 < i < j <= 2**36 and i % 30 == j % 30 == 23 and
          6*(j-i) <= i and (j-i) % 6 == 0, "row")
    for t in (i, j):
        check(len(pencil(t)[1]) == degree, "degree")
        check(by_trace(t) == tuple(2*F(2, 7)**k for k in range(1, degree)), "traces")
    check(traces(i)[-1] != traces(j)[-1], "last trace")
    return F(j+2, i+2)


def capped():
    """The true n=1 window with the additional cap tau=29/72."""
    a = 25*7**6
    us = [19081, 19429, 20899, 21019, 21061, 21193, 21319, 21493,
          21601, 22039, 22111, 22159]
    check(all(map(upper, us)), "terminal factors")
    roots = [a*u-2 for u in us]
    edges = list(combinations(roots, 2))
    zs = [row(i, j, 9) for i, j in edges]
    check(all(z.numerator**2 <= 2**29 for z in zs), "height")
    check(len(set(zs)) == len(edges) == 66, "distinct")
    disjoint = {(z, v) for (i, j), z in zip(edges, zs) for (p, q), v in zip(edges, zs)
                if len({i, j, p, q}) == 4 and z != v}
    left, right = [list(combinations(r, 2)) for r in (roots[:6], roots[6:])]
    check(len(disjoint) == 2970 and len(left) == len(right) == 15, "square counts")
    check(all((F(j+2, i+2), F(q+2, p+2)) in disjoint
              for i, j in left for p, q in right), "complete grid")
    return dict(roots=roots, labels=len(zs), ordered_pairs=len(disjoint),
                horizontal=len(left), vertical=len(right))


def main():
    lines = (HERE / "census.txt").read_text().splitlines()
    roots = []
    for line in lines:
        if line.startswith("root "):
            r, m, *terms = map(int, line.split()[1:])
            check(m == prod(terms) and r+2 == 25*m and all(map(upper, terms)), "product")
            roots.append(r)
    b, c, p, q = roots
    raw, shifted = b*q-c*p, (b+2)*(q+2)-(c+2)*(p+2)
    check((raw, shifted) == (15432750, -1518750), "wedges")
    check(raw**3 < 2**72, "finite scale")
    edges = list(combinations(sorted(roots), 2))
    repeated = [(25*a*a*1303-2, 25*a*a*1321-2) for a in (1033, 1051)]
    check(len({F(j+2, i+2) for i, j in repeated}) == 1, "repeat")
    for i, j in edges + repeated:
        row(i, j, 5)
    models = {}
    for key, rows in [("six", edges), ("repeat", edges[:4] + repeated)]:
        models[key] = dict(raw=tensor(rows, 0), shifted=tensor(rows, 2),
                           grouped=square(rows))
    check(models["repeat"]["raw"]["rank"] == 6 and
          models["repeat"]["shifted"]["rank"] == 5, "rank loss")
    tested = 0
    for size in range(4, 11):
        for cfg in combinations(range(1, 12), size-1):
            spacing((0,) + cfg)
            tested += 1
    return dict(signed_areas=[raw, shifted], repeated_rows=repeated,
                tensors=models, capped=capped(), spacing_tests=tested)


if __name__ == '__main__':
    print(json.dumps(main(), indent=2, sort_keys=True))
