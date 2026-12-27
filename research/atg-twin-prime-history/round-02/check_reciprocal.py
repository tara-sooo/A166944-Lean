"""Exact finite counterchecks for reciprocal-kernel.md, Python 3.10+, no nonstandard packages."""
from collections import Counter, defaultdict
from fractions import Fraction
from importlib.util import module_from_spec, spec_from_file_location
from itertools import product
from math import prod
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[2]
spec = spec_from_file_location("packet", ROOT / "atg-twin-prime-history/verify.py")
base = module_from_spec(spec)
spec.loader.exec_module(base)

def snapshot(case, labels, boundary, starts, policy):
    nxt, _, _ = base.routing(labels, boundary, starts, policy, set())
    history, keys, homes, by = {}, {}, {}, defaultdict(list)
    for s in starts:
        x, h = s, []
        while x in nxt:
            y, q = nxt[x]
            assert x % 6 == y % 6 == 0 and y == x-base.d(q)
            h.append((x, q)); x = y
        history[s] = h
        keys[s] = set(a for a, q in h)|{x}
        homes[s] = x
        by[x].append(s)
    sizes, checks, off_peak, minor_sizes = [], 0, Fraction(), []
    for end, g in by.items():
        sizes.append(len(g))
        edges = {x:(x-base.d(q),q) for s in g for x,q in history[s]}
        ps = set(q for y,q in edges.values())
        # Independently compute p-deletion component names by directed-tree recurrence.
        row, comp = {}, {}
        for p in ps:
            comp[p] = z = {end:end}
            for x in sorted(edges):
                y,q = edges[x]; z[x]=x if q==p else z[y]
            for b in {z[i] for i in g}:
                row[p,b] = {i for i in g if z[i]==b}
        # Produce a triangular unit minor by exact combinatorial pivoting.
        pending=set(g); avail=list(row.values())+[set(g)]
        pivots=0
        while pending:
            which=next(v for v in avail if len(v&pending)==1)
            one,=which&pending; pending.remove(one); pivots+=1
        minor_sizes.append(pivots)
        for i in g:
            off=Fraction()
            for j in g:
                meet=max(keys[i]&keys[j])
                factors={q for s in (i,j) for x,q in history[s] if x>meet}
                assert factors=={p for p in ps if comp[p][i]!=comp[p][j]}
                c=prod(factors)
                assert i//(6*c)==j//(6*c)
                assert c>=1+abs(i-j)//6
                if i!=j:
                    assert c>=5
                    off+=Fraction(1,c*c)
                checks+=1
            assert off<=Fraction(18,25)
            off_peak=max(off_peak,off)
    return dict(starts=len(starts), occupied=len(by), basin_sizes=sorted(sizes),
                ordered_pairs_checked=checks, triangular_pivots=sum(minor_sizes),
                peak_row_exceeds_one_hundredth=off_peak>Fraction(1,100))

def counterexample():
    w,J=97,384
    labels,bound=base.parent.graph(w,J)
    for x in sorted(labels):
        if x in bound: continue
        for q in labels[x]:
            y=x-base.d(q)
            if y in bound:
                assert (q**4-1)%q==q-1 and (x*x-1)%q==0
                return dict(w=w,cut=J,starts=[x,y],same_boundary_terminal=y,
                            label=q,scaled_determinant=q**4-1,determinant_mod_label=q-1)
    raise AssertionError("no example")

if __name__=="__main__":
    if not __debug__: raise SystemExit("Python assertions must be on")
    res={"single_legal_boundary_edge":counterexample(),"round3":{}}
    for idx in (0,3,7,8):
        case=json.loads((ROOT/"openai-tensor-arithmetic-core-round3"/f"marked-case-{idx}.json").read_text())
        labels,bound=base.parent.graph(case["w"],case["J"])
        starts=[r["exit"] for r in case["privateRows"] if r["origin"] in case["protectedOrigins"]]
        assert len(set(starts))==len(starts)==case["protected"]
        for policy in ("least","greatest"):
            res["round3"][f"{idx}:{policy}"]=snapshot(case,labels,bound,starts,policy)
    print(json.dumps(res,indent=2))
