#!/usr/bin/env python3
"""Replay fixed physical examples: exact integers and formal radicals only."""
from collections import Counter
from fractions import Fraction
from itertools import combinations
from math import gcd, prod
import json

def must(t):
    if not t: raise AssertionError("fixture mismatch")

# All integers tested for primality in this small census are <=512.
small_primes=(2,3,5,7,11,13,17,19)
def small_prime(n):
    must(2<=n<=512)
    return all(n==r or n%r!=0 for r in small_primes)

B=512
ps=[p for p in range(257,513) if p%30==23 and small_prime(p)]
must(ps==[263,293,353,383,443,503])
# Given leaves and decompositions, not a search for factorizations.
upper=(7,13,61,73,103)
must(all(q%6==1 and small_prime(q) and small_prime(q-2) for q in upper))
f={263:(5,53),293:(5,59),353:(5,71),383:(5,7,11),443:(5,89),503:(5,101)}
M={q:q for q in upper}
M.update({q-2:q for q in upper})
for n,children in ((53,(5,11)),(89,(7,13))):
    must(n%6==5 and small_prime(n) and n+2==prod(children) and len(children)>=2)
    M[n]=prod(M[c] for c in children)
for p in ps:
    must(p+2==prod(f[p]) and all(small_prime(q) for q in f[p]))
    M[p]=prod(M[q] for q in f[p])
E={p:gcd(p+2,M[p]) for p in ps}
must([E[p] for p in ps]==[1,1,1,7,1,1])
def price_fixture(cap):
    tags=[]
    for p in ps:
        # Literal two marginal divisibility tables and integral inverse of
        # Z_(d,e)=1_(d|e), applied to their same-row intersection.
        z=[0]+[int((p+2)%a==0 and M[p]%a==0) for a in range(1,B+3)]
        inv=z[:]
        for a in range(B+2,0,-1):
            inv[a]-=sum(inv[2*a::a])
        must(sum(t!=0 for t in inv)==1 and inv[E[p]]==1)
        tags.append(min(E[p],cap))
    blocks=Counter(tags)
    return [{'tag':d,'roots':n,'dyadic_exponent':(B//d).bit_length()-1,
             'exp_price_term':'sqrt('+str(Fraction(n,1<<((B//d).bit_length()-1)))+')'}
            for d,n in sorted(blocks.items())]

# For the six previously certified roots the common factor 14425 has
# the explicit six upper leaves 7 in R09 Repeated.lean; the rest are
# the following given true upper factors. Do not infer certification
# of the large primes from this small arithmetic replay.
P=(39558124673,42084519173,42180762773,42973214573,45717715073,45822267473)
extra=[a*b*c for a in (139,151) for b,c in ((109,181),(139,151),(109,193))]
LP=list(zip(P,[7**6*t for t in extra]))
must(all(p+2==14425*t and gcd(p+2,m)==t for (p,m),t in zip(LP,extra)))
def pair_table(items,baseE):
    yes=0
    for (p,m),(q,w) in combinations(items,2):
        g=gcd(p+2,q+2); b,c=(p+2)//g,(q+2)//g
        # M(g) is not needed to compare R; obtain supplied residual
        # envelopes using multiplicativity and explicit common labels.
        # Here baseE(g) is part of the given finite record.
        mg=baseE(g)
        must(m%mg==0 and w%mg==0)
        mb,mc=m//mg,w//mg; J=c*mb-b*mc
        must(gcd(abs(J),b*c)==gcd(mb,b)*gcd(mc,c))
        same=(p+2)//gcd(p+2,m)==(q+2)//gcd(q+2,w)
        must(same==(J%(b*c)==0)==(J==0))
        yes+=same
    return yes
def small_M(g):
    ff=next(f[p] for p in ps if (p+2)%g==0)
    v=1
    for q in ff:
        if g%q==0:
            g//=q;v*=M[q]
    must(g==1)
    return v
def large_M(g):
    must(g%14425==0)
    return 7**6*(g//14425)
pair_results=[pair_table([(p,M[p]) for p in ps],small_M),pair_table(LP,large_M)]
must(pair_results==[0,15])
print(json.dumps({'physical_window':[257,512],'starts':ps,'E':[E[p] for p in ps],
                  'Y_8':price_fixture(8),'Y_3':price_fixture(3),
                  'relative_pairs_checked':30,'matching_pairs_by_fixture':pair_results},indent=2))
