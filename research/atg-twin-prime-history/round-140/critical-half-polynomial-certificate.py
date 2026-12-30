"""Exact fixed degree-eleven comparator. No search, no numerical integration."""
from fractions import Fraction as Q
from math import comb, factorial

slot = (Q(1), Q(-31, 10), Q(9, 4))
raw = [Q() for _ in range(12)]
for i,x in enumerate(slot):
    for j,y in enumerate(slot):
        e=3+2*i+2*j
        raw[e]+=x*y/e
I=sum(raw)
F=[t/I for t in raw]
assert I==Q(1781,92400) and sum(F)==1
assert all(F[k]==0 for k in [0,1,2,4,6,8,10])
assert [F[e]*1781 for e in (3,5,7,9,11)] == [30800,-114576,186252,-143220,42525]
Fp=sum(k*c for k,c in enumerate(F))
assert Fp==Q(2079,1781)
correction=sum(c*sum((Q(1,j) for j in range(1,(e-1)//2+1)),Q()) for e,c in enumerate(F) if c)
assert correction==Q(-3513,7124)
n=35
r=Q(1,3)
lo=2*sum(r**(2*j+1)/(2*j+1) for j in range(n))
hi=lo+2*r**(2*n+1)/((2*n+1)*(1-r*r))
alo,ahi=2*lo+correction,2*hi+correction
target_lo,target_hi=4*Fp*(1-ahi),4*Fp*(1-alo)
assert Q(893172519457,10**12)<alo<ahi<Q(893172519458,10**12)
assert Q(498808157320,10**12)<target_lo<target_hi<Q(498808157321,10**12)
def pol(z):return sum(c*z**e for e,c in enumerate(F))
def w_equal(k):return sum((-1)**i*comb(k,i)*pol(1-2*Q(i,k)) for i in range(k//2+1))
assert w_equal(4)<-2 and w_equal(6)>1 and w_equal(13)==w_equal(15)==0
print("degree",len(F)-1,"I",I,"F'(1)",Fp,"a=2log2",correction)
print("a between .893172519457 and .893172519458; positive comparison between .498808157320 and .498808157321")
print("equal-height W4,W6,W13",w_equal(4),w_equal(6),w_equal(13))
