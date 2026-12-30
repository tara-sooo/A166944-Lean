"""R140 exact constants in the universal degree-three obstruction.
This checks no actual prime-pair count."""
from fractions import Fraction as Q
x=Q(1,2)
ln3_lo=2*sum((x**(2*j+1)/Q(2*j+1) for j in range(20)),Q(0))
assert ln3_lo>Q('1.09861228')
supneg=1-1/ln3_lo
cap=Q(81,1024)*(ln3_lo-1)**2
assert supneg>Q('.08976')
assert cap>Q('.000769')
print('log3 lower',float(ln3_lo))
print('universal maximal negative W3 magnitude lower',float(supneg))
print('ordinary negative reciprocal profile integral lower',float(cap))

assert cap-Q(9,2)*Q('.01')**2>Q('.000319')
print('fixed h=.01 compact ordinary negative lower',float(cap-Q(9,2)*Q('.01')**2))
