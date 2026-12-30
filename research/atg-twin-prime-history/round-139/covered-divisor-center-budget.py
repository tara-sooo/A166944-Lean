"""R139 exact upper: covered high-rough d at B*=.5709; rest ordinary B=.4999."""
from fractions import Fraction as Q
from math import factorial
N=2000; DEN=10**60
# Dickman upper grid. A left-endpoint rectangle upper for the delay integral.
R=[DEN]*(N+1);window=N*DEN
for i in range(N+1,100*N+1):
    a=(window+i-1)//i;R.append(a);window+=a-R[i-N]
def rho(t):
    if t>=100:return Q(1,factorial(100))
    assert t>=0
    return Q(R[(t*N).__floor__()],DEN)
def g(s):
    assert s>=1
    return rho(s-1)/s
# Buchstab omega upper on the entire cell [i/N,(i+1)/N]:
# (1+int_1^(r-1)omega)/r, enlarge the integral endpoint and lower r.
# pref/prefm store dimensionless integral masses at scales DEN*N and DEN*N^2.
W=[0]*N;pref=[0]*(N+1);prefm=[0]*(N+1)
for i in range(N,25*N):
    j=i+1-N
    val=(N*DEN+pref[j]+i-1)//i
    W.append(val)
    pref.append(pref[-1]+val)
    prefm.append(prefm[-1]+val*(i+1))

def lo_log(x,n=40):
    assert x>=1
    t=(x-1)/(x+1)
    return 2*sum((t**(2*j+1)/Q(2*j+1) for j in range(n)),Q(0))
def hi_log(x,n=40):
    t=(x-1)/(x+1)
    return lo_log(x,n)+2*t**(2*n+1)/((2*n+1)*(1-t*t))
def ceil(v):return -((-v.numerator)//v.denominator)
def down(v,d=10**12):return Q(v.numerator*d//v.denominator,d)
def up(v,d=10**12):return -down(-v,d)
B=Q('.4999');Bs=Q('.5709');c=Q('.285');K=Q('1.137348756557')
scale=10**40
def budget(h,u):
    assert h<c<Bs/2 and u<2*Bs/3 and B>u
    v=h
    assert v>0 and u+v<B and Q(1,3)<u<Q('.48')
    alo=lo_log((1-v)/u);ahi=hi_log((1-v)/u)
    assert alo<Q(1) and ahi<Q(1) and 1-alo<Q('.19')
    j=N;G=0;U=0
    while h*j/N<u:
        l=h*j/N;r=min(h*(j+1)/N,u)
        # Pay all d at B*, overpaying the bad sector there:
        cur=(r-l)*(1-l)*Q(W[j],DEN)/h*g((Bs-r)/h)
        G+=ceil(cur*scale)
        # A bad d has exactly one prime t>c. Density at w:
        # b_h(w)=1/w + int_{h}^{w-c} m_h(z)/(w-z) dz
        # <= (1+I0)/w + I1/(w*c) by 1/(w-z)<=1/w+z/(w*c).
        if r>c:
            l1=max(l,c); idx=ceil((r-c)/h*N)
            m0=Q(pref[idx],DEN*N);m1=h*Q(prefm[idx],DEN*N*N)
            bd=(1+m0)/l1+m1/(l1*c)
            cur=(r-l1)*(1-l1)*bd*g((B-r)/h)
            U+=ceil(cur*scale)
        j+=1
    ig=g(Bs/h)+Q(G,scale);ib=Q(U,scale)
    # exact centered factor 4 a/h; unscaled A-P error <=4/h
    E_D=4*ahi/h*(ig+ib)
    E_R=4/h*(ig+ib)
    # unscaled principal tail + short T2 absence; centered main comparison does not need it
    principal=4/h*(1-u+2*h)/factorial(int(u/h))
    # v=h exactly: the original A support already forces the opposite endpoint high.
    deg=int(1/h)
    pay=Q(0)
    return (v,alo,ahi,E_D,E_R,principal,pay,deg,ig,ib)

# Main centered geometry: both endpoints >.0304, parent degree<=32.
h=Q('.0304');u=Q('.37')
v,alo,ahi,E_D,E_R,principal,pay,deg,ig,ib=budget(h,u)
L=(1-ahi)*K-E_D-pay
assert deg==32
assert L>Q('.006')
assert pay==0
assert (L-Q('.004'))/(2*ahi)>Q('.00108')
print('centered h,u,v',h,u,v,'a upper',float(up(ahi)),'deg',deg)
print('covered/noncovered integral',float(up(ig)),float(up(ib)))
print('centered fork upper',float(up(E_D)),'both-rough strip upper',float(up(pay)))
print('centered D_HH lower',float(down(L)),'twin debit',float(up(2*ahi)))
print('conditional T lower if D_HH<=.004',float(down((L-Q('.004'))/(2*ahi),10**9)))

# Optional stronger degree reduction for the UNscaled contrast, different source parameters.
h=Q('.0323');u=Q('.37')
v,alo,ahi,E_D,E_R,principal,pay,deg,ig,ib=budget(h,u)
L=2*(1-ahi)-E_R-principal-pay
assert deg==30
assert L>Q('.0109')
assert principal<Q('.000003')
assert pay==0
assert (L-Q('.008'))/2>Q('.00145')
print('unscaled h,u,v',h,u,v,'a upper',float(up(ahi)),'deg',deg)
print('covered/noncovered integral',float(up(ig)),float(up(ib)))
print('unscaled fork upper',float(up(E_R)),'principal tail',float(up(principal)),'strip upper',float(up(pay)))
print('unscaled R_HH-QAA_HH lower',float(down(L)),'twin debit 2')
print('conditional T lower if unscaled contrast<=.008',float(down((L-Q('.008'))/2,10**9)))

# C* has the conditional short laws to any fixed exponent <1; use .9 on ALL d.
# This is only a model evaluation, not an asserted actual AP level.
for h in [Q('.0304'),Q('.0323')]:
    u=Q('.37');v=h;alo=lo_log((1-v)/u);ahi=hi_log((1-v)/u)
    starfork=4/h*u/h*g((Q('.9')-u)/h)
    assert starfork<Q('1e-9')
    if h==Q('.0304'):
        high=4*ahi*(1-ahi)-ahi*starfork
        assert high>Q('.141')
        print('C* centered both-high lower >',float(down(high)))
    else:
        tail=4/h*(1-u+2*h)/factorial(int(u/h))
        high=2*(1-ahi)-starfork-tail
        assert high>Q('.07715')
        print('C* unscaled both-high lower >',float(down(high)))
