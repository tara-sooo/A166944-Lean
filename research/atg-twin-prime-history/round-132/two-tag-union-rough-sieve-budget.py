"""Exact conservative constants for the same R124 short-score union deletion.

Dickman: u*rho(u)=int_{u-1}^u rho(t)dt and monotonicity.  The grid
stores integer upper numerators at scale 10^60, using upper rectangles
and upward rounding at every step.  No numerical differential solver.
"""
from fractions import Fraction as Q
from math import factorial
N=1000; DEN=10**60
R=[DEN]*(N+1); window=N*DEN
for i in range(N+1,100001):
    a=(window+i-1)//i
    R.append(a)
    window+=a-R[i-N]
def rho(t):
    if t>=100:return Q(1,factorial(100))
    assert t>=0
    return Q(R[(t*N).__floor__()],DEN)
def gap(s):return 4*rho(s-1)/s
def caps(z,B,pin=False):
    def M(j):
        base=Q(B**j,factorial(j))
        if not pin:return base
        return 2*base+(Q(B**(j-1),factorial(j-1)) if j else 0)
    def T(j):
        assert j in (2,3)
        base=Q(B**(j-1),factorial(j-1))
        return Q(3,20)*(base if not pin else 2*base+Q(B**(j-2),factorial(j-2)))
    dl=Q('.48')/z;du=Q('.03')/z
    low=dl*(M(0)+M(1)+4*M(2)+30*M(3))
    high=Q('.01')*M(1)*dl+du*(T(2)+6*T(3))
    lowmain=M(1)+4*M(2)+30*M(3)
    highmain=T(2)+6*T(3)
    # T1 integral tail at A>=100: rho(A+j)<=1/(100+j)!.
    # Bound total after subtracting the common constant, or singleton
    # difference, by 6/factorial(100). T2 is <=.01*M(1)*rho(100).
    tm=(6+Q('.01')*M(1))*rho(100)
    return low,high,lowmain,highmain,tm
def no_pin(z,B):
    a,b,c,d,tm=caps(z,B)
    return 4/z*(a*gap(Q('.0199')/z)+b*gap(Q('.0099')/z)
               +c*rho(Q('.02')/z)+d*rho(Q('.01')/z)+tm)
delta=Q(1,3650);h=Q('.001')
# Upper rectangle in t, with dt/t <= (r-l)/l; for fixed strip, use
# the right endpoint for the extra pin's height in all capacity bounds.
a=delta;count=0
low_gap=high_gap=low_main=high_main=mass=Q(0)
while a<h:
    b=min(a+Q(1,1000000),h)
    w=(b-a)/a
    mass+=w
    low_gap+=w*gap((Q('.0199')-b)/h)
    high_gap+=w*gap((Q('.0099')-b)/h)
    low_main+=w*rho((Q('.02')-b)/h)
    high_main+=w*rho((Q('.01')-b)/h)
    count+=1;a=b
assert mass<Q('1.3')
a,b,c,d,tm=caps(h,7,True)
single=4/h*(a*low_gap+b*high_gap+c*low_main+d*high_main+tm*mass)
d0=no_pin(delta,9); h0=no_pin(h,7)
total=d0+h0+single
assert d0<Q('1e-40') and h0<Q('.001725') and single<Q('.049979')
assert total<Q('.052')
def outward(v,n=12):return Q((v.numerator*10**n+v.denominator-1)//v.denominator,10**n)
print('strips',count,'harmonic mass upper',float(outward(mass)))
print('single-pin caps',a,b,c,d)
print('no pin delta',float(d0),'no pin h',float(outward(h0)))
print('all singletons',float(outward(single)),'total',float(outward(total)))
print('normalized ledger allowance', '.052')

for z,cap in [(Q('.0011'),Q('.035')),(Q('.0012'),Q('.387'))]:
    v=no_pin(z,7)
    assert v+d0<cap
    print('no-pin threshold',z,'error upper',float(outward(v+d0)))
assert no_pin(Q('.0013'),7)>Q('2.7')
