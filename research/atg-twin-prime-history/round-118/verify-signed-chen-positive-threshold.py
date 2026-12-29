from fractions import Fraction as F

def log_bounds(v, K=40):
    assert v>=1, v
    u=(v-1)/(v+1)
    lo=sum((2*u**(2*i+1)/F(2*i+1) for i in range(K)),F(0))
    hi=lo+2*u**(2*K+1)/(F(2*K+1)*(1-u*u))
    return lo,hi

def up(v,M=10**10):return F(-((-v.numerator*M)//v.denominator),M)
def down(v,M=10**10):return F(v.numerator*M//v.denominator,M)

def integral(a,b,u,v):# int_u^v dt/[t(a-b*t)]
    assert 0<u<v and a-b*v>0
    return log_bounds(v*(a-b*u)/(u*(a-b*v)))[1]/a

def F_correction(a,b,u,v,z):
    # Extra from sF(s)/(2e^gamma) <= 1+(s-3)_+^2/4 for 1<=s<=5.
    # On all nonempty intervals here, s decreases and t(a-bt) increases.
    v=min(v,(a-3*z)/b)
    if v<=u:return F(0)
    assert v<=a/(2*b) and (a-b*u)/z<=5
    N=4096; step=(v-u)/N; R=F(0)
    for j in range(N):
        t=u+j*step
        R+=up(step*2/(t*(a-b*t))*((a-b*t)/z-3)**2/4)
    return R

z=F(1,8); h=F(1,3); B=F('.5709'); Bs=F('.5999')
A1=down(2/B*log_bounds(B/z-1)[0])
# elementary aggregate one-label BFI on low range, BV on rest
V=F('.2854')
A2simple=up(2*(integral(B,1,z,V)+integral(F('.4999'),1,V,h))+F_correction(B,1,z,V,z)+F_correction(F('.4999'),1,V,h,z))
# independent special largest-label level from Pascadi in the middle
p=F('.143'); m=F(1,4); v=F('.2855')
A2special=up(2*(integral(B,1,z,p)+integral(F('.4998'),F(1,2),p,m)+integral(F('.9998'),F(5,2),m,v)+integral(F('.4999'),1,v,h))+F_correction(B,1,z,p,z)+F_correction(F('.4998'),F(1,2),p,m,z)+F_correction(F('.9998'),F(5,2),m,v,z)+F_correction(F('.4999'),1,v,h,z))
# true triple with exactly one factor below x^(1/3); positive decreasing integrand
I=F(0); grid=4096; step=(h-z)/grid
for j in range(grid):
    t=z+j*step
    I+=up(step*log_bounds(2-3*t)[1]/(t*(1-t)))
T=up(2*I/Bs)
for name,A2,Bswitch in [('BFI-prime and BV-product',A2simple,F('.4999')),('BFI+Wu product',A2simple,B),('BFI-prime and Pascadi-product',A2simple,Bs),('Pascadi full special',A2special,Bs)]:
    TT=up(2*I/Bswitch)
    C=A1-A2/2-TT/2
    R=A1-A2/2-TT
    print(name, 'A1 lower', float(A1),'A2 upper',float(A2),'I upper',float(I),'T upper',float(TT),'C lower',float(C),'R lower',float(R))
    if name.startswith('BFI-prime and BV'):assert R>F('-.074')
    elif name=='BFI+Wu product':assert C>F('.743') and R>F('.107')
    elif name.startswith('BFI-prime and Pascadi'):assert R>F('.169')
    else:assert C>F('.896') and R>F('.291')
