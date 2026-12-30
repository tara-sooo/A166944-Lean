"""Outward rational check of the ordinary-level two-pin credit, using fixed strips."""
from fractions import Fraction as F
def q(s): return F(str(s))
def loglo(x):
    assert x>=1
    t=(x-1)/(x+1)
    return 2*sum((t**(2*k+1)/(2*k+1) for k in range(20)),F(0))
def credit(b):
    z=q(.22); C=q(.48)-2*z; U=1-b-4*z
    assert U>2*C and b<=q(.006) and b<q(.01)
    D3=z*z*(1-b-2*z); D4=z**3*(1-b-3*z)
    ref=10*q(.72391)*loglo((q(.5)-b)/z-1)
    E2=q(.02)/((q(.46)-b)*q(.52))
    E3=C*C/(4*D3)
    EF=C**3/(6*D4)
    ET=(C**3/24+max(3*C-U,0)**3/72)/D4
    B12=b/((q(.48)-b)*(q(.52)-b))
    B13=b*(q(.52)+b-2*z)/(2*D3)
    B23=b*C/(2*D3)
    B24=b*C*(q(.52)-2*z)/(4*D4)
    debit=q(4.094)*(q(2.5)*(E2+E3)+5*EF+q(47.5)*ET+3*(B12+B13)+19*(B23+B24))
    return ref-debit
d=F(1,3650)
endpoints=[d]
while endpoints[-1]<q(.003): endpoints.append(min(q(.003),endpoints[-1]+q(.0001)))
total=F(0); retained=[]
for i in range(1,len(endpoints)):
    for j in range(i,len(endpoints)):
        b=endpoints[i]+endpoints[j]
        v=credit(b)
        if v<=0: continue
        retained.append((i,j))
        total+=v*loglo(endpoints[i]/endpoints[i-1])*loglo(endpoints[j]/endpoints[j-1])*(1 if i==j else 2)
assert len(retained)==156
assert total>q(.9004)
print("retained strip pairs:",len(retained))
print("proved lower exceeds .9004 H; approximate rational lower:",float(total))
print("maximum total pin exponent:",float(max(endpoints[i]+endpoints[j] for i,j in retained)))
