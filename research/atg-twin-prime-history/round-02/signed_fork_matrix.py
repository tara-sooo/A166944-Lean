#!/usr/bin/env python3
"""Exact switches and finite local ranks on the pinned actual integer graph.
Usage: python3 -B signed_fork_matrix.py /path/to/pinned/repository
"""
from collections import defaultdict
from fractions import Fraction
from itertools import combinations
from math import gcd
from pathlib import Path
import sys, runpy, json

def finite_rank(edges,p):
    assert p%3==2 and p!=13
    # finite field F_{p^2} with w^2+w+1=0.
    def add(x,y):return ((x[0]+y[0])%p,(x[1]+y[1])%p)
    def neg(x):return (-x[0]%p,-x[1]%p)
    def mul(x,y):
        a,b=x;c,d=y
        return ((a*c-b*d)%p, (a*d+b*c-b*d)%p)
    def power(x,k):
        r=(1,0)
        while k:
            if k%2:r=mul(r,x)
            x=mul(x,x);k//=2
        return r
    one=(1,0);zero=(0,0);u=(15*pow(13,-1,p)%p,7*pow(13,-1,p)%p)
    nodes=sorted({c for *_,a,b,k in edges for c in (a,b)})
    n=len(edges)
    mat=[[zero]*n for _ in nodes]
    for j,(_,_,_,a,b,k) in enumerate(edges):
        i,l=nodes.index(a),nodes.index(b)
        mat[i][j]=add(mat[i][j],power(u,k));mat[l][j]=add(mat[l][j],neg(one))
    r=0
    for j in range(n):
        t=next((i for i in range(r,len(nodes)) if mat[i][j]!=zero),None)
        if t is None:continue
        mat[t],mat[r]=mat[r],mat[t]
        inv=power(mat[r][j],p*p-2)
        assert mul(mat[r][j],inv)==one
        mat[r]=[mul(x,inv) for x in mat[r]]
        for t in range(len(nodes)):
            if t==r:continue
            c=neg(mat[t][j]);mat[t]=[add(v,mul(c,x)) for v,x in zip(mat[t],mat[r])]
        r+=1
    return r,power(u,24),power(u,48)

def rank_rat(rows):
    a=[[Fraction(x) for x in l] for l in rows]
    r=0
    for j in range(len(a[0])):
        t=next((i for i in range(r,len(a)) if a[i][j]),None)
        if t is None:continue
        a[t],a[r]=a[r],a[t]; c=a[r][j];a[r]=[x/c for x in a[r]]
        for i in range(len(a)):
            if i!=r:
                d=a[i][j];a[i]=[z-d*x for z,x in zip(a[i],a[r])]
        r+=1
    return r

def on_grid(labs,nxt,h,D):
    # Includes every original stop with no selected outgoing edge.
    dep={}
    for v in sorted(labs):dep[v]=1+dep[nxt[v]] if v in nxt else 0
    time=min(({v for v in labs if dep[v]%h==a} for a in range(h)),key=lambda q:(len(q),sorted(q)))
    wall=min(({v for v,y in nxt.items() if (v-a)//D!=(y-a)//D} for a in range(0,D,6)),key=lambda q:(len(q),sorted(q)))
    assert len(time)<=len(labs)//h
    assert len(wall)<=sum(v-y for v,y in nxt.items())//D
    end={};paths={}
    for s in sorted(labs):
        v=s;path={s}
        while v in nxt and v not in time|wall:
            v=nxt[v];path.add(v)
        assert s-v<=D and len(path)-1<=h
        end[s]=v;paths[s]=path
    for v,z in combinations(labs,2):
        assert bool(paths[v]&paths[z])==(end[v]==end[z])
    return dict(h=h,D=D,time_sites=sorted(time),wall_sites=sorted(wall))

def main(root):
    g=runpy.run_path(str(root/'research/twin-prime-sparse-gate-transfer/verify.py')); d=g['d'];w,J=160,912
    labs,bd=g['graph'](w,J)
    nxt={v:v-d(rs[-1]) for v,rs in labs.items() if rs and v not in bd}
    stop={}
    for v in sorted(labs):stop[v]=stop[nxt[v]] if v in nxt else v
    orig=[v for v,rs in labs.items() if v>=J+2*w and v not in bd and len({d(q) for q in rs})>=2]
    edges=[]
    for v in orig:
        q,r=labs[v][0],labs[v][-1]
        edges.append((v,q,r,stop[v-d(q)],stop[v-d(r)],d(r)-d(q)))
    assert len(orig)==17
    S={930,948,1062,1230}
    es=[e for e in edges if e[3] in S or e[4] in S]
    assert es==[(1236,5,19,1230,930,12),(1242,11,113,1230,948,102),(1248,29,43,930,1062,12),(1260,13,97,1062,930,84),(1266,5,23,930,948,18),(1272,19,67,1062,1062,48)]
    adj=defaultdict(list)
    for _,_,_,a,b,k in es:
        adj[a].append((b,k));adj[b].append((a,-k))
    queue=[min(S)];val={queue[0]:0};G=0
    for a in queue:
        for b,k in adj[a]:
            if b not in val:val[b]=val[a]+k;queue.append(b)
            G=gcd(G,abs(val[a]+k-val[b]))
    assert set(queue)==S and G==24 and len(es)-len(S)+1==3
    ordered=sorted(S)
    mat=[[2**k*(a==s)-(b==s) for (_,_,_,a,b,k) in es] for s in ordered]
    assert rank_rat(mat)==4 # numeric auxiliary specialization t=2, not the archived torus sample
    field={p:finite_rank(es,p) for p in (11,23,47)}
    assert field=={11:(3,(1,0),(1,0)),23:(3,(1,0),(1,0)),47:(4,(46,0),(1,0))}
    return dict(w=w,J=J,origins=orig,component=ordered,edges=es,beta=3,gcd=G,field_rank_u24_u48=field,mask_check=on_grid(labs,nxt,7,96))
if __name__=='__main__':
    if not __debug__:raise RuntimeError('Run without -O')
    print(json.dumps(main(Path(sys.argv[1])),indent=2,sort_keys=True))
