"""A finite explicit common tree (an illustration, not a numerical test of growth rates)."""
from math import isqrt,prod
import json
from pathlib import Path
from importlib.util import spec_from_file_location, module_from_spec
spec=spec_from_file_location('arith',Path(__file__).with_name('incident_coordinates.py'))
m=module_from_spec(spec);spec.loader.exec_module(m); primes=m.old.primes
DPT=2; edges=2**(DPT+1)-2; W0=30_030; lo=4_000_000; hi=7_000_000
wheel=list(primes(isqrt(hi)))
qs=[p for p in range(lo+(1-lo)%W0,hi,W0) if not any(p%l==0 for l in wheel if l*l<=p)]
offset=[0];qsel=[]
for v in range(1,edges+1):
    u=(v-1)//2
    def ok(p):
        z=offset[u]+p-1
        if p in qsel or any(abs(z-b)<2000 for b in offset):return False
        if v==edges and any((z-offset[(j-1)//2])%e in (0,2) for j,e in enumerate(qsel,1)):return False
        return True
    p=next(q for q in qs if ok(q));offset.append(offset[u]+p-1);qsel.append(p)
x,D=0,1
for l in [2,3]+wheel:
    residue=next(k for k in range(l) if all((k-s)%l not in (1,l-1) for s in offset))
    x,D=m.add_congruence(x,D,residue,l)
for j,p in enumerate(qsel,1):
    x,D=m.add_congruence(x,D,offset[(j-1)//2]+1,p)
assert x%6==0 and D>max(offset)
leaf=x-offset[-1]
assert all(leaf%p not in (1,p-1) for p in [2,3]+wheel+qsel)
readbacks={}
for i in (3,5,19):
    root=x+i*D
    for j,p in enumerate(qsel,1):
        u=(j-1)//2;src=root-offset[u];dst=root-offset[j]
        assert dst==src-(p-1) and src%p==1 and dst%p==2
        assert all(src%l not in (1,l-1) for l in [2,3]+wheel if l*l<=p)
        k=(src-1)//p;assert k==(dst-2)//p+1
        c=(x-offset[u]-1)//p
        assert (k-c)*pow(D//p,-1,p*p)%(p*p)==i
    assert all((root-s)//D==root//D for s in offset)
    readbacks[str(i)]=len(qsel)
print(json.dumps(dict(depth=DPT,nonroot_vertices=edges,leaves=2**DPT,
    prime_labels=qsel,offsets=offset,progression_bits=D.bit_length(),
    physically_distinct_nodes_three_origins=len({x+i*D-s for i in (3,5,19) for s in offset}),
    cofactor_decodings_per_origin=readbacks,
    designated_leaf_avoids_both_neighbors_at_all_pin_primes=True),indent=2))
