#!/usr/bin/env python3
"""Actual fork contrasts after integral hidden-vertex contraction.
python3 -B fork_boundary.py /path/to/pinned/repository ; needs shared_boundary.py.
"""
from collections import defaultdict
from fractions import Fraction
from itertools import combinations
from math import gcd,lcm,prod
from pathlib import Path
import json,runpy,sys


def rankq(A):
    A=[[Fraction(x) for x in r] for r in A]
    k=0
    for j in range(len(A[0])):
        h=next((h for h in range(k,len(A)) if A[h][j]),None)
        if h is None:continue
        A[k],A[h]=A[h],A[k]
        for i in range(k+1,len(A)):
            u=A[i][j]/A[k][j]
            if u:A[i]=[x-u*y for x,y in zip(A[i],A[k])]
        k+=1
    return k


def det(A):
    if not A:return 1
    return sum((-1)**j*x*det([v[:j]+v[j+1:] for v in A[1:]]) for j,x in enumerate(A[0]))


def determinantal(A):
    return [gcd(*(abs(det([[A[i][j] for j in c] for i in r]))
                  for r in combinations(range(len(A)),k)
                  for c in combinations(range(len(A[0])),k)))
            for k in range(1,min(len(A),len(A[0]))+1)]


def forest(g,w,J,specs,largest):
    ls,bd=g['graph'](w,J);F={};U=set();pairs=[]
    for i,q,r in specs:
        assert q in ls[i] and r in ls[i] and q!=r
        a,b=i-g['d'](q),i-g['d'](r);pairs.append((i,a,b))
        for v in (a,b):
            while v not in U:
                U.add(v)
                if v in bd or not ls[v]:break
                t=ls[v][-1] if largest else ls[v][0];y=v-g['d'](t)
                assert y in ls and y<v;F[v]=(y,t);v=y
    T={};words={}
    for v in sorted(U):
        if v not in F:T[v]=v;words[v]=()
        else:
            y,q=F[v];T[v]=T[y];words[v]=(q,)+words[y]
    ends=sorted(set(T.values()))
    return pairs,T,words,dict(terminal_order=ends,boundary_ends=[t for t in ends if t in bd],
                               label_free_ends=[t for t in ends if not ls[t]],vertices=len(U),edges=len(F))


def evaluate_constraint(ends,weighted,p):
    # One scalar at each actual end; count balanced and unpinned surviving components.
    edges=defaultdict(list);pin=set()
    for i,a,b,A,B in weighted:
        if p:A%=p;B%=p
        if A and B:
            ratio=A*pow(B,-1,p)%p if p else Fraction(A,B)
            inv=B*pow(A,-1,p)%p if p else 1/ratio
            edges[a].append((b,ratio));edges[b].append((a,inv))
        elif A:pin.add(a)
        elif B:pin.add(b)
    seen=set();free=[]
    for t in ends:
        if t in seen:continue
        vals={t:1};que=[t];balanced=True
        for a in que:
            for b,k in edges[a]:
                v=vals[a]*k
                if p:v%=p
                if b not in vals:vals[b]=v;que.append(b)
                elif vals[b]!=v:balanced=False
        seen.update(vals)
        if balanced and not pin.intersection(vals):free.append(sorted(vals))
    return dict(rank=len(ends)-len(free),free_components=free,pinned_terminals=sorted(pin))


def eval_case(g,w,J,specs,largest,picks,drank,detail=True,cap=None):
    pairs,T,word,m=forest(g,w,J,specs,largest)
    ends=m['terminal_order'];S={v for _,a,b in pairs for v in (a,b)}
    def product(s):
        if cap is None:return prod(word[s])
        c,L=cap
        return prod(q**min(c,word[s].count(q)) for q in L)
    P={s:product(s) for s in S}
    D={t:lcm(*(P[s] for s in S if T[s]==t)) for t in ends}
    W={s:D[T[s]]//P[s] for s in S}
    for t in ends:assert gcd(*(W[s] for s in S if T[s]==t))==1
    rows=[];A=[];delta=[];markgap=[]
    for (i,a,b),(i0,q,r) in zip(pairs,specs):
        assert i==i0
        row=[0]*len(ends);row[ends.index(T[a])]+=W[a];row[ends.index(T[b])]-=W[b];A.append(row)
        rows.append((i,T[a],T[b],W[a],W[b]))
        delta.append(sum(word[a])-sum(word[b]))
        markgap.append(g['d'](r)-g['d'](q))
    rr=evaluate_constraint(ends,rows,0)
    assert rankq(A)==rr['rank']
    pr=sorted({q for s in S for q in word[s]}|set(picks))
    pp={p:evaluate_constraint(ends,rows,p) for p in pr}
    for p,x in pp.items():assert x['rank']==drank(A,p)
    m.update(roots=[i for i,_,_ in pairs],rational_rank=rr['rank'],
             nontrivial_at_observed_suffix_primes={p:u['rank'] for p,u in pp.items() if u['rank']<rr['rank']},
             requested_local={p:pp[p] for p in picks},lcm_bits={t:D[t].bit_length() for t in ends})
    if detail:
        m.update(weighted_rows=rows,matrix=A,determinantal_divisors=determinantal(A),
             actual_arms=[dict(origin=i,marks=[q,r],starts=[a,b],forward_words=[word[a],word[b]])
                          for (i,a,b),(_,q,r) in zip(pairs,specs)],
             additive_forest_contrasts=delta,initial_displacement_gaps=markgap)
        AA=[r+[x] for r,x in zip(A,delta)]
        m['augmented_additive_rank']={'Q':rankq(AA),**{str(p):drank(AA,p) for p in picks}}
    return m


def main(root):
    g=runpy.run_path(str(root/'research/twin-prime-sparse-gate-transfer/verify.py'))
    dir=Path(__file__).parent;dr=runpy.run_path(str(dir/'shared_boundary.py'))['dense_rank']
    def small(w,J,ids,ps,cap=None):
        ls,bd=g['graph'](w,J)
        specs=[(i,ls[i][0],ls[i][-1]) for i in ids]
        assert all(i>=J+2*w and i not in bd and g['d'](q)!=g['d'](r) for i,q,r in specs)
        return eval_case(g,w,J,specs,True,ps,dr,cap=cap)
    u=[1332,1338,1344,1392];v=[516,528,534,576];out={}
    a=out['w160_full']=small(160,912,u,[19,37])
    b=out['w160_capped']=small(160,912,u,[19,37],(1,[13,19,37]))
    c=out['w78_full']=small(78,360,v,[29,31])
    d=out['w78_capped']=small(78,360,v,[29,31],(2,[5,7,29,31]))
    assert a['matrix']==[[-30229,0,65],[703,0,-13],[0,0,-12],[1,-1,0]]
    assert b['matrix']==[[-703,0,13],[703,0,-13],[0,0,-12],[1,-1,0]]
    assert c['matrix']==d['matrix']==[[-186,0,0],[-1054,0,0],[35,-29,0],[0,-1,1]]
    assert [x['determinantal_divisors'] for x in (a,b,c)]==[[1,1,1406],[1,1,8436],[1,1,1798]]
    assert c['requested_local'][29]['free_components']==[[522,570]]
    assert c['requested_local'][31]['free_components']==[[462,522,570]]
    assert c['augmented_additive_rank']=={'Q':4,'29':3,'31':3}
    for key,pair,defect in [('initial_displacement_gaps',[6,12],66),('additive_forest_contrasts',[7,12],83)]:
        x=c[key];assert x[:2]==pair and 17*x[0]-3*x[1]==defect
    for k in (0,3):
        j=json.loads((root/f'research/openai-tensor-arithmetic-core-round3/marked-case-{k}.json').read_text())
        specs=[(r['origin'],r['mark'],r['second']) for r in j['privateRows'] if r['origin'] in j['protectedOrigins']]
        m=eval_case(g,j['w'],j['J'],specs,False,[],dr,detail=False)
        assert m['rational_rank']==len(specs) and not m['nontrivial_at_observed_suffix_primes']
        out[f'protected_case{k}_both_marks']=m
    return out


if __name__=='__main__':
    if not __debug__:raise RuntimeError('no -O')
    print(json.dumps(main(Path(sys.argv[1])),indent=2,sort_keys=True))
