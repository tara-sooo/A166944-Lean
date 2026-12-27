"""Exact rational upper certificate for C2+C3<0.996427 at a=.281."""
from fractions import Fraction as F
def lu(z,n=20):
    v=(z-1)/(z+1)
    assert 0<=v<1
    return 2*sum((v**(2*i+1)/F(2*i+1) for i in range(n)),F(0))+2*v**(2*n+1)/((2*n+1)*(1-v*v))
a=F(281,1000);N=128;h=(1-3*a)/N;scale=10**12
total=F(0)
for i in range(N):
    t=a+i*h
    z=lu((1-a-t)/a)/(3*t*(1-t))*scale
    total+=F(z.numerator//z.denominator+1,scale)
bound=lu((1-a)/a)+h*total
assert bound<F(996427,10**6)<1
print('a=281/1000, cells=128, exact upper bound <996427/1000000; approximate rounded',float(bound))
# Lower Riemann sum for the reverse/limiting comparison at a=.28.
def ll(z,n=20):
    v=(z-1)/(z+1)
    assert 0<=v<1
    return 2*sum((v**(2*i+1)/F(2*i+1) for i in range(n)),F(0))
a=F(7,25);h=(1-3*a)/N;total=F(0)
for i in range(1,N+1):
    t=a+i*h
    z=ll((1-a-t)/a)/(3*t*(1-t))*scale
    total+=F(z.numerator//z.denominator,scale)
bound=ll((1-a)/a)+h*total
assert bound>F(1002684,10**6)>1
print('a=7/25, cells=128, exact lower bound >1002684/1000000; approximate rounded',float(bound))
