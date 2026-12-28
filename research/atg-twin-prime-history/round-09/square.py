"""Finite checks for the central tags and the average in (16)."""
from collections import defaultdict, Counter
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import gcd, prod
from pathlib import Path
import json

from incidence import audit, check, disjoint, label, Q


def bezout(a, b):
    if b == 0:
        return a, 1, 0
    g, u, v = bezout(b, a % b)
    return g, v, u-(a//b)*v


def compress(coeffs):
    z, vec = 0, []
    for x in coeffs:
        z, a, b = bezout(z, x)
        vec = [a*i for i in vec] + [b]
    check(z == gcd(*coeffs) == sum(a*b for a, b in zip(vec, coeffs)), "central projection")
    check(all(z*(x//z) == x for x in coeffs), "central inclusion")
    return z


def central_plan(E, words):
    """Cover one joint type by vertical permutations, fixing every horizontal word."""
    row, col = sorted(set(x for x, _ in E)), sorted(set(y for _, y in E))
    check(len({sum(x == r for x, _ in E) for r in row}) == 1, "uniform degree")
    image = Counter()
    keep = set()
    for l in range(len(col)):
        perm = dict(zip(col, col[l:]+col[:l]))
        for x, y in E:
            key = (x, perm[y])
            if key not in keep:
                keep.add(key)
                image[x, x, perm[y], perm[y], key] += 1
    check(image == Counter((x, x, y, y, (x, y)) for x in row for y in col), "one-axis map")
    check(len(E) == len(words), "type cardinality")


def main():
    ps = json.loads(Path(__file__).with_name("rectangles.json").read_text())["six"]
    audit(ps)
    rows = defaultdict(list)
    for a, b in combinations(ps, 2):
        rows[label(a, b)].append((a, b))
    zs = sorted(z for z, es in rows.items() if len(es) > 1)
    m = len(zs)
    check(m == 4 and max(u for u, v in zs) > 100*min(u for u, v in zs), "several bands")
    E = [(i, j) for i in range(m) for j in range(m) if i != j]
    tags = {(i, j): [(a, b) for a in rows[zs[i]] for b in rows[zs[j]] if disjoint(a, b)]
            for i, j in E}
    check(all(tags.values()), "full off-diagonal")
    def g(e):
        return gcd(e[0]+2, e[1]+2)
    ds = {e: compress([g(a)*g(b) for a, b in pairs]) for e, pairs in tags.items()}
    check(len(set(ds.values())) > 1, "unequal weights")
    R = [prod(abs(u*d-v*c) for c, d in zs if (u, v) != (c, d)) for u, v in zs]
    gaps = [abs(F(zs[i][1], zs[i][0])-F(zs[j][1], zs[j][0])) for i, j in E]
    check(max(gaps) <= F(1, Q), "archimedean span")
    degrees = [m-1, len(ps)*(len(ps)-1)//2-1]
    for D in degrees:
        ratios = []
        for (i, j), pairs in tags.items():
            a = compress([(g(x)*g(y))**(2*D)*R[i]*R[j] for x, y in pairs])
            check(a == ds[i, j]**(2*D)*R[i]*R[j], "gcd commutes with axis weights")
            x = (ds[i, j]*zs[i][0]*zs[j][0])**(2*D)
            ratios.append(F(a, x))
        # Product form of the average logarithm over ordered edges.
        check(prod(ratios)*prod(u for u, v in zs)**(4*(m-1)*(D-m+1))
              == prod(gaps)**(2*(m-1)), "denominator cancellation")
        check(prod(ratios)*Q**(2*(m-1)*len(E)) <= 1, "slack")
    # All joint types of length three on this actual pattern.
    types = defaultdict(list)
    for word in product(E, repeat=3):
        types[tuple(sorted(word))].append(word)
    perms = list(permutations(range(m)))
    for kind, words in types.items():
        central_plan({tuple(zip(*w)) for w in words}, words)
        counts = Counter((p[i], p[j]) for p in perms for i, j in kind)
        check(all(counts[e]*len(E) == len(kind)*len(perms) for e in E), "orbit marginals")
    # Sharing one pivot gives a different mask.
    triples = {(label(a, b), label(a, c)) for a, b, c in combinations(ps, 3)}
    check(len(triples) == 19, "pivot mask")
    print(json.dumps(dict(labels=zs, edge_count=len(E), tags=sum(map(len, tags.values())),
                          gcds=[ds[e] for e in E], degrees=degrees, types=len(types),
                          permutations=len(perms), pivot_cells=len(triples)), indent=2))


if __name__ == "__main__":
    main()
