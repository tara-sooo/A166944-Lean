from fractions import Fraction as F
from math import factorial,comb
q=lambda x:F(str(x)); d=F(1,3650); h=q(.001)
def lg(x):
    u=(x-1)/(x+1)
    lo=2*sum((u**(2*k+1)/(2*k+1) for k in range(50)),F(0))
    return lo,lo+2*u**101/(101*(1-u*u))
lo,hi=lg(h/d)
def L(n): # exact expression, substitute lower log in subtract for an upper
    return factorial(n)*(h-d*sum((lo**j/factorial(j) for j in range(n)),F(0)))
caps=[]
for l,ub in zip(range(5,11),['1.65045','1.80310','1.47552','.95319','.50510','.22594']):
    S=q(.52)*2**(l-1)*L(l)+l*2**(l-3)*hi*L(l-1)+q(2.5)*comb(l,2)*2**(l-4)*hi**2*L(l-2)+30*comb(l,3)*2**(l-5)*hi**3*L(l-3)
    cap=q(4.094)*S/(factorial(l-2)*(q(.48)-l*h)*(q(.52)-l*h))
    assert cap<q(ub)
    caps.append(float(cap))
print("two-macro higher degree common +/- cap:",caps)
