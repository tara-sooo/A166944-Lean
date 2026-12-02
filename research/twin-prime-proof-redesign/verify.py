"""Finite checks for the fixed-gap redesign. Python 3.10+, standard library."""
from collections import Counter
from fractions import Fraction
from functools import lru_cache
from itertools import combinations
from math import gcd, isqrt, log, prod
import json


@lru_cache(maxsize=None)
def factors(n):
    result = []
    k = 2
    while k*k <= n:
        while n % k == 0:
            result.append(k)
            n //= k
        k = 3 if k == 2 else k+2
    if n > 1:
        result.append(n)
    return tuple(result)


def is_prime(n):
    return len(factors(n)) == 1


def mu(n):
    fs = factors(n)
    return (-1)**len(fs) if len(set(fs)) == len(fs) else 0


@lru_cache(maxsize=None)
def signed_divisors(n):
    primes = sorted(set(factors(n)))
    return tuple((prod(s), (-1)**k) for k in range(len(primes)+1)
                 for s in combinations(primes, k))


def vector(num, den=1):
    v = Counter(factors(num))
    v.subtract(factors(den))
    return v


def add(out, v, scale):
    for p, value in v.items():
        out[p] += scale*value


def coefficient_check():
    cases, squareful = 0, 0
    for n in range(2, 3001):
        m = mu(n)
        squareful += m == 0
        for d0 in {1, 2, 7, isqrt(n), n, n+3}:
            a, g, switched = Counter(), Counter(), Counter()
            for d, sign in signed_divisors(n):
                if d <= d0:
                    add(a, vector(d0, d), m*m*sign)
                if d*d0 < n:
                    add(g, vector(n, d*d0), m*sign)
            for d in range(1, isqrt(n)+1):
                if n % d:
                    continue
                for k in {d, n//d}:
                    if k > d0 and m:
                        add(switched, vector(k, d0), mu(k))
            assert all(g[p] == switched[p] for p in g.keys() | switched.keys())
            a.subtract(g)
            target = {n: 1} if is_prime(n) else {}
            assert {p: c for p, c in a.items() if c} == target
            cases += 1
    return dict(identities=cases, n_max=3000, squareful_integers=squareful)


def sieve(n):
    flags = bytearray([1])*(n+1)
    flags[:2] = bytes(2)
    for p in range(2, isqrt(n)+1):
        if flags[p]:
            flags[p*p::p] = bytes((n-p*p)//p+1)
    return flags


def terms(n, cut):
    m = mu(n)
    a, g = 0., 0.
    for d, sign in signed_divisors(n):
        if d <= cut:
            a += m*m*sign*log(cut/d)
        if d*cut < n:
            g += m*sign*log(n/(d*cut))
    return a, g


def slab(x, flags):
    d, e = isqrt(x)//2, isqrt(x)//3
    vals = [0.]*5
    types = Counter()
    a0 = m1 = m2 = 0
    for n in range(x+1, 2*x+1):
        p = log(n) if flags[n] else 0.
        q = log(n+2) if flags[n+2] else 0.
        a, g = terms(n, d)
        b, h = terms(n+2, e)
        for i, value in enumerate((p*b, a*q, a*b, g*h, p*q)):
            vals[i] += value
        if flags[n]:
            fs = factors(n+2)
            if fs[0]**11 <= x**3:
                continue
            k = len(fs)
            assert 1 <= k <= 3
            types[k] += 1
            if len(set(fs)) == k:
                small = [v for v in fs if v*v < n+2]
                count = len(small)
                assert count == {1: 0, 2: 1, 3: 3}[k]
                a0 += 1
                m1 += count
                m2 += count*(count-1)//2
                for u, v in combinations(small, 2):
                    assert (u*v)**11 > x**6 and (u*v)**2 > n+2
    assert abs(vals[0]+vals[1]-vals[2]+vals[3]-vals[4]) < 1e-8*x
    assert 3*(a0-m1)+2*m2 == 3*types[1]
    double_real = 2*types[1]-types[2]-types[3]
    assert sum(types.values())+double_real == 3*types[1]
    assert types[1] == sum(flags[n]*flags[n+2] for n in range(x+1, 2*x+1))
    return dict(X=x, D=d, E=e, prime=types[1], semiprime=types[2],
                three_factors=types[3], squarefree_moments=dict(A=a0, M1=m1, M2=m2),
                normalized_PA_AP_AA_GG_PP=[round(v/x, 7) for v in vals])


def local_check():
    primes = (2, 3, 5, 7, 11, 17)
    u, v = Fraction(2, 5), Fraction(3, 7)
    for r in primes:
        def loc(n, t):
            if n % (r*r) == 0:
                return 0
            return 1-t if n % r == 0 else 1
        units = [n for n in range(r*r) if n % r]
        avg = Fraction(sum(loc(n, u)*loc(n+2, v) for n in range(r*r)), r*r)
        mix = Fraction(sum(loc(n+2, v) for n in units), len(units))
        if r == 2:
            assert avg == Fraction(1, 2) and mix == 1
        else:
            assert avg == 1-Fraction(2, r*r)-(u+v)*Fraction(r-1, r*r)
            assert mix == 1-Fraction(1, r*(r-1))-v/r
    return primes


def endpoint_check():
    cases = births = unreached_deaths = reached_deaths = late = 0
    for lo, width in ((2100, 180), (9300, 138), (18540, 240)):
        vertices = tuple(range(lo+6, lo+width+1, 6))
        w = max(width+24, isqrt(vertices[-1]+1)+2)
        primes = [q for q in range(5, w+1) if is_prime(q)]
        labels = {v: set(factors(v-1)) | set(factors(v+1)) for v in vertices}
        for seeds in (set(vertices), {vertices[-1]}, set(vertices[::4])):
            old_e, old_u = set(seeds), set(vertices)-seeds
            captures = deaths = 0
            for q in primes:
                seen = set(seeds)
                for v in reversed(vertices):
                    if v in seen:
                        for r in labels[v]:
                            dest = v-r+(1 if r % 6 == 1 else -1)
                            if r <= q and dest > lo:
                                seen.add(dest)
                rough = {v for v in vertices if min(labels[v]) > q}
                e = rough & seen
                u = rough-e
                new = e-(old_e & rough)
                gone = old_u-rough
                assert old_e & rough <= e
                assert new <= old_u & rough
                assert len(old_u) == len(u)+len(new)+len(gone)
                if q > width+1:
                    assert not new
                    late += 1
                if len(seeds) == len(vertices):
                    assert not u and not new
                births += len(new)
                captures += len(new)
                unreached_deaths += len(gone)
                deaths += len(gone)
                reached_deaths += len(old_e-rough)
                old_e, old_u = e, u
            assert captures+deaths+len(old_u) == len(vertices)-len(seeds)
            assert all(is_prime(v-1) and is_prime(v+1) for v in old_e)
            cases += 1
    assert min(births, unreached_deaths, reached_deaths, late) > 0
    return dict(cases=cases, first_captures=births, unreached_deaths=unreached_deaths,
                reached_deaths=reached_deaths, late_stages=late)


def fixed_controls():
    moduli = (6, 30, 42, 60, 105, 210)
    for w in moduli:
        units = [u for u in range(w) if gcd(u, w) == 1]
        by_center = Counter((u*v-2) % w for u in units for v in units)
        for a in units:
            if gcd(a+2, w) == 1:
                assert by_center[a] == len(units)
    profiles = [(0, 4, 0), (2, 1, 1)]
    assert [(t+s+b, s+3*b) for t, s, b in profiles] == [(4, 4)]*2
    assert [3*b for _, _, b in profiles] == [0, 3]
    return dict(fixed_moduli=moduli, abstract_profiles=profiles)


def corner():
    out = []
    for x, d, e in ((4096, 29, 41), (16384, 79, 83), (65536, 109, 191)):
        found = cap = 0
        for a in range(d+1, 5*d//4+1):
            for b in range(e+1, 5*e//4+1):
                g = gcd(a, b)
                if 2 % g:
                    continue
                cap += x*g//(a*b)+1
                found += sum((n+2) % b == 0 for n in range((x//a+1)*a, 2*x+1, a))
        assert 0 < found <= cap
        out.append([x, found, cap])
    return out


def actual_cells(x, flags):
    # Geometric cells of ratio 17/16. Include all of the final cell.
    left, cells = x, 0
    weights = {}
    z = 11
    while left <= 2*x+2:
        right = (17*left+15)//16
        integers = range(left, right)
        rough = [n for n in integers if factors(n)[0] > z]
        prime_count = sum(flags[n] for n in integers)
        assert rough
        ratio = Fraction(prime_count, len(rough))
        weights.update(dict.fromkeys(integers, 0))
        weights.update(dict.fromkeys(rough, ratio))
        assert sum(weights[n] for n in integers) == prime_count
        left, cells = right, cells+1
    grouped = Counter((flags[n], flags[n+2], weights[n], weights[n+2])
                      for n in range(x+1, 2*x+1))
    mixed = sum(k*(p*b+a*q-a*b) for (p, q, a, b), k in grouped.items())
    residual = sum(k*(p-a)*(q-b) for (p, q, a, b), k in grouped.items())
    twins = sum(flags[n]*flags[n+2] for n in range(x+1, 2*x+1))
    assert mixed+residual == twins
    ps = [r for r in range(2, z+1) if flags[r]]
    v = prod(Fraction(r-1, r) for r in ps)
    vp = prod(Fraction(r-2, r-1) for r in ps if r > 2)
    v2 = Fraction(1, 2)*prod(Fraction(r-2, r) for r in ps if r > 2)
    assert vp/v == v2/(v*v)
    return dict(X=x, complete_cells=cells, twins=twins)


if __name__ == '__main__':
    sizes = (4096, 16384, 65536)
    flags = sieve(3*max(sizes)+10)
    result = dict(exact_log_vectors=coefficient_check(), local_primes=local_check(),
                  slabs=[slab(x, flags) for x in sizes],
                  determinant_corner=corner(), physical_reserve=endpoint_check(),
                  local_obstructions=fixed_controls(),
                  actual_cells=[actual_cells(x, flags) for x in sizes])
    print(json.dumps(result, indent=2, sort_keys=True))
