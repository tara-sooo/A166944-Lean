"""R124 restricted true factor-closure signed credit, exact rational arithmetic."""
from fractions import Fraction as Q

def ln(x):
    assert x>=1
    t=(x-1)/(x+1)
    v=2*sum((t**(2*j+1)/Q(2*j+1) for j in range(20)),Q(0))
    return v,v+2*t**41/(41*(1-t*t))

def lo(v,k=15): return Q(v.numerator*10**k//v.denominator,10**k)
def hi(v,k=15): return -lo(-v,k)
def pos(v): return max(Q(0),v)
u=Q('.48'); half=Q('.5')
def strip(l,h,z):
    assert Q('.012')<=l<h<=Q('.08') and z>=h+Q('.08') and 6*z>1
    assert 2*z<half-h and half-l<4*z and 1-l-3*z<=Q('.45') and 1-4*z<Q(1,3)
    bq=l-Q('.001')
    assert Q('.01')<bq<l
    a=ln(Q('.99')/(1-bq))[0]                # bare A coefficient, lower
    s=2*ln(Q('.49')/(half-bq))[1]           # pinned A upper multiplier
    f=2*a/(half-l)*ln((half-h)/z-1)[0]
    first=min(h,Q('.04')); aa=u-h
    two=first/2*(1/aa+1/(aa+first))+pos(h-Q('.04'))/(2*(1-u-h)*u)
    C,c=u-l-2*z,u-h-2*z
    U,w=1-l-4*z,1-h-4*z
    assert c>0 and w>0 and 2*C<U and 2*c<w
    g3=z*c*(2*(1-h-3*z)/3-5*C/12)/(((u-l)/2)**2*(1-u))
    three=C**2/(4*z*z*(1-h-2*z))*(1-g3)
    den=144*z**3*(1-h-3*z)
    g4=z*z*Q(3,10)*w*w/((1-l)/4)**4
    four=U**3/den*(1-g4)
    g5=z**3*pos(1-h-5*z)**2/3/((1-l)/5)**5
    five=pos(1-l-5*z)**4/(2880*z**4*w)*(1-g5)
    b0=Q('2.5') if l<Q('.04') else Q('2.01')
    gw=z*z*c*(w-Q(4,5)*C)/((1-l)/4)**4
    assert all(0<=g<1 for g in (g3,g4,g5,gw))
    wedge=24*C**3*(1-gw)
    triple=6*C**3+2*pos(3*C-U)**3
    late=16*pos(Q('.54')-3*z)**3
    c5=(b0*wedge+(8-3*b0)*triple+late)/den
    c6=60*five
    return [lo(f)]+[hi(s*v) for v in [two,three,four,five,c5,c6]]

v=[Q(0)]*7
minimum=Q(100)
n=0
for start,end,z in [('.012','.02','.190'),('.02','.03','.185'),
                    ('.03','.04','.185'),('.04','.05','.180'),
                    ('.05','.06','.175'),('.06','.07','.170'),
                    ('.07','.08','.170')]:
    l=Q(start); end=Q(end); z=Q(z)
    while l<end:
        h=min(end,l+Q(1,4000))
        row=strip(l,h,z)
        minimum=min(minimum,row[0]-sum(row[1:]))
        rlo,rhi=ln(h/l)
        weighted=[lo(2*rlo*row[0])]+[hi(2*rhi*x) for x in row[1:]]
        v=[a+b for a,b in zip(v,weighted)]
        l=h;n+=1
assert n==272
net=v[0]-sum(v[1:])
assert minimum>Q('.000973')
assert net>Q('.06965')
def floordec(q):
    q=lo(q,12); n=q.numerator*10**12//q.denominator
    return f'{n//10**12}.{n%10**12:012d}'
def ceildec(q):
    q=hi(q,12); return floordec(q)
print('strips',n)
print('reference lower',floordec(v[0]))
print('losses upper',*[ceildec(x) for x in v[1:5]])
print('adverse upper',*[ceildec(x) for x in v[5:]])
print('minimum bracket lower',floordec(minimum))
print('net lower',floordec(net))
