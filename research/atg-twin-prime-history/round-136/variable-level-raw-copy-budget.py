"""R136 outward rational bound for actual raw-B small-union and hybrid copy.
No signed high-factor assertion is calculated.
"""
from fractions import Fraction as Q
from math import factorial
N=1000;DEN=10**60;R=[DEN]*(N+1);window=N*DEN
for i in range(N+1,100001):
    a=(window+i-1)//i
    R.append(a)
    window+=a-R[i-N]
def rho(t):
    if t>=100:return Q(1,factorial(100))
    assert t>=0
    return Q(R[(t*N).__floor__()],DEN)
def gap(s):
    assert s>=1
    return 4*rho(s-1)/s
u=Q('.48');v=Q('.01');B=Q('.4999');step=Q(1,100000);scale=10**40
def upn(v):
    return (v.numerator*scale+v.denominator-1)//v.denominator
def integ(a,h,cap,fn):
    z=0;i=Q(0)
    while i<cap:
        # For s>=101 the same factorial bound for rho applies to the whole tail.
        j=min(i+step,cap) if (a+i)/h<101 else cap
        z+=upn((j-i)*fn(j)*gap((a+i)/h))
        i=j
    return Q(z,scale)
def cost(h):
    assert 0<h<v and (B-u-v)/h>1
    a=gap(B/h)+integ(B-u,h,u-h,lambda j:Q(1))/h
    b=(v-h)*gap((B-v)/h)+integ(B-u-v,h,u+v-2*h,lambda j:min(v,j))/h
    return 4/h*(a+b),4/h*a,4/h*b
def outward(v,n=12):
    return Q((v.numerator*10**n+v.denominator-1)//v.denominator,10**n)
delta=Q(1,3650)
assert cost(delta)[0]<Q('1e-28')
for h,cap in [(Q('.001'),Q('1.825e-10')),
              (Q('.0015'),Q('.000016072')),
              (Q('.002'),Q('.002337306')),
              (Q('.0025'),Q('.034369199')),
              (Q('.003'),Q('.189390624')),
              (Q('.0035'),Q('.740297136'))]:
    E,T1,T2=cost(h)
    assert E<cap
    print('h',str(h),'raw outward budget',str(outward(E,15)),float(E),
          'T1',float(T1),'T2',float(T2))
# Import the independently certified C* limit from R134; conservative lower.
Dstar=Q('.79944')
delta_debit=Q('1e-26') # includes original raw low-prime/squareful comparison and principal tails
h=Q('.0015');E=cost(h)[0]+delta_debit
assert E<Q('.00001608')
assert Dstar-E>Q('.79942')
assert E/Q('.89')<Q('.00002')
assert E/Q('1.44')<Q('.00002')
assert Dstar-cost(Q('.003'))[0]-delta_debit>Q('.61004')
# Source-specific prefactors for both orientations, R132 EulerGamma>.576,
# 2 exp(-EulerGamma)<1.13, a<.724 => 2 exp(-EulerGamma)*a<.819.
assert sum((Q('.576')**k/factorial(k) for k in range(7)))>2/Q('1.13')
assert Q('1.13')*Q('.724')<Q('.819')
E3=cost(Q('.003'))[0]
EP=Q('1.13')/4*E3+delta_debit
EA=Q('.819')/4*E3+delta_debit
assert EP<Q('.05351') and EA<Q('.0388')
assert EA+Q('.724')*EP<Q('.0776')
assert Dstar-EA-Q('.724')*EP>Q('.72184')
# a>.72391 (R132 exact bounds). Complement source signs stay positive.
assert 4*Q('.72391')-2-EP>Q('.84')
assert 2*Q('.72391')-EA>Q('1.40')
assert EP/Q('.84')<Q('.064') and EA/Q('1.40')<Q('.028')
assert Q('1.5026')-Q('.064')*Q('5.905459')/2>Q('.89719')
print('h=.0015 raw discrepancy <',float(outward(E,12)))
print('h=.003 hybrid D lower > .61004 H')

print('h=.003 individual budgets',float(outward(EP,12)),float(outward(EA,12)),'D < .0776', 'hybrid D > .72184, exact calibration compatible')
