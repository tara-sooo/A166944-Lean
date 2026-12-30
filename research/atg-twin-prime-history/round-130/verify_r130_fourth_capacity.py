from fractions import Fraction as Q
from math import factorial
from itertools import combinations
demand=(Q("23.125")-Q("3.56"))/12
assert demand>Q("1.6304")
z=Q(".08"); c=Q(".04")
I=c**3*Q(".08")/(24*z**3*Q(".18")*Q(".44"))
cap=2*Q("4.094")*I
assert cap<Q(".043077")
h=4*Q(".46")/3
I0=((h-4*z)**4-(Q(".48")-4*z)**4)/(factorial(4)**2*z**3*Q(".24")*Q(".52"))
assert 2*Q("4.094")*I0<Q("1.50130")<demand
T0=Q("1.75")+(Q("3.56")+12*cap)/Q("2.5")
T1=Q("1.75")+12*cap/Q("2.5")
assert T0<Q("3.381") and T1<Q("1.957")
# finite pair-family fact: on five vertices 4 pairwise-intersecting
# edges necessarily form a star; on four vertices 3 such edges
# are star or triangle.
for n,k in [(5,4),(4,3)]:
    for es in combinations(list(combinations(range(n),2)),k):
        S=[set(e) for e in es]
        if any(not a&b for a,b in combinations(S,2)):continue
        if n==5: assert set.intersection(*S)
        else: assert set.intersection(*S) or len(set.union(*S))==3
print("necessary c4 >=",float(demand))
print("sharp broad profile capacity <=",float(cap),"coarse sibling",float(2*Q("4.094")*I0))
print("necessary total amplitude <=",float(T0),"if D_Y>=0 <=",float(T1))
