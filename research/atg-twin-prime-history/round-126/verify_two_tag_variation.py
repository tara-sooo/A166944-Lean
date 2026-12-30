from fractions import Fraction as Q
from math import comb
C=1+3650+4*comb(3650,2)
CX=30*comb(3650,3)
assert C==26641351 and CX==242935824000
old=Q(68,10**9)
pair=Q(561,35)*old
corr=Q(C+CX,C)*old
corrpair=Q(C+CX,C)*pair
assert pair<Q(1091,10**9)
assert corr+Q(2,10**17)<Q(621,10**6)
assert corrpair<Q(9941,10**6)
def loglo(a,n=210):
    assert a>=1
    t=(a-1)/(a+1)
    return 2*sum((t**(2*k+1)/(2*k+1) for k in range(n)),Q(0))
unit=Q(25,7)*loglo(Q(9,7))*(1+Q(5,2)*loglo(Q(33,16)))-Q(5,2)*Q(4094,1000)*Q(20,153)
tiny=unit*loglo(Q(7,20000)*3650)**2
assert tiny>Q(71,1000)
assert tiny-corr-Q(2,10**17)>Q(70,1000)
assert tiny-corrpair>Q(61,1000)
print("W' pair, W'' full and W'' pair upper",float(pair),float(corr),float(corrpair))
print("same actual tiny-family lower coefficient",float(tiny))
print("signed complement and exact-pair complement lower",float(tiny-corr-Q(2,10**17)),float(tiny-corrpair))
