#!/usr/bin/env python3
"""Finite checks for square-root-factor-transport.md. Run with Python 3.9+."""
from array import array
from collections import Counter
from functools import lru_cache
from math import isqrt
import json


def least_factors(bound):
    sieve = array("I", [0]) * (bound + 1)
    for p in range(2, isqrt(bound) + 1):
        if sieve[p]:
            continue
        for n in range(p * p, bound + 1, p):
            if not sieve[n]:
                sieve[n] = p
    return sieve


def trial_factors(n):
    n = abs(n)
    factors = []
    p = 2
    while p * p <= n:
        while n % p == 0:
            factors.append(p)
            n //= p
        p += 1
    return factors + ([n] if n > 1 else [])


class Lattice:
    def __init__(self, x, v, z):
        self.x = x
        self.v = v
        self.z = z
        self.ceiling = 2 * x + 1
        self.root_cut = isqrt(self.ceiling)
        self.spf = least_factors(self.ceiling + 1)

    def least(self, n):
        return self.spf[n] or n

    def factors(self, n):
        n = abs(n)
        out = []
        while n > 1:
            p = self.least(n)
            out.append(p)
            n //= p
        return out

    def label(self, s):
        return min(self.least(s - 1), self.least(s + 1))

    def step(self, s):
        q = self.label(s)
        d = q - 1 if q % 6 == 1 else q + 1
        return s - d

    def stop(self, s, cutoff):
        while s and self.label(s) <= cutoff:
            s = self.step(s)
        return s

    def markers(self, s):
        factors = [self.factors(s + e) for e in (-1, 1)]
        result = []
        for side in factors:
            large = [p for p in side if p * p > self.ceiling]
            assert len(large) <= 1
            result.append(large[0] if large else 0)
        return tuple(result)

    def tags(self):
        lower = (3 * self.x + 1) // 2
        for b in range(lower + (132 - lower) % 210, 2 * self.x + 1, 210):
            if self.least(b - 1) != b - 1:
                continue
            if any(7 <= p <= self.z and (p != 7 or j != 1)
                   for j in range(-2, 3) for p in self.factors(b + j)):
                continue
            assert self.label(b) == 7 and self.step(b) == b - 6
            yield b


def exhaustive(x):
    lattice = Lattice(x, 7, 7)
    checked = Counter()
    # Independent root construction, without applying cutoffs or the SPF sieve.
    @lru_cache(maxsize=None)
    def trial_root(s):
        q = min(trial_factors(s - 1)[0], trial_factors(s + 1)[0])
        d = 6 * ((q + 3) // 6)
        assert 0 < d <= s
        return s if d == s else trial_root(s - d)

    for s in range(6, 2 * x + 1, 6):
        frozen = lattice.stop(s, lattice.root_cut)
        root = trial_root(s)
        expected = (root - 1) ** 2 > lattice.ceiling
        for j, e in enumerate((-1, 1)):
            direct = [p for p in trial_factors(frozen + e) if p * p > lattice.ceiling]
            assert len(direct) == int(expected) == int(bool(lattice.markers(frozen)[j]))
        assert frozen == (root if expected else 0)
        checked["large_root" if expected else "absorbed"] += 1
        checked["equality_labels"] += lattice.label(s) ** 2 == lattice.ceiling
    return {"X": x, **checked}


def audit(x, v, z):
    lattice = Lattice(x, v, z)
    counts = Counter()
    example = None
    for b in lattice.tags():
        counts["tags"] += 1
        s = lattice.stop(b - 6, v)
        assert s > 0 and lattice.label(s) > v
        old = lattice.markers(s)
        if all(old):
            counts["two_factors_at_low_stop"] += 1
        interior = all(p and p**20 > x**11 and p**20 < x**19 for p in old)
        counts["two_interior_at_low_stop"] += interior
        q = lattice.label(s)
        if q <= lattice.root_cut:
            counts["nonterminal_renewals"] += 1
            next_vertex = lattice.step(s)
            t = lattice.stop(next_vertex, v)
            assert t > 0
            new = lattice.markers(t)
            if q > next_vertex - t + 3:
                assert all((t + e) % q for e in (-1, 1))
                counts["unit_after_repair_checks"] += 1
            if all(new):
                counts["two_factors_after_renewal"] += 1
            if s - t + 2 < lattice.root_cut:
                assert not ((set(old) & set(new)) - {0})
                counts["disjoint_marker_checks"] += 1
            if old[0] and new[0] and old[0] != new[0]:
                counts["minus_replacements"] += 1
            if interior:
                assert q <= max((s-1)//old[0], (s+1)//old[1])
            if example is None and interior and all(new) and s - t + 2 < min(old):
                example = {"B": b, "S": s, "q": q, "T": t, "old": old, "new": new,
                           "old_factorizations": [trial_factors(s-1),trial_factors(s+1)],
                           "new_factorizations": [trial_factors(t-1),trial_factors(t+1)]}

        # Compare the chronological path and signed factor changes with the frozen bit.
        cur = s
        previous_record = 0
        high_record = False
        losses, gains = [0, 0], [0, 0]
        while cur:
            q = lattice.label(cur)
            nxt = lattice.step(cur)
            if q > previous_record:
                previous_record = q
                high_record |= q * q > lattice.ceiling
            if q * q > lattice.ceiling:
                assert not nxt and cur == q + 1
            else:
                before, after = lattice.markers(cur), lattice.markers(nxt)
                for i in range(2):
                    losses[i] += bool(before[i]) and not after[i]
                    gains[i] += bool(after[i]) and not before[i]
            cur = nxt
            counts["path_steps"] += 1
        frozen = lattice.stop(s, lattice.root_cut)
        for i, factor in enumerate(lattice.markers(frozen)):
            assert bool(factor) == high_record
            assert int(bool(old[i])) + gains[i] - losses[i] == int(high_record)
        counts["large_root"] += high_record
    return {"X": x, "v": v, "z": z, **counts, "example": example}


def nested_example():
    qs = (211, 265861)
    assert all(trial_factors(q) == [q] for q in qs)
    modulus, residue, offset = 210, 132, 24
    for q in qs:
        assert (q - 1) % modulus == 0
        residue += modulus * (((offset - 1 - residue) * pow(modulus, -1, q)) % q)
        offset += q - 1
        modulus *= q

    sieve = least_factors(qs[-1])
    primes = [p for p in range(2, qs[-1] + 1) if not sieve[p]]
    for i in range(1, 50001):
        b = residue + i * modulus
        x = 5 * b // 9
        if qs[-1] ** 2 >= 2 * x + 1:
            continue
        vertices = [b - 24, b - 24 - (qs[0] - 1), b - offset]
        if any((b + j) % p == 0 for p in (11, 13, 17, 19) for j in range(-2, 3)):
            continue
        if any(any(s % p in (1, p - 1) for p in primes if p < q)
               for s, q in zip(vertices, qs)):
            continue
        if trial_factors(b - 1) != [b - 1]:
            continue
        sides = [trial_factors(s - 1) for s in vertices]
        factors = [fs[-1] if fs[-1] ** 2 > 2 * x + 1 else 0 for fs in sides]
        if len(set(factors) - {0}) < 2:
            continue
        assert b % 210 == 132 and 3*x <= 2*b <= 4*x
        for j, s in enumerate(vertices):
            assert all((s - 1) % p for p in [2, 3, 5, 7, *qs])
            assert all(s % qs[h] == 0 for h in range(j))
            if j < len(qs):
                assert (s + 1) % qs[j] == 0
                assert s - qs[j] + 1 == vertices[j+1]
        return {"B": b, "X": x, "v": 7, "z": 19, "pins": qs,
                "modulus": modulus, "phase": residue, "vertices": vertices,
                "minus_factorizations": sides, "square_root_factors": factors}
    raise AssertionError("no explicit two-record example in the finite search interval")



def cut_audit(x, margin, radius):
    lattice = Lattice(x, 7, 7)
    cut = lattice.root_cut + 2 + margin
    origins = list(range(6 * (cut//6 + 1), min(2*x, cut + 600) + 1, 6))
    edges = {s: [] for s in range(6, 2*x + 1, 6)
             if s > cut >= lattice.step(s) > 0}
    failures = 0
    for origin in origins:
        s = origin
        crossing = None
        while True:
            q = lattice.label(s)
            nxt = lattice.step(s)
            if not nxt:
                break
            if s > cut >= nxt:
                assert crossing is None and s in edges
                crossing = s
                edges[s].append(origin)
            s = nxt
        if q*q <= lattice.ceiling:
            failures += 1
            assert crossing is not None
    near = far = 0
    for family in edges.values():
        for a in family:
            for b in family:
                if 0 < abs(a-b) <= radius:
                    near += 1
                elif abs(a-b) > radius:
                    far += 1
    crossed = sum(map(len, edges.values()))
    assert near + far + crossed == sum(len(group)**2 for group in edges.values())
    max_near = max(sum(0 < abs(a-b) <= radius for b in origins) for a in origins)
    assert near <= len(origins) * max_near
    assert failures**2 <= len(edges)*(crossed + near + far)
    return {"X": x, "cut": cut, "origins": len(origins), "all_crossing_edges": len(edges),
            "failed": failures, "crossed": crossed, "radius": radius,
            "ordered_near_pairs": near, "ordered_far_pairs": far}


def disjoint_merger():
    lattice = Lattice(1000000, 17, 43)
    origins = [1595082, 1598022]
    tags = set(lattice.tags())
    assert all(b in tags for b in origins)
    width = 96
    paths, prefixes = [], []
    for origin in origins:
        s = origin
        path, prefix = [], set()
        while s:
            path.append(s)
            if origin - s <= width:
                prefix.update(p for p in lattice.markers(s) if p)
            s = lattice.step(s)
        paths.append(path)
        prefixes.append(prefix)
    common = max(set(paths[0]) & set(paths[1]))
    assert common == 1595058 and lattice.step(common) == 1595040
    assert all(prefixes) and prefixes[0].isdisjoint(prefixes[1])
    return {"X": lattice.x, "v": lattice.v, "z": lattice.z, "origins": origins,
            "width": width, "prefix_factors": [sorted(ps) for ps in prefixes],
            "first_common_vertex": common, "next_vertex": lattice.step(common),
            "root": paths[0][-1]}



def strip_audit(x, cutoff):
    lattice = Lattice(x, cutoff, cutoff)
    z_squared = lattice.ceiling * cutoff**2
    # Z/2 <= s <= 3Z/4 using integers, including both endpoints.
    def in_strip(s):
        return 4*s*s >= z_squared and 16*s*s <= 9*z_squared

    z_floor = isqrt(z_squared)
    tested = 0
    single_sides = [0, 0]
    hits = set()
    for s in range(6, z_floor + 1, 6):
        if not in_strip(s) or lattice.label(s) <= cutoff:
            continue
        tested += 1
        large = lattice.markers(s)
        for i, e in enumerate((-1, 1)):
            prime = trial_factors(s + e) == [s + e]
            assert prime == bool(large[i])
            single_sides[i] += prime
        if all(large):
            hits.add(s)
            assert lattice.step(s) == 0 and lattice.label(s)**2 > lattice.ceiling

    origins = range(6*((z_floor//2 + 5)//6), z_floor + 1, 6)
    visits = hit_visits = root_count = 0
    for origin in origins:
        s = origin
        while True:
            if in_strip(s) and lattice.label(s) > cutoff:
                visits += 1
                hit_visits += s in hits
            next_s = lattice.step(s)
            if next_s == 0:
                root_count += in_strip(s) and lattice.label(s)**2 > lattice.ceiling
                break
            s = next_s
    assert root_count == hit_visits
    return {"X": x, "u": cutoff, "trial_vertices": tested, "prime_sides": single_sides,
            "twin_vertices": len(hits), "origins": len(origins),
            "origin_weighted_visits": visits, "roots_in_strip": root_count}


if __name__ == "__main__":
    print(json.dumps({"exhaustive": [exhaustive(x) for x in (24, 84, 5100, 12200)],
                      "tags": [audit(x, v, z) for x, v, z in
                               ((300000, 13, 37), (1000000, 17, 43), (3000000, 19, 67))],
                      "nested_crt": nested_example(),
                      "low_cuts": [cut_audit(x, gap, radius) for x, gap, radius in
                                   ((5832, 0, 6), (61250, 0, 12), (61250, 6, 18))],
                      "disjoint_merger": disjoint_merger(),
                      "trial_strips": [strip_audit(300000, u) for u in (5, 7, 11)]}, indent=2))
