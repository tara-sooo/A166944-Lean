"""Exact shape counts and disjoint repeats on the Round 08 family."""
from collections import Counter, defaultdict
from itertools import combinations, combinations_with_replacement, product
from math import comb, gcd, prod, isqrt
from pathlib import Path
import json
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'round-07'))
from replay import upper, prime, by_trace, check, factors

B, Q = 2**36, 6
# floor(B^(29/72))
CAP = isqrt(2**29)


def primitive(t):
    g = gcd(*t)
    return tuple(v//g for v in t)


def label(p, q):
    return primitive((p+2, q+2))


def disjoint(t, u):
    return not set(t).intersection(u)


def compatible(p, q):
    return p < q and (q-p) % Q == 0 and Q*(q-p) <= p


def layers(t):
    # Weight carried on each nonempty proper subset of positions.
    w = defaultdict(lambda: 1)
    fac = [Counter(factors(x)) for x in t]
    for p in set().union(*fac):
        for l in range(1, max(d[p] for d in fac)+1):
            a = tuple(i for i, d in enumerate(fac) if d[p] >= l)
            check(0 < len(a) < len(t), "primitive layer")
            w[a] *= p
    for i, x in enumerate(t):
        check(x == prod(v for a, v in w.items() if i in a), "recover component")
    h = []
    for i, j in combinations(range(len(t)), 2):
        a, b = primitive((t[i], t[j]))
        h.extend([a, b])
        check(a == prod(v for k, v in w.items() if i in k and j not in k), "numerator")
    s = len(t)
    check(prod(h) == prod(v**(len(a)*(s-len(a))) for a, v in w.items()), "layer identity")
    check(prod(w.values()) <= max(h)**s, "layer bound")


def transpose(ps):
    """Enumerate both sides independently, including split and overlapping copies."""
    edges = defaultdict(list)
    for a, b in combinations(ps, 2):
        edges[label(a, b)].append((a, b))
    counts = {}
    for s in range(2, len(ps)+1):
        rows = defaultdict(list)
        for t in combinations(ps, s):
            shape = primitive(tuple(x+2 for x in t))
            layers(shape)
            rows[shape].append(t)
        ordinary = sum(comb(len(t), 2) for t in rows.values())
        match = sum(disjoint(a, b) for t in rows.values() for a, b in combinations(t, 2))
        check(ordinary == sum(comb(len(t), s) for t in edges.values()), "energy")
        check(match == sum(len(set(sum(c, ()))) == 2*s for t in edges.values()
                           for c in combinations(t, s)), "matchings")
        if ordinary:
            counts[s] = dict(shapes=len(rows), collisions=ordinary, separated=match)
    return counts


def audit(ps):
    check(len(ps) == len(set(ps)), "distinct roots")
    check(all(B//2 < p <= B and p % 30 == 23 and prime(p) and not prime(p+2)
              for p in ps), "actual roots")
    check(len(set(map(by_trace, ps))) == 1, "all but last traces")
    check(all(compatible(a, b) for a, b in combinations(ps, 2)), "all contacts")
    return dict(degree=len(by_trace(ps[0]))+1,
                largest_numerator=max(label(a, b)[1] for a, b in combinations(ps, 2)))


def witness(A, xs, ys):
    check(all(map(upper, xs+ys)), "upper primes")
    rows = [[A*x*y-2 for x in xs] for y in ys]
    ps = sorted(sum(rows, []))
    check(all(primitive(tuple(p+2 for p in row)) == xs for row in rows), "shape")
    return dict(A=A, rows=rows, **audit(ps), counts=transpose(ps))


def family():
    sieve = bytearray([1])*(isqrt(B)+1)
    sieve[:2] = bytes(2)
    for i in range(2, isqrt(len(sieve)-1)+1):
        if sieve[i]:
            sieve[i*i::i] = bytes(len(sieve[i*i::i]))
    primes = [p for p, hit in enumerate(sieve) if hit]
    palette = [p for p in primes if p >= 7 and sieve[p-2]][:102]
    check(len(palette) == 102 and palette[-1] == 3931, "palette")
    ps = {}
    for t in combinations_with_replacement(palette, 3):
        p = 25*prod(t)-2
        # Fermat can only reject. Trial division certifies every retained prime.
        if B//2 < p <= B and pow(2, p-1, p) == 1 and all(p % q for q in primes):
            ps[p] = set(t)
    return dict(sorted(ps.items()))


def best(edges):
    """For each ratio and each possible minimum, match paths from left to right."""
    champion = []
    for es in edges.values():
        if len(es) <= len(champion):
            continue
        es.sort()
        for i, (lo, _) in enumerate(es):
            if len(es)-i <= len(champion):
                break
            matching, seen = [], set()
            for a, b in es[i:]:
                if not compatible(lo, b):
                    break
                if a not in seen:
                    matching.append((a, b))
                    seen.add(b)
            if len(matching) > len(champion):
                champion = matching
    return champion


def census():
    roots = family()
    check(len(roots) == 3071, "Round 08 roots")
    groups = defaultdict(list)
    edges = defaultdict(list)
    total = 0
    for a, b in combinations(roots, 2):
        if compatible(a, b):
            total += 1
    # An edge with disjoint factor sets determines both endpoints from its ratio.
    for p, ts in roots.items():
        for f in sorted(ts):
            groups[f].append(p)
    for f, block in groups.items():
        for p, q in combinations(block, 2):
            if compatible(p, q) and f == min(roots[p] & roots[q]):
                edges[label(p, q)].append((p, q))
    distinct = total-sum(len(es)-1 for es in edges.values())
    largest = max(map(len, edges.values()))
    check((total, distinct, largest) == (1876356, 1843454, 26), "Round 08 edge statistics")
    win = best(edges)
    lo, hi = map(tuple, zip(*win))
    first, second = (primitive(tuple(p+2 for p in row)) for row in (lo, hi))
    check(first == second and disjoint(lo, hi), "winning shape")
    layers(first)
    return dict(roots=len(roots), all_rows=total, distinct_labels=distinct,
                max_window_frequency=largest, disjoint_repeat_size=len(win),
                first=lo, second=hi, shape=first, multiplier=label(*win[0]),
                **audit(sorted(lo+hi)))


def checks():
    # Nonprime, overlapping and nested-factor controls for both formulas.
    tests = 0
    for s in range(2, 9):
        for t in combinations(range(3, 12), s):
            transpose(t)
            tests += 1
    toy = transpose([3, 8, 18, 38, 78, 158])
    check(toy[3]['collisions'] > toy[3]['separated'] > 0, "overlap control")
    for s in range(2, 6):
        for k in product(range(4), repeat=s):
            layers(primitive(tuple(2**x*3**(3-x) for x in k)))
    four = witness(2435125, (103, 109), (139, 151))
    six = witness(304645, (619, 643, 661), (229, 241))
    check(four["largest_numerator"] <= CAP < six["largest_numerator"], "cap distinction")
    return dict(cap=CAP, four=four, six=six, overlap=toy, subsets=tests, uncapped=census())


if __name__ == '__main__':
    print(json.dumps(checks(), indent=2))
