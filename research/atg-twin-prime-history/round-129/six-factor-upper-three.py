from fractions import Fraction as Q
from math import factorial
w=(1,2,3,2,1)
v=[Q(1,6)**6]
for i,wi in enumerate(w,1):
    g=Q('.08')/wi
    a=(1-(6-i)*g)/6
    v.append(a**i*(a+g)**(6-i))
p=Q('.10')*Q('.18')**5
assert min(v)==v[1]==p
m1=1-5*Q('.04')-Q('.04')/6*sum(Q(c,wi) for c,wi in zip((5,4,3,2,1),w))
m5=1-5*Q('.04')-Q('.04')/6*sum(Q(c,wi) for c,wi in zip((1,2,3,4,5),w))
assert m1==m5==Q(11,15)
cost=8*2*Q('.04')**5/(6*factorial(5)*12)*m1/p
assert cost<Q('.0000074')
print('exact minimum product',p)
print('means',m1,m5)
print('exact adverse bound',cost)
n=(cost.numerator*10**15+cost.denominator-1)//cost.denominator
print('outward upper',f'{n/10**15:.15f}')
