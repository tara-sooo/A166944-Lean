from math import isqrt, log, prod
from collections import Counter

def d(q): return q-1 if q%6==1 else q+1

def lpf(n):
    a=list(range(n+1))
    for p in range(2,isqrt(n)+1):
        if a[p]==p:
            for k in range(p*p,n+1,p):
                if a[k]==k:a[k]=p
    return a

def full_period():
    ps=[5,7,11,13,17]; P=6*prod(ps); n=P//6
    old=list(range(0,P,6)); cap=[0.]*n; hazard=[False]*n; pref=[0.]*n
    masks=[0]*n; cnt=Counter()
    for i,p in enumerate(ps):
        new=[]; b=2*p+p*log(p)/16
        for j,s in enumerate(old):
            if s%p in (1,p-1):
                end=new[(s-d(p))//6]; masks[j]|=1<<i; cap[j]+=b
            else:end=s
            delta=s-end
            if not hazard[j]:
                assert j*6-s <= pref[j]+1e-8
                if delta>b: hazard[j]=True; cnt[p]+=1
            pref[j]+=b if s!=end else 0
            new.append(end)
        old=new
    c=Counter(masks)
    assert all(c[m]==prod(2 if m>>i&1 else p-2 for i,p in enumerate(ps)) for m in range(1<<len(ps)))
    print('period',P,'masks',len(c),'first hazards',dict(cnt),'mean envelope',sum(cap)/n,'max envelope',max(cap))

def slab(w):
    X=6*(w*w//48); a=lpf(X+1); Q=[10**20]+[min(a[x-1],a[x+1]) for x in range(6,X+1,6)]
    pmin=max(31,int(X**.3)); stats=Counter(); max_f=0; max_ratio=0.; max_gap=0
    for s in range(6*((X//4+5)//6),X+1,6):
        p=Q[s//6]
        if not pmin<=p<=w:continue
        v=7 if p>=211 else 5; P=210 if v==7 else 30; h=P-6
        b=2*p+p*log(p)/16; T=max(v+1,int(p**.65))
        assert h+d(p)<b
        stats['sources']+=1
        y=s-d(p)
        while Q[y//6]<=v:y-=d(Q[y//6])
        assert s-d(p)-y<=h
        high=T<=Q[y//6]<=p
        stats['early_high']+=high
        med=v<Q[y//6]<T
        # all arithmetic repeat sources in cap, not merely actual path
        ar=False
        for k in range(1,int(b//p)+2):
            for off in (k*p-2,k*p,k*p+2):
                if 0<off<=b and off%6==0 and s>off and Q[(s-off)//6]==p:ar=True
        stats['arithmetic_repeat']+=ar
        t=s; f=0; maxold=0; old=0
        while Q[t//6]<=p and s-t<=b:
            q=Q[t//6]
            if q==p:
                f+=1; maxold=max(maxold,old);old=0
            else:old+=d(q)
            t-=d(q)
        maxold=max(maxold,old); max_f=max(max_f,f)
        assert f<=1 or ar
        if s-t>b:
            stats['hazards']+=1; stats['hazard_repeat']+=ar; stats['hazard_high']+=high; stats['hazard_actual_repeat']+=f>1
            if not ar and not high:
                stats['normal_hazard']+=1
                assert f==1 and med and maxold>b-d(p)
            assert maxold>=((b-f*d(p))/f)-1e-8
            max_ratio=max(max_ratio,f*d(p)/b)
    print('slab',w,X,pmin,dict(stats),'max prefix p-count',max_f,'max hazard p-share',max_ratio)
if __name__=='__main__':
    full_period()
    for w in (500,1500,4000,8000):slab(w)

def choice_slab(w):
    from heapq import heappop, heappush
    X=6*(w*w//48); a=lpf(X+1); Q=[10**20]+[min(a[x-1],a[x+1]) for x in range(6,X+1,6)]
    stats=Counter(); pmin=max(31,int(X**.3))
    for s in range(6*((X//4+5)//6),X+1,6):
        p=Q[s//6]
        if not pmin<=p<=w:continue
        b=2*p+p*log(p)/16
        t=s
        while Q[t//6]<=p and s-t<=b:t-=d(Q[t//6])
        if s-t<=b:continue
        stats['greedy_hazard']+=1
        h=[-s]; seen={s}; ok=False
        while h:
            x=-heappop(h); r=Q[x//6]
            if r>p:ok=True; break
            for n in (x-1,x+1):
                while n>1:
                    q=a[n]
                    if q>p or q>r*r:break
                    y=x-d(q)
                    if s-y<=b and y not in seen:
                        heappush(h,-y);seen.add(y)
                    while n%q==0:n//=q
        stats['visited']+=len(seen)
        stats['rescued']+=ok
        stats['choice_hazard']+=not ok
    print('choice',w,X,dict(stats))

if __name__=='__main__':
    for w in (500,1500,4000):choice_slab(w)

def reservoir():
    from functools import lru_cache
    ps=[5,7,11,13,17]; P=6*prod(ps); n=P//6; a=lpf(P+1)
    Q=[10**20]+[min(a[x-1],a[x+1]) for x in range(6,P+1,6)]
    old=[(j*6,) for j in range(n)]; prev=6
    one=list(range(0,P,6)); masks=[0]*n
    for p in ps:
        period=prev*p; b=2*p+p*log(p)/16
        @lru_cache(None)
        def endpoints(s):
            seen={s}; todo=[s]; good=[]
            while todo:
                x=todo.pop(); r=Q[x//6]
                if r>p:good.append(x);continue
                for m in (x-1,x+1):
                    while m>1:
                        q=a[m]
                        if q>p or q>r*r:break
                        y=x-d(q)
                        if s-y<=b and y not in seen:
                            todo.append(y);seen.add(y)
                        while m%q==0:m//=q
            return tuple(sorted(good))
        # exact lift identity, comparing every old phase in its next p lifts
        counter=Counter()
        for j in range(prev//6):
            A=old[j]
            if not A:continue
            badset=set(range(p))
            for s in A:badset&={(1-s)%p,(-1-s)%p}
            actual=0
            for k in range(p):
                sh=k*prev; B=old[j+k*(prev//6)]
                assert B==tuple(s+sh for s in A)
                actual+=all(s%p in (1,p-1) for s in B)
            assert actual==len(badset)
            counter[f'allbad_{actual}']+=1
            if len(A)>1:
                counter['multi']+=1
                if A[-1]-A[0]<2*p-2:assert actual==0
        new=[]; stats=Counter()
        for j,s in enumerate(one):
            base=s%period; shift=s-base; cand=endpoints(base)
            if cand:end=max(cand)+shift
            else:
                end=s
                while Q[end//6]<=p:end-=d(Q[end//6])
            if s!=end:masks[j]|=1<<ps.index(p)
            assert (s!=end)==(s%p in (1,p-1))
            one[j]=end
        for A in old:
            R=set()
            for s in A:
                base=s%period; shift=s-base
                R.update(y+shift for y in endpoints(base))
            B=tuple(sorted(R));new.append(B)
            stats['live']+=bool(B);stats['diverse']+=len(B)>1
            stats['max_reserve']=max(stats['max_reserve'],len(B))
            stats['new_deaths']+=bool(A) and not B
            if A and not B:assert all(s%p in (1,p-1) for s in A)
        print('reservoir',p,'old-phase',dict(counter),'full-period',dict(stats))
        old=new;prev=period
    c=Counter(masks)
    assert all(c[m]==prod(2 if m>>i&1 else p-2 for i,p in enumerate(ps)) for m in range(1<<len(ps)))
    print('choice-policy independent masks',len(c))
    ct=Counter()
    for A in old:
        if len(A)>1:
            p=19; assert A[-1]-A[0]<2*p-2
            bad=sum(all((s+k*prev)%p in (1,p-1) for s in A) for k in range(p))
            assert bad==0
            ct['diverse_phases']+=1;ct['surviving_lifts']+=p
    print('p19 lifts of diverse p17 phases',dict(ct))
    for j,A in enumerate(old):
        if len(A)>1:
            print('first diverse origin',6*j,'endpoints',A);break
if __name__=='__main__':reservoir()
