from fractions import Fraction as F
from math import factorial,comb
def q(s):return F(str(s))
def L(x):
    assert x>=1
    u=(x-1)/(x+1)
    s=2*sum((u**(2*j+1)/(2*j+1) for j in range(60)),F(0))
    return s,s+2*u**121/(121*(1-u*u))
def I(k):
    z=F(1,8); U=1-k*z
    vol=U**(k-1)/(factorial(k)*factorial(k-1))
    mean=F(0); den=1
    for j in range(k+1):
        if j: den*=k+j-1
        mean+=comb(k,j)*z**(k-j)*U**j/den
    D0=z**(k-1)*(1-(k-1)*z)
    Dstar=F(1,k)**k
    return vol/mean,vol/D0*(1-(mean-D0)/Dstar),vol/D0
I4lo,I4hi,I4crude=I(4); _,I6hi,I6crude=I(6)
l7,_=L(F(7)); l35,h35=L(F(7,2));l2,_=L(F(2))
A1lo=2*(l7+I4lo)
A2hi=2*(h35+4*I4hi+6*I6crude)
CWlo=2*(l35/2+l2-I4hi-2*I6crude)
gPlo=2*(L(F(75,52))[0]-q(.23))
B=q(.5709)
gap=B*L(F(4))[0]-L((B-q(.2))/q(.2))[1]
assert A1lo>q(4.4728)
assert A2hi<q(5.6328)
assert CWlo>q(1.8562)
assert gPlo>q(.272)
assert gap>0
print("A1 lower, A2 upper, C_W lower, gP lower, C(a) gap at .20:")
print(*(float(v) for v in [A1lo,A2hi,CWlo,gPlo,gap]))
