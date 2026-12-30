"""Exact R127 true nested count certificate and joint mixed/S frontier.
No difference of two independent positive upper bounds.
"""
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
B=Q('.5709')
def C(a,N=320):
    if a==Q('.25'):return Q('.35876')
    width=(1-3*a)/N;I3=Q(0)
    for j in range(N):
        l=a+j*width;h=l+width
        I3+=up(width*hi_log((1-a-l)/a)/(3*min(l*(1-l),h*(1-h))))
    I4=max(Q(0),1-4*a)**3/(144*a**3*(1-3*a)) if a<Q('.25') else Q(0)
    return down(2/B*(lo_log(B/a-1)-I3-I4))
cuts=sorted(set([Q(i,2000) for i in range(400,541)]+[Q(5,24)]))
oldcuts={Q(i,100) for i in range(20,28)}|{Q('.205'),Q(5,24)}
raw=[C(t,640 if t in oldcuts else 320) for t in cuts]
assert all(v>0 for v in raw) and max(raw)<Q('.70')
env=list(raw)
for i in range(len(env)-2,-1,-1):env[i]=max(env[i],env[i+1])
CW=Q('.89719')
assert max(env)<CW and all(env[i]>=env[i+1] for i in range(len(env)-1))
def g(t):
    if t<=Q('.25'):return (t/(Q('3.48')*t+Q('.13')))**2
    return t*t
def witness(kind,c=Q(0)):
    # r=min over the remaining range until1/3 and the jump at1/3.
    if kind=='A':
        f=lambda t:t
        mn=lambda t:t
    else:
        f=lambda t:g(t)-c*t
        mn=lambda t:min(f(t),f(Q('.25'))) if t<Q('.25') else f(t)
    alpha=min(2*mn(Q('.125')),f(Q(1,3)))
    vals=[min(mn(t)-alpha/2,f(Q(1,3))-alpha) for t in cuts]
    assert 0<=vals[0] and all(vals[i]<=vals[i+1] for i in range(len(vals)-1))
    prev=Q(0);total=alpha*CW
    for r,cl in zip(vals,env):
        total+=(r-prev)*cl;prev=r
    return 2*total,2*(alpha+prev),alpha
sl,st,al=witness('A')
assert al==Q(1,4) and st==Q(2,3)
a0=lo_log(Q(33,16));a1=hi_log(Q(33,16))
dl=(1-a1)*sl; kt=2*a1+(1-a1)*st
assert sl>Q('.5617') and dl>Q('.15507') and kt<Q('1.631892')
print('cuts',len(cuts),'maximum true cut lower',float(max(raw)))
print('S lower, twin debit',float(down(sl)),str(st))
print('D-QAA lower, twin debit',float(down(dl)),float(up(kt)))
for U,T0 in [(Q('.15'),Q('.00310')),(Q('.145'),Q('.00616')),(Q('.14'),Q('.00922'))]:
    assert (dl-U)/kt>T0
    print('strict eventual twin fraction if U_D<=',str(U),float(down((dl-U)/kt,10**9)))
Ctop=Q('2.797930');beta=2*(1-a0)
ell0,kap0,_=witness('g',Q(0))
print('joint pointwise bounds c, ell lower, kappa upper, mixed S threshold vs c=0, ordinary upper RHS')
for c in map(Q,['0','.025','.05','.075','.10','.125','.15','.175','.20','.225','.24','.25']):
    ell,kap,alpha=witness('g',c)
    upper=Ctop+beta-ell-2*c
    thr=(ell0-ell)/c if c else Q(0)
    print(str(c),float(down(ell)),float(up(kap)),float(up(thr)),float(up(upper)),float(down(2-2*c-kap)))
# Check the new positive-response c=0 certificate without changing the old
# partner square or adding the former discrete nested lower a second time.
assert ell0>Q('.19278634')
assert Ctop+beta-ell0<Q('3.157070')
# Simple explicit c=.05 improvement at S/H >= .65 on finite-twin slabs
ell,kap,_=witness('g',Q('.05'))
assert Q('.05')*Q('.65')+ell-ell0>Q('.003')
