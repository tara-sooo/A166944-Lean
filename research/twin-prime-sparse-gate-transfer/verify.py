"""Finite diagnostics only. Run with Python 3.10+ and assertions enabled."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import isqrt
from pathlib import Path
import json


def primes(bound):
    composite = bytearray(bound + 1)
    for q in range(2, bound + 1):
        if composite[q]:
            continue
        if q >= 5:
            yield q
        if q <= isqrt(bound):
            for n in range(q*q, bound+1, q):
                composite[n] = 1


def d(p):
    return p - (1 if p % 6 == 1 else -1)


def local():
    # Exhaust the forbidden sets in (15) and (17), including small
    # characteristics and the collisions between the two curves.
    stats = Counter()
    for l in primes(43):
        if l < 11:
            continue
        for e, f in product((-1, 1), repeat=2):
            for c in range(l):  # c = q - Delta_0
                size = sum((r*(v+1)*(r*(v+1)-2*f)*(r*v+c)*(r*v+c-2*e)) % l == 0
                           for r, v in product(range(l), repeat=2))
                assert 5*l-8 <= size <= 5*l-4
                stats['five_form_cases'] += 1
            for t in range(1, l):
                size = sum((q*r*(r*t+1)*(q*t+1)*(q*(r*t+1)-2*e)*(r*(q*t+1)-2*f)) % l == 0
                           for q, r in product(range(l), repeat=2))
                assert 6*l-16 <= size <= 6*l-2
                stats['six_form_cases'] += 1
    # Test the change of variables of (16) including wraps in each interval.
    for q in primes(31):
        for mod in (1, 2, 3, 5, 7, 11):
            if mod % q == 0:
                continue
            inv = pow(mod, -1, q)
            for delta, x, z in product((-10, -2, 2, 4, 10), range(3), range(3)):
                if delta % q == 0:
                    continue
                b = (delta*inv*inv) % q
                actual = [(i, j) for i in range(-2, q+3) for j in range(-3, 2*q)
                          if ((x+mod*i)*(z+mod*j)-delta) % q == 0]
                translated = [(i, j) for i in range(-2, q+3) for j in range(-3, 2*q)
                              if ((i+x*inv)*(j+z*inv)-b) % q == 0]
                assert actual == translated
                stats['translation_cases'] += 1
    return dict(stats)


def graph(w, cut):
    labels = {v: [] for v in range(cut+6, cut+3*w+1, 6)}
    for q in primes(w):
        for s in (-1, 1):
            i0 = 1 + ((s-cut)*pow(6, -1, q)-1) % q
            for i in range(i0, len(labels)+1, q):
                a = labels[cut+6*i]
                if not a or q <= a[0]**2:
                    a.append(q)
    boundary = {x for x, a in labels.items() if any(x-d(q) <= cut for q in a)}
    return labels, boundary


def targets(labels, high, radius):
    arrivals = defaultdict(list)
    counts = Counter()
    for x, a in labels.items():
        for q in a:
            if q >= high:
                arrivals[x-d(q)].append((x, q))
    for y, entries in arrivals.items():
        for h in range(0, radius+1, 6):
            pairs = product(entries, arrivals.get(y+h, ())) if h else combinations(entries, 2)
            for (x, q), (z, r) in pairs:
                if x == z:
                    counts['same_source_omitted'] += 1
                    continue
                assert q != r
                e = 1 if (x+1) % q == 0 else -1
                f = 1 if (z+1) % r == 0 else -1
                alpha = e-(q-d(q))
                beta = h+f-(r-d(r))
                u, rem1 = divmod(y+alpha, q)
                v, rem2 = divmod(y+beta, r)
                assert rem1 == rem2 == 0
                assert r*v-q*u == beta-alpha
                assert (q*(u+1), q*(u+1)-2*e) == (x+e, x-e)
                assert (r*(v+1), r*(v+1)-2*f) == (z+f, z-f)
                if beta == alpha:
                    assert u % r == 0 and v % q == 0 and u//r == v//q
                    counts['equal_shift'] += 1
                else:
                    assert (r*v-beta+alpha) % q == 0
                    counts['unequal_shift'] += 1
                counts['exact' if h == 0 else 'near'] += 1
    return dict(counts)


def walk(start, labels, boundary, b, horizon, mode):
    x, count = start, 0
    # Each visit stores the incoming symbol, the latest large-step symbol,
    # and the distance since the latter. A start has symbol (start, 0).
    previous = anchor = (x, 0)
    last = x
    visits = {}
    while True:
        visits[x] = (previous, anchor, last-x)
        if not labels[x] or x in boundary or count == horizon:
            return visits, count
        q = labels[x][0] if mode != 'greatest' else labels[x][-1]
        if mode == 'scan' and q <= b:
            previous = (x, -1)
            x -= 6
            continue
        previous = (x, q)
        count += 1
        x -= d(q)
        if q >= b:
            anchor, last = previous, x


def meetings(paths):
    entries = defaultdict(list)
    for i, p in enumerate(paths):
        for x in p:
            entries[x].append(i)
    found = {}
    symbols = 0
    for x in sorted(entries, reverse=True):
        for i, j in combinations(entries[x], 2):
            a, b = paths[i][x][0], paths[j][x][0]
            if (i, j) not in found:
                assert a != b and (not a[1] or not b[1] or a[0] != b[0])
                found[i, j] = x
            else:
                assert a == b
            symbols += int(a != b)
    assert len(found) == symbols
    return found


def stress(labels, boundary, cut):
    # Extra dense cohort unrelated to protection. Include initial/large
    # flags explicitly. We test the injection with actual legal walks.
    high, b, radius = 29, 67, 12
    starts = list(range(cut+600, cut+30000, 30))
    table = {'arrivals': targets(labels, high, radius)}
    for mode in ('least', 'greatest'):
        paths = [walk(v, labels, boundary, b, 150, mode)[0] for v in starts]
        pairs = meetings(paths)
        charged = [set() for _ in starts]
        flags = set()
        counts = Counter()
        for (i, j), x in pairs.items():
            (e, s, a), (f, t, c) = paths[i][x], paths[j][x]
            if min(e[1], f[1]) >= high or (min(e[1], f[1]) == 0 and max(e[1], f[1]) >= high):
                flags.update((e, f))
                counts['high_or_initial'] += 1
            elif max(a, c) <= radius:
                assert s != t and abs(a-c) <= radius
                flags.update((s, t))
                counts['two_short_descents'] += 1
            else:
                charged[i].add(j)
                charged[j].add(i)
                counts['charged'] += 1
        assert sum(counts.values()) == len(pairs)
        # Minimum-current-degree greedy realizes the average-degree bound.
        active = set(range(len(paths)))
        chosen, assignments, clean = [], set(), set()
        while active:
            i = min(active, key=lambda v: (len(charged[v] & active), v))
            active.difference_update(charged[i] | {i})
            chosen.append(i)
            first = next((e for e, _, _ in paths[i].values() if e in flags), None)
            if first is not None:
                assert first not in assignments
                assignments.add(first)
            else:
                assert not clean.intersection(paths[i])
                clean.update(paths[i])
        assert len(chosen)*(len(paths)+2*counts['charged']) >= len(paths)**2
        table[mode] = dict(counts, starts=len(starts), independent=len(chosen),
                           first_flags=len(assignments), all_contacts=len(pairs))
    return table


def sample(case):
    parent = Path(__file__).resolve().parent.parent / 'openai-tensor-arithmetic-core-round3'
    data = json.loads((parent / f'marked-case-{case}.json').read_text())
    w, cut = data['w'], data['J']
    labels, boundary = graph(w, cut)
    assert len(boundary) == data['K']
    starts = []
    for row in data['privateRows']:
        if row['origin'] not in data['protectedOrigins']:
            continue
        x = row['origin'] - d(row['mark'])
        assert row['mark'] in labels[row['origin']]
        while x >= row['landing'] - data['cfg']['R']:
            assert x not in boundary and labels[x]
            x -= d(labels[x][0])
        assert x == row['exit']
        starts.append(x)
    assert len(set(starts)) == len(starts) == data['protected']
    out = dict(w=w, cut=cut, boundary=len(boundary), exits=len(starts), scans=[])
    for b in (31, 97, 397):
        gates = sum(not ps or ps[0] > b for ps in labels.values())
        prior = set()
        for t in (1, 3, 10, 30):
            traced = [walk(v, labels, boundary, b, t, 'scan') for v in starts]
            paths = [rec[0] for rec in traced]
            pairs = meetings(paths)
            brute = {(i, j): max(set(paths[i]).intersection(paths[j]))
                     for i, j in combinations(range(len(paths)), 2)
                     if set(paths[i]).intersection(paths[j])}
            assert pairs == brute
            assert prior.issubset(pairs)
            prior = set(pairs)
            ends = Counter()
            for p, hops in traced:
                x = min(p)
                assert all(x0 > cut for x0 in p)
                if x in boundary:
                    ends['boundary'] += 1
                elif not labels[x]:
                    ends['true'] += 1
                else:
                    assert hops == t
                    ends['budget'] += 1
                assert sum(bool(labels[u]) and labels[u][0] > b for u in p if u != x) == hops
            # Distinct true ends + boundary capacity + gate capacity must
            # cover the independent set lower bound for these actual paths.
            trues = {min(p) for p in paths if not labels[min(p)]}
            n = len(paths)
            assert (len(trues)+len(boundary)+gates//t)*(n+2*len(pairs)) >= n*n
            out['scans'].append(dict(b=b, jumps=t, gates=gates, pairs=len(pairs),
                                     distinct_true=len(trues), stops=dict(ends)))
    if case == 0:
        out['stress'] = stress(labels, boundary, cut)
    return out


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit('Assertions required')
    print(json.dumps(dict(local=local(), cases=[sample(i) for i in (0, 3, 7, 8)]),
                     indent=2, sort_keys=True))
