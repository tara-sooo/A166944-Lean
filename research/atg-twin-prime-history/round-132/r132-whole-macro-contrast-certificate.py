from fractions import Fraction as F
q=lambda x:F(str(x))
x=F(33,16);u=(x-1)/(x+1)
lo=2*sum((u**(2*j+1)/(2*j+1) for j in range(50)),F(0))
hi=lo+2*u**101/(101*(1-u*u))
slo=q(.448595)
c=(1-hi)*slo
k=F(1,2)+F(3,2)*hi
# actual criterion after ordinary rough deletion and tiny-label error
assert c>q(.12384)
assert k<q(1.58588)
# for an upper .12 along unbounded slabs, retain explicit asymptotic slack
assert (c-q(.12)-q(1e-25))/k>q(.0024)
# Here a_*>1/2, so a(1-a) decreasing; hi gives the lower.
mdl=4*hi*(1-hi)
assert mdl>q(.79944)
print("a_*:",float(lo), "macro signal lower:",float(c), "twin coefficient upper:",float(k))
print("lower coefficient at .12 criterion:",float((c-q(.12))/k))
print("matched-block model macro contrast lower:",float(mdl))
