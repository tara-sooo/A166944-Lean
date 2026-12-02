#!/usr/bin/env python3
"""Fixed-cut replay, stage-only, hard-budget, and local near-square audit."""
from bisect import bisect_left
from collections import Counter
from math import isqrt, log


def spf(n):
    a = list(range(n + 1))
    for p in range(2, isqrt(n) + 1):
        if a[p] == p:
            for k in range(p*p, n+1, p):
                if a[k] == k:
                    a[k] = p
    return a


def factors(n, a, w):
    while n > 1:
        q = a[n]
        if q > w:
            break
        yield q
        while n % q == 0:
            n //= q


def d(q):
    return q - 1 if q % 6 == 1 else q + 1


def build(a, w, J, H, B, R, free):
    X = 6*(w*w//48)
    Y = 6*(min(X, J+4*w)//6)
    V = range(J+6, Y+1, 6)
    m = {x: min(a[x-1], a[x+1]) for x in V}
    C = {x for x in V if m[x] <= w and x-d(m[x]) <= J}
    A = {x for x in V if x <= J+H}
    for x in C-A:
        A.update(y for y in range(x-6*(R//6), x+6*(R//6)+1, 6) if J < y <= Y)
    E = {}
    for x in V:
        if x in A:
            continue
        r = m[x]
        es = []
        for q in sorted(set(factors(x-1,a,w)) | set(factors(x+1,a,w))):
            y = x-d(q)
            if y <= J or y in A:
                continue
            if free or q <= r*r or (x-d(r) in A and q <= B):
                es.append((q,y))
        E[x] = es
    G = {x for x in E if m[x] <= w and x-d(m[x]) in A
         and not any(q <= B for q,y in E[x])}
    actual = {x for x in E if m[x] <= w and not E[x]}
    assert actual <= G
    for x, es in E.items():
        if x not in G and m[x] <= w:
            assert min(q for q,y in es) <= max(m[x], B)
    release = {x:min(q for q,y in E[x]) for x in G if E[x]}
    assert all(q>B for q in release.values())
    return E,m,G,actual,release,A,C,Y


def reach(starts, E, p, bottom=None):
    seen=set(starts)
    todo=list(seen)
    while todo:
        x=todo.pop()
        for q,y in E[x]:
            if q<=p and (bottom is None or y>=bottom) and y not in seen:
                seen.add(y)
                todo.append(y)
    return seen


def rough(R, m, G, p):
    return {x for x in R if x not in G and m[x]>p}


def bottleneck(starts,E,w):
    k={s:0 for s in starts}
    pred={}
    for x in sorted(E,reverse=True):
        if x not in k:
            continue
        for q,y in E[x]:
            new=max(k[x],q)
            if new<k.get(y,w+1):
                k[y]=new
                pred[y]=(x,q)
    return k,pred


def interval_counts(k,m,G,ps):
    diff=[0]*(len(ps)+1)
    for x,c in k.items():
        if x in G or c>=m[x]:
            continue
        a=bisect_left(ps,c)
        b=bisect_left(ps,m[x])
        if a<b:
            diff[a]+=1
            diff[b]-=1
    n=0
    out=[]
    for i in range(len(ps)):
        n+=diff[i]
        out.append(n)
    return out


def stage_only(A,E,m,G,p,hard):
    R={x for x in A if m[x]>p}
    for x in A-R:
        assert m[x]==p
        cap=2*p+p*log(p)/16 if hard else None
        R.update(rough(reach([x],E,p,None if cap is None else x-cap),m,G,p))
    return R


def composite_candidates(a,J,Y,v):
    # Deliberately overcount: q prime, n=q*m, m>=q; do not require m prime or roughness.
    out=set()
    for q in range(max(5,v+1),isqrt(Y+1)+1):
        if a[q]!=q:
            continue
        for t in range(max(q,(J+5+q-1)//q),(Y+1)//q+1):
            for x in (q*t-1,q*t+1):
                if J<x<=Y and x%6==0:
                    out.add(x)
    return out


def case(a,w,J,H,B,R,free):
    E,m,G,actual,release,A,C,Y=build(a,w,J,H,B,R,free)
    elastic=E
    E={x:([] if x in G else es) for x,es in E.items()}
    S=[x for x in E if J+3*w<=x<=Y and x%30==0]
    ps=[B]+[p for p in range(B+1,w+1) if a[p]==p]
    stats=Counter()
    final_union=set()
    for x in S:
        k,_=bottleneck([x],E,w)
        counts=interval_counts(k,m,G,ps)
        init=rough(reach([x],E,B),m,G,B)
        stage=hard=set(init)
        for i,p in enumerate(ps[1:],1):
            stage=stage_only(stage,E,m,G,p,False)
            hard=stage_only(hard,E,m,G,p,True)
            assert hard<=stage
            assert all(k[y]<=p<m[y] and y not in G for y in stage)
            stats['death']+=bool(counts[i-1]) and not counts[i]
            stats['regeneration']+=not counts[i-1] and bool(counts[i])
            stats['replay_only_stage']+=bool(counts[i]) and not stage
        assert counts[0]==len(init)
        for p in (B,ps[len(ps)//2],w):
            assert {y for y,c in k.items() if c<=p}==reach([x],E,p)
        final=rough(set(k),m,G,w)
        assert len(final)==counts[-1]
        final_union.update(final)
        ec,_=bottleneck([x],elastic,w)
        ef=rough(set(ec),m,actual,w)
        assert final<=ef
        stats['starts']+=1
        stats['hard_live']+=bool(hard)
        stats['endpoint_live']+=bool(stage)
        stats['replay_live']+=bool(final)
        stats['elastic_live']+=bool(ef)
    v=isqrt(J)-3
    k,_=bottleneck(S,E,w)
    Ev=rough({x for x,c in k.items() if c<=v},m,G,v)
    candidates=composite_candidates(a,J,Y,v)
    nontwin={x for x in Ev if m[x]<=w}
    assert nontwin<=candidates
    assert rough(set(k),m,G,w)==final_union
    print('case',w,J,H,B,R,'free' if free else 'hybrid','C',len(C),'Gsmall',len(G),
          'actual',len(actual),'release',sorted(release.items()),dict(stats),
          'near_square',v,'reachable',len(Ev),'candidates',len(candidates),'nontwin',len(nontwin),flush=True)


def example():
    w,J,H,B,R=101,318,6,11,0
    a=spf(6*(w*w//48)+1)
    E,m,G,actual,release,A,C,Y=build(a,w,J,H,B,R,True)
    E={x:([] if x in G else es) for x,es in E.items()}
    x=378
    expected={11:[378],13:[360],17:[360],19:[],23:[],29:[348],101:[348]}
    k,pr=bottleneck([x],E,w)
    for p,ex in expected.items():
        assert sorted(rough(reach([x],E,p),m,G,p))==ex
        assert sorted(rough({y for y,c in k.items() if c<=p},m,G,p))==ex
    assert G=={330} and A=={324} and pr[348]==(378,29)
    print('regeneration_example',w,J,'A',sorted(A),'G',sorted(G),'origin',x,expected,
          'new_edge',pr[348],348,flush=True)


if __name__=='__main__':
    example()
    for w,J,H,B,R in [(101,342,6,11,0),(401,5466,12,17,0),(1009,32772,24,29,6),
                      (2003,144954,42,31,6),(4001,562572,60,37,6)]:
        a=spf(6*(w*w//48)+1)
        for free in (False,True):
            case(a,w,J,H,B,R,free)
