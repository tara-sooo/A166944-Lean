from fractions import Fraction as F

def log_bounds(v, K=24):
    assert v>=1
    u=(v-1)/(v+1)
    lo=sum((2*u**(2*i+1)/F(2*i+1) for i in range(K)), F(0))
    hi=lo+2*u**(2*K+1)/(F(2*K+1)*(1-u*u))
    return lo,hi

def upward(v, M=10**10):
    return F(-((-v.numerator*M)//v.denominator),M)

def downward(v,M=10**10):
    return F((v.numerator*M)//v.denominator,M)

Q=F('0.250000004'); z=F('0.125000004'); y=F('0.208333334'); h=F('0.18748');
g=F('0.62498')-Q; a=F('0.5')-F('0.00002')-Q; b=F('0.59998')
Emax=F(3,4); Emin=1-Q
assert z+3*y>Emax
assert g/z>2 and g/z<4
assert g-h>z and a-y/2>z
assert (g-z)/z<3 and (a-h/2)/z<3
A=downward(log_bounds(g/z-1)[0]/g)
B=upward((log_bounds(h*(g-z)/(z*(g-h)))[1]/g + log_bounds(y*(a-h/2)/(h*(a-y/2)))[1]/a)/2)
Z=z/Emax; W=y/Emax
J=F(0); N=4096
for v0,v1,weight,kind in [(Z,W,F(1,2),1),(W,F(1,3),F(1),2)]:
    d=(v1-v0)/N
    for j in range(N):
        t=v0+j*d
        v=(1-t-W)/W if kind==1 else (1-2*t)/t
        J+=upward(weight*d*log_bounds(v)[1]/(t*(1-t)))
C=upward(J/(b*Emin))
print('S0 lower',A,float(A))
print('S1/2 upper',B,float(B))
print('I upper',J,float(J))
print('switch upper',C,float(C))
print('margin lower',A-B-C,float(A-B-C))
assert A-B-C>F(27,10000)
