from fractions import Fraction as F
q=lambda x:F(str(x))
d=F(1,3650);h=q(.001);b=4*h
def lg(x):
    assert x>=1
    u=(x-1)/(x+1)
    lo=2*sum((u**(2*k+1)/(2*k+1) for k in range(50)),F(0))
    return lo,lo+2*u**101/(101*(1-u*u))
ell=lg(h/d)[1]
C=q(4.094)*2*(h-d)*ell**3/((q(.48)-b)*(q(.52)-b))
P=C*q(30.02);N=C*q(.13)
assert P<q(1.577)
assert N<q(.00683)
assert q(2.6253)-q(1.577)==q(1.0483)
print("same C_upper:",float(C),"positive cap:",float(P),"negative cap:",float(N))
print("remaining actual net signed necessity >1.0483H")
