"""R138 explicit new u,v,h geometry; exact rational outward constants."""
from fractions import Fraction as Q
from math import factorial
def lo_log(x,n=40):
    assert x>=1
    t=(x-1)/(x+1)
    return 2*sum((t**(2*j+1)/Q(2*j+1) for j in range(n)),Q(0))
def hi_log(x,n=40):
    t=(x-1)/(x+1)
    return lo_log(x,n)+2*t**(2*n+1)/((2*n+1)*(1-t*t))
def down(v,d=10**12):
    return Q(v.numerator*d//v.denominator,d)
def up(v,d=10**12):
    return -down(-v,d)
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
u=Q('.38');v=Q('.025');h=Q('.020');B=Q('.4999')
assert h<v and u+v<B and Q('1')<(B-u-v)/h
assert v<Q('.12') and Q(1,3)<u<Q('.48')
a0=lo_log((1-v)/u);a1=hi_log((1-v)/u)
assert Q('.94')<a0<a1<Q('.943')
assert 0<1-a1<1-a0<Q('.19')
step=Q(1,100000);scale=10**40
def upn(v):
    return (v.numerator*scale+v.denominator-1)//v.denominator
def integ(a,cap,fn):
    z=0;i=Q(0)
    while i<cap:
        j=min(i+step,cap) if (a+i)/h<101 else cap
        z+=upn((j-i)*fn(j)*gap((a+i)/h))
        i=j
    return Q(z,scale)
J1=gap(B/h)+integ(B-u,u-h,lambda j:Q(1))/h
J2=(v-h)*gap((B-v)/h)+integ(B-u-v,u+v-2*h,lambda j:min(v-h,j))/h
E=4/h*(J1+J2)
# Principal T1 to z e^gamma and T2 tails: rho(u/h)<=1/19!, integral tail <=2/19!
assert u/h==19
principal=(4/h)*(Q(1)+2*h+v)/factorial(19)
assert principal<Q('2e-15')
assert sum(Q('.576')**k/factorial(k) for k in range(7))>2/Q('1.13')
EP=Q('1.13')/h*(J1+J2)+principal
EA=Q('1.13')*a1/h*(J1+J2)+principal
ED=EA+a1*EP
assert ED<Q('.010')
S0=Q('.583974674154');K=Q('1.137348756557')
low_D=(1-a1)*K;debit_D=2*a1
low_high_D=low_D-ED
low_high_contrast=(1-a1)*S0-ED
debit_contrast=2*a1+Q(2,3)*(1-a1)
assert low_high_D>Q('.055') and low_high_contrast>Q('.023')
assert (low_high_D-Q('.05'))/debit_D>Q('.0025')
assert (low_high_contrast-Q('.02'))/debit_contrast>Q('.0015')
# Existing matched-block opposite parity countermodel, new A' ordinary mean a'
Dstarlo=4*a1*(1-a1) # decreasing for a>1/2
assert Dstarlo-ED>Q('.207')
assert EP<Q('.006') and EA<Q('.006')
print('u,v,h',u,v,h,'a bounds',float(down(a0)),float(up(a1)))
print('common gap budget',float(up(E)), 'P',float(up(EP)), 'A',float(up(EA)), 'D',float(up(ED)))
print('D lower, twin debit',float(down(low_D)),float(up(debit_D)))
print('higher rough D lower',float(down(low_high_D)))
print('higher rough contrast lower, twin debit',float(down(low_high_contrast)),float(up(debit_contrast)))
print('conditional T for new higher raw D upper .05',float(down((low_high_D-Q('.05'))/debit_D,10**9)))
print('conditional T for new higher raw contrast upper .02',float(down((low_high_contrast-Q('.02'))/debit_contrast,10**9)))
print('old parity model new high-rough D lower',float(down(Dstarlo-ED)))
