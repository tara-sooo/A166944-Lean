"""R134 ordinary profile envelopes for the *same* R128 physical closure.
No prime-pair count or numerical asymptotic claim is tested here.
"""
from fractions import Fraction as Q

def log_bounds(x):
    assert x >= 1
    t=(x-1)/(x+1)
    v=2*sum((t**(2*j+1)/Q(2*j+1) for j in range(20)),Q(0))
    return v,v+2*t**41/(41*(1-t*t))
def ceil_q(q,n=16):
    return Q(-((-q.numerator*10**n)//q.denominator),10**n)
def pos(q): return max(Q(0),q)
u=Q('.48')
v=[Q(0)]*4
n=0
for start,end,z in [('.012','.02','.190'),('.02','.03','.185'),
                    ('.03','.04','.185'),('.04','.05','.180'),
                    ('.05','.06','.175'),('.06','.07','.170'),
                    ('.07','.08','.170')]:
    l=Q(start); end=Q(end); z=Q(z)
    while l<end:
        h=min(l+Q(1,4000),end)
        s=2*log_bounds(Q('.49')/(Q('.5')-(l-Q('.001'))))[1]
        w=2*log_bounds(h/l)[1]*s
        # Negative Ω3, negative Ω4, positive Ω3, positive Ω4.
        # See exact short-divisor signs in the manuscript.
        envelopes=[
            h*pos(Q('.02')-l/2)/u**2,
            min(h,Q('.04'))*(Q('.24')-z)/z**2,
            (Q('.02')+h/2)/((u-h)*(Q('.5')-h/2)),
            (1+h)*(1-l-3*z)**2/(12*z*z*(1-h-2*z))
        ]
        v=[a+ceil_q(w*b) for a,b in zip(v,envelopes)]
        l=h; n+=1
assert n==272
assert v[0]<Q('.0000733')
assert v[1]<Q('.0301842')
assert sum(v[:2])<Q('.03026')
assert v[2]<Q('.09067')
assert v[3]<Q('.32877')
assert sum(v[2:])<Q('.41944')
assert Q('.03026')<Q('.06965')
for name,val in zip(['N3','N4','P3','P4'],v):
    print(name, float(val))
print('N34', float(sum(v[:2])), 'P34', float(sum(v[2:])))
print('raw closure limits and necessary remaining upper verified')
