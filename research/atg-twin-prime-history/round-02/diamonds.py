"""Integer-only checks of the arithmetic diamond construction.
No import from the proof, no network and no enumeration up to the enormous w.
Every legal label at a pinned center is <= its explicit least divisor squared.
"""
from math import isqrt, prod
from random import Random

def primes(n):
    a=bytearray([1])*(n+1)
    a[:2]=b'\0\0'
    for q in range(2,isqrt(n)+1):
        if a[q]:
            a[q*q::q]=b'\0'*((n-q*q)//q+1)
    return [q for q in range(2,n+1) if a[q]]

def d(q):
    return q-(1 if q%6==1 else -1)

def skeleton(stages, tail):
    at=0
    info={}
    for q,r,s,t in stages:
        assert d(q)+d(s)==d(r)+d(t) and d(q)<d(r)
        info[at]=[(q,1),(r,-1)]
        info[at+d(q)]=[(s,1)]
        info[at+d(r)]=[(t,-1)]
        at+=d(q)+d(s)
    info[at]=[(tail,1)]
    return info,at

def residues(info, small):
    prescribed={p:(a+h)%p for a,L in info.items() for p,h in L}
    if len(prescribed)!=sum(map(len,info.values())): return None
    for p,b in prescribed.items():
        expected=[a for a,v in info.items() if any(q==p for q,_ in v)]
        if [a for a in info if (b-a)**2%p==1]!=expected: return None
    for p in small:
        if p in prescribed: continue
        if p in [2,3]:
            prescribed[p]=0
            continue
        forbidden={(a+h)%p for a in info for h in [-1,1]}
        residue=next((i for i in range(len(forbidden)+1) if i<p and i not in forbidden),None)
        if residue is None: return None
        prescribed[p]=residue
    return prescribed

def one(k, full):
    A=[p for p in primes(211) if p>=29 and d(p)%30==0]
    B=[p for p in primes(601) if p>211 and d(p)%30==0]
    diams=[(q,r,s,t) for q in A for r in B for s in B for t in A
           if q!=t and s!=r and d(q)+d(s)==d(r)+d(t) and r<=q*q]
    rng=Random(2026122700+k)
    for trial in range(200000):
        ds=rng.sample(diams,k)
        used=set(sum((list(v) for v in ds),[]))
        if len(used)!=4*k: continue
        tails=[p for p in A+B if p not in used]
        u=rng.choice(tails)
        info,end=skeleton(ds,u)
        pr=residues(info,primes(2*len(info)+7))
        if pr is not None: break
    else: raise AssertionError("No local configuration")
    bound=max(min(q for q,_ in v)**2 for v in info.values())
    ps=primes(bound)
    rem=residues(info,ps)
    assert rem is not None
    # CRT in a product tree to avoid large sequential modular divisions.
    pairs=[(rem[p],p) for p in ps]
    while len(pairs)>1:
        merged=[]
        for (a,m),(b,n) in zip(pairs[::2],pairs[1::2]):
            merged.append((a+m*((b-a)*pow(m,-1,n)%n),m*n))
        if len(pairs)%2: merged.append(pairs[-1])
        pairs=merged
    a,mod=pairs[0]
    x=a+mod
    y=x-end; J=y-6; w=isqrt(28*y); X=6*(w*w//48)
    assert X<=4*J and 3*J<=X and J<x<=J+3*w and ps[-1]<w
    all_edges={}
    for v,L in info.items():
        node=x-v; pmin=min(q for q,_ in L)
        assert all((node-h)%q==0 for q,h in L)
        if full: # independent: compute all eligible primes from the actual integer.
            divs=[q for q in ps if q<=pmin*pmin and node%q in (1,q-1)]
            assert sorted(q for q,_ in L)==divs and min(divs)==pmin
        else:
            divs=[q for q,_ in L]
        all_edges[node]=[node-d(q) for q in divs]
    assert [z for z,v in all_edges.items() if min(v)<=J]==[y]
    paths={y:{(y,)}}
    for z,v in sorted(all_edges.items()):
        if z==y: continue
        paths[z]={(z,)+suffix for zz in v for suffix in paths[zz]}
    assert len(paths[x])==2**k and all(tup[-1]==y for tup in paths[x])
    print(dict(k=k,stages=ds,terminal_label=u,offset=end,crt_primes=len(ps),
               x_bits=x.bit_length(),w_bits=w.bit_length(),paths=len(paths[x]),
               all_legal_labels_independently_tested=full,proposals=trial+1),flush=True)

if __name__=="__main__":
    for k in [1,2,3,4]: one(k,True)
