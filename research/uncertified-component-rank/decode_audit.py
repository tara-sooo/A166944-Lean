"""Reproduce reversible-address, exact mark, kernel and heavy-child tests.

python3 research/uncertified-component-rank/decode_audit.py
"""
from collections import Counter, defaultdict
from fractions import Fraction
from heapq import heappop, heappush
from itertools import combinations
from math import comb, expm1, fsum, log, log1p, prod, sqrt
from random import Random
import json

from rank_audit import Components, compressed, full_slab, occupancy, sink


def reverse(y, word):
    if not word:
        return y
    b=y
    for q in reversed(word):
        m=-((2-b)//(2*q))*(2*q)
        if m>b+6:
            return None
        b=m+q-1
    return next((x for x in (b,b+2) if x%6==0),None)


def revised_words(word):
    # Drop any one contiguous block, or exchange two addresses.
    yield ()
    n=len(word)
    for length in range(1,n+1):
        for i in range(n-length+1):
            yield word[:i]+word[i+length:]
    for i,j in combinations(range(n),2):
        if word[i]!=word[j]:
            yield word[:i]+word[j:j+1]+word[i+1:j]+word[i:i+1]+word[j+1:]


class MergeTree:
    def __init__(self,data):
        self.data=data
        self.roots=data["initial"]
        self.index={x:i for i,x in enumerate(self.roots)}
        self.N=len(self.roots)
        self.edges={}
        pos=self.index.copy()
        self.size=[1]*self.N
        self.nodes=[]
        for p,group in data["stages"]:
            arrivals=defaultdict(list)
            for x,y,events in group:
                self.edges[x]=(y,tuple(e[0] for e in events if e[0]!=3))
                arrivals[y].append((x,pos.pop(x)))
            for y,rows in arrivals.items():
                resident=pos.get(y)
                acc=resident
                for x,child in rows:
                    if acc is None:
                        acc=child
                        continue
                    light,heavy=(acc,child) if self.size[acc]<=self.size[child] else (child,acc)
                    self.nodes.append((light,heavy,p,y,heavy==resident))
                    acc=len(self.size)
                    self.size.append(self.size[light]+self.size[heavy])
                pos[y]=acc
        self.tin=[0]*len(self.size)
        self.order=[]
        for root in pos.values():
            stack=[root]
            while stack:
                i=stack.pop()
                self.tin[i]=len(self.order)
                if i<self.N:
                    self.order.append(i)
                else:
                    a,b,*_=self.nodes[i-self.N]
                    stack.extend((b,a))
        assert sorted(self.order)==list(range(self.N))

    def leaves(self,i):
        return self.order[self.tin[i]:self.tin[i]+self.size[i]]

    def history(self,i,y):
        x=self.roots[i]
        tokens=[]
        while x!=y:
            yn,word=self.edges[x]
            assert y<=yn<x
            tokens.extend(word)
            x=yn
        return tuple(tokens)

    def prepare(self,X,S):
        table=[]
        incidences=heavy_nodes=decodes=0
        for a,b,p,y,hstat in self.nodes:
            if self.size[a]>S:
                heavy_nodes+=1
                table.append(None)
                continue
            incidences+=self.size[a]
            if self.size[b]<=X:
                table.append(True)
                continue
            candidates={}
            for i in self.leaves(a):
                word=self.history(i,y)
                assert reverse(y,word)==self.roots[i]
                decodes+=1
                seen=set()
                hits=set()
                for candidate in revised_words(word):
                    if candidate in seen:
                        continue
                    seen.add(candidate)
                    origin=reverse(y,candidate)
                    j=self.index.get(origin)
                    if j is not None and self.tin[b]<=self.tin[j]<self.tin[b]+self.size[b]:
                        if self.history(j,y)==candidate:
                            hits.add(j)
                    if len(seen)>=X:
                        break
                candidates[i]=hits
                assert len(hits)<=X
            table.append(candidates)
        assert heavy_nodes*(S+1)<=self.N
        assert incidences<=self.N*S.bit_length()
        return table,dict(heavy_nodes=heavy_nodes,light_incidences=incidences,reverse_queries=decodes)

    def marked_test(self,marks,table,take_example=False):
        reps=[int(x in marks) for x in self.roots]
        used=total=0
        example=None
        for (a,b,p,y,hstat),plan in zip(self.nodes,table):
            merged=reps[a]>0 and reps[b]>0
            reps.append(reps[a]+reps[b])
            if not merged:
                continue
            total+=1
            if plan is None or plan is True or any(reps[i] and any(reps[j] for j in group)
                                                  for i,group in plan.items()):
                used+=1
            elif take_example and hstat and (example is None or self.size[b]>example["heavy"]):
                i=next(i for i in self.leaves(a) if reps[i])
                j=next(j for j in self.leaves(b) if reps[j])
                left,right=self.history(i,y),self.history(j,y)
                example=dict(p=p,y=y,light=self.size[a],heavy=self.size[b],heavy_stationary=True,
                             light_root=self.roots[i],heavy_mark=self.roots[j],
                             listed_heavy_roots=sorted(self.roots[k] for k in plan[i]),
                             light_word_length=len(left),heavy_word_length=len(right),
                             common_labels=sorted(set(left)&set(right)))
        assert total==len(marks)-len({self.data["end"][x] for x in marks})
        return total,used,example


def choice_balls(adj,starts,distinguished,X):
    # Dijkstra with integer products. A minimizing path may be taken simple.
    best={}
    queue=[]
    for v in starts:
        cost=max(1,len(adj[v]))
        if cost<=X:
            best[v]=cost
            heappush(queue,(cost,v))
    while queue:
        d,v=heappop(queue)
        if d!=best[v]:
            continue
        for w in adj[v]:
            factor=len(adj[w])-1+(w in distinguished)
            nd=d*factor
            if factor and nd<=X and nd<best.get(w,X+1):
                best[w]=nd
                heappush(queue,(nd,w))
    return best


def choice_rank(data,marks,ports,X):
    adj=data["adj"]
    seeds={sink(x) for x in data["initial"]}
    tags={sink(x) for x in marks}
    stops=seeds|ports
    near=(set(choice_balls(adj,ports,stops,X))|ports)&seeds
    uf=Components(tags)
    candidate_edges=0
    same={}
    for v in sorted(tags):
        reached=choice_balls(adj,[v],stops,X)
        assert sum(b!=v and b in stops for b in reached)<=X
        for b in reached:
            if b in tags and b>v and data["end"][b[1]]==data["end"][v[1]]:
                candidate_edges+=1
                uf.join(v,b)
        if v in near:
            y=data["end"][v[1]]
            uf.join(v,same.setdefault(y,v))
    short=len(marks)-len({uf.root(v) for v in tags})
    D=len(tags)-len({data["end"][v[1]] for v in tags})
    assert short<=candidate_edges+len(tags&near) and short<=D
    return dict(X=X,short=short,far=D-short,candidate_edges=candidate_edges,
                near_seed_sites=len(near),marked_near=len(tags&near))


def kernel_control():
    graph={0:{1},1:{0,2,3},2:{1,3},3:{1,2,4},4:{3}}
    terminals={0,2,4}
    kernel=defaultdict(Fraction)
    best=defaultdict(Fraction)
    for a in terminals:
        states=[(a,b,Fraction(1,len(graph[a]))) for b in graph[a]]
        for _ in range(12):
            nxt=[]
            for u,v,w in states:
                k=len(graph[v])-1+(v in terminals)
                if not k:
                    continue
                value=w/k
                if v in terminals:
                    kernel[a,v]+=value
                    best[a,v]=max(best[a,v],value)
                nxt.extend((v,b,value) for b in graph[v] if b!=u)
            states=nxt
    assert all(kernel[a,b]==kernel[b,a] for a in terminals for b in terminals)
    assert all(sum(kernel[a,b] for b in terminals)<=1 for a in terminals)
    assert kernel[0,4]>best[0,4]
    return dict(steps=12,K_04=str(kernel[0,4]),largest_path_04=str(best[0,4]),
                row0=str(sum(kernel[0,b] for b in terminals)))



def optimal_and_seed_counts(tree, marks, X, S, w):
    """Full-rank oracles on an actual mark set, independent of arithmetic word edits."""
    roots, data = tree.roots, tree.data
    count = [int(x in marks) for x in roots]
    optimal = 0
    for light, heavy, *_ in tree.nodes:
        k = count[light]
        count.append(k + count[heavy])
        if not (k and count[heavy]):
            continue
        if tree.size[light] > S:
            optimal += 1
        else:
            checks = min(tree.size[heavy], k * X)
            chosen = tree.order[tree.tin[heavy]:tree.tin[heavy]+checks]
            optimal += int(any(roots[i] in marks for i in chosen))
    old, arrivals, _ = occupancy(data, w, marks)
    return optimal, len(old & {y for _, _, y, _ in arrivals})


def residence_sizes(data, w):
    mass = {x:1 for x in data["initial"]}
    early = None
    incoming = Counter()
    for p, group in data["stages"]:
        if p > w and early is None:
            early = mass.copy()
        for x, y, _ in group:
            m = mass.pop(x)
            mass[y] = mass.get(y, 0) + m
            if p > w:
                incoming[y] += m
    return (mass if early is None else early), incoming


def optimal_expectation(tree, H, X, S):
    rho = Fraction(H-1,H)
    missed = Fraction(0)
    for light, heavy, *_ in tree.nodes:
        a, b = tree.size[light], tree.size[heavy]
        if a > S:
            continue
        missed += sum(comb(a,k)*Fraction(1,H)**k*rho**(a-k)
                      * (rho**min(b,k*X)-rho**b) for k in range(1,a+1))
    return missed


def arithmetic_ingress(tree, H, eta, w):
    lower = H / log(tree.data["R"])**eta
    upper = H * log(tree.data["R"])**eta
    n = tree.N
    clipped = flux = pcost = true_rank = 0.0
    bighit = lambda m: -expm1(m * log1p(-1/H))
    for left, right, _, _, stationary in tree.nodes:
        a, b = tree.size[left], tree.size[right]
        rank = bighit(a) * bighit(b) * H/n
        true_rank += rank
        if b >= lower and a <= upper:
            clipped += (min(H,a)/n)*(min(H,b)/H)
        if stationary and a <= H <= b:
            flux += a/n
            pcost += rank
    endpoint = fsum(m/H+expm1(m*log1p(-1/H)) for m in tree.data["mass"].values())*H/n
    assert abs(true_rank-endpoint)<1e-10
    c0 = -expm1(-1)
    assert c0*c0*clipped<=true_rank+1e-12
    assert true_rank<=clipped+lower/H+H/(int(upper)+1)+1e-12
    assert c0*c0*flux<=pcost+1e-12 and pcost<=flux+1e-12
    seed, incoming = residence_sizes(tree.data,w)
    seed_cost = fsum(bighit(s)*bighit(incoming[y]) for y,s in seed.items())*H/n
    return dict(H=round(H,8),eta=eta,J=round(clipped,10),D=round(true_rank,10),
                stationary_flux=round(flux,10),stationary_rank=round(pcost,10),
                seed_rank=round(seed_cost,10))


def exact(R,H,T,U,X,S):
    data=full_slab(R,True); tree=MergeTree(data)
    table,checks=tree.prepare(X,S)
    roots=data["initial"]; N=len(roots); denom=H**N
    sums=Counter()
    for mask in range(1<<N):
        marks={x for i,x in enumerate(roots) if mask>>i&1}
        old,_=compressed(data,3,T,U,1,marks)
        total,covered,_=tree.marked_test(marks,table)
        assert total==old["D"]
        optimal,direct_seed=optimal_and_seed_counts(tree,marks,X,S,3)
        wt=(H-1)**(N-len(marks))
        for key,value in dict(D=total,D_list=covered,D_optimal=optimal,seed_rank=direct_seed,P_star=old["P_star"],
                              Z_unc=old["Z_unc"],artificial=old["artificial"]).items():
            sums[key]+=wt*value
    means={k:Fraction(v,denom) for k,v in sums.items()}
    predicted=sum(Fraction(m,H)-1+Fraction(H-1,H)**m for m in data["mass"].values())
    assert means["D"]==predicted
    assert means["D"]-means["D_optimal"]==optimal_expectation(tree,H,X,S)
    assert means["D_optimal"]>=means["D_list"]
    rho=Fraction(H-1,H)
    seeds,incoming=residence_sizes(data,3)
    assert means["seed_rank"]==sum((1-rho**m)*(1-rho**incoming[y]) for y,m in seeds.items())
    sharper=checks["heavy_nodes"]+Fraction(checks["light_incidences"]*X,H**2)
    assert means["D_list"]<=sharper
    return dict(R=R,H=H,X=X,S=S,mark_subsets=1<<N,checks=checks,
                expected={k:str(v) for k,v in means.items()},bound_before_normalizing=str(sharper))


def sparse_sample(roots,H,rng):
    i=-1
    ans=set()
    while True:
        i+=1+int(log1p(-rng.random())/log1p(-1/H))
        if i>=len(roots):
            return ans
        ans.add(roots[i])



def periodic_and_crt_checks(data):
    observed = {}
    for w in (5,7,11):
        primes = [q for q in range(3,w+1,2) if data["cal"].least(q)==q]
        period = 4*prod(primes)
        parent = {x:y for p,rows in data["stages"] if p<=w for x,y,_ in rows}
        shifts = {}
        repeats = 0
        for a in data["initial"]:
            y=a
            while y in parent:
                y=parent[y]
            key=a%period
            if key in shifts:
                repeats+=1
                assert shifts[key]==a-y
            shifts[key]=a-y
        observed[w]=dict(period=period,repeated_phase_checks=repeats)
    under = Counter()
    over = Counter()
    groups = defaultdict(set)
    for _, rows in data["stages"]:
        for _, _, events in rows:
            seq=[e for e in events if e[0]>3]
            for m in (2,3):
                for start in range(len(seq)-m+1):
                    block=seq[start:start+m]
                    labels=tuple(e[0] for e in block)
                    if len(set(labels))!=m or len({q.bit_length() for q in labels})!=1:
                        continue
                    offsets=[0]
                    for left,right in zip(block,block[1:]):
                        gap=left[1]+left[3]-right[5]
                        assert gap in (0,2,4)
                        offsets.append(offsets[-1]+right[0]-1+gap+right[3]-left[3])
                    residue,modulus=0,2
                    for q,offset in zip(labels,offsets):
                        residue+=modulus*((offset-residue)*pow(modulus,-1,q)%q)
                        modulus*=q
                    first=block[0][1]
                    assert first%modulus==residue
                    if modulus//2<=data["R"]:
                        groups[modulus,residue].add(first)
                        under[m]+=1
                    else:
                        over[m]+=1
    for (modulus,residue),values in groups.items():
        assert len(values)<=1+(2*data["R"]-residue)//modulus
    return dict(periodic_shifts=observed,crt_windows_within_R=dict(under),
                crt_windows_over_R=dict(over),bounded_modulus_classes=len(groups))


def run(R):
    data=full_slab(R)
    roots=data["initial"]; N=len(roots); H=log(R)**2.9
    rng=Random(94281+R)
    w,T,U,J=5,23,7,1
    allmarks,ports=compressed(data,w,T,U,J,set(roots),True)
    # Small finite thresholds are chosen to make all three outcomes observable.
    tree=MergeTree(data)
    table,checks=tree.prepare(5,40)
    marked=Random(819+R)
    marks={x for x in roots if marked.random()<1/7}
    d,covered,example=tree.marked_test(marks,table,True)
    # Independent inverse reconstruction through all prime stages.
    decoded=0
    for k in range(0,N,max(1,N//600)):
        a=roots[k]; y=data["end"][a]
        assert reverse(y,tree.history(k,y))==a
        decoded+=1
    choice=choice_rank(data,marks if R<=24000 else sparse_sample(roots,H,Random(1031+R)),ports,24)
    ds=[]; zs=[]
    for _ in range(256):
        m=sparse_sample(roots,H,rng)
        c,_=compressed(data,w,T,U,J,m)
        ds.append(c["D"]); zs.append(c["Z_unc"])
    mu=fsum(zs)/len(zs)
    exact_d=fsum(m/H+expm1(m*log1p(-1/H)) for m in data["mass"].values())*H/N
    return dict(R=R,N=N,z=data["z"],H=round(H,8),w=w,T=T,U=U,J=J,draws=256,seed=94281+R,
                exact_d=round(exact_d,10),sample_d=round(fsum(ds)/256*H/N,10),
                sample_normalized_Z=round(mu*H/N,10),
                se_normalized_Z=round(sqrt(fsum((v-mu)**2 for v in zs)/(256*255))*H/N,10),
                total_Z=sum(zs),max_heavy_child=max((tree.size[b] for _,b,*_ in tree.nodes),default=0),
                max_endpoint_mass=max(data["mass"].values()),finite_arithmetic=periodic_and_crt_checks(data),
                ingress=[arithmetic_ingress(tree,h,0.1,w) for h in (H,7)],arithmetic=allmarks["checks"],
                physical_counterexample=allmarks["large_carry_example"],
                repeated_edge=allmarks["reused_edge_example"],root_decodes=decoded,
                heavy_lists=dict(H=7,X=5,S=40,seed=819+R,D=d,D_list=covered,
                                 other=d-covered,unlisted_example=example,**checks),choice=choice)


if __name__=="__main__":
    print(json.dumps(dict(exact=[exact(66,5,7,3,1,3),exact(60,5,5,3,1,3)],
                          kernel=kernel_control(),slabs=[run(r) for r in (6000,24000,96000,384000)]),
                     indent=2,sort_keys=True))
