#!/usr/bin/env python3
"""Finite checks of the two-genuine-edge definitions and local product counts.
This is not an asymptotic proof. No third-party Python dependencies."""
from collections import Counter
from itertools import combinations
from math import isqrt
import json

def primes(n):
    a=bytearray([1])*(n+1); a[0:2]=bytes([0,0])
    for p in range(2,isqrt(n)+1):
        if a[p]:
            a[p*p::p]=bytes(1+(n-p*p)//p)
    return [i for i in range(2,n+1) if a[i]]
import sys
w=int(sys.argv[1]) if len(sys.argv)>1 else 200011
X=6*(w*w//48)
R,y=9,120   # finite knobs; not a test of asymptotic sieve constants
lo=X//4+4*w
hi=X//3-4*w
P=primes(isqrt(hi+10)+3)
I=[p for p in P if 2*R<p<=R*R]
ell=[p for p in I if p%30==1]
qs=[p for p in P if y<p and p**3<=y**4 and p%30==1]
rs=[p for p in P if p**3>=y**5 and p<=y*y]
small=[p for p in P if p<y]
def rough(v,b):
    return all(v%p not in (1,p-1) for p in small if p<b)
def fact(n):
    out=[]
    for p in P:
        if p*p>n:break
        while n%p==0:
            out.append(p);n//=p
    if n>1:out.append(n)
    return out

weak=[];types=Counter();ex={};deg=Counter(); orig=Counter()
for q in qs:
    b=30*pow(30,-1,q)          # x=0 (30), x=1 (q)
    for l in ell:
        if q%l in (1,l-1):continue
        m0=30*q
        c=b+m0*((q-b)*pow(m0,-1,l)%l)   # a=x-q+1=1 (l)
        m=m0*l;start=lo+(c-lo)%m
        for x in range(start,hi+1,m):
            a=x-q+1;u=a-l+1
            if not (rough(x,y) and rough(a,l) and rough(u,y)):continue
            if [v for v in I if (u-2)%v==0]!=[l]:continue
            marks=[r for r in rs if (x+1)%r==0]
            if not marks:continue
            # Alternative readout: use actual complete small-integer prime lists.
            fx1,fx2,fa1,fa2=map(fact,(x-1,x+1,a-1,a+1))
            z1,z2=map(fact,(u-1,u+1)); px=min(fx1[0],fx2[0]);pu=min(z1[0],z2[0])
            J=6*((x-5*w//2)//6)
            assert 4*J>=X and 3*J<=X and J+2*w<=x<=J+3*w and u>J+w+1
            assert (x%30,a%30,u%30)==(0,0,0) and q in fx1 and px>=y
            assert a==x-q+1 and min(fa1[0],fa2[0])==l and l in fa1 and u<a-R and (a-2)%q==0
            assert pu>=y and (pu>w)==(len(z1)==len(z2)==1)
            for r in marks:
                assert r in fx2 and r<=min(w,px**2) and q<=min(w,px**2)
                weak.append((x,a,u,q,l,r));deg.update((x,a,u));orig[x]+=1
                if 100*pu**2>=X:
                    assert max(len(z1),len(z2))<=2
                    kind=('true' if len(z1)==len(z2)==1 else
                          'double_semiprime' if len(z1)==len(z2)==2 else 'mixed')
                    sig=(-1)**(len(z1)+len(z2))
                    assert (sig==1)==(kind!='mixed')
                    types[kind]+=1
                    if kind not in ex:ex[kind]=dict(x=x,a=a,u=u,q=q,l=l,r=r,J=J,lower=z1,upper=z2)

used=set();packed=0
for x,a,u,*_ in sorted(weak):
    if not used.intersection((x,a,u)):
        used.update((x,a,u));packed+=1
assert 3*packed>=len(weak)/max(1,max(deg.values(),default=0))

# Independently enumerate all residue pairs to check the local area,
# singularity cutoff and dimension bounds. Include both active cutoffs.
boxes=0
for q in qs:
  for l in ell:
    C=q+l-2; d=l-1
    discriminant=1
    for h in (q-1,d,C):discriminant*=h*(h-2)*(h+2)
    for t in primes(53):
      if t<=5 or t in (q,l):continue
      for active in [False,True]:
        roots={n%t for n in [2,-C,2-C]+([-d,2-d] if active else [])}
        count=sum(A==0 or B==0 or A*B%t in roots for A in range(t) for B in range(t))
        expected=2*t-1+(t-1)*len(roots-{0})
        assert count==expected and count<=(7 if active else 5)*t
        if discriminant%t:
            assert len(roots-{0})==(5 if active else 3)
        boxes+=1
print(json.dumps(dict(X=X,w=w,R=R,y=y,slab=[lo,hi],history_count=len(weak),distinct_roots=len(orig),
                 distinct_endpoints=len({a[2] for a in weak}),greedy_disjoint=packed,largest_vertex_multiplicity=max(deg.values(),default=0),
                 near_root_types=dict(types),examples=ex,residue_areas_checked=boxes),indent=2,sort_keys=True))

