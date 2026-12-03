"""V third-round independent finite audit. Standard Python 3.10+.
No prime-distribution or asymptotic claim is tested numerically.
"""
from fractions import Fraction as F
from itertools import combinations
from math import gcd, lcm, isqrt, prod, comb, log
import json


def spf(N):
    a=list(range(N+1))
    for p in range(2,isqrt(N)+1):
        if a[p]==p:
            for n in range(p*p,N+1,p):
                if a[n]==n:a[n]=p
    return a


def factor(n,a):
    out={}
    while n>1:
        p=a[n];out[p]=out.get(p,0)+1;n//=p
    return out


def divs(ps):
    return [(prod(t),(-1)**k) for k in range(len(ps)+1) for t in combinations(ps,k)]


def phi(n,a):
    return prod((p-1)*p**(e-1) for p,e in factor(n,a).items())


def exp_sum(ts):
    ans=F(1)
    for x,e in ts:ans*=F(x)**e
    return ans


def arithmetic(a):
    rows=[];negative=None;checks=0
    for X in (1024,4096,16384):
        D=isqrt(X)//2;Y=isqrt(isqrt(X));Z=isqrt(Y)
        counts=[0,0,0];types=[0,0,0,0];twins=0
        for n in range(X+1,2*X+1):
            fs=factor(n,a); ps=tuple(fs);ds=divs(ps);sf=max(fs.values())==1
            P=n if a[n]==n else 1
            A=exp_sum((F(D,d),e) for d,e in ds if d<=D) if sf else F(1)
            G=exp_sum((F(d,D),e) for d,e in ds if d>D) if sf else F(1)
            assert A==P*G
            I1=exp_sum((n//d,e) for d,e in ds if d<=Y)
            I2=F(1);II=F(1)
            for p,k in fs.items():
                for j in range(1,k+1):
                    c=p**j
                    for d,e in ds:
                        if n%(d*c):continue
                        if d<=Y and c<=Z:I2*=F(p)**(-e)
                        if d>Y and c>Z:II*=F(p)**e
            lam=ps[0] if len(ps)==1 else 1
            assert I1*I2*II==lam and G*II==A*F(lam,P)/(I1*I2)
            counts[0]+=1
            if sf and len(ps)>1:
                q,r,*rest=ps
                assert A==exp_sum((min(q,max(F(1),F(D,d))),e) for d,e in divs((r,*rest)))
                assert G==exp_sum((max(F(1),min(q,F(D,d))/max(F(1),F(D,d*r))),e) for d,e in divs(tuple(rest)))
                counts[1]+=1
                if a[n+2]==n+2 and A<1 and negative is None:negative=[X,n,n+2,D,str(A),list(ps)]
            if a[n+2]==n+2 and sf and len(ps)>1 and ps[0]**7>X**3:
                assert len(ps)==2 and A==min(ps[0],D);counts[2]+=1
            if a[n]==n and a[n+2]**11>X**3:
                f=factor(n+2,a)
                if max(f.values())==1:
                    assert len(f)<=3;types[len(f)]+=1
            twins+=a[n]==n and a[n+2]==n+2
        T,B,C=types[1:];A0=T+B+C;M2=B-3*T-3*C
        assert T==twins and 4*T==A0-M2-4*C
        rows.append(dict(X=X,cutoffs=[D,Y,Z],vaughan=counts[0],factor_pairs=counts[1],high_semiprimes=counts[2],types=types[1:],twice_M=M2))
    # Local coefficient identity for marked sums, with overlapping t,u,d.
    for t in (3,5,9,15,21,35,105):
        for u in (1,3,5,7,9,15):
            m=lcm(t,u*u)
            for d in range(1,256,2):
                fs=factor(d,a)
                if any(e>1 for e in fs.values()):continue
                assert F(phi(m,a)*(-1)**len(fs),phi(lcm(m,d),a))==prod(F(-1) if m%p==0 else F(-1,p-1) for p in fs)
                checks+=1
    return rows,negative,checks


def marker_tests(a):
    total=0;nonzero_tail=0
    for n in range(3,30000,2):
        ps=[p for p in factor(n,a) if p<=31];k=len(ps)
        for K in (1,2,3,4):
            approx=sum((-1)**(j+1)*comb(k,j) for j in range(1,min(k,K)+1))
            direct=sum(-e for d,e in divs(tuple(ps)) if d>1 and len(factor(d,a))<=K)
            assert approx==direct
            if k<=K:assert approx==int(k>0)
            else:nonzero_tail+=approx!=1
            assert abs(approx-int(k>0))<=2**len(factor(n,a))+1
            total+=1
    # All proper nonempty marked marginals vanish but union has positive mass.
    artificial=[]
    for j in (1,2,3,4):
        r=j+1;full=(1<<r)-1
        weights={s:(-1)**(r-s.bit_count()) for s in range(full+1)}
        assert all(sum(w for s,w in weights.items() if s&t==t)==0 for t in range(1,full))
        union=sum(w for s,w in weights.items() if s)
        artificial.append([j,union,weights[0]])
    return dict(truncated_union_checks=total,nonzero_tail_cases=nonzero_tail,artificial_proper_marginals=artificial)


def rough_boxes(a):
    out=[]
    for X in (2**16,2**20):
        w=isqrt(X)
        while w**10>X**3:w-=1
        def in_q(q):return (5*q)**8>6**8*X**3 and (4*q)**8<=5**8*X**3
        def in_r(r):return r**8>X**5 and (5*r)**8<=6**8*X**5
        qs=[q for q in range(2,2*isqrt(X)+1) if a[q]==q and in_q(q)]
        rs=[r for r in range(2,2*X+1) if a[r]==r and in_r(r)]
        S={q*r-1 for q in qs for r in rs if a[q*r-2]>w}
        assert S and all(x%6==0 and X<x<2*X and a[x+1]>w for x in S)
        B=set()
        for x in range((X//6+1)*6,2*X+1,6):
            q=a[x+1];r=(x+1)//q
            if in_q(q) and in_r(r) and a[r]==r and a[x-1]>w:B.add(x)
        assert S==B
        first=next(x for x in range(6,min(S)+1,6) if min(a[x-1],a[x+1])>w)
        out.append(dict(X=X,w=w,box=len(S),first=min(S),record=first))
    return out


def lp():
    # Rational proxy interval around a0 and b3; exact formula is symbolic in report.
    a0=F(318401224,10**9);b3=F(251515062,10**9)
    low=a0/2-2*b3
    rows=[]
    for M in (low,F(-3,10),F(-1,10),F(0),a0/2):
        T=F(0);C=(a0/2-M)/2;B=a0-C
        assert 0<=C<=b3 and B>=a0-b3 and B<=F(34,10) and B+C==a0
        assert B/2-3*(T+C)/2==M
        rows.append([str(M),str(T),str(B),str(C)])
    # theta(t)=1-t on [3/7,1/2]; weighted factorable upper integral exactly 1/2.
    assert 2*(F(2)-1/(1-F(3,7)))==F(1,2)
    return dict(T_zero_profiles=rows,threshold=float(low),old_high_cost=4*log(8/7),new_high_cost=0.5)


def main():
    a=spf(2**21+2)
    rows,negative,local=arithmetic(a)
    print(json.dumps(dict(arithmetic=rows,negative_A_prime_right=negative,local_coefficients=local,markers=marker_tests(a),rough_boxes=rough_boxes(a),LP=lp()),indent=2))
if __name__=='__main__':main()
