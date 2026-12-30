"""Exact rational constants and finite checks for the R126 two-pin analysis.
No oracle or prime-distribution calculation is used here."""
from fractions import Fraction as F
from itertools import combinations
from math import prod

def bounds(q, n=210):
    assert q>=1
    t=(q-1)/(q+1)
    a=2*sum((t**(2*k+1)/(2*k+1) for k in range(n)), F(0))
    return a, a + 2*t**(2*n+1)/((2*n+1)*(1-t*t))

z,z0=F('.238'),F('.245')
a,_=bounds(F(33,16)); c=F(25,7)*bounds(F(9,7))[0]
h_lo,h_hi=bounds(F(73,4)); h1,h2=h_lo**2,h_hi**2
unit=c*(1+F(5,2)*a)-F(5,2)*F('4.094')*F(20,153)
core=unit*h1
e3=(z0-z)*bounds((1-2*z)/z)[1]/(z*(1-F('.01')-z0))
e4=(1-4*z)**3/(144*z**3*(1-F('.01')-3*z))
debit5=F('4.094')*5*e3*h2; debit6=F('4.094')*161*e4*h2
net=core-debit5-debit6
tiny=unit*bounds(F(7,20000)*3650)[0]**2
assert core>F('9.98630') and net>F('3.45957') and debit5+debit6<F('6.527')
assert tiny>F('.071')
# Under-approximations to lower bounds; floats are only for display.
print("unit, core", float(unit),float(core))
print("degree-5/6 maximum debit bounds",float(debit5), float(debit6))
print("larger domain net and small-pin subcore",float(net),float(tiny))

edges=list(combinations(range(4),2)); ok=0
for mask in range(64):
    es=[set(e) for i,e in enumerate(edges) if (mask>>i)&1]
    if any(not p&q for p,q in combinations(es,2)): continue
    deg=[sum(i in e for e in es) for i in range(4)]
    assert len(es)<=3 and sum(max(0,d-1) for d in deg)<=3
    ok+=1
print("intersecting graphs",ok)
# Direct physical divisor formulas applied to abstract log coordinates, not a
# claim that a real simultaneous prime pair exists at these exact coordinates.
coords=[50,60,23850,23880,23920,28240]; scale=100000
assert sum(coords)==scale
n=len(coords); I=range(n)
def mob_sum(rem, offset, cutoff):
    return sum((-1)**len(d) for j in range(len(rem)+1) for d in combinations(rem,j)
               if offset+sum(coords[k] for k in d)<=cutoff)
def rest(tags):
    return [i for i in I if i not in tags]
def vm(tags,cut):
    return mob_sum(rest(tags),sum(coords[i] for i in tags),cut)
# All m/ell have other primes, so high sum = minus the low sum.
B=-sum(coords[i]*mob_sum(rest([i]),0,48000) for i in I if coords[i]>1000)
ZA=sum(vm([i],48000)*scale for i in I if 3*coords[i]<=scale)
ZP=sum(vm([i],48000)*coords[i] for i in I
       if 3*coords[i]<=scale and coords[i]>1000 and scale-coords[i]>96000)
Y=[F(0),F(0)]; X=[0,0]
for tag in combinations(I,2):
    q=sum(coords[i] for i in tag)
    if q>48000: continue
    cut,a,p=(48000,F(5,2),1) if q<=20000 else ((48000,4,1) if q<=46000 else (49000,1,0))
    v=vm(tag,cut);Y[0]+=v*a;Y[1]+=v*p
for tag in combinations(I,3):
    i,j,k=tag;q=sum(coords[v] for v in tag)
    if coords[i]<=8000 and coords[j]>=19500: continue # exact pin table here: tiny i lies in its first strip
    if q<=46000: cut,a,p=48000,30,6
    elif q<=48000 and coords[j]>9500:cut,a,p=49000,6,F(3,2)
    else:continue
    v=vm(tag,cut);X[0]+=v*a;X[1]+=v*p
wp=(F(B-ZA,scale)-Y[0],F(-B-ZP,scale)-Y[1])
wpp=(wp[0]-X[0],wp[1]-X[1])
assert wp==(0,0) and wpp==(60,12), (B,ZA,ZP,Y,X,wp,wpp)
print("triangle cell W-prime and W-double-prime:",wp,wpp)
