"""Finite local-algebra tests for full-tree.md (Python 3.10+).
Useful for the extra pinned modulus and the ancestor/source case j=0.
No finite check here proves a limiting sieve estimate.
"""
from math import gcd,prod
from itertools import product
from collections import Counter
import json

def run():
    stats=Counter()
    for l in (11,13,17,19,23):
        for j,ep,er,a in product((0,1),(-1,1),(-1,1),range(l)):
            # a=(Delta-P) mod l
            forbidden=sum(
                R*(v+j)*(R*(v+j)-2*er)*(R*v-a)*(R*v-a-2*ep)%l==0
                for R,v in product(range(l),repeat=2))
            assert forbidden<=5*l
            if j==1:
                assert 5*l-8 <= forbidden <=5*l-4
                stats['different_j_one_sieve_fields']+=1
            else:
                n=len({0,(2*er)%l,a,(a+2*ep)%l})
                assert forbidden==l+n*(l-1)
                if n==4: stats['different_j_zero_regular_fields']+=1
                else:
                    assert any((a+c)%l==0 for c in (0,-2,2,-4,4))
                    stats['different_j_zero_exceptional_fields']+=1
    # At a distinct pair of pinned shifts: allow a nonunit or zero target
    # for the small modulus, while the product class at P remains nonzero.
    for P,K,delta,H in product((11,13,17),(1,5,7,35),(-4,-1,1,4),range(8)):
        assert gcd(P,K)==1 and delta%P
        classes=[(R,v) for R,v in product(range(K),repeat=2)
                 if gcd(R,K)==1 and (R*v-H)%K==0]
        assert len(classes)==sum(gcd(r,K)==1 for r in range(K))
        for d in (1,2,3):
            D=K*d; inv=pow(D,-1,P)
            for (rK,vK) in classes[::max(1,len(classes)//3)]:
                r0,v0=rK+K,vK  # a fixed compatible residue pair modulo K*d
                for i,k in product(range(-2,9),range(-1,8)):
                    R=r0+D*i; v=v0+D*k
                    assert (R*v-H)%K==0 and gcd(R,K)==1
                    assert ((R*v-delta)%P==0)==(
                         ((i+r0*inv)*(k+v0*inv)-delta*inv*inv)%P==0)
                    stats['different_small_modulus_hyperbola_point_tests']+=1
    # Equal shifts: check the exact splitting criterion, including cases
    # where K_0>K_1, K_0=1, K_1=1, and T has no inverse mod K_0.
    for K in (1,5,7,35):
        for H in range(K):
            k0=gcd(K,H); k1=K//k0
            for T in range(1,2*K+2):
                allowed=sum((p*r*T-H)%K==0
                            for p in range(K) if gcd(p,K)==1
                            for r in range(K) if gcd(r,K)==1)
                # Unit pairs at k0 are unrestricted once T is 0 there.
                phi0=sum(gcd(u,k0)==1 for u in range(k0))
                phi1=sum(gcd(u,k1)==1 for u in range(k1))
                predicted=phi0**2*phi1 if T%k0==0 and gcd(T,k1)==1 else 0
                assert allowed==predicted
                stats['equal_shift_exact_small_modulus_cases']+=1
    # Direct six-form count on a squarefree local test omitted when l|T.
    for l,T,ep,er in product((11,13,17),(1,2,3,5),(-1,1),(-1,1)):
        count=sum(p*r*(r*T+1)*(p*T+1)*(p*(r*T+1)-2*ep)*(r*(p*T+1)-2*er)%l==0
                  for p,r in product(range(l),repeat=2))
        assert 6*l-16 <= count <= 6*l-2
        stats['equal_six_form_fields']+=1
    return dict(sorted(stats.items()))
if __name__=='__main__':
    if not __debug__: raise SystemExit('Assertions required')
    print(json.dumps(run(),indent=2))
