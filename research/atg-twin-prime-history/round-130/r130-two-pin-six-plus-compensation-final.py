from fractions import Fraction as F
from math import factorial
q=lambda x:F(str(x))
d=F(1,3650);h=q(.001);b=2*h;B0=26
def logbounds(x):
    assert x>=1
    t=(x-1)/(x+1)
    # range-reduce for 3650 so the geometric tail remains effective
    if x>2:
      k=0
      while x>2:x/=2;k+=1
      a,b=logbounds(x);c,e=logbounds(F(2))
      return a+k*c,b+k*e
    lo=2*sum((t**(2*j+1)/(2*j+1) for j in range(40)),F(0))
    return lo,lo+2*t**81/(81*(1-t*t))
def exp_lower(x,n=300):
    return sum((x**k/factorial(k) for k in range(n+1)),F(0))
elllo,ellhi=logbounds(h/d)
assert b+d*(F(16,15)*B0+F(64,225))<36*d
# I<20.174 and 16^4 e^-16 < .0074 from R124 certificate
I=q(20.174)
pref=4*q(.38)/q(.01)*(16/d)**2
C=242962465351
err=C*2*ellhi**2*pref/exp_lower(4*B0-2*I)/q(.9926)
assert err<q(.000097)
# Boundary coefficient 2.52 times two kinds, average pin sum integrated exactly.
logdhi=logbounds(1/d)[1]
P5=q(4.094)*q(2.52)*2*logdhi/((q(.48)-b)*(q(.52)-b))*2*(h-d)*ellhi
assert P5<q(1.28508)
# R126 lower survivor coefficient and reference P+2.5A.
a0=logbounds(F(33,16))[0]
c0=F(25,7)*logbounds(F(9,7))[0]
K=(c0*(1+F(5,2)*a0)-F(5,2)*q(4.094)*(q(.02)+b)/((q(.46)-b)*(q(.52)-b)))*elllo**2
assert K>q(2.63656)
z=q(.245)
I4=(1-4*z)**3/(144*z**3*(1-b-3*z))
N6=q(4.094)*q(112.5)*I4*ellhi**2
assert N6<q(.0111)
assert K-N6-P5-err>q(1.34)
print("rough-mask variation upper, 5-degree positive upper, whole-core negative lower, its 6-degree debit upper, 6+ signed positive lower:")
print(*(float(v) for v in [err,P5,K,N6,K-N6-P5-err]))
# Stronger bound using the independently established R129 pointwise
# nonpositivity of every outside degree-five W'' entry.
assert K-N6-err>q(2.6253)
print("degree-five positive part is zero by the R129 theorem; strengthened 6+ signed lower:")
print(float(K-N6-err))
