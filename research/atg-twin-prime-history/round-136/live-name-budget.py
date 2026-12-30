"""R136. Raised h=.001, original W'' on A. Exact, with reference to
two unmodified R132 certificate files; paths work in the repository."""
from pathlib import Path
from runpy import run_path
from fractions import Fraction as Q
from contextlib import redirect_stdout
from io import StringIO
here=Path(__file__).resolve().parent
def prior(n):
 p=here.parent/'round-132'/n
 if not p.is_file():p=Path('/tmp/atg132-archive')/n
 with redirect_stdout(StringIO()):return run_path(str(p))
u=prior('two-tag-union-rough-sieve-budget.py')
v=prior('higher-rough-threshold-tail-budget.py')
rho,gap=u['rho'],u['gap'];log,lo,hi=v['log_q'],v['low'],v['up']
h=Q('.001');P=Q('.002'); step=Q(1,10**6)
aa,bb,cc,dd,tm=u['caps'](h,7,True)
raw=Q(0);p=h
while p<P:
 w=min(P,p+step);j=(w-p)/p
 raw+=j*(aa*gap((Q('.0199')-w)/h)+bb*gap((Q('.0099')-w)/h)+cc*rho((Q('.02')-w)/h)+dd*rho((Q('.01')-w)/h)+tm)/h
 p=w
 if p in (Q('.0015'),Q('.00175'),Q('.002')):
  r=h;vals=[Q(0)]*7
  while r<p:
   s=min(r+Q(1,4000),p);vv=v['strip'](r,s,Q('.195'));lb,ub=log(s/r)
   for i,t in enumerate(vv): vals[i]+=lo(2*lo(lb)*t) if i==0 else hi(2*hi(ub)*t)
   r=s
  net=vals[0]-sum(vals[1:])
  # k<=41 on first part; squarefree at height m<=2x has at most
  # 1001 factors >x^.001. Use 1001 conservatively for the remaining part.
  tail41=41*v['tail'](37)+1001*v['tail'](41)
  # Sharper tail-by-parts up to 48, with absolute global W'' tails.
  tail=37*v['tail'](37)+sum((v['tail'](j) for j in range(37,48)),Q(0))+1001*v['tail'](48)
  assert tail<tail41
  print('r top',p,'gross',float(lo(vals[0],12)),'protected net',float(lo(net,12)),'all-degree signed variation upper',float(hi(raw,12)),'incidence tail',float(hi(tail,12)),'live exterior lower',float(lo(net-raw-tail,12)))
  if p==Q('.002'):
   assert net>Q('.73') and raw<Q('.18') and tail<Q('.0185') and net-raw-tail>Q('.54')
