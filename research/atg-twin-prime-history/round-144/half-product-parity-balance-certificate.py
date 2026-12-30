from fractions import Fraction as Q
from math import comb,factorial
from functools import lru_cache

# convert fixed f(t)=F(1−2t), g(t)=(1−2t)^2 to coefficients
@lru_cache(None)
def zpower(d):
    return tuple(Q(comb(d,j)*(-2)**j) for j in range(d+1))
def from_z(coeff):
    out=[Q()]*(max(coeff)+1)
    for d,v in coeff.items():
        for j,c in enumerate(zpower(d)): out[j]+=v*c
    return tuple(out)
f=from_z({3:Q(30800,1781),5:Q(-114576,1781),7:Q(186252,1781),9:Q(-143220,1781),11:Q(42525,1781)})
g=from_z({2:Q(1)})
@lru_cache(None)
def T(k,j):
    if k==0:return Q(j==0)
    return sum((T(k-1,j-r)/r for r in range(1,j-k+2)),Q())
@lru_cache(None)
def beta(j,A,b):
    if A==0:return b[0]
    if A==j:return Q()
    a,q=A,j-A
    return Q(factorial(j-1),factorial(a-1)*factorial(q-1))*sum(((-1)**i*comb(q-1,i)*v*Q(1,2)**(a+i+r)/(a+i+r) for i in range(q) for r,v in enumerate(b)),Q())
@lru_cache(None)
def simplex(k,full,half):
    return Q((-1)**k,2*factorial(k))*sum((full[j]*j*(-1)**l*comb(k,l)*T(l,A)*T(k-l,j-A)*beta(j,A,half) for j in range(k,len(full)) for l in range(k+1) for A in range(j+1)),Q())
def balance(f,g):
    v=-g[1]/2-sum((Q(i*(i-1))*g[i]*c*Q(1,2)**(i+j-1)/Q(i+j-1) for i in range(2,len(g)) for j,c in enumerate(f)),Q())/2
    so=sum((simplex(k,f,g) for k in range(1,len(f),2)),Q())
    se=sum((simplex(k,g,f) for k in range(2,len(g),2)),Q())
    assert so==se==v,(so,se,v)
    return v
records=[Q(1),Q(-8283,28496),Q(3773,113984),Q(8921,683904),Q(187,170976),Q(7,227968)]
for k,val in zip(range(1,12,2),records):
    a=simplex(k,f,g);assert a==val;print(k,a,float(a))
I=balance(f,g)
assert I==Q(2695,3562) and 4*I==Q(5390,1781)
# Distinct independent examples of the general identity, including g degree>2.
for fp,gp in [({1:Q(1)},{2:Q(1)}),({1:Q(3,2),3:Q(-1,2)},{2:Q(3,2),4:Q(-1,2)}),({3:Q(2),5:Q(-1)},{4:Q(2),6:Q(-1)}),({5:Q(1)},{8:Q(1)})]:
    print('example',fp,gp,balance(from_z(fp),from_z(gp)))
# The unique low-degree matching single half b=f+g-fg fails at degree four.
def ev(c,t):return sum(v*t**j for j,v in enumerate(c))
def W(c,k):return sum((-1)**i*comb(k,i)*ev(c,Q(i,k)) for i in range(k//2+1))
fg=[Q()]*(len(f)+len(g)-1)
for i,fi in enumerate(f):
    for j,gj in enumerate(g):fg[i+j]+=fi*gj
b=tuple((f[i] if i<len(f) else 0)+(g[i] if i<len(g) else 0)-v for i,v in enumerate(fg))
assert b[0]==1 and b[1]==0 and W(g,4)==0
assert W(b,4)!=0
print('W_b(equal4)',W(b,4),'Psi equal4',W(f,4)*W(g,4))
print('common parity mass',I,'model C(Psi,P)',4*I)
