#!/usr/bin/env python3
"""Replay pre-existing case8 histories down to an actual two-label deep meeting.
Check a low-height global residue dictionary on a small complete legal graph.
Python 3.10+, standard library; Python -B file.py /path/to/pinned/repo.
"""
from pathlib import Path
import json,runpy,sys
from math import prod
def e(p):return 1 if p%6==1 else -1
def phase(p,n):
    def mul(v,w):
        a,b=v;c,d=w
        return ((a*c-b*d)%p,(a*d+b*c-b*d)%p)
    r=(1,0);z=(15*pow(13,-1,p)%p,7*pow(13,-1,p)%p)
    while n:
        if n%2:r=mul(r,z)
        z=mul(z,z);n//=2
    return r
def graph_dictionary(g):
    J=912; w=160
    ls,bd=g['graph'](w,J); at={v:{} for v in ls}; edges=[]
    for v,qs in ls.items():
        for p in qs:
            y=v-g['d'](p)
            if y not in ls:continue
            sig=1 if (v-1)%p==0 else -1
            tau=sig+e(p);c=((v-sig)//p)%(p*p)
            assert (y-tau)%p==0 and (v-sig)//p==(y-tau)//p+1
            assert p not in at[v] and p not in at[y]
            at[v][p]=c;at[y][p]=c;edges.append((v,y,p,c))
    N=max(prod(p*p for p in r) for r in at.values()); value={}
    for i,(v,r) in enumerate(at.items()):
        M=1;x=0
        for p,c in r.items():
            k=p*p
            x+=M*((c-x)*pow(M,-1,k)%k);M*=k
        start=i*N
        value[v]=start+(x-start)%M
        assert start<=value[v]<start+N
        assert (v*(v*v-1)*(v*v-4))%prod(r)==0
    assert list(value.values())==sorted(set(value.values()))
    for v,y,p,c in edges:assert value[v]%(p*p)==value[y]%(p*p)==c
    return dict(w=w,J=J,vertices=len(ls),edges=len(edges),precision=2,largest_local_modulus=N,maximum_signal=max(value.values()))
def main(root):
    g=runpy.run_path(str(root/'research/twin-prime-sparse-gate-transfer/verify.py'))
    j=json.loads((root/'research/openai-tensor-arithmetic-core-round3/marked-case-8.json').read_text())
    ls,bd=g['graph'](j['w'],j['J']);ys=3398259168
    ids=[3398264898,3398280462]; logs=[]; paths=[]
    for i in ids:
        assert i in j['protectedOrigins'];z=next(x for x in j['privateRows'] if x['origin']==i)
        s=z['landing'];q=z['mark']
        assert q in ls[i] and s==i-g['d'](q)
        row=[];x=s
        while x!=ys:
            assert x>ys and x not in bd and ls[x]
            p=ls[x][0];y=x-g['d'](p);row.append((x,p,y));x=y
        paths.append(set(t[0] for t in row));logs.append(dict(origin=i,mark=q,landing=s,moves=len(row),distance=s-ys,last=row[-1]))
    assert paths[0].isdisjoint(paths[1])
    assert [(x['landing'],x['moves'],x['distance'],x['last'][:2]) for x in logs]==[(3398259420,10,252,(3398259210,41)),(3398277870,36,18702,(3398277018,17851))]
    labels=[z['last'][1] for z in logs];D=[0]+[g['d'](p) for p in labels]
    ranks={p:len({phase(p,d) for d in D}) for p in labels}
    assert ranks=={41:1,17851:2}
    cof=[]
    for row in logs:
        v,p,y=row['last'];sig=1 if (v-1)%p==0 else -1;tau=sig+e(p)
        c=(v-sig)//p
        assert c==(y-tau)//p+1 and (y-tau)%p==0
        cof.append(dict(p=p,sigma=sig,tau=tau,cofactor=c))
    return dict(case=8,one_mark=bool(j['cfg'].get('oneMark')),w=j['w'],J=j['J'],R=j['cfg']['R'],meeting=ys,routes=logs,rank_over_C=3,residue_ranks=ranks,cofactors=cof,dictionary=graph_dictionary(g))
if __name__=='__main__':
    if not __debug__: raise RuntimeError("No -O")
    print(json.dumps(main(Path(sys.argv[1])),indent=2,sort_keys=True))
