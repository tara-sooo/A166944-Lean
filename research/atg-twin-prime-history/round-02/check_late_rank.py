"""Finite actual boundary incidence test, not an asymptotic bound.
Build a tiny least-label graph by a prime-divisibility sieve of its fixed interval.
The finite test uses closer root bands and cut spacings than the asymptotic
proposition, for nonvacuous real serial incidences; no asymptotic inference.
"""
from collections import defaultdict,Counter
from fractions import Fraction
from math import isqrt,log,ceil

def primes(n):
    c=bytearray(n+1)
    for p in range(2,isqrt(n)+1):
        if not c[p]:
            c[p*p:n+1:p]=b'\1'*(1+(n-p*p)//p)
    return [p for p in range(2,n+1) if not c[p]]

def disp(p):return p-(1 if p%6==1 else -1)

def rank_sparse(rows):
    basis={}
    for row in rows:
        z={k:Fraction(v) for k,v in row.items() if v}
        while z:
            j=min(z);v=z[j]
            if j not in basis:
                basis[j]={k:w/v for k,w in z.items()};break
            for l,w in basis[j].items():
                z[l]=z.get(l,0)-v*w
                if not z[l]:del z[l]
    return len(basis)

def test(w,k):
    X=6*(w*w//48);L=log(X);Q=max(w/L,ceil((X+1)**(1/3))+1);B=6*ceil(w/36)
    lo=6*ceil(X/4/6);hi=6*int(X/3/6)
    M=hi+3*w+6
    ps=primes(M);P=set(ps)
    # Only prime incidences within this finite arithmetic strip are used.
    least=[0]*(M+1)
    for p in ps:
        if p>isqrt(M):break
        for i in range(p,M+1,p):
            if not least[i]:least[i]=p
    def step(x):
        lab=min((least[x-1] or x-1),(least[x+1] or x+1))
        if lab>w:return None,None
        return x-disp(lab),lab
    mass=Counter();mat=defaultdict(Counter);kept=bad=low=0;seen_records=0
    candidate_sets=defaultdict(set)
    late_counts=Counter()
    for J in range(lo,hi+1,6*max(1,(hi-lo)//(6*100))):
        TJ=isqrt(J+3*w+1)
        for x in range(J+6,J+w+1,6):
            y=x;bs=[];valid=True
            for j in range(k+1):
                cut=J-j*B
                while True:
                    if y<=cut:valid=False;break
                    z,q=step(y)
                    if z is None:valid=False;break
                    if z<=cut:
                        bs.append((y,q));break
                    y=z
                if not valid:break
            if not valid:continue
            if len({b for b,q in bs})!=len(bs):continue
            seen_records+=1;b0=bs[0][0]
            good=[]
            for j,(b,q) in enumerate(bs[1:],1):
                if q<Q:
                    low+=1;continue
                d=b-b0;candidate_sets[b0].add(d)
                hits=[]
                for N in (b-1,b+1):
                    p=least[N]
                    if p:
                        u=N//p
                        assert u in P, "Q^3 must exceed the tested slab"
                        if u>TJ:hits.append(u)
                if not hits:
                    bad+=1;continue
                assert all(u>=0.1*w and u<=10*w*L for u in hits)
                late_counts.update(hits);good.append((d,b))
            mass[b0]+=1
            assert len({d for d,b in good})==len(good)
            for d,b in good:
                mat[b0][d]+=1;kept+=1
    if not seen_records:return dict(w=w,k=k,records=0)
    rows=[mat[b] for b in sorted(mass)]
    rank=rank_sparse(rows);S=set(d for row in rows for d in row)
    maxsupport=max((len(z) for z in candidate_sets.values()),default=0)
    assert len(S)<=rank*maxsupport
    m2=sum(m*m for m in mass.values());frobenius2=sum(a*a for row in rows for a in row.values())
    assert frobenius2<=k*m2
    palette=[p for p in primes(int(10*w*L)) if p>=0.1*w]
    mu=sum(Fraction(2,p) for p in palette)
    incidence=0
    for b,row in mat.items():
        for d,count in row.items():
            h=sum((b+d)%u in (1,u-1) for u in palette)
            assert h>=1
            incidence+=h*count
    return dict(w=w,k=k,records=seen_records,bases=len(mass),selected_observations=kept,
                excluded_low=low,excluded_not_late=bad,distinct_late_primes=len(late_counts),
                repeated_late_primes=len([p for p,c in late_counts.items() if c>1]),
                rank=rank,offset_support=len(S),max_physical_row_support=maxsupport,
                frobenius2=frobenius2,k_times_mass2=k*m2,
                positive_incidence=incidence,centered_pairing=float(incidence-mu*kept),
                harmonic_mean=float(mu))

if __name__=='__main__':
    import json
    out=[test(w,k) for w,k in [(400,2),(1000,2),(2000,3)]]
    print(json.dumps(out,indent=2))
