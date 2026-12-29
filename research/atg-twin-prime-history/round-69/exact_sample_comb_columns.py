"""Finite-sample rational lower certificate, not a limiting slope or prime theorem.
Uses z_t = R_t / N (exact normalized occurrence counts, so Z=1).
The sum over nonempty leaf multisets of sizes <=degree is exact for these weights.
Checks whether every unit column of the finite comb operator has mass >1.
"""
import math,sys

def conv(a,b,M,mul):
    out=[0]*M
    for i,v in enumerate(a):
        if not v:continue
        for j,w in enumerate(b):
            if w:out[mul[i][j]]+=v*w
    return out

def run(M,degree,counts):
    N=sum(n for _,n in counts);mul=[[i*j%M for j in range(M)] for i in range(M)]
    powers=[[0]*M for _ in range(degree+1)]
    for t,n in counts:
        a=t%M if t%6==1 else -t%M;r=1;v=1
        for j in range(1,degree+1):
            r=r*a%M;v*=n;powers[j][r]+=v
    C=[[0]*M];C[0][1%M]=1
    for k in range(1,degree+1):
        w=[0]*M
        for j in range(1,k+1):
            h=conv(powers[j],C[k-j],M,mul)
            w=[u+v for u,v in zip(w,h)]
        assert all(v%k==0 for v in w)
        C.append([v//k for v in w])
    den=N**degree
    scaled=[sum(C[k][s]*N**(degree-k) for k in range(1,degree+1)) for s in range(M)]
    vals=[(sum(w for s,w in enumerate(scaled) if math.gcd((2-a*s)%M,M)==1),a) for a in range(M) if math.gcd(a,M)==1]
    lo,a=min(vals);hi,_=max(vals)
    print('exact sample M',M,'degree',degree,'N',N,'min state',a,'approx min',lo/den,'approx max',hi/den,'strict min above 1',lo>den)
    print('minimum column integer numerator',lo,'common denominator',den)
    return lo>den
if __name__=='__main__':
    if len(sys.argv)<2:sys.exit('usage: exact_sample_comb_columns.py weights.txt [degree]')
    counts=[(int(t),int(n)) for t,n,*_ in (l.split() for l in open(sys.argv[1]))]
    degree=int(sys.argv[2]) if len(sys.argv)>2 else 8
    assert 1<=degree<=12
    for M in (5,35,385):run(M,degree,counts)
