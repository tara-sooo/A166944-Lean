"""Exact finite checks for the round-15 reset least-prime forest. Python 3.9+."""
from array import array
from collections import Counter
from fractions import Fraction
from itertools import combinations
from math import isqrt, prod
import json


def lpf_trial(n):
    if n < 2:
        raise ValueError(n)
    if n % 2 == 0:
        return 2
    for d in range(3, isqrt(n) + 1, 2):
        if n % d == 0:
            return d
    return n


def small_primes(n):
    return [p for p in range(5, n + 1, 2) if lpf_trial(p) == p]


def step(q):
    return q - 1 if q % 6 == 1 else q + 1


class Forest:
    def __init__(self, maximum):
        self.limit = maximum
        spf = array("I", [0]) * (maximum + 2)
        for p in range(2, isqrt(maximum + 1) + 1):
            if spf[p]:
                continue
            for v in range(p * p, maximum + 2, p):
                if not spf[v]:
                    spf[v] = p
        self.labels = [0]
        self.parent = [0]
        for x in range(6, maximum + 1, 6):
            q = min(spf[x - 1] or x - 1, spf[x + 1] or x + 1)
            dest = x - step(q)
            assert (dest == 0) == (not spf[x - 1] and not spf[x + 1])
            assert dest == 0 or q*q <= x+1
            self.labels.append(q)
            self.parent.append(dest)

    def label(self, x):
        return self.labels[x//6]

    def low(self, x, w):
        while x and self.label(x) <= w:
            x = self.parent[x//6]
        return x

    def edges(self, t):
        hi = t + 2 * isqrt(t) + 12
        by_pos = {x for x in range(6*(t//6+1), hi+1, 6)
                  if 0 < self.parent[x//6] <= t}
        by_factor = set()
        for q in small_primes(2*isqrt(t)+4):
            for j in range(-2, 4):
                k = t//q+j
                for sign in (-1, 1):
                    x = q*k+sign
                    if x % 6 or not (t < x <= t+step(q)) or x-step(q) <= 0:
                        continue
                    least = min(lpf_trial(x-1), lpf_trial(x+1))
                    if least == q:
                        assert q == self.label(x)
                        by_factor.add(x)
        assert by_pos == by_factor
        return by_pos

    def flow(self, t, lo, hi, cap, audit_all=False):
        # Bottom-up count of original tags. A true twin is an absorbing root.
        starts = range(6*((lo+5)//6), hi+1, 6)
        mass = Counter(starts)
        exits = Counter()
        roots = Counter()
        for x in range(6*(hi//6), t, -6):
            n = mass.pop(x, 0)
            if not n:
                continue
            dest = self.parent[x//6]
            if dest == 0:
                roots[x] += n
            elif dest <= t:
                exits[x] += n
            else:
                mass[dest] += n
        assert not mass
        N = len(starts)
        excess = sum(max(n-cap,0) for n in exits.values())
        clipped = sum(min(n,cap) for n in exits.values())
        assert N == sum(roots.values()) + sum(exits.values())
        assert N == sum(roots.values()) + excess + clipped
        if audit_all:
            # Independent literal forward paths, no recurrence on accumulated mass.
            direct_exits, direct_roots = Counter(), Counter()
            for x in starts:
                while True:
                    q=min(lpf_trial(x-1),lpf_trial(x+1))
                    dest=x-step(q)
                    if dest == 0:
                        direct_roots[x] += 1
                        break
                    if dest <= t:
                        direct_exits[x] += 1
                        break
                    x=dest
            assert (direct_exits,direct_roots)==(exits,roots)
        return dict(tags=N,root_tags=sum(roots.values()),distinct_roots=len(roots),
                    crossing_tags=sum(exits.values()),occupied_crossings=len(exits),
                    max_crossing_mass=max(exits.values(),default=0),
                    cap=cap,clipped=clipped,excess=excess),exits

    def trial_cut(self, t):
        edges=self.edges(t)
        high_after_low=0
        for x in edges:
            q=self.label(x)
            sign=1 if (x-1)%q==0 else -1
            v=(x-sign)//q
            eps=q-step(q)
            y=self.parent[x//6]
            end=self.low(y,7)
            h=y-end
            assert x+sign==q*v+2*sign
            assert (end-1,end+1)==(q*(v-1)+sign+eps-h-1,q*(v-1)+sign+eps-h+1)
            if end and self.label(end)>13 and q>13:
                forms=(q,v,q*v+2*sign,end-1,end+1)
                assert all(n%p for n in forms for p in (2,3,5,7,11,13))
                high_after_low+=1
        far,ex1=self.flow(t,2*t,3*t,5)
        near,ex2=self.flow(t,t+1,t+max(96,3*isqrt(t)),5,True)
        assert set(ex1)|set(ex2) <= edges
        return dict(t=t,actual_edges=len(edges),rough_after_low=high_after_low,far=far,near=near)


def aligned(w, Q):
    primes=small_primes(2*Q)
    P=6*prod(p for p in primes if p<=w)
    D=prod(p for p in primes if p>w)
    count=Counter()
    hs=Counter()
    examples={}
    hist=Counter()
    for k in range(1,D+1):
        B=(k+D+2*Q)*P
        central=noncentral=0
        for h in range(0,2*Q+2,6):
            x=B+h
            q=next((r for r in primes if (x-1)%r==0 or (x+1)%r==0),None)
            if q is None or not Q<=q<=2*Q or x-step(q)>B-6:
                continue
            assert x-step(q)>0
            if h:
                assert min(lpf_trial(h-1),lpf_trial(h+1))>w
                count[q]+=1
                hs[h]+=1
                noncentral+=1
            else:
                central+=1
        hist["central"]+=central
        hist["noncentral"]+=noncentral
        if central and not noncentral:
            examples.setdefault("central_only",B)
        if noncentral:
            examples.setdefault("noncentral",B)
    averages={}
    for q in primes:
        if q<Q:
            continue
        survival=prod((Fraction(r-2,r) for r in primes if w<r<q),start=Fraction(1))
        hcount=sum(min(lpf_trial(h-1),lpf_trial(h+1))>w for h in range(6,step(q),6))
        rhs=Fraction(2,q)*survival*hcount
        assert Fraction(count[q],D)==rhs
        averages[q]=str(rhs)
    return dict(w=w,Q=Q,base=P,period_in_k=D,counts=dict(hist),
                exact_mean=str(Fraction(hist["noncentral"],D)),per_prime=averages,
                positive_offsets=sorted(hs),examples=examples)


def phase_mass(w, Q, first_k=200001, sample_size=12000):
    """Exact CRT probabilities and a separate walk on consecutive actual centers."""
    primes = small_primes(2 * Q)
    low = [p for p in primes if p <= w]
    high = [p for p in primes if p > w]
    band = [p for p in high if p >= Q]
    P = 6 * prod(low)
    tags = list(range(0, Q // 2 + 1, 6))

    def stop(x):
        while x:
            q = next((p for p in low if x % p in (1, p - 1)), None)
            if q is None:
                break
            x -= step(q)
        return x

    counts = Counter(stop(a) for a in tags)
    weights = {h: Fraction(n, len(tags)) for h, n in counts.items()}
    marginal = {}
    for q in band:
        survival = prod((Fraction(r - 2, r) for r in high if r < q),
                        start=Fraction(1))
        marginal[q] = Fraction(2, q) * survival
    pi = sum(marginal.values(), Fraction(0))
    # Independent local oracle: enumerate k modulo r and test B+h modulo r.
    hits = {(r, h): {k for k in range(r) if (P*k + h) % r in (1, r-1)}
            for r in high for h in counts}
    universe = {r: set(range(r)) for r in high}

    def allowed(r, h, label):
        if r < label:
            return universe[r] - hits[r, h]
        if r == label:
            return hits[r, h]
        return universe[r]

    def joint(h, g, q, s):
        factors = (Fraction(len(allowed(r, h, q) & allowed(r, g, s)), r)
                   for r in high if r <= max(q, s))
        return prod(factors, start=Fraction(1))

    def predicted_joint(h, g, q, s):
        if q == s:
            return Fraction(0)
        first = min(q, s)
        ratio = Fraction(first, first - 2)
        for r in high:
            if r >= first:
                break
            nu = len({(-v + sign) % r for v in (h, g) for sign in (-1, 1)})
            ratio *= Fraction(r*(r-nu), (r-2)**2)
        return marginal[q] * marginal[s] * ratio

    blocker = next(r for r in high if Q//2+2 < r < Q)
    blocked = {}
    for target in weights:
        pinned_k = ((1-target)*pow(P, -1, blocker)) % blocker
        observed = Fraction(0)
        for h, b in weights.items():
            for q in band:
                other = prod((Fraction(len(allowed(r, h, q)), r)
                              for r in high if r <= q and r != blocker),
                             start=Fraction(1))
                if pinned_k in allowed(blocker, h, q):
                    observed += b*other
        calibrated = pi*(1-weights[target])*Fraction(blocker, blocker-2)
        assert observed == calibrated
        blocked[target] = dict(k_residue=pinned_k, exact_mean=str(observed),
                               sample_rows=0, sample_crossings=0)

    # Recover residues modulo a smaller prime as well, where forbidden residues
    # of different sinks may overlap; all phase means come from local counting.
    short_prime = next(r for r in high if r < Q)
    residue_mass = [sum((b for h, b in weights.items() if h % short_prime == j),
                        Fraction(0)) for j in range(short_prime)]
    phase_means = []
    for c in range(short_prime):
        k_c = c * pow(P, -1, short_prime) % short_prime
        phase_mean = Fraction(0)
        for h, b in weights.items():
            for q in band:
                if k_c not in allowed(short_prime, h, q):
                    continue
                other = prod((Fraction(len(allowed(r, h, q)), r)
                              for r in high if r <= q and r != short_prime),
                             start=Fraction(1))
                phase_mean += b*other
        phase_means.append(phase_mean)
    a_vector = [1 - Fraction(short_prime-2, short_prime)
                *phase_means[(1-j) % short_prime]/pi for j in range(short_prime)]
    recovered = [sum((-1)**i * a_vector[(j-2*i) % short_prime]
                     for i in range(short_prime))/2 for j in range(short_prime)]
    assert recovered == residue_mass

    equal_sink = sum(b*b for b in weights.values())
    oracle_mean = sum(b * sum(prod((Fraction(len(allowed(r, h, q)), r)
                                    for r in high if r <= q), start=Fraction(1))
                              for q in band)
                      for h, b in weights.items())
    assert oracle_mean == pi
    second_moment = equal_sink*pi
    mixed = Fraction(0)
    tests = 0
    for h, g in combinations(weights, 2):
        pair = Fraction(0)
        for q in band:
            for s in band:
                value = joint(h, g, q, s)
                assert value == predicted_joint(h, g, q, s)
                pair += value
                tests += 1
        weight = 2*weights[h]*weights[g]
        second_moment += weight*pair
        mixed += weight*(pi-pair)
    assert pi-second_moment == mixed

    empirical_f = empirical_mix = empirical_mixed_rows = 0
    first_mixed = None
    n = len(tags)
    for k in range(first_k, first_k + sample_size):
        B = k*P
        # Walk every original tag; compute actual least divisor in the finite band.
        active = 0
        for a in tags:
            sink = stop(B+a)
            assert sink == B+stop(a)
            label = next((p for p in primes if sink % p in (1, p-1)), None)
            if label in band:
                assert 0 < sink-step(label) <= B-6
                active += 1
        if 0 < active < n:
            empirical_mixed_rows += 1
            if first_mixed is None:
                first_mixed = dict(B=B, crossing=active, original_tags=n)
        for target, row in blocked.items():
            if k % blocker == row["k_residue"]:
                assert (B+target-1) % blocker == 0
                row["sample_rows"] += 1
                row["sample_crossings"] += active
        empirical_f += active
        empirical_mix += active*(n-active)
    assert bool(mixed) == (empirical_mixed_rows > 0)
    for row in blocked.values():
        row["sample_mean"] = str(Fraction(row["sample_crossings"], n*row["sample_rows"]))
    return dict(w=w, Q=Q, blocker=blocker, blocked_sinks=blocked,
                modular_inversion=dict(prime=short_prime, verified_residues=len(recovered)),
                tag_counts=dict(counts), exact_mean=str(pi),
                exact_second_moment=str(second_moment), exact_mixed=str(mixed),
                exact_diversity=str(1-equal_sink), tested_label_pairs=tests,
                sample_k=[first_k, first_k+sample_size-1], first_mixed=first_mixed,
                observed_mixed_rows=empirical_mixed_rows,
                sample_mean=str(Fraction(empirical_f, n*sample_size)),
                sample_mixed=str(Fraction(empirical_mix, n*n*sample_size)))


def square_window(w, sample_size=480):
    """Run actual tags on the pinned progression at Q = w^2/4, with even w."""
    assert w % 2 == 0
    Q = w*w//4
    D = Q//2
    primes = small_primes(2*Q)
    low = [p for p in primes if p <= w]
    r = next(p for p in primes if max(w, D+2) < p < Q)
    P = 6*prod(low)
    residue = pow(P, -1, r)
    starts = range(0, D+1, 6)
    rough = [h for h in starts if h and min(lpf_trial(h-1), lpf_trial(h+1)) > w]
    assert all(lpf_trial(h-1) == h-1 and lpf_trial(h+1) == h+1 for h in rough)
    positive_rows = crossings = 0
    example = None
    for j in range(1001, 1001+sample_size):
        B = P*(r*j+residue)
        assert (B-1) % r == 0
        cross = 0
        for a in starts:
            x = B+a
            while True:
                ell = next((p for p in low if x % p in (1, p-1)), None)
                if ell is None:
                    break
                x -= step(ell)
            h = x-B
            assert h == 0 or h in rough
            q = next((p for p in primes if x % p in (1, p-1)), None)
            if q is not None and Q <= q <= 2*Q:
                assert h and 0 < x-step(q) <= B-6
                cross += 1
                if example is None:
                    example = dict(B=B, start_offset=a, sink_offset=h, q=q,
                                   twins=[h-1, h+1])
        crossings += cross
        positive_rows += int(cross > 0)
    # This equivalence here is checked on the stated finite sample only.
    assert bool(rough) == bool(crossings)
    return dict(w=w, Q=Q, width=D, pinned_prime=r, sample_rows=sample_size,
                tags_per_row=len(starts), positive_offsets=rough,
                positive_rows=positive_rows, crossing_tags=crossings, example=example)


def root_obstructions():
    primes=(157,367,787)
    n=prod(primes)
    assert all(lpf_trial(p)==p for p in primes)
    assert lpf_trial(n-2)==n-2
    A=n-1
    assert A%6==0 and (A+1)**2<primes[0]**7
    witnesses={}
    for k in (1,2):
        for group in combinations(primes,k):
            d=prod(group)
            other=d-2
            witness=5 if k==1 else 7
            assert other%witness==0
            witnesses[d]=witness
    earlier=next(h for h in range(6,A,6)
                 if min(lpf_trial(h-1),lpf_trial(h+1))>=primes[0])
    return dict(center=A,one_side_prime=n-2,other_factors=primes,
                earlier_as_rough=earlier,proper_divisor_veto=witnesses)


def central_load():
    # One actual translated edge carries every source in this interval.
    w=29
    q=31
    P=6*prod(small_primes(w))
    k=pow(P,-1,q)
    B=k*P
    assert (B-1)%q==0
    tags=list(range(B,B+w+2,6))
    for a in tags:
        x=a
        while x>B:
            ell=min(p for p in small_primes(w) if (x-1)%p==0 or (x+1)%p==0)
            x-=step(ell)
            assert x>=B
        assert x==B
    return dict(w=w,q=q,B=B,source_tags=len(tags),edge=[B,B-step(q)])


if __name__=="__main__":
    cuts=(60,230,6000,24000,96000,384000)
    f=Forest(3*max(cuts)+120)
    # An actual short slab for which clipping changes the crossing mass.
    best=None
    for t in range(1002,18000,54):
        g,e=f.flow(t,t+1,t+240,5)
        if best is None or g["max_crossing_mass"]>best[0]:
            best=(g["max_crossing_mass"],t)
    t=best[1]
    stress,exits=f.flow(t,t+1,t+240,5,True)
    assert stress["excess"] and set(exits)<=f.edges(t)
    output=dict(cuts=[f.trial_cut(t) for t in cuts],
                stress=dict(cut=t,interval=[t+1,t+240],flow=stress,edges=dict(exits)),
                aligned=[aligned(5,7),aligned(7,9),aligned(11,12)],
                phase_mass=[phase_mass(7,15),phase_mass(5,42),phase_mass(7,60)],
                square_window=[square_window(w) for w in (8,10,30)],
                divisor_example=root_obstructions(),central_load=central_load())
    print(json.dumps(output,sort_keys=True,indent=2))
