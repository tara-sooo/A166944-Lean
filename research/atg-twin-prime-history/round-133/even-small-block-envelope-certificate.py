"""Exact lower on the ordinary positive-only envelope, NOT a true shifted count.
Small slots are labelled in the product simplex; sorted boxes contribute the
integral divided by the factorials of repeated box assignments.
"""
from fractions import Fraction as Q
from itertools import combinations_with_replacement
from collections import Counter
from math import factorial,comb
SCALE=10**18
def log_lower_ratio(r):
    assert r>=1
    v=(r-1)/(r+1)
    s=2*sum((v**(2*j+1)/Q(2*j+1) for j in range(32)),Q(0))
    return s.numerator*SCALE//s.denominator
def integral_lower(K,step_den):
    a=Q('.001');b=Q('.01');step=Q(1,step_den)
    lows=[];highs=[];logs=[]
    while a<b:
        nxt=min(a+step,b)
        lows.append(a);highs.append(nxt);logs.append(log_lower_ratio(nxt/a))
        a=nxt
    # Shared rational grid denominator: all endpoints integer multiples of
    # 1/lcm(1000,step_den). Factorial K! absorbs every repeated count factorial.
    from math import lcm
    enden=lcm(1000,step_den)
    lo=[int(x*enden) for x in lows];hi=[int(x*enden) for x in highs]
    cap=int(Q('.02')*enden)
    assert all(Q(v,enden)==w for v,w in zip(lo,lows))
    assert all(Q(v,enden)==w for v,w in zip(hi,highs)) and Q(cap,enden)==Q('.02')
    num=0;cnt=0
    for w in combinations_with_replacement(range(len(lo)),K):
        if sum(hi[i] for i in w)>cap:continue
        den=1;val=4*lo[w[0]]
        for i in w:val*=logs[i]
        for c in Counter(w).values():den*=factorial(c)
        assert factorial(K)%den==0
        num+=val*(factorial(K)//den);cnt+=1
    return Q(num,enden*factorial(K)*SCALE**K),cnt
def down(x,n=12):return Q(x.numerator*10**n//x.denominator,10**n)
total=Q(0)
for K,step in ((4,4000),(6,2000)):
    I,cnt=integral_lower(K,step)
    coeff=K-Q('2.5')*comb(K,2)+30*comb(K,3)-Q('.52')
    val=Q('8.188')*coeff*I
    total+=val
    if K==4:assert cnt==27616 and val>Q('4.5875')
    else:assert cnt==2209 and val>Q('.9336')
    print('K',K,'boxes',cnt,'integral lower',float(down(I)),'appointed envelope lower',float(down(val)))
assert total>Q('5.52')
print('two disjoint degree caps, ordinary envelope lower',float(down(total)))
