from fractions import Fraction as Q
from math import factorial
def log_hi(x):
    z=(x-1)/(x+1); n=750
    # use rational outward intervals at a fixed denominator, avoiding giant powers in a long sum
    den=10**48
    w=(z.numerator*den + z.denominator-1)//z.denominator
    r=(z*z); a=(r.numerator*den+r.denominator-1)//r.denominator; tot=0
    for k in range(n):
        tot+=(2*w+2*k)//(2*k+1)
        w=(w*a+den-1)//den
    return Q(tot,den)+Q(2*w,den)*1/(1-r)/(2*n+1)
e=Q(4,65*factorial(64))
for top,k,u,goal in [('.005',96,'2.91','1e-58'),('.008',60,'3.38','1e-21'),('.010',48,'3.60','7e-12')]:
    ub=Q(u)
    assert log_hi(3650*Q(top))<ub
    # exp(7.2) <= (1-7.2/200)^(-200) <2000
    assert (1-Q('7.2')/200)**(-200)<2000
    cost=2*e*2000/(1-e)+(1+3**k)*2*ub**k/(factorial(k)*(1-e))
    assert cost<Q(goal)
    print(top,k,'TV upper',float(cost))
assert (4*Q('1e-58')+4*e)*(1+e)*3650 < Q('1e-53')
assert (4*Q('7e-12')+4*e)*(1+e)*3650 < Q('2e-7')
