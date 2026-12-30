"""Exact strip comparison, R128 high-tag reference vs the ordinary
envelope of the actual largest-factor-gate-neutral parent sector.
This is a comparison of bound coefficients, not an actual count.
"""
from fractions import Fraction as Q

def ln_bounds(x):
    assert x >= 1
    t=(x-1)/(x+1)
    v=2*sum((t**(2*j+1)/Q(2*j+1) for j in range(20)),Q(0))
    return v,v+2*t**41/(41*(1-t*t))
n=0; jmin=Q(100); kmax=Q(0); slack=Q(100)
alpha=ln_bounds(Q(33,16))[1]
s=Q('4.094')
assert alpha<Q('.724')
for start,end,z in [(Q(1,3650),'.01','.195'),('.01','.02','.190'),
                    ('.02','.03','.185'),('.03','.04','.185'),
                    ('.04','.05','.180'),('.05','.06','.175'),
                    ('.06','.07','.170'),('.07','.08','.170')]:
    l=Q(start); end=Q(end); z=Q(z)
    while l<end:
        h=min(l+Q(1,4000),end)
        # J=t-slice ordered cofactor integral, uniformly >= this
        J=4*(Q('.48')-h-z)
        # K=original reference lower coefficient per partner unit
        K=2*ln_bounds((Q('.5')-h)/z-1)[1]/(Q('.5')-l)
        jmin=min(jmin,J)
        kmax=max(kmax,K)
        slack=min(slack,s*J-(1+alpha)*K)
        assert K<4*J
        assert (1+alpha)*K<s*J
        l=h; n+=1
assert n==319
assert jmin>=Q('.92')
assert kmax<Q('2.1')
assert slack>Q('.472')
assert Q('4.094')*Q('.92') > Q('1.724')*Q('2.1')
print('strips',n)
print('J uniform lower',float(jmin))
print('K uniform upper',float(kmax))
print('envelope coefficient slack',float(slack))
print('both references, individual subbands, and common envelope verified')
