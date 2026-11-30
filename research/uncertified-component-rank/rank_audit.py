"""Finite arithmetic and actual marked-forest checks, Python 3, standard library.

python3 research/uncertified-component-rank/rank_audit.py
Optional arguments are slab sizes R. The exact small Bernoulli control is always run.
"""
from collections import Counter, defaultdict, deque
from fractions import Fraction
from math import gcd, isqrt, log, prod
from pathlib import Path
from random import Random
import json
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "capped-repair-forests"))
from audit import prepare


class Components:
    def __init__(self, vertices):
        self.par = {v:v for v in vertices}
        self.size = {v:1 for v in self.par}

    def root(self, v):
        while self.par[v]!=v:
            self.par[v]=self.par[self.par[v]]
            v=self.par[v]
        return v

    def join(self, v, w):
        v,w=self.root(v),self.root(w)
        if v==w:
            return 0
        if self.size[v]<self.size[w]:
            v,w=w,v
        self.par[w]=v
        self.size[v]+=self.size[w]
        return 1


def sink(x):
    return (0,x)


def trace(cal, x, p):
    clock=3-x//2
    events=[]
    while True:
        best=None
        for side,phase in ((x+1,0),(x-1,2)):
            n=abs(side)
            while n>1:
                q=cal.least(n)
                if q>p:
                    break
                t=clock+1+((0 if phase==0 else q+2)-clock-1)%(2*q)
                choice=(t,q)
                if best is None or choice<best:
                    best=choice
                while n%q==0:
                    n//=q
        if best is None:
            return x,events
        t,q=best
        a=x-q+1
        eps=2*(t%2)
        M=a-eps
        S=2*t+a
        j,rem=divmod(S-3*eps,2*q)
        assert rem==0 and M%(2*q)==0 and S>=0
        events.append((q,M,j,eps,t,x,t-clock))
        x,clock=a,t


def tick_trace(x,p):
    # GCD oracle with no event-calendar, factor table or congruence scheduling.
    t=3-x//2
    idle=0
    steps=[]
    while idle<2*p:
        t+=1
        d=gcd(t,x+1) if t%2==0 else gcd(t-2,x-1)
        q=next((m for m in range(3,p+1,2) if d%m==0),None)
        if q is None:
            idle+=1
        else:
            steps.append((q,t,x))
            x-=q-1
            idle=0
    return x,steps


def join_edge(adj,v,w):
    if v!=w:
        adj[v].add(w)
        adj[w].add(v)


def distances(adj, starts, depth=None):
    dist={v:0 for v in starts}
    todo=deque(dist)
    while todo:
        v=todo.popleft()
        if depth is not None and dist[v]>=depth:
            continue
        for w in adj.get(v,()):
            if w not in dist:
                dist[w]=dist[v]+1
                todo.append(w)
    return dist


def occupancy(data, w, marks):
    pos=set(marks)
    early=None
    selected=[]
    for p,group in data["stages"]:
        if p>w and early is None:
            early=set(pos)
        incoming=set()
        for x,y,events in group:
            if x not in pos:
                continue
            pos.remove(x)
            incoming.add(y)
            if p>w:
                selected.append((p,x,y,events))
        pos.update(incoming)
    if early is None:
        early=set(pos)
    return early,selected,pos


def full_slab(R, oracle=False):
    z=isqrt(2*R)
    cal,buckets=prepare(R,z)
    initial=list(range(6*((R+5)//6),2*R+1,6))
    mass={a:1 for a in initial}
    par={}
    stages=[]
    adj=defaultdict(set)
    for a in initial:
        adj[sink(a)]
    checks=Counter()
    for p,sites in buckets.items():
        group=[]
        for x in sites:
            m=mass.pop(x,0)
            if not m:
                continue
            y,ev=trace(cal,x,p)
            assert ev and ev[0][0]==p and abs(ev[0][2])<=2 and cal.stage(y)>p
            if oracle or (p+x//6)%173==0:
                yy,seq=tick_trace(x,p)
                assert yy==y and seq==[(e[0],e[4],e[5]) for e in ev]
                checks["independent_clock_paths"]+=1
            mass[y]=mass.get(y,0)+m
            par[x]=y
            group.append((x,y,ev))
            last=sink(x)
            for q,M,*_ in ev:
                if q>=5:
                    join_edge(adj,last,(q,M))
                    last=(q,M)
            join_edge(adj,last,sink(y))
            checks["macro_paths"]+=1
            checks["moving_events"]+=len(ev)
        stages.append((p,group))
    end={}
    for x in sorted(set(par)|set(initial)|set(mass)):
        end[x]=end[par[x]] if x in par else x
    assert mass==dict(Counter(end[x] for x in initial))
    return dict(R=R,z=z,cal=cal,initial=initial,stages=stages,adj=adj,
                end=end,mass=mass,checks=dict(checks))


def compressed(data, w, T, U, J, marks, diagnostics=False):
    cal=data["cal"]
    early,selected,final=occupancy(data,w,marks)
    born={sink(y) for y in early}
    sinks=set(born)
    pred=defaultdict(set)
    quiet=set()
    dynamic=set()
    checks=Counter()
    obstruct=None
    repeated=None
    occurrences={}
    P=2*prod(r for r in range(3,w+1,2) if cal.least(r)==r)
    for p,x,y,events in selected:
        kept=[ev for ev in events if ev[0]>w]
        assert kept and kept[0][0]==p
        first=kept[0][:2]
        assert first not in born
        born.add(first)
        prev=None
        for ev in kept:
            q,M,j,eps,t,source,wait=ev
            v=(q,M)
            rough=cal.stage(source)>U
            if q>=T and rough:
                quiet.add(v)
            if q>=T and not rough:
                assert wait<=2*U
            if prev is not None:
                r,Mr,jr,er,tr,_,_=prev
                g=Mr+er-source
                elapsed=t-tr
                e=1+3*(er-eps)+2*elapsed-g
                assert 0<=g<=P-2 and M<Mr
                assert Mr-M==q-1+g+eps-er
                assert q*(2*j+1)==2*r*jr+e and e%2==1
                assert elapsed-wait<=3*g
                pred[v].add((r,Mr))
                checks["double_identities"]+=1
                if q>=T and wait<=2*U:
                    assert abs(e)<=5*g+4*U+7
                    if q>g+5:
                        assert r!=q
                        if abs(jr)<=J:
                            dynamic.add(v)
                            checks["bounded_carry_visits"]+=1
                        elif not rough and diagnostics:
                            score=abs(jr)
                            if obstruct is None or score>obstruct[0]:
                                obstruct=(score,dict(p=p,birth=x,end=y,previous=r,M_previous=Mr,
                                    j_previous=jr,q=q,M=M,source=source,wait=wait,g=g,e=e,
                                    terminal_j=j,clock=t,previous_clock=tr,
                                    least_source_factor=cal.stage(source)))
                if diagnostics and q>=T and wait<=2*U:
                    edge=((r,Mr),v)
                    key=(p,x,tr,t)
                    prior=occurrences.setdefault(edge,key)
                    if prior!=key and repeated is None:
                        repeated=dict(edge=edge,first=prior,second=key)
            prev=ev
        v=sink(y)
        sinks.add(v)
        pred[v].add(kept[-1][:2])
    verts=born|set(pred)
    verts.update(u for g in pred.values() for u in g)
    dsu=Components(verts)
    base=0
    for v in verts-born:
        base+=dsu.join(v,min(pred[v]))
    assert base==len(verts)-len(born)
    paid,extra,remaining=set(),set(),set()
    # Envelope valid for every subset of these input paths; endpoints only.
    endpoints=set()
    def edge(a,b):
        return tuple(sorted((a,b)))
    for v in verts:
        ins=sorted(pred[v]|({v} if v in born else set()))
        cert=[a for a in ins if a in quiet]
        dyn=[a for a in ins if a in dynamic and a not in quiet]
        rest=[a for a in ins if a not in quiet and a not in dynamic]
        if len(cert)>=2:
            endpoints.update(cert)
            if v in born and v in cert:
                paid.update(edge(v,a) for a in cert if a!=v)
            else:
                paid.update(edge(a,b) for a,b in zip(cert,cert[1:]))
        order=cert[:1]+dyn
        extra.update(edge(a,b) for a,b in zip(order,order[1:]))
        order=order[:1]+rest
        remaining.update(edge(a,b) for a,b in zip(order,order[1:]))
    Pstar=sum(dsu.join(a,b) for a,b in sorted(paid))
    newrank=sum(dsu.join(a,b) for a,b in sorted(extra))
    Rleft=sum(dsu.join(a,b) for a,b in sorted(remaining))
    C=len({dsu.root(v) for v in verts})
    real=Components(verts)
    for v,up in pred.items():
        for u in up:
            real.join(u,v)
    assert len({real.root(v) for v in verts})==C
    c=len(sinks)
    A=len(born)-c
    D=len(marks)-len(final)
    Dw=len(marks)-len(early)
    assert A==D-Dw==Pstar+newrank+Rleft-(c-C)
    Z=max(0,newrank+Rleft-(c-C))
    assert Z==max(0,A-Pstar)
    return dict(D=D,D_w=Dw,A=A,P_star=Pstar,added_rank=newrank,remaining_rank=Rleft,
                artificial=c-C,Z_unc=Z,Z_after_dynamic=max(0,A-Pstar-newrank),
                paid_links=len(paid),dynamic_links=len(extra),
                quiet_vertices=len(quiet),dynamic_only_vertices=len(dynamic-quiet),
                birth_tokens=len(born),sinks=c,graph_components=C,
                checks=dict(checks),large_carry_example=obstruct[1] if obstruct else None,
                reused_edge_example=repeated),endpoints|dynamic


def short_ranks(data, marks, ports, depths):
    adj,end=data["adj"],data["end"]
    marked={sink(a) for a in marks}
    by_end=defaultdict(list)
    for a in marks:
        by_end[end[a]].append(sink(a))
    hubs=distances(adj,ports,max(depths)) if ports else {}
    groups=[Components(marked) for _ in depths]
    for a in marked:
        for b,n in distances(adj,[a],max(depths)).items():
            if b not in marked or a>=b or end[a[1]]!=end[b[1]]:
                continue
            for d,uf in zip(depths,groups):
                if n<=d:
                    uf.join(a,b)
    for cohort in by_end.values():
        eligible=[v for v in cohort if v in hubs]
        if not eligible:
            continue
        anchor=min(eligible,key=lambda v:hubs[v])
        for v in eligible:
            for d,uf in zip(depths,groups):
                if hubs[v]+hubs[anchor]<=d:
                    uf.join(anchor,v)
    D=len(marks)-len(by_end)
    ans=[]
    for d,uf in zip(depths,groups):
        s=len(marks)-len({uf.root(v) for v in marked})
        assert 0<=s<=D
        ans.append(dict(radius=d,short=s,far=D-s))
    return ans


def exact_control():
    data=full_slab(66,True)
    roots=data["initial"]
    H=5
    den=H**len(roots)
    sums=Counter()
    all_mask=(1<<len(roots))-1
    full,ports=compressed(data,3,7,3,1,set(roots))
    for mask in range(all_mask+1):
        marks={a for i,a in enumerate(roots) if mask>>i&1}
        result,_=compressed(data,3,7,3,1,marks)
        short=short_ranks(data,marks,ports,[2])[0]
        weight=(H-1)**(len(roots)-len(marks))
        for key in ("D","Z_unc","P_star","artificial"):
            sums[key]+=result[key]*weight
        sums["short"]+=short["short"]*weight
        sums["far"]+=short["far"]*weight
    er={k:Fraction(v,den) for k,v in sums.items()}
    r=Fraction(H-1,H)
    theoretical=sum(Fraction(m,H)-(1-r**m) for m in data["mass"].values())
    assert er["D"]==theoretical==er["short"]+er["far"]
    return dict(R=66,H=H,roots=len(roots),mark_subsets=all_mask+1,
                expected={k:str(v) for k,v in er.items()},all_marks=full)


def run(R):
    data=full_slab(R,oracle=R<=6000)
    roots=data["initial"]
    # Fixed small thresholds exhibit each class. Only H in the last two
    # simulations has the problem's scale. No rate is extrapolated from them.
    w,T,U,J=5,23,7,1
    all_data,ports=compressed(data,w,T,U,J,set(roots),True)
    rstar=log(R)**2.9
    trials=[]
    for H,seed in ((7,819+R),(32,819+R),(rstar,819+R),(rstar,1031+R)):
        rng=Random(seed)
        marks={a for a in roots if rng.random()<1/H}
        result,_=compressed(data,w,T,U,J,marks)
        result.pop("large_carry_example")
        result.pop("reused_edge_example")
        short=short_ranks(data,marks,ports,[2,4]) if R<=24000 or H==rstar else []
        for row in short:
            assert abs(result["Z_unc"]-row["far"])<=result["D_w"]+result["P_star"]+row["short"]
        trials.append(dict(H=round(H,7),seed=seed,marks=len(marks),short_rank=short,**result))
    maxdeg=max(map(len,data["adj"].values()),default=0)
    return dict(R=R,N=len(roots),z=data["z"],T=T,w=w,U=U,J=J,full_ports=len(ports),
                fine_vertices=len(data["adj"]),fine_max_degree=maxdeg,
                final_sinks=len(data["mass"]),clock_checks=data["checks"],
                all_mark_graph=all_data,trials=trials)


if __name__=="__main__":
    sizes=tuple(map(int,sys.argv[1:])) or (6000,24000,96000)
    print(json.dumps(dict(exact=exact_control(),slabs=[run(R) for R in sizes]),
                     indent=2,sort_keys=True))
