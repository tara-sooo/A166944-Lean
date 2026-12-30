from fractions import Fraction as F
def q(s): return F(str(s))
def loglo(x):
    t=(x-1)/(x+1)
    assert t>=0
    return 2*sum((t**(2*k+1)/(2*k+1) for k in range(20)),F(0))
def credit(b):
    z=q(.218); C=q(.48)-2*z; U=1-b-4*z
    assert U>2*C and b<=q(.009) and b<q(.01)
    D3=z*z*(1-b-2*z); D4=z**3*(1-b-3*z)
    ref=10*q(.72391)*loglo((q(.5)-b)/z-1)
    E2=(q(.02)+b)/((q(.46)-b)*(q(.52)-b))
    E3=C*C/(4*D3)
    EF=C**3/(6*D4)
    ET=(C**3/24+max(3*C-U,0)**3/72)/D4
    return ref-q(4.094)*(q(2.5)*(E2+E3)+5*EF+q(47.5)*ET)
d=F(1,3650); endpoints=[d]
while endpoints[-1]<q(.007): endpoints.append(min(q(.007),endpoints[-1]+q(.0001)))
totals=[F(0)]*4; counts=[0]*4
for i in range(1,len(endpoints)):
    for j in range(i,len(endpoints)):
        b=endpoints[i]+endpoints[j]
        if b>q(.009): continue
        v=credit(b)
        if v<=0: continue
        mass=v*loglo(endpoints[i]/endpoints[i-1])*loglo(endpoints[j]/endpoints[j-1])*(1 if i==j else 2)
        tests=[True,endpoints[j-1]>q(.005),endpoints[i-1]+endpoints[j-1]>q(.005),endpoints[j-1]>q(.004)]
        for k,keep in enumerate(tests):
            if keep: totals[k]+=mass; counts[k]+=1
assert counts==[1122,171,593,406]
for total,lb in zip(totals,[q(2.6033),q(.05117),q(.1796),q(.1749)]): assert total>lb
print(counts)
print([float(t) for t in totals])
