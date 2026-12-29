"""Exact integer certificate, no floating point.
Upper bounds every unit column of the prime-gated
signed cofactor-path transfer at M=385, s=6/5.
"""
from math import gcd
from fractions import Fraction
M=385
H=6*M
D=10**8

def upper_num(a,k):
    # Return integer U with a^(-k/5) <= U/D.
    lo,hi=0,D
    while hi-lo>1:
        m=(lo+hi)//2
        if pow(m,5)*pow(a,k)>=pow(D,5):
            hi=m
        else:
            lo=m
    assert pow(hi,5)*pow(a,k)>=pow(D,5)
    return hi

# Signed six-unit residues r(a)=e(a)*a.
# Each u mod M receives exactly two progressions of a>=5.
a1={}
a5={}
for a in range(5,H+5):
    if a%6==1:
        a1.setdefault(a%M,a)
    if a%6==5:
        a5.setdefault(-a%M,a)
assert len(a1)==len(a5)==M

# First two terms plus decreasing-integral tail:
# sum_{n>=0}(a+Hn)^(-6/5) <=
# a^(-6/5)+(a+H)^(-6/5)+5/H*(a+H)^(-1/5).
# F[u] is H*D times a rational upper for both progressions.
F=[]
for u in range(M):
    z=0
    for a in (a1[u],a5[u]):
        z+=H*(upper_num(a,6)+upper_num(a+H,6))+5*upper_num(a+H,1)
    F.append(z)
rows=[]
for b in range(M):
    if gcd(b,M)==1:
        rows.append((sum(F[u] for u in range(M)
                         if gcd((2-u*b)%M,M)==1),b))
maximum,b=max(rows)
assert maximum < H*D
assert Fraction(maximum,H*D)==Fraction(5612044919,5775000000)
print("maximum rational column upper:",Fraction(maximum,H*D),
      "at child unit",b)
