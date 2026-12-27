"""Exact signed-switch tests on finite marked integers; no endpoints chosen.
Usage: python3 -B check_switch.py /path/to/A166944-Lean
"""
from collections import defaultdict,deque,Counter
from math import prod
from itertools import combinations,product
from importlib.util import spec_from_file_location,module_from_spec
from pathlib import Path
import json,sys

def short_witness(cand,ids):
    good=set(ids)
    best=None
    for j,a in product(ids,(0,1)):
        src=(j,a);target=(j,1-a);Q=deque([src]);par={src:None}
        while Q and target not in par:
            v=Q.popleft()
            for w in cand[v]:
                if w[0] not in good or w in par: continue
                par[w]=v;Q.append(w)
        if target in par:
            u=target; path=[]
            while u is not None: path.append(u);u=par[u]
            path=path[::-1]
            if best is None or len(path)<len(best): best=path
    return best

def test(pool,labels,bd,Y,mode,d):
    cfg=[(v,(p,q)) for v,p,q in pool]
    n=len(pool)
    loc={}
    for i,(v,ms) in enumerate(cfg):
        assert (v-1)%ms[0]==(v+1)%ms[1]==0 and all(p in labels[v] for p in ms)
        for a,p in enumerate(ms):
            b=v-d(p)
            # For actual mode: common deterministic least-factor routing with
            # post-launch displacement <=Y. Include the actual starting site.
            x=b;vis={x}
            while mode=='actual' and x not in bd and labels.get(x):
                y=x-d(labels[x][0])
                if b-y>Y: break
                vis.add(y);x=y
            loc[i,a]=(b,vis)
    imp=defaultdict(list);clauses=set()
    for i,j in combinations(range(n),2):
        for a,b in product((0,1),repeat=2):
            x,X=loc[i,a];z,Z=loc[j,b]
            if (bool(X&Z) if mode=='actual' else abs(x-z)<=Y):
                assert abs(x-z)<=Y
                imp[i,a].append((j,1-b));imp[j,b].append((i,1-a));clauses.add((i,a,j,b))
    E=Counter();examples={}
    for size in (2,3,4):
        for ids in combinations(range(n),size):
            E['induced_root_sets']+=1
            route=short_witness(imp,ids)
            if not route: continue
            E['self_complementary_induced_sets']+=1
            ell=len(route)-1
            assert 2<=ell<=size and route[0]==(route[-1][0],1-route[-1][1])
            assert len({i for i,a in route[:-1]})==ell
            hh=[];I=[];O=[];roots=[]
            for k,(i,a) in enumerate(route[:-1]):
                v,ms=cfg[i]
                j,b=route[k+1];w,mj=cfg[j];out=ms[a];nxt=mj[1-b]
                h=(w-d(nxt))-(v-d(out));assert h%6==0 and abs(h)<=Y
                assert w-v==d(nxt)-d(out)+h
                hh.append(h);I.append(ms[a if k==0 else 1-a]);O.append(out);roots.append(v)
            assert sum(hh)+sum(map(d,I))-sum(map(d,O))==0
            pos=defaultdict(list)
            for k in range(ell):
                for p in set([I[k],O[k]]): pos[p].append(k)
            dup={p:js for p,js in pos.items() if len(js)>1}
            if not dup:
                E['no_repeat_sets']+=1
                p=O[1];coef=I.count(p)-O.count(p)
                assert coef in (-1,1)
                residual=sum(hh)+sum(d(x) for x in I if x!=p)-sum(d(x) for x in O if x!=p)
                assert (-residual)//coef+(p-d(p))==p
                examples.setdefault('different',{'roots':roots,'outgoing':O,'incoming':I,'h':hh})
            for p,js in dup.items():
                for q0,j0 in enumerate(js):
                    j1=js[(q0+1)%len(js)]
                    c=int(I[j1]==p)-int(O[j0]==p)
                    t=j0;A=0
                    while t!=j1:
                        u=(t+1)%ell
                        A+=hh[t]+(d(I[u]) if I[u]!=p else 0)-(d(O[t]) if O[t]!=p else 0)
                        t=u
                    assert A+c*d(p)==roots[j1]-roots[j0]
                    assert A%6==0 and (c!=0 or A!=0)
                    opts=[A-c*(p-d(p))+k for k in (0,2,-2)]
                    assert all(opts) and any(k%p==0 for k in opts)
                    if c: assert all(k%2 for k in opts)
                    # Replay the reverse-complement *actual implication* path;
                    # this interchanges the arriving and departing occurrences.
                    rev=[(i,1-a) for i,a in reversed(route)]
                    assert all(w in imp[v] for v,w in zip(rev,rev[1:]))
                    i0=(-j1)%ell;i1=(-j0)%ell
                    def marks_at(k):
                        idx,a=rev[k]
                        return (cfg[idx][1][a if k==0 else 1-a],cfg[idx][1][a])
                    cr=int(marks_at(i1)[0]==p)-int(marks_at(i0)[1]==p)
                    assert cr==-c and roots[j0]-roots[j1]==-A+cr*d(p)
                    assert any((-A-cr*(p-d(p))+k)%p==0 for k in (0,2,-2))
                    E['reverse_complement_reused_coefficient_'+str(cr)]+=1
                    tag='reused_coefficient_'+str(c);E[tag]+=1
                    examples.setdefault(tag,{'roots':roots,'outgoing':O,'incoming':I,'h':hh,'p':p})
    E['clauses']=len(clauses)
    return {'mode':mode,'origins':n,'Y':Y,'counts':dict(sorted(E.items())),'examples':examples}

if __name__=='__main__':
    if not __debug__: raise SystemExit('Assertions required')
    repo=Path(sys.argv[1]); spec=spec_from_file_location('parent',repo/'research/twin-prime-sparse-gate-transfer/verify.py')
    parent=module_from_spec(spec);spec.loader.exec_module(parent); d=parent.d
    result=[]
    for k in (0,3):
        inp=json.loads((repo/'research/openai-tensor-arithmetic-core-round3'/f'marked-case-{k}.json').read_text())
        w,J=inp['w'],inp['J']; labels,bd=parent.graph(w,J)
        protected=[(r['origin'],r['mark'],r['second']) for r in inp['privateRows'] if r['origin'] in inp['protectedOrigins']]
        # Additional practical cohort: first 14 two-band roots in the top
        # strip without any filter on outcomes or overlaps.
        extra=[]
        for v,qs in labels.items():
            if v<J+2*w: continue
            a=[p for p in qs if 17<=p<=47 and (v-1)%p==0]
            b=[p for p in qs if 53<=p<=139 and (v+1)%p==0]
            if a and b: extra.append((v,a[0],b[0]))
            if len(extra)==14: break
        assert len(extra)==14
        for name,pool,ys in [('protected',protected,(0,120,50000)),('extra',extra,(0,30,120,300))]:
            for mode in ('potential','actual'):
                for y in ys:
                    r=test(pool,labels,bd,y,mode,d);r.update(cut=J,w=w,cohort=name);result.append(r)
    print(json.dumps(result,indent=2))
