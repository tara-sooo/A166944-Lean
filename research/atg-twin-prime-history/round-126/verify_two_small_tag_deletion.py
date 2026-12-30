from fractions import Fraction as Q
from math import factorial, comb
delta = Q(1,3650)
z = Q(7,20000)
B = 26
alpha = 36*delta
support = z*(B*Q(16,15)+4*Q(16,225))
assert support < alpha
assert 1+int((B+1)*z/delta) == 35
assert Q(32,100)/(1-(z+Q(1,100))/Q(7,100)) < Q(38,100)
C = 1+3650+4*comb(3650,2)
assert C == 26641351
Iupper=Q(20174,1000)
ratio=Q(74,10000)
s=4*B-2*Iupper
exp_lower=sum((s**j/Q(factorial(j)) for j in range(161)),Q(0))
cost=35*C*Q(4)*Q(38,100)/Q(1,100)*(16/z)**2/((1-ratio)*exp_lower)
assert cost < Q(68,10**9)
print("modulus exponent =", support)
print("cost upper <=", format(float(cost),".16g"), "< 6.80e-8")
print("fixed binary grid net credit >=", format(float(Q(5147008648520,10**12)/2048),".16g"))
