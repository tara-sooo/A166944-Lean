"""R136 raw B marker budgets, using the lead's improved named-product
progression input (no additional exponent cost for the selected label).
"""
from fractions import Fraction as Q
from math import factorial
d=Q(1,3650); g=Q('.002'); rank=26
alpha=g+d*(16*Q(rank,15)+Q(64,225))
nu=Q('.49')+alpha
assert alpha<36*d
assert nu<Q('.5') and g<Q('.01')
def ln_up(x):
    t=(x-1)/(x+1)
    v=2*sum((t**(2*j+1)/Q(2*j+1) for j in range(20)),Q(0))
    return v+2*t**41/(41*(1-t*t))
pref=4*Q('.38')/Q('.01')*(16/d)**2
xx=4*rank-2*Q('20.174')
exp_low=sum((xx**k/factorial(k) for k in range(301)),Q(0))
err=2*ln_up(Q(2))*pref/exp_low/Q('.9926')
assert err<Q('1.65e-16')
assert Q('.009')<36*d and Q('.49')+Q('.009')<Q('.5')
print('alpha, level',float(alpha),float(nu))
print('two-orientation raw B cutoff error',float(err))
print('strict margins and exact raw variation budget verified')
