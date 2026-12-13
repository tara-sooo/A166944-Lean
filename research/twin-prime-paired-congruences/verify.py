"""Deterministic checks of the counting identities and of four round-3 inputs.

Use Python 3.10 or newer, no third-party packages. Keep assertions enabled.
"""
from collections import Counter, defaultdict
from itertools import permutations, combinations
from fractions import Fraction
from pathlib import Path
from math import isqrt
import json


def step(p):
    return p - (1 if p % 6 == 1 else -1)


def primes(m):
    marked = bytearray(m + 1)
    for p in range(2, m + 1):
        if not marked[p]:
            if p >= 5:
                yield p
            if p <= isqrt(m):
                for n in range(p*p, m+1, p):
                    marked[n] = 1


def pairing_test():
    # Synthetic congruences, with freely chosen low suffix lengths.
    # This does not assert that the intervening steps are realizable.
    qs = [11, 13, 17, 19, 23, 29, 31, 37]
    n = len(qs)
    ds = [step(p) for p in qs]
    signs = [p-step(p) for p in qs]
    sums = [qs[i]+qs[i+1] for i in range(0, n, 2)]
    sigma = [-2, 0, 2, 0, -2, 2, 0, 2]
    counts = Counter()
    words = 0
    for order in permutations(range(n)):
        tail = [0]*n
        tot = 0
        for i in reversed(order):
            tail[i] = tot
            tot += ds[i]
        for baseline in (0, 60000):
            # Both paths end at coordinate 0. Adding low displacement
            # backwards fixes each simultaneous-hit congruence successively.
            low = [0]*n
            diff = [0]*n
            left = 0
            for i in reversed(range(n)):
                p = qs[i]
                raw = sum(ds[i+1:]) + left - tail[i] - baseline
                left += 6*((sigma[i]-raw)*pow(6, -1, p) % p) + 6*p
                low[i] = left-baseline
                diff[i] = sum(ds[i+1:])-tail[i]+low[i]
                assert diff[i] % 6 == 0 and (diff[i]-sigma[i]) % p == 0
                assert (diff[i] < 0) == bool(baseline)
            known = {}
            for i in reversed(order):
                if i in known:
                    continue
                mate = i ^ 1
                eta = int(mate > i)
                # Build A from pair sums, signs and known primes ONLY.
                a = -sum(step(known[k]) for k in order[order.index(i)+1:])
                for h in range(i//2+1, n//2):
                    a += sums[h]-signs[2*h]-signs[2*h+1]
                if eta:
                    a += sums[i//2]-signs[mate]
                divisor_target = a+low[i]-sigma[i]
                assert divisor_target == diff[i]+eta*qs[i]-sigma[i]
                assert divisor_target and divisor_target % qs[i] == 0
                assert divisor_target % 2 == eta
                known[i] = qs[i]
                known[mate] = sums[i//2]-known[i]
                counts[("negative" if baseline else "positive")+f"_eta{eta}"] += 1
            assert [known[i] for i in range(n)] == qs
            words += 1
    return dict(word_sign_cases=words, checks=dict(counts))


def period_test():
    # A complete independent-residue space via CRT.
    ps = list(primes(17))
    M = 1
    for p in ps:
        M *= p
    nxt = []
    for i in range(M):
        p = next((r for r in ps if (36*i*i-1) % r == 0), None)
        nxt.append(step(p)//6 if p else 0)
    loads = Counter()
    paths = []
    for a in range(M):
        i = a
        path = [a]
        while nxt[i % M] != 0:
            i -= nxt[i % M]
            path.append(i)
            assert i >= 0  # small labels preserve this primorial block
        loads[i] += 1
        paths.append(path)
    assert sum(loads.values()) == M
    # Symmetric self-intersection, counted by final gates and by joined paths.
    incidences = defaultdict(list)
    for a, path in enumerate(paths):
        for v in path:
            incidences[v].append(a)
    meet = set()
    for starts in incidences.values():
        meet.update(combinations(starts, 2))
    assert sum(v*v for v in loads.values()) == M + 2*len(meet)
    for cap in (2, 5, 11, 23):
        bad = sum(v for v in loads.values() if v > cap)
        for k in (2, 3, 6):
            assert bad*cap**(k-1) <= sum(v**k for v in loads.values())
    return dict(primes=ps, sites=M, gates=len(loads), max_load=max(loads.values()),
                distinct_meeting_pairs=len(meet), sum_squares=sum(v*v for v in loads.values()))


def round3(case):
    src = Path(__file__).resolve().parent.parent / "openai-tensor-arithmetic-core-round3"
    obj = json.loads((src / f"marked-case-{case}.json").read_text())
    w, j, cfg = obj["w"], obj["J"], obj["cfg"]
    q0, p0, r = (cfg[k] for k in ("Q", "P", "R"))
    n = 3*w//6

    # Input uses physical coordinates throughout. Index 1 corresponds to J+6.
    edges = [[] for _ in range(n+1)]
    for p in primes(w):
        inv = pow(6, -1, p)
        for sgn in (1, -1):
            first = 1 + (((sgn-j)*inv-1) % p)
            for i in range(first, n+1, p):
                if not edges[i] or p <= edges[i][0]**2:
                    edges[i].append(p)
    def labels(x):
        assert j < x <= j+3*w and x % 6 == 0
        return edges[(x-j)//6]
    def boundary(x):
        return any(x-step(q) <= j for q in labels(x))
    verts = range(j+6, j+6*n+1, 6)
    assert sum(boundary(x) for x in verts) == obj["K"]
    bad = set()
    incoming = defaultdict(set)
    outgoing = defaultdict(set)
    for x in verts:
        if boundary(x):
            continue
        for p in labels(x):
            if p < q0:
                continue
            if 2*p > w:
                bad.add((x,p))
            else:
                incoming[(x-step(p))//p0].add((x,p))
                outgoing[x//p0].add((x,p))
    for b, arrivals in incoming.items():
        if len({x for x, p in arrivals}) > 1:
            bad.update(arrivals)
        if outgoing[b]:
            bad.update(arrivals | outgoing[b])
    assert len(bad) == obj["highExceptions"]["removed"]

    starts = []
    for row in obj["privateRows"]:
        if row["origin"] not in obj["protectedOrigins"]:
            continue
        x, q = row["origin"], row["mark"]
        assert q in labels(x) and (x-1) % q == 0
        if row["second"] is not None:
            assert row["second"] in labels(x) and (x+1) % row["second"] == 0
        v = x-step(q)
        assert v == row["landing"]
        path = [v]
        while v >= row["landing"]-r:
            assert labels(v) and not boundary(v)
            v -= step(labels(v)[0])
            path.append(v)
        assert path == row["prefix"] and v == row["exit"]
        starts.append(v)
    assert len(starts) == len({x//p0 for x in starts}) == obj["protected"]

    checks = []
    for ref in obj["policies"]:
        if ref["mode"] != "least" or ref["limit"] is None:
            continue
        t = ref["limit"]
        s = {x//p0 for x in starts}
        ends = Counter(dict.fromkeys(["boundary","true","horizon","exception"], 0))
        flow = defaultdict(Counter)
        vertices, taken = set(), set()
        records = []
        for start in starts:
            entries = {start//p0: None}
            records.append(entries)
            x = start
            k = 0
            while True:
                vertices.add(x)
                if boundary(x):
                    ends["boundary"] += 1
                    break
                if not labels(x):
                    ends["true"] += 1
                    break
                if k == t:
                    ends["horizon"] += 1
                    break
                p = labels(x)[0]
                if (x,p) in bad:
                    ends["exception"] += 1
                    break
                y = x-step(p)
                taken.add((x,p))
                if x//p0 != y//p0:
                    assert y//p0 not in entries
                    entries[y//p0] = (x,p)
                    flow[y//p0][x,p] += 1
                    k += int(p < q0)
                x = y
        excess, cm = 0, 0
        for b, ar in flow.items():
            med = [m for (x,p),m in ar.items() if p < q0]
            hi = [m for (x,p),m in ar.items() if p >= q0]
            assert int(b in s)+len(hi) <= 1
            excess += max(0, int(b in s)+len(ar)-1)
            cm += (int(b in s)+sum(hi))*sum(med)
            cm += sum(a*b0 for a,b0 in combinations(med,2))
        components = len(vertices)-len(taken)
        assert ends == ref["counts"] and excess == ref["M"]
        assert components == ref["physicalComponents"]
        assert len(s)-excess <= components and excess <= cm
        # Pair costs from independent deterministic trajectories.
        # Deduplication is by physical label/source, never by time index.
        neighbors = [set() for _ in records]
        for i, j0 in combinations(range(len(starts)), 2):
            left, right = records[i], records[j0]
            common = left.keys() & right.keys()
            def counts_pair(block):
                e, f = left[block], right[block]
                return (e != f and (e is None or f is None or e[0] != f[0])
                        and any(edge and edge[1] < q0 for edge in (e,f)))
            if common:
                assert counts_pair(max(common))
                neighbors[i].add(j0)
                neighbors[j0].add(i)
            assert bool(common) == any(map(counts_pair, common))
        pair_count = sum(map(len, neighbors))//2
        row_bound = sum(Fraction(1,1+len(row)) for row in neighbors)
        aggregate = Fraction(len(starts)**2, len(starts)+2*cm)
        assert pair_count <= cm and row_bound >= aggregate
        # A small exact maximum-independent-set computation, stripping
        # isolated vertices at each branch. Used only on these sparse graphs.
        def independence(active):
            isolated = {v for v in active if not (active & neighbors[v])}
            rem = active - isolated
            if not rem:
                return len(isolated)
            v = max(rem, key=lambda k: len(rem & neighbors[k]))
            rest = rem-{v}
            return len(isolated)+max(independence(rest), 1+independence(rest-neighbors[v]))
        alpha = independence(set(range(len(records))))
        assert alpha >= row_bound
        checks.append(dict(t=t, M=excess, CM=cm, components=components, stops=dict(ends),
                           intersecting_pairs=pair_count, aggregate=str(aggregate),
                           degree_bound=str(row_bound), independent=alpha))
    return dict(case=case, protected=len(starts), K=obj["K"], exceptions=len(bad), checks=checks)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without -O")
    print(json.dumps(dict(pairing=pairing_test(), period=period_test(),
                          round3=[round3(k) for k in (0,3,7,8)]),
                     indent=2, sort_keys=True))
