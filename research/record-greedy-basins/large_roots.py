#!/usr/bin/env python3
"""Complete inverse BFS on deterministic large twin roots; requires sympy."""
from collections import deque
from functools import lru_cache
from math import isqrt
from sympy import factorint, isprime, __version__
import json

@lru_cache(maxsize=None)
def fac(n):
    assert 1 <= n < 2**64
    f = {int(q): int(e) for q,e in factorint(n).items()}
    product = 1
    for q,e in f.items():
        assert isprime(q)
        product *= q**e
    assert product == n
    return tuple(sorted(f))

def p(x):
    return min(fac(x-1)[0], fac(x+1)[0])

def d(q):
    return q-1 if q%6 == 1 else q+1

def children(y):
    s=set(fac(y))
    s.update(q for q in fac(y-2) if q%6==1)
    s.update(q for q in fac(y+2) if q%6==5)
    for q in sorted(s):
        if q<5 or y<q*q-q-2: continue
        x=y+d(q)
        if p(x)==q:
            assert q*q<=x+1 and x-d(q)==y
            yield x,q

def root_from(a):
    B=((a+5)//6)*6
    while not (isprime(B-1) and isprime(B+1)):
        B+=6
    return B

print('sympy', __version__, flush=True)
for scale in (8,10,12,14,16):
    for offset in (0, 1234567):
        B=root_from(10**scale+offset)
        seen={B:0}; todo=deque([B]); high=0; closed=True
        while todo:
            y=todo.popleft()
            for x,q in children(y):
                assert x not in seen # deterministic parent
                seen[x]=seen[y]+1
                high=max(high,q)
                todo.append(x)
            if len(seen)>100000:
                closed=False; break
        n=max(seen); gap=n-B
        print(json.dumps(dict(B=B,nodes=len(seen),max=n,span=gap,depth=max(seen.values()),max_label=high,span_over_sqrt=gap/B**.5,closed=closed,first_high=high>=B-1)),flush=True)
        fac.cache_clear()
