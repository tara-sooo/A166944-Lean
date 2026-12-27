#!/usr/bin/env python3
"""Two finite places of one affine physical boundary pencil, standard library.
python3 -B boundary_pencil.py /path/to/pinned/repo
"""
from fractions import Fraction
from math import gcd
from pathlib import Path
import json,runpy,sys


def vp(x,p):
    if x==0:return None
    x=abs(x);k=0
    while x%p==0:x//=p;k+=1
    return k


def main(root):
    d=Path(__file__).parent
    g=runpy.run_path(str(root/'research/twin-prime-sparse-gate-transfer/verify.py'))
    actual=runpy.run_path(str(d/'green_boundary.py'))['actual']
    lib=runpy.run_path(str(d/'fork_boundary.py'));det=lib['det'];minors=lib['determinantal'];rank=lib['rankq']
    mod=runpy.run_path(str(d/'shared_boundary.py'))['dense_rank']
    V,F,ends,pairs,tau,nu,P,path=actual(g,90,444,[630,636,648,666,690,714])
    M0=[];M1=[]
    for i,a,b in pairs:
        z0=[0]*len(ends);z1=z0.copy()
        z0[ends.index(tau[a])]+=1+nu[a];z0[ends.index(tau[b])]-=1+nu[b]
        z1[ends.index(tau[a])]+=a;z1[ends.index(tau[b])]-=b
        assert sum(z0)==nu[a]-nu[b] and sum(z1)==a-b
        M0.append(z0);M1.append(z1)
    def J(t):return [[a+t*b for a,b in zip(x,y)] for x,y in zip(M0,M1)]
    def core(t):
        return [[148+612*t,-70-594*t,0],[0,107+630*t,-8-624*t],
                [-127-588*t,0,21+636*t],[216+678*t,0,-21-636*t]]
    def delta(t):
        h=1+660*t;g0=68+708*t;A=core(t)
        return abs(h*g0)*gcd(*(det([u for j,u in enumerate(A) if j!=i]) for i in range(4)))
    assert 70*636-21*594==32046==49*654 and 654%7
    for t in [0,1,7,17,21,35,119,204,5117,217532]:
        assert minors(J(t))[-1]==delta(t) and rank(J(t))==5
        for p in [7,17]:
            if t%p==0:
                assert mod(J(t),p)==4
                assert all(z%p for z in minors(J(t))[:-1])
    lifted={}
    for p,mx in [(7,3),(17,3)]:
        rows={}
        for a in range(1,mx+1):
            m=p**a
            roots=[t for t in range(0,m,p) if delta(t)%m==0]
            truth=([0] if a==1 else [21] if a==2 else []) if p==7 else [(-17*pow(177,-1,m))%m]
            assert roots==truth;rows[a]=roots
        lifted[p]=rows
    for t in range(0,7**4,7):
        x,y=70+594*t,21+636*t
        assert vp(delta(t),7)==min(vp(x,7),vp(y,7))==(2 if t%49==21 else 1)
    for t in range(0,17**3,17):assert vp(delta(t),17)==vp(68+708*t,17)
    # One fixed coefficient lifts at both places, with no actual p-edge promotion.
    t=5117;assert t%49==21 and t%289==204
    D=minors(J(t))
    direct={}
    for p in (7,17):
        d0=g['d'](p);e2=(-p*pow(d0,-1,p*p))%(p*p)
        assert e2==(7 if p==7 else 272)
        direct[p]=dict(maximal_minor_exponent=vp(D[-1],p),edge_increment=p+t*d0,
                       edge_exponent=vp(p+t*d0,p),residue_needed_for_order_two_edge=e2)
        assert direct[p]['maximal_minor_exponent']==2 and direct[p]['edge_exponent']==1
    rat=Fraction(-17,177);assert 68+708*rat==0 and rank(J(rat))==4
    return dict(w=90,cut=444,roots=[r for r,_,_ in pairs],ends=ends,
                constant_matrix=M0,linear_matrix=M1,actual_suffix_labels=sorted({q for _,q in F.values()}),
                common_lifts_of_zero_residue=lifted,simultaneous_T=t,
                rational_rank=rank(J(t)),determinantal_divisors=D,
                two_site_vs_edge=direct,rational_17adic_branch_root=str(rat),
                rational_rank_at_exact_branch_root=rank(J(rat)))


if __name__=='__main__':
    if not __debug__:raise RuntimeError('no -O')
    print(json.dumps(main(Path(sys.argv[1])),indent=2,sort_keys=True))
