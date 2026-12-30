"""Fixed known-factor certificates: no search for unknown factors."""
from fractions import Fraction as Q
from itertools import combinations
from math import prod, isqrt

def isprime(p):
    if p<2: return False
    if p%2==0: return p==2
    return all(p%d for d in range(3,isqrt(p)+1,2))

x=1<<44
cuts=[195,190,185,185,180,175,170,170]
def le(p,c):
    return p**c.denominator<=x**c.numerator

def member(ps,le):
    for i,z in enumerate(cuts,1):
        if le(ps[0],Q(i,100)):
            return not le(ps[1],Q(z,1000))
    return False

def coeff(ps,mul,le):
    j=len(ps)
    total=mul(ps)
    D=Q('.48')
    def subset_sum(others,pin,cap,wanted):
        return sum((-1)**k for k in range(len(others)+1)
                   for sub in combinations(others,k)
                   if le(mul([pin]+list(sub)),cap)==wanted)
    # Identity element differs between integer products and log sums.
    raw=[];az=[]
    for q in ps:
        other=[p for p in ps if p!=q]
        high=sum((-1)**k for k in range(j)
                 for sub in combinations(other,k)
                 if not le(mul(sub),D))
        low=subset_sum(other,q,D,True)
        raw.append(high if not le(q,Q('.01')) else 0)
        az.append(low if le(q,Q(1,3)) else 0)
    if j<3 or not le(ps[-1],Q('.52')): raw=[0]*j
    ya2=0
    for pair in combinations(ps,2):
        p=mul(pair)
        if le(p,Q('.46')):
            weight=5 if le(p,Q('.20')) else 8;cap=D
        elif le(p,D):
            weight=2;cap=Q('.49')
        else: continue
        ya2+=weight*subset_sum([q for q in ps if q not in pair],p,cap,True)
    ta=0
    for triple in combinations(ps,3):
        T=mul(triple)
        if not le(T,D) or member(triple,le):continue
        if le(T,Q('.46')): weight=30;cap=D
        elif not le(triple[1],Q('.095')): weight=6;cap=Q('.49')
        else:continue
        ta+=weight*subset_sum([q for q in ps if q not in triple],T,cap,True)
    return raw,az,ya2,ta

def exact_sign(ps,cs,e):
    pos=prod(p**c for p,c in zip(ps,cs) if c>0)*x**max(e,0)
    neg=prod(p**(-c) for p,c in zip(ps,cs) if c<0)*x**max(-e,0)
    return (pos>neg)-(pos<neg)

cases=[
    ([5,7,47,499,2417,8867],[3,5864061981949], 2,
     [52771,63804,126241,203702,255432,298050]),
    ([5,7,13,269,1471,97711],[3,5864061989999], 2,
     [52771,63804,84101,183442,239150,376732])
]
for i,(ps,ys,shift,rational) in enumerate(cases):
    m,y=prod(ps),prod(ys)
    assert y-m==shift and x//2<=m<=x and y<=x and m**100>x**99
    assert all(isprime(p) for p in ps+ys) and len(set(ps))==6
    assert not member(ps,le) and not le(ys[0],Q('.01')) and ps[0]**1000>x*ys[0]**1000
    assert (y-shift)%ps[0]==0 and (m+shift)%ys[-1]==0 and ps[0]*ys[-1]>x
    raw,az,ya2,ta=coeff(ps,prod,le)
    s=exact_sign(ps,[2*b for b in raw],-2*sum(az)-ya2)
    s2=exact_sign(ps,[2*b for b in raw],-2*sum(az)-ya2-2*ta)
    assert (s,s2)==((1,-1) if i==0 else (-1,1))
    print(m,y,raw,az,ya2,ta,s,s2)
    # Rational limiting log profiles with the same first two slots and
    # fixed opposite least log coordinate .036.  No assertion of actual
    # infinite arithmetic supply is made.
    p=[Q(a,10**6) for a in rational]
    assert sum(p)==1 and p[0]-Q('.036')>Q('.001')
    assert not member(p,lambda t,c:t<c)
    # All subset sums strictly avoid every cutoff used in the coefficient.
    levels=[Q('.01'),Q(1,3),Q('.48'),Q('.52'),Q('.20'),Q('.46'),Q('.49'),Q('.095')]
    for k in range(len(p)+1):
        for sub in combinations(p,k):
            assert sum(sub) not in levels
    # Strictly avoid pin table boundaries as well.
    assert all(t!=Q(j,100) for t in p for j in range(1,9))
    assert all(t!=Q(z,1000) for t in p for z in cuts)
    a,z,b,c=coeff(p,sum,lambda t,d:t<d)
    u=2*sum(t*i for t,i in zip(p,a))-2*sum(z)-b
    v=u-2*c
    assert a==raw and z==az and b==ya2 and c==ta
    assert (u>0)==(s>0) and (v>0)==(s2>0)
    print('rational log profile',rational,'2Wprime/(L A)',str(u),'2Wdouble/(L A)',str(v))
