"""Exact stencil and Bernstein upper for the same F as combined-low-atoms.
No actual density calculation is performed by the polynomial code."""
from fractions import Fraction as Q
from math import comb

F={5:Q(61,2),7:-Q(101,2),9:Q(21)}
# Other endpoint heights (a,b,c)=(t*b,b,1-t*b-b).
# W=1-F(1-a)-F(1-b)-F(1-c)+F(a)+F(b)+F(c).
poly={(0,0):Q(1)}
def add_F(sign,alpha,beta,gamma):
    for d,fc in F.items():
        for i in range(d+1):
            for j in range(d-i+1):
                term=sign*fc*comb(d,i)*comb(d-i,j)*alpha**(d-i-j)*beta**i*gamma**j
                ij=(i,i+j)
                poly[ij]=poly.get(ij,Q(0))+term
for args in [
    (-1,1,-1,0),(-1,1,0,-1),(-1,0,1,1),
    (1,0,1,0),(1,0,0,1),(1,1,-1,-1)]:
    add_F(*args)
R={}
for (i,j),v in poly.items():
    if not v:continue
    assert i>=1 and j>=2
    R[i-1,j-2]=v
# Divide by c=1-(1+t)b as a polynomial in b with coefficients in Q[t].
H={}; previous={}
for j in range(max(k for i,k in R)+1):
    col={i:v for (i,k),v in R.items() if k==j}
    for i,v in previous.items():
        col[i]=col.get(i,Q(0))+v
        col[i+1]=col.get(i+1,Q(0))+v
    previous={i:v for i,v in col.items()if v}
    for i,v in previous.items():H[i,j]=v
assert not previous
# Check product gives R exactly, not just interpolation values.
check={}
for (i,j),v in H.items():
    for ii,jj,vv in [(i,j,v),(i,j+1,-v),(i+1,j+1,-v)]:
        check[ii,jj]=check.get((ii,jj),Q(0))+vv
assert {ij:v for ij,v in check.items() if v}==R
n=max(i for i,j in H);m=max(j for i,j in H)
assert (n,m)==(6,6)
def bernstein(lo,hi):
    C=[[Q(0) for h in range(m+1)]for i in range(n+1)]
    for (i,j),v in H.items():
        for h in range(j+1):
            C[i][h]+=v*comb(j,h)*lo**(j-h)*(hi-lo)**h
    return [[sum(C[k][h]*Q(comb(i,k),comb(n,k))*Q(comb(j,h),comb(m,h))
                 for k in range(i+1)for h in range(j+1))
             for j in range(m+1)]for i in range(n+1)]
B1=max(map(max,bernstein(Q(0),Q(1,500))))
B2=max(map(max,bernstein(Q(1,500),Q(1,2))))
assert B1==1 and B2<0
print('P x E3 exact quotient degrees',n,m)
print('Bernstein maxima:',B1,B2,float(B2))
# Same certified tiny-corner budget as combined-low-atoms; unordered
# pins give 1/2 and the two possible orientations give 2.
cap=Q('.02')*12/7
assert Q('.9359')-cap>Q('.9016')
print('positive P x E3 cap:',float(cap))
print('augmented global low-atom signed upper < -.9016 M')
