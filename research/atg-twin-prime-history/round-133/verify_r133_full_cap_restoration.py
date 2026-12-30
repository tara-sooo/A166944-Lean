from fractions import Fraction as F
from math import isqrt
q=lambda s:F(str(s))
def loglo(x,n=40):
 t=(x-1)/(x+1)
 assert 0<=t<1
 return 2*sum((t**(2*k+1)/(2*k+1) for k in range(n)),F(0))
def loghi(x,n=80):
 t=(x-1)/(x+1)
 return loglo(x,n)+2*t**(2*n+1)/((2*n+1)*(1-t*t))
# actual increment bounds and complete scalar capacities
e=q(.06966)
assert -(q(4)/11+q(.16))*e> -q(.03648)
assert 2*e==q(.13932) and 9*e==q(.62694)
assert q(13)/3*e==q(.30186) and q(4)/3*e==q(.09288)
a_nb=loglo(F(99,52))
assert a_nb>q(.64)
I1=4*q(.04)/12/(q(.48)*q(.52)**2)
I2=q(.05)**2/(2*q(.31)**2*q(.48))
I3=q(.05)**2/(2*q(.15)**2*q(.8))
assert 8*q(.64)*I1>q(.525)
assert 8*q(.64)*I2>q(.10194)
assert 4*q(.30)*I1>q(.123)
assert 4*q(.30)*I2>q(.01632)
assert 16*q(.64)*I3>q(.710)>q(.30186)
bpos=q(.03648)+q(.26)*q(.525)+q(.5)*q(.10194)
bneg=q(.09288)+q(.26)*q(.123)+q(.5)*q(.01632)
assert bpos<q(.225)
assert bneg<q(.134)<2*loglo(F(52,48))
assert q(.09288)<q(.134)
# same-cell entire covariance for the amended odd closure profiles
assert loghi(q(3))<q(1.09861229)
bins=[(F(i,100),F(i+1,100)) for i in range(1,25)]+[(F(1,4),F(1,4))]
mass=[]
for a,b in bins[:-1]:
 m=(b-a)*(1/(1-a)+1/(1-b))
 l=min(a,q(.079));r=min(b,q(.079))
 m+=q(.712)*(r-l)*(1/(q(.5)-l)+1/(q(.5)-r))
 m-=2*(r-l)/(1-l)
 assert m>0
 mass.append(m)
mass.append(q(1.09861229)/2+q(.225)/4)
def sqrt_up(x):
 den=100000
 z=isqrt(x.numerator*den**2//x.denominator)
 if F(z*z,den**2)<x:z+=1
 return F(z,den)
def k(i,j):
 if i==j:return F(1)
 if i>j:i,j=j,i
 return min(F(1),sqrt_up(bins[i][1]/bins[j][0]))
f=[410,496,563,619,666,706,741,773,800,825,848,869,888,906,922,936,949,961,971,980,989,996,1002,1007,1000]
rows=[sum(k(i,j)*mass[j]*f[j] for j in range(len(f)))/f[i] for i in range(len(f))]
assert max(rows)<q(.982)
assert q(.903)+(q(.30)+q(.037))/4<q(.988)
assert q(.5)+q(.712)*2*q(.07)/q(.42)<q(.738)
assert q(.225)/(4*q(.005))/(q(.485)*q(.51))<46
assert 9+46+60<2/(q(.5)*q(.015))
# named family credits
a_after=q(.72391)-q(.067)
assert 16*a_after*loglo(q(.01)/F(1,3650))*loglo(q(.35)/q(.20))/q(.8)>26
assert 5*a_after*loglo(q(.005)/F(1,3650))**2>27
# exact 990 outer-strip selection, same as original R126
def data(b):
 z=q(.212);C=q(.48)-2*z;U=1-b-4*z
 D3=z*z*(1-b-2*z);D4=z**3*(1-b-3*z)
 ref=(10*q(.72391)+4)*loglo((q(.5)-b)/z-1,20)
 E2=(q(.02)+b)/((q(.46)-b)*(q(.52)-b))
 E3=C*C/(4*D3);EF=C**3/(6*D4);ET=(C**3/24+max(3*C-U,0)**3/72)/D4
 credit=ref-q(4.094)*(q(2.5)*(E2+E3)+5*EF+q(47.5)*ET)
 return credit,EF,ET
end=[F(1,3650)]
while end[-1]<q(.0096):end.append(min(q(.0096),end[-1]+q(.0001)))
outer=F(0);cnt=0
for i in range(1,len(end)):
 for j in range(i,len(end)):
  b=end[i]+end[j]
  if b>q(.0099) or end[j-1]<=q(.005):continue
  v,EF,ET=data(b)
  if v<=0:continue
  coef=5*a_after-2*(EF+9*ET)
  assert coef>0
  wt=loglo(end[i]/end[i-1],20)*loglo(end[j]/end[j-1],20)*(1 if i==j else 2)
  outer+=coef*wt;cnt+=1
assert cnt==990 and outer>q(8.67)
print("raw adjustment bounds",float(-bneg),float(bpos))
print("common-cell odd closure continuum norm",float(max(rows)))
print("ordinary cell integrals lower",float(I1),float(I2),float(I3))
print("outer retained strips, negative model lower",cnt,float(outer))
