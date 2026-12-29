"""Recompute the joint integer certificate and an exact finite charge census."""
from fractions import Fraction as F
from itertools import combinations
from math import lcm, prod, isqrt
from pathlib import Path
import json
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "round-53"))
from routing import check, charge, factors, prime, D, ceiling  # noqa: E402

X = 270000000
labels = [37, 47, 53]
pairs = list(combinations(range(3), 2))


def harmonic(xs):
    w = [F(1, x) for x in xs]
    return [x/sum(w) for x in w]


def cost(n):
    return prod((charge(x) for x in factors(n)), start=F(1))


def first_parent(i, j):
    x, y = labels[i], labels[j]
    for r in range(1, (2*X+2)//(49*31*x*y)+1):
        q = r*x*y+2
        p = 49*31*q-2
        if p <= X or p > 2*X or q % 6 != 1 or not prime(q) or not prime(p):
            continue
        if any(30 < l <= 60 for l in factors(r)):
            continue
        check(prime(x) and prime(y) and D(p) == 49*31*q and D(q) == r*x*y,
              "physical factors")
        check(all((p+2) % z for z in labels), "no direct label")
        check(charge(p) == F(p+2, p)*charge(31)*cost(r)*charge(x)*charge(y),
              "all costs")
        return dict(p=p, q=q, r=r, x=x, y=y, exp_Q_p=str(charge(p)))
    raise ArithmeticError("no parent for this pair")


def certificate():
    rows = [first_parent(i, j) for i, j in pairs]
    mu = harmonic(labels)
    nu = harmonic([row["p"] for row in rows])
    m = [sum(nu[p] for p, e in enumerate(pairs) if i in e)/2 for i in range(3)]
    # Uniform conditional labels. Solve the grounded 2-by-2 Laplacian,
    # with the third potential fixed at zero.
    a, b, c = nu
    r, s = 4*(mu[0]-m[0]), 4*(mu[1]-m[1])
    det = a*b+a*c+b*c
    potential = [((a+c)*r+a*s)/det, (a*r+(a+b)*s)/det, F(0)]
    joint = [[F(0) for _ in labels] for _ in rows]
    for p, (i, j) in enumerate(pairs):
        z = F(1, 2)+(potential[i]-potential[j])/4
        check(0 < z < 1, "positive conditional split")
        joint[p][i], joint[p][j] = nu[p]*z, nu[p]*(1-z)
    check([sum(row) for row in joint] == nu, "root law")
    check([sum(col) for col in zip(*joint)] == mu, "label law")
    denominator = lcm(*(x.denominator for row in joint for x in row))
    units = [[int(x*denominator) for x in row] for row in joint]
    kernel = [[row[i]/mu[i] for row in joint] for i in range(3)]
    tv = max(sum(abs(x-y) for x, y in zip(kernel[i], kernel[j]))/2 for i, j in pairs)
    check(ceiling(tv) == 647030, "overlap certificate")
    check(denominator == 1830461960690860303778540347530, "cleared denominator")
    return dict(labels=labels, rows=rows, potential=list(map(str, potential)),
                joint=units, denominator=denominator, max_TV=str(tv),
                KL_upper_millionths=ceiling(tv))


def census():
    # Sieve 31*49*n-2 with n=1 mod 6, and disallow a second factor of 31.
    step = 31*49
    low, high = (X+2)//step+1, (2*X+2)//step
    ok = bytearray([1])*(high-low+1)
    for l in range(5, isqrt(2*X)+1):
        if not prime(l) or step % l == 0:
            continue
        t = (2*pow(step, -1, l)-low) % l
        ok[t::l] = bytes(len(ok[t::l]))
    selected = [[] for _ in range(4)]
    for n in range(low+(1-low) % 6, high+1, 6):
        if not ok[n-low] or n % 31 == 0:
            continue
        v = cost(n)
        for t, group in enumerate(selected):
            if n % (7**t):
                break
            check(cost(n//(7**t)) == v, "stripped charge")
            group.append(v)
    out = []
    for j, group in enumerate(selected, start=2):
        group.sort()
        check(len(group) > 0, "empty cohort")
        out.append(dict(min_7_exponent=j, count=len(group),
                        lower_median_exp_Q_b=str(group[(len(group)-1)//2]),
                        max_exp_Q_b=str(group[-1]), zero_charge=group.count(1)))
    return out


if __name__ == "__main__":
    print(json.dumps(dict(X=X, transport=certificate(), census=census()), indent=2))
