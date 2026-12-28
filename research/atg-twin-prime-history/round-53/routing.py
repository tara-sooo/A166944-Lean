"""Finite checks with actual primes. Standard Python 3.10+, no floating-point tests."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations
from math import gcd, prod
import json

Y = 1031
X = 515*Y**2


def check(predicate, message):
    if not predicate:
        raise ArithmeticError(message)


def factors(n):
    d = 2
    while d*d <= n:
        while n % d == 0:
            yield d
            n //= d
        d += 1 if d == 2 else 2
    if n > 1:
        yield n


@lru_cache(None)
def prime(n):
    return n >= 2 and next(factors(n)) == n


def D(p):
    return p-2 if p % 6 == 1 else p+2


@lru_cache(None)
def charge(p):
    """The rational exponential exp(Q(p)), retaining every occurrence."""
    check(p >= 5 and prime(p), "child must be prime")
    local = F(p+2, p) if p % 6 == 5 else F(1)
    if prime(D(p)):
        return local
    return local*prod(charge(q) for q in factors(D(p)))


def ceiling(x, n=6):
    return -((-x.numerator*10**n)//x.denominator)


def floor(x, n=6):
    return (x.numerator*10**n)//x.denominator


def positive_laplacian(n, weights):
    # Fix the last coordinate at zero, then take exact Schur complements.
    mat = [[F(0)]*(n-1) for _ in range(n-1)]
    for (i, j), x in weights.items():
        mat[i][i] += x
        if j < n-1:
            mat[j][j] += x
            mat[i][j] -= x
            mat[j][i] -= x
    for i in range(n-1):
        if mat[i][i] <= 0:
            return False
        for j in range(i+1, n-1):
            r = mat[j][i]/mat[i][i]
            for k in range(i+1, n-1):
                mat[j][k] -= r*mat[i][k]
    return True


def main():
    # Select nonterminals by a fixed predicate; no root outcomes enter selection.
    domain = [q for q in range(Y+1, 2*Y+1) if prime(q) and not prime(D(q))]
    qs = sorted(sorted(domain, key=lambda q: (charge(q), q))[:12])
    n = len(qs)
    indices = range(n)
    cells = list(combinations(indices, 2))
    parents = {}
    owners = {}
    for i, j in cells:
        q, r = qs[i], qs[j]
        d = q*r
        ps = []
        for b in range((X+2)//d+1, min(Y, (2*X+2)//d+1)):
            p = b*d-2
            if gcd(b, 6) != 1 or not prime(p):
                continue
            check(X < p <= 2*X and p % 6 == 5 and D(p) == b*d, "eligible shift")
            check([v for v in factors(D(p)) if v > Y] == [q, r], "major factors")
            check(p not in owners, "unique unordered pair")
            owners[p] = (i, j)
            check(charge(p) == F(p+2, p)*charge(q)*charge(r)*
                  prod(charge(t) for t in factors(b)), "all side branches")
            ps.append(p)
        parents[i, j] = ps
    check(len(owners) == 388, "root census")
    missing = [e for e in cells if not parents[e]]
    check(len(missing) == 1, "one missing edge")

    # Work with integer products for the exact harmonic laws.
    U, V = prod(qs), prod(owners)
    u = [U//q for q in qs]
    v = {e: sum(V//p for p in ps) for e, ps in parents.items()}
    su, sv = sum(u), sum(v.values())
    deg = [sum(v[e] for e in cells if i in e) for i in indices]
    # d_i/(2 su sv) is the input mass still needed after a uniform choice
    # of one endpoint of every parent. On a complete graph send (d_i-d_j)/n
    # to i from j, then reroute the one missing edge through every other vertex.
    err = [2*sv*u[i]-su*deg[i] for i in indices]
    check(sum(err) == 0, "zero discrepancy")
    scale = n*(n-2)
    corr = {(i, j): (n-2)*(err[i]-err[j]) for i in indices for j in indices}
    a, b = missing[0]
    corr[a, b] = corr[b, a] = 0
    for t in indices:
        if t not in (a, b):
            for i, j in [(a, t), (t, b)]:
                corr[i, j] += err[a]-err[b]
                corr[j, i] -= err[a]-err[b]
    bias = F(0)
    for i, j in cells:
        check(corr[i, j] == -corr[j, i], "symmetric corrections")
        if v[i, j]:
            bias = max(bias, F(abs(corr[i, j]), scale*su*v[i, j]))
    check(bias < 1, "no negative probabilities")
    for i in indices:
        check(scale*su*deg[i]+sum(corr[i, j] for j in indices)
              == scale*2*sv*u[i], "exact harmonic marginals")

    # Certify one fixed channel for ALL input laws, via the square-root
    # variance comparison in the note. Round the positive side down only.
    check(20*min(u) > su, "density cap")
    lower = {}
    upper = {}
    for i, j in cells:
        edge = v[i, j]
        w = F(1, 2) + F(corr[i, j], 2*scale*su*edge) if edge else F(0)
        lower[i, j] = floor(F(edge, sv)*w*(1-w), 8)
        upper[i, j] = ceiling(F(u[i]*u[j], su**2), 8)

    def variance_test(c):
        return positive_laplacian(n, {e: 1000*lower[e]-c*upper[e] for e in cells})

    lo, hi = 0, 1000
    while hi-lo > 1:
        mid = (hi+lo)//2
        if variance_test(mid):
            lo = mid
        else:
            hi = mid
    check(lo > 0 and variance_test(lo), "fixed kernel variance comparison")
    # For the uncorrected uniform sibling walk m_i=deg_i/(2 sv).
    chi = max(sum(F(2*sv*v[min(i, j), max(i, j)]**2, deg[i]**2*deg[j])
                  for j in indices if i != j)-1 for i in indices)
    check(2*chi < 1, "sibling contraction")

    # Subset tests. nu(N(A)) is measured on roots and counts each root once.
    # For the second test bad(parent) means both of its major children are bad.
    inside = [0]*(1 << n)
    weights = [0]*(1 << n)
    masks = [(1 << i | 1 << j, v[i, j]) for i, j in cells]
    for z in range(1 << n):
        inside[z] = sum(w for m, w in masks if z & m == m)
        weights[z] = sum(u[i] for i in indices if z >> i & 1)
    full = (1 << n)-1
    worst, where = F(0), 0
    for z in range(1, full+1):
        frac = F(inside[z]*su**2, sv*weights[z]**2)
        if frac > worst:
            worst, where = frac, z
    # Smallest numerator for an expansion exponent in steps of 1/20.
    # Use rigorous lower/upper rounding. Only ambiguous cases need large powers.
    def first_failure(num, den):
        base = 10**12
        gap = base**(den-num)
        for z in range(1, full):
            p = sv-inside[full ^ z]
            q, r = p*base//sv, weights[z]*base//su
            if q**den >= (r+1)**num*gap:
                continue
            if (q+1)**den < r**num*gap:
                return z
            if p**den*su**num < weights[z]**num*sv**den:
                return z
        return None
    num = next(k for k in range(1, 21) if first_failure(k, 20) is None)
    fail = first_failure(num-1, 20)
    check(num < 20 and fail is not None, "expansion")
    bad = [qs[i] for i in indices if where >> i & 1]
    # Negative control. With just one bad child, no parent has two of it,
    # but losing either branch excludes a positive mass of parents.
    check(inside[1] == 0 and sv-inside[full ^ 1] > 0, "AND vs OR")
    output = dict(X=X, Y=Y, children=qs, max_child_exp_charge=str(max(map(charge, qs))),
                  missing_pair=[qs[a], qs[b]], primes=len(owners),
                  subsets=len(inside), power_numerator=num, power_denominator=20,
                  first_failure_one_grid_step_lower=[qs[i] for i in indices if fail >> i & 1],
                  variance_lower_thousandths=lo,
                  fixed_parent_KL_upper_millionths=10**6-200*lo,
                  sibling_KL_upper_millionths=ceiling(2*chi),
                  max_both_bad_over_square_millionths_upper=ceiling(worst),
                  worst_bad_set=bad, first_singleton_OR_mass_millionths_lower=floor(F(deg[0], sv)),
                  max_relative_split_bias_millionths_upper=ceiling(bias),
                  fibres=[dict(q=qs[i], r=qs[j], count=len(ps), first=ps[0] if ps else None)
                          for (i, j), ps in parents.items()])
    print(json.dumps(output, indent=2))


if __name__ == "__main__":
    main()
