"""Independent radical vs. deletion-partition replay on the pinned marked cuts.

Run in this directory: python3 -B audit_partition.py
Standard library only. Integer label/partition checks are exact; price bounds
use real logs as printed diagnostics. No tensor functional is evaluated here.
"""
from collections import Counter, defaultdict
from importlib.util import module_from_spec, spec_from_file_location
from itertools import product
from math import exp, isclose, log, sqrt
from pathlib import Path
import json

R = Path(__file__).resolve().parents[1]
spec = spec_from_file_location("base", R / "twin-prime-sparse-gate-transfer/verify.py")
base = module_from_spec(spec)
spec.loader.exec_module(base)
W, A = 2 * sqrt(2), sqrt(2)

def audit(nxt, starts):
    assert len(starts) == len(set(starts))
    basins, walks, verts = defaultdict(list), {}, set()
    for s in starts:
        v, walk = s, []
        while v in nxt:
            walk.append(v)
            u, _ = nxt[v]
            assert u < v
            v = u
        walk.append(v)
        verts.update(walk)
        walks[s] = walk
        basins[v].append(s)
    edges = {v: nxt[v] for v in verts if v in nxt}
    # Compute valuations by explicitly constructing premeeting edge lists.
    U = {}
    for g in basins.values():
        for i, j in product(g, repeat=2):
            wi, wj = walks[i], walks[j]
            mj = set(wj)
            h = next(v for v in wi if v in mj)  # in particular can be sink
            U[i, j] = set(edges[v][1] for w in (wi, wj) for v in w[:w.index(h)])

    Z = sum(len(g)**A for g in basins.values())
    qs = sorted({q for u, q in edges.values()})
    checked, active = 0, 0
    floor_sum = 0.0  # sum over p of w log(Z/U_p); NOT the SAC sum
    sum_lower, sum_upper = [[0.0]*2 for _ in range(2)]
    for p in qs:
        # Independent construction: components of the undirected edge-deleted tree.
        adj = defaultdict(list)
        for v, (u, q) in edges.items():
            if q != p:
                adj[v].append(u)
                adj[u].append(v)
        cc = {}
        for t in verts:
            if t in cc:
                continue
            cc[t] = t
            stack = [t]
            while stack:
                v = stack.pop()
                for u in adj[v]:
                    if u not in cc:
                        cc[u] = t
                        stack.append(u)
        assert all((p in word) == (cc[i] != cc[j]) for (i,j), word in U.items())
        checked += len(U)
        z_u = 0.
        intervals = [[0.,0.] for _ in range(2)]
        for g in basins.values():
            z = len(g)**A
            parts = Counter(cc[i] for i in g)
            unit = sum(m**A for m in parts.values())
            z_u += unit
            for j, lam in enumerate((.25,2.)):
                q = exp(-lam*log(p)/W)
                intervals[j][0] += max(unit,q*z)
                intervals[j][1] += min(z,unit+q*z)
        split = any(i != j and p in U[i,j] for i,j in U)
        assert split == (not isclose(Z,z_u,rel_tol=1e-12))
        if split:
            active += 1
            floor_sum += W*log(Z/z_u)
            for j,(lo,hi) in enumerate(intervals):
                assert 0 < lo <= hi+1e-8 and hi <= Z+1e-8
                sum_lower[j] += max(0,W*log(Z/hi))
                sum_upper[j] += max(0,W*log(Z/lo))

    return dict(starts=len(starts),basins=len(basins),routed_primes=len(qs),
                splitting_primes=active,exact_triples=checked,
                large_lambda_sum=round(floor_sum,8),
                deficit_intervals=[[round(a,8),round(b,8)]
                                   for a,b in zip(sum_lower,sum_upper)])

def shift_control():
    # Exact cyclic covering, including nonsymmetric nonseparable valuations.
    cases = 0
    for ds, matrices in [(2, product(range(3),repeat=4)), (3,[(0,4,1,2,0,6,1,8,0)])]:
        for vs in matrices:
            for r in range(1,4):
                M = r*sum(vs)//(ds*ds)
                for u,v in product(product(range(ds),repeat=r), repeat=2):
                    costs=[sum(vs[((x+a)%ds)*ds+(y+b)%ds] for x,y in zip(u,v))
                           for a,b in product(range(ds),repeat=2)]
                    assert sum(costs) == r*sum(vs) and min(costs) <= M
                    cases += 1
    return cases

def main():
    out = {'exact_covering_word_pairs':shift_control()}
    for idx in (0,3,7,8):
        case=json.loads((R/"openai-tensor-arithmetic-core-round3"/f"marked-case-{idx}.json").read_text())
        lab, bd = base.graph(case['w'],case['J'])
        starts=[]
        for row in case['privateRows']:
            if row['origin'] not in case['protectedOrigins']: continue
            x = row['origin']-base.d(row['mark'])
            assert x == row['landing']
            while x >= row['landing']-case['cfg']['R']:
                assert x not in bd and lab[x]
                x -= base.d(lab[x][0])
            assert x==row['exit']
            starts.append(x)
        assert len(starts)==case['protected']
        for pol in ('least','greatest'):
            nxt={}
            for x,vals in lab.items():
                if x not in bd and vals:
                    q = vals[0] if pol=='least' else vals[-1]
                    nxt[x]=(x-base.d(q),q)
            out[f'{idx}:{pol}']=audit(nxt,starts)
    # Starts may include the root; repeated p-labels do not give extra valuation.
    out['repeat-root-control']=audit({14:(12,5),12:(10,7),13:(11,7),11:(10,5),10:(9,5)},
                                     [14,12,13,11,10,9])
    print(json.dumps(out,indent=2,sort_keys=True))

if __name__=='__main__':
    main()
