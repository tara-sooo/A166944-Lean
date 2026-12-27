#!/usr/bin/env python3
"""Practical CRT check of the fork coordinates, two directional pin codes,
the low and relay roughness tests, and the actual original legal moves.

Practical bands, wheel, rough cutoff and marks deliberately do not instantiate
the asymptotic scales. This is a finite integer control, not a supply proof.
"""
from math import isqrt
from random import Random
from itertools import accumulate
import json,hashlib,sys
sys.set_int_max_str_digits(1000000)

def primes(n):
    a=bytearray([1])*(n+1);a[:2]=bytes([0,0])
    for p in range(2,isqrt(n)+1):
        if a[p]:a[p*p::p]=bytes(1+(n-p*p)//p)
    return [p for p in range(2,n+1) if a[p]]

B=200; y=50000; alpha=50021;beta=50503;wheel=210
P=primes(beta+100)
assert alpha in P and beta in P
bounds=[(200,600),(600,1000),(1000,2000),(2000,4000),
        (4000,7000),(8000,14000),(16000,24000),(28000,40000)]
pools=[[p for p in P if lo<p<=hi and p%wheel==1] for lo,hi in bounds]
assert all(pools)
def offsets(qs,rs,cs,ds):
    S=list(reversed(list(accumulate([p-1 for p in reversed(qs)]))))+[0]
    v=[S[i]-(rs[i]-1) for i in range(len(qs))]
    t=[v[i]-cs[i]+1 for i in range(len(qs))]
    z=[v[i]-ds[i]+1 for i in range(len(qs))]
    return S,v,t,z
def conditions(labels):
    # labels from lowest to highest: q2 r2 c2 d2 q1 r1 c1 d1
    q,r,c,d=([labels[i+4],labels[i]] for i in range(4))
    S,v,t,z=offsets(q,r,c,d)
    allcenters=S+v+t+z
    if len(set(allcenters))!=9 or any(j>=0 for j in v+t+z):
        return None
    code={}
    # pair of integer offsets from u: both expressions are divisible by the label.
    for i in range(len(q)):
        code[q[i]]=(S[i]-1,S[i+1]-2)
        code[r[i]]=(S[i]+1,v[i])
        code[c[i]]=(v[i]-1,t[i]-2)
        code[d[i]]=(v[i]+1,z[i])
    # At pinned prime, the two code offsets have exactly the same residue.
    for p,(f,g) in code.items():
        if f%p!=g%p or (-f)%p in (1,p-1):
            return None
    if any(all(any((a+s)%p in (1,p-1) for s in allcenters)
               for a in range(p)) for p in P if p<=B):
        return None
    return q,r,c,d,S,v,t,z,allcenters,code

rng=Random(2703)
for trial in range(10000):
    labels=[rng.choice(pool) for pool in pools]
    ans=conditions(labels)
    if ans:break
else:raise AssertionError("no practical admissible choices")
q,r,c,d,S,v,t,z,allcenters,code=ans
pins={p:-f%p for p,(f,g) in code.items()}
pins[alpha]=1; pins[beta]=beta-1

m=1;u=0;local=0
for p in P:
    if p>y and p not in (alpha,beta):continue
    forb=set()
    if p<=B:
        forb={ (sgn-s)%p for s in allcenters for sgn in (1,-1) }
    elif p<y:
        forb={1,p-1}
    for (lo,hi),label in zip(bounds,labels):
        if lo<p<=hi and p!=label:
            forb.update(-f%p for f in code[label])
    if p in pins:
        a=pins[p]; assert a not in forb
    elif wheel%p==0:
        a=0;assert a not in forb
    else:
        a=next(a for a in range(p) if a not in forb)
    u+=m*((a-u)*pow(m,-1,p)%p);m*=p
    local+=1
u+=m # pick a positive representative with no negative centers.
assert u%wheel==0 and u>max(abs(s) for s in allcenters)
w=isqrt(28*u); X=6*(w*w//48); J=6*((u-5*w//2)//6)
assert 4*J>=X and 3*J<=X
for s in allcenters:
    x=u+s
    assert x%6==0 and J+2*w<=x<=J+3*w
    assert all(x%p not in (1,p-1) for p in P if p<=B)
assert all(u%p not in (1,p-1) for p in P if p<y)
assert (u-1)%alpha==0 and (u+1)%beta==0
assert all(p<=min(w,y*y) for p in (alpha,beta))
for (lo,hi),p in zip(bounds,labels):
    for f in code[p]:
        assert [r0 for r0 in P if lo<r0<=hi and (u+f)%r0==0]==[p]
    # pin + verified roughness give legality without needing factorization.
    assert p<=min(w,B*B)
# Independently reverse the spine and read out all marks and children.
def unique(n,band):
    lo,hi=band; lab=[p for p in P if lo<p<=hi and n%p==0]
    assert len(lab)==1
    return lab[0]
x=u
for j in reversed(range(2)):
    band=(1-j)*4
    q0=unique(x-2,bounds[band]);x=x+q0-1
    assert x==u+S[j] and q0==q[j]
    r0=unique(x+1,bounds[band+1]);v0=x-r0+1
    assert v0==u+v[j] and r0==r[j]
    c0=unique(v0-1,bounds[band+2]);d0=unique(v0+1,bounds[band+3])
    assert (c0,d0)==(c[j],d[j]) and (v0-c0+1,v0-d0+1)==(u+t[j],u+z[j])
print(json.dumps(dict(mode="finite_integer_control_nonasymptotic_knobs",B=B,y=y,wheel=wheel,
    bands=bounds,labels_low_to_high=labels,high_labels=[alpha,beta],trials=trial+1,
    local_prime_classes=local,relay_decimal_digits=len(str(u)),
    relay_sha256=hashlib.sha256(str(u).encode()).hexdigest(),vertices=9,
    actual_legal_low_edges=8,actual_high_mark_edges=2,backward_spine_reads=2,
    unique_forward_and_backward_divisibilities=16,
    relative_vertices=allcenters),sort_keys=True,indent=2))
