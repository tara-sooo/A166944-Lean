"""V round four: exact rational certificates and finite arithmetic controls.
Run python3 audit.py > audit.json (standard library only).
The tests concern constants and finite identities, not asymptotic sieve estimates.
"""
from array import array
from fractions import Fraction as F
from itertools import combinations
from math import isqrt, prod
import json


def h(t):
    return min(1-t, (2+3*t)/5)


def cells(a,b,N):
    return [(a+(b-a)*i/N,a+(b-a)*(i+1)/N) for i in range(N)]


def floor_grid(x,scale):
    return F(x.numerator*scale//x.denominator,scale)


def ceil_grid(x,scale):
    return -floor_grid(-x,scale)


def triple_upper(a,N=160):
    # Upper integral for C1 factorable bound, with a rational rectangle enclosure.
    total=F(0);scale=10**12
    for l,r in cells(a,F(1,3),N):
        for s,v in cells(F(0),F(1),N):
            corners=[(t,t+y*(1-3*t)/2,1-2*t-y*(1-3*t)/2)
                     for t in (l,r) for y in (s,v)]
            mins=[min(c[i] for c in corners) for i in range(3)]
            maxs=[max(c[i] for c in corners) for i in range(3)]
            lev=max(min(h(x),h(y)) for x,y in zip(mins,maxs))
            total+=ceil_grid((r-l)*(v-s)*(1-3*l)/(lev*prod(mins)),scale)
    return total


def physical_constant():
    # Reproduce the synthesis' original certificate, then use h3 on the triple side.
    a=F(13,50);lo=F(0);jhi=F(0);scale=10**10
    for left,right in ((F(1,3),F(3,8)),(F(3,8),F(12,25))):
        for l,r in cells(left,right,120):
            g,G=sorted((h(l),h(r)))
            lo+=floor_grid((r-l)*4*(g-2*a)/(G*G*r*(1-l)),scale)
    for l,r in cells(a,F(1,3),120):
        jhi+=ceil_grid((r-l)*(1-3*l)/(2*l*l*(1-2*r)),scale)
    old=lo-F(40,11)*jhi
    assert old==F(21554939,2000000000) and old>F(1,100)
    newhi=triple_upper(a)
    new=lo-newhi
    assert new>F(3,50)
    return dict(c2_lower=str(lo),J3_upper=str(jhi),original_gap=str(old),
                factorable_triple_upper=str(newhi),improved_gap=str(new),
                improved_gap_decimal=float(new))


def pair_cost(N=160):
    # a=xyc, b=yc, c=z/4, all x,y,z in [0,1].
    # Integrand after cancelling Jacobian is K*(penalty/a)*4*(1+log(4R-1))/R.
    # Bound log(4R-1)<=4R-2 and use monotonicity of 16-4/R.
    # Integer interval arithmetic, every cell rounded up, no floating-point tests.
    B=4*N**3;u=B//4;scale=10**7;total=0;count=0
    for k in range(N):
        cl=k*N*N;ch=(k+1)*N*N
        for j in range(N):
            bl=j*k*N;bh=(j+1)*(k+1)*N
            for i in range(N):
                al=i*j*k;ah=(i+1)*(j+1)*(k+1)
                sl=al+bl+cl;sh=ah+bh+ch
                if sh<=u or sl>=2*u:continue
                s=sum(1000*v<=249*B for v in (al,bl,cl))
                p=sum(1000*v<=249*B for v in (ah+bh,ah+ch,bh+ch))
                K=s-1-p
                if K<=0:continue
                r=min(3*u,B-sl)
                num=min(2*u-sl,u-cl,sh-u)
                if al and num<al:a,b=num,al
                else:a,b=1,1
                n=scale*K*a*(16*r-4*B);d=b*r
                total+=(n+d-1)//d;count+=1
    bound=F(total,scale*B)
    assert bound<F(11,50)
    return bound,count


def certificates():
    a=F(3,11);b3=F(252142114228588,10**15)
    cost,count=pair_cost()
    rows=[]
    for beta in (F(6,25),F(249,1000)):
        gap=2*(a-beta)/(h(beta)*(1-a))
        j3=(a-beta)*(1-3*beta)/(2*beta*beta*(1-2*a))
        j4=(1-4*beta)**3/(144*beta**4)
        margin=1-gap-b3-j3-j4
        rows.append(dict(beta=str(beta),Z_upper=str(gap),s0_3_upper=str(j3),
                         s0_4_upper=str(j4),margin=str(margin),margin_decimal=float(margin)))
        if beta==F(6,25):assert margin>F(2,5)
        else:assert margin-F(11,50)-F(1,1000)>F(3,10)
    # Independent rational check of inherited b3, slightly looser at N=160.
    own=triple_upper(a)
    assert own<F(13,50)
    independent_margin=margin-cost-F(1,1000)-(own-b3)
    assert independent_margin>F(3,10)
    # Scalar model: original and modified residuals can obey all scalar bounds with T=0.
    B2=F(1,2);B3=F(1,5);M=B2/2-3*B3/2;J=1-(B2+B3)/4
    assert M<0 and J+M/2+B3==1
    return dict(rows=rows,pair_cost_upper=str(cost),pair_cost_decimal=float(cost),
                contributing_grid_cells=count,b3_independent_coarse_upper=str(own),
                independent_margin=str(independent_margin),independent_margin_decimal=float(independent_margin),
                scalar_T_zero=dict(T=0,B2=str(B2),B3=str(B3),M=str(M),J_plus_Z=str(J)))


def spf_table(n):
    a=array('I',range(n+1))
    for p in range(2,isqrt(n)+1):
        if a[p]==p:
            for i in range(p*p,n+1,p):
                if a[i]==i:a[i]=p
    return a


def factors(n,a):
    f=[]
    while n>1:p=a[n];f.append(p);n//=p
    return f


def exp_A(D,fs):
    if len(fs)!=len(set(fs)):return F(1)
    fs=[q for q in fs if q<=D];v=F(1)
    for k in range(len(fs)+1):
        for part in combinations(fs,k):
            d=prod(part)
            if d<=D:v*=F(D,d)**((-1)**k)
    return v


def arithmetic(a):
    rows=[];examples={}
    for D in (8,12,16,24,32):
        X=D**4;z=max(q for q in range(1,D+1) if q**1000<=X**249)
        counts=dict(rows=0,orig_positive_three=0,paired_positive_three=0,
                    paired_nonpositive_three=0,positive_fourplus=0,negative_fourplus=0)
        for p in range(X+1,2*X+1):
            if a[p]!=p:continue
            fs=factors(p+2,a);A=exp_A(D,fs);sf=len(fs)==len(set(fs))
            marks=[q for q in set(fs) if q<=z];s=len(marks)
            P=sum(q*r<=z for q,r in combinations(marks,2));B=1-s+P
            left=A**B;J=Z=F(1);twiceM=odd=0
            if sf:
                if fs[0]**11>X**3:
                    assert len(fs)<=3
                    odd=len(fs)%2;twiceM=-3 if odd else 1
                elif len(fs)==2:
                    if fs[0]>z:Z=F(min(fs[0],D))
                else:
                    J=left
                    inside=[q for q in fs if q<D]
                    if s==1:assert J==1
                    if s>=2 and len(inside)<=2:assert J<=1
                    if s>=2 and len(inside)==3:
                        old=A**(1-s)
                        if old>1:counts['orig_positive_three']+=1
                        if J>1:
                            counts['paired_positive_three']+=1
                            assert D<prod(inside)<D*D and B<0 and A<1
                        else:counts['paired_nonpositive_three']+=1
                        if old>1 and J<=1 and 'removed_three' not in examples:
                            examples['removed_three']=[X,p,p+2,D,z,fs,str(A),s,P,B]
                    if s>=2 and len(inside)>=4:
                        if J>1:
                            counts['positive_fourplus']+=1
                            examples.setdefault('positive_fourplus',[X,p,p+2,D,z,fs,str(A),s,P,B])
                        if J<1:
                            counts['negative_fourplus']+=1
                            examples.setdefault('negative_fourplus',[X,p,p+2,D,z,fs,str(A),s,P,B])
            assert left==J*Z*F(D)**(twiceM+4*odd)
            counts['rows']+=1
        rows.append(dict(X=X,D=D,z=z,**counts))
    return dict(rows=rows,examples=examples)


def clock(a):
    count=relays=repeat=0;example=None
    for start in range(12,3600,6):
        p=min(a[start-1],a[start+1]);n,t=start,3-start//2;prev=None
        while n:
            options=[]
            for s in (-1,1):
                for q in set(factors(n+s,a)):
                    if q<=p:
                        gate=0 if s==1 else q+2
                        options.append(((gate-t-1)%(2*q)+1,q,s))
            if not options:break
            tau,q,s=min(options);k=(n+s)//q
            H=2*t+n;rho=q*(k-1) if s==1 else q*(k+1)+6
            post=H+2*tau-q+1
            assert post% (4*q)==rho%(4*q)
            assert post==rho+4*q*(-(-(H-q+3-rho)//(4*q)))
            if prev:
                r,j,v=prev;relays+=1
                assert n+s==r*(j-1)+1+s-v
                if r==q:assert (q,v,s,tau)==(3,-1,1,1);repeat+=1
                if example is None:
                    for wait,Q,S in options:
                        if (wait,Q,S)==(tau,q,s):continue
                        K=(n+S)//Q
                        assert Q*K==r*(j-1)+1+S-v
                        R=Q*(K-1) if S==1 else Q*(K+1)+6
                        assert (H+2*wait-Q+1-R)%(4*Q)==0
                        example=dict(start=start,remaining=n,time=t,previous=list(prev),
                                     winner=[tau,q,s],losing_candidate=[wait,Q,S])
                        break
            prev=q,k,s;n-=q-1;t+=tau;count+=1
    assert example
    return dict(events=count,relays=relays,repeated_three=repeat,phase_not_sufficient=example)


def main():
    a=spf_table(2*32**4+2)
    print(json.dumps(dict(constants=certificates(),physical=physical_constant(),
                          arithmetic=arithmetic(a),clock=clock(a)),indent=2))

if __name__=='__main__':main()
