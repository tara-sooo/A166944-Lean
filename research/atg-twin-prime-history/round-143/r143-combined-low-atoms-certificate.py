"""Exact finite checks for the degree-nine combined half filter.
No simultaneous prime count is computed numerically."""
from fractions import Fraction as Q
from math import comb

# F(z) = 61/2 z^5 - 101/2 z^7 + 21 z^9.
coeff={5:Q(61,2),7:-Q(101,2),9:Q(21)}
def F(z):return sum(a*z**k for k,a in coeff.items())
def D(u):return u*(12+Q(25,2)*u-Q(553,2)*u*u+189*u**3)
def D2(u):return 25-1659*u+2268*u*u
c0=Q(51,256)
assert F(Q(1))==1
assert sum(k*a for k,a in coeff.items())==-12
assert sum(k*(k-1)*a for k,a in coeff.items())==1
assert 12+Q(25,2)/4-Q(553,2)/16+Q(189,64)==Q(51,64)
assert -553+Q(1134,4)<0
assert max(D2(Q(7,64)),D2(Q(1,4)))<0
assert D(Q(7,64))>D(Q(1,4))==c0
assert min(D(Q(1,8)*Q(7,8)),D(Q(1,4)*Q(3,4)))>Q('1.10')
assert min(D(Q(1,8)*Q(7,8)),D(Q('.35')*Q('.65')))>Q('.627')
assert F(Q('.69'))+F(Q('.23'))<Q('1.773')
assert 1-Q('1.10')-1-Q('.627')+Q('1.773')-1 < -2*c0
assert F(Q('.53'))+F(Q('.38'))<1
assert F(Q('.5'))+F(Q('.25'))<1
# F increasing on [0,.69] follows from the quadratic factor of F'.
assert Q('.69')**2<Q(1,2)
assert -Q(707,2)+378*Q(1,2)<0
assert Q(305,2)-Q(707,2)*Q(1,2)+189*Q(1,2)**2>0

# W_AA(t b,b) / (t b^2), computed by exact binomial expansions.
# F(a,b) arguments are from alpha+beta*t*b+gamma*b.
poly={(0,0):Q(1)}
def add_F(sign,alpha,beta,gamma):
    for d,fc in coeff.items():
        for i in range(d+1):
            for j in range(d-i+1):
                term=sign*fc*comb(d,i)*comb(d-i,j)*alpha**(d-i-j)*beta**i*gamma**j
                ij=(i,i+j)
                poly[ij]=poly.get(ij,Q(0))+term
# W=1-F(a)-F(1-a)-F(b)-F(1-b)+F(1-a-b)+F(b-a)
for args in [(-1,0,1,0),(-1,1,-1,0),(-1,0,0,1),
             (-1,1,0,-1),(1,1,-1,-1),(1,0,-1,1)]:
    add_F(*args)
H={}
for (i,j),v in poly.items():
    if not v:continue
    assert i>=1 and j>=2
    H[i-1,j-2]=v
n=max(i for i,j in H);m=max(j for i,j in H)
assert (n,m)==(8,7)
def bernstein(lo,hi):
    # t in [0,1]; b=lo+(hi-lo)*v, v in [0,1].
    C=[[Q(0) for h in range(m+1)]for i in range(n+1)]
    for (i,j),v in H.items():
        for h in range(j+1):
            C[i][h]+=v*comb(j,h)*lo**(j-h)*(hi-lo)**h
    return [[sum(C[k][h]*Q(comb(i,k),comb(n,k))*Q(comb(j,h),comb(m,h))
                 for k in range(i+1)for h in range(j+1))
             for j in range(m+1)]for i in range(n+1)]
B1=max(map(max,bernstein(Q(0),Q(1,500))))
B2=max(map(max,bernstein(Q(1,500),Q(1,2))))
assert B1==1 and B2<0
print('Bernstein maxima small and outside corner:',B1,B2,float(B2))

# Source lower coefficient from the independently proved R135
# genuine-A-source-joint-frontier-certificate at gamma=.125.
# Recompute this single parameter from its exact prescribed mesh.
def lo_log(x,n=40):
    assert x>=1
    t=(x-1)/(x+1)
    return 2*sum((t**(2*j+1)/Q(2*j+1) for j in range(n)),Q(0))
def hi_log(x,n=40):
    t=(x-1)/(x+1)
    return lo_log(x,n)+2*t**(2*n+1)/((2*n+1)*(1-t*t))
def up(v,d=10**12):return Q((v.numerator*d+v.denominator-1)//v.denominator,d)
def down(v,d=10**12):return -up(-v,d)
from math import factorial
B=Q('.5709'); Bs=Q('.5999'); u=Q('.19'); g=Q('.125')
lower=down(2/B*lo_log(B/u-1)); I3=Q(0); N=1280;dw=(1-3*u)/N
for j in range(N):
    l=u+j*dw;h=l+dw
    I3+=up(dw*hi_log((1-u-l)/u)/(3*min(l*(1-l),h*(1-h))))
Is=I3+sum(((1-k*u)**(k-1)/(factorial(k)*factorial(k-1)*u**(k-1)*(1-(k-1)*u)) for k in (4,5)),Q(0))
U=up(2*Is/Bs)
s=Bs/min(g,Bs/2); Nf=2048; dv=Q(2,Nf)
i=max(0, -(-((s-3)/dv).numerator//((s-3)/dv).denominator))
ratio=Q(1)
for j in range(i):
    l=2+j*dv;h=l+dv
    ratio+=up(dv*hi_log(h-1)/l)
c_gamma=down(lo_log((1-g)/g)*lower-U*ratio)
assert c_gamma>=Q('2.43505912204')
wu=2*c0*c_gamma
chen=Q('1.79438')*c0
assert wu>Q('.97021886')
assert chen>Q('.35747414')
# Pi_2 >= 1-pi^2/24 > 7/12, and positive tiny-corner
# contribution <= .02*(x/L^2), so expense < .02*12/7 M.
cap=Q('.02')*12/7
assert wu-cap>Q('.9359')
print('Wu count per orientation',float(c_gamma))
print('Chen and Wu negative atom bounds',float(chen),float(wu))
print('full tiny-corner positive AA debit',float(cap))
print('global mixed+AA negative margin',float(wu-cap))
