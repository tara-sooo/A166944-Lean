"""R124 original pin strip budget, restricted to t>.001, and R123/R124
Fourier absolute degree tails recalculated at this genuine rough threshold.
All logs are power-series rational bounds; no floating value enters a check.
"""
from fractions import Fraction as Q
from math import factorial
def up(v,n=15):
    return Q((v.numerator*10**n+v.denominator-1)//v.denominator,10**n)
def low(v,n=15):return -up(-v,n)
def log_bounds(x,N=64):
    assert 1<=x<=2
    t=(x-1)/(x+1)
    lo=2*sum((t**(2*j+1)/Q(2*j+1) for j in range(N)),Q(0))
    hi=lo+2*t**(2*N+1)/((2*N+1)*(1-t*t))
    return lo,hi
def log_q(x,N=64):
    assert x>=1
    k=0
    while x>2:
        x/=2;k+=1
    l,h=log_bounds(x,N);l2,h2=log_bounds(Q(2),N)
    return l+k*l2,h+k*h2
def pos(x):return max(Q(0),x)
def strip(l,h,z):
    half=Q('.5');u=Q('.48')
    f=2*Q('.72391')/(half-l)*low(log_q((half-h)/z-1)[0])
    first=min(h,Q('.04'));a=u-h
    two=first/2*(1/a+1/(a+first))+pos(h-Q('.04'))/(2*(1-u-h)*u)
    C,c=u-l-2*z,u-h-2*z;U,w=1-l-4*z,1-h-4*z
    assert c>0 and w>0 and 2*C<U and 2*c<w
    e3=c*(2*(1-h-3*z)/3-5*C/12);top3=((u-l)/2)**2*(1-u)
    gain3=z*e3/top3
    three=C*C/(4*z*z*(1-h-2*z))*(1-gain3)
    gain4=z*z*Q(3,10)*w*w/((1-l)/4)**4
    den=144*z**3*(1-h-3*z)
    four=U**3/den*(1-gain4)
    gain5=z**3*pos(1-h-5*z)**2/3/((1-l)/5)**5
    five=pos(1-l-5*z)**4/(2880*z**4*w)*(1-gain5)
    b=Q('2.5') if l<Q('.04') else Q('2.01')
    gain_wedge=z*z*c*(w-Q(4,5)*C)/((1-l)/4)**4
    assert all(0<=r<1 for r in (gain3,gain4,gain5,gain_wedge))
    star=pos(3*C-U);wedge=24*C**3*(1-gain_wedge)
    triple=6*C**3+2*star**3;late=16*pos(Q('.54')-3*z)**3
    adverse5=(b*wedge+(8-3*b)*triple+late)/den
    return [f]+[Q('4.094')*q for q in [two,three,four,five,adverse5,60*five]]
def pin(p0):
    p=p0;n=0;tot=[Q(0)]*7
    for i,z in enumerate([Q(j,1000) for j in (195,190,185,185,180,175,170,170)],1):
        end=Q(i,100)
        while p<end:
            q=min(end,p+Q(1,4000));vals=strip(p,q,z)
            l,h=log_q(q/p);l=low(l);h=up(h)
            scaled=[low(2*l*vals[0])]+[up(2*h*v) for v in vals[1:]]
            tot=[a+b for a,b in zip(tot,scaled)]
            n+=1;p=q
    return n,tot[0]-sum(tot[1:])
# Verify original calibration, and re-run strictly restricted h.
n,old=pin(Q(1,3650));assert n==319 and old>Q('5.147008648520')
n,net=pin(Q('.001'));assert n==316 and net>Q('3.78485')
# New e^(-5t) mass bound from standard expansion E1(a)=-gamma-log a
# -sum_{k>=1}(-a)^k/(k*k!), with a=.005; alternating bound <=a.
gamma_lower=sum((Q(1,i) for i in range(1,1001)),Q(0))-log_q(Q(1001))[1]
assert gamma_lower>Q('.576')
Nmass=Q('4.728')
assert log_q(Q(200))[1]-Q('.576')+Q('.005')<Nmass
eta=Q(1,1540000000);w0=Q('.01');z=Q('.001');z0=Q('.01')
B=4*(Nmass+Q(1,2))/Q('3.14')
assert B<2*Nmass and z0/(5*z)==2
# integral width from z0 to infinity after smoothing <=log(2z/(eta z0))+1
assert log_q(2*z/(eta*z0))[1]+1<21
def D(n):
    return Q(2)*Q('4.11')*149/factorial(n)*((Q(2**n,n)+21*B**n)/Q('3.14')
                +eta*n/w0*(2*Nmass)**(n-1))
table={i:D(i) for i in range(25,61)}
def T(k):return sum(table[n] for n in range(k,60))+table[60]/(1-2*Nmass/60)
def tail(J):
    h=Nmass
    return (2*T(J)+2*h*T(J-1)+5*(h*T(J-1)+h*h*T(J-2))
       +36*(h*h/2*T(J-2)+h**3/3*T(J-3)))
t=tail(37)
assert t<Q('.00049')
assert Q('.001725')+t+Q('2e-17')<Q('.00222')
print('original pin lower',float(low(old,12)))
print('retained pin strips',n,'lower',float(low(net,12)))
for J in (35,36,37,38,39):
    print('absolute tail degree >',J,float(up(tail(J),12)))
print('R comparison degree 37',float(up(Q('.001725')+t+Q('2e-17'),12)))
