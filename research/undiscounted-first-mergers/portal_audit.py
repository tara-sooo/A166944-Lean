"""Reproduce the arithmetic and genealogy checks. Python 3, standard library.

python3 research/undiscounted-first-mergers/portal_audit.py
Small optional slabs: append integer R values >= 300 to the command.
"""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations
from math import ceil, exp, fsum, isqrt, log, log1p
from pathlib import Path
import json
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "capped-repair-forests"))
from audit import KAPPA, THETA, literal, prepare

S = 1 + THETA
SLABS = (6000, 24000, 96000, 384000, 1536000)


def close(a, b):
    assert abs(a - b) <= 5e-9 * max(1, abs(a), abs(b)), (a, b)


def rounded(a):
    return round(a, 12)


def clipped(m, cap):
    return m * min(m, cap) ** THETA


def launch(x, p):
    sign = 1 if x % p == 1 else -1
    odd, rem = divmod(x - sign, p)
    assert rem == 0 and odd % 2 == 1 and odd > 0
    a = odd // 2
    assert x - (p - 1) == 2 * p * a + 1 + sign
    return a, sign


def polys(p, h, e, f, v, j):
    return v, 2*j+1, v*(2*j+1)+2*f, 2*v*j+2*h+p, 2*v*j+2*h+p+2*e


def local_curves():
    total = maxdiff = affine = 0
    for ell in (13, 17, 19, 23, 29, 31, 37):
        for p in (41, 43):
            for h in (-27, -1, 1, 24):
                for e in (-1, 1):
                    for f in (-1, 1):
                        if (2*p*(p+2*h)*(p+2*h+2*e)) % ell == 0:
                            continue
                        nu = sum(any(x % ell == 0 for x in polys(p,h,e,f,v,j))
                                 for v in range(ell) for j in range(ell))
                        maxdiff = max(maxdiff, abs(nu-5*ell))
                        assert 0 <= 5*ell-nu <= 20
                        total += 1
    for ell in (17,23,31):
        p = 41
        for A in (-23,1,8):
            for slope in (-4,-1,0,3):
                for e in (-1,1):
                    for f in (-1,1):
                        if 2*(2*slope-1)*p*(p+2*A)*(p+2*A+2*e) % ell == 0:
                            continue
                        nu=sum(any(x % ell == 0 for x in polys(p,A+slope*v,e,f,v,j))
                               for v in range(ell) for j in range(ell))
                        assert 0 <= 5*ell-nu <= 20
                        affine+=1
    general_affine = 0
    for ell in (17,23,31):
        p = 41
        for A in (-19,1,3):
            for slope in (-3,1,5):
                for e in (-1,1):
                    for f in (-1,1):
                        C, C1 = A+p, A+p+2*e
                        disc = (slope-1) if slope!=1 else (C-2*f)*(C1-2*f)
                        if (2*p*C*C1*disc) % ell == 0:
                            continue
                        def forbidden(v,j):
                            vj=v*(2*j+slope)
                            forms=(v,2*j+1,v*(2*j+1)+2*f,vj+C,vj+C1)
                            return any(n%ell==0 for n in forms)
                        nu = sum(forbidden(v,j) for v in range(ell) for j in range(ell))
                        assert 0<=5*ell-nu<=20
                        general_affine+=1
    # Direct CRT multiplicativity for the pair of polynomial-bad residue sets.
    p,h,e,f = 43,-1,1,-1
    def count(d):
        return sum(all(any(x % ell == 0 for x in polys(p,h,e,f,v,j))
                       for ell in (13,17) if d % ell == 0)
                   for v in range(d) for j in range(d))
    n13,n17,n221 = (count(d) for d in (13,17,221))
    assert n221 == n13*n17
    return dict(prime_tests=total, affine_prime_tests=affine, odd_affine_prime_tests=general_affine, max_abs_error_from_5ell=maxdiff,
                squarefree_crt=[n13,n17,n221])


def tenth_bounds(m):
    scale = 10**8
    target = m * scale**10
    lo, hi = 0, (m+1)*scale
    while hi-lo>1:
        mid=(hi+lo)//2
        if mid**10<=target:
            lo=mid
        else:
            hi=mid
    return Fraction(lo,scale),Fraction(hi,scale)


def certify_excess(a,b,K,N,M):
    # V_p <= K^theta, B*_p >= M; discrete certificates avoid log evaluations.
    assert a+b<=K
    low=(a+b)*tenth_bounds(a+b)[0]-a*tenth_bounds(a)[1]-b*tenth_bounds(b)[1]
    base=2*(tenth_bounds(2)[1]-1)
    lower=low/(N*tenth_bounds(K)[1])-base/M
    return str(lower)


def slab(R, cap=None, oracle=False, extended=False):
    z = isqrt((2 if extended else 1)*R)
    cap = int(log(R)**KAPPA) if cap is None else cap
    cal, stages = prepare(R, z)
    start = 6*((R + 5)//6)
    initial = list(range(start,2*R+1,6))
    N = len(initial)
    # A stationary list partitions its actual tags by their latest deposit.
    # None means the unique tag born here. Earlier ancestors are not overwritten
    # in the separate small-slab tagged oracle.
    pools = {x:[(None,1)] for x in initial}
    ordinary = {x:1 for x in initial}
    full = defaultdict(float)
    by_h = defaultdict(float)
    leaves = {x:[(x,())] for x in initial} if oracle else {}
    first_seen = set()
    marked_H = max(2,int(log(R)**2.5))
    no_mark = 1-1/marked_H
    marked_change = 0.
    terminal_start = int(z*exp(-log(R)**0.05))
    terminal_before, terminal_slots = 1.,0
    dead = 0
    V = 1.0
    U = 0.0
    static = 2*R//6+1
    J = max(1,ceil(N/log(R)**2),ceil(S**(1/THETA)*N/cap))
    top = max(5,ceil(z/2))
    counts = Counter()
    example = None
    positivity_example = None
    far_example = None
    expensive_far = None
    overflow = None
    for p, sites in stages.items():
        if p>terminal_start:
            terminal_slots+=len(sites)
        old_static = static
        effective = max(static,J)
        U += (2**S-2)*len(sites)/effective
        static -= len(sites)
        stage_cost = defaultdict(float)
        stage_h = defaultdict(float)
        incoming = defaultdict(list)
        old_tags = defaultdict(list)
        direct_total = 0.
        stage_far = []
        for x in sites:
            un = ordinary.pop(x,0)
            group = pools.pop(x,())
            if not un:
                assert not group
                continue
            y, word = cal.relax(x,p)
            assert word[0] == p and y % 6 == 0 and y < x and cal.stage(y)>p
            prev = ordinary.get(y,0)
            if prev:
                marked_change += (prev*no_mark**(prev-1)*(1-no_mark**un)
                                  +un*no_mark**(un-1)*(1-no_mark**prev))
            ordinary[y] = prev+un
            if not group:
                continue
            m = sum(w for _,w in group)
            assert 1 <= m <= cap
            incoming[y].append((x,m,word))
            if oracle:
                yl, wl = literal(x,p)
                assert (yl,wl) == (y,word)
                old_tags[x] = [(tag,hist+((p,x,word),)) for tag,hist in leaves.pop(x)]
        for y, entries in incoming.items():
            cohorts = pools.get(y,[]).copy()
            a = sum(w for _,w in cohorts)
            resident = a
            before = clipped(a,cap)
            if oracle:
                tagged = leaves.get(y,[]).copy()
            for x,b,word in entries:  # prepare() visits the sources in increasing order
                ap,e = launch(x,p)
                raw = clipped(a+b,cap)-clipped(a,cap)-clipped(b,cap)
                assert -1e-9<=raw<=S*(cap**THETA)*min(a,b)+1e-8
                raw = max(0.,raw)
                before += clipped(b,cap)
                for ancestor,m in cohorts:
                    if ancestor is None:
                        kind = "unmoved_seed"
                    else:
                        B,q = ancestor
                        bq,f = launch(B,q)
                        h = p*ap-q*bq
                        gi,gj = x-p+1-y,B-q+1-y
                        assert 2*h == gi-gj-e+f
                        kind = "same_stage" if p==q else "older_deposit"
                        if p==q:
                            assert h and h%p==0
                        if top<=q<=p:
                            counts["top_cohort_incidences"] += 1
                            stage_h[h] += raw*m/a
                            if abs(h)<=cap:
                                counts["top_incidences_abs_h_le_K"] += 1
                            if p!=q and p*q>R and ap*bq and raw>1e-8:
                                counts["distinct_stage_positive_cohorts_product_gt_R"]+=1
                                if overflow is None or abs(h)<abs(overflow["h"]):
                                    overflow=dict(p=p,q=q,product=p*q,x=x,B=B,y=y,h=h)
                            if p!=q and abs(h)>cap and raw>1e-8:
                                yy,oword = cal.relax(B,q)
                                assert yy==y
                                shared = sorted((set(oword)&set(word))-{3,p})
                                score = (len(shared),abs(h))
                                if far_example is None or score>far_example[0]:
                                    far_example=(score,dict(p=p,q=q,x=x,B=B,y=y,h=h,
                                        e=e,f=f,old_cohort_mass=m,accumulated_mass=a,
                                        incoming_mass=b,gi=gi,gj=gj,
                                        old_length=len(oword),incoming_length=len(word),
                                        shared_in_these_two_repairs=shared))
                                stage_far.append((raw,len(shared),dict(p=p,q=q,x=x,B=B,y=y,h=h,
                                    accumulated_mass=a,incoming_mass=b,old_cohort_mass=m,
                                    stationary_mass=resident,shared=shared,gi=gi,gj=gj)))
                            if p!=q and p*ap==q*bq==0:
                                counts["top_zero_portal_incidences"] += 1
                            if p!=q and h and h%p and ap>0 and bq>0:
                                F=polys(p,h,e,f,q,bq)
                                assert F[3]==x-e and F[4]==x+e and F[2]==B+f
                                assert all(cal.least(n)>=q for n in F if n>1)
                        if oracle and q<p and gi>0 and gj>0 and abs(h)<=4 and raw>1e-8:
                            positivity_example=dict(R=R,p=p,q=q,x=x,B=B,y=y,h=h,
                                                    incoming_tail=gi,old_tail=gj)
                    stage_cost[kind] += raw*m/a
                if oracle:
                    for (left,hist),(right,rhist) in ((k,l) for k in tagged for l in old_tags[x]):
                        pair = tuple(sorted((left,right)))
                        assert pair not in first_seen
                        first_seen.add(pair)
                        if not hist or hist[-1][0]>=p:
                            continue
                        q,B,_ = hist[-1]
                        bq,f = launch(B,q)
                        h = p*ap-q*bq
                        # Every earlier cross-tag node would have been the LCA already.
                        # For this mixed join the stationary tag undergoes no current motion.
                        # Count distinct firing primes >=5 (omit compulsory p).
                        labels = {r for _,_,w in hist for r in w if r>=5}
                        rlabels = {r for _,_,w in rhist for r in w if r>=5}
                        shared = sorted((labels & rlabels)-{p})
                        score = (len(shared),abs(h))
                        if shared and (example is None or score>example[0]):
                            example = (score,dict(R=R,cap=cap,stationary_root=left,
                                    moving_root=right,destination=y,stationary_mass=sum(
                                    n for anc,n in cohorts if anc is None or anc[1]<p),
                                    a=a,b=b,p=p,q=q,x=x,B=B,h=h,shared=shared,
                                    distinct_union=len(labels|rlabels),
                                    old_history=hist,incoming_history=rhist))
                    tagged.extend(old_tags[x])
                a+=b
                cohorts.append(((x,p),b))
            direct_total += clipped(a,cap)-before
            if a>cap:
                dead+=a
                counts["deleted_batches"]+=1
                pools.pop(y,None)
                if oracle:
                    leaves.pop(y,None)
            else:
                pools[y]=cohorts
                if oracle:
                    leaves[y]=tagged
        close(sum(stage_cost.values()),direct_total)
        dv = direct_total/N
        sec = log1p(dv/V)/dv if dv>0 else 1/V
        for raw,nshared,record in stage_far:
            excess=sec*raw/N - (2**S-2)/effective
            if excess>1e-14:
                score=(nshared,min(record['incoming_mass'],record['old_cohort_mass']))
                if expensive_far is None or score>expensive_far[0]:
                    expensive_far=(score,dict(record,positive_node_excess=rounded(excess),
                            static_before=old_static,certified_lower=certify_excess(
                            record['accumulated_mass'],record['incoming_mass'],cap,N,old_static)
                            if record['accumulated_mass']+record['incoming_mass']<=cap else None))
        for kind,raw in stage_cost.items():
            full[kind]+=sec*raw/N
        for h,raw in stage_h.items():
            by_h[h]+=sec*raw/N
        V+=dv
        if p<=terminal_start:
            terminal_before=V
    assert (V-terminal_before)*N <= S*cap**S*terminal_slots+1e-5
    marked_probability=fsum(m*(1-no_mark**(m-1)) for m in ordinary.values())/N
    close(marked_change/N,marked_probability)
    if expensive_far:
        record=expensive_far[1]
        y1,w1=literal(record['x'],record['p'])
        y2,w2=literal(record['B'],record['q'])
        assert y1==y2==record['y']
        assert sorted((set(w1)&set(w2))-{3,record['p']})==record['shared']
        record['literal_word_lengths']=[len(w1),len(w2)]
    close(sum(full.values()),log(V))
    close(V, (sum(clipped(sum(n for _,n in c),cap) for c in pools.values())
              +cap**THETA*dead)/N)
    F = fsum(clipped(m,cap) for m in ordinary.values())/N
    deficit = 0.
    for y,m in ordinary.items():
        r=sum(n for _,n in pools.get(y,()))
        if m<=cap:
            assert r==m
        else:
            assert r<=cap
            deficit+=r*(cap**THETA-r**THETA)
    close(V, F-deficit/N)
    c_theta = THETA*S**(-1-1/THETA)
    assert (1-c_theta)*F<=V+1e-8 and V<=F+1e-8
    if oracle:
        direct = {tag:tag for tag in initial}
        for p in stages:
            fy=defaultdict(list)
            for tag,x0 in direct.items():
                yy,_ = literal(x0,p)
                fy[yy].append(tag)
            direct = {tag:yy for yy,grp in fy.items() if len(grp)<=cap for tag in grp}
        assert direct=={tag:yy for yy,grp in leaves.items() for tag,_ in grp}
    H=cap
    top_all=sum(by_h.values())
    return dict(R=R,z=z,top_lower=top,K=cap,N=N,dead_tags=dead,
                signed_ratio=rounded((log(V)-U)/log(log(R))),
                log_V=rounded(log(V)),U=rounded(U),F=rounded(F),V=rounded(V),
                marked_H=marked_H,marked_probability=rounded(marked_probability),
                terminal_start=terminal_start,terminal_static_retirements=terminal_slots,
                terminal_increment_over_cap_power=rounded((V-terminal_before)/cap**THETA),
                counts=dict(sorted(counts.items())),
                full_log_cost={k:rounded(v) for k,v in sorted(full.items())},
                top_full_cost=rounded(top_all),
                top_abs_h_le_K_cost=rounded(sum(v for h,v in by_h.items() if abs(h)<=H)),
                top_largest_K_bins_cost=rounded(sum(sorted(by_h.values(),reverse=True)[:H])),
                top_distinct_h=sum(v>1e-14 for v in by_h.values()),
                oracle_first_pairs=len(first_seen) if oracle else None,
                extended_product_example=overflow,
                positive_excess_far_example=expensive_far[1] if expensive_far else None,
                large_imbalance_top_example=far_example[1] if far_example else None,
                mixed_example=example[1] if example else None,
                balanced_nonempty_tails_example=positivity_example)


def arithmetic_box(R):
    z=isqrt(R)
    cal, stages = prepare(R,z)
    band=[p for p in stages if 2*p>=z]
    sources={p: [(x,*launch(x,p)) for x in stages[p]] for p in band}
    hits=Counter()
    independently=Counter()
    for q,p in combinations(band,2):
        for x,a,e in sources[p]:
            for B,b,f in sources[q]:
                h=p*a-q*b
                if abs(h)<=5 and p*a+q*b:
                    hits[h]+=1
        for h in range(-5,6):
            for b in range(1+(2*R+1)//(2*q)):
                if (q*b+h)%p:
                    continue
                a=(q*b+h)//p
                if min(a,b)<0 or p*a+q*b==0:
                    continue
                for e in (-1,1):
                    x=p*(2*a+1)+e
                    if x>2*R or x%6 or cal.stage(x)!=p:
                        continue
                    for f in (-1,1):
                        B=q*(2*b+1)+f
                        if B<=2*R and B%6==0 and cal.stage(B)==q:
                            independently[h]+=1
    assert hits==independently
    return dict(R=R,band=[min(band),max(band)],nonzero_portal_counts=
                {str(h):hits[h] for h in range(-5,6)})


if __name__=="__main__":
    sizes=tuple(map(int,sys.argv[1:])) or SLABS
    data=dict(theta=THETA,kappa=KAPPA,top_band="ceil(floor(sqrt(R))/2) <= q <= p <= floor(sqrt(R))",
              local=local_curves(),arithmetic=arithmetic_box(24000),
              deletion_oracles=[slab(600,4,True),slab(1800,8,True)],
              full_history_oracle=slab(12000,None,True),
              extended_cutoff=slab(96000,extended=True),
              slabs=[slab(R) for R in sizes])
    print(json.dumps(data,indent=2,sort_keys=True))
