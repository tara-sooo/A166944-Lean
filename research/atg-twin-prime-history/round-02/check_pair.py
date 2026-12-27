"""Exact integer checks of PAIR-CLEANUP.md, no limiting estimate inferred."""
from collections import Counter,defaultdict
from itertools import combinations
from math import prod
import json

def d(p):return p-(1 if p%6==1 else -1)

def fmap(ps):
    n=prod(ps); F=[]
    for i in range(n):
        v=6*i
        p=next((p for p in ps if v%p in (1,p-1)),None)
        if p is None:F.append(i)
        else:
            j=i-d(p)//6
            assert 0<=j<i
            F.append(F[j])
    return F

def ext(F,i):
    k,j=divmod(i,len(F));return k*len(F)+F[j]

def verify():
    ps=[5,7,11,13,17]
    F={0:[0]}
    rec=[];old=0
    for j,p in enumerate(ps):
        U=F[old];V=F[p]=fmap(ps[:j+1])
        N=len(U)
        mu=Counter(U);nu=Counter(V)
        old_sites=[i for i in range(len(V)) if ext(U,i)==i]
        buckets=defaultdict(list)
        for v in old_sites:buckets[V[v]].append(v)
        phases=Counter()
        for g,vs in buckets.items():
            for u,v in combinations(vs,2):
                assert u<v
                gap=6*(v-u)
                assert p<=gap+2
                assert (6*v)%p in (1,p-1)
                i=v%N;k=u-(v-i)
                assert ext(U,k)==k
                phases[k,i]+=1
        assert all(n<=2 for n in phases.values())
        diff=sum(m*m for m in nu.values())-p*sum(m*m for m in mu.values())
        check=2*sum(mu[u%N]*mu[v]*count for (u,v),count in phases.items())
        assert diff==check
        for v in mu:
            lower=ext(U,v-d(p)//6)
            assert phases[lower,v]==2
        # Check the exact conditional update table, enumerating all p lifts
        # of close old-gate pairs plus possible larger overlapping gaps.
        ntests=0
        for v in mu:
            for gap in range(1,2*p+1):
                u=v-gap
                if ext(U,u)!=u:continue
                c=2 if (6*gap)%p==0 else 1 if (6*gap)%p in (2,p-2) else 0
                counts=Counter()
                for phase in range(p):
                    vlo=v+phase*N;ulo=u+phase*N
                    first=(6*ulo)%p in (1,p-1);second=(6*vlo)%p in (1,p-1)
                    assert first==(ext(V,ulo)!=ulo) and second==(ext(V,vlo)!=vlo)
                    counts[first,second]+=1
                    if p>6*gap+2:assert ext(V,ulo)!=ext(V,vlo)
                assert [counts[True,True],counts[True,False],counts[False,True],counts[False,False]]==[c,2-c,2-c,p-4+c]
                ntests+=1
        rec.append(dict(p=p,lattice_period=len(V),old_gates=len(mu),new_gates=len(nu),
                        newly_colliding_old_gate_keys=len(phases),energy_increment_numerator=diff,
                        joint_tables_checked=ntests))
        old=p
    examples=[]
    for A,B in [(11,17)]:
        U=F[A];V=F[B];tot=0;merged=0
        for u in range(len(V)):
            if ext(U,u)!=u:continue
            for gap in range(1,(A-3)//6+1):
                v=u+gap
                if v>=len(V) or ext(U,v)!=v:continue
                tot+=1
                if V[u]!=V[v]:continue
                merged+=1
                changes=[]
                prev=A
                for p in ps:
                    if A<p<=B:
                        a=ext(F[p],u);b=ext(F[p],v)
                        if (a,b)!=(ext(F[prev],u),ext(F[prev],v)):
                            changes.append((p,6*a,6*b))
                        prev=p
                assert len(changes)>=2
                if not examples:examples.append(dict(A=A,B=B,starts=(6*u,6*v),changes=changes))
        rec.append(dict(A=A,B=B,nearby_old_gates=tot,newly_merged=merged,
                        example=examples))
    return rec

if __name__=='__main__':
    if not __debug__:raise SystemExit('assertions required')
    print(json.dumps(verify(),indent=2))
