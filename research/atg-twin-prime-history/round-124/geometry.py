"""Exhaust the two finite incidence problems and check the second moments."""
from fractions import Fraction as Q
from itertools import combinations, product
from collections import Counter
from math import comb, factorial
import json


def check(test):
    if not test:
        raise ArithmeticError("incidence or moment check")


def four_graph():
    edges = [set(e) for e in combinations(range(4),2)]
    labels = Counter()
    for word in product(range(3),repeat=6):
        F = [e for e,w in zip(edges,word) if w==1]
        G = [e for e,w in zip(edges,word) if w==2]
        if any(not a&b for a in F for b in F+G):
            continue
        f,g = len(F),len(G)
        check(2*f+g<=6)
        if f in (1,2) and 2*f+g==6:
            check(all(sum(k in e for e in G)==g//2 for k in range(4)))
        if f==3:
            check(sorted(sum(k in e for e in F) for k in range(4)) in
                  ([0,2,2,2],[1,1,1,3]))
        labels[f,g]+=1
    # Families consisting just of short edges.
    check(labels[2,0]==12 and labels[3,0]==8)
    return {f"{i},{j}":labels[i,j] for i,j in sorted(labels)}


def five_graph():
    triples = [set(t) for t in combinations(range(5),3)]
    pairs = [set(p) for p in combinations(range(5),2)]
    counts = Counter()
    for mask in range(1<<10):
        family = [t for i,t in enumerate(triples) if mask>>i&1]
        if any(len(a&b)<2 for a,b in combinations(family,2)):
            continue
        n = len(family)
        check(n<=4)
        if n==4:
            check(len(set.union(*family))==4)
        excess = sum(max(0,sum(p<=t for t in family)-1) for p in pairs)
        check(excess<=comb(n,2))
        counts[n]+=1
    return dict(sorted(counts.items()))


def moments():
    # Uniform simplex, total one, first n-1 coordinates free.
    def simplex(n, powers):
        num = factorial(n-1)
        for k in powers:
            num *= factorial(k)
        return Q(num,factorial(n-1+sum(powers)))

    for n in [4,5]:
        check(comb(n,2)*simplex(n,[1,1])==Q(n-1,2*(n+1)))
    # Triangle x+y<=C with third coordinate U-x-y.
    a = 2*simplex(3,[1])
    b = 2*simplex(3,[2])+simplex(3,[1,1])
    check((a,b)==(Q(2,3),Q(5,12)))
    # Wedge 0 <= x <= 1, 0 <= y,z <= 1-x. Integrate the square
    # cross-section then evaluate the resulting beta integral.
    def wedge(i,j,k):
        return Q(factorial(i)*factorial(2+j+k),
                 (j+1)*(k+1)*factorial(3+i+j+k))
    vol = wedge(0,0,0)
    check(vol==Q(1,3))
    p = (wedge(1,0,0)+2*wedge(0,1,0))/vol
    q = (wedge(2,0,0)+2*wedge(0,2,0)+2*wedge(1,1,0)+wedge(0,1,1))/vol
    check((p,q)==(1,Q(4,5)))
    return dict(triangle=[str(a),str(b)],wedge=[str(p),str(q)])


if __name__=="__main__":
    print(json.dumps(dict(four=four_graph(),five=five_graph(),moments=moments()),indent=2))
