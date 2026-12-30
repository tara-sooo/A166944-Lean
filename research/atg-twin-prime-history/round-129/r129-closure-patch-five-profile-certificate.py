"""Exact finite log-profile and matrix checks; no integer factorization or primality inference."""
from fractions import Fraction as F
from itertools import combinations
from math import comb
profiles=[
 (23055,28545,48400),
 (17612,37664,44724),
 (8493,9009,9186,10545,16098,17457,29212),
 (8511,8968,9866,23819,48836),
 (8993,9395,13011,32104,36497),
]
sc=100000
def coeff(a):
 assert sum(a)==sc and min(a)>8000 and len(a)%2==1
 k=len(a); masks=list(range(1<<k))
 sums=[sum(a[i] for i in range(k) if (m>>i)&1) for m in masks]
 signs=[(-1)**m.bit_count() for m in masks]
 # strict margin in all subset cutoffs and singleton/support thresholds.
 assert min(abs(s-t) for s in sums for t in [20000,46000,48000,49000])>=50
 assert min(abs(3*t-sc) for t in a)>50 and min(abs(t-52000) for t in a)>50
 # the upper triple middle cutoff
 assert min(abs(t-9500) for t in a)>50
 def summ(mask,cut,typ):
  return sum(signs[m] for m in masks if m&mask==0 and ((sums[m]>cut) if typ else (sums[m]<=cut)))
 B=F(0)
 if max(a)<=52000:
  B=sum(F(a[i],sc)*summ(1<<i,48000,True) for i in range(k))
 Z=sum(summ(1<<i,48000-a[i],False) for i in range(k) if 3*a[i]<=sc)
 Y=F(0);X=0
 for p,q in combinations(range(k),2):
  c=a[p]+a[q]
  if c>48000:continue
  rho=49000 if c>46000 else 48000
  w=F(1) if c>46000 else F(5,2) if c<=20000 else F(4)
  Y+=w*summ((1<<p)|(1<<q),rho-c,False)
 for p,q,r in combinations(range(k),3):
  c=a[p]+a[q]+a[r]
  if c>48000 or (c>46000 and a[q]<=9500):continue
  rho=49000 if c>46000 else 48000
  X+=(6 if c>46000 else 30)*summ((1<<p)|(1<<q)|(1<<r),rho-c,False)
 return B,F(Z),Y,F(X)
V=[coeff(a) for a in profiles]
M=[list(col) for col in zip(*(v+(F(1),) for v in V))]
aug=[row+[F(int(i==j)) for j in range(5)] for i,row in enumerate(M)]
for j in range(5):
 k=next(i for i in range(j,5) if aug[i][j]);aug[j],aug[k]=aug[k],aug[j]
 pivot=aug[j][j];aug[j]=[v/pivot for v in aug[j]]
 for i in range(5):
  if i==j:continue
  m=aug[i][j];aug[i]=[v-m*w for v,w in zip(aug[i],aug[j])]
inv=[r[5:] for r in aug]
assert max(sum(abs(v) for v in r) for r in inv)<2
bounds=[F(31,100),F(175,100),F(356,100),F(0),F(0)]
q=[r[4] for r in inv]; assert min(q)>F(82,1000)
dev=[sum(abs(v)*b for v,b in zip(r,bounds)) for r in inv]
assert min(11*p-d for p,d in zip(q,dev))>F(12,100)
# perturbation: five entries of first row, each <= 7*2^6*10^-8
E=5*7*64*F(1,10**8)
di=4*E/(1-2*E)
assert di*11<F(1,100) # covers norm max(|v|,11)
assert 4*F(4094,1000)*(2*F(1,10**8))**4/(F(8,100)**5)<F(1,10**23)
print("row vectors:",V)
print("positive null weights:",q)
print("minimum mass amplitude before perturbation:",float(min(11*p-d for p,d in zip(q,dev))))
print("inverse perturbation bound:",float(di))
print("all finite profile and positivity checks passed")
