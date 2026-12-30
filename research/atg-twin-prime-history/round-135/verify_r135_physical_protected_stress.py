from fractions import Fraction as Q
from math import isqrt
def lo(x,n=60):
 t=(x-1)/(x+1)
 assert 0<=t<1
 return 2*sum(t**(2*k+1)/(2*k+1) for k in range(n))
def hi(x,n=60):
 t=(x-1)/(x+1)
 return lo(x,n)+2*t**(2*n+1)/((2*n+1)*(1-t*t))
# actual pin strips, model and tiny-neutral capacity bounds
delta=Q(1,3650);point=delta;n=0;mk=Q(100)
for i,c in enumerate([195,190,185,185,180,175,170,170],1):
 end=Q(i,100);z=Q(c,1000)
 while point<end:
  nxt=min(end,point+Q(1,4000))
  k=2/(Q('.5')-point)*lo((Q('.5')-nxt)/z-1)
  mk=min(mk,k);point=nxt;n+=1
assert n==319 and mk>Q('1.68')
assert (Q('.57')+Q(1,6)/Q('4.7'))/Q('.17')<Q('3.57')
assert 2*hi(Q(7,6))<Q('.309')
pp=4*hi(Q('.08')/Q('.42')*Q('.495')/Q('.005'))-2*lo(Q('.08')/Q('.92')*Q('.995')/Q('.005'))
pn=(Q('3.57')-Q('1.68'))*hi(Q(16))
ln96=hi(Q(3))+5*hi(Q(2))
np0=Q(97,4)-ln96-ln96**3/6-Q('.00001')
np1=24-1-ln96**2/2-Q('.00001')
assert np0>Q('3.8') and np1>Q('12.5')
assert pp<Q('6.046') and pn<Q('5.25') and max(pp,pn)<2*np0
ap=Q('.724')*2/Q('.42')*hi(Q(16))+Q('.309')*(hi(Q(99))+1)
an=Q('.724')*Q('3.57')*hi(Q(16))+Q('.15')
print("empty P excess/debit bounds",float(pp),float(pn))
print("empty A excess/debit bounds",float(ap),float(an))
assert ap<Q('11.31') and an<Q('7.32')
assert ap<2*Q('.72391')*Q('12.8')
assert an<(4-2*Q('.724'))*Q('12.8')
# original prime cell with physical low-A reverse replacement
assert hi(Q(3))<Q('1.09861229')
bins=[(Q(i,100),Q(i+1,100)) for i in range(1,25)]+[(Q(1,4),Q(1,4))]
mass=[]
for a,b in bins[:-1]:
 m=(b-a)*(1/(1-a)+1/(1-b))
 l=min(a,Q('.08'));r=min(b,Q('.08'))
 m+=(r-l)*(1/(Q('.5')-l)+1/(Q('.5')-r))
 m-=2*(r-l)/(1-l)
 assert m>0;mass.append(m)
mass.append(Q('1.09861229')/2)
def sqrt_up(x):
 den=100000;z=isqrt(x.numerator*den**2//x.denominator)
 if Q(z*z,den**2)<x:z+=1
 return Q(z,den)
def ker(i,j):
 if i==j:return Q(1)
 if i>j:i,j=j,i
 return min(Q(1),sqrt_up(bins[i][1]/bins[j][0]))
f=[457,550,621,677,723,761,792,819,842,863,882,900,916,930,943,955,965,974,983,990,996,1001,1005,1008,1000]
rows=[sum(ker(i,j)*mass[j]*f[j] for j in range(len(f)))/f[i] for i in range(len(f))]
assert max(rows)<Q('.964')
# R124 actual A-only smallpin lower, charges against combined P+A retained
def strip(l,h,z):
 u=Q('.48');half=Q('.5');a0=Q('.72391');mult=Q('4.094')
 f=2*a0/(half-l)*lo((half-h)/z-1)
 first=min(h,Q('.04'));a=u-h
 two=first/2*(1/a+1/(a+first))+max(0,h-Q('.04'))/(2*(1-u-h)*u)
 C,c=u-l-2*z,u-h-2*z;U,w=1-l-4*z,1-h-4*z
 e3=c*(2*(1-h-3*z)/3-5*C/12);top3=((u-l)/2)**2*(1-u);gain3=z*e3/top3
 three=C*C/(4*z*z*(1-h-2*z))*(1-gain3)
 gain4=z*z*Q(3,10)*w*w/((1-l)/4)**4;den=144*z**3*(1-h-3*z);four=U**3/den*(1-gain4)
 gain5=z**3*max(0,1-h-5*z)**2/3/((1-l)/5)**5;five=max(0,1-l-5*z)**4/(2880*z**4*w)*(1-gain5)
 b=Q(5,2);gainw=z*z*c*(w-Q(4,5)*C)/((1-l)/4)**4;star=max(0,3*C-U);wedge=24*C**3*(1-gainw);triple=6*C**3+2*star**3;late=16*max(0,Q('.54')-3*z)**3;ad5=(b*wedge+(8-3*b)*triple+late)/den;ad6=60*five
 return f,mult*(two+three+four+five+ad5+ad6)
l=delta;z=Q('.195');ref=Q(0);cost=Q(0);n=0
while l<Q('.001'):
 h=min(Q('.001'),l+Q(1,4000));f,c=strip(l,h,z)
 ref+=2*lo(h/l)*f;cost+=2*hi(h/l)*c;l=h;n+=1
assert n==3 and ref>Q('3.3399271386') and cost<Q('1.9775248663')
assert ref-cost>Q('1.3624')
print("minimum protected P reference strip",float(mk))
print("even neutral empty/singleton lower",float(np0),float(np1))
print("prime reverse continuum norm",float(max(rows)))
print("actual smallpin protected ref/cost/net",float(ref),float(cost),float(ref-cost))
print("conditional required outside lower (epsilon .000075)",float(ref-cost-Q('.000075')))
