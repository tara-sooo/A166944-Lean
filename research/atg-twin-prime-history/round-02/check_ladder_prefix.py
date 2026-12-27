"""Practical exact-prime checks on the supplied ladder and the self-contact pin algebra.
The practical CRT dimensions and cutoffs do not instantiate asymptotic L,T,h.
Pass the path to the supplied verify_fork_ladders.py as the single argument.
"""
from contextlib import redirect_stdout
from itertools import product
from io import StringIO
import json,runpy,sys
with redirect_stdout(StringIO()):
    z=runpy.run_path(sys.argv[1])
u=z["u"];tips=list(zip(z["t"],z["c"]))+list(zip(z["z"],z["d"]))
P=[p for p in z["primes"](40000) if p>=5]
def disp(p):return p-1 if p%6==1 else p+1
memo={}
def prefixes(s,h):
    level=[(s,())];out=list(level)
    for _ in range(h):
        expanded=[]
        for a,word in level:
            if a not in memo:
                pins=[p for p in P if (u+a)%p in (1,p-1)]
                memo[a]=[p for p in pins if p<=pins[0]**2] if pins else []
            for p in memo[a]:
                assert p<=z["w"] and (u+a)%p in (1,p-1)
                expanded.append((a-disp(p),word+(p,)))
        level=expanded;out+=level
    return out
R=[prefixes(a,3) for a,_ in tips]
for i in range(len(R)):
    for j in range(i):
        assert not ({a for a,_ in R[i]}&{b for b,_ in R[j]})
# Exhaust the algebraic constraints independently, without claiming that
# arbitrary shifts satisfying the two pin congruences are actual path words.
cases=[0,0]
Q=[p for p in P if p<=53 and p%6==1]
for lam,mu in product(Q,repeat=2):
    if lam==mu:continue
    for D in range(0,1200,6):
        for vpin in (-1,1):
            # The own arm is at v−(lam−1)−D. Both sites have a pin iff:
            if (vpin+1-D)%lam in (1,lam-1):
                assert all(c-D!=0 for c in (-1,1,3))
                assert any((c-D)%lam==0 for c in (-1,1,3));cases[0]+=1
            # Another arm is v+C−mu+1−D, C independent of distinguished primes.
            for C in (-150,-18,0,36,102):
                K=vpin+C+1-D
                if (K-mu)%lam in (1,lam-1):
                    assert mu%lam in ((K-1)%lam,(K+1)%lam);cases[1]+=1
print(json.dumps(dict(practical_ladder_tips=len(tips),depth=3,label_cap=40000,
    legal_prefix_counts=list(map(len,R)),distinct_queried_physical_sites=len(memo),
    other_tip_contact_pairs=0,own_pin_algebra_cases=cases[0],other_pin_algebra_cases=cases[1])))

# An independent reachable-set replay with a counted-label clock.
for s,_ in tips:
    assert (u+s)%6==0
sets=[]
for s,_ in tips:
    st=[(s,0)];seen=set();V=set()
    while st:
        x,j=st.pop()
        if (x,j) in seen:continue
        seen.add((x,j));V.add(x)
        if x not in memo:
            pins=[p for p in P if (u+x)%p in (1,p-1)]
            memo[x]=[p for p in pins if p<=pins[0]**2] if pins else []
        for p in memo[x]:
            if p<=7:assert (u+x)//210==(u+x-disp(p))//210
            if j+(p>7)<=2:st.append((x-disp(p),j+(p>7)))
    sets.append(V)
assert all(not x&y for i,x in enumerate(sets) for y in sets[:i])
print(json.dumps(dict(mode="counted-label",label_cap=40000,small_cap=7,counted_moves=2,
                      reachable_set_sizes=list(map(len,sets)),pairwise_intersections=0)))
