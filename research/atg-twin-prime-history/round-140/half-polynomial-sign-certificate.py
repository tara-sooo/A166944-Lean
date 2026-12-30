from fractions import Fraction as Q
from math import comb, factorial
from itertools import product

c={3:Q(30800,1781),5:Q(-114576,1781),7:Q(186252,1781),9:Q(-143220,1781),11:Q(42525,1781)}
assert sum(c.values())==1
p={2:Q(1),4:Q(-31,10),6:Q(9,4)}
# Derivative is z^2 times square of 1-(31/10)z^2+(9/4)z^4.
r={0:Q(1),2:Q(-31,10),4:Q(9,4)}
s={d:Q() for d in range(2,11,2)}
for d,e in product(r,r): s[d+e+2]+=r[d]*r[e]/Q(1781,92400)
assert s=={d-1:d*v for d,v in c.items()}
assert sum(s.values())==Q(2079,1781)

def log_interval(r,N=50):
    t=(r-1)/(r+1)
    assert 0<=t<1
    lo=2*sum((t**(2*i+1)/Q(2*i+1) for i in range(N)),Q())
    return lo,lo+2*t**(2*N+1)/((2*N+1)*(1-t*t))
lo,hi=log_interval(Q(2))
correction=sum(v*sum((Q(1,j) for j in range(1,(d-1)//2+1)),Q()) for d,v in c.items())
assert correction==Q(-3513,7124)
a_lo,a_hi=2*lo+correction,2*hi+correction
assert Q(893172519457,10**12)<a_lo<a_hi<Q(893172519458,10**12)
for h in [Q(323,10000),Q(304,10000)]:
    xlo,xhi=log_interval(3*(Q(1,2)-h)/(Q(1,2)+h))
    assert xlo>Q(96,100)>a_hi
main_lo,main_hi=4*sum(s.values())*(1-a_hi),4*sum(s.values())*(1-a_lo)
assert Q(498808157320,10**12)<main_lo<main_hi<Q(498808157321,10**12)

def F(x):return sum(v*x**d for d,v in c.items())
def W(k):return sum((-1)**j*comb(k,j)*F(1-2*Q(j,k)) for j in range(k//2+1))
expected={4:Q(-2089741,911872),6:Q(6042194,3895047),8:Q(2060677667,466878464),10:Q(-1863692026,139140625),3:Q(-1008392,3895047),7:Q(69411133440,10267110581),13:Q()}
for k,w in expected.items():assert W(k)==w,(k,W(k),w)
for k in range(2,15):print(k,W(k))

# Verify the exact expectation identity, independently using monomial integration
# of the Beta polynomial and the Rodrigues formula for Legendre polynomials.
def integ_pow_on_half(p,m,d):
    # integral t^p (1-t)^m (1-2t)^d over [0,1/2]
    return sum(((-1)**(i+j)*comb(m,i)*comb(d,j)*2**j*Q(1,2)**(p+i+j+1)/Q(p+i+j+1) for i in range(m+1) for j in range(d+1)),Q())
def beta_mean(k):
    return 1+sum(((-1)**j*comb(k,j)*(k-1)*comb(k-2,j-1)*v*integ_pow_on_half(j-1,k-j-1,d) for j in range(1,k) for d,v in c.items()),Q())
def legendre_mean(k):
    n=k-1
    # P_n(s)=2^-n sum_j (-1)^j (2n-2j)!/(j!(n-j)!(n-2j)!) s^(n-2j)
    return sum((Q((-1)**j*factorial(2*n-2*j),2**n*factorial(j)*factorial(n-j)*factorial(n-2*j))*d*v/Q(n-2*j+d) for j in range(n//2+1) for d,v in c.items()),Q())
def half_monomial(n,j):
    return Q((-1)**(n+j+1)*factorial(2*j)*factorial(2*(n-1-j)),2**(2*n-1)*factorial(n-1-j)*factorial(n+j))
for k in range(2,27,2):
    m=beta_mean(k)
    assert m==legendre_mean(k),(k,m,legendre_mean(k))
    if k>=12:
        assert m==sum(d*v*half_monomial(k//2,(d-1)//2) for d,v in c.items())
    print('simplex',k,m,float(m))
print('a_f between',float(a_lo),float(a_hi),'coefficient',float(main_lo))
