"""Round 5 finite audits. Run beside round4_macro_clock_audit.py using Python 3.10+."""
from collections import Counter
from math import gcd, prod

from round4_macro_clock_audit import advance, crt_join, earliest, exact, spf_table


def representative(residues):
    base, modulus = 0, 1
    for mod, residue in residues:
        base, modulus = crt_join(base, modulus, residue, mod)
    return base + 5 * modulus


def literal_path(r, v, primes):
    """Independent tick-by-tick calendar on the restricted alphabet."""
    x, h = r * (v-1), r
    moves = []
    while any((x-1) % p == 0 or (x+1) % p == 0 for p in primes):
        for w in range(1, 2*max(primes)+1):
            clock = h - x//2 + w
            sign = 1 if clock % 2 == 0 else -1
            d = gcd(x+sign, clock if sign == 1 else clock-2)
            eligible = [p for p in primes if d % p == 0]
            if eligible:
                p = min(eligible)
                moves.append((w, p, sign))
                x -= p-1
                h += w-(p-1)//2
                break
        else:
            raise AssertionError("a spatial divisor exceeded its full period")
    return tuple(moves)


def measured_cylinder(r, key, alphabet):
    parity, pinned = key
    support = tuple(p for p, _ in pinned)
    v = representative(((4, parity), *pinned))
    x, h = r * (v-1), r
    g = 0
    stages = []
    while (event := earliest(x, h, support)) is not None:
        stages.append((g, h, event))
        x, h = advance(x, h, event)
        g += event.p-1
    assert set(e.p for _, _, e in stages) == set(support)
    good = 1
    lost_to_preemption = 0
    for q in alphabet:
        if q in support:
            assert v % q and (r*v-2) % q
            continue
        survivors = 0
        for a in range(q):
            if not a or (r*a-2) % q == 0:
                continue
            sample = representative(((4, parity), (q, a)))
            anchor = r * (sample-1)
            if (anchor-g-1) % q == 0 or (anchor-g+1) % q == 0:
                continue
            for spent, height, scheduled in stages:
                other = earliest(anchor-spent, height, (q,))
                if other and (other.wait, q) < (scheduled.wait, scheduled.p):
                    lost_to_preemption += 1
                    break
            else:
                survivors += 1
        good *= survivors
    return good, lost_to_preemption


def audit_cylinders():
    alphabet = (3, 5, 7, 11)
    modulus = 4 * prod(alphabet)
    totals = Counter()
    for r in (83, 89, 101, 107):
        occupied = Counter()
        for a in range(1, modulus, 2):
            if any((r*a-2) % q == 0 or a % q == 0 for q in alphabet):
                continue
            trace = literal_path(r, a + 4*modulus, alphabet)
            support = sorted({p for _, p, _ in trace})
            key = (a % 4, tuple((p, a % p) for p in support))
            occupied[key] += 1
            totals["literal_events"] += len(trace)
        model_mass = 0
        for key, observed in occupied.items():
            predicted, removed = measured_cylinder(r, key, alphabet)
            assert observed == predicted
            totals["forbidden_early_residues"] += removed
            model_mass += predicted
        assert model_mass == 2 * prod(p-2 for p in alphabet)
        totals["retained_residues"] += model_mass
        totals["disjoint_codes"] += len(occupied)
    print("restricted CRT", dict(sorted(totals.items())))


def audit_roots():
    slabs = (18_000, 72_000, 216_000)
    tab = spf_table(2*max(slabs) + 10)
    stats = Counter()
    example = None
    for R in slabs:
        for A in range(R+(-R) % 6, 2*R+1, 6):
            first = exact(A, 3, tab)
            r = first.p
            if first.sign != 1 or r < 37 or r*r > R:
                continue
            X, h = advance(A, 3, first)
            if h != r or min(tab[A-1], tab[(A+1)//r]) <= r:
                continue
            horizon = 700
            t, x, rank, P = 0, X, 1, 1
            seen = {3, 5, r}
            index = 1
            d_exit = None
            p_exit = None
            best_wait = 0
            peak = 3 + first.wait - 1
            recorded = []
            while t < horizon:
                event = exact(x, h, tab)
                idle = min(event.wait-1, horizon-t)
                best_wait = max(best_wait, idle)
                peak = max(peak, h+idle)
                if t+event.wait > horizon:
                    break
                arrival = h
                t += event.wait
                x, h = advance(x, h, event)
                if event.p not in seen:
                    rank *= 3 * index
                    P *= event.p
                    seen.add(event.p)
                    recorded.append((t, event.p, index, rank, X-x, arrival, h, peak))
                    index = 1
                    if rank > 729 and d_exit is None:
                        d_exit = t
                    if P > 3000 and p_exit is None:
                        p_exit = t
                else:
                    index += 1
                assert h == r+t-(X-x)//2
            stats["roots"] += 1
            stats["rank_exit"] += d_exit is not None
            stats["product_exit"] += p_exit is not None
            stats["both_exits"] += d_exit is not None and p_exit is not None
            stats["idle_at_least_25"] += best_wait >= 25
            stats["new_height_record"] += peak > 3+first.wait-1
            if X % (2*3*5*7) == 0:
                stats["initial_rough_control"] += 1
                stats["control_idle_ge_4"] += exact(X, r, tab).wait > 4
            if example is None and d_exit and p_exit and best_wait > 30:
                example = (A, r, recorded[:5], best_wait, min(tab[x-1], tab[x+1]))
    print("finite actual HIGH proxy", dict(sorted(stats.items())))
    print("example (birth,r, first uses [tick,p,d,D,suffix gain,arrival h,landing h,peak], max idle,final qmin)", example)


if __name__ == "__main__":
    audit_cylinders()
    audit_roots()
