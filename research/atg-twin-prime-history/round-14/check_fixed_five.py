"""Replay supplied finite prime lists; no prime search or factor-discovery routine."""
from collections import Counter
from fractions import Fraction
from math import prod
import json

# Actual prime factors of D(q), with multiplicity, for these specific examples.
children = {5:[7], 7:[5], 11:[13], 13:[11], 17:[19], 19:[17], 23:[5,5],
            29:[31], 31:[29], 47:[7,7], 83:[5,17], 167:[13,13], 223:[13,17]}
for q, cs in children.items():
    assert q > 3 and q % 6 in (1,5)
    assert prod(cs) == (q-2 if q%6==1 else q+2)
    assert all(c in children for c in cs)

# Third coordinate = is a twin, not whether it passes the test.
pairs = [([5],[7], True), ([11],[13],True), ([17],[19],True),
         ([23],[5,5],False), ([29],[31],True), ([47],[7,7],False),
         ([83],[5,17],False), ([167],[13,13],False), ([13,17],[223],False)]

def valuations(qs, steps=6):
    out = []
    C = Counter(qs)
    for j in range(steps+1):
        out.append(C[5])
        D = C.copy()
        for q, v in C.items():
            for c in children[q]:
                D[c] += v
        C = D
    return out

def closed_without_five(qs):
    seen, todo = set(), list(qs)
    while todo:
        q = todo.pop()
        if q not in seen:
            seen.add(q)
            todo += children[q]
    return 5 not in seen

rows=[]
for xs, ys, twins in pairs:
    n,n2=prod(xs),prod(ys)
    assert n%6==5 and n2==n+2 and twins == (len(xs)==len(ys)==1)
    z=[a+b for a,b in zip(valuations(xs), valuations(ys))]
    rows.append({"n":n, "twin":twins, "v5_product_j0_through_j6":z,
                 "soft_weight_j3_lambda1":str(Fraction(1,5**z[3])),
                 "passes_every_depth":closed_without_five(xs+ys)})
assert {r["n"] for r in rows if r["passes_every_depth"] and not r["twin"]}=={167,221}
print(json.dumps(rows,indent=2))
