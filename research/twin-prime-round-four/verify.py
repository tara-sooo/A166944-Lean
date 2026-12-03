"""Round-four exact checks. Run python3 verify.py; only the standard library is used."""
import json
from fractions import Fraction as F
from itertools import combinations
from math import isqrt, prod


def distribution_level(t):
    return min(1 - t, (2 + 3*t) / 5)


def partitions(left, right, count):
    step = (right - left) / count
    for i in range(count):
        yield left + i*step, left + (i+1)*step


def constant_certificates():
    alpha, theta, beta = F(3, 11), F(1, 4), F(6, 25)
    assert beta < min(theta, F(1, 2) - theta)
    old_triple_bound = F(252142114228588, 10**15)
    gap = 2*(alpha-beta)/(distribution_level(beta)*(1-alpha))
    threshold = 1 - gap - old_triple_bound
    assert threshold > F(29, 50)
    three_unmarked = (alpha-beta)*(1-3*beta)/(2*beta**2*(1-2*alpha))
    four_unmarked = (1-4*beta)**3/(144*beta**4)
    hard_threshold = threshold - three_unmarked - four_unmarked
    assert hard_threshold > F(2, 5)

    a = F(13, 50)
    lo, j_hi = F(0), F(0)
    scale = 10**10
    for left, right in ((F(1, 3), F(3, 8)), (F(3, 8), F(12, 25))):
        for x, y in partitions(left, right, 120):
            h_min, h_max = sorted((distribution_level(x), distribution_level(y)))
            assert h_min >= 2*a
            cell = (y-x)*4*(h_min-2*a)/(h_max**2*y*(1-x))
            lo += F((cell*scale).__floor__(), scale)
    for x, y in partitions(a, F(1, 3), 120):
        cell = (y-x)*(1-3*x)/(2*x*x*(1-2*y))
        j_hi += F((cell*scale).__ceil__(), scale)
    hi = F(40, 11)*j_hi
    assert lo - hi > F(1, 100)
    return {"marked_threshold_lower": str(threshold),
            "unmarked_three_upper": str(three_unmarked),
            "unmarked_four_upper": str(four_unmarked),
            "hard_threshold_lower": str(hard_threshold),
            "gap_upper": str(gap), "triple_upper_inherited": str(old_triple_bound),
            "rough_supply_lower": str(lo), "triple_integral_upper": str(j_hi),
            "physical_difference_lower": str(lo-hi)}


def factor_table(limit):
    spf = list(range(limit + 1))
    for p in range(2, isqrt(limit) + 1):
        if spf[p] == p:
            for n in range(p*p, limit+1, p):
                if spf[n] == n:
                    spf[n] = p
    return spf


def factors(n, spf):
    out = []
    while n > 1:
        p = spf[n]
        out.append(p)
        n //= p
    return out


def exp_A(D, factors_n):
    if len(factors_n) != len(set(factors_n)):
        return F(1)
    value = F(1)
    for k in range(len(factors_n)+1):
        for subset in combinations(factors_n, k):
            d = prod(subset)
            if d <= D:
                value *= F(D, d)**((-1)**k)
    return value


def mixed_rows(D, spf):
    X = D**4
    counts = {"rows": 0, "squareful": 0, "one_mark": 0, "gap": 0,
              "rough_twin": 0, "rough_two": 0, "rough_three": 0,
              "excluded_nonpositive": 0, "hard": 0}
    for p in range(X+1, 2*X+1):
        if spf[p] != p:
            continue
        f = factors(p+2, spf)
        A = exp_A(D, f)
        marks = sum(q**25 <= X**6 for q in set(f))
        left = A**(1-marks)
        J = Z = F(1)
        two_M = odd = 0
        if len(set(f)) < len(f):
            counts["squareful"] += 1
        elif f[0]**11 > X**3:
            assert len(f) <= 3
            odd = len(f) % 2
            two_M = -3 if odd else 1
            counts[{1: "rough_twin", 2: "rough_two", 3: "rough_three"}[len(f)]] += 1
        elif len(f) == 2:
            if f[0]**25 > X**6:
                Z = F(min(D, f[0]))
                counts["gap"] += 1
        elif len(f) >= 3:
            J = A**(1-marks)
            if marks == 0:
                assert len(f) <= 4
                assert A <= D
            if marks >= 2:
                active = [q for q in f if q < D]
                hard = (len(active) >= 4 or
                        (len(active) == 3 and D < prod(active) < D**2))
                if hard:
                    counts["hard"] += 1
                else:
                    assert J <= 1
                    counts["excluded_nonpositive"] += 1
        assert left == J * Z * F(D)**(two_M + 4*odd)
        counts["one_mark"] += marks == 1
        counts["rows"] += 1
    return {"X": X, **counts}


def physical_rows(X, spf):
    direct = set()
    shapes = {}
    for x in range(((X//6)+1)*6, 2*X+1, 6):
        f, g = factors(x+1, spf), factors(x-1, spf)
        if (len(f) == 2 and f[0] < f[1] and f[0]**3 > X and
                f[0]**25 <= X**12 and g[0]**50 > X**13):
            direct.add(x)
            shape = str(len(g)) if len(set(g)) == len(g) else "squareful"
            shapes[shape] = shapes.get(shape, 0) + 1
    switched = set()
    for q in range(5, isqrt(2*X+1)+1):
        if spf[q] != q or q**3 <= X or q**25 > X**12:
            continue
        for r in range(max(q+1, (X+1)//q+1), (2*X+1)//q+1):
            if spf[r] != r:
                continue
            x = q*r - 1
            if x % 6 == 0 and spf[x-1]**50 > X**13:
                switched.add(x)
    assert direct == switched
    return {"X": X, "switched": len(direct), "opposite_types": shapes}


def clock_controls(spf):
    counts = {"paths": 0, "events": 0, "relays": 0, "repeated_3": 0}
    for start in range(12, 3600, 6):
        p = min(spf[start-1], spf[start+1])
        a, t = start, 3-start//2
        previous = None
        counts["paths"] += 1
        while a > 0:
            events = []
            for s in (-1, 1):
                for q in set(factors(a+s, spf)):
                    if q <= p:
                        gate = 0 if s == 1 else q+2
                        wait = (gate-t-1) % (2*q) + 1
                        events.append((wait, q, s))
            if not events:
                break
            wait, q, s = min(events)
            k = (a+s)//q
            H = 2*t+a
            residue = (q*(k-1) if s == 1 else q*(k+1)+6) % (4*q)
            post = 2*(t+wait)+a-(q-1)
            assert post % (4*q) == residue
            assert post == residue + 4*q*(-(-(H-(q-1)+2-residue)//(4*q)))
            if previous is not None:
                last_q, last_k, last_s = previous
                assert a+s == last_q*(last_k-1) + 1+s-last_s
                if q == last_q:
                    assert (q, last_s, s, wait) == (3, -1, 1, 1)
                    counts["repeated_3"] += 1
                counts["relays"] += 1
            previous = q, k, s
            a -= q-1
            t += wait
            counts["events"] += 1
    return counts


if __name__ == "__main__":
    spf = factor_table(2*16**4+2)
    output = {"certificates": constant_certificates(),
              "marked_identity": [mixed_rows(D, spf) for D in (8, 12, 16)],
              "physical_switch": [physical_rows(D**4, spf) for D in (8, 12, 16)],
              "clock": clock_controls(spf)}
    print(json.dumps(output, indent=2, sort_keys=True))
