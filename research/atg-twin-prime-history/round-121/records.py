"""Finite R120 signs after grouping all divisors on a single expanding integer."""
from itertools import combinations
from math import isqrt, prod
import json

X = 1 << 36
UP = X**12


def check(b):
    if not b:
        raise ArithmeticError("record check")


def primes(n):
    keep = bytearray([1])*(n+1)
    for i in range(2, isqrt(n)+1):
        if keep[i]:
            for j in range(i*i, n+1, i):
                keep[j] = 0
    return [i for i in range(2,n+1) if keep[i]]


trial = primes(isqrt(X))


def partner(y):
    for r in trial:
        if r*r > y:
            return (y,)
        if y % r == 0:
            if r*r == y or r**25 <= UP:
                return ()
            q = y//r
            if all(q % p for p in trial if p*p <= q):
                return (r, q)
            return ()
    return (y,)


def coefficients(ps, x=X):
    # For each possible prime ell, add every permitted d. The log(ell)
    # is kept as a formal independent symbol throughout.
    out = []
    for ell in ps:
        other = [p for p in ps if p != ell]
        total = 0
        if ell**100 > x:
            for k in range(len(other)+1):
                for ds in combinations(other,k):
                    if prod(ds)**25 > x**12:
                        total += (-1)**k
        out.append(total)
    return out


def get_rows(j, low, high):
    rows = {}
    for ps in combinations([q for q in trial if low <= q <= high], j):
        m = prod(ps)
        if not X//2+2 <= m <= X-2:
            continue
        for step in (2, -2):
            if all((step,i) in rows for i in (1,2)):
                continue
            y = m+step
            qs = partner(y)
            if not qs or (step,len(qs)) in rows:
                continue
            check(prod(qs) == y and all(all(q%p for p in trial if p*p<=q) for q in qs))
            check(len(set(ps)) == j and ps[0]**3650 > X and ps[-1]**25 <= X**13)
            check(len(qs)==1 or (qs[0] < qs[1] and qs[0]**25 > UP))
            co = coefficients(ps)
            check(co == [1 if j == 3 else -3]*j)
            f = -1 if len(qs) == 1 else 1
            rows[(step,len(qs))] = dict(m=m, factors=ps, y=y, partner=qs,
                                       step=step, U_over_log_m=co[0], F=f,
                                       product_over_log_m=co[0]*f)
        if len(rows)==4:
            return [rows[key] for key in sorted(rows)]
    raise ArithmeticError(("missing orientation",list(rows)))


def two_large():
    # The very narrow two-large-prime region is empty at the first scale.
    x = 1 << 41
    table = primes(isqrt(x))
    def prime(n):
        return 1 < n <= x and all(n%p for p in table if p*p <= n)
    rows = []
    for step, q in [(-2,840023), (2,840523)]:
        ps = [3,839999,q]
        m = prod(ps)
        y = m+step
        check(x//2+2 <= m <= x-2 and all(map(prime,ps)) and prime(y))
        check(ps[0]**100 > x and ps[1]**25 > x**12 and ps[2]**25 <= x**13)
        check(ps[0] < ps[1] < ps[2] and coefficients(ps,x) == [-1,0,0])
        rows.append(dict(x=x, m=m, factors=ps, y=y, step=step, U_over_log_3=-1,
                         F=-1, product_over_log_3=1))
    return rows


def main():
    print(json.dumps(dict(x=X, rows=get_rows(3,3100,4700)+get_rows(5,89,239),
                          two_large=two_large()),indent=2))


if __name__ == "__main__":
    main()
