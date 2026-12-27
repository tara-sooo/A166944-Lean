#!/usr/bin/env python3
"""Exact Smith and saturated boundary reduction for actual pinned suffix forests.
Run python3 -B shared_boundary.py /path/to/A166944-Lean  (standard library).
"""
from collections import Counter,defaultdict
from math import gcd,lcm
from pathlib import Path
import json,runpy,sys


def dense_rank(rows, p):
    a=[list(row) for row in rows]
    if not a: return 0
    k=0
    for j in range(len(a[0])):
        h=next((h for h in range(k,len(a)) if a[h][j]%p),None)
        if h is None: continue
        a[k],a[h]=a[h],a[k]
        u=pow(a[k][j],-1,p)
        for h in range(k+1,len(a)):
            t=a[h][j]*u%p
            if t:
                for r in range(j,len(a[0])):
                    a[h][r]=(a[h][r]-t*a[k][r])%p
        k+=1
        if k==len(a): break
    return k


def dense_presentation(U,F):
    i={x:k for k,x in enumerate(sorted(U))}
    A=[[0]*len(F) for _ in U]
    for j,(x,(y,q)) in enumerate(sorted(F.items())):
        A[i[x]][j]=-q
        A[i[y]][j]=1
    return A


def forest(g,j,origins):
    ls,bd=g['graph'](j['w'],j['J'])
    starts=[];U=set();F={}
    for i in origins:
        z=next(z for z in j['privateRows'] if z['origin']==i)
        v=z['landing'];q=z['mark']
        assert q in ls[i] and v==i-g['d'](q)
        starts.append(v)
        while v not in U:
            U.add(v)
            if v in bd or not ls[v]:break
            q=ls[v][0];y=v-g['d'](q)
            assert y<v and y in ls
            F[v]=y,q
            v=y
    ends=U-set(F)
    assert all((t in bd) ^ (not bool(ls[t])) for t in ends)
    return U,F,starts,dict(boundary=sum(t in bd for t in ends),
                           label_free=sum(not ls[t] for t in ends))


def p_smith(U,F,p):
    ctr={};dep={};root={};child=defaultdict(list);hits=Counter()
    for x in sorted(U):
        if x not in F:
            ctr[x]=root[x]=x; dep[x]=0
            continue
        y,q=F[x]
        ctr[x]=x if q==p else ctr[y]
        dep[x]=dep[y]+(q==p)
        root[x]=root[y]
        if q==p:
            child[ctr[y]].append(ctr[x])
            hits[ctr[y]]+=1
    height={};expos=[]
    for v in sorted(set(ctr.values()),reverse=True):
        h=sorted((height[u]+1 for u in child[v]),reverse=True)
        height[v]=h[0] if h else 0
        expos+=h[1:]
    np=sum(q==p for _,q in F.values());drop=np-len(hits)
    rad=defaultdict(int)
    for v in U:rad[root[v]]=max(rad[root[v]],dep[v])
    assert drop==len(expos)==sum(max(0,t-1) for t in hits.values())
    assert sum(expos)==np-sum(rad.values())
    return dict(edges=np,rank_drop=drop,exponents=sorted(expos),
                maximal_minor_valuation=sum(expos))


def profile(U,F,starts,kind,go_dense,show):
    ends=U-set(F); idx=defaultdict(list);path={};term={}
    for v in sorted(U):
        if v in F:
            y,q=F[v];path[v]=q*path[y];term[v]=term[y]
        else:path[v]=1;term[v]=v
    for v in starts:idx[term[v]].append(v)
    assert set(idx)==ends
    den={r:lcm(*(path[v] for v in cols)) for r,cols in idx.items()}
    for v in U:assert den[term[v]]%path[v]==0
    W={v:den[term[v]]//path[v] for v in starts}
    assert all(gcd(*(W[v] for v in cols))==1 for cols in idx.values())
    ps=sorted({q for y,q in F.values()})
    ph={p:p_smith(U,F,p) for p in ps}
    if go_dense:
        a=dense_presentation(U,F)
        for p in set(show)|set(ps):
            assert dense_rank(a,p)==len(F)-ph.get(p,{}).get('rank_drop',0)
        # The boundary transfer has one primitive column per actual end.
        b=[[W[v] if term[v]==t else 0 for t in sorted(ends)] for v in starts]
        for p in set(show)|set(ps):assert dense_rank(b,p)==len(ends)
    return dict(vertices=len(U),edges=len(F),starts=len(starts),actual_ends=len(ends),
                actual_end_types=kind,rational_rank=len(F),
                boundary_transfer_rank_all_primes=len(ends),
                terminal_lcm_bitlengths=sorted(D.bit_length() for D in den.values()),
                nontrivial_profiles={p:z for p,z in ph.items() if z['rank_drop']},
                requested_primes={p:ph[p] for p in show if p in ph},
                independent_dense_rank_check=go_dense)


def main(root):
    g=runpy.run_path(str(root/'research/twin-prime-sparse-gate-transfer/verify.py'))
    d=root/'research/openai-tensor-arithmetic-core-round3'
    j8=json.loads((d/'marked-case-8.json').read_text())
    j0=json.loads((d/'marked-case-0.json').read_text())
    A=[3398264898,3398280462]
    assert set(A)<=set(j8['protectedOrigins'])
    control=profile({1,2,3},{2:(1,41),3:(1,17851)},[2,3],{},True,[41,17851])
    assert not control['nontrivial_profiles'] and control['actual_ends']==1
    # A pure-p tree with different subdepths ensures the exponent need not be one.
    sample={2:(1,7),3:(1,7),4:(2,7),5:(3,7),6:(4,7)}
    tree=profile(set(range(1,7)),sample,[5,6],{},True,[7])
    assert tree['nontrivial_profiles'][7]['exponents']==[2]
    out={}
    for name,j,origins,go_dense,show in [
         ('case8_deep_pair',j8,A,True,[5,7,17,41,17851]),
         ('case8_all_protected_lower_only',j8,j8['protectedOrigins'],False,[5,7,17,41,17851]),
         ('case0_all_protected_lower_only',j0,j0['protectedOrigins'],False,[5,7,31])]:
        U,F,s,kind=forest(g,j,origins)
        out[name]=profile(U,F,s,kind,go_dense,show)
    a,b,c=out.values()
    assert (a['vertices'],a['edges'],a['actual_ends'])==(74,73,1)
    assert {p:z['exponents'] for p,z in a['nontrivial_profiles'].items()}=={5:[3],7:[3],17:[1]}
    assert a['requested_primes'][41]['exponents']==a['requested_primes'][17851]['exponents']==[]
    assert (b['vertices'],b['edges'],b['actual_ends'])==(1143,1125,18)
    assert (c['vertices'],c['edges'],c['actual_ends'])==(405,403,2)
    return dict(controls=dict(distinct_prime_wedge=control,one_prime_tree=tree),examples=out)


if __name__=='__main__':
    if not __debug__:raise RuntimeError('no -O')
    print(json.dumps(main(Path(sys.argv[1])),indent=2,sort_keys=True))
