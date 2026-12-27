#!/usr/bin/env python3
"""Kraft depth and physically disjoint combs in one actual legal suffix forest.
python3 -B branch_combs.py /path/to/pinned/repo
"""
from collections import Counter,defaultdict
from fractions import Fraction
from pathlib import Path
import json,runpy,sys


def trace(s,y,F):
    a=[s]
    while a[-1]!=y:a.append(F[a[-1]][0])
    return a


def induced(S,F):
    U=set();child=defaultdict(list)
    for s in S:
        x=s
        while x not in U:
            U.add(x)
            if x not in F:break
            y,q=F[x];child[y].append(x);x=y
    ends=U-set(F);h={};rep={};dep={};root={}
    for x in sorted(U,reverse=True):
        c=child[x]
        if c:
            h[x]=max(h[t] for t in c)+(len(c)>=2);rep[x]=rep[c[0]]
        else:h[x]=0;rep[x]=x
    for x in sorted(U):
        if x not in F:dep[x]=0;root[x]=x
        else:
            y,q=F[x];dep[x]=dep[y]+(len(child[y])>=2);root[x]=root[y]
    assert {v for v in U if not child[v]}==S
    return U,child,ends,h,rep,dep,root


def pack(S0,F,cap,k):
    S=set(S0);initial=len(S);seen=set();records=[];daughters=set()
    cohort=np=0
    while S:
        U,ch,T,h,rep,depth,target=induced(S,F)
        assert all(len(cs)<=cap for cs in ch.values())
        if not records:
            cohort=len(T);depth_hist=Counter(depth[s] for s in S)
            sums=defaultdict(Fraction)
            for s in S:sums[target[s]]+=Fraction(1,cap**depth[s])
            assert max(sums.values())<=1
        candidates=[v for v in U if len(ch[v])>=2 and h[v]>=k]
        if not candidates:break
        y=max(candidates);assert h[y]==k
        stack=[y];sub=set()
        for v in stack:
            sub.add(v);stack.extend(ch[v])
        removed=S&sub
        assert 1+k<=len(removed)<=cap**k
        spine=[y];x=y;forks=[];teeth=[]
        while ch[x]:
            c=sorted(ch[x],key=lambda w:(h[w],w),reverse=True)
            if len(c)>=2:
                leaf=rep[c[1]];t=trace(leaf,x,F)
                assert F[c[0]][1]!=F[c[1]][1]
                forks.append((x,F[c[0]][1],F[c[1]][1]));teeth.append(t)
            x=c[0];spine.append(x)
        assert len(forks)==k and len({t[0] for t in teeth}|{spine[-1]})==k+1
        P=set(spine)
        for tooth in teeth:
            assert tooth[-1] in set(spine) and P.isdisjoint(tooth[:-1]);P.update(tooth)
        used_leaves={t[0] for t in teeth}|{spine[-1]}
        assert P<=sub and seen.isdisjoint(P) and daughters.isdisjoint(used_leaves)
        seen.update(P);daughters.update(used_leaves)
        leafs=sorted(used_leaves);Y=min(b-a for a,b in zip(sorted(S0),sorted(S0)[1:]))
        assert max(leafs)-min(leafs)>=k*Y
        records.append(dict(attachment=y,spine_start=spine[-1],junctions=sorted(forks,reverse=True),
                            tooth_starts=[t[0] for t in teeth],discarded_leaves=len(removed),
                            physical_vertices=len(P),leaf_diameter=max(leafs)-min(leafs)))
        np+=len(P);S-=removed
    assert np==len(seen) and len(S)<=cohort*cap**(k-1)
    nlow=max(0,-(-(initial-cohort*cap**(k-1))//(cap**k)))
    assert len(records)>=nlow
    return dict(initial_starts=initial,actual_terminal_count=cohort,fan_in_cap=cap,junctions_required=k,
                depth_histogram=depth_hist,guaranteed_packing_lower_bound=nlow,
                actual_point_disjoint_combs=len(records),used_distinct_physical_vertices=len(seen),
                distinct_comb_starts=len(daughters),residual_starts=len(S),examples=records[:2])


def main(root):
    g=runpy.run_path(str(root/'research/twin-prime-sparse-gate-transfer/verify.py'))
    w,J,D=12000,270000,6;L,B=g['graph'](w,J)
    inc=defaultdict(list)
    for x,qs in L.items():
        for q in qs:
            y=x-g['d'](q)
            if y in L:inc[y].append((x,q))
    high={y for y,p in inc.items() if len(p)>D}
    pre={x for y in high for x,q in inc[y]}
    F={x:(x-g['d'](a[-1]),a[-1]) for x,a in L.items() if a and x not in B|pre}
    assert all(y not in high for y,q in F.values())
    # This finite input uses actual top-strip sources of indegree zero after the common
    # mask, not an assertion that these are the asymptotic protected tree family.
    starts={v for v in set(F)-{y for y,q in F.values()} if v>=J+2*w}
    U,ch,T,h,rep,dep,rt=induced(starts,F)
    assert len(starts)==726 and len(T)==85 and len(pre)==17
    c=max(sorted(T),key=lambda t:sum(rt[v]==t for v in starts))
    assert c==286062
    a=pack(starts,F,D,2);b=pack({v for v in starts if rt[v]==c},F,D,3)
    assert a['guaranteed_packing_lower_bound']==6 and b['guaranteed_packing_lower_bound']==1
    return dict(w=w,cut=J,all_vertex_count=len(L),high_target_count=len(high),prepaid_source_count=len(pre),
                full_top_cohort=a,largest_observed_basin=b)


if __name__=='__main__':
    if not __debug__:raise RuntimeError('no -O')
    print(json.dumps(main(Path(sys.argv[1])),indent=2,sort_keys=True))
