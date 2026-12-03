from math import isqrt
from fractions import Fraction
import json

def nth_root(n,k):
    lo,hi=0,1<<(n.bit_length()//k+1)
    while lo+1<hi:
        m=(lo+hi)//2
        if m**k<=n:lo=m
        else:hi=m
    return lo

def prime(n):return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def row(X,p,ps,D,z):
    m=p+2
    assert X<p<=2*X and len(ps)==len(set(ps))
    import math
    assert math.prod(ps)==m
    inside=[r for r in ps if r<D]
    if len(inside)!=4:return None
    a,b,c,d=inside
    s=sum(r<=z for r in inside);h=sum(r*t<=z for i,r in enumerate(inside) for t in inside[i+1:]);B=1-s+h
    def cut(k):return Fraction(D,k) if k<D else Fraction(1)
    A=Fraction(1)
    for mask in range(16):
        t=math.prod(inside[i] for i in range(4) if mask>>i&1)
        A*=cut(t)**((-1)**mask.bit_count())
    def H(e):return cut(e)*cut(e*a*b)/(cut(e*a)*cut(e*b))
    assert A==H(1)*H(c*d)/(H(c)*H(d))
    assert Fraction(1,a*a)<=A<=a
    if a*b<=D<=c*d:assert A<=1
    # At finite integer marker z, B<0 implies product>z^2 exactly.
    if B<0:assert math.prod(inside)>z*z
    if B>0 and A>1:assert c*d<D and h>0 and 2*B<=h
    if len(ps)-4==2 and B<0:assert math.prod(inside)>z*z
    sg=(A>1)-(A<1)
    return {'p':p,'m':m,'factors':ps,'D':D,'z':z,'s':s,'h':h,'B':B,'A_exp':str(A),'A_sign':sg,'row_sign':(B*sg>0)-(B*sg<0),'exterior':len(ps)-4,'min_low':ps[0]**8<=X}

def audit(X):
    lim=2*X+2; sieve=bytearray(b'\1')*(lim+1);sieve[:2]=b'\0\0'
    for r in range(2,isqrt(lim)+1):
        if sieve[r]:sieve[r*r::r]=b'\0'*((lim-r*r)//r+1)
    small=[r for r in range(2,isqrt(lim)+1) if sieve[r]];D=nth_root(X,4);z=nth_root(X**249,1000)
    checked=0;mid=0;counts={};examples={}
    for p in range(X+1,2*X+1):
        if not sieve[p]:continue
        v=p+2;ps=[]
        for r in small:
            if r*r>v:break
            if v%r==0:
                v//=r
                if v%r==0:ps=[];v=1;break
                ps.append(r)
        if v>1:ps.append(v)
        if len(ps)<4:continue
        R=row(X,p,ps,D,z)
        if R is None:continue
        checked+=1
        if not R['min_low'] or R['s']<2:continue
        mid+=1
        key=f"A{R['A_sign']},B{(R['B']>0)-(R['B']<0)},j{R['exterior']}"
        counts[key]=counts.get(key,0)+1
        examples.setdefault(key,R)
    return {'X':X,'D':D,'z':z,'four_active':checked,'mid_multimarked':mid,'counts':counts,'examples':examples}

if __name__=='__main__':
    data=[audit(X) for X in (65536,262144,1048576)]
    controls=[]
    for X,p,ps in [(2**32,4295021113,[3,5,7,11,3718633]),(64**4,17145841,[3,11,13,17,2351])]:
        assert prime(p) and all(map(prime,ps))
        controls.append(row(X,p,ps,nth_root(X,4),nth_root(X**249,1000)))
    print(json.dumps({'scales':data,'controls':controls},indent=2))
