"""Signed fork for exact least prime r, true opposing channels, no incidence duplication.
Two successive upper integrals of the Dickman linear-sieve gap, rational only."""
from pathlib import Path
from runpy import run_path
from fractions import Fraction as Q
from math import factorial
from contextlib import redirect_stdout
from io import StringIO
f=Path(__file__).resolve().parent.parent/'round-132'/'two-tag-union-rough-sieve-budget.py'
if not f.is_file(): f=Path('/tmp/atg132-archive/two-tag-union-rough-sieve-budget.py')
with redirect_stdout(StringIO()): u=run_path(str(f))
gap=u['gap']
N=1000; E=10**55; top=90*N
# For w>=90 use rho(w-1)<=1/floor(w-1)!: both tail integrals
# <= 32/88! there; rounding to scale E only increases this.
tail=Q(32,factorial(88));ceil=lambda a:-((-a.numerator)//a.denominator)
G=[0]*(top+1);GG=[0]*(top+1);G[top]=GG[top]=ceil(E*tail)
# Avoid upward 1/E rounding each time for terms near zero: harmless.
for i in range(top-1,N-1,-1):
 G[i]=G[i+1]+ceil(gap(Q(i,N))*E/N)
 GG[i]=GG[i+1]+(G[i]+N-1)//N
def v(a,W):return Q(W[min(top,(a*N).__floor__())],E)
D=Q('.4999');u0=Q('.48');v0=Q('.01');d=Q(1,3650)
t=d;A=Q(0);cnt=0
caps=[Q(k,10000) for k in (10,15,20,25,27,28,29,30)]
for P in caps:
 while t<P:
  b=min(P,t+Q(1,10**6)); zz=Q(1,t);w=(b-t)/t
  Jbase=gap((D-b)/b)+v((D-b-u0)/b,G)
  high=2*v0*gap((D-b-v0)/b)+2*b*v((D-b-u0-v0)/b,GG)
  # rho((.48-t)/t) and omitted common T1 tail are beyond 100 at all cutoffs.
  Tmain=Q(10,factorial(100))
  A+=2*zz*w*((2+b)*Jbase+high+Tmain)
  cnt+=1;t=b
 ceilings={Q('.001'):Q('1.85e-10'),Q('.0015'):Q('.00001662'),Q('.002'):Q('.002472884'),Q('.0025'):Q('.037173'),Q('.0027'):Q('.079841'),Q('.0028'):Q('.112178'),Q('.0029'):Q('.154256'),Q('.003'):Q('.208521')}
 assert A<ceilings[P]
 if P==Q('.002'):
  assert (Q('.26636548')-A-Q('2e-28')-Q('.26'))/Q('1.50522512')>Q('.00258')
 print('top',P,'strips',cnt,'combined D true P & A absolute cell-sum upper',float(A))
