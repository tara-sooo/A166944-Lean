from fractions import Fraction as Q
aa=list(map(Q,(".04",".06",".07",".08",".10",".25")))
cc=list(map(Q,(".02",".02",".02",".01",".06",".87")))
assert sum(cc)==1
B=Q(".5709"); v=Q(".01")
s0=sum(c*d/max(a,b) for a,c in zip(aa,cc) for b,d in zip(aa,cc))
def minlin(a,t): return min(1,t/a)
def h1(t): return sum(c*minlin(a,t) for a,c in zip(aa,cc))
def w(t):
    if t<=Q(".07"): return Q("5.105")**2*Q(".07")*t
    return (Q(".87")*minlin(Q(".25"),t)+Q(".13")*minlin(Q(".08"),t))**2
mesh=100000
scale=10**13
total=0
for j in range(mesh//100,mesh//10):
    l,h=Q(j,mesh),Q(j+1,mesh)
    cell=2*(h-l)*max(0,w(h)-h1(l)**2)/(l*(B-l))
    up=cell*scale
    total+=(up.numerator+up.denominator-1)//up.denominator
S=s0+Q(total,scale)
g=Q(325499496680,10**12)
whole=2*S*g
assert whole<Q("2.79793")
print("primary exact",s0,float(s0))
print("completion upper",float(Q(total,scale)))
print("s and whole upper",float(S),float(whole))
