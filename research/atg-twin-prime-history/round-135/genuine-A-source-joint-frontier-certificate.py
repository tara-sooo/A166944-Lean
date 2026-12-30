"""Actual semiprime-parent joint lower: directed rational arithmetic."""
from fractions import Fraction as Q
from math import factorial
def lo_log(x,n=40):
    assert x>=1
    t=(x-1)/(x+1)
    return 2*sum((t**(2*j+1)/Q(2*j+1) for j in range(n)),Q(0))
def hi_log(x,n=40):
    t=(x-1)/(x+1)
    return lo_log(x,n)+2*t**(2*n+1)/((2*n+1)*(1-t*t))
def up(v,d=10**12):return Q((v.numerator*d+v.denominator-1)//v.denominator,d)
def down(v,d=10**12):return -up(-v,d)
def ceil(v):return -((-v.numerator)//v.denominator)

B=Q('.5709');Bs=Q('.5999');u=Q('.19')
assert 2<B/u<4 and 5*u<1<6*u
lower=down(2/B*lo_log(B/u-1))
N=1280;dw=(1-3*u)/N;I3=Q(0)
for j in range(N):
    l=u+j*dw;h=l+dw
    I3+=up(dw*hi_log((1-u-l)/u)/(3*min(l*(1-l),h*(1-h))))
Is=I3+sum(((1-k*u)**(k-1)/(factorial(k)*factorial(k-1)*u**(k-1)*(1-(k-1)*u)) for k in (4,5)),Q(0))
U=up(2*Is/Bs)

# Exact ratio F(s)/(2 e^gamma/s)=1+ integral_2^(s-1) log(v-1)/v.
# The common grid upper integral extends the endpoint to the next grid value.
Nf=2048;dv=Q(2,Nf);F=[Q(1)]
for i in range(Nf):
    l=2+i*dv;h=l+dv
    F.append(F[-1]+up(dv*hi_log(h-1)/l))
cuts=[Q(i,1000) for i in range(120,481)]
raw=[]
for g in cuts:
    s=Bs/min(g,Bs/2)
    assert 2<=s<5
    i=max(0,ceil((s-3)/dv))
    ratio=F[i]
    raw.append(max(Q(0),down(lo_log((1-g)/g)*lower-U*ratio)))
env=raw[:]
for i in range(len(env)-2,-1,-1):env[i]=max(env[i],env[i+1])
assert all(env[i]>=env[i+1] for i in range(len(env)-1))
K=2*(cuts[0]*env[0]+sum((cuts[i]-cuts[i-1])*env[i] for i in range(1,len(cuts)))+Q('.52')*env[-1])
# R135 Choice II conservative lower; may independently replace by R134 .561704831958.
a_hi=hi_log(Q(33,16));a_lo=lo_log(Q(33,16));S0=Q('.583974674154')
assert 1-a_hi-u>0
D0=u*K+(1-a_hi-u)*S0
Dt=2*a_hi+Q(2,3)*(1-a_hi-u)
D0class=u*K+(1-a_hi-u)*Q('.561704831958')
assert K>Q('1.13') and D0>Q('.265') and D0class>Q('.263')
print('u',str(u),'rough lower',float(lower),'high-degree normalized upper',float(U))
print('K joint lower',float(down(K)))
print('D lower intercept with R134 S',float(down(D0class)))
print('D lower intercept with R135 S',float(down(D0)), 'twin debit',float(up(Dt)))
print('conditional lower T for U_D=.26',float(down((D0-Q('.26'))/Dt,10**9)))
# Combine with original upper requiring actual QAA,E. These constraints may still admit T=0:
# S=1.15, QAA=0, G=.4 and E=0 meets them, so do not assert an actual twin lower.
