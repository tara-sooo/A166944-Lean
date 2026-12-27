"""Finite diagnostics for Round 06. Python 3.10+, standard library only.

Rational intervals certify the logarithms. The search for short vectors is
only for examples. Its outputs are always checked independently.
"""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, product
from math import gcd, isqrt, prod
from collections import Counter
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
import json


def check(test, label):
    if not test:
        raise ArithmeticError(label)


def det(v, w):
    return v[0]*w[1] - v[1]*w[0]


def lin(a, v, b, w):
    return (a*v[0]+b*w[0], a*v[1]+b*w[1])


@lru_cache(None)
def log_bounds(a, b, terms=144):
    """Enclose log(a/b) by the positive atanh series for a >= b > 0."""
    check(a >= b > 0, "log domain")
    x = F(a-b, a+b)
    total = F(0)
    power = x
    for i in range(terms):
        total += 2*power/(2*i+1)
        power *= x*x
    return total, total + 2*power/((2*terms+1)*(1-x*x))


def contact(v, q):
    x, y = v
    return (pow(13, max(x, 0), q) * pow(19, max(y, 0), q)
            * pow(7, max(-x-y, 0), q) -
            pow(13, max(-x, 0), q) * pow(19, max(-y, 0), q)
            * pow(7, max(x+y, 0), q)) % q == 0


def anchor(v, q):
    h = q*q
    if max(map(abs, v)) > 16*h or not contact(v, q):
        return False
    lo, hi = F(0), F(0)
    for a, n in zip((13, 19), v):
        u, w = log_bounds(a, 7)
        lo += min(n*u, n*w)
        hi += max(n*u, n*w)
    return max(-lo, hi) <= log_bounds(q+16, q)[0]


def shorten(v, w, q):
    # A rational approximation is enough to propose vectors. Certification
    # uses the log intervals and the actual integer congruence above.
    a, b = (round(log_bounds(u, 7)[0]*10**85) for u in (13, 19))

    def dot(v, w):
        return (10**170*(v[0]*w[0]+v[1]*w[1]) +
                q**6*(a*v[0]+b*v[1])*(a*w[0]+b*w[1]))
    while True:
        if dot(w, w) < dot(v, v):
            v, w = w, v
        m = round(F(dot(v, w), dot(v, v)))
        if not m:
            return v, w
        w = lin(1, w, -m, v)


def anchors(limit):
    v, w = (1, 0), (0, 1)
    records = []
    for n in range(1, limit+1):
        q = 6**n
        if n > 1:
            # Try small integral combinations of the preceding two rows.
            cand = [lin(a, v, b, w) for a, b in product(range(7), repeat=2)
                    if (a or b) and contact(lin(a, v, b, w), q)]
            v, w = min(((i, j) for i, j in combinations(cand, 2) if det(i, j)),
                       key=lambda pair: abs(det(*pair)))
        v, w = shorten(v, w, q)
        d = abs(det(v, w))
        check(contact(v, q) and contact(w, q) and d > 0, "congruence basis")
        check(12*d % q == 0, "area divisibility")
        ok = anchor(v, q) and anchor(w, q)
        records.append(dict(n=n, Q=q, good_witness=ok, v=v, w=w, area=d))
    return records



def table(bound):
    least = list(range(bound+1))
    for p in range(2, isqrt(bound)+1):
        if least[p] == p:
            for k in range(p*p, bound+1, p):
                if least[k] == k:
                    least[k] = p
    return least


def factor(a, least):
    v = []
    while a > 1:
        v.append(least[a])
        a //= least[a]
    return v


def upper(u, least):
    return u >= 7 and u % 6 == 1 and least[u] == u and least[u-2] == u-2


def groups(x, least):
    # Enumerate every upper-only divisor b of p+2. The shared a must
    # survive cancellation, so the later pair check also requires gcd=1.
    pool = {}
    for p in range(x+1+(4-x)%6, 2*x+1, 6):
        if least[p] != p or least[p+2] == p+2:
            continue
        choices = {(1, 0)}
        for u in factor(p+2, least):
            if upper(u, least):
                choices |= {(z*u, m+1) for z, m in choices}
        for b, m in choices:
            a = (p+2)//b
            if b > 1 and a > 1:
                pool.setdefault((a, m), []).append(b)
    return pool


def records(pool, n):
    q = 6**n

    counts = {}
    for (a, m), items in pool.items():
        if len(items) < 2:
            continue
        by_residue = {}
        for c in items:
            if (c-1).bit_length() > q*q:
                continue
            block = by_residue.setdefault(c % q, [])
            for b in reversed(block):
                if q*(c-b) > b:
                    break
                if gcd(b, c) == 1:
                    z = counts.setdefault((b, c), [a, m, 0])
                    z[2] += 1
            block.append(c)
    return counts


def describe(x, pool, n, least):
    counts = records(pool, n)
    q = 6**n
    example = None
    for (b, c), (a, m, _) in sorted(counts.items()):
        p, t = a*b-2, a*c-2
        u, v = factor(b, least), factor(c, least)
        check(x < p < t <= 2*x and least[p] == p and least[t] == t, "prime window")
        check(gcd(p+2, t+2) == a > 1 and gcd(b, c) == 1, "reduced")
        check(len(u) == len(v) == m and all(upper(i, least) for i in u+v), "colours")
        check((c-b) % q == 0 and q*(c-b) <= b, "both contacts")
        if example is None:
            example = dict(p=p, q=t, a=a, b=b, c=c, left=u, right=v)
    # Exponentiated two-site local values at distance and scale 1.
    energy = {}
    for ell in (2, 3):
        powers = Counter(factor(c-b, least).count(ell) for b, c in counts)
        check(all(k >= n for k in powers), "place depth")
        energy[str(ell)] = dict(histogram=dict(powers), exp_price=str(
            len(counts) + sum(F(num, ell**k) for k, num in powers.items())))
    for b, c in counts:
        check(prod(factor(c-b, least))*F(b, c-b) == b, "height identity")
    return dict(n=n, pairs=sum(v[2] for v in counts.values()),
                distinct=len(counts), first=example, local=energy)



def dot_bounds(v):
    lo = hi = F(0)
    for a, n in zip((13, 19), v):
        u, w = log_bounds(a, 7)
        lo += min(n*u, n*w)
        hi += max(n*u, n*w)
    return lo, hi


def small_kernel(rec):
    # Every candidate has half-integral coordinates in this particular
    # frame since det(v,w)=+-Q/6 and Q divides twelve times every area.
    q, d = rec['Q'], rec['area']
    v, w = rec['v'], rec['w']
    check(6*d == q and rec['good_witness'], "certifying frame")
    low, high = log_bounds(q+1, q)

    def limit(u):
        a, b = dot_bounds(u)
        bound = (2*q*q*max(-a, b)+abs(u[0])*high)/log_bounds(19, 7)[0]
        return int(2*bound/d)

    i_max, j_max = limit(w), limit(v)
    points = set()
    for i, j in product(range(-i_max, i_max+1), range(-j_max, j_max+1)):
        r, s = lin(i, v, j, w)
        if r % 2 or s % 2:
            continue
        z = r//2, s//2
        if max(map(abs, z)) > 2*q*q or not contact(z, q):
            continue
        a, b = dot_bounds(z)
        if max(-a, b) <= low:
            points.add(z)
        else:
            check(a > high or b < -high, "unresolved absolute comparison")
    check((0, 0) in points and len(points) % 2 == 1, "symmetric kernel")
    if q <= 6:
        brute = set()
        for z in product(range(-2*q*q, 2*q*q+1), repeat=2):
            x, y = z
            r = F(13, 7)**x * F(19, 7)**y
            if contact(z, q) and max(r, 1/r) <= F(q+1, q):
                brute.add(z)
        check(points == brute, "exhaustive displacement box")
    return len(points)


def direct_check(x, least, pool):
    # Start independently from ALL prime pairs, without first generating
    # divisors composed of upper terminals. Compare exact Newton traces.
    spec = spec_from_file_location("round04", Path(__file__).resolve().parents[1] /
                                   "round-04" / "replay.py")
    prev = module_from_spec(spec)
    spec.loader.exec_module(prev)
    polys, roots = {}, []
    for p in range(5, 2*x+1):
        if least[p] != p:
            continue
        sign = 1 if p % 6 == 1 else -1
        m = p-2*sign
        if least[m] == m:
            polys[p] = [p, 0] if sign == 1 else [m, -2]
        else:
            g = [1]
            for u in factor(m, least):
                g = prev.multiply(g, polys[u])
            g[-1] += 2*sign
            polys[p] = g
            if x < p and sign == -1:
                roots.append(p)
    prev.D = max(len(g)-1 for g in polys.values())
    traces = {p: prev.traces(polys[p]) for p in roots}
    hits = [Counter() for _ in range(4)]
    for p, t in combinations(roots, 2):
        a = gcd(p+2, t+2)
        if a == 1 or len(polys[p]) != len(polys[t]):
            continue
        d = len(polys[p])-1
        if traces[p][:d-1] != traces[t][:d-1]:
            continue
        b, c = (p+2)//a, (t+2)//a
        for n, dest in enumerate(hits, 1):
            q = 6**n
            if (c-1).bit_length() <= q*q and q*(c-b) <= b and (c-b) % q == 0:
                dest[b, c] += 1
    for n, hit in enumerate(hits, 1):
        check(hit == {pair: data[2] for pair, data in records(pool, n).items()},
              "direct pair comparison")
    # Independent check of envelope quotients and the trace-origin subset.
    # For these small windows we can examine even the full unfiltered pairs.
    env = [set() for _ in range(4)]
    same = [set() for _ in range(4)]
    for p, t in combinations(roots, 2):
        a, b = polys[p][0], polys[t][0]
        if b <= a or 6*(b-a) > a:
            continue
        g = gcd(a, b)
        for n in range(1, 5):
            q = 6**n
            if q*(b-a) <= a and (b-a) % q == 0 and (b//g-1).bit_length() <= q*q:
                z = (a//g, b//g)
                env[n-1].add(z)
                if len(polys[p]) == len(polys[t]):
                    same[n-1].add(z)
    for i, hit in enumerate(hits):
        check(set(hit) <= same[i] <= env[i], "envelope inclusion")
    return dict(upper=2*x, roots=len(roots), tested=len(roots)*(len(roots)-1)//2,
                raw_distinct=[len(t) for t in hits], equal_degree_envelope=list(map(len, same)),
                envelope=list(map(len, env)))


def examples():
    spec = spec_from_file_location("round04", Path(__file__).resolve().parents[1] /
                                   "round-04" / "replay.py")
    prev = module_from_spec(spec)
    spec.loader.exec_module(prev)
    prev.D = 5
    children = {i: [] for i in (5, 19, 31, 73, 109, 661, 2551)}
    children.update({1206323: [5, 5, 73, 661], 1211723: [5, 5, 19, 2551],
                     18257: [19, 31, 31], 1990229: [19, 31, 31, 109],
                     9950063: [5, 18257, 109], 9951143: [5, 1990229]})
    out = []
    for p, t in [(1206323, 1211723), (9950063, 9951143)]:
        xp, v = prev.from_matrix(p, children)
        xt, w = prev.from_matrix(t, children)
        g = gcd(p+2, t+2)
        b, c = (p+2)//g, (t+2)//g
        check(c-b == 216 and b >= 216**2, "example contact")
        ratio = F(prod(w), prod(v))
        if p == 1206323:
            check(xp[:3] == xt[:3] and xp[3] != xt[3] and ratio == F(c, b), "full")
        else:
            check(xp[:2] == xt[:2] and xp[2]-xt[2] == F(6, 18259)
                  and ratio == 1 and v == w, "truncated")
        out.append(dict(p=p, q=t, left=v, right=w, physical_gap=c-b,
                        envelope_ratio=str(ratio), traces_p=list(map(str, xp)),
                        traces_q=list(map(str, xt))))
    return out


def run():
    certs = anchors(24)
    for cert in certs:
        cert['displacement_count'] = small_kernel(cert)
    least = table(2**21+2)
    census = []
    for x in (2**12, 2**16, 2**18, 2**20):
        pool = groups(x, least)
        if x == 2**16:
            audit = direct_check(x, least, pool)
        census.append(dict(x=x, results=[describe(x, pool, n, least) for n in range(1,5)]))
    return dict(anchors=certs, direct_check=audit, windows=census,
                examples=examples())


if __name__ == "__main__":
    print(json.dumps(run(), indent=2, sort_keys=True))
