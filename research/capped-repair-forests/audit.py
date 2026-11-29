"""Finite checks for the stopped, reset-at-each-prime Negative MIN process.

python3 audit.py                 # frozen report, standard library only
python3 audit.py 6000 24000      # selected slabs; R is any integer >= 300
"""
from array import array
from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import combinations
from math import ceil, comb, gcd, isqrt, log, log1p
import json
import sys

THETA = 0.1
KAPPA = 2.93
SHADOW_LIMIT = 7
REACH = 3
DEFAULT_SLABS = (6000, 24000, 96000, 384000, 1536000, 6144000)


class Calendar:
    def __init__(self, limit):
        self.spf = array("I", [0]) * (limit // 2 + 1)
        for p in range(3, isqrt(limit) + 1, 2):
            if self.spf[p // 2]:
                continue
            for n in range(p * p, limit + 1, 2 * p):
                if not self.spf[n // 2]:
                    self.spf[n // 2] = p

    def least(self, odd):
        n = abs(odd)
        if n == 1:
            return sys.maxsize
        return self.spf[n // 2] or n

    def stage(self, x):
        return min(self.least(x - 1), self.least(x + 1))

    def relax(self, x, p, shadow=False):
        n = 3 - x // 2
        word = []
        while True:
            best = None
            for neighbor, even_gate in ((x + 1, True), (x - 1, False)):
                left = abs(neighbor)
                while left > 1:
                    q = self.least(left)
                    if q > p:
                        break
                    if not shadow or q <= SHADOW_LIMIT or q == p:
                        residue = 0 if even_gate else q + 2
                        arrival = n + 1 + (residue - n - 1) % (2 * q)
                        event = (arrival, q)
                        if best is None or event < best:
                            best = event
                    while left % q == 0:
                        left //= q
            if best is None:
                return x, tuple(word)
            n, winner = best
            x -= winner - 1
            assert x >= 0
            word.append(winner)


def literal(x, cutoff):
    # Independent integer-clock simulator. A full quiet window tests every gate.
    n = 3 - x // 2
    quiet = 0
    word = []
    while quiet < 2 * cutoff:
        n += 1
        candidate = gcd(n, x + 1) if n % 2 == 0 else gcd(n - 2, x - 1)
        winner = next((j for j in range(3, cutoff + 1, 2) if candidate % j == 0), 1)
        if winner == 1:
            quiet += 1
        else:
            x -= winner - 1
            word.append(winner)
            quiet = 0
    return x, tuple(word)


def tagged(R, K, cutoff):
    pos = {x: x for x in range(R, 2 * R + 1) if x % 6 == 0}
    for p in (5, 7, 11, 13, 17, 19):
        if p > cutoff:
            break
        fibers = defaultdict(list)
        for tag, x in pos.items():
            y, _ = literal(x, p)
            fibers[y].append(tag)
        pos = {tag: y for y, tags in fibers.items() if len(tags) <= K for tag in tags}
    counts = defaultdict(int)
    for y in pos.values():
        counts[y] += 1
    return dict(counts)


def close(x, y):
    assert abs(x - y) <= 3e-8 * max(1.0, abs(x), abs(y)), (x, y)


def run(R, K, cal, buckets, cutoff, band, oracle=False, prefix=False):
    first = 0 if prefix else (R + 5) // 6 * 6
    N = (2 * R - first) // 6 + 1
    mass = array("I", [0]) * (2 * R // 6 + 1)
    for x in range(first, 2 * R + 1, 6):
        mass[x // 6] = 1
    s = 1 + THETA

    @lru_cache(maxsize=8192)
    def power(m):
        return m ** s

    W = float(N)
    V = float(N)
    dead = 0
    deaths = 0
    missed = 0
    pending = set()  # shadow tag for a slab site deleted before its own least prime
    raw_log = 0.0
    D_total = 0.0
    log_reserve = 0.0
    ideal_Q = 0.0
    predeath_sources = 0
    band_count = defaultdict(int)
    internal_cost = 0.0
    short_internal_cost = 0.0
    mixed_cost = 0.0
    before_band = None
    band_clipped_shadow = 0.0
    band_clipped_other = 0.0
    max_stage = (0.0, 0)
    static_inside = live_inside = N
    site_sum = site_l1 = site_kl = static_live_l1 = 0.0
    static = 2 * R // 6 + 1
    initial_static = static
    floor_sites = max(1, ceil(N / log(R) ** 2), ceil(s ** (1 / THETA) * N / K))
    base_paid = excess_paid = capacity = 0.0
    log_base = log_excess = 0.0
    signed_slots = vacancies = vacancies_in_birth_interval = spread = log_slack = 0.0
    excess_by_kind = defaultdict(float)
    expensive_joins = 0
    macroscopic_light_charge = 0.0
    for p, sites in buckets.items():
        if p > cutoff:
            continue
        ideal_Q += 2.0 / p
        in_band = p >= band
        if in_band and before_band is None:
            before_band = V
        incoming = defaultdict(list)
        active_power = 0.0
        n_active = 0
        missing_inside = inside_candidates = inside_active = 0
        old_inside = live_inside
        for x in sites:
            w = mass[x // 6]
            if x >= first:
                inside_candidates += 1
                if in_band:
                    band_count["static_slab"] += 1
                if not w:
                    assert x in pending
                    missed += 1
                    missing_inside += 1
                    if in_band:
                        band_count["missing_slab"] += 1
            if not w:
                continue
            predeath_sources += 1
            n_active += 1
            if x >= first:
                inside_active += 1
                live_inside -= 1
            y, word = cal.relax(x, p)
            assert word and word[0] == p and 0 <= y < x and y % 6 == 0
            assert cal.stage(y) > p
            short = x - y <= REACH * p
            predictable = False
            if in_band:
                shadow_y, _ = cal.relax(x, p, shadow=True)
                predictable = shadow_y == y
                confined = all(q <= SHADOW_LIMIT or q == p for q in word)
                assert not confined or predictable
                band_count["occupied_all"] += 1
                band_count["occupied_slab"] += int(x >= first)
                band_count["at_most_three_moves"] += int(len(word) <= 3)
                if len(word) <= 3:
                    displacement = 0
                    pins = {}
                    for q in word:
                        sign = 1 if (x - displacement) % q == 1 else -1
                        residue = (displacement + sign) % q
                        assert x % q == residue and pins.get(q, residue) == residue
                        pins[q] = residue
                        displacement += q - 1
                    assert x - displacement == y
                    band_count["short_word_pin_checks"] += len(word)
                band_count["shadow_equal"] += int(predictable)
                band_count["shadow_alphabet_only"] += int(confined)
                band_count["short_edges"] += int(short)
            incoming[y].append((x, w, short, predictable))
            active_power += power(w)
            mass[x // 6] = 0
        if in_band:
            active_sites = sorted(x for group in incoming.values() for x, _, _, _ in group)
            left = 0
            for right, x in enumerate(active_sites):
                while x - active_sites[left] > REACH * p:
                    left += 1
                band_count["close_source_pairs"] += right - left
        assert 0 <= static_inside - old_inside <= deaths
        site_rate = inside_active / max(old_inside, floor_sites)
        static_rate = inside_candidates / max(static_inside, floor_sites)
        site_sum += site_rate
        nominal = 2 / p
        site_l1 += abs(site_rate - nominal)
        static_live_l1 += abs(site_rate - static_rate)
        if site_rate:
            site_kl += site_rate * log(site_rate / nominal)
        if site_rate < 1:
            site_kl += (1 - site_rate) * (log1p(-site_rate) - log1p(-nominal))
        static_inside -= inside_candidates
        old_W, old_V = W, V
        effective_sites = max(static, floor_sites)
        t = N / effective_sites
        assert V / N >= t ** THETA - 1e-8
        allowance = (2 ** s - 2) * t ** s
        cap_power = K ** THETA
        capacity += (2 ** s - 2) * len(sites) / effective_sites
        static -= len(sites)
        stage_paid = 0.0
        stage_base = 0.0

        def clipped_power(m):
            return m * min(m, K) ** THETA

        def join(a, b, kind):
            nonlocal base_paid, excess_paid, expensive_joins, stage_paid, stage_base, macroscopic_light_charge
            cost = clipped_power(a + b) - clipped_power(a) - clipped_power(b)
            assert -1e-7 <= cost <= s * cap_power * min(a, b) + 1e-6
            cost = max(0.0, cost)
            stage_paid += cost
            stage_base += min(cost, allowance) / old_V
            base_paid += min(cost, allowance) / old_V
            above = max(0.0, cost - allowance)
            excess_paid += above / old_V
            excess_by_kind[kind] += above / old_V
            if above > 1e-7:
                expensive_joins += 1
                assert max(a, b) > t and min(a, b) > allowance / (s * cap_power) - 1e-7
            if in_band and min(a, b) <= log(R) ** 1.5:
                macroscopic_light_charge += cost / old_V
            return a + b
        raw_increase = 0.0
        clipped_increase = 0.0
        removed_power = 0.0
        for y, group in incoming.items():
            a = mass[y // 6]
            v = sum(w for _, w, _, _ in group)
            b = a + v
            originals = sum(power(w) for _, w, _, _ in group)
            internal = power(v) - originals
            mixed = power(b) - power(v) - power(a)
            raw_increase += internal + mixed
            clipped = b * min(b, K) ** THETA - originals - power(a)
            assert clipped > -1e-7
            clipped_increase += clipped
            # This binary tree defines the reported excess. Zero is a dummy stationary mass.
            local_mass = 0
            for _, w, short, predicted in group:
                if short and not predicted:
                    local_mass = join(local_mass, w, "internal_short")
            acc = join(a, local_mass, "stationary_short") if local_mass else a
            for _, w, short, predicted in group:
                if not short and not predicted:
                    acc = join(acc, w, "long")
            for _, w, _, predicted in group:
                if predicted:
                    acc = join(acc, w, "shadow")
            assert acc == b
            if in_band:
                local = [row for row in group if row[2]]
                local_power = power(sum(row[1] for row in local)) - sum(power(row[1]) for row in local)
                internal_cost += internal / N
                short_internal_cost += local_power / N
                mixed_cost += mixed / N
                pairs = comb(len(local), 2)
                band_count["short_colliding_pairs"] += pairs
                band_count["all_colliding_pairs"] += comb(len(group), 2)
                assert local_power <= (2 ** s - 2) * power(K) * pairs + 1e-6
                for left_row, right_row in combinations(local, 2):
                    x1, x2 = sorted((left_row[0], right_row[0]))
                    assert x2 - x1 <= REACH * p
                    e1 = 1 if x1 % p == 1 else -1
                    e2 = 1 if x2 % p == 1 else -1
                    h, remainder = divmod(x2 - x1 - (e2 - e1), p)
                    assert not remainder and 1 <= h <= REACH + 1
                # Add the shadow-predicted edges last, so the bound tests interactions
                # with an already crowded destination, including over-cap batches.
                unknown_mass = sum(row[1] for row in group if not row[3])
                unknown_orig = sum(power(row[1]) for row in group if not row[3])
                other_part = clipped_power(a + unknown_mass) - power(a) - unknown_orig
                known_part = clipped - other_part
                n_known = sum(row[3] for row in group)
                assert -1e-7 <= known_part <= s * power(K) * n_known + 1e-6
                band_clipped_shadow += known_part / N
                band_clipped_other += other_part / N
            if b > K:
                dead += b
                deaths += 1
                removed_power += power(b)
                mass[y // 6] = 0
                if y >= first:
                    live_inside -= int(a > 0)
                    pending.add(y)
            else:
                mass[y // 6] = b
                live_inside += int(y >= first and not a)
        close(stage_paid, clipped_increase)
        g = old_V / (N * t ** THETA)
        unit = (2 ** s - 2) / effective_sites
        relative = clipped_increase / old_V
        log_base += log1p(stage_base)
        log_excess += log1p(max(0.0, relative - stage_base) / (1 + stage_base))
        signed_slots += relative - unit * n_active / g
        vacancies += unit * (len(sites) - n_active) / g
        vacancies_in_birth_interval += unit * missing_inside / g
        spread += unit * len(sites) * (1 - 1 / g)
        log_slack += relative - log1p(relative)
        d = raw_increase / old_W if old_W > 0.5 else 0.0
        if old_W < 0.5:
            assert not incoming
        W += raw_increase - removed_power
        V += clipped_increase
        close(V, W + K ** THETA * dead)
        D_total += d
        raw_log += log1p(d)
        log_reserve += log(V / old_V)
        if active_power:
            ratio = raw_increase / ((2 ** s - 2) * active_power)
            max_stage = max(max_stage, (ratio, p))
        if in_band:
            assert band_count["short_colliding_pairs"] <= band_count["close_source_pairs"]
    assert sum(mass) + dead == N and missed <= deaths <= N // (K + 1)
    assert band_count["static_slab"] - band_count["occupied_slab"] == band_count["missing_slab"]
    close(W, sum(power(m) for m in mass if m))
    assert live_inside == sum(w > 0 for w in mass[first // 6:])
    assert static_live_l1 <= 5 * deaths / floor_sites + 1e-7
    close(log_reserve, log(V / N))
    assert vacancies_in_birth_interval <= (2 ** s - 2) * deaths / floor_sites + 1e-7
    if prefix:
        close(vacancies, vacancies_in_birth_interval)
    close(log_reserve, log_base + log_excess)
    close(log_reserve, capacity + signed_slots - vacancies - spread - log_slack)
    assert log_reserve <= base_paid + excess_paid + 1e-7
    assert base_paid <= capacity + 1e-7
    assert capacity <= (2 ** s - 2) * (1 + max(0.0, log(initial_static / floor_sites))) + 1e-7
    close(band_clipped_shadow + band_clipped_other, (V - (V if before_band is None else before_band)) / N)
    if oracle:
        assert {6 * j: w for j, w in enumerate(mass) if w} == tagged(R, K, cutoff)
    def fmt(v):
        return round(v, 9)
    return dict(R=R, initial_domain="prefix" if prefix else "dyadic", N=N, K=K, z=cutoff, band_from=band, deleted_roots=dead,
                deletion_events=deaths, missing_slab_all_stages=missed, edges_all_stages=predeath_sources,
                max_live_mass=max(mass), D_sum=fmt(D_total), log1pD_sum=fmt(raw_log),
                D_sum_over_theta_Q=fmt(D_total / (THETA * ideal_Q)),
                log_V=fmt(log_reserve), baseline_paid=fmt(base_paid), excess_paid=fmt(excess_paid),
                static_capacity_bound=fmt(capacity), expensive_joins=expensive_joins,
                site_activation_sum=fmt(site_sum), nominal_two_over_p_sum=fmt(ideal_Q),
                site_activation_L1=fmt(site_l1), site_activation_Bernoulli_KL=fmt(site_kl),
                occupied_vs_static_rate_L1=fmt(static_live_l1),
                log_baseline=fmt(log_base), log_excess=fmt(log_excess),
                signed_slots=fmt(signed_slots), vacant_slots=fmt(vacancies),
                vacant_inside_birth_interval=fmt(vacancies_in_birth_interval), moment_spread_credit=fmt(spread),
                log_slack=fmt(log_slack), log_V_minus_capacity=fmt(log_reserve - capacity),
                excess_by_tree_part={k:fmt(v) for k,v in sorted(excess_by_kind.items())},
                band_light_charge=fmt(macroscopic_light_charge), max_stage_over_ideal=fmt(max_stage[0]), max_stage_p=max_stage[1],
                band=dict(sorted(band_count.items())), band_internal_over_N=fmt(internal_cost),
                band_short_internal_over_N=fmt(short_internal_cost), band_mixed_over_N=fmt(mixed_cost),
                band_shadow_clipped_over_N=fmt(band_clipped_shadow),
                band_other_clipped_over_N=fmt(band_clipped_other))


def prepare(R, cutoff):
    cal = Calendar(2 * R + 1)
    primes = [p for p in range(5, cutoff + 1, 2) if cal.least(p) == p]
    buckets = {p: [] for p in primes}
    for x in range(6, 2 * R + 1, 6):
        p = cal.stage(x)
        if p <= cutoff:
            buckets[p].append(x)
    return cal, buckets


def prefix_counterexample():
    # Certify log(V) > U without floating-point logs or roots.
    R, K, z = 378, 184, 13
    masses = tagged(R, K, z)
    histogram = Counter(masses.values())
    assert dict(histogram) == {1: 4, 2: 4, 3: 2, 4: 2, 5: 3, 7: 2, 9: 1}
    _, buckets = prepare(R, z)
    static = 127
    fraction = Fraction()
    for sites in buckets.values():
        fraction += Fraction(len(sites), static)
        static -= len(sites)
    assert fraction == Fraction(112439, 108585)
    scale = 10 ** 8

    def tenth_lower(n):
        lo, hi = scale, n * scale + 1
        target = n * scale ** 10
        while hi - lo > 1:
            mid = (lo + hi) // 2
            if mid ** 10 <= target:
                lo = mid
            else:
                hi = mid
        assert lo ** 10 <= target < (lo + 1) ** 10
        return Fraction(lo, scale)

    v_lower = sum(count * n * tenth_lower(n) for n, count in histogram.items()) / 64
    r = (v_lower - 1) / (v_lower + 1)
    log_lower = 2 * (r + r ** 3 / 3)
    u_upper = 2 * (tenth_lower(2) + Fraction(1, scale) - 1) * fraction
    assert log_lower > Fraction(14920, 100000) > Fraction(14865, 100000) > u_upper
    return dict(R=R, z=z, K=K, sites_lost_fraction=str(fraction),
                histogram=dict(sorted(histogram.items())),
                rational_log_V_above="14920/100000", rational_U_below="14865/100000")


def controls():
    # Congruence includes the parity of the canonical clock and the factor 3.
    cal = Calendar(4 * 3 * 5 * 7 * 19 + 1201)
    literal_checks = 0
    phase_checks = 0
    for x in range(6, 1201, 6):
        for p in (3, 5, 7, 11, 13, 17, 19):
            assert literal(x, p) == cal.relax(x, p)
            literal_checks += 1
        for p in (11, 19):
            translation = 4 * 3 * 5 * 7 * p
            a, word = cal.relax(x, p, shadow=True)
            b, word2 = cal.relax(x + translation, p, shadow=True)
            assert b - a == translation and word == word2
            phase_checks += 1
    explicit = {x: list(cal.relax(x, 7)) for x in (72, 78, 90)}
    assert explicit == {72: [72, ()], 78: [72, (7,)], 90: [72, (7, 5, 3, 7)]}
    assert all(cal.stage(x) >= 7 for x in explicit)
    assert 3 ** THETA - 1 > (2 / 3) * (2 ** (1 + THETA) - 2)
    cal2, buckets = prepare(300, 19)
    for k in (2, 4, 9, 300):
        run(300, k, cal2, buckets, 19, 11, oracle=True)
    return dict(literal_trajectory_checks=literal_checks, translated_shadow_word_checks=phase_checks,
                tagged_cap_controls=4, p7_inputs=explicit, signed_prefix_counterexample=prefix_counterexample())


def main():
    slabs = tuple(map(int, sys.argv[1:])) or DEFAULT_SLABS
    if any(r < 300 for r in slabs):
        raise ValueError("slabs must have integer R >= 300")
    report = dict(theta=THETA, kappa=KAPPA, reach_in_units_of_p=REACH, shadow_primes_through=SHADOW_LIMIT,
                  controls=controls(), runs=[], prefix_runs=[])
    for R in slabs:
        z = isqrt(2 * R + 1) // 2
        band = max(11, isqrt(z) + 1)
        cal, buckets = prepare(R, z)
        standard_cap = int(log(R) ** KAPPA)
        for K in (32, standard_cap):
            report["runs"].append(run(R, K, cal, buckets, z, band))
        for K in ((128, standard_cap) if R == 6144000 else (standard_cap,)):
            report["prefix_runs"].append(run(R, K, cal, buckets, z, band, prefix=True))
    print(json.dumps(report, indent=2, ensure_ascii=True))


if __name__ == "__main__":
    main()
