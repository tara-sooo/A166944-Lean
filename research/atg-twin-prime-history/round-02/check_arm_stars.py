"""Exact integer control for the common-policy multi-arm star criterion.
Arbitrary endpoint tables test the finite combinatorics only.
Real paths are generated independently from the original legal prime graph.
"""
from collections import Counter,defaultdict
from itertools import combinations,product
from math import comb
from random import Random
from fractions import Fraction
import json
from fork_certificate import graph,d,walk

def count(E,r):
    n=len(E)
    if not n:return 0,0
    m=len(E[0]); degree=defaultdict(set)
    for i,A in enumerate(E):
        for b in A:degree[b].add(i)
    F=sum(comb(a,2) for A in E for a in Counter(A).values())
    S=0
    for i,A in enumerate(E):
        for T in combinations(A,r):
            if len(set(T))<r:continue
            S+=sum(len(set(js))==r for js in product(*(degree[y]-{i} for y in T)))
    return F,S

def lower(n,m,b,F,r,D):
    # Multiply (2) out exactly. Its rational factor equals a binomial.
    return (D-r)**r*max(0,comb(m,r)*(n-(D-1)*b)-comb(m-2,r-2)*F)

def core(E,D):
    live=set(range(len(E)))
    while True:
        deg=defaultdict(set)
        for i in live:
            for a in E[i]:deg[a].add(i)
        drop=next((v for v in deg.values() if len(v)<D),None)
        if drop is None:return live,deg
        live-=drop

def extract(E,r):
    b=len(set(sum(E,[])));left=[i for i,A in enumerate(E) if len(set(A))>=r];stars=[]
    good=len(left)
    while len(left)>r*b:
        live,deg=core([E[i] for i in left],r+1)
        assert live
        i=min(live);chosen={i}
        for z in sorted(set(E[left[i]]))[:r]:
            j=min(deg[z]-chosen);chosen.add(j)
        assert len(chosen)==r+1
        stars.append({left[j] for j in chosen})
        left=[q for q in left if q not in stars[-1]]
    assert sum(map(len,stars))==len(set().union(*stars))==good-len(left)
    assert good-len(left)>=max(0,good-r*b)
    return len(stars)

def physical(P,r):
    full=[[set(a) for a in arms] for arms in P]
    n=len(full);m=len(full[0])
    F=sum(bool(A&B) for arms in full for A,B in combinations(arms,2))
    S=0
    for i,arms in enumerate(full):
        for ids in combinations(range(m),r):
            if any(arms[a]&arms[b] for a,b in combinations(ids,2)):continue
            nbr=[{j for j in range(n) if j!=i and any(arms[a]&p for p in full[j])} for a in ids]
            for js in product(*nbr):
                if len(set(js))<r:continue
                S+=1
                # Pick witnesses; common policy implies different contact PAIRS are physically disjoint.
                U=[arms[a]|next(path for path in full[j] if arms[a]&path) for a,j in zip(ids,js)]
                assert all(not x&y for x,y in combinations(U,2))
    return F,S

rng=Random(20261227)
tested=0;nstars=0
for _ in range(300):
    n=rng.randint(2,16);m=rng.randint(2,5);b=rng.randint(1,5)
    E=[[rng.randrange(b) for _ in range(m)] for _ in range(n)]
    for r in range(2,min(3,m)+1):
        F,S=count(E,r)
        for D in range(r+1,n+1):
            assert S>=lower(n,m,b,F,r,D);tested+=1
        nstars+=extract(E,r)
print(json.dumps(dict(mode="abstract",tests=300,inequalities=tested,extracted_stars=nstars)))

w,J=187,1278;f,bd=graph(w,J);m=3
P=[];roots=[];used=set()
for v,Q in f.items():
    if v<J+2*w or v in bd:continue
    tips=list(dict.fromkeys(v-d(q) for q in Q))[:m]
    if len(tips)<m or used&set(tips):continue
    used.update(tips);roots.append(v)
    P.append([walk(a,f[a][-1] if f[a] else 0,-1,f,bd) for a in tips])
E=[[p[-1] for p in arms] for arms in P];n=len(E)
F,S=physical(P,2)
assert (F,S)==count(E,2)==(5,0)
assert roots==[1680,1728,1770,1806] and bd=={1284}
assert lower(n,m,len(bd),F,2,3)==1>S
# Direct independent trial-division confirmation is separate from the certificate.
from math import isqrt
def prime(n):
    return n>1 and all(n%d for d in range(2,isqrt(n)+1))
assert all(prime(y-1) and prime(y+1) for y in set(sum(E,[])))
print(json.dumps(dict(mode="actual",w=w,J=J,K=len(bd),n=n,m=m,r=2,D=3,roots=roots,
                      all_tips=[p[0] for arms in P for p in arms],common_stops=E,
                      self_contacts=F,stars=S,forced_absorption_lower_bound=1,
                      exact_distinct_true_stops=len(set(sum(E,[]))))))
