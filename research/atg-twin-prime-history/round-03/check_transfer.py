"""Integer certificate for the signed one-child transfer. Standard library only.

The published Brun bound is an input. No float, primality oracle, or assumption
about the absence of twins past the sieve limit enters the certificate.
Run python3 check_transfer.py > results.json from this directory.
"""

from fractions import Fraction
from hashlib import sha256
import json
from math import factorial, gcd, isqrt, prod

M = 5 * 7 * 11 * 13
CUT = 250_000
UNITS = tuple(z for z in range(M) if gcd(z, M) == 1)


def check(ok, message):
    if not ok:
        raise ArithmeticError(message)


def sieve(limit):
    """Least prime factor table, with 0 and 1 left unchanged."""
    least = list(range(limit + 1))
    for p in range(2, isqrt(limit) + 1):
        if least[p] == p:
            for n in range(p * p, limit + 1, p):
                if least[n] == n:
                    least[n] = p
    return least


def ceil_div(n, d):
    return (n + d - 1) // d


def exp_upper(x):
    check(0 < x < 3, "Taylor domain")
    poly = sum(x**j / factorial(j) for j in range(13))
    return poly + (x**13 / factorial(13)) / (1 - x / 14)


def tail_bound(small):
    # Platt--Trudgian, arXiv:1803.01925, Theorem 1. Subtract (3,5)
    # separately. Floor *each* known reciprocal before subtracting.
    scale = 10**14
    known = scale // 3 + scale // 5
    known += sum(scale // u + scale // (u - 2) for u in small)
    x = (Fraction(2288513, 10**6) - Fraction(known, scale)) / 2
    upper = exp_upper(x)
    finite = prod(Fraction(u, u - 1) for u in small)
    check(upper < Fraction(13491, 10000), "tail Euler factor")
    check(finite * upper < Fraction(235, 100), "full Euler factor")
    # Degree tilt after splitting off the powers of 7.
    tilt = prod(Fraction(u, u - 7) for u in small if u > 7)
    tilt *= exp_upper(7 * x * CUT / (CUT - 7))
    check(tilt < 192, "degree tilt")
    check(Fraction(7 * 192, 6 * 7**8) < Fraction(39, 10**6), "degree tail")
    return {
        "tilt_upper_thousandths": ceil_div(1000 * tilt.numerator, tilt.denominator),
        "degree_ge_8_upper_millionths": 39,
        "Brun_input_upper": "2288513/1000000",
        "small_upper_terminals": len(small),
        "log_tail_upper": str(x),
        "tail_factor_upper_millionths": ceil_div(10**6 * upper.numerator, upper.denominator),
        "finite_factor_upper_millionths": ceil_div(10**6 * finite.numerator, finite.denominator),
    }


def upper_resolvent(f, u):
    """Dominate sum_{j>=0} u^(-j) f(u^j z), including at non-units."""
    idx = [u * z % M for z in range(M)]
    v = [ceil_div(u * max(f), u - 1)] * M
    power = 1
    while power < 10**11:
        v = [a + (v[i] + u - 1) // u for a, i in zip(f, idx)]
        power *= u
    # This inequality by itself certifies the infinite series.
    check(all(u * a + v[i] <= u * b for a, b, i in zip(f, v, idx)),
          f"supersolution for u={u}")
    return v


def majorant(phi, small):
    g = [phi[(2 - z) % M] for z in range(M)]
    f = g
    for u in small:
        f = upper_resolvent(f, u)
    # The omitted multiplier is a unit. Include a0=1 for the tail,
    # and subtract the empty multiplier only once in the finite piece.
    extra = ceil_div(3491 * max(f[z] for z in UNITS), 10000)
    out = [0] * M
    for z in UNITS:
        out[z] = f[z] - g[z] + extra
    return out


def certificate(small):
    phi = [0] * M
    for z in UNITS:
        phi[z] = 10**10
    for _ in range(3):
        phi = majorant(phi, small)
    lhs = majorant(phi, small)
    low = min(phi[z] for z in UNITS)
    check(0 < low and 2 * max(phi) <= 3 * low, "range of normalized weights")
    check(all(phi[z] == 0 for z in range(M) if gcd(z, M) != 1), "support")
    check(all(10000 * lhs[z] < 9645 * phi[z] for z in UNITS), "contraction")
    worst = max(UNITS, key=lambda z: Fraction(lhs[z], phi[z]))
    return {
        "modulus": M, "units": len(UNITS),
        "vector_sha256_csv": sha256(",".join(map(str, phi)).encode("ascii")).hexdigest(),
        "min_on_units": low, "max_on_units": max(phi),
        "worst_z": worst, "worst_ratio_upper": str(Fraction(lhs[worst], phi[worst])),
        "worst_ratio_upper_millionths": ceil_div(10**6 * lhs[worst], phi[worst]),
        "checked_resolvent_inequalities": 4 * len(small) * M,
    }


def prime_replay(least, limit):
    """Audit the true branch partition. Also test three integral pencil values."""
    uppers, mass, leaves, signs = set(), {}, {}, {}
    counts = dict(upper=0, source=0, single=0, multi=0)
    charts = (1, 2, 5)
    values = {k: {} for k in charts}
    weights = {k: {} for k in charts}
    examples = {}
    for p in range(5, limit + 1):
        if least[p] != p:
            continue
        e = signs[p] = 1 if p % 6 == 1 else -1
        neighbor = p - 2 * e
        terminal = least[neighbor] == neighbor
        children = []
        if terminal:
            u = max(p, neighbor)
            if p == u:
                uppers.add(p)
            mass[p], leaves[p] = u, 1
        else:
            a = neighbor
            while a > 1:
                children.append(least[a])
                a //= least[a]
            check(len(children) >= 2 and max(children) < p, "proper branching")
            mass[p] = prod(mass[q] for q in children)
            leaves[p] = sum(leaves[q] for q in children)

        other = [q for q in children if q not in uppers]
        if p in uppers:
            counts["upper"] += 1
        elif not other:
            counts["source"] += 1
            check(e == -1 and mass[p] == p + 2, "source orientation")
        else:
            check(p > 13 and gcd(p, M) == 1, "output support")
            if len(other) == 1:
                counts["single"] += 1
                q = other[0]
                a = neighbor // q
                check(a > 1 and a % 6 == 1, "multiplier")
                check(e * p == 2 - a * signs[q] * q, "signed transition")
            else:
                counts["multi"] += 1
        for k in charts:
            n, w = values[k], weights[k]
            n[p] = (k * mass[p] + (e - 1) if terminal
                    else prod(n[q] for q in children) + 2 * e)
            norm = k**leaves[p] * mass[p]
            check(p <= n[p] <= norm and (k != 1 or n[p] == p), "pencil")
            w[p] = prod((w[q] for q in children), start=Fraction(1))
            if e == -1:
                w[p] *= Fraction(n[p], n[p] + 2)
            ratio = Fraction(n[p], norm)
            check(w[p] <= ratio and ratio**25 <= w[p]**18, "occupation")
        if p in (23, 37, 251, 853):
            examples[p] = {"M": mass[p], "d": leaves[p],
                           "det": {k: values[k][p] for k in charts}}
    return {"limit": limit, "partition": counts, "examples": examples}


def main():
    limit = 100_000
    least = sieve(max(CUT, limit + 2))
    small = [u for u in range(7, CUT + 1, 6) if least[u] == u and least[u-2] == u-2]
    result = {
        "euler": tail_bound(small),
        "transfer": certificate(small),
        "replay": prime_replay(least, limit),
    }
    print(json.dumps(result, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
