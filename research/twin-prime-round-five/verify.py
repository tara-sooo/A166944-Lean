"""Finite arithmetic checks for round five. Run with Python 3 and no dependencies."""

import itertools
import json
import math
from fractions import Fraction as F
from pathlib import Path


def prime_table(limit):
    spf = list(range(limit + 1))
    for p in range(2, math.isqrt(limit) + 1):
        if spf[p] == p:
            for k in range(p * p, limit + 1, p):
                if spf[k] == k:
                    spf[k] = p
    return spf


def factors(n, spf):
    values = []
    while n > 1:
        p = spf[n]
        values.append(p)
        n //= p
    return values


def divisors(primes):
    result = [1]
    for p, occurrences in itertools.groupby(primes):
        powers = [p**i for i in range(1, 1 + sum(1 for _ in occurrences))]
        result += [d * t for d in result for t in powers]
    return result


def rational_constants():
    high = sum([F(1, 15), F(13, 10800), F(2, 405), F(1, 75600)])
    assert high == F(4129, 56700)
    assert high + F(1, 72) + F(1, 360) == F(2537, 28350)
    v = F(118016906320871536166946543187, 389276785363857408000000000000)
    assert v - high > F(23, 100)
    a, b = F(60, 1000), F(450, 1000)
    exponents = (a + 2*b, 12*a + 7*b, 20*a + 19*b)
    assert all(value <= bound - F(1, 100) for value, bound in zip(exponents, (1, 4, 10)))
    assert F(58 + 446, 1000) > F(1, 2)
    t = F(10, 207)
    log_upper = t - t*t/2 + t**3/3
    assert 4 * log_upper < F(19, 100)
    centered_cost = F(32, 9) * log_upper
    assert centered_cost < F(17, 100)
    return {"four_high_cost": str(high), "remaining_margin": str(v-high),
            "Maynard_upper_exponents": list(map(str, exponents)),
            "terminal_uncentered_upper": str(4*log_upper),
            "terminal_centered_cost_upper": str(centered_cost)}


def four_factors():
    cases = 0
    theta = 20
    for logs in itertools.combinations_with_replacement(range(1, theta), 4):
        a, b, c, d = logs

        def tent(t):
            return max(t, 0) - max(t-a, 0) - max(t-b, 0) + max(t-a-b, 0)

        direct = sum((-1)**len(z) * max(0, theta-sum(z))
                     for j in range(5) for z in itertools.combinations(logs, j))
        assert direct == tent(theta) - tent(theta-c) - tent(theta-d) + tent(theta-c-d)
        assert abs(direct) <= 2*a
        cases += 1
    return {"exponent_grid_tuples": cases}


def vaughan(x, spf):
    # Replace log p by p on each prime and extend additively. All divisor
    # identities and prime-power corrections below are then exact rationals.
    end = 2*x
    fac = [factors(k, spf) for k in range(end+1)]
    mu = [(-1)**len(p) if len(set(p)) == len(p) else 0 for p in fac]
    Lstar = [sum(p) for p in fac]
    lam = [p[0] if p and p[0] == p[-1] else 0 for p in fac]
    phi = list(range(end+1))
    for p in range(2, end+1):
        if spf[p] == p:
            for k in range(p, end+1,p):
                phi[k] -= phi[k]//p
    # Finite cutoffs exercise both pieces; the asymptotic theorem has fixed exponents.
    y, v, threshold = 7, 3, math.isqrt(x)
    coeff = [0]*(end+1)
    for d in range(y+1, end+1):
        if mu[d]:
            for c in range(v+1, end//d+1):
                coeff[d*c] += mu[d]*lam[c]
    sf_rows = semi_rows = 0
    for k in range(3, end+1, 2):
        if mu[k]:
            assert coeff[k] == -mu[k]*sum(p for p in fac[k] if p>v and k//p>y)
            sf_rows += 1
            if len(fac[k]) == 2 and min(fac[k])>y:
                assert coeff[k] == -Lstar[k]
                semi_rows += 1
        if 3*k>2*x and k<=x:
            assert all((n+2)%2 == 0 for n in range((x//k+1)*k, end+1, k))

    rows = [n for n in range(x+1,end+1) if spf[n+2] == n+2]
    total, small, high = F(0), F(0), F(0)
    hits = [F(0)]*(end+1)
    for n in rows:
        ds = divisors(fac[n])
        i1 = sum(mu[d]*Lstar[n//d] for d in ds if d<=y)
        i2 = -sum(mu[d]*lam[c] for d in ds if d<=y
                  for c in divisors(fac[n//d]) if c<=v)
        low = sum(coeff[k] for k in ds if k<=threshold)
        hi = sum(coeff[k] for k in ds if k>threshold)
        assert i1+i2+low+hi == lam[n]
        assert -sum(mu[d]*Lstar[d] for d in ds) == lam[n]
        t = F(1,Lstar[n])
        total += lam[n]*t
        small += (i1+i2+low)*t
        high += hi*t
        for k in ds:
            if k>threshold:
                hits[k] += t

    twin = sum(spf[n] == n for n in rows)
    prime_powers = sum((F(1,len(fac[n])) for n in rows if lam[n] and spf[n]!=n), F(0))
    assert total == twin + prime_powers == small + high
    px = sum((F(1,Lstar[n]) for n in rows), F(0))
    # Artificial logarithms validate the finite centering algebra, not the PNT main.
    ks = [k for k in range(threshold+1, end+1) if k % 2 and coeff[k]]
    mean = sum((F(coeff[k],phi[k]) for k in ks), F(0))
    defect = sum((coeff[k]*(hits[k]-px/phi[k]) for k in ks), F(0))
    assert high == defect + px*mean
    # A one-convolution detector has a direct copy of the twins on terminal prime moduli.
    self_rows = [k for k in range(x+1,end+1) if spf[k]==k and hits[k]]
    assert len(self_rows) == twin
    assert all(coeff[k]==0 for k in range(2,end+1) if spf[k]==k)
    return {"X": x, "actual_right_prime_rows": len(rows), "twins": twin,
            "prime_power_correction": str(prime_powers), "odd_squarefree_moduli": sf_rows,
            "eligible_semiprime_coefficients": semi_rows, "nonzero_high_coefficients": len(ks)}


def physical(x, spf):
    # Exact comparisons to the exponent bands; coverage is not assumed in this test.
    def power_cut(numerator, denominator):
        left, right = 0, x+1
        bound = x**numerator
        while right-left>1:
            mid = (left+right)//2
            if mid**denominator <= bound:
                left = mid
            else:
                right = mid
        return left

    w, u0, q1 = power_cut(69,200), power_cut(251,1000), power_cut(249,500)
    qlo, qhi = power_cut(3,10), power_cut(31,100)
    terminal_count = terminal_prime = 0
    for k in range(x+1,2*x+1,2):
        pp = factors(k,spf)
        if len(pp)==2 and qlo<pp[0]<=qhi and pp[0]!=pp[1]:
            terminal_count += 1
            assert [r for r in range(x//k+1,2*x//k+1) if r%2] == [1]
            terminal_prime += spf[k+2]==k+2
    counts = {}
    for e in (1,-1):
        rows = interior_tests = 0
        for center in range((x//6+1)*6,2*x+1,6):
            left = factors(center-e,spf)
            right = factors(center+e,spf)
            if len(left)!=2 or len(right)!=2:
                continue
            u, v = left
            q, r = right
            if not (u0<u<=w<q<=q1 and u<q<r<v):
                continue
            assert set(p for p in left+right if p<=w)=={u}
            possible_jumps = []
            for source in range(center+2,center+u-1,2):
                for side in (-1,1):
                    if (source+side)%u==0:
                        possible_jumps.append((source,side))
                    interior_tests += 1
            assert possible_jumps == ([] if e==1 else [(center+2,-1)])
            rows += 1
        assert rows>0
        counts[str(e)] = {"actual_centers": rows, "interior_side_tests": interior_tests}
    assert terminal_count and terminal_prime
    return {"X": x, "cap": w, "orientations": counts, "terminal_semiprimes": terminal_count,
            "terminal_semiprimes_with_prime_plus_two": terminal_prime}


def main():
    spf = prime_table(2*131072+3)
    output = {"constants": rational_constants(), "four_active": four_factors(),
              "vaughan": [vaughan(x,spf) for x in (512,2048,4096)],
              "physical": [physical(x,spf) for x in (65536,131072)]}
    rendered = json.dumps(output, indent=2, ensure_ascii=False) + "\n"
    print(rendered, end="")
    Path(__file__).with_name("verification.json").write_text(rendered, encoding="utf-8")


if __name__ == "__main__":
    main()

