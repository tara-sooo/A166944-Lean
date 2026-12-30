from fractions import Fraction as F
from math import factorial
q=lambda s:F(str(s))
def loglo(x,n=100):
 t=(x-1)/(x+1)
 assert 0<=t<1
 return 2*sum((t**(2*k+1)/(2*k+1) for k in range(n)),F(0))
def loghi(x,n=180):
 t=(x-1)/(x+1)
 return loglo(x,n)+2*t**(2*n+1)/((2*n+1)*(1-t*t))
assert loghi(F(100,57))<q(.57)
assert q(57)+F(1,164*factorial(163))/(2*q(.005))<q('57.001')
# simpler ln96 upper from ln(3)+5 ln(2)
ln96=loghi(q(3))+5*loghi(q(2))
assert ln96<q('4.565')
rho=F(1,factorial(60))
assert F(97,4)-1-ln96**2/2-rho/2>q(12.8)
assert 24-ln96-rho/2>q(12.8)
assert F(95,4)-1-rho/2>q(12.8)
assert F(94,4)-rho/2>q(12.8)
assert F(61,4)-rho/2>q(12.8)
e0=q(.06966)
assert e0/q(.47)+8*e0+q(.62694)/2+q(.30186)/4<q(1.11)
low=2*q(.72391)-(q(.225)*q('57.001')+q(1.11))/q(12.8)
high=2*q(.724)+(q(.134)*q('57.001')+q(1.11))/q(12.8)
assert low>q(.35) and high<q(2.14)
assert 4*loglo(q(10))>9
# high-tiny-mass tail, Chernoff
u=F(21,4);n=60
p=sum((u**k/(factorial(k)*k) for k in range(1,n+1)),F(0))
p+=u**(n+1)/(factorial(n+1)*(n+1))/(1-u/(n+2))
assert p<q(46.17)
assert 36*u-q(46.17)>62*loghi(q(10))
# original C* full-list bound at higher model levels
assert loghi(q(18.25))<q(2.91)
e=F(4,365*factorial(364))
# exp(2*lambda)<exp(6)<500
err=2*e/(1-e)*500+(1+3**160)*2/(1-e)*q(2.91)**160/factorial(160)
assert err< F(1,10**120)
assert q(1.406)*2*F(1,10**62)*q(.724)*3650 < F(1,10**58)
# raw band positive coefficient, nonrough reservoir margin
a_B=loglo(F(13,12))
eta=q(.225)/(2*a_B)
assert eta<q(1.406) and loglo(F(25,13))>q(.65)
assert q(1.406)*q(.35)<q(.493)
print("uniform neutral density range",float(low),float(high))
print("Chernoff exponent lower",float(36*u-p))
print("original model tiny TV upper",float(err))
print("high-s marginal discrepancy H/L upper",float(q(1.406)*2*F(1,10**62)*q(.724)*3650))
print("positive raw band multiplier increment",float(eta))
