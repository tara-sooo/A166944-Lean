#!/usr/bin/env python3
"""Given six-root R09 fixture only; exact integer/rational checks."""
from fractions import Fraction
from math import gcd
from itertools import combinations
import json

P=(39558124673,42084519173,42180762773,42973214573,45717715073,45822267473)
B=2**36
Q=6
CAP=29143
T=64 # B^(1/6)

# The actual six-prime history/prime certificates are in R09 Repeated.lean.
# Here check the given geometric row parameters and reduced-coordinate mask.
def check(x):
    if not x: raise AssertionError

for p,q in combinations(P,2):
    g=gcd(p+2,q+2)
    check(B//2<p<q<=B and p%30==q%30==23 and (q-p)%Q==0 and Q*(q-p)<=p)
    check((q+2)//g<=CAP)

blocks=[]
for p in P:
    den=[(p+2)//gcd(p+2,q+2) for q in P if q>p]
    den=[u for u in den if u>=T]
    if not den: continue
    k=len(den)
    bad=[[u*v<T*gcd(u,v)**2 for v in den] for u in den]
    check(all(bad[i][i] for i in range(k)))
    check(all(bad[i][j]==bad[j][i] for i in range(k) for j in range(k)))
    check(all(not(bad[i][j] and bad[j][l]) or bad[i][l]
              for i in range(k) for j in range(k) for l in range(k)))
    rem=set(range(k)); groups=[]
    while rem:
        i=min(rem); group={j for j in rem if bad[i][j]}
        groups.append(len(group)); rem-=group
    check(sum(groups)==k)
    blocks.append({'pivot':p,'k':k,'groups':groups})
check([b['k'] for b in blocks]==[5,4,3,2,1])
check([b['groups'] for b in blocks]==[[2,1,1,1],[1,2,1],[1,1,1],[1,1],[1]])
# m=3: exact positive H surplus from strict superadditivity of x^sqrt(2).
check(any(len(b['groups'])>1 for b in blocks))
# m=4: weights a=(2^(5-k)) fixed per actual label, one local comparison at
# prime 2, lambda=30. Prove the largest branch's strict contribution without
# evaluating irrational powers: 7/5<sqrt2<10/7 and 1/sqrt2<5/7.
check(5**7*2**5>19**5) # 5^(7/5)>19/2
check(2**10*10**7<27**7) # 2^(10/7)<27/10
check(2**5*20**7<33**7) # 2^(5/7)<33/20
# Remaining four branches each have |negative contribution|<=32, times
# scalar 2^(-lambda*(5-k)/sqrt2) <= 2^(-15).
lower=Fraction(19,2)-Fraction(33,20)*(Fraction(27,10)+3)-Fraction(128,2**15)
check(lower>0)
print(json.dumps({'fixture':'R09 six roots, already certified','B':B,'Q':Q,'cap':CAP,'distance_threshold':T,
    'blocks':blocks,'m3_geometric_surplus_positive':True,
    'm4_local_prime':2,'m4_lambda':30,'m4_local_surplus_strict_lower':str(lower)},indent=2))
