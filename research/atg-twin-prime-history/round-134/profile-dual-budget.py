"""R134. Fixed parity-witness separation for all admissible profile recombinations.
Uses R132's exact outward strip routines by path, not the net's decimal rounding."""
from fractions import Fraction as Q
from pathlib import Path
from runpy import run_path
# R132 independently checked each rational strip. Reaccumulate its actual C5,C6 columns.
prior=Path(__file__).resolve().parent.parent/'round-132'/'higher-rough-threshold-tail-budget.py'
if not prior.is_file(): # shared-cloud replay with separate, fixed round archive directories
    prior=Path('/tmp/atg132-archive/higher-rough-threshold-tail-budget.py')
v=run_path(str(prior));lq=v['log_q'];up=v['up'];strip=v['strip']
t=Q('.001');c5=c6=Q(0);n=0
for i,zt in enumerate((195,190,185,185,180,175,170,170),1):
    end=Q(i,100);z=Q(zt,1000)
    while t<end:
        b=min(end,t+Q(1,4000));vals=strip(t,b,z);loghi=up(lq(b/t)[1])
        c5+=up(2*loghi*vals[5]);c6+=up(2*loghi*vals[6]);t=b;n+=1
assert n==316 and c5<Q('2.844486') and c6<Q('.017357')
aL,aH=lq(Q(33,16));assert aL>Q('.72391')
beta=2*(1-aH);cap=Q('4.094');r=2/cap
K=16*Q('.72391')*lq(Q(80))[0]*lq(Q(19,10))[0]/Q('.8')
I=K-r*(c5+c6);eps=Q('.002352');threshold=Q('4.33')
assert K>Q('40.72168') and I>Q('39.32362')
outside=beta+I-eps;env=outside/r;gap=beta+I-r*threshold
rawD=4*aL*(1-aH)
assert outside>Q('39.8734') and env>Q('81.6209')
assert gap>Q('37.76049') and gap-eps>Q('37.7581')
assert rawD>Q('.79944')
print('strips',n,'C5,C6 upper',float(c5),float(c6))
print('model pinned K lower',float(K),'net I lower',float(I))
print('model outside, common envelope lower',float(outside),float(env))
print('raw-transfer discrepancy to reach 4.33',float(gap))
print('centered-contrast model D-QAA',float(rawD))
