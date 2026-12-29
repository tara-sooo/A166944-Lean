from fractions import Fraction as F
beta=F(201,1000)
b=F(5709,10000)
v=b/beta-1
u=(v-1)/(v+1)
loglo=2*sum((u**(2*j+1)/F(2*j+1) for j in range(12)),F(0))
a=2*loglo/b
v3=F(49,100)*(F(49,100)-2*beta)**2/(4*beta**2*F(51,100))
v4=F(147,100)*(1-4*beta)**3/(6*24*beta**4)
assert a>F(2136,1000)
assert 4*(v3+v4)<F(373,1000)
assert a-4*(v3+v4)>F(1763,1000)
print("Rough lower >",float(a),"L3 upper",float(4*v3),"L4 upper",float(4*v4))
print("Paid lower >",float(a-4*(v3+v4)))
