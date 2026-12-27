"""Finite reproducibility checks, using only Python 3.10+ and the pinned parent.
All certificates use integer arithmetic. Real values are diagnostics only.
"""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import isclose, log, sqrt, prod, isqrt
from pathlib import Path
from importlib.util import spec_from_file_location, module_from_spec
import json

ROOT = Path(__file__).resolve().parents[1]
spec = spec_from_file_location("parent_checks", ROOT / "twin-prime-sparse-gate-transfer/verify.py")
parent = module_from_spec(spec)
spec.loader.exec_module(parent)
d = parent.d
ALPHA = sqrt(2)


def check_joins():
    """Exhaust all ordered binary shapes with unit leaves through 11 leaves."""
    runs = 0
    for k in range(1, 9):
        vals = {1: [0]}
        for m in range(2, 12):
            vals[m] = []
            for i in range(1, m):
                for left, right in product(vals[i], vals[m-i]):
                    toll = left + right + (2*i*(m-i) if m > k else 0)
                    assert m*m <= k*m+toll and toll <= m*(m-1)
                    vals[m].append(toll)
                    runs += 1
    return runs


def partitions(arms, h):
    group = []
    weight = 0
    for a in arms:
        group.append(a)
        weight += a
        if weight >= h:
            yield group, True
            group, weight = [], 0
    if group:
        yield group, False


def charge(vals, h, k, power):
    """Only arrivals into a sufficiently loaded physical vertex are counted."""
    size = sum(vals)
    if size <= k or len(vals) <= 1:
        return 0
    full = size**power - sum(a**power for a in vals)
    capped = power * (2*(h-1))**(power-1) * (size-max(vals))
    return min(full, capped)


def check_bins():
    runs = 0
    for h in range(2, 8):
        for width in range(1, 7):
            for arms in product(range(1, h), repeat=width):
                bins = list(partitions(arms, h))
                assert sum(sum(a) for a, _ in bins) == sum(arms)
                for j, (a, closed) in enumerate(bins):
                    assert (h <= sum(a) <= 2*h-2 if closed
                            else j == len(bins)-1 and sum(a) < h)
                for r in (2, ALPHA):
                    delta = 0
                    for group, _ in bins:
                        m = 0
                        for x in group:
                            if m+x > h//2:
                                delta += (m+x)**r - m**r - x**r
                            m += x
                    assert delta <= charge(arms, h, h//2, r) + 1e-8
                runs += 1
    return runs


def masks(labels, starts, tests):
    """Flag symbols from the whole graph, independent of the routing.
    A symbol is (source, q) for an edge, or (start, 0) for a birth.
    Each test specifies two minimum labels and an integer landing radius.
    Births are included in both sets.
    """
    flags = set()
    stats = []
    for big, small, rad in tests:
        into = defaultdict(list)
        for x, qs in labels.items():
            for q in qs:
                if q >= small:
                    into[x-d(q)].append((x, q))
        for x in starts:
            into[x].append((x, 0))
        pairs = set()
        for y, entries in into.items():
            for a in entries:
                if a[1] and a[1] < big:
                    continue
                for t in range(-(rad//6), rad//6+1):
                    for b in into.get(y+6*t, ()):
                        if a[0] == b[0]:
                            continue
                        assert a[1] != b[1] or not a[1] or a[1] <= rad + 2
                        pairs.add(tuple(sorted((a, b))))
                        flags.update((a, b))
        stats.append([big, small, rad, len(pairs)])
    return flags, stats


def routing(labels, boundary, starts, policy, flags):
    nxt, cut = {}, set(boundary)
    for v, qs in labels.items():
        if v in boundary or not qs:
            continue
        q = qs[0] if policy == 'least' else qs[-1]
        if (v, q) in flags:
            cut.add(v)
        else:
            assert q <= qs[0]**2 and (v*v-1) % q == 0
            y = v - d(q)
            assert y in labels and v > y and y*(y-2)*(y+2) % q == 0
            nxt[v] = (y, q)
    return nxt, cut, [s for s in starts if (s, 0) not in flags]


def history(nxt, starts, M, Y):
    """Independent forward replay from every start, without packet resets."""
    active = defaultdict(Counter)
    for s in starts:
        x, depth, entry = s, 0, 0
        while depth <= M and s-x <= Y:
            active[x][entry] += 1
            if x not in nxt:
                break
            x, entry = nxt[x]
            depth += 1
    return active


def run(labels, boundary, seeds, h, M, Y, policy='least', tests=()):
    flags, flag_stats = masks(labels, seeds, tests)
    nxt, stops, starts = routing(labels, boundary, seeds, policy, flags)
    active = history(nxt, starts, M, Y)
    n, k = len(starts), h//2
    assert 1 <= k < h and len(set(starts)) == n
    local = {r: 0 for r in (2, ALPHA)}
    for row in active.values():
        clipped = [min(h-1, a) for a in row.values()]
        for r in local:
            local[r] += charge(clipped, h, k, r)
    # Replay the full packet procedure independently in topological order.
    # An item contains seeds, the set of physical edge sources, and the two tolls.
    waiting = defaultdict(list)
    for s in starts:
        waiting[s].append(({s}, set(), 0, 0.0))
    seen, used, true = set(), set(), set()
    kept_mass = discarded = packets = residual = 0
    retained = {2: 0, ALPHA: 0.}
    for v in sorted(labels, reverse=True):
        if v not in waiting:
            continue
        bucket = waiting.pop(v)
        a, edges, toll, real_toll = set(), set(), 0, 0.0
        for b, path, tb, rb in bucket:
            assert a.isdisjoint(b) and edges.isdisjoint(path) and 0 < len(b) < h
            i, j = len(a), len(b)
            toll += tb
            real_toll += rb
            if i+j > k:
                toll += 2*i*j
                real_toll += (i+j)**ALPHA-i**ALPHA-j**ALPHA
            a.update(b)
            edges.update(path)
            if len(a) >= h:
                size = len(a)
                packets += 1
                assert size <= 2*h-2 and toll >= size*(size-k)
                assert real_toll+1e-8 >= size*(size**(ALPHA-1)-k**(ALPHA-1))
                assert used.isdisjoint(edges) and seen.isdisjoint(a)
                seen.update(a)
                used.update(edges)
                if len(edges) > M or sum(x-nxt[x][0] for x in edges) > Y:
                    discarded += 1
                else:
                    kept_mass += size
                    retained[2] += toll
                    retained[ALPHA] += real_toll
                a, edges, toll, real_toll = set(), set(), 0, 0.0
        if not a:
            continue
        if v in nxt:
            y, _ = nxt[v]
            assert v not in edges
            edges.add(v)
            waiting[y].append((a, edges, toll, real_toll))
        else:
            assert seen.isdisjoint(a) and used.isdisjoint(edges)
            seen.update(a)
            used.update(edges)
            residual += len(a)
            if v not in stops:
                assert not labels[v]
                true.add(v)
    assert not waiting and seen == set(starts)
    assert kept_mass >= n-(h-1)*(len(stops)+len(true)+2*discarded)
    global_drop = len(nxt)//(M+1) + sum(x-y for x, (y, q) in nxt.items())//(Y+1)
    assert discarded <= global_drop
    for r in local:
        assert retained[r] <= local[r]+1e-7
        assert (h**(r-1)-k**(r-1))*kept_mass <= retained[r]+1e-7
    # For a check with no stopping replay, use global_drop, not discarded.
    den = (h-1)*(h-k)
    num = (h-k)*(n-(h-1)*(len(stops)+2*global_drop))-local[2]
    lower = max(0, -((-num)//den))
    assert lower <= len(true)
    return dict(policy=policy, h=h, M=M, Y=Y, flags=flag_stats, starts=n,
                sinks_paid=len(stops), packets=packets, discarded=discarded,
                global_drop_bound=global_drop, retained_mass=kept_mass,
                residual_mass=residual, true_with_residual=len(true),
                local_quadratic=local[2], packet_quadratic=retained[2],
                local_square=round(local[ALPHA], 8), packet_square=round(retained[ALPHA], 8),
                certified_by_integer_test=lower)

def tensor(labels, boundary, starts, policy):
    """The SAC local value is explicit for separable weights.
    Weight a_i is the product of distinct primes before the physical stop.
    This also checks the valuation-profile bound for a nonseparable example:
    c_ij is the product of distinct labels on BOTH pre-meeting arms (union).
    """
    nxt, _, _ = routing(labels, boundary, starts, policy, set())
    by_stop, words = defaultdict(list), {}
    for s in starts:
        x, w = s, {}
        while x in nxt:
            y, q = nxt[x]
            assert x not in w
            w[x] = q
            x = y
        by_stop[x].append(s)
        words[s] = w
    width = 2*sqrt(2)
    Z = sum(len(g)**ALPHA for g in by_stop.values())
    r = 1/width
    v1 = Counter()
    local, arch2, weighted = 0, 0, 0.
    for g in by_stop.values():
        wt = len(g)**(ALPHA-2)/Z
        for i, j in product(g, repeat=2):
            meeting = max(set(words[i]).intersection(words[j]), default=0)
            factors = {p for a in (i, j) for v, p in words[a].items() if v > meeting}
            c = prod(factors)
            arch2 += c*c
            weighted += wt*log(c)
            for p in factors:
                v1[p] += wt
    assert isclose(sum(val*log(p) for p, val in v1.items()), weighted, abs_tol=1e-8)
    assert weighted <= log(arch2)/2 + 1e-8
    primes = {p for w in words.values() for p in w.values()}
    ranks = {i: set(w.values()) for i, w in words.items()}
    scale = .25
    for p in primes:
        # c_ij = a_i a_j, both diagonal wires have length 2.
        part = sum(sum(p**(-scale/2) if p in ranks[i] else 1 for i in g)**(4*r)
                   for g in by_stop.values())
        deficit = width*(log(Z)-log(part))
        mu = 2*sum(len(g)**(ALPHA-1)*sum(p in ranks[i] for i in g)
                   for g in by_stop.values())/Z
        assert -1e-9 <= deficit <= scale*log(p)*mu+1e-9
        local += deficit/scale
    sep = 2*sum(len(g)**(ALPHA-1)*sum(log(prod(ranks[i])) for i in g)
                for g in by_stop.values())/Z
    assert local <= sep+1e-8
    return dict(sizes=sorted(map(len, by_stop.values()), reverse=True),
                square_value=round(width*log(Z), 8),
                union_mean_log=round(weighted, 8), union_log_frobenius=round(log(arch2)/2, 8),
                separable_local_over_scale=round(local, 8), separable_mean_log=round(sep, 8))


def replay(case, labels, boundary):
    rows = [a for a in case['privateRows'] if a['origin'] in case['protectedOrigins']]
    starts = []
    for a in rows:
        assert a['mark'] in labels[a['origin']]
        v = a['origin']-d(a['mark'])
        assert v == a['landing']
        while v >= a['landing']-case['cfg']['R']:
            assert v not in boundary and labels[v]
            v -= d(labels[v][0])
        assert v == a['exit']
        starts.append(v)
    assert len(boundary) == case['K'] and len(set(starts)) == case['protected']
    res = {}
    for pol in ('least', 'greatest'):
        t = tensor(labels, boundary, starts, pol)
        prior = next(s for s in case['policies'] if s['mode'] == pol and s['limit'] is None)
        assert sum(a*a for a in t['sizes']) == prior['energy']
        assert len(t['sizes']) == prior['uniqueEnds']
        res[pol] = t
    return res


def concentrated(labels, boundary, cut, w):
    """Deliberate selection by outcome to test sensitivity, NOT a sieve sample."""
    nxt, _, _ = routing(labels, boundary, [], 'greatest', set())
    dst, groups = {}, defaultdict(list)
    for x in sorted(labels):
        dst[x] = dst[nxt[x][0]] if x in nxt else x
        if x >= cut+2*w and x in nxt:
            groups[dst[x]].append(x)
    big = max(groups, key=lambda z: len(groups[z]))
    out = []
    for m in (20, 40):
        seeds = [g[0] for y, g in groups.items() if y != big]+groups[big][:m]
        n = len(seeds)
        base = run(labels, boundary, seeds, 2, len(labels), w*w, 'greatest')
        assert len(groups) == 301 and n == 300+m
        assert n*n <= len(boundary)*(n+m*(m-1))
        margin = n-len(boundary)-base['local_square']/(2**(ALPHA-1)-1)
        assert margin > 0
        out.append(dict(heavy=m, heavy_at=big, full_pairs=m*(m-1)//2,
                        square_margin_approx=round(margin, 6), replay=base))
    return out


def main():
    result = dict(binary_trees=check_joins(), incoming_lists=check_bins(),
                  round3={}, stress=[])
    for idx in (0, 3, 7, 8):
        case = json.loads((ROOT / "openai-tensor-arithmetic-core-round3" /
                           f"marked-case-{idx}.json").read_text())
        w, cut = case['w'], case['J']
        labels, bd = parent.graph(w, cut)
        result['round3'][idx] = replay(case, labels, bd)
        if idx == 0:
            result['concentration'] = concentrated(labels, bd, cut, w)
            # All nonterminals in the top strip rough through 30.
            # Fixed finite thresholds for replay, not asymptotic choices.
            seeds = [v for v, qs in labels.items() if v >= cut+2*w and qs and qs[0] >= 31]
            for policy in ('least', 'greatest'):
                for h, M, Y, tests in [(4, 10, 800, ()), (8, 48, w, ()),
                                       (4, 80, 2*w, ((2003, 97, 0), (4001, 2503, 12))),
                                       (16, len(labels), w*w, ())]:
                    result['stress'].append(run(labels, bd, seeds, h, M, Y, policy, tests))
    labels, bd = parent.graph(72, 174)
    seeds = [v for v, qs in labels.items() if v >= 318 and qs and qs[0] >= 11]
    pos = run(labels, bd, seeds, 2, len(labels), 72**2, 'greatest')
    assert pos['certified_by_integer_test'] == 1
    assert seeds == [318, 360, 378, 390]
    for v in (228, 312, 348):
        assert not labels[v] and all(n % q for n in (v-1, v+1) for q in range(2, isqrt(n)+1))
    result['small_positive'] = pos
    # All top-strip nonterminals with least label >= 7 (not chosen by endpoint).
    # The exact comparison for sqrt(2) uses strict concavity, see the note.
    labels, bd = parent.graph(100, 402)
    seeds = [v for v, qs in labels.items() if v >= 602 and qs and qs[0] >= 7]
    assert seeds == [612, 630, 648, 672, 678, 690, 702] and bd == {408}
    nxt, _, _ = routing(labels, bd, seeds, 'greatest', set())
    rows = history(nxt, seeds, len(labels), 100**2)
    arms = {v: sorted(min(2, a) for a in row.values())
            for v, row in rows.items() if len(row) >= 2}
    assert arms == {672: [1, 1], 612: [1, 2], 558: [1, 2]}
    sep = run(labels, bd, seeds, 3, len(labels), 100**2, 'greatest')
    assert sep['local_quadratic'] == 10 and sep['global_drop_bound'] == 0
    assert sep['certified_by_integer_test'] == 0
    assert isclose(sep['local_square'], 2*3**ALPHA-2**ALPHA-4, abs_tol=1e-7)
    for v in (462, 522, 618, 642):
        assert not labels[v] and all(n % q for n in (v-1, v+1) for q in range(2, isqrt(n)+1))
    result['square_vs_quadratic'] = dict(starts=seeds, incoming=arms, replay=sep)
    # Negative control: all starts actually go to the original boundary.
    labels, bd = parent.graph(140, 612)
    nxt, _, _ = routing(labels, bd, [], 'least', set())
    dst = {}
    for x in sorted(labels):
        dst[x] = dst[nxt[x][0]] if x in nxt else x
    negative = [x for x in nxt if dst[x] in bd]
    assert negative
    result['negative'] = run(labels, bd, negative, 2, len(labels), 140**2)
    assert result['negative']['certified_by_integer_test'] == 0
    return result


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit("Run without -O")
    print(json.dumps(main(), sort_keys=True, indent=2))
