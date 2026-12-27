"""Finite checks of actual histories, cyclic traces, and two-lift forms.

Standard library, Python 3.10+. Run python3 replay.py > replay.json.
All polynomial and matrix checks are exact. Counts do not estimate a limiting slope.
"""

from fractions import Fraction
from math import isqrt, lcm, prod
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "round-03"))
from check_transfer import check, sieve  # noqa: E402

R = 7**8
STAR = R - 2
P = R * 181 - 2
Q = STAR * 181 + 2
LIMIT = 2**20
D = 8


def multiply(f, g):
    # Retain the whole polynomial, including terms after the trace cutoff.
    out = [0] * (len(f) + len(g) - 1)
    for i, x in enumerate(f):
        for j, y in enumerate(g):
            out[i+j] += x*y
    return out


def traces(f):
    """Newton recursion for f(t)/f(0) = det(I - tH)."""
    t = [Fraction(0)]
    c = f + [0] * D
    for j in range(1, D+1):
        t.append((-j * c[j] - sum(c[j-i] * t[i] for i in range(1, j))) *
                 Fraction(1, c[0]))
    return t[1:]


def from_matrix(root, children):
    """Build the actual laminar matrix and multiply after clearing columns."""
    diag, upper, closure = [], [], []

    def visit(p):
        start = len(diag)
        sign = 1 if p % 6 == 1 else -1
        if not children[p]:
            diag.append(p)
            upper.append(p if sign == 1 else p + 2)
            return
        for q in children[p]:
            visit(q)
        n = len(diag)
        closure.append((n-1, start, -2 * (-1)**(n-start) * sign))

    visit(root)
    n, den = len(diag), lcm(*upper)
    # Nonzero entries of den * (I - A D_+^{-1}), including signed closures.
    entries = [(i, i, (u - diag[i]) * (den // u)) for i, u in enumerate(upper)]
    entries += [(i, i+1, -(den // upper[i+1])) for i in range(n-1)]
    entries += [(b, a, -v * (den // upper[a])) for b, a, v in closure]
    power = [[int(i == j) for j in range(n)] for i in range(n)]
    result = []
    for j in range(1, D+1):
        out = [[0]*n for _ in range(n)]
        for i, k, v in entries:
            for l, w in enumerate(power[k]):
                out[i][l] += v*w
        power = out
        result.append(Fraction(sum(out[i][i] for i in range(n)), den**j))
    return result, upper


def census():
    least = sieve(LIMIT + 2)
    children, poly = {}, {}
    bins = {2**j: dict(primes=0, endpoints=0, composite_zero=0, divisible_7=0,
                       divisible_49=0, divisible_343=0) for j in (14, 17, 20)}
    for p in [p for p in range(5, LIMIT+1) if least[p] == p] + [STAR, P, Q]:
        sign = 1 if p % 6 == 1 else -1
        m = p - 2*sign
        if p > LIMIT:
            check(all(p % t for t in range(2, isqrt(p)+1)), "large example prime")
            row = {STAR: [7]*8, P: [7]*8 + [181], Q: [STAR, 181]}[p]
        else:
            row = []
            if least[m] != m:
                a = m
                while a > 1:
                    row.append(least[a])
                    a //= least[a]
        children[p] = row
        if row:
            check(len(row) >= 2 and prod(row) == m and max(row) < p, "split")
            g = [1]
            for q in row:
                g = multiply(g, poly[q])
            g[-1] += 2 * sign
        else:
            g = [p, 0] if sign == 1 else [p+2, -2]
        poly[p] = g
        check(sum(g) == p, "physical evaluation")
        ts = traces(g)
        val = sum(t / (i * 32**i) for i, t in enumerate(ts[:7], 1))
        check(val >= 0, "negative T7")
        if p <= 4096 or p in (STAR, P, Q) or len(g) >= 9:
            check(ts == from_matrix(p, children)[0], "trace mismatch")
        if row and len(g) >= 9:
            total = [sum(col) for col in zip(*(traces(poly[q]) for q in row))]
            stop = min(8, len(g) - 2)
            check(ts[:stop] == total[:stop], "pre-closure trace mismatch")
        for x, stats in bins.items():
            if x//2 < p <= x:
                stats["primes"] += 1
                stats["endpoints"] += int(not row)
                stats["composite_zero"] += int(bool(row) and val == 0)
                for r in (7, 49, 343):
                    stats[f"divisible_{r}"] += int(m % r == 0 and bool(row))

    tp, lp = from_matrix(P, children)
    tq, lq = from_matrix(Q, children)
    check(lp == lq == [7]*8 + [181], "leaf mismatch")
    check(tp[:7] == tq[:7] == [0]*7, "nonzero earlier trace")
    check(tq[7] - tp[7] == Fraction(16, R), "eighth trace gap")
    check(poly[P] == [181*R] + [0]*8 + [-2], "first pencil")
    check(poly[Q] == [181*R] + [0]*7 + [-362, 2], "second pencil")
    return {
        "through": LIMIT, "trees_through_limit": len(children)-3, "dyadic": bins,
        "common_leaves": lp, "p": P, "q": Q,
        "p_coefficients": poly[P], "q_coefficients": poly[Q],
        "p_traces": list(map(str, tp)), "q_traces": list(map(str, tq)),
    }


def forms():
    checks = 0
    for a in range(5, 64, 2):
        for s in (-1, 1):
            for u in (-1, 1):
                for b in range(1, 128, 2):
                    for c in range(1, 128, 2):
                        check(b*(a*s+u) != c*(a*s), "odd collision")
                        checks += 1
    check(7*(7+1) == 8*7, "even control")
    return checks


if __name__ == "__main__":
    print(json.dumps({"odd_cross_checks": forms(), "prime_data": census()},
                     indent=2, sort_keys=True))
