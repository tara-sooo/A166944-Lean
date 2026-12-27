"""Exact finite tests for the one-ratio problem, Python 3.10+."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations
from math import gcd, prod
from collections import defaultdict
import json


def check(condition, name):
    if not condition:
        raise ArithmeticError(name)


def factors(n):
    t = 2
    while t*t <= n:
        while n % t == 0:
            yield t
            n //= t
        t += 1 if t == 2 else 2
    if n > 1:
        yield n


@lru_cache(None)
def prime(n):
    return n >= 2 and next(factors(n)) == n


def upper(n):
    return n >= 7 and n % 6 == 1 and prime(n) and prime(n-2)


def times(a, b):
    out = [0]*(len(a)+len(b)-1)
    for i, u in enumerate(a):
        for j, v in enumerate(b):
            out[i+j] += u*v
    return tuple(out)


@lru_cache(None)
def pencil(p):
    """Integer M*G with trailing zeros retained, plus actual upper colours."""
    check(prime(p) and p >= 5, "genealogy domain")
    e = 1 if p % 6 == 1 else -1
    n = p-2*e
    if prime(n):
        u = max(p, n)
        return (u, p-u), (u,)
    w, leaves = (1,), ()
    for t in factors(n):
        h, lab = pencil(t)
        w, leaves = times(w, h), leaves+lab
    w = w[:-1] + (w[-1]+2*e,)
    check(w[0] == prod(leaves) and sum(w) == p, "pencil endpoints")
    return w, leaves


def traces(p):
    w, _ = pencil(p)
    f = [F(0)]
    for j in range(1, len(w)):
        f.append((-j*w[j] - sum(w[i]*f[j-i] for i in range(1, j)))/F(w[0]))
    return tuple(f[1:])


def by_trace(p):
    return traces(p)[:-1]  # length determines d


def by_products(p):
    residual = 1
    count = 0
    for t in factors(p+2):
        if upper(t):
            count += 1
        else:
            residual *= t
    return residual, count


def rows(roots, key, q):
    classes, out = defaultdict(list), defaultdict(list)
    for c in roots:
        block = classes[key(c), c % q]
        for b in reversed(block):
            if q*(c-b) > b:
                break
            g = gcd(b+2, c+2)
            u, v = (b+2)//g, (c+2)//g
            check(g % 30 == 25 and (v-u) % q == 0, "primitive congruence")
            check(q*(v-u) <= u and gcd(u, v) == 1, "primitive gap")
            out[u, v].append(g)
        block.append(c)
    return dict(out)


def minimum(d, B, mode):
    """Exact four-prime minimum. Stop by the denominator bound.
    All slopes are positive. Each pair of denominators exceeds B^2/4.
    """
    pool = sorted((F(g*v-2, g*u-2), u, v, g) for (u, v), gs in d.items() for g in gs)
    best = None
    for i, (t, u, v, g) in enumerate(pool):
        b, c = g*u-2, g*v-2
        for j in range(i+1, len(pool)):
            z, r, s, a = pool[j]
            if best and (z-t)*B*B >= 4*best['area']:
                break
            p, q = a*r-2, a*s-2
            if len({b, c, p, q}) < 4 or (mode == 'different' and u == r and v == s):
                continue
            det = b*q-c*p
            check(det > 0 and det+2*((q-p)-(c-b)) == g*a*(u*s-v*r), "shifted area")
            if (u, v) == (r, s):
                check(det == 2*(v-u)*(g-a), "same label")
            if best is None or det < best['area']:
                best = dict(area=det, rows=[[b, c], [p, q]], labels=[[u, v], [r, s]])
    # An independent exhaustive pass on smaller data sets.
    if len(pool) <= 400:
        brute = min((abs((g*u-2)*(a*s-2)-(g*v-2)*(a*r-2))
                     for (_, u, v, g), (_, r, s, a) in combinations(pool, 2)
                     if len({g*u-2, g*v-2, a*r-2, a*s-2}) == 4
                     and (mode != 'different' or (u, v) != (r, s))), default=None)
        check(brute == (best and best['area']), "all quadruples")
    return best


def census(bits):
    B = 2**bits
    roots = [p for p in range(23, B+1, 30) if p > B//2 and prime(p)]
    ans = []
    for q in (6, 36, 216):
        d = rows(roots, by_trace, q)
        check(d == rows(roots, by_products, q), "direct factor comparison")
        for (u, v), gs in d.items():
            check(len(gs) == len(set(gs)) and len(gs)*v <= B+2, "capacity")
            check(len({F(g*v-2, g*u-2) for g in gs}) == len(gs), "distinct")
            for g in gs:
                b, c = g*u-2, g*v-2
                check(traces(b)[-1] != traces(c)[-1], "last trace necessary")
                check(F(pencil(c)[0][0], pencil(b)[0][0]) == F(v, u), "envelopes")
        W = max(map(len, d.values()), default=0)
        top = min((k for k in d if len(d[k]) == W), default=None)
        ans.append(dict(Q=q, ratios=len(d), pairs=sum(map(len, d.values())),
                        W=W, top_uv=top, top_g=d.get(top, []),
                        minimum=minimum(d, B, 'all'), different=minimum(d, B, 'different')))
    return dict(bits=bits, roots=len(roots), contacts=ans)


def determinant(m):
    """Independent rational elimination, including singular minors."""
    a = [list(map(F, row)) for row in m]
    n, d = len(a), F(1)
    for i in range(n):
        k = next((k for k in range(i, n) if a[k][i]), None)
        if k is None:
            return 0
        if k != i:
            a[i], a[k] = a[k], a[i]
            d = -d
        d *= a[i][i]
        for j in range(i+1, n):
            coef = a[j][i]/a[i][i]
            for k in range(i, n):
                a[j][k] -= coef*a[i][k]
    check(d.denominator == 1, "integral determinant")
    return int(d)


def order(x, p):
    check(x != 0, "nonzero valuation input")
    k = 0
    while x % p == 0:
        x //= p
        k += 1
    return k


def smith(m):
    """Compute the determinantal divisors using all minors."""
    factors, last = [], 1
    for j in range(1, len(m)+1):
        common = 0
        sets = list(combinations(range(len(m)), j))
        for ii in sets:
            for jj in sets:
                w = determinant([[m[i][t] for t in jj] for i in ii])
                common = gcd(common, w)
        check(common > 0 and common % last == 0, "determinantal divisor")
        factors.append(common//last)
        last = common
    return factors


def greed(gs, u, v, p):
    # Use cofactors only. Start with the least, break later ties by g.
    selected, costs = [], []
    for _ in gs:
        cost, g = min((sum(order(2*(v-u)*(g-t), p) for t in selected), g)
                      for g in gs if g not in selected)
        costs.append(cost)
        selected.append(g)
    return costs


def tensor(u, v, q, bits, take):
    B = 2**bits
    gs = [g for g in range(25, (B+2)//v+1, 30)
          if B//2 < g*u-2 and prime(g*u-2) and prime(g*v-2)]
    check(len(gs) >= take, "sample size")
    gs0 = gs[:take]
    pairs = [(g*u-2, g*v-2) for g in gs0]
    for b, c in pairs:
        check((c-b) % q == 0 and 0 < q*(c-b) <= b, "contacts")
        check(by_trace(b) == by_trace(c) and traces(b) != traces(c), "trace fibre")
        check(F(c+2, b+2) == F(v, u), "slope")
    n = take-1
    m = [[b**(n-i)*c**i for i in range(take)] for b, c in pairs]
    det = determinant(m)
    check(det == prod(2*(v-u)*(g-t) for g, t in combinations(gs0, 2)), "wedges")
    s = smith(m)
    check(prod(s) == abs(det), "Smith product")
    local = {}
    for p in (2, 3, 5):
        e = [order(a, p) for a in s]
        check(e == greed(gs0, u, v, p), "local Newton elimination")
        r = order(60*(v-u), p)
        check(all(w >= j*r for j, w in enumerate(e)), "column divisibility")
        val = sum(F(1, p**j) for j in e)
        check(val < F(p**r, p**r-1), "price bound")
        local[p] = dict(orders=e, exp_price_1=str(val))
    return dict(uv=[u, v], Q=q, bits=bits, all_g_count=len(gs),
                tested=gs0, determinant=det, local=local)


def lift():
    b, c = 1206323, 1211723
    P, T = 83*b-2, 83*c-2
    u, v = 48253, 48469
    check(all(map(prime, (b, c, P, T))) and gcd(P+2, T+2) == 83, "actual primes")
    check(b+2 == 25*u and c+2 == 25*v and v-u == 216, "first lift")
    check(216*(c-b) <= b and (c-b) % 216 == 0 and gcd(b, c) == 1, "second lift")
    check(F(T+2, P+2) != F(v, u), "raw vs envelope")
    check(F(pencil(T)[0][0], pencil(P)[0][0]) == F(v, u), "transfer")
    a, t = traces(P), traces(T)
    diffs = [x-y for x, y in zip(a, t)]
    check(diffs[:3] == [0]*3 and diffs[3] == F(8*(v-u), 49*u*v), "break")
    return dict(inner=[b, c], outer=[P, T], shift_ratio=str(F(c, b)),
                envelope_ratio=str(F(v, u)), gap_orders=[order(c-b, p) for p in (2, 3)],
                leaves=[pencil(P)[1], pencil(T)[1]], delta=list(map(str, diffs[:4])))


def negative():
    # Similar gaps and prime inputs need not give the same history signature.
    b, c = 1823, 1973
    check(prime(b) and prime(c) and F(c+2, b+2) == F(79, 73), "negative inputs")
    check((c-b) % 6 == 0 and 6*(c-b) <= b and not upper(79), "negative contact")
    check(by_trace(b) != by_trace(c) and by_products(b) != by_products(c), "reject")
    return dict(b=b, c=c, leaves=[pencil(b)[1], pencil(c)[1]])


def main():
    colours = [i for i in range(7, 3932, 6) if upper(i)]
    check(len(colours) == 102 and colours[-1] == 3931, "known list")
    return dict(colours=colours, census=[census(i) for i in (16, 18, 20, 22)],
                negative=negative(), lift=lift(), tensors=[tensor(181, 199, 6, 23, 5),
                   tensor(16903, 17191, 36, 26, 5), tensor(48253, 48469, 216, 28, 7)])


if __name__ == '__main__':
    print(json.dumps(main(), indent=2, sort_keys=True))
