#!/usr/bin/env python3
"""Replay an all-roots common label mask on two actual legal primed graphs.
python3 -B common_mask_replay.py /path/to/pinned/repo
No inferred density or unbounded terminal statement.
"""
from collections import Counter
from functools import lru_cache
from math import gcd,lcm,prod
from pathlib import Path
import json,runpy,sys


def vp(x,p):
    assert x>0
    k=0
    while x%p==0:
        x//=p;k+=1
    return k


def replay(g,w,J,terminal,removed,starts,depths):
    rows,boundary=g['graph'](w,J)
    ps=tuple(g['primes'](w));removed=set(removed)
    @lru_cache(None)
    def full(v):
        return tuple(p for p in ps if v%p in (1,p-1))
    def old(v):
        return tuple(rows[v]) if v not in boundary else ()
    def rebuilt(v):
        if v in boundary:return ()
        a=tuple(p for p in full(v) if p not in removed)
        return tuple(p for p in a if p<=a[0]**2) if a else ()
    def cut(row):
        return lambda v:tuple(p for p in row(v) if p not in removed)
    def execute(row,s,fuel):
        sites=[s];word=[]
        for i in range(fuel+1):
            v=sites[-1];a=row(v)
            if not a:return word,sites,True
            if i==fuel:return word,sites,False
            q=a[0];word.append(q);y=v-g['d'](q)
            assert y<v and y in rows
            sites.append(y)
        raise AssertionError
    assert terminal not in boundary and set(old(terminal))==set(full(terminal))==removed
    out=[];paths=[];products=[]
    for s,n in zip(starts,depths):
        orig=execute(old,s,n)
        word,sites,rough=orig
        assert not rough and sites[-1]==terminal and len(word)==n and not set(word)&removed
        assert all(v not in boundary for v in sites)
        for v in sites:
            raw=full(v)
            assert tuple(old(v))==tuple(p for p in raw if p<=raw[0]**2)
        # Filter the original legal rows, *or* the full raw rows, *or* recompute
        # the least-constrained legal rows after deletion. All are exact here.
        for fn in [cut(old),cut(full),rebuilt]:
            assert execute(fn,s,n)==(word,sites,True)
            assert execute(fn,s,n+20)==(word,sites,True)
        P=prod(word);products.append(P);paths.append(set(sites))
        out.append(dict(start=s,original_fuel=n,original_rough=rough,
                        actual_word=word,site_count=len(sites),after_mask_rough=True,path_product=P))
    assert len(starts)==len(set(starts))
    assert all(starts[i] not in paths[j] for i in range(len(starts)) for j in range(len(starts)) if i!=j)
    D=lcm(*products);W=[D//P for P in products];assert gcd(*W)==1
    for P,a in zip(products,W):assert P*a==D
    Q={}
    for p in sorted(removed):
        side=1 if terminal%p==1 else -1
        e=vp(terminal-side,p);assert e>0 and vp(terminal+side,p)==0
        assert vp(D,p)==0 and all(vp(P,p)==vp(a,p)==0 for P,a in zip(products,W))
        precision=max(e,2);m=p**precision
        ratios=[pow(P,-1,m)*D%m for P in products]
        assert ratios==[a%m for a in W]
        Q[p]=dict(side_subtracted=side,endpoint_factor_valuation=e,
                  common_primitive_denominator_valuation=0,precision=precision,
                  common_endpoint_parameter=D%m,primitive_transport_units=ratios)
    return dict(w=w,cut=J,physical_terminal=terminal,removed=sorted(removed),
                exact_full_terminal_labels=list(full(terminal)),antichain_starts=True,
                routes=out,shared_lcm_bits=D.bit_length(),
                primitive_column_gcd=gcd(*W),shared_endpoint_valuations=Q)


def main(root):
    g=runpy.run_path(str(root/'research/twin-prime-sparse-gate-transfer/verify.py'))
    s=replay(g,160,912,1332,[11,31,43],[1392,1362,1356],[5,1,4])
    rows,bd=g['graph'](160,912)
    tab={1332:[11,31,43],1338:[7,13],1344:[5,17],1350:[7,19],1356:[5,23],
         1362:[29,47],1368:[37],1374:[5,11],1380:[7],1386:[5,19],1392:[7,13]}
    assert all(rows[x]==a and x not in bd for x,a in tab.items())
    assert s['shared_endpoint_valuations'][11]['endpoint_factor_valuation']==3
    j=json.loads((root/'research/openai-tensor-arithmetic-core-round3/marked-case-8.json').read_text())
    ids=[3398259618,3398273868,3398277768,3398301858,3398303268,3398303478]
    assert set(ids)<=set(j['protectedOrigins'])
    rr=[next(r for r in j['privateRows'] if r['origin']==i) for i in ids]
    labels,bd=g['graph'](j['w'],j['J'])
    assert all(r['mark'] in labels[r['origin']] and r['landing']==r['origin']-g['d'](r['mark']) for r in rr)
    p=replay(g,j['w'],j['J'],3398221398,[38273,44819,75821,88789],
             [r['landing'] for r in rr],[57,39,53,92,101,139])
    for a,r in zip(p['routes'],rr):
        a['original_mark']=r['mark'];a['protected_mark_origin']=r['origin']
    assert all(a['endpoint_factor_valuation']==1 for a in p['shared_endpoint_valuations'].values())
    return dict(small_replay=s,small_verified_lean_row_table=tab,
                pinned_case8_lower_arms=p)


if __name__=='__main__':
    if not __debug__:raise RuntimeError('no -O')
    print(json.dumps(main(Path(sys.argv[1])),indent=2,sort_keys=True))
