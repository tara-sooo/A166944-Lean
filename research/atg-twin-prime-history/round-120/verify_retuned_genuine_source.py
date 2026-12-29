"""R120: exact rational margins for the retuned real two-band source."""
from fractions import Fraction as F
from math import factorial
beta=F(109,400)
cut=F('.48')
u,v=F('.1363'),F('.1366')
y=F('.142')
level=F('.297')
emin,emax=F('.7270'),F('.7272')
assert F('.1364')+v+level < F(4,7)
assert F('.1364')+v < F('.5700')/2
assert u+F('.1365')>beta and 2*y>beta
assert F(2,3)*emin>cut
delta=level/y-2
direct=(delta-delta*delta/2)/level
Z=y/emax
switch=[]
for k in (4,5):
    volume=(1-k*Z)**(k-1)/F(factorial(k-1)*factorial(k))/Z**k
    switch.append(2*volume/emin**2)
assert direct>F('.294')
assert switch[0]<F('.190') and switch[1]<F('.000002')
assert direct-sum(switch)>F('.100')
print('direct lower',float(direct),'switched uppers',*[float(v) for v in switch])
print('strict source margin',float(direct-sum(switch)))
