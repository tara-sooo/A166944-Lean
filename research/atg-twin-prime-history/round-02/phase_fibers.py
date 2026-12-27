#!/usr/bin/env python3
"""Exact finite checks for root-of-unity path phases and an Eisenstein period.
Run: python3 -B phase_fibers.py /path/to/pinned/repository
No external dependencies, no symbolic/float estimate is used in an assertion.
"""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations
from math import comb, factorial, prod, gcd, lcm
from pathlib import Path
import runpy, sys, json

def fibers(phase):
    """phase = list of dictionary {prime: exponent mod prime}; distinct only."""
    ps=sorted(set().union(*(c.keys() for c in phase))) if phase else []
    keys=[tuple(c.get(p,0)%p for p in ps) for c in phase]
    assert len(keys)==len(set(keys))
    ans={}
    for j,p in enumerate(ps):
        part=defaultdict(list)
        for row,k in enumerate(keys):
            part[(k[:j],k[j+1:])].append(row)
        sizes=sorted((len(a) for a in part.values()),reverse=True)
        assert max(sizes,default=0)<=p
        bypairs=sum(comb(k,2) for k in sizes)
        raw=sum(1 for a,b in combinations(keys,2) if a[j]!=b[j] and all(a[i]==b[i] for i in range(len(ps)) if i!=j))
        assert bypairs==raw
        if bypairs:
            ans[p]=dict(sizes=sizes,rank=len(sizes),smith=sorted(t for k in sizes for t in range(k)),ram=p-1,ordered_pair_weight_numerator=2*bypairs)
    return ans

def phase_pass(paths):
    reps={}
    for x,path in paths:
        c=Counter(q for _,q in path)
        key=tuple(sorted((p,z%p) for p,z in c.items() if z%p))
        reps.setdefault(key,[]).append(x)
    return [list(v) for v in reps.values()], fibers([dict(k) for k in reps])

def torus(q,n):
    # R = F_q[w]/(w*w+w+1). u=(4+w)/(3-w)=(15+7w)/13.
    def mul(v,w):
        a,b=v;c,d=w;return ((a*c-b*d)%q,(a*d+b*c-b*d)%q)
    u=(15*pow(13,-1,q)%q,7*pow(13,-1,q)%q)
    t=(1,0)
    while n:
        if n%2:t=mul(t,u)
        u=mul(u,u);n//=2
    return t

def main(root):
    g=runpy.run_path(str(root/'research/twin-prime-sparse-gate-transfer/verify.py'))
    diag={}
    for w,J,h in [(72,174,11),(100,402,7),(140,612,7)]:
        labs,boundary=g['graph'](w,J)
        sel=sorted(v for v,qs in labs.items() if v>=J+2*w and qs and qs[0]>=h)
        bystop=defaultdict(list)
        checks=0
        for x in sel:
            cur=x; hist=[]
            while cur not in boundary and labs[cur]:
                q=max(labs[cur]); y=cur-g['d'](q)
                assert (cur*cur-1)%q==0 and cur>y and q<=min(w,labs[cur][0]**2)
                if q!=13:
                    assert torus(q,g['d'](q))==(1,0)
                    assert torus(q,cur)==torus(q,y);checks+=1
                hist.append((cur,q));cur=y
            bystop[cur].append((x,hist))
        blocks={}
        for stop,paths in sorted(bystop.items()):
            reps,local=phase_pass(paths)
            if len(reps)>1:
                # Sq(det) norm/Hadamard product in rational powers, checked by integer exponentiation.
                D=lcm(*(int(key)-1 for key in local)) if local else 1
                m=len(reps)
                assert prod(p**(D//(p-1)*o['ordered_pair_weight_numerator']) for p,o in local.items())<=m**(m*D)
                blocks[stop]=dict(reps=reps,nontrivial=local)
        diag[w]=dict(J=J,seeds=sel,boundary=sorted(boundary),torus_edge_occurrences=checks,non_singletons=blocks)
    c=diag[100]['non_singletons'][462]
    assert c['reps']==[[612],[648],[672],[678]]
    assert {p:(t['rank'],t['smith'],t['ram']) for p,t in c['nontrivial'].items()}=={7:(3,[0,0,0,1],6),61:(3,[0,0,0,1],60)}
    # Within stop 462, 672->612 is a legitimate q=61 transition unramified in Q(sqrt(-3)).
    assert torus(61,672)==torus(61,612)
    return diag

if __name__=='__main__':
    if not __debug__:raise RuntimeError("Run without -O")
    print(json.dumps(main(Path(sys.argv[1])),indent=2,sort_keys=True))
