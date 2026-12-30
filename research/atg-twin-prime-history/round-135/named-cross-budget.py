"""R135. Exact constants for one real small parent pin + the opposite largest
semiprime factor. Replays R132's strip bounds directly on the clipped interval;
never subtracts two independently known lower bounds."""
from fractions import Fraction as Q
from pathlib import Path
from runpy import run_path
from math import factorial
here=Path(__file__).resolve().parent
prior=here.parent/'round-132'/'higher-rough-threshold-tail-budget.py'
if not prior.is_file(): prior=Path('/tmp/atg132-archive/higher-rough-threshold-tail-budget.py')
v=run_path(str(prior))
logbounds=v['log_q']; low=v['low']; up=v['up']; strip=v['strip']
d=Q(1,3650);h=Q('.001');alpha=h+d*(Q(16,15)*26+Q(64,225))
assert alpha<Q(36,3650) and Q('.49')+alpha+h<Q('.5') and h<Q('.0011')<Q('.005')
tot=[Q(0)]*7;p=d;ns=0
while p<h:
 b=min(h,p+Q(1,4000));vals=strip(p,b,Q('.195'));lo,hi=logbounds(b/p)
 for j,V in enumerate(vals):tot[j]+=(low(2*low(lo)*V) if j==0 else up(2*up(hi)*V))
 ns+=1;p=b
K=tot[0]-sum(tot[1:])
C=242962465351; pref=4*Q('.38')/Q('.01')*(16/d)**2
ell=logbounds(h/d)[1]; xx=4*26-2*Q('20.174')
exp_low=sum((xx**k/factorial(k) for k in range(301)),Q(0))
err=C*2*ell*pref/exp_low/Q('.9926')
print("alpha, effective exponent after summing pin:",float(alpha),float(Q('.49')+alpha+h))
print("clipped strips, gross, protected net, variation debit, exterior signed lower:",ns,*(float(z) for z in (tot[0],K,err,K-err)))
assert err<Q('.000075') and K-err>Q('1.36232')

# Two tiny source labels and a third, opposite largest actual prime label.
h2=Q('.00064'); b2=2*h2; rank=25
alpha2=b2+d*(Q(16,15)*rank+Q(64,225))
assert alpha2<36*d and Q('.49')+alpha2+b2<Q('.5') and b2<Q('.0014')<Q('.005')
el,eh=logbounds(h2/d); u2=4*rank-2*Q('20.174')
e2=C*2*eh**2*pref/sum((u2**k/factorial(k) for k in range(301)),Q(0))/Q('.9926')
a=logbounds(Q(33,16))[0];c0=Q(25,7)*logbounds(Q(9,7))[0]
core=(Q('2.5')*a*c0-Q('2.5')*Q('4.094')*(Q('.02')+b2)/((Q('.46')-b2)*(Q('.52')-b2)))*el**2
z=Q('.245');debit6=Q('4.094')*Q('112.5')*eh**2*(1-4*z)**3/(144*z**3*(1-b2-3*z))
print("double pin effective exponent, variation, A-only core, degree-six loss, degree>=6 net:",*(float(i) for i in (Q('.49')+alpha2+b2,e2,core,debit6,core-debit6-e2)))
assert e2<Q('.002266') and core-debit6-e2>Q('.50339')
