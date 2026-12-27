"""Finite exact checks for wedge.md; Python standard library only.

Usage: python3 -B check_wedge.py /path/to/A166944-Lean
No constant in a paper asymptotic bound is estimated from this check.
"""
from collections import Counter, defaultdict
from functools import lru_cache
from importlib.util import spec_from_file_location, module_from_spec
from pathlib import Path
import json, sys

def check(w, J, B, S, T, graph, d):
    assert S%6 == 0 and B > 2*S+5
    labels, boundary=graph(w,J)
    outgoing={x: [(q,x-d(q)) for q in qs] for x,qs in labels.items() if x not in boundary and qs}
    into=defaultdict(list)
    for x,edges in outgoing.items():
        for q,y in edges:
            assert y in labels and x > y and (x*x-1)%q==0
            if q>=B: into[y].append((x,q))
    stats=Counter(); flags=set(); repeated=None; distinct=None
    for z, entries in into.items():
        for xq,q in entries:
            for h in range(-S,S+1,6):
                for xr,r in into.get(z+h,()):
                    if xq==xr: continue
                    assert q!=r
                    if max(q,r)>=T:
                        flags.update(((xq,q),(xr,r)));stats['mixed_pair_flags_witnesses']+=1
                    for t in range(0,S+1,6):
                        for xp,p in into.get(xq+t,()):
                            if xp==xr: continue
                            assert xp!=xq and p!=q
                            assert (xp,xq,xr)==(z+d(q)+t+d(p),z+d(q),z+h+d(r))
                            if p==r:
                                A=d(q)+t-h
                                assert A==xp-xr and A%6==0 and A!=0
                                assert (A*(A-2)*(A+2))%p==0
                            if max(q,r)<T:
                                flags.update(((xq,q),(xr,r)));stats['low_triple_flags_witnesses']+=1
                            stats['geometric_relaxation_total']+=1
                            stats['geometric_repeated']+= int(p==r)
    @lru_cache(None)
    def tails(v, budget):
        res=[(v,)]
        for s,y in outgoing.get(v,()):
            if v-y<=budget:
                res.extend((v,)+t for t in tails(y,budget-(v-y)))
        return res
    # Independent, forward, actual-edge enumeration on both arms.
    # Multiple labels leading to the same vertex tuple have multiplicity.
    one=defaultdict(list)
    for xr,edges in outgoing.items():
        for r,y in edges:
            if r < B: continue
            for tail in tails(y,S):
                one[tail[-1]].append(((xr,)+tail,(xr,r),y))
    for xp,edges in outgoing.items():
        for p,lp in edges:
            if p<B: continue
            for mid in tails(lp,S):
                xq=mid[-1]
                for q,z in outgoing.get(xq,()):
                    if q<B: continue
                    for tail in tails(z,S):
                        c=tail[-1]; left=(xp,)+mid+tail
                        assert all(a>b for a,b in zip(left,left[1:]))
                        for right,(xr,r),y in one[c]:
                            if not set(left[:-1]).isdisjoint(right[:-1]): continue
                            assert min(left)==min(right)==c and q!=r and p!=q
                            assert (xq,q) in flags and (xr,r) in flags
                            assert lp-xq<=S and abs(y-z)<=S
                            stats['actual_ordered_wedges']+=1
                            stats['actual_repeated']+=int(p==r)
                            if p==r and repeated is None:
                                repeated={'left':left,'right':right,'labels':[p,q,r]}
                            if len({p,q,r})==3 and distinct is None:
                                distinct={'left':left,'right':right,'labels':[p,q,r]}
    if S==0:
        assert stats['actual_ordered_wedges']==stats['geometric_relaxation_total']
        assert stats['actual_repeated']==stats['geometric_repeated']
    assert stats['actual_ordered_wedges']>0
    return {'w':w,'cut':J,'B':B,'S':S,'illustrative_high':T,
            'actual_first_contact_distinct_example':distinct,
            'actual_first_contact_repeated_example':repeated,
            'flags':len(flags),'counts':dict(sorted(stats.items()))}

if __name__=='__main__':
    if not __debug__: raise SystemExit('Assertions required')
    repo=Path(sys.argv[1])
    spec=spec_from_file_location('parent',repo/'research/twin-prime-sparse-gate-transfer/verify.py')
    parent=module_from_spec(spec);spec.loader.exec_module(parent)
    results=[]
    for k in (0,3):
        cas=json.loads((repo/'research/openai-tensor-arithmetic-core-round3'/f'marked-case-{k}.json').read_text())
        for B,S in [(23,0),(23,6),(43,12)]:
            results.append(check(cas['w'],cas['J'],B,S,211,parent.graph,parent.d))
    print(json.dumps(results,indent=2))
