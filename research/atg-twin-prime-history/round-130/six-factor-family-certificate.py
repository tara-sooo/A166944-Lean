"""Exact 6-slot monotone short-triple incidence certificate."""
from itertools import combinations
from fractions import Fraction as Q
from collections import Counter
T=list(combinations(range(6),3))
M=[sum(1<<i for i in t) for t in T]
idx={m:i for i,m in enumerate(M)}
pred=[sum(1<<j for j,t in enumerate(T)
          if all(a<=b for a,b in zip(t,u))) for u in T]
comp=[idx[63^m] for m in M]
count=Counter()
max_other=None
exceptions=[]
for mask in range(1,1<<20,2):
    ii=[i for i in range(20) if mask>>i&1]
    if any((pred[i]&mask)!=pred[i] or (mask>>comp[i])&1 for i in ii):
        continue
    tr=[T[i] for i in ii]
    n=len(tr); E={p for t in tr for p in combinations(t,2)}; U=len(E)
    assert n<=10 and U>=n
    count[n]+=1
    ni=[sum(i in t for t in tr) for i in range(6)]
    di=[sum(i in p for p in E) for i in range(6)]
    ci=[max(0,a-b) for a,b in zip(ni,di)]
    beta=max(Q(sum(ci[j:]),6-j) for j in range(6))
    C=U-4-n
    bound=C*(1 if C>=0 else Q('.98'))+Q('1.5')*n-U-Q('4.5')+beta+Q('.54')*(15-U)
    if bound>=0:
        exceptions.append((n,U,tr,bound))
    else:
        max_other=bound if max_other is None else max(max_other,bound)
assert sum(count.values())==35
assert len(exceptions)==1
n,U,tr,bound=exceptions[0]
assert n==U==10 and tr==list(combinations(range(5),3))
assert bound==Q(71,75)
assert bound-Q('4.5')<0 and bound-Q('.54')*(15-U)<0
assert max_other==Q(-11,150)
print('nonempty shifted complement-free families by size',sorted(count.items()))
print('worst nonexception upper',max_other)
print('exception',n,U,bound)
print('exception without extra upper pairs:',bound-Q('.54')*(15-U))
print('exception with second lower triple:',bound-Q('4.5'))
