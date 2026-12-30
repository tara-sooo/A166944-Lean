from fractions import Fraction as Q
from math import isqrt
def log_interval(x,n=80):
    z=(x-1)/(x+1)
    p=sum(2*z**(2*k+1)/(2*k+1) for k in range(n))
    return p,p+2*z**(2*n+1)/((2*n+1)*(1-z*z))
assert log_interval(Q(3))[1]<Q('1.09861229')
bins=[(Q(i,100),Q(i+1,100)) for i in range(1,25)]+[(Q(1,4),Q(1,4))]
mass=[]
for a,b in bins[:-1]:
    m=(b-a)*(1/(1-a)+1/(1-b))
    l=min(a,Q('.079'));r=min(b,Q('.079'))
    m+=Q('.712')*(r-l)*(1/(Q('.5')-l)+1/(Q('.5')-r))
    mass.append(m)
mass.append(Q('1.09861229')/2)
def sqrt_up(q):
    den=100000
    z=isqrt(q.numerator*den**2//q.denominator)
    if Q(z*z,den**2)<q:z+=1
    return Q(z,den)
def k(i,j):
    if i==j:return Q(1)
    if i>j:i,j=j,i
    return min(Q(1),sqrt_up(bins[i][1]/bins[j][0]))
f=[482,578,650,705,750,785,814,838,859,878,896,911,926,939,951,961,971,979,986,992,998,1002,1006,1009,1000]
rows=[sum(k(i,j)*mass[j]*f[j] for j in range(len(f)))/f[i] for i in range(len(f))]
assert max(rows)<Q('.985')
assert Q('.06966')/Q('.09789') < Q('.712')
cap=Q('.04')**3*Q('.08')/(24*Q('.08')**3*Q('.18')*Q('.44'))*2/175*Q(23,4)
net=Q(125,178)*Q('.06966')/136
assert cap<Q('.000345725')<Q('.0003596')<net
print("common-cell continuum norm upper",float(max(rows)))
print("net closure functional lower",float(net))
print("old direction capacity",float(cap))
print("strict margin",float(net-cap))
