"""Exact CRT lift whose full stopped endpoint multigraph is K_2,3.
The tail divisor audit uses an exact common 0 residue for all remaining primes
above 1600, never probabilistic primality or presumed absence of other edges.
"""
from itertools import product
from math import isqrt,prod
from diamonds import primes,d

rows=[(780,0,1230,449,1231),(780,120,1380,599,1259),
      (780,360,1350,569,991),(1050,0,1470,419,1471),
      (1050,120,1140,89,1021),(1050,360,1200,149,839)]
H=[780,1050];S=[0,120,360];stops=H+S
final=[1061,1063,1069,1087,1091]
P={p:(z,h) for a,b,z,q,r in rows for p,h in [(q,1),(r,-1)]}
P.update({p:(z,1) for z,p in zip(stops,final)})
infos={z:[q,r] for a,b,z,q,r in rows}|{z:[p] for z,p in zip(stops,final)}
cap=max(min(L)**2 for L in infos.values()); ps=primes(cap)
assert all(p in ps for p in P)
assert all(z-d(q)==a and z-d(r)==b for a,b,z,q,r in rows)
small=[p for p in ps if p<=1600]; s,m=0,1
for p in small:
    if p in P:
        z,h=P[p]; v=(h-z)%p
    else:
        forbidden={(h-z)%p for z in infos for h in (-1,1)}
        v=next(i for i in range(p) if i not in forbidden)
    assert {z for z in infos if (v+z)**2%p==1}=={z for z,L in infos.items() if p in L}
    s+=m*((v-s)*pow(m,-1,p)%p);m*=p
def balanced_prod(A):
    while len(A)>1:
        A=[a*b for a,b in zip(A[::2],A[1::2])]+(A[-1:] if len(A)%2 else [])
    return A[0]
big=balanced_prod([p for p in ps if p>1600])
x=big*((s*pow(big,-1,m))%m+m)
assert x%m==s and x%big==0 and x%6==0
assert max(infos)+2<1600 and all(z!=1 for z in infos)
# Every p>1600 up to cap divides big, and then x+z≡z≠±1 (mod p).
for z,L in infos.items():
    pmin=min(L)
    assert sorted(L)==[p for p in small if p>=5 and p<=pmin*pmin and (x+z)%p in (1,p-1)]
    assert max(L)<=pmin*pmin<=cap
w=isqrt(28*x);J=x-6;X=6*(w*w//48)
assert X<=4*J and 3*J<=X and cap<w
assert {z for z,L in infos.items() if any(z-d(p)<=-6 for p in L)}==set(stops)
e=[(a,b) for a,b,_,_,_ in rows]
def assign(ids):
    ids=list(ids)
    return any(len({e[i][a] for i,a in zip(ids,bits)})==len(ids) for bits in product(range(2),repeat=len(ids)))
assert not assign(range(6)) and all(assign(set(range(6))-{i}) for i in range(6))
print(dict(input_edges=rows,stops=stops,stop_labels=final,largest_lpf_square=cap,
           covered_primes_through_square=len(ps),x_bits=x.bit_length(),w_bits=w.bit_length(),
           dependent=True,all_six_one_origin_deletions_independent=True))
