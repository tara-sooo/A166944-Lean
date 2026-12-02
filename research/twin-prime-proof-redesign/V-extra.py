from verify import factors, sieve, mu, terms
from collections import Counter
from fractions import Fraction
from math import lcm, log, isqrt
import json

def main():
    flags=sieve(200000)
    cells=[]
    for X in (4096,16384,65536):
        a=X
        while a<=2*X+2:
            b=(17*a+15)//16
            if b>2*X+3:
                def counts(lo,hi):
                    return sum(flags[lo:hi]),sum(factors(n)[0]>11 for n in range(lo,hi))
                P,R=counts(a,b);p,r=counts(a,2*X+3)
                cells.append([X,a,b,2*X+3,str(Fraction(P,R)),str(Fraction(p,r))])
            a=b
    squares=[]
    parity=[]
    for X in (4096,16384,65536):
        A=C=J=T=B3=M1=M2=0
        sq=0
        for p in range(X+1,2*X+1):
            if not flags[p]:continue
            n=p+2; fs=factors(n)
            if fs[0]**11<=X**3:continue
            k=len(fs); assert k<=3
            A+=1; C+=k<=2; J+=(-1)**k; T+=k==1
            b=sum(q*q<n for q in fs)
            prime_square=k==2 and fs[0]==fs[1]
            sq+=prime_square
            assert 3*(1-b)+2*(b*(b-1)//2)-3*prime_square==3*(k==1)
            if len(set(fs))!=k:
                if len(squares)<5:squares.append([X,p,n,fs])
            else:
                M1+=b;M2+=b*(b-1)//2;B3+=k==3
        assert 2*C-A-J==2*T
        assert M2==3*B3
        parity.append(dict(X=X,A=A,C=C,J=J,T=T,prime_squares=sq))
    duplicates=[]
    for K,E in ((7,30),(20,100),(32,250)):
        by=Counter()
        for v in range(1,K+1):
            if not mu(v):continue
            counts=Counter(lcm(e,v*v) for e in range(1,E+1) if mu(e))
            assert all(k<=2**len(set(factors(v))) for k in counts.values())
            by.update(counts)
        duplicates.append([K,E,len(by),max(by.values())])
    # A_D may be negative even when D<sqrt(n), so composite sign shortcuts fail.
    n=2*3*5*1009; D=8
    a,g=terms(n,D);assert a<0 and abs(a-g)<1e-10 and D*D<n
    print(json.dumps(dict(cells=cells,parity=parity,squareful_examples=squares,bv_duplicates=duplicates,negative_composite_A=[n,D,a]),indent=2))
if __name__=='__main__':main()
