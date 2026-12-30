from fractions import Fraction as F
def q(v): return F(str(v))
def lo_log(v,n=40):
    assert v>=1
    u=(v-1)/(v+1)
    return 2*sum((u**(2*j+1)/F(2*j+1) for j in range(n)),F(0))
def hi_log(v,n=40):
    u=(v-1)/(v+1)
    return lo_log(v,n)+2*u**(2*n+1)/((2*n+1)*(1-u*u))
def up(v,d=10**12): return F(-((-v.numerator*d)//v.denominator),d)
def down(v,d=10**12): return F(v.numerator*d//v.denominator,d)
def g(a): return (a/(q(3.48)*a+q(.13)))**2 if a<q(.25) else a*a
B=q(.5709)
def c_classical(a,N=640):
    width=(1-3*a)/N; I3=F(0)
    for j in range(N):
        l=a+j*width;h=l+width
        I3+=up(width*hi_log((1-a-l)/a)/(3*min(l*(1-l), h*(1-h))))
    I4=max(0,1-4*a)**3/(144*a**3*(1-3*a)) if a<q(.25) else F(0)
    return down(2/B*(lo_log(B/a-1)-I3-I4))
S=g(q(.125))*q(.89719);prev=q(.125)
first=g(prev); a=2*first; maxextra=F(1,9)-a; allocated=F(0); strong=a*q(.89719)
for a in map(q,[.20,.21,.22,.23,.24,.25,.26,.27]):
    a0=a
    c=c_classical(a) if a!=q(.25) else q(.35876)
    assert c>0
    S+=(g(a)-g(prev))*c; prev=a
    add=max(F(0),min(maxextra,g(a)-first)-allocated); allocated+=add; strong+=add*c
    print("least-height, Chen lower, running lower per orientation:",round(float(a),5),round(float(c),9),round(float(S),9))
beta=2*(1-lo_log(F(33,16)))
y0=q(2.827955432497); y1=q(2.810508)
S2=g(q(.125))*q(.89719)+(g(q(.25))-g(q(.125)))*q(.35876)
print("two thresholds, original response:",float(beta+y0-2*S2))
print("two thresholds, completed response:",float(beta+y1-2*S2))
print("all thresholds, completed response:",float(beta+y1-2*S))
print("coefficient on N2/M:",float(2*(1-g(prev))))
assert beta+y0-2*S2 <q(3.282565)
assert beta+y1-2*S2 <q(3.265118)
assert beta+y1-2*S <q(3.255)
assert allocated==maxextra
s6=q(2.797930)
print("weighted + nested intervals: lower without actual twins",float(strong))
print("new global bound with one-square completion",float(beta+y1-2*strong))
print("with six lengths",float(beta+s6-2*strong))
print("original-response level with intervals and weighted Chen",float(beta+y0-2*strong))
assert beta+y1-2*strong <q(3.174)
assert beta+s6-2*strong <q(3.162)
assert strong>q(.09639317)
assert beta+s6-2*strong<q(3.157306)
assert beta+y0-2*strong<q(3.187332)
