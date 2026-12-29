"""Exact R55 variance gaps. Python standard library, no fitted parameters."""
from array import array
from fractions import Fraction
from math import isqrt
import json

LIMIT = 1 << 22
LABELS = ("visit23", "pair7", "leaves")


def check(ok, msg):
    if not ok:
        raise ArithmeticError(msg)


def tables(bound):
    # The smallest divisor is used only at integers up to bound + 2.
    divisor = array("I", [0]) * (bound + 3)
    for p in range(2, isqrt(bound+2)+1):
        if not divisor[p]:
            for n in range(p*p, bound+3, p):
                if not divisor[n]:
                    divisor[n] = p
    values = [bytearray(bound+1) for _ in LABELS]
    for n in range(5, bound+1, 2):
        if n % 3 == 0:
            continue
        composite = bool(divisor[n])
        d = n if composite else n + (2 if n % 6 == 5 else -2)
        a = divisor[d]
        if not a:
            # The two signs of a terminal pair go to the same upper label.
            values[1][n] = int(max(n, d) == 7)
            values[2][n] = 1
            continue
        b = d // a
        check(5 <= a <= b < n, "proper split")
        for v in values:
            v[n] = v[a] + v[b]
        values[0][n] += int(n == 23)
    return divisor, values


def direct(n):
    # Independent trial-division computation for all 6-units through 8192.
    def factors(x):
        p = 2
        while p*p <= x:
            while x % p == 0:
                yield p
                x //= p
            p += 1
        if x > 1:
            yield x

    def forest(x):
        visit = 0
        ends = []
        for p in factors(x):
            visit += int(p == 23)
            d = p + (2 if p % 6 == 5 else -2)
            if list(factors(d)) == [d]:
                ends.append(max(p, d))
            else:
                sub, leaves = forest(d)
                visit += sub
                ends.extend(leaves)
        return visit, ends

    count, leaves = forest(n)
    return [count, leaves.count(7), len(leaves)]


def summarise(n, s, q, m, t, r):
    vp = Fraction(n*q-s*s, n*n)
    va = Fraction(m*r-t*t, m*m)
    gap = vp-va
    score = None
    if s:
        score = Fraction(n, 2)*gap / Fraction(s, n)**2
        num = n*(m*m*(n*q-s*s)-n*n*(m*r-t*t))
        den = 2*m*m*s*s
        check(score == Fraction(num, den), "cleared gap")
    return dict(prime_sum=s, prime_square_sum=q, unit_sum=t, unit_square_sum=r,
                gap=str(gap), estimate=None if score is None else str(score))


def dyad(x, divisor, values):
    n = m = e = twins = 0
    ps, pq, us, uq = ([0]*len(LABELS) for _ in range(4))
    pp = [[0]*len(LABELS) for _ in LABELS]
    ap = [[0]*len(LABELS) for _ in LABELS]
    for i in range(x+1, 2*x+1, 2):
        if i % 3 == 0:
            continue
        m += 1
        is_prime = not divisor[i]
        if is_prime:
            n += 1
            twins += int(not divisor[i+2])
            d = i+(2 if i % 6 == 5 else -2)
            e += int(not divisor[d])
        for j, v in enumerate(values):
            z = v[i]
            for k in range(j):
                prod = z * values[k][i]
                ap[j][k] += prod
                if is_prime:
                    pp[j][k] += prod
            us[j] += z
            uq[j] += z*z
            if is_prime:
                ps[j] += z
                pq[j] += z*z
    check(abs(e-2*twins) <= 2, "edge crossing")
    scores = {label: summarise(n, ps[j], pq[j], m, us[j], uq[j])
              for j, label in enumerate(LABELS)}
    delta = [[Fraction() for _ in LABELS] for _ in LABELS]
    for j, key in enumerate(LABELS):
        delta[j][j] = Fraction(scores[key]["gap"])
        for k in range(j):
            gap = (Fraction(n*pp[j][k]-ps[j]*ps[k], n*n)
                   - Fraction(m*ap[j][k]-us[j]*us[k], m*m))
            delta[j][k] = delta[k][j] = gap
    # Least squares projection of the signed covariance difference onto
    # the direction of the observed mean vector, with no coordinate tuning.
    norm = sum(s*s for s in ps)
    numerator = sum(ps[j]*ps[k]*v for j, row in enumerate(delta)
                    for k, v in enumerate(row))
    projection_score = Fraction(n**3, 2*norm**2)*numerator
    residual = sum((v-Fraction(numerator*ps[j]*ps[k], norm**2))**2
                   for j, row in enumerate(delta) for k, v in enumerate(row))
    full = sum(v*v for row in delta for v in row)
    check(residual + numerator**2/norm**2 == full, "orthogonal projection")
    matrix = dict(order=LABELS, gap=[[str(z) for z in row] for row in delta],
                  projected_estimate=str(projection_score),
                  residual_squared=str(residual), norm_squared=str(full))
    return dict(X=x, prime_count=n, unit_count=m, twin_starts=twins, endpoints=e,
                observables=scores, matrix=matrix)


def main():
    divisor, values = tables(LIMIT)
    for n in range(5, 8193, 2):
        if n % 3:
            check([v[n] for v in values] == direct(n), "trial division mismatch")
    rows = [dyad(2**j, divisor, values) for j in range(4, LIMIT.bit_length()-1)]
    check(rows[0]["observables"]["visit23"]["estimate"] == "95/72", "positive")
    check(rows[1]["observables"]["visit23"]["estimate"] is None, "zero mean")
    check(rows[2]["observables"]["visit23"]["estimate"] == "-1547/121", "negative")
    check(rows[2]["twin_starts"] == 3 and rows[-1]["X"]*2 == LIMIT, "range")
    print(json.dumps(rows, indent=2))


if __name__ == "__main__":
    main()
