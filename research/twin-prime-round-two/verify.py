"""Finite checks for the six-report synthesis. Run with Python 3.10+."""

from bisect import bisect_left, bisect_right
from collections import Counter
from fractions import Fraction
from functools import lru_cache
from itertools import combinations
import json
from math import isqrt, log, prod


SCALES = (4096, 16384, 65536)
EXPONENTS = ((3, 11), (3, 10), (8, 25))
LIMIT = 2 * max(SCALES) + 2


def factor_table(limit):
    least = list(range(limit + 1))
    for p in range(2, isqrt(limit) + 1):
        if least[p] == p:
            for multiple in range(p * p, limit + 1, p):
                if least[multiple] == multiple:
                    least[multiple] = p
    return least


LEAST = factor_table(LIMIT)
PRIMES = [p for p in range(2, LIMIT + 1) if LEAST[p] == p]


@lru_cache(maxsize=None)
def factors(n):
    output = []
    while n > 1:
        p = LEAST[n]
        output.append(p)
        n //= p
    return tuple(output)


def prime(n):
    return n > 1 and LEAST[n] == n


def update_log(coefficients, numerator, denominator, sign):
    for p in factors(numerator):
        coefficients[p] += sign
    for p in factors(denominator):
        coefficients[p] -= sign


@lru_cache(maxsize=None)
def check_divisor_identity(n, cut):
    # Logs are stored as integer coefficients of log p, never as floats.
    primes = factors(n)
    if len(set(primes)) < len(primes):
        assert not prime(n)
        return
    mu_n = (-1) ** len(primes)
    small, switched, direct = Counter(), Counter(), Counter()
    for k in range(len(primes) + 1):
        for subset in combinations(primes, k):
            d, mu_d = prod(subset), (-1) ** k
            if d <= cut:
                update_log(small, cut, d, mu_d)
            if d * cut < n:
                update_log(direct, n, d * cut, mu_n * mu_d)
            if d > cut:
                update_log(switched, d, cut, mu_d)
    assert direct == switched
    small.subtract(direct)
    assert small == (Counter({n: 1}) if prime(n) else Counter())


def triples_by_product(x, min_power):
    a, b = min_power
    large = [p for p in PRIMES if p**b > x**a]
    triples = 0
    for i, q in enumerate(large):
        if q**3 > 2*x + 2:
            break
        for j in range(i + 1, len(large)):
            r = large[j]
            if q*r*r > 2*x + 2:
                break
            lo = max(j + 1, bisect_right(large, (x + 2) // (q*r)))
            hi = bisect_right(large, (2*x + 2) // (q*r))
            triples += sum(prime(q*r*s - 2) for s in large[lo:hi])
    return triples


def check_interval(x, exponent):
    a, b = exponent
    types = Counter()
    odd_mass = signed_population = mixed_terms = 0
    twins = sum(prime(p + 2) for p in PRIMES[bisect_right(PRIMES, x):
                                              bisect_right(PRIMES, 2*x)])
    cut = 2 * isqrt(isqrt(x))
    for n in range(x + 1, 2*x + 1):
        primes = factors(n + 2)
        if primes[0]**b <= x**a or len(set(primes)) != len(primes):
            continue
        if len(primes) % 2:
            check_divisor_identity(n, cut)
            mixed_terms += 1
            odd_mass += prime(n)
        if prime(n):
            assert len(primes) <= 3
            types[len(primes)] += 1
            signed_population += (-1) ** len(primes)
    assert types[1] == twins
    assert types[3] == triples_by_product(x, exponent)
    assert 2 * odd_mass == sum(types.values()) - signed_population
    assert odd_mass == twins + types[3]
    return {"X": x, "alpha": f"{a}/{b}", "T": twins, "B2": types[2],
            "B3": types[3], "H": odd_mass, "mixed_support": mixed_terms,
            "finite_cut": cut}


def constants():
    a = Fraction(3, 11)
    end = Fraction(1, 3)
    width = (end - a) / 100
    upper = Fraction(0)
    for i in range(100):
        t = a + i*width
        w = (1 - 3*t) / (1 - t)
        # Positive decreasing integrand; upper-bound log by its atanh series.
        upper += width * 2*(w + w**3 / (3*(1-w*w))) / (t*(1-t))
    inherited_margin = Fraction(7, 22) - 4*upper
    assert inherited_margin > Fraction(1019, 100000)
    assert inherited_margin - Fraction(4, 727) > Fraction(468, 100000)
    alpha = Fraction(8, 25)
    cap = 3*(end-alpha)**2 / alpha**3
    assert cap == Fraction(25, 1536)
    def numeric_j3(t0):
        steps = 10000
        h = (1/3 - t0) / steps
        total = 0.0
        for i in range(steps):
            t = t0 + (i + 0.5)*h
            total += log((1-2*t)/t) / (t*(1-t))
        return total*h
    return {"cube_root_cap_rational": str(cap),
            "alpha_3_11_chen_lower_bound_exceeds": "0.01019",
            "alpha_273_1000_chen_lower_bound_exceeds": "0.00468",
            "four_J3_midpoint_approx": {
                f"{p}/{q}": round(4*numeric_j3(p/q), 9) for p, q in EXPONENTS}}


def physical_controls(q, kappa):
    w = PRIMES[bisect_left(PRIMES, q) - 1]
    x = q*q - 7
    t = isqrt(x) // kappa
    assert t <= w and x + 1 <= LIMIT
    low = high = removed = incidences = 0
    for center in range(6, x + 1, 6):
        left, right = LEAST[center-1], LEAST[center+1]
        if min(left, right) <= t:
            continue
        low += 1
        if min(left, right) > w:
            assert prime(center-1) and prime(center+1)
            high += 1
        else:
            removed += 1
        incidences += int(left <= w) + int(right <= w)
    assert low - high == removed <= incidences
    return {"q": q, "w": w, "t": t, "rough_at_t": low,
            "rough_at_w": high, "loss": removed, "side_incidences": incidences}


if __name__ == "__main__":
    result = {"arithmetic": [check_interval(x, e) for x in SCALES for e in EXPONENTS],
              "coefficients": constants(),
              "physical_prefix": [physical_controls(q, 3) for q in (101, 251)]}
    print(json.dumps(result, ensure_ascii=False, indent=2))
