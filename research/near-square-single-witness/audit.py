from math import isqrt, log
from collections import Counter


def spf(n):
    a=list(range(n+1))
    for p in range(2,isqrt(n)+1):
        if a[p]==p:
            for k in range(p*p,n+1,p):
                if a[k]==k:a[k]=p
    return a


def fcap(n):
    # floor(m - sqrt(m*m-n)), exact integer calculation
    m=isqrt(n-1)+1
    while m%2 != ((n+1)//2)%2 or ((m%3==0)!=(n%3==2)):
        m+=1
    D=m*m-n
    return m-isqrt(D-1)-1 if D else m


def d(q): return q-1 if q%6==1 else q+1


def reach(S,J,Y,v,a):
    R=set(S)
    for x in range(Y,J,-6):
        if x not in R:continue
        for n in (x-1,x+1):
            while n>1:
                q=a[n]
                if q>v:break
                y=x-d(q)
                if y>J:R.add(y)
                while n%q==0:n//=q
    return R


def audit(w):
    X=6*(w*w//48); a=spf(X+1)
    J0=6*((X//4+5)//6); J1=6*(X//18)
    # Practical finite parameters, not the limiting log formula.
    h=6*max(1,int(X**.35)//6); D=max(1,isqrt(w)//4)
    lo=J0+6; hi=J1+h
    f={x:min(a[x-1],a[x+1]) for x in range(lo,hi+1,6)}
    twin={x for x in f if a[x-1]==x-1 and a[x+1]==x+1}
    good=0; safe=0; maxfalse=0; count=0; actual=0; candidates=0; one_square=0; one_side_checks=0
    for x,p in f.items():
        F=max(fcap(x-1),fcap(x+1))
        assert (p>F)==(x in twin)
    for J in range(J0,J1+1,6):
        v=isqrt(J)-D
        assert v*v*v>J+h+1
        # for all candidates, use exact near-square shadow based on q,r difference
        N=0; paircount=0
        # exact safe interval condition based on conservative bound on half-gap
        R=(J+h+1-v*v+2*v-1)//(2*v)
        # For m^2 = x +/- 1 + a^2, m^2 lies in [J, J+h+1+R^2].
        mhi=isqrt(J+h+1+R*R); mlo=isqrt(J-1)
        nosq=mhi==mlo
        one_square+=mhi-mlo<=1
        for x in range(J+6,J+h+1,6):
            for n in (x-1,x+1):
                q=a[n]
                if q<=v or q==n:continue
                r=n//q
                if a[r]==r:
                    paircount+=1
            if f[x]<=v:continue
            if mhi-mlo==1:
                # The only possible composite side is n=2 mod3 if 3|m; else n=1 mod3.
                safe_n=x+1 if mhi%3==0 else x-1
                assert a[safe_n]==safe_n
                one_side_checks+=1
            if x in twin:continue
            N+=1
            n=x-1 if a[x-1]==f[x] else x+1
            q=a[n]; r=n//q
            assert q>v and a[r]==r and q<=r
            m=(q+r)//2; b=(r-q)//2
            assert m*m-b*b==n and b<=R
            assert J<=m*m<=J+h+1+R*R
        assert N<=paircount
        if nosq:assert N==0;safe+=1
        actual+=N; candidates+=paircount; maxfalse=max(maxfalse,N)
        good+=N==0; count+=1
    cmp=Counter(); tested=0
    for J in range(J0,J1+1,6*max(1,(J1-J0)//(6*200))):
        Y=J+h; S={x for x in range(J+6,Y+1,6) if x>=Y-h//4 and x%30==0}
        if not S:continue
        v=isqrt(J)-D
        if v<h+1:continue
        R1=reach(S,J,Y,h+1,a); R2=reach(S,J,Y,v,a)
        assert R1==R2
        T={x for x in R1 if f[x]>max(fcap(x-1),fcap(x+1))}
        assert T==R1&twin
        tested+=1;cmp['success']+=bool(T);cmp['nontrivial_success']+=bool(T-S)
    print(dict(w=w,X=X,h=h,delta=D,cuts=count,zero=good,square_free=safe,at_most_one_square=one_square,one_side_checks=one_side_checks,non_twin_incidence=actual,semiprime_incidence=candidates,max_non_twin=maxfalse,replay_windows=tested,**cmp))


if __name__=='__main__':
    for w in (401,1009,2003,4001):audit(w)
