#!/usr/bin/env python3
"""Rigorous rational bounds for the one-large-prime switched margin."""
from fractions import Fraction as F
g,z,y,E,Emin=map(F,(".446",".12502",".2502",".875",".87499"))
Z,W=z/E,y/E
def logs(v):
    assert v>=1
    u=(v-1)/(v+1)
    lo=2*sum((u**(2*j+1)/(2*j+1) for j in range(12)),F(0))
    return lo, lo+2*u**25/(25*(1-u*u))
def roundup(v):
    return -(-v.numerator//v.denominator)
def top(a,b,c,N=256):
    dx=(b-a)/N; G=10**8; total=0
    for j in range(N):
        t=a+j*dx
        h=max(t,c)
        total+=roundup(G*dx*logs((1-t-h)/h)[1]/(t*(1-t)))
    return F(total,G)
il=top(Z,W,W)/2 + top(W,F(1,3),W)
direct=logs((g-z)*(g-y)/(z*y))[0]/(2*g)
switched=2*il/Emin**2
assert direct>F(".78221") and il<=F(".295195935") and switched<F(".77115")
assert direct-switched>F(".011")
print("Triple-integral rational upper:", il)
print("Direct > 0.78221; switched < 0.77115; rigorous limiting margin > 0.011.")
