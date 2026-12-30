"""Exact rational lower for an extra R124 I_0 term; no primality experiments."""
from fractions import Fraction as Q
from math import factorial

def log_lower(v):
    assert v > 1
    t = (v-1)/(v+1)
    return 2*sum((t**(2*j+1)/Q(2*j+1) for j in range(16)), Q(0))

total=Q(0)
smallest=None
n=0
for start,end,z in [(Q('.01'),Q('.02'),Q('.19')),
                    (Q('.02'),Q('.03'),Q('.185')),
                    (Q('.03'),Q('.039'),Q('.185'))]:
    l=start
    while l<end:
        h=min(end,l+Q(1,4000))
        fp=2/(Q('.5')-l)*log_lower((Q('.5')-h)/z-1)
        e2=Q('.02')/((Q('.46')-h)*Q('.52'))+(Q('.04')-l)/(2*Q('.48')**2)
        c=max(Q(0),Q('.48')-l-2*z)
        e3=c**2/(4*z*z*(1-h-2*z))
        def e(k):
            return max(Q(0),1-l-k*z)**(k-1)/(factorial(k)*factorial(k-1)*z**(k-1)*(1-h-(k-1)*z))
        net=fp-4*(e2+e3+e(4)+e(5))
        assert net>Q('.7730')
        smallest=net if smallest is None else min(smallest,net)
        total+=2*(h-l)*net
        l=h
        n+=1
assert n==116
assert total>Q('.05194')
print("strips =",n)
def floor_decimal(q,k):
    n=q.numerator*10**k//q.denominator
    return f"{n//10**k}.{n%10**k:0{k}d}"
print("minimum net lower =", floor_decimal(smallest,12))
print("total lower =",floor_decimal(total,12))
