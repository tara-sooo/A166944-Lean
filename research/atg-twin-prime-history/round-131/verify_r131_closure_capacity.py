from fractions import Fraction as Q
I4=Q('.04')**3*Q('.08')/(24*Q('.08')**3*Q('.18')*Q('.44'))
e0=Q('.06966')
req=e0/136
cap=2*I4/175
assert cap<Q('.000060126')
assert Q(23,4)*cap<Q('.000345725')<req
print("closure functional lower",float(req))
print("broad restricted-band fourth capacity",float(cap))
print("maximum negative correction",float(Q(23,4)*cap))
print("strict margin",float(req-Q(23,4)*cap))
