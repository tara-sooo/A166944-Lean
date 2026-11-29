"""Canonical Negative MIN, using only the Python standard library.

Run: python3 research/time-reversal/quiet_forest_audit.py
"""

from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import combinations
from math import gcd, isqrt, log, prod


@lru_cache(maxsize=None)
def odd_factors(value):
    value = abs(value)
    assert value > 0 and value % 2 == 1
    factors = []
    divisor = 3
    while divisor * divisor <= value:
        if value % divisor == 0:
            factors.append(divisor)
            while value % divisor == 0:
                value //= divisor
        divisor += 2
    if value > 1:
        factors.append(value)
    return tuple(factors)


def literal(x, n):
    arrival = n + 1
    common = gcd(arrival, x + 1) if arrival % 2 == 0 else gcd(arrival - 2, x - 1)
    factors = odd_factors(common)
    return factors[0] if factors else 1


def word(k, offset, length):
    x = 6 * (k + offset)
    n = 3 - 3 * (k + offset)
    labels = []
    for _ in range(length):
        p = literal(x, n)
        labels.append(p)
        x -= p - 1
        n += 1
    return tuple(labels)


def first_wait(x, n):
    # Independent spatial factorization and next arrival calendar.
    waits = []
    for neighbor, even_arrival in ((x + 1, True), (x - 1, False)):
        for p in odd_factors(neighbor):
            residue = 0 if even_arrival else p + 2
            waits.append(1 + (residue - n - 1) % (2 * p))
    return min(waits) if waits else float("inf")


def phase(b, parity):
    return 1 if (b - parity) % 2 == 0 else -1


class Cylinder:
    def __init__(self, parity):
        self.parity = parity
        self.pin = {}
        self.excluded = defaultdict(set)
        self.possible = True

    def observe(self, b, c, label):
        sign = phase(b, self.parity)
        factors = odd_factors(2 * b + c - 3 * sign)
        if label != 1 and label not in factors:
            self.possible = False
        for p in factors:
            if label != 1 and p > label:
                continue
            if p == 3:
                eligible = b % 3 == sign % 3 and c % 3 == sign % 3
                if eligible != (label == 3):
                    self.possible = False
                continue
            residue = (b - sign) * pow(3, -1, p) % p
            if label == p:
                if p in self.pin and self.pin[p] != residue:
                    self.possible = False
                self.pin[p] = residue
            else:
                self.excluded[p].add(residue)

    def trace(self, offset, labels):
        b, c = 3 - 3 * offset, 6 * offset
        for label in labels:
            self.observe(b, c, label)
            b += 1
            c -= label - 1
        return b, c

    def density(self):
        if not self.possible:
            return Fraction()
        result = Fraction(1, 2)
        for p in self.pin.keys() | self.excluded.keys():
            excluded = self.excluded.get(p, set())
            if p in self.pin:
                size = int(self.pin[p] not in excluded)
            else:
                size = p - len(excluded)
            result *= Fraction(size, p)
        return result

    def accepts(self, k):
        return (self.possible and k % 2 == self.parity
                and all(k % p == r for p, r in self.pin.items())
                and all(k % p not in residues for p, residues in self.excluded.items()))


def two_prefixes(k, age):
    return (word(k, 0, age), word(k, 1, age + 3))


def full_period_audit():
    # 2*(5*7*11*13*17). For age <=2 every tested prime divides an
    # odd adjusted height of absolute value <=6+2*(5-1)+3=17.
    modulus = 2 * 5 * 7 * 11 * 13 * 17
    totals = []
    for age in (0, 1, 2):
        counts = Counter((k % 2, two_prefixes(k, age)) for k in range(1, modulus + 1))
        exact = []
        for (parity, paths), count in counts.items():
            cylinder = Cylinder(parity)
            for offset, labels in enumerate(paths):
                cylinder.trace(offset, labels)
            density = cylinder.density()
            assert density == Fraction(count, modulus)
            exact.append(density)
        assert sum(exact) == 1
        empirical_h = sum(count * log(modulus / count) for count in counts.values()) / modulus
        assert abs(empirical_h + sum(float(d) * log(float(d)) for d in exact)) < 1e-12
        totals.append((age, len(counts), modulus))
    return totals


def pair_table(k):
    if k % 2 == 0:
        if k % 11 == 8:
            return (1, 11, 1)
        return (1, 1, 7 if k % 7 == 5 else 1)
    if k % 5 == 0:
        return (1, 5, 3)
    return (1, 1, 13 if k % 13 == 1 else 1)


def rough(k, offsets, primes):
    return all((6 * k + c + s) % p for c in offsets for s in (-1, 1) for p in primes)


def rational_factors():
    primes = (3, 5, 7, 11, 13)
    period = 2 * prod(primes[1:])
    count = Counter()
    for k in range(1, period + 1):
        labels = word(k, 1, 3)
        assert labels == pair_table(k)
        offset = 6 - sum(p - 1 for p in labels)
        if rough(k, (0,), primes):
            count["single"] += 1
            count["merged"] += offset == 0
        if rough(k, (0, 6), primes):
            count["quad+"] += 1
            count["plus"] += offset == 6
        if rough(k, (0, -6), primes):
            count["quad-"] += 1
            count["minus"] += offset == -6
    assert count["quad+"] == count["quad-"]
    merged = Fraction(count["merged"], count["single"])
    split = Fraction(count["plus"] + count["minus"], count["quad+"])
    assert (merged, split, split / merged) == (Fraction(23, 90), Fraction(19, 18), Fraction(95, 23))
    return period, dict(count), str(merged), str(split)


def extended_cylinders(horizon):
    # One representative for each parity and prefix. Include even the rows
    # whose long simultaneous wait becomes impossible.
    keys = {(k % 2, pair_table(k)) for k in range(1, 2 * 5 * 7 * 11 * 13 + 1)}
    cylinders = {}
    for parity, labels in sorted(keys):
        cylinder = Cylinder(parity)
        b, older = cylinder.trace(1, labels)
        assert b == 3
        for offset in {0, older}:
            for j in range(horizon):
                cylinder.observe(b + j, offset, 1)
        cylinders[parity, labels] = (older, cylinder)
    return cylinders


def quiet_audit():
    rows = []
    for horizon in (1, 6, 32, 256, 2048):
        cylinders = extended_cylinders(horizon)
        mass = Counter()
        for offset, cylinder in cylinders.values():
            mass[offset == 0] += cylinder.density()
        if horizon <= 32:
            for k in range(1, 20001):
                labels = word(k, 1, 3)
                offset, cylinder = cylinders[k % 2, labels]
                centers = (6 * k, 6 * k + offset)
                n = 3 - 3 * k
                calendar = min(first_wait(x, n) for x in centers) > horizon
                direct = all(literal(x, n + j) == 1 for x in centers for j in range(horizon))
                assert calendar == direct == cylinder.accepts(k)
        rows.append((horizon, float(mass[True]), float(mass[False])))
    return rows


def replay_firsts(parity, length, firsts):
    known = {}
    result = []
    displacement = 0
    for j in range(length):
        sign = 1 if (parity + j) % 2 == 0 else -1
        if j in firsts:
            label = firsts[j]
            known[label] = (j, displacement, sign)
        else:
            eligible = [p for p, (i, old_displacement, old_sign) in known.items()
                        if (displacement - old_displacement) % p == 0
                        and (j - i - sign + old_sign) % p == 0]
            label = min(eligible, default=1)
        result.append(label)
        displacement += label
    return tuple(result)


def discovery_audit():
    repeated = 0
    ticks = 0
    for k in range(1, 5001):
        labels = word(k, 0, 128)
        firsts = {}
        seen = set()
        for i, label in enumerate(labels):
            if label > 1 and label not in seen:
                firsts[i] = label
                seen.add(label)
            elif label > 1:
                repeated += 1
        assert sum(label - 1 for label in seen) <= 2 * len(labels) + 6
        assert replay_firsts((3 - 3 * k) % 2, len(labels), firsts) == labels
        ticks += len(labels)
    assert repeated > 0
    return ticks, repeated


def first_move_mergers():
    examples = [
        (816282, (7, 31, 37), 628, 419),
        (113864602, (7, 31, 37, 67), 373, 251),
        (8995303532, (7, 31, 37, 67, 79), 1611, 3229),
    ]
    for k, labels, expected_wait, expected_next in examples:
        a, clock = 6 * k, 3 - 3 * k
        for p in labels:
            age = (p - 1) // 2
            assert word(k, (p - 1) // 6, age) == (1,) * (age - 1) + (p,)
            assert (clock - a) % p == 0
        assert first_wait(a, clock) == expected_wait
        assert all(literal(a, clock + j) == 1 for j in range(expected_wait - 1))
        assert literal(a, clock + expected_wait - 1) == expected_next
        assert expected_next not in labels
    return [(len(labels), 6*k, wait, following) for k, labels, wait, following in examples]


def birth_predecessors():
    checks = 0
    for k in range(1, 501):
        a, before = 6 * k, 2 - 3 * k
        # If the landing is a, any moving label divides a or a-2,
        # directly from the arrival-clock spatial rule.
        actual = {p for p in range(1, a + 2, 2) if literal(a + p - 1, before) == p}
        if k % 2 == 0:
            predicted = {1, *odd_factors(3 * k - 1)}
        else:
            predicted = {3} if k % 7 == 1 else {1, 3}
        assert actual == predicted
        checks += (a + 2) // 2
    return checks


def band_audit():
    # Six disjoint two-prime subsets. Construct a CRT translation and replay
    # the literal full selector, including the primes outside the chosen band.
    y, horizon = 2500, 3000
    bound = 2 * y + 10
    primes = [p for p in range(2, max(bound, 2 * horizon + 9) + 1)
              if all(p % d for d in range(2, isqrt(p) + 1))]
    pool = {p for p in primes if y <= p <= 3*y//2 and p % 210 == 1}
    assert pool == {2521, 2731, 3361, 3571}
    count = ticks = 0
    for selected in combinations(sorted(pool), 2):
        k, modulus = 0, 1
        centers = (0,) + tuple(p - 1 for p in selected)
        for q in primes:
            if q <= 7:
                residue = 0
            elif q in selected:
                residue = pow(3, -1, q)
            else:
                offsets = centers if q <= bound else (0,)
                excluded = {-(c+s) * pow(6, -1, q) % q for c in offsets for s in (-1, 1)}
                if q in pool:
                    excluded.add(pow(3, -1, q))
                residue = next(a for a in range(q) if a not in excluded)
            k += modulus * ((residue - k) * pow(modulus, -1, q) % q)
            modulus *= q
        assert {p for p in pool if (3*k-1) % p == 0} == set(selected)
        for p in selected:
            age = (p - 1) // 2
            assert word(k, (p-1)//6, age) == (1,) * (age - 1) + (p,)
            ticks += age
        assert all(literal(6*k, 3-3*k+j) == 1 for j in range(horizon))
        ticks += horizon
        count += 1
    return count, ticks


if __name__ == "__main__":
    print("complete periods (age, distinct histories with parity, roots):", full_period_audit())
    print("finite local coefficients:", rational_factors())
    print("CRT density (wait, merged and quiet, split and quiet):", quiet_audit())
    print("first-firing replay (ticks, repeated moves):", discovery_audit())
    print("one-step predecessor candidates:", birth_predecessors())
    print("simultaneous first moves (roots, center, next wait, next label):", first_move_mergers())
    print("single-band subsets and literal ticks:", band_audit())
