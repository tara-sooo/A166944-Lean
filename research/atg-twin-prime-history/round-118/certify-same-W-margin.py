#!/usr/bin/env python3
"""Exact rational certificate for the same Chen W model and improved unsigned margin.

All decisions below are Fraction comparisons. Decimals printed at the end are
illustrative only. A simple integer-grid enclosure controls the factor simplex
integrals, not an FFT or floating quadrature.
"""
from fractions import Fraction as F
from math import factorial

# t bins [j/D,(j+1)/D]; rough a=1/8 and small-factor y=1/3 align.
D=1200
A=D//8
Y=D//3
B=10**6
assert D%24==0
u=[0]*(D+1)
l=[0]*(D+1)
for j in range(A,D):
    u[j]=(B*D+j-1)//j       # ceil B/(j/D)
    l[j]=B*D//(j+1)         # floor B/((j+1)/D)

def conv(x,y):
    out=[0]*(D+1)
    for j,a in enumerate(x):
        if a:
            for k in range(A,D-j+1):
                if y[k]:
                    out[j+k]+=a*y[k]
    return out

def bounds(k,marked=False):
    # Convolve the k-1 free-coordinate bins, optionally marking first <1/3.
    au=u.copy()
    al=l.copy()
    if marked:
        for j in range(Y,D+1):
            au[j]=al[j]=0
    for _ in range(k-2):
        au=conv(au,u)
        al=conv(al,l)
    su=sl=0
    for S in range(D-A+1):
        # Last coordinate ranges between (D-S-(k-1))/D and (D-S)/D.
        # Upper includes every possibly valid box; lower only wholly valid boxes.
        j=max(A,D-S-(k-1))
        su+=au[S]*((B*D+j-1)//j)
        if S<=D-A-(k-1):
            j=D-S
            sl+=al[S]*(B*D//j)
    den=B**k*D**(k-1)*(factorial(k-1) if marked else factorial(k))
    return F(sl,den),F(su,den)

W={}
for k in [4,5,6,7]:
    jl,ju=bounds(k)
    al,au=bounds(k,True)
    W[k]=(jl-au/2,ju-al/2)

def logbounds(v,n=12):
    assert v>1
    t=(v-1)/(v+1)
    lo=2*sum((t**(2*j+1)/(2*j+1) for j in range(n)),F(0))
    return lo,lo+2*t**(2*n+1)/((2*n+1)*(1-t*t))

# k=1 contributes -1 to signed W; k=2 contributes log(14)/2.
# W3=0 almost everywhere. W5,W7,W6 are nonpositive pointwise.
log14lo,log14hi=logbounds(F(14),30)
Jlo=-1+log14lo/2+W[4][0]+W[6][0]
Jhi=-1+log14hi/2+W[4][1]-W[5][0]-W[7][0] # omit W6<=0 for upper

# Certified *lower* bound on I, to show the old guarantee was below model J.
# I=integral log(2-3t)/(t(1-t)); integrand decreases, so right rectangles lower.
Ilo=F(0)
for j in range(A+1,Y+1):
    t=F(j,D)
    x=1-3*t
    loglo=x-x*x/2+x**3/3-x**4/4+x**5/5-x**6/6
    Ilo+=loglo/(t*(1-t)*D)
log15lo,log15hi=logbounds(F(3,2))
Cold_hi=2*(log15hi-Ilo)

# Independent upper certificate for Lewulis's I <= .364.
# Monotone positive integrand: left rectangles, rational atanh upper,
# each rectangle rounded UP to the next 1e-10.
DI=24000
BI=10**10
IU=0
for j in range(DI//8,DI//3):
    t=F(j,DI)
    rect=logbounds(2-3*t,12)[1]/(t*(1-t)*DI)*BI
    IU+=(rect.numerator+rect.denominator-1)//rect.denominator
Ihi=F(IU,BI)
assert Ihi<F(364,1000)

# New unsigned lower uses BFI only on A2 exponent interval [1/5,1/4].
# Shifted integral gain exactly 2 log(3/2)-(100/57)log(185/128).
# Use the already independently certified Lewulis/R100 I<=.364.
Cnew_lo=4*log15lo-F(728,1000)-F(100,57)*logbounds(F(185,128))[1]

assert Jlo>F(12,100)
assert Cold_hi<F(1,10)
assert Jhi<F(21,100)
assert Cnew_lo>F(24,100)
assert Cnew_lo-Jhi>F(3,100)

print("certified I upper",Ihi)
print("old_guaranteed_coefficient_upper <", float(Cold_hi))
print("ordinary_signed_model_enclosure", float(Jlo), float(Jhi))
print("new_guaranteed_unsigned_lower >", float(Cnew_lo))
print("certified_gap_lower >", float(Cnew_lo-Jhi))
print("all rational assertions passed")

