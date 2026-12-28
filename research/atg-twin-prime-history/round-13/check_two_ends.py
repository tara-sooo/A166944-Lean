"""Finite arithmetic on six supplied small prime histories, not a distribution test."""
import json
from fractions import Fraction
from math import prod, gcd

# Actual p, explicitly supplied first-generation children and lower end of each terminal occurrence.
rows = [(11,[13],[11]), (23,[5,5],[5,5]), (47,[7,7],[5,5]),
        (89,[7,13],[5,11]), (257,[7,37],[5,5,5]), (263,[5,53],[5,5,11])]
expected = [(13,1),(1,25),(49,1),(91,1),(7,37),(1,265)]
ans=[]
for (p,children,low),(E,R) in zip(rows,expected):
    n=p+2; hi=[t+2 for t in low]; D=lambda q:q-2 if q%6==1 else q+2
    assert prod(children)==n
    m=prod(hi); e=gcd(n,m); r=n//e; assert (e,r)==(E,R)
    W=Fraction((p+2)*prod(low),p*m); assert 0<W<=1
    assert (W==1)==(p==11)
    gamma_n=n*prod(D(q) for q in children); gamma_p=p*D(p)
    tests={}
    for prime_list in ([2,3,5],[2,3,5,7],[2,3,5,7,11]):
        wheel=prod(prime_list); gp=gcd(gamma_p,wheel)==1; gn=gcd(gamma_n,wheel)==1
        assert gn==all(gcd(q*D(q),wheel)==1 for q in children)
        tests[str(prime_list[-1])]=int(gp and gn)
    ans.append(dict(p=p,children=children,lower=low,upper_product=m,E=e,R=r,W=str(W),Gamma_neighbour=gamma_n,accepted_at_cutoff=tests))
print(json.dumps(ans,indent=2))
