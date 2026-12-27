"""Audits two real routes per root. Standard Python, no external solver.
Usage: python3 -B fork_certificate.py [path to pinned repo for round-3 samples]
Pure clause evaluation never receives terminal types. Classification is a separate final audit.
"""
from itertools import combinations, product
from math import isqrt
from pathlib import Path
from fractions import Fraction
import json,sys,random

def primes(n):
    sieve=bytearray([1])*(n+1);sieve[:2]=b'\0\0'
    for i in range(2,isqrt(n)+1):
        if sieve[i]:sieve[i*i::i]=b'\0'*((n-i*i)//i+1)
    return [i for i in range(5,n+1) if sieve[i]]
def d(q):
    return q-(1 if q%6==1 else -1)
def graph(w,J):
    sites=list(range(J+6,J+3*w+1,6)); f={x:[] for x in sites}
    for p in primes(w):
        for a in (-1,1):
            ix=1+((a-J)*pow(6,-1,p)-1)%p
            for i in range(ix,len(sites)+1,p):
                t=f[J+6*i]
                if not t or p<=t[0]**2:t.append(p)
    return f,{x for x,z in f.items() if any(x-d(p)<=J for p in z)}
def walk(root,first,idx,f,bd):
    x=root;route=[x]
    while x not in bd and f[x]:
        q=first if len(route)==1 else f[x][idx]
        assert q in f[x]
        x-=d(q);route.append(x)
    return route
def contacts(P):
    # Include roots and endpoints. Collapse all meetings of the same two options.
    use={};clauses=set()
    for i,arms in enumerate(P):
        for a,path in enumerate(arms):
            for z in path:
                for j,b in use.get(z,()):
                    if j!=i:clauses.add((2*j+b,2*i+a))
                use.setdefault(z,[]).append((i,a))
    return clauses
def signed(n,clauses,mask):
    adj=[[] for _ in range(2*n)];rev=[[] for _ in adj]
    for u,v in clauses:
        if (mask>>(u//2))&1 and (mask>>(v//2))&1:
            for a,b in ((u,v^1),(v,u^1)):
                adj[a].append(b);rev[b].append(a)
    # Kosaraju's finishing time; explicit stack permits a large cohort.
    order=[];visited=set()
    for j in range(2*n):
        if j in visited:continue
        visited.add(j);stack=[(j,iter(adj[j]))]
        while stack:
            u,itr=stack[-1]
            t=next(itr,None)
            if t is None:order.append(u);stack.pop()
            elif t not in visited:visited.add(t);stack.append((t,iter(adj[t])))
    comp=[-1]*(2*n);c=0
    for v in reversed(order):
        if comp[v]!=-1:continue
        comp[v]=c;stack=[v]
        while stack:
            u=stack.pop()
            for z in rev[u]:
                if comp[z]==-1:comp[z]=c;stack.append(z)
        c+=1
    bad=[i for i in range(n) if mask>>i&1 and comp[2*i]==comp[2*i+1]]
    bits=tuple(int(comp[2*i+1]>comp[2*i]) for i in range(n))
    if not bad:
        assert not any(all((mask>>(z//2)&1) and bits[z//2]==z%2 for z in (u,v)) for u,v in clauses)
    return bad,bits
def brute(n,clauses,mask):
    return any(not any(all((mask>>(z//2)&1) and x[z//2]==z%2 for z in (u,v)) for u,v in clauses)
               for x in product(range(2),repeat=n))
def two_three(n,C):
    nbr=[[set(),set()] for _ in range(n)]
    mult={}
    for u,v in C:
        i,a=divmod(u,2);j,b=divmod(v,2)
        nbr[i][a].add(j);nbr[j][b].add(i);pair=tuple(sorted((i,j)))
        mult[pair]=mult.get(pair,0)+1
    assert all(t<=4 for t in mult.values())
    forced={ix for ix,t in mult.items() if t==4}
    triples={tuple(sorted((i,j,k))) for i,(l,r) in enumerate(nbr)
             for j in l for k in r if j!=k}
    return forced,triples
def physical(n,C):
    # Minimal *distinct variable supports*, not numbers of literal paths.
    sat=[];W=[]
    for mask in range(1<<n):
        val=not signed(n,C,mask)[0]
        sat.append(val)
        if not val and all(sat[mask^(1<<i)] for i in range(n) if mask>>i&1):W.append(mask)
    assert all(sat[M]==(not any((M&w)==w for w in W)) for M in range(1<<n))
    best=max(M.bit_count() for M,val in enumerate(sat) if val)
    pairs,triples=two_three(n,C)
    masks=[sum(1<<i for i in tup) for tup in pairs|triples]
    assert all(sat[M] or any(M&x==x for x in masks) for M in range(1<<n))
    for rho in [Fraction(a,8) for a in range(9)]:
        assert rho*n-sum((rho**w.bit_count() for w in W),Fraction(0))<=best
        assert rho*n-rho**2*len(pairs)-rho**3*len(triples)<=best
    return best,W
def analyze(name,w,J,f,bd,roots,P,exhaust=True):
    n=len(P);C=contacts(P);all_mask=(1<<n)-1
    bad,_=signed(n,C,all_mask)
    good_mask=all_mask
    for i in bad:good_mask^=1<<i
    err,bits=signed(n,C,good_mask);assert not err
    chosen=[set(P[i][bits[i]]) for i in range(n) if good_mask>>i&1]
    assert all(not x&y for x,y in combinations(chosen,2))
    ends=[P[i][bits[i]][-1] for i in range(n) if good_mask>>i&1]
    for t in ends:
        if t not in bd:assert not f[t]
    assert sum(x not in bd for x in ends)>=len(chosen)-len(bd)
    row=dict(name=name,w=w,J=J,n=n,K=len(bd),forbidden_option_pairs=len(C),contradictory_variables=len(bad),
             simultaneously_retained=len(chosen),certified_true_lower_bound=max(0,len(chosen)-len(bd)))
    pairs,triples=two_three(n,C)
    q=Fraction(7,8)
    local=q*n-q*q*len(pairs)-q**3*len(triples)-len(bd)
    row.update(unavoidable_pairs=len(pairs),opposite_arm_triples=len(triples),
               local_bound_at_seven_eighths=str(local))
    if exhaust:
        best,W=physical(n,C)
        assert n-len(bad)<=best
        row.update(best_options_by_exhaustion=best,minimal_signed_obstruction_sizes=sorted(M.bit_count() for M in W))
    if name=="positive-four":
        assert len(C)==10 and not bad and best==4 and len(bd)==3
        known=(1,1,1,0);real=[set(P[i][a]) for i,a in enumerate(known)]
        assert all(not x&y for x,y in combinations(real,2))
        assert sorted(bd)==[390,402,408] and roots==[582,588,594,606]
        row.update(roots=roots,all_paths=P,explicit_selection=known,verified_endpoints=[P[i][a][-1] for i,a in enumerate(known)])
    if name=="positive-thinning":
        assert sorted(bd)==[942,948,960,978] and roots==[1260,1266,1272,1308,1314,1332,1338]
        assert not pairs and triples=={(0,1,2),(3,4,5),(3,5,6)}
        assert len(C)==16 and local==Fraction(59,512)
        incident=[sum(1 for a,b in C if a//2==i or b//2==i) for i in range(n)]
        assert sum(Fraction(4,4+x) for x in incident)==Fraction(117,35)<=len(bd)
        row.update(roots=roots,triples=sorted(triples),pre_repair_rho="7/8",
                   source_sensitive_unbiased_pair_lb_before_boundary="117/35")
    print(json.dumps(row),flush=True)
def main():
    # Independent test of satisfiability logic versus all assignments of 3 origins.
    poss=[(2*i+a,2*j+b) for i,j in combinations(range(3),2) for a,b in product(range(2),repeat=2)]
    for k in range(1<<len(poss)):
        C=[p for i,p in enumerate(poss) if k>>i&1]
        for M in (3,5,6,7):
            val=not signed(3,C,M)[0];assert val==brute(3,C,M)
            U,T=two_three(3,C)
            if not val:assert any(all(M>>x&1 for x in pattern) for pattern in U|T)
    print(json.dumps(dict(exhaustive_clause_systems=1<<len(poss),masks_per_test=4)),flush=True)
    for w,J,n,name in [(97,384,4,"positive-four"),(160,936,7,"positive-thinning"),(140,612,7,"seven-roots"),(401,5466,9,"nine-roots")]:
        f,bd=graph(w,J)
        roots=[v for v,x in f.items() if v>=J+2*w and len({d(t) for t in x})>=2][:n]
        P=[[walk(s,f[s][0],0,f,bd),walk(s,f[s][-1],-1,f,bd)] for s in roots]
        analyze(name,w,J,f,bd,roots,P)
    if len(sys.argv)>1:
        root=Path(sys.argv[1])/'research'/'openai-tensor-arithmetic-core-round3'
        for idx in (0,3,7,8):
            cfg=json.loads((root/f'marked-case-{idx}.json').read_text())
            f,bd=graph(cfg['w'],cfg['J']);assert len(bd)==cfg['K']
            roots=list(cfg['protectedOrigins'])
            assert all(s in f and f[s] and s not in bd for s in roots)
            # Do not use stored endpoints or choose the cohort by terminal type.
            P=[[walk(v,f[v][0],0,f,bd),walk(v,f[v][-1],-1,f,bd)] for v in roots]
            analyze('pinned-round3-'+str(idx),cfg['w'],cfg['J'],f,bd,roots,P,exhaust=len(roots)<=10)
if __name__=='__main__':
    if not __debug__:raise RuntimeError('Run with Python assertions enabled')
    main()
