"""All shifted rectangles in the n=1 window, for every cap below 2^15."""
from collections import Counter, defaultdict
from itertools import combinations
from math import gcd
import json

from incidence import B, Q, CAP, compatible, audit, label, transpose, upper, factors, prime, check

LIMIT = 2**15 - 1


def candidates():
    """All primitive balanced upper-product contacts. No bound on the degree is assumed."""
    palette = [p for p in range(7, LIMIT+1, 6) if upper(p)]
    groups = defaultdict(list)

    def visit(w, d, j):
        groups[d].append(w)
        for i in range(j, len(palette)):
            v = w*palette[i]
            if v > LIMIT:
                break
            visit(v, d+1, i)
    visit(1, 0, 0)
    return {(u, v) for g in groups.values() for u, v in combinations(sorted(g), 2)
            if Q*(v-u) < u and gcd(u, v) == 1}


def possible(labels):
    numer, denom = defaultdict(set), defaultdict(set)
    ordered = sorted(labels, key=lambda z: z[1])
    for z in ordered:
        for p in factors(z[0]):
            denom[p].add(z)
        for p in factors(z[1]):
            numer[p].add(z)
    for u, v in sorted(labels):
        pool = set()
        for a, b in ordered:
            if v*b > LIMIT:
                break
            pool.add((a, b))
        # Otherwise the extreme ratio needs a cancellation across the axes.
        for p in factors(u):
            pool.update(numer[p])
        for p in factors(v):
            pool.update(denom[p])
        for a, b in sorted(pool):
            if (a, b) <= (u, v) or Q*(v*b-u*a) >= u*a:
                continue
            if v*b > LIMIT*gcd(v*b, u*a) or max(v*a, u*b) > LIMIT*gcd(v*a, u*b):
                continue
            ws = sorted((u*a, u*b, v*a, v*b))
            check(gcd(*ws) == 1 and len(set(ws)) == 4, "primitive rectangle")
            yield ws


def height(ps):
    return max(label(p, q)[1] for p, q in combinations(ps, 2))


def main():
    labels = candidates()
    forms = list(possible(labels))
    found, inspected = [], 0
    for ws in forms:
        low = (B//2+2)//ws[0]
        start = low+1 + (25-(low+1)) % 30
        for g in range(start, (B+2)//ws[-1]+1, 30):
            inspected += 1
            ps = tuple(g*x-2 for x in ws)
            if not compatible(ps[0], ps[-1]):
                continue
            # A one-sided filter. Trial division is mandatory on every hit.
            if not all(pow(2, p-1, p) == 1 for p in ps) or not all(map(prime, ps)):
                continue
            h = audit(ps)['largest_numerator']
            check(h <= LIMIT and transpose(ps)[2]['separated'] == 2, "two directions")
            found.append(ps)
    check(len(set(found)) == len(found), "duplicate rectangle")

    def joint(ps):
        return all(compatible(a, b) and label(a, b) in labels for a, b in combinations(ps, 2))

    links = []
    for a, b in combinations(found, 2):
        ps = sorted(set(a+b))
        if joint(ps):
            links.append((a, b))
    triangle = sorted({p for pair in links for block in pair for p in block})
    active = set(b for pair in links for b in pair)
    check(len(active) == len(links) == 3 and len(triangle) == 6 and joint(triangle),
          "single compatibility triangle")
    check(len(found) == 230 and min(map(height, found)) == 5239, "first transition")
    check(min(found, key=lambda t: (height(t), t)) == (38204676053, 40479892493,
                                                      42019844813, 44522267333), "Lean minimum")
    check(sum(height(t) <= CAP for t in found) == 139, "intermediate cap")
    check(all(height(sorted(set(a+b))) == 29143 for a, b in links), "second transition")
    check(triangle == [39558124673, 42084519173, 42180762773, 42973214573,
                       45717715073, 45822267473], "Lean witness")
    repeats = Counter(label(p, q) for p, q in combinations(triangle, 2))
    print(json.dumps(dict(limit=LIMIT, possible_labels=len(labels), forms=len(forms),
                          multipliers_inspected=inspected, rectangles=len(found),
                          at_cap_23170=sum(height(t) <= CAP for t in found),
                          histogram=sorted(Counter(map(height, found)).items()),
                          first=min(found, key=lambda t: (height(t), t)), compatible_pairs=len(links), active=sorted(active),
                          six=triangle, **audit(triangle), counts=transpose(triangle),
                          repeated=sorted((z, m) for z, m in repeats.items() if m > 1)),
                     indent=2))


if __name__ == "__main__":
    main()
