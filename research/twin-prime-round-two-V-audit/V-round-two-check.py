"""Independent finite controls; Python 3.10+, standard library only.
Run separately from original pinned verify.py. Tests identities, not asymptotics.
"""
from fractions import Fraction as F
from itertools import product, combinations
from math import gcd, isqrt, log, prod
from bisect import bisect_right
import json


def factors(n):
    a=[]
    for p in range(2,isqrt(n)+1):
        if p*p>n: break
        while n%p==0: a.append(p); n//=p
    if n>1:a.append(n)
    return a


def primes(n):
    f=bytearray(b'\x01')*(n+1); f[:2]=b'\x00\x00'
    for p in range(2,isqrt(n)+1):
        if f[p]: f[p*p::p]=b'\x00'*((n-p*p)//p+1)
    return [p for p in range(2,n+1) if f[p]],f


def prime_power_characters(q):
    # Odd prime power. Exact phases in Q/Z, None on nonunits.
    units=[j for j in range(1,q) if gcd(j,q)==1]
    phi=len(units)
    g=next(g for g in units if len({pow(g,k,q) for k in range(phi)})==phi)
    logs={pow(g,k,q):k for k in range(phi)}
    return [[F(k*logs[j],phi)%1 if j in logs else None for j in range(q)] for k in range(phi)]


def chars(q):
    if q==1:return [[F(0)]]
    powers=[p**factors(q).count(p) for p in sorted(set(factors(q)))]
    ans=[]
    for local in product(*(prime_power_characters(v) for v in powers)):
        ans.append([sum((c[j%v] for c,v in zip(local,powers)),F(0))%1 if gcd(j,q)==1 else None for j in range(q)])
    return ans


def conductors():
    table={d:chars(d) for d in range(1,76,2)}
    checks=noncoprime=nonprincipal=0
    for d,cs in table.items():
        units=[j for j in range(d) if gcd(j,d)==1]
        for c in cs:
            r,base=next((r,b) for r in range(1,d+1,2) if d%r==0 for b in table[r] if all(c[j]==b[j%r] for j in units))
            s=d//r
            nonprincipal+=r>1
            assert not any(all(base[j]==b[j%v] for j in range(r) if gcd(j,r)==1) for v in range(1,r,2) if r%v==0 for b in table[v])
            for j in range(2*d+1):
                assert c[j%d]==(base[j%r] if gcd(j,s)==1 else None)
                checks+=1; noncoprime+=gcd(r,s)>1
    return dict(exact_phase_checks=checks,noncoprime_r_s_checks=noncoprime,nonprincipal_characters=nonprincipal)


def richert():
    ps,flag=primes(131074)
    results=[]; examples=[]
    for X in (4096,16384,65536):
        for a,b in ((3,11),(3,10),(8,25)):
            for c,d in ((2,5),(9,20)):
                alpha=a/b; beta=c/d; T=B3=0; val=pen=0.; eligible=0
                assert X**(3*c)>(2*X+2)**d
                for p in ps[bisect_right(ps,X):bisect_right(ps,2*X)]:
                    n=p+2; fs=factors(n)
                    if len(fs)%2==0 or fs[0]**b<=X**a or len(set(fs))!=len(fs):continue
                    eligible+=1; s=log(n)/log(X); den=3*beta-s
                    t=[log(q)/log(X) for q in fs]
                    w=1-sum(max(0,beta-v) for v in t)/den
                    assert len(fs) in (1,3)
                    if len(fs)==1:assert abs(w-1)<1e-10; T+=1
                    else:
                        B3+=1; v=sum(max(0,u-beta) for u in t)/den
                        assert abs(w+v)<1e-10 and w<=1e-10
                        pen+=v
                    val+=w
                assert abs(T-val-pen)<1e-9 and val<=T+1e-9
                results.append([X,f'{a}/{b}',f'{c}/{d}',T,B3,round(val,8),round(pen,8)])
    X=4096; n=19**3; beta=2/5; t=log(19)/log(X)
    assert flag[n-2] and 19**11>X**3 and 19**5<X**2
    assert abs(1-(beta-t)/(3*beta-3*t)-2/3)<1e-10
    return dict(rows=results,squareful_pointwise_failure=[n-2,n,2/3])


W=(5,7,11,13,17,19,23)
RES={q:{i*i%q for i in range(q)} for q in W}


def deadline(n):
    m=isqrt(n-1)+1
    while m%2!=(n+1)//2%2 or (m%3==0)!=(n%3==2) or any((m*m-n)%q not in RES[q] for q in W):m+=1
    return m-(isqrt(m*m-n-1)+1 if m*m>n else 0)


def candidate(n,f,b,ps,M=2310,width=12):
    out=set()
    for u in range(b+1,f+1,width):
        v=min(u+width-1,f)
        lo=(n+v-1)//v; hi=n//u
        for q in ps[bisect_right(ps,u-1):bisect_right(ps,v)]:
            if gcd(q,M)!=1:out.add(q);continue # conservative retention
            rho=n*pow(q,-1,M)%M
            low=max(lo,q)
            if low+(rho-low)%M<=hi:out.add(q)
    return out


def hall():
    # All candidate selection uses only small primes <= sqrt(280001),
    # direct 5-capture and congruence-adapted Fermat tests, NOT a twin table.
    ps,_=primes(isqrt(280001)+1)
    checked=0
    for h in (60,90,108):
        b=h+1; small=ps[:bisect_right(ps,b)]
        for J in range(12000,280000-h,6):
            A=[x for x in range(J+6,J+h-5,6) if x%30==0 and all((x-1)%q and (x+1)%q for q in small)]
            if len(A)<2:continue
            checked+=1; data=[]
            for x in A:
                f,g=deadline(x-1),deadline(x+1)
                if max(f,g)<=b:continue
                Q=candidate(x-1,f,b,ps)|candidate(x+1,g,b,ps)
                # Verify the necessary condition independently only after forming Q.
                for n in (x-1,x+1):
                    if n%2==0:raise AssertionError
                if Q:data.append((x,f,g,Q))
            for k in range(2,min(len(data),6)+1):
                for S in combinations(data,k):
                    union=set().union(*(row[3] for row in S))
                    if len(union)>=k:continue
                    ds=sorted(max(row[1:3]) for row in S)
                    caps=[bisect_right(ps,v)-bisect_right(ps,b) for v in ds]
                    if any(cap<i for i,cap in enumerate(caps,1)):continue
                    result=[]
                    for x,f,g,Q in S:
                        assert J<x<x+6<=J+h and (x+5)%5==0
                        fs=[factors(x-1),factors(x+1)]
                        m=min(a[0] for a in fs)
                        twin=all(len(a)==1 for a in fs)
                        assert twin or m in Q
                        result.append(dict(x=x,deadlines=[f,g],Q=sorted(Q),actual_factors=fs))
                    return dict(J=J,h=h,b=b,checked_windows_with_two_candidates=checked,vertices=result,deadline_caps=caps,union=sorted(union),hall_deficiency=k-len(union))
    raise AssertionError('no certificate in search range')


def main():
    print(json.dumps(dict(conductors=conductors(),richert=richert(),hall=hall()),indent=2))
if __name__=='__main__':main()
