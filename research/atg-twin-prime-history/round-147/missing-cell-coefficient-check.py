from fractions import Fraction as F
from math import comb, factorial
f={5:F(61,2),7:F(-101,2),9:F(21)}
def c(i,j):
 return sum(a*comb(k,i)*comb(k-i,j)*(-1)**(k-i-j) for k,a in f.items() if k>=i+j)
coeff={(i,j):c(i,j) for i in range(1,9) for j in range(1,10-i)}
assert sum(v*i*j for (i,j),v in coeff.items())==1
assert coeff[1,1]==-1
assert sum(v*(i*j-int(i==j==1)) for (i,j),v in coeff.items())==2
def mul(a,b):
 return [sum(a[k]*b[n-k] for k in range(n+1)) for n in range(len(a))]
N=32
T=[F(0)]+[F(1,j) for j in range(1,N+1)]
S=[F(0)]*(N+1); P=[F(0)]*(N+1); w=[F(1)]+[F(0)]*N
for k in range(1,N+1):
 w=mul(w,T)
 for j in range(1,N+1):
  v=F(j,factorial(k))*w[j];S[j]+=v;P[j]+=(-1)**k*v
assert all(S[j]==j and P[j]==-int(j==1) for j in range(1,N+1))
base=F(403,30);target=F(19016,10000)
assert base-target>F(115317,10000)
print('combined coefficients:',len(coeff),'sum(cij*i*j)=1; c11=-1; parity-control full=2')
print('ordinary and signed simplex coefficients exactly verified at orders 1..32')
print('control high residual minus target:',base-target)
