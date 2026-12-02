"""Exact finite identities for round three. Run with Python 3.10 or newer."""

from array import array
from fractions import Fraction as F
from itertools import combinations
import json
from math import gcd, isqrt, lcm, log, prod
from pathlib import Path


def smallest_factors(limit):
    table = array("I", range(limit + 1))
    for p in range(2, isqrt(limit) + 1):
        if table[p] == p:
            for m in range(p * p, limit + 1, p):
                if table[m] == m:
                    table[m] = p
    return table


def factor(n, table):
    powers = {}
    while n > 1:
        p = table[n]
        n //= p
        powers[p] = powers.get(p, 0) + 1
    return powers


def mobius_divisors(primes):
    return [(prod(part), (-1) ** size)
            for size in range(len(primes) + 1)
            for part in combinations(primes, size)]


def mobius_product(terms):
    # exp(sum mu(d)*log(value)) in the positive rationals, exactly.
    result = F(1)
    for value, sign in terms:
        result *= F(value) ** sign
    return result


def inspect_interval(X, table):
    D = isqrt(X) // 2
    u = isqrt(isqrt(X))
    v = isqrt(u)
    counts = dict.fromkeys(("vaughan", "bridge", "two_tags", "least_factor",
                            "prime_right", "twin", "small_composite",
                            "rough_semiprime", "squareful_right_prime"), 0)
    types = [0, 0, 0, 0]
    twice_mixed = 0
    for n in range(X + 1, 2 * X + 1):
        powers = factor(n, table)
        ds = mobius_divisors(tuple(powers))
        squarefree = all(e == 1 for e in powers.values())
        prime = table[n] == n
        lam = next(iter(powers)) if len(powers) == 1 else 1
        P = n if prime else 1
        A = mobius_product((F(D, d), s) for d, s in ds if d <= D) if squarefree else F(1)
        G = mobius_product((F(d, D), s) for d, s in ds if d > D) if squarefree else F(1)
        assert A == P * G

        i1 = mobius_product((n // d, s) for d, s in ds if d <= u)
        i2, ii = F(1), F(1)
        for p, e in powers.items():
            for j in range(1, e + 1):
                c = p ** j
                for d, sign in ds:
                    if n % (c * d):
                        continue
                    if c <= v and d <= u:
                        i2 *= F(p) ** -sign
                    if c > v and d > u:
                        ii *= F(p) ** sign
        assert i1 * i2 * ii == lam
        assert ii * G == A * F(lam, P) / (i1 * i2)
        counts["vaughan"] += 1
        counts["bridge"] += 1

        if squarefree and not prime:
            q, r, *rest = powers
            least = mobius_product(
                (min(q, max(F(1), F(D, d))), sign)
                for d, sign in mobius_divisors((r, *rest)))
            assert least == A
            counts["least_factor"] += 1
            # Exponentiated length of [0,log q] intersect [log(D/d)-log r,log(D/d)].
            tent = mobius_product(
                (max(F(1), min(q, F(D, d)) / max(F(1), F(D, d * r))), s)
                for d, s in mobius_divisors(tuple(rest)))
            assert tent == G
            counts["two_tags"] += 1

        if table[n + 2] == n + 2:
            counts["prime_right"] += 1
            if prime:
                assert A == D
                counts["twin"] += 1
            elif not squarefree:
                assert A == 1
                counts["squareful_right_prime"] += 1
            elif table[n] ** 7 <= X ** 3:
                counts["small_composite"] += 1
            else:
                assert len(powers) == 2 and A == min(table[n], D)
                counts["rough_semiprime"] += 1

        if prime and table[n + 2] ** 11 > X ** 3:
            neighbor = factor(n + 2, table)
            if all(e == 1 for e in neighbor.values()):
                k = len(neighbor)
                assert 1 <= k <= 3
                types[k] += 1
                twice_mixed += 2 * ((-1) ** k) - 1
    assert counts["prime_right"] == sum(counts[k] for k in
        ("twin", "small_composite", "rough_semiprime", "squareful_right_prime"))
    assert 4 * types[1] == sum(types) - twice_mixed - 4 * types[3]
    return {"X": X, "D": D, "vaughan_cutoffs": [u, v], **counts,
            "A_types": types[1:], "twice_mixed": twice_mixed}


def check_rough_box(X, table):
    def in_q(q):
        return (5*q)**8 > 6**8 * X**3 and (4*q)**8 <= 5**8 * X**3

    def in_r(r):
        return r**8 > X**5 and (5*r)**8 <= 6**8 * X**5

    # Loose upper bounds affect iteration only. All membership tests are exact.
    qs = [q for q in range(2, 2 * isqrt(X) + 2) if table[q] == q and in_q(q)]
    rs = [r for r in range(2, 2 * isqrt(X) * isqrt(isqrt(X)) + 3)
          if table[r] == r and in_r(r)]
    w = 1
    while (w + 1)**10 <= X**3:
        w += 1
    products = {q * r - 1 for q in qs for r in rs if table[q*r-2] > w}
    assert all(X < x < 2*X and x % 6 == 0 for x in products)
    direct = set()
    for x in range((X // 6 + 1)*6, 2*X + 1, 6):
        m = x + 1
        q = table[m]
        r = m // q
        if in_q(q) and in_r(r) and table[r] == r and table[x-1] > w:
            direct.add(x)
    assert direct == products and products
    first = next(x for x in range(6, min(products) + 1, 6)
                 if min(table[x-1], table[x+1]) > w)
    return {"X": X, "w": w, "q_count": len(qs), "r_count": len(rs),
            "composite_witnesses": len(products), "first_box_center": min(products),
            "first_rough_center": first}


def simpson(f, a, b, n=1024):
    step = (b-a)/n
    return step/3 * (f(a) + f(b) + sum((2 if j % 2 == 0 else 4) * f(a+j*step)
                                        for j in range(1, n)))


def numerical_checks():
    def j3(a):
        return simpson(lambda t: log((1-2*t)/t)/(t*(1-t)), a, 1/3)

    j2 = log(8/3)
    j = j3(3/11)
    a0 = 3.5 * log(23/21)
    b3 = .251515062067  # C1 quadrature, displayed precision only
    return {"E_half_level_threshold": 1 - 4*log(8/7),
            "J3_3_over_11": j, "K_factor_density_benchmark": j2-1-j,
            "K_separate_bound": a0-2*b3, "mixed_threshold": a0/2-2*b3,
            "mixed_Type_I_coefficient": j2/2-1.5*(1+j),
            "J3_8_over_25": j3(8/25)}


def check_fixed_factor(table):
    def phi(n):
        return prod((p-1)*p**(e-1) for p, e in factor(n, table).items())

    checks = 0
    for t in (3, 5, 15, 21, 35):
        for k in (1, 3, 5, 7, 11, 15):
            m = lcm(t, k*k)
            for d in range(1, 160, 2):
                powers = factor(d, table)
                if any(e > 1 for e in powers.values()):
                    continue
                lhs = F(phi(m)*(-1)**len(powers), phi(lcm(d, m)))
                rhs = prod(F(-1) if m % p == 0 else F(-1, p-1) for p in powers)
                assert lhs == rhs
                checks += 1
    for n in range(3, 5000, 2):
        marked = sum(-sign for t, sign in mobius_divisors((3, 5, 7, 11))
                     if t > 1 and n % t == 0)
        assert marked == (gcd(n, 3*5*7*11) > 1)
    return {"odd_modulus_coefficients": checks, "small_factor_unions": 2499}


if __name__ == "__main__":
    table = smallest_factors(2 * (2**20) + 2)
    output = {"intervals": [inspect_interval(X, table) for X in (1024, 4096, 16384)],
              "rough_boxes": [check_rough_box(X, table) for X in (2**16, 2**20)],
              "fixed_factor": check_fixed_factor(table),
              "approximate_constants": numerical_checks()}
    Path(__file__).with_name("verification.json").write_text(
        json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
