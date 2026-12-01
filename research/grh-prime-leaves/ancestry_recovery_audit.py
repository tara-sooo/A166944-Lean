#!/usr/bin/env python3
"""Finite arithmetic and forest checks for the birth-block and recovery notes (Python 3.9+)."""
from array import array
from collections import Counter, defaultdict
from math import exp, expm1, isclose, isqrt, log
from random import Random
import json


def same(a, b):
    assert isclose(a, b, rel_tol=2e-10, abs_tol=2e-9), (a, b)


def xlogx(n):
    return n * log(n) if n else 0.0


def ent(a, b):
    return xlogx(a + b) - xlogx(a) - xlogx(b)


def occupancy(n, t):
    return -expm1(-t * n)


class Arithmetic:
    def __init__(self, x, z):
        self.x = x
        limit = 2 * x + 3 * isqrt(2 * x + 1) + 110
        sp = array("I", [0]) * (limit + 1)
        for p in range(2, isqrt(limit) + 1):
            if not sp[p]:
                for k in range(p * p, limit + 1, p):
                    if not sp[k]:
                        sp[k] = p
        self.sp = sp
        self.filter_primes = [p for p in range(7, z + 1) if not sp[p]]
        self.nonleaves = bytearray(2 * x // 6 + 1)
        # Any non-root preimage of b <= 2x differs from b by at most sqrt(src+1)+1.
        for b in range(6, limit - 1, 6):
            dst = self.raw(b)
            if 0 < dst <= 2 * x:
                self.nonleaves[dst // 6] = 1

    def label(self, b):
        return min(self.sp[b - 1] or b - 1, self.sp[b + 1] or b + 1)

    def raw(self, b):
        q = self.label(b)
        return b - (q - 1 if q % 6 == 1 else q + 1)

    def macro(self, b):
        dst = self.raw(b)
        while dst and self.label(dst) <= 7:
            dst = self.raw(dst)
        return dst

    def origins(self, lo, hi, leaves):
        return [b for b in range(lo + (12 - lo) % 30, hi + 1, 30)
                if (not leaves or not self.nonleaves[b // 6])
                and all((b + j) % p for p in self.filter_primes for j in range(-2, 3))]

    def prime(self, b):
        return self.sp[b - 1] == 0


def tree(graph, tags, cut, block, macro, local=False):
    """Independent traces determine the used real edges; aggregate their births downwards."""
    successor = {}
    step = graph.macro if macro else graph.raw
    for origin in tags:
        assert origin >= cut
        b = origin
        while b not in successor:
            target = step(b)
            if b < cut:
                successor[b] = ("exit", b)
            elif not target:
                assert graph.prime(b) and not graph.sp[b + 1]
                successor[b] = ("root", b)
            elif local and block(b) != block(target):
                successor[b] = ("port", b, target)
            else:
                assert 0 < target < b
                successor[b] = target
                b = target
                continue
            break

    waiting = defaultdict(list)
    for b in tags:
        waiting[b].append((0, (b,)))
    terminals, joins = {}, []
    for b in sorted(successor, reverse=True):
        parts = waiting.pop(b)
        # Virtual birth branches are fixed and placed after the real incoming branches.
        parts.sort(key=lambda item: (2 if not item[0] else int(graph.label(item[0]) <= 97),
                                     item[0]))
        combined = parts[0][1]
        for _, branch in parts[1:]:
            joins.append((b, combined, branch))
            combined += branch
        dest = successor[b]
        if isinstance(dest, tuple):
            terminals[dest] = combined
        else:
            waiting[dest].append((b, combined))
    assert not waiting and sum(map(len, terminals.values())) == len(tags)
    return terminals, joins


def audit_entropy(terms, joins, prime, block, tags):
    rough_total, true_total = len(tags), len(prime)
    assert 0 < true_total <= rough_total
    minimum_share = {b: 1.0 for b in tags}
    mixing = linear = total_kl = selected_mixing = selected_linear = 0.0
    small_tree_entropy = tv_mass = 0.0
    total_occ = 0.0
    for k, (v, left, right) in enumerate(joins):
        children = (left, right)
        rc = [Counter(map(block, side)) for side in children]
        nc = [Counter(block(b) for b in side if b in prime) for side in children]
        union_r, union_n = rc[0] + rc[1], nc[0] + nc[1]
        r = [len(side) for side in children]
        n = [sum(group.values()) for group in nc]
        rv, nv = sum(r), sum(n)
        true_h = ent(*n)
        cost = sum(n[i] * log(rv / r[i]) for i in (0, 1))
        assert cost + 1e-9 >= true_h
        total_kl += cost - true_h
        mix = true_h - sum(ent(nc[0][j], nc[1][j]) for j in union_n)
        geo = cost - sum(nc[i][j] * log(union_r[j] / rc[i][j])
                         for i in (0, 1) for j in nc[i])
        assert -1e-8 <= mix <= nv * log(2) + 1e-8
        mixing += mix
        linear += geo
        if (k + v // 6) % 3 == 0:
            selected_mixing += mix
            selected_linear += geo
        if rv <= 5:
            small_tree_entropy += true_h
        if nv and abs(n[0] / nv - r[0] / rv) > .2:
            tv_mass += nv
        for side in children:
            for b in side:
                minimum_share[b] = min(minimum_share[b], union_r[block(b)] / rv)
        total_occ += occupancy(n[0], .17) * occupancy(n[1], .17)

    budget = true_total * log(rough_total / true_total)
    terminal_kl = terminal_h = terminal_geo = terminal_occ = 0.0
    for members in terms.values():
        counts = Counter(block(b) for b in members)
        pc = Counter(block(b) for b in members if b in prime)
        nt = sum(pc.values())
        if nt:
            terminal_kl += nt * log(len(members) / nt)
        terminal_h += xlogx(nt) - sum(map(xlogx, pc.values()))
        terminal_geo += sum(nj * log(len(members) / counts[j]) for j, nj in pc.items())
        terminal_occ += occupancy(nt, .17)
    same(total_kl, terminal_kl)
    same(mixing, terminal_h)
    same(linear, terminal_geo)
    same(occupancy(1, .17) * true_total, terminal_occ + total_occ)
    assert total_kl <= budget + 1e-8
    assert max(abs(mixing - linear), abs(selected_mixing - selected_linear)) <= budget + 1e-8
    assert small_tree_entropy <= true_total * log(5) + 1e-8
    assert 2 * .2 ** 2 * tv_mass <= total_kl + 1e-8
    return minimum_share, {"joins": len(joins), "mixing": round(mixing, 7),
                           "linear": round(linear, 7), "KL": round(total_kl, 7)}


def audit_recovery(terms, tags, prime, block, minimum_share):
    n = len(prime)
    cap = max(Counter(map(block, prime)).values())
    exits = sum(key[0] == "exit" for key in terms)
    successful = {b for key, members in terms.items() if key[0] == "root" for b in members}
    roots = sum(key[0] == "root" and bool(prime.intersection(members))
                for key, members in terms.items())
    recovery_hits = recovery_checks = 0
    for delta, gamma in ((.25, .5), (.49, .5), (.4, 2/3), (.1, .25)):
        recover = set()
        for members in terms.values():
            counts = Counter(map(block, members))
            recover.update(b for b in members if minimum_share[b] <= delta
                           and counts[block(b)] >= gamma * len(members) - 1e-12)
        assert len(recover) <= len(tags) * delta / gamma + 1e-8
        assert len(recover & prime) / n <= len(tags) * delta / (n * gamma) + 1e-8
        recovery_hits += len(recover)
        recovery_checks += 1
    list_checks, first_result = 0, None
    for m in (1, 2, 4):
        for kind in ("top", "threshold"):
            listed = set()
            for members in terms.values():
                counts = Counter(map(block, members))
                ranks = sorted(counts, key=lambda j: (-counts[j], j))
                keep = set(ranks[:m]) if kind == "top" else {
                    j for j in ranks if counts[j] * m >= len(members)}
                assert len(keep) <= m
                listed.update(b for b in members if block(b) in keep)
            marked = listed & prime
            assert len(marked) <= (roots + exits) * m * cap
            assert len(marked) - m * exits * cap <= len(successful & prime)
            # Exact lower Fréchet bound, then its Lipschitz transfer for an arbitrary test rate.
            cells = defaultdict(list)
            for b in tags:
                cells[(b // 240, b % 210)].append(b)
            exact = proxy = discrepancy = 0.0
            density = n / len(tags)
            for members in cells.values():
                nc, misses = len(prime.intersection(members)), len(set(members) - listed)
                exact += max(0, nc - misses)
                proxy += max(0, density * len(members) - misses)
                discrepancy += abs(nc - density * len(members))
            assert proxy - discrepancy <= exact + 1e-8 and exact <= len(marked)
            if m == 1 and kind == "top":
                first_result = len(marked)
            list_checks += 1
    return {"roots": roots, "exit_sinks": exits, "prime_root_paths": len(successful & prime),
            "listed_primes_m1": first_result, "list_checks": list_checks,
            "recovery_checks": recovery_checks, "recovery_hits_summed": recovery_hits}


def audit_local(tags, global_terms, local_terms, block):
    destinations = {b: key for key, members in global_terms.items() for b in members}
    local = {b: key for key, members in local_terms.items() for b in members}
    for key, members in local_terms.items():
        assert len({destinations[b] for b in members}) == 1
        if key[0] == "port":
            assert all(block(b) == block(key[1]) != block(key[2]) for b in members)
    def sample(mask):
        g, s = {destinations[b] for b in mask}, {local[b] for b in mask}
        assert 0 <= len(s) - len(g) <= sum(k[0] == "port" for k in s)
    rng = Random(941)
    for _ in range(64):
        sample([b for b in tags if rng.randrange(4) == 0])
    group = sorted(global_terms.values(), key=lambda a: (-len(a), min(a)))[0][:10]
    for mask in range(1 << len(group)):
        sample([b for i, b in enumerate(group) if mask >> i & 1])
    return {"ports": sum(key[0] == "port" for key in local_terms),
            "masks": 64 + (1 << len(group))}


def audit_crossings(graph, y, width):
    # A cut at integer k counts the edge iff dst < k <= src.
    lo, hi = y, y + width - 1
    lim = hi + 3 * isqrt(hi) + 32
    edges = [(graph.raw(b), b) for b in range(lo - lo % 6, lim + 1, 6) if graph.raw(b)]
    direct = [sum(dst < k <= src for dst, src in edges) for k in range(lo, hi + 1)]
    clipped = sum(max(0, min(hi, src) - max(lo - 1, dst)) for dst, src in edges)
    assert sum(direct) == clipped
    h = 31
    mean_grid_numerator = sum(sum((dst - s) // h != (src - s) // h for dst, src in edges)
                              for s in range(h))
    assert mean_grid_numerator == sum(min(h, src - dst) for dst, src in edges)
    return {"cuts": width, "min": min(direct), "max": max(direct),
            "crossings_summed": clipped, "grid_translates": h}


def run(x, z):
    graph = Arithmetic(x, z)
    block = lambda b: (b - 37) // 300
    results = []
    for leaves in (True, False):
        tags = graph.origins((3 * x + 1) // 2, 2 * x, leaves)
        for guard in (False, True):
            retained = [b for b in tags if not guard or block(b) % 2 == 0]
            prime = {b for b in retained if graph.prime(b)}
            gt, joins = tree(graph, retained, x, block, leaves)
            lt, _ = tree(graph, retained, x, block, leaves, local=True)
            minimum, entropy = audit_entropy(gt, joins, prime, block, retained)
            results.append({"full_leaves": leaves, "guard": guard, "rough": len(retained),
                            "prime": len(prime), **entropy,
                            **audit_recovery(gt, retained, prime, block, minimum),
                            **audit_local(retained, gt, lt, block)})
    # A moving cut near birth creates actual exits, including some with multiple origins.
    trials = [(x + offset, x + offset + 6600) for offset in range(0, 1860, 60)]
    best = None
    for cut, hi in trials:
        tags = graph.origins(cut, hi, False)
        if not tags:
            continue
        gt, joins = tree(graph, tags, cut, block, False)
        exit_members = sum(len(a) for key, a in gt.items() if key[0] == "exit")
        if best is None or exit_members > best[0]:
            best = exit_members, cut, tags, gt, joins
    exits, cut, tags, gt, joins = best
    assert exits > 0
    prime = {b for b in tags if graph.prime(b)}
    minimum, stats = audit_entropy(gt, joins, prime, block, tags)
    stats.update(audit_recovery(gt, tags, prime, block, minimum))
    return {"X": x, "z": z, "ordinary_slab": results, "near_cut": {
        "cut": cut, "rough_exit_paths": exits, "prime": len(prime), **stats},
            "crossing_identity": audit_crossings(graph, x, 280)}


def integral_check():
    # t=exp(s), integrand becomes (1-exp(-at))(1-exp(-bt))/t.
    for a, b in ((1, 1), (2, 7), (17, 31), (0, 20)):
        step = .02
        value = 0.0
        for i in range(-2000, 2000):
            t = exp((i + .5) * step)
            value += occupancy(a, t) * occupancy(b, t) / t * step
        same(value, ent(a, b))


if __name__ == "__main__":
    integral_check()
    print(json.dumps([run(300000, 13), run(1000000, 17), run(3000000, 19)], indent=2))
