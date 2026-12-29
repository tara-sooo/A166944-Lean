# Exact rational numerical bounds for the ordinary Lewulis Chen inequality.
# This verifies only the elementary continuous numerical integrals, not the sieve proof.
from fractions import Fraction as F

def log_bounds(v, k=64):
    assert v >= 1
    u = (v-1)/(v+1)
    s = sum((2*u**(2*j+1)/F(2*j+1) for j in range(k)), F(0))
    return s, s+2*u**(2*k+1)/(F(2*k+1)*(1-u*u))

def ceil_frac(v, scale):
    return F(-((-v.numerator*scale)//v.denominator), scale)

z,y=F(1,8),F(1,3)
a=F(499,1000)
s=a/z
# Integral for the ordinary switched true triple count is decreasing on this domain.
n=1024
h=(y-z)/n
I3=F(0)
for i in range(n):
    t=z+i*h
    _,upper=log_bounds(2-3*t, 8)
    I3+=ceil_frac(h*upper/(t*(1-t)),10**10)
assert I3<F(364,1000)
log1,_=log_bounds(s-1)
_,log2=log_bounds(y*(a-z)/(z*(a-y)))
I2upper=log2/a
margin=4*log1/s-F(1,4)*I2upper-F(1,2)*F(364,1000)
assert margin>F(16,1000)
assert 4*margin>F(64,1000)
print('Triple integral strict upper:', float(I3))
print('Margin in units of Pi_2 x/(2 L log z) strict lower:', float(margin))
print('Margin in units of Pi_2 x/L^2 strict lower:', float(4*margin))
