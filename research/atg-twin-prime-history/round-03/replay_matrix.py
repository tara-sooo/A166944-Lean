"""Independent matrix replay for the seven cyclic contractions, in exact arithmetic.

Run python3 replay_matrix.py > matrices.json. All matrices use the same column
normalization as the preceding round. The larger examples use supplied trees.
"""

from fractions import Fraction as Q
from math import isqrt, lcm, prod
import json

from check_transfer import check, sieve

T = Q(1, 32)
ORDER = 7


def check_adjugate(root, diagonal, upper, intervals, k):
    """Compute the full adjugate by the characteristic polynomial recurrence."""
    n = len(diagonal)
    b = [[0] * n for _ in range(n)]
    for i in range(n):
        b[i][i] = diagonal[i] + (k - 1) * upper[i]
        if i + 1 < n:
            b[i][i+1] = 1
    for a, end, val in intervals:
        b[end][a] = val

    ident = [[int(i == j) for j in range(n)] for i in range(n)]
    r = ident
    for j in range(1, n + 1):
        y = [[sum(x * z for x, z in zip(row, col)) for col in zip(*r)] for row in b]
        tr = sum(y[i][i] for i in range(n))
        check(tr % j == 0, "trace recurrence")
        if j == n:
            det = (-1)**(n-1) * (tr // j)
            check(det >= root and (k != 1 or det == root), "actual determinant")
            check(all(y[i][l] == (tr // j) * ident[i][l]
                      for i in range(n) for l in range(n)), "adjugate identity")
            check(all(x != 0 for row in r for x in row), "full inverse support")
            if k == 1:
                check(all(x % root != 0 for row in r for x in row), "root units")
            return
        for i in range(n):
            y[i][i] -= tr // j
        r = y


def matrix_test(root, children):
    """Build A and D_+ on leaf occurrences and apply actual matrix powers."""
    diagonal, upper, intervals, lower = [], [], [], []
    sources = Q(0)

    def visit(p):
        nonlocal sources
        start = len(diagonal)
        e = 1 if p % 6 == 1 else -1
        row = children[p]
        if row:
            check(len(row) >= 2 and prod(row) + 2 * e == p, "genuine split")
            for q in row:
                visit(q)
            stop = len(diagonal)
            intervals.append((start, stop - 1, -2 * (-1)**(stop - start) * e))
        else:
            diagonal.append(p)
            upper.append(p if e == 1 else p + 2)
        d = len(diagonal) - start
        if e == -1 and d <= ORDER:
            lower.append(2 * T**d / prod(upper[start:]))
            if all(not children[q] and q % 6 == 1 for q in row):
                sources += Q(1, p + 2)

    visit(root)
    for k in (1, 2, 32):
        check_adjugate(root, diagonal, upper, intervals, k)
    n, den = len(diagonal), lcm(*upper)
    # Sparse triples of the integer matrix den * (I - A D_+^{-1}).
    edges = [(i, i, (u - diagonal[i]) * (den // u)) for i, u in enumerate(upper)]
    edges += [(i, i + 1, -(den // upper[i+1])) for i in range(n - 1)]
    edges += [(b, a, -s * (den // upper[a])) for a, b, s in intervals]
    power = [[int(i == j) for j in range(n)] for i in range(n)]
    traces = []
    for k in range(1, ORDER + 1):
        nxt = [[0] * n for _ in range(n)]
        for i, j, v in edges:
            for h in range(n):
                nxt[i][h] += v * power[j][h]
        power = nxt
        traces.append(Q(sum(power[i][i] for i in range(n)), den**k))
    readout = sum(T**k * tr / k for k, tr in enumerate(traces, 1))
    cost = sum(lower, Q(0))
    check(Q(4, 5) * cost <= readout <= Q(7, 6) * cost, "trace comparison")
    check(8 * T**ORDER * sources <= 5 * readout, "source charge")
    return {
        "degree": n, "mass": prod(upper), "source_cost": str(sources),
        "traces": list(map(str, traces)), "T7": str(readout),
    }


def main():
    limit = 100_000
    least = sieve(limit + 2)
    children = {}
    examples = {}
    for p in range(5, limit + 1):
        if least[p] != p:
            continue
        a = p - 2 if p % 6 == 1 else p + 2
        row = []
        if least[a] != a:
            while a > 1:
                row.append(least[a])
                a //= least[a]
        children[p] = row
        result = matrix_test(p, children)
        if p in (37, 47, 251, 853):
            examples[p] = result

    count = len(children)
    for degree in (7, 8):
        p = 7**degree - 2
        check(all(p % a for a in range(2, isqrt(p) + 1)), "example root prime")
        children[p] = [7] * degree
        result = examples[p] = matrix_test(p, children)
        check((result["T7"] == "0") == (degree == 8), "degree cutoff")
        check(result["traces"][:degree-1] == ["0"] * (degree-1), "early traces")
    print(json.dumps({"limit": limit, "prime_matrices": count, "examples": examples,
                      "adjugate_charts": [1, 2, 32]},
                     indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
