"""Outward signed ordinary simplex integral bounds, all K=4,...,20.
No simulation and no assumption on prime cofactor density.
"""
from fractions import Fraction as Q
from math import factorial,comb
DEN=10**18
def logs(x):
    r=(x-1)/(x+1)
    l=2*sum((r**(2*j+1)/Q(2*j+1) for j in range(32)),Q(0))
    u=l+2*r**65/(65*(1-r*r))
    return l.numerator*DEN//l.denominator,(u.numerator*DEN+u.denominator-1)//u.denominator
# DP counts labelled boxes with given total upper or lower endpoint sum.
# Difference of suffix polynomials selects the least occupied box exactly.
def min_integrals(N,upper=False):
    assert N%1000==0
    first=N//1000; last=N//100; cap=N//50; Kmax=20
    weights=[logs(Q(j+1,j))[int(upper)] for j in range(first,last)]
    vals=[0]*(Kmax+1);prev=[0]*(Kmax+1)
    for i in range(last-1,first-1,-1):
        w=weights[i-first]
        # suffix includes i,...,last-1; exponent is upper endpoint for lower
        # bounds, and lower endpoint for upper bounds.
        terms=[(j if upper else j+1,weights[j-first]) for j in range(i,last)]
        p=[0]*(cap+1);p[0]=1
        for K in range(1,Kmax+1):
            q=[0]*(cap+1)
            for j,v in terms:
                for s in range(cap-j+1):
                    if p[s]:q[s+j]+=v*p[s]
            p=q
            total=sum(p)
            if K>=4:
                assert total>=prev[K]
                vals[K]+=(i+1 if upper else i)*(total-prev[K])
                prev[K]=total
            if not total:break
    return {K:Q(vals[K],N*factorial(K)*DEN**K) for K in range(4,Kmax+1)}
def down(x,n=12):return Q(x.numerator*10**n//x.denominator,10**n)
def up(x,n=12):return -down(-x,n)
N=10000
lo=min_integrals(N,False)
hi=min_integrals(N,True)
Al=Au=Pl=Pu=Q(0)
for K in range(4,21):
    assert 0<=lo[K]<=hi[K]
    A=K-Q('2.5')*comb(K,2)+30*comb(K,3)
    P=-comb(K,2)+6*comb(K,3)
    a0=4*lo[K]*(A-Q('.52'));a1=hi[K]*(A-Q('.51'))/(Q('.46')*Q('.51'))
    p0=4*lo[K]*(P+Q('.51'));p1=hi[K]*(P+Q('.52'))/(Q('.46')*Q('.51'))
    if K%2==0:Al+=a0;Au+=a1;Pl+=p0;Pu+=p1
    else:Al-=a1;Au-=a0;Pl-=p1;Pu-=p0
    print('K',K,'A abs range',float(down(a0)),float(up(a1)))
print('signed ordinary A',float(down(Al)),float(up(Au)))
print('signed ordinary P',float(down(Pl)),float(up(Pu)))
# ordinary A partner main weight coefficient a_A in (.72,.73)
# (verify the two logs with the same series, split ratio if needed).
aa0=Q('.72');aa1=Q('.73')
aaL,aaU=logs(Q(33,16));assert Q(aaL,DEN)>aa0 and Q(aaU,DEN)<aa1
forlow=2*(min(aa0*Al,aa1*Al)+Pl)
forup=2*(max(aa0*Au,aa1*Au)+Pu)
print('proxy main two-orientation range',float(down(forlow)),float(up(forup)))

assert forlow>Q('.33878') and forup<Q('.830875')
# Variant with both Y and X marks involving at least two tiny slots removed.
Al=Au=Pl=Pu=Q(0)
for K in range(4,21):
    a0=4*lo[K]*(K-Q('.52'));a1=hi[K]*(K-Q('.51'))/(Q('.46')*Q('.51'))
    p0=4*lo[K]*Q('.51');p1=hi[K]*Q('.52')/(Q('.46')*Q('.51'))
    if K%2==0:Al+=a0;Au+=a1;Pl+=p0;Pu+=p1
    else:Al-=a1;Au-=a0;Pl-=p1;Pu-=p0
forlow2=2*(min(aa0*Al,aa1*Al)+Pl)
forup2=2*(max(aa0*Au,aa1*Au)+Pu)
print('flat signed ordinary A',float(down(Al)),float(up(Au)))
print('flat signed ordinary P',float(down(Pl)),float(up(Pu)))
print('flat proxy main two-orientation range',float(down(forlow2)),float(up(forup2)))
