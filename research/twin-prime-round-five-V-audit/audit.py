"""Round five V: exact constants and cancellation, standard Python 3."""
from fractions import Fraction as F
from math import isqrt, factorial, comb, prod
from itertools import combinations
import json

def constants():
    J2lo=F(4,5)+F(16,375)
    J3hi=F(5,162)
    gain=(F(28,81)-F(1,20))*(J2lo-J3hi)*F(2,3)
    cost=(F(100,29)-F(4,9))*F(10,207)
    assert gain>F(4,25) and cost<F(3,20)
    assert 1+gain-cost>F(101,100)
    # U1 high-factor simplex costs; theta=1/4 and least factor >1/8.
    a=F(1,8);th=F(1,4); vals=[]
    for l,j in [(3,1),(3,2),(4,1),(5,1),(6,0),(7,0)]:
        if j:
            b=min((l-1)*th,1-j*th); H=b-l*a; A=(l-1)*th-l*a; C=1-j*th-l*a
            integral=sum((-1)**i*comb(j-1,i)*C**(j-1-i)*(A*H**(l+i)/(l+i)-H**(l+i+1)/(l+i+1)) for i in range(j))
            val=4*(l-1)*integral/(a**l*th**(j-1)*(1-b-(j-1)*th)*factorial(l-1)*factorial(l)*factorial(j-1)*factorial(j))
        else:
            val=4*(l-1)*((l-1)*th-1)*(1-l*a)**(l-1)/(factorial(l-1)*factorial(l)*a**(l-1)*(1-(l-1)*a))
        vals.append(val)
    assert vals==[F(1,72),F(1,360),F(1,15),F(13,10800),F(2,405),F(1,75600)]
    assert sum(vals[2:])==F(4129,56700)
    v0=F(118016906320871536166946543187,389276785363857408000000000000)
    assert v0-sum(vals[2:])>F(23,100)
    # Maynard: upper endpoint on total exponent follows from first/third inequalities.
    assert F(11,21)==(10+1)/F(21)
    return dict(J2_lower=str(J2lo),J3_upper=str(J3hi),gain_lower=str(gain),cost_upper=str(cost),new_margin=str(1+gain-cost),new_margin_decimal=float(1+gain-cost),U1_caps=list(map(str,vals)),short_cut_margin=str(v0-sum(vals[2:])))

def spf(N):
    a=list(range(N+1))
    for p in range(2,isqrt(N)+1):
        if a[p]==p:
            for n in range(p*p,N+1,p):
                if a[n]==n:a[n]=p
    return a

def fac(n,a):
    f={}
    while n>1:
        p=a[n]; f[p]=f.get(p,0)+1;n//=p
    return f

def divs(fs):
    ds=[1]
    for p,e in fs.items():ds=[d*p**j for d in ds for j in range(e+1)]
    return ds

def mu(fs):return 0 if max(fs.values(),default=0)>1 else (-1)**len(fs)
def phi(fs):return prod((p-1)*p**(e-1) for p,e in fs.items())

def coeff(k,Y,V,a):
    f=fac(k,a); out={}
    for p,e in f.items():
        for j in range(1,e+1):
            c=p**j
            if c>V and k//c>Y:
                m=mu(fac(k//c,a))
                out[p]=out.get(p,0)+m
    return {p:e for p,e in out.items() if e}

def add(out,c,scale=1):
    for p,e in c.items():out[p]=out.get(p,0)+scale*e
    return {p:e for p,e in out.items() if e}

def tests(X,a):
    Y=1
    while (Y+1)**5<=X:Y+=1
    V=1
    while (V+1)**20<=X:V+=1
    # Finite control requires the small multipliers below the c cutoff;
    # choose V=5 in small experiments, Y>=5. The asymptotic V0 eventually exceeds 5.
    V=max(5,V)
    groups=hits=two=three=cell=0;used=set();example=None;terms=0
    for k in range(X//3+1,2*X//3+1,1):
        if k%2==0:continue
        f=fac(k,a)
        if len(f)<2 or mu(f)==0 or min(f)<=max(Y,V,5) or min(f)**10<=X**3:continue
        bvals=[1,3]+([5] if 5*k<=2*X else [])
        assert all(b*k not in used for b in bvals)
        used.update(b*k for b in bvals)
        ck=coeff(k,Y,V,a)
        assert ck=={p:-mu(f) for p in f}
        for b in bvals:
            c=coeff(b*k,Y,V,a)
            assert c=={p:mu(fac(b,a))*e for p,e in ck.items()}
            terms+=1
        center=sum(F(mu(fac(b,a)),phi(fac(b*k,a))) for b in bvals)
        assert center==F(1,phi(f))*(1-F(1,2)-(F(1,4) if 5 in bvals else 0))
        for n in range((X//k+1)*k,2*X+1,k):
            if n%2==0:continue
            assert n//k in (3,5)
            total={}
            for b in bvals:
                if n%(b*k)==0:total=add(total,coeff(b*k,Y,V,a))
            assert total=={}
            if a[n+2]==n+2:
                hits+=1
                if example is None:example=dict(k=k,factors=f,n=n,prime=n+2,moduli=[b*k for b in bvals if n%(b*k)==0])
        groups+=1;two+=len(f)==2;three+=len(f)==3
    # Check full squarefree coefficient formula and no prime modulus self-reference.
    checks=0;prime_checks=0;twins=0
    for k in range(3,2*X+1,2):
        f=fac(k,a)
        if mu(f)==0:continue
        c=coeff(k,Y,V,a)
        expected={p:-mu(f) for p in f if p>V and k//p>Y}
        assert c==expected;checks+=1
        if len(f)==1:
            assert c=={};prime_checks+=1
            if X<k<=2*X and a[k+2]==k+2:twins+=1
        if X<k<=2*X and len(f)==2 and min(f)**100>X**30 and min(f)**100<=X**31:
            # finite V=5 and Y may be larger than theoretical cutoff, check actual coefficient.
            if min(f)>max(Y,V):assert c=={p:-1 for p in f};cell+=1
    return dict(X=X,Y=Y,V=V,groups=groups,moduli=terms,two_factor_cores=two,three_factor_cores=three,prime_neighbor_cancellations=hits,example=example,squarefree_checks=checks,prime_moduli=prime_checks,twins_excluded_from_typeII=twins,terminal_cell=cell)

def general_blocks(a):
    R=10
    endpoints=sorted({F(1),F(R)}|{z for b in range(1,2*R+1,2) for z in (F(b,2),F(b),F(3*b,2)) if 1<z<R})
    table=[];Ilo=F(0)
    for l,r in zip(endpoints,endpoints[1:]):
        y=(l+r)/2
        W=sum(F(mu(fac(b,a)),phi(fac(b,a))) for b in range(1,2*R+1,2) if b<=2*y and not 2*y/3<b<=y)
        assert W>=0
        Ilo+=W*2*(r-l)/(r+l)
        table.append([str(l),str(r),str(W)])
    gain=Ilo*(F(316,375)-F(5,162))*F(2,3)
    margin=1+gain-F(7840,54027)
    assert gain>F(19,50) and margin>F(123,100)
    rows=[]
    for X in (2**14,2**16,2**18):
        Y=1
        while (Y+1)**5<=X:Y+=1
        V=19;groups=hits=terms=0;used=set()
        for k in range(X//R+1,2*X//3+1,2 if X//R%2==0 else 1):
            if k%2==0:continue
            y=F(X,k)
            if y in endpoints:continue
            f=fac(k,a)
            if len(f)<2 or mu(f)==0 or min(f)<=max(Y,V) or min(f)**10<=X**3:continue
            bs=[b for b in range(1,2*X//k+1,2) if mu(fac(b,a)) and not 2*X<3*b*k<=3*X]
            ck=coeff(k,Y,V,a)
            assert ck=={p:-mu(f) for p in f}
            for b in bs:
                assert b*k not in used;used.add(b*k)
                assert coeff(b*k,Y,V,a)=={p:mu(fac(b,a))*e for p,e in ck.items()}
            W=sum(F(mu(fac(b,a)),phi(fac(b,a))) for b in bs)
            assert W>=0
            for n in range((X//k+1)*k,2*X+1,k):
                if n%2==0:continue
                assert sum(mu(fac(b,a)) for b in bs if n%(b*k)==0)==0
                if a[n+2]==n+2:hits+=1
            groups+=1;terms+=len(bs)
        rows.append(dict(X=X,Y=Y,V=V,groups=groups,moduli=terms,prime_neighbor_cancellations=hits))
    return dict(table=table,integral_lower=str(Ilo),gain_lower=str(gain),gain_decimal=float(gain),new_margin=str(margin),new_margin_decimal=float(margin),finite=rows)

if __name__=='__main__':
    Xs=(2**14,2**16,2**18);a=spf(2*max(Xs)+2)
    print(json.dumps(dict(constants=constants(),finite=[tests(X,a) for X in Xs],general=general_blocks(a)),indent=2))
