#!/usr/bin/env python3
"""Exact nonnegative-height reverse closure for one specified MIN gate.
No global clock period. Python 3; standard library only.
"""
from math import isqrt, gcd
from functools import lru_cache
import argparse


def primes(p):
    return tuple(q for q in range(3,p+1,2)
                 if all(q%d for d in range(3,isqrt(q)+1,2)))


def make_model(p):
    ps=primes(p)
    @lru_cache(None)
    def gates(x):
        return tuple((q,0 if (x+1)%q==0 else q+2) for q in ps
                     if (x+1)%q==0 or (x-1)%q==0)
    def window(x,t,q):
        G=gates(x)
        if not any(r==q and (t-a)%(2*r)==0 for r,a in G):
            return None
        if any(r<q and (t-a)%(2*r)==0 for r,a in G):
            return None
        d=min(1+(t-a-1)%(2*r) for r,a in G)
        lo,hi=max(t-d,-x//2),t-1
        return (lo,hi) if lo<=hi else None
    def forward(x,t):
        labels=[]
        while x and gates(x):
            d,q=min((1+(a-t-1)%(2*q),q) for q,a in gates(x))
            t+=d;x-=q-1;labels.append(q)
        return x,t,labels
    return ps,gates,window,forward


def reverse(p,q,m,e,j,cap):
    """Fix y=2mq+e, H'=jq+3e/2, t=(j-m)q+e."""
    ps,gates,window,forward=make_model(p)
    assert q in ps and m>=0 and e in (0,2) and j>=0 and (j-m)%2==e//2
    y=2*m*q+e;t=(j-m)*q+e;x=y+q-1
    assert cap>=x
    W=window(x,t,q)
    if W is None:
        return None
    tail=forward(y,t)
    pending={x:set(range(W[0],W[1]+1))}
    reached={};last=x;canonical=[];roots=[]
    for z in range(x,cap+1,2):
        S=pending.pop(z,set())
        if not S:
            if z-last>=p:break
            continue
        last=z;reached[z]=S
        if z%6==0 and 3-z//2 in S:
            canonical.append(z)
            if min((r for r,a in gates(z)),default=0)==p:roots.append(z)
        for r in ps:
            for eta in (0,2):
                if (z-eta)%(2*r):continue
                z0=z+r-1
                if z0>cap:continue
                a=0 if eta==0 else r+2
                for t0 in S:
                    if (t0-a)%(2*r):continue
                    W0=window(z0,t0,r)
                    if W0:pending.setdefault(z0,set()).update(range(W0[0],W0[1]+1))
    closed=cap-last>=p
    return dict(p=p,q=q,m=m,e=e,j=j,x=x,t=t,window=W,tail=tail,
                last=last,count=sum(map(len,reached.values())),
                minH=min(min(S)+z//2 for z,S in reached.items()),
                canonical=canonical,roots=roots,closed=closed,reached=reached)


def tick_oracle(p,x,s,target_x,target_t,target_q):
    """Independent one-tick simulation until target tick or x too small."""
    ps=primes(p)
    while x>=target_x and s<target_t:
        s+=1
        g=gcd(x+(1 if s%2==0 else -1),s if s%2==0 else s-2)
        q=next((r for r in ps if g%r==0),0)
        if q:
            if (x,s,q)==(target_x,target_t,target_q):return True
            x-=q-1
    return False


def audit(a):
    assert a['closed']
    # Check every nonnegative-height clock at every even position from the
    # target source through one whole maximal-step gap past the closure.
    n=0
    for x in range(a['x'],a['last']+a['p']+2,2):
        for s in range(-x//2,a['t']):
            assert tick_oracle(a['p'],x,s,a['x'],a['t'],a['q'])==(s in a['reached'].get(x,()))
            n+=1
    return n


def debt_step(x,q,a,b,window):
    y=x-q+1
    t=a+2*q*((b-y//2-a+2*q-1)//(2*q))
    while (W:=window(x,t,q)) is None:
        t+=2*q
    return W[0]+x//2


def minimum_word_height(p,labels):
    """Lower bound, not exact word feasibility: relax each height set to a ray."""
    ps,gates,window,forward=make_model(p)
    y=0;b=0
    for q in reversed(labels):
        x=y+q-1
        a=dict(gates(x))[q]
        b=debt_step(x,q,a,b,window)
        y=x
    return y,b


def scalar_closure(p,cap):
    """Ray-relaxed lower envelope over all spatial words, None for no path."""
    ps,gates,window,forward=make_model(p)
    b=[0];last=0;roots=[];maxlow=0
    for x in range(2,cap+1,2):
        if x-last>p:break
        vals=[debt_step(x,q,a,b[(x-q+1)//2],window) for q,a in gates(x)
              if b[(x-q+1)//2] is not None]
        h=min(vals,default=None);b.append(h)
        if h is None:continue
        last=x
        if h<=3:
            maxlow=x
            if x%6==0 and x+1>=p*p and min((r for r,a in gates(x)),default=0)==p:
                roots.append((x,h))
    return b,last,maxlow,roots,cap-last>=p


def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--cap',type=int,default=4000)
    args=ap.parse_args()
    print('p cases closed max_x min_H canonical_roots retirement_roots')
    for p in (17,23,37,47,53,71,97,107):
        cases=[]
        for e in (0,2):
            other=p-2 if e==0 else p+2
            if other in primes(p+2):continue
            for j in range(e//2,21,2):
                a=reverse(p,p,0,e,j,args.cap)
                if a:cases.append(a)
        assert cases and all(a['closed'] for a in cases)
        assert all(a['tail'][0]==0 for a in cases)
        print(p,len(cases),sum(a['closed'] for a in cases),max(a['last'] for a in cases),
              min(a['minH'] for a in cases),sum(len(a['canonical']) for a in cases),
              sum(len(a['roots']) for a in cases))
    print('independent tick audits (target p,q,m,e,j; closure max, states, checked)')
    for spec in [(17,17,0,0,0),(37,37,0,2,1),(47,47,0,2,1),
                 (17,17,1,2,0),(47,43,1,2,2)]:
        a=reverse(*spec,args.cap)
        if a is None:
            print(spec,'invalid target gate');continue
        print(spec,a['last'],a['count'],audit(a),'minH',a['minH'],'tail',a['tail'])

    labels=[17,3,7,5,11,13,11,7,17,3,5,3,13,17,13,7,17,3,5,11,17,5,7,3,5,3,3,17,3,13,5,17,5,7,5,3,17,5,11,7,17,3,13,5,17,3,11,7,17]
    assert minimum_word_height(17,labels)==(390,399)
    print('spatial-only A390 word requires initial height >=399')
    for p in (17,23,29,37,47,53):
        b,last,maxlow,roots,closed=scalar_closure(p,40000)
        assert closed
        print('scalar',p,last,maxlow,len(roots), 'b390',b[195])
        if p==17:assert b[195]==127
        if p==29:
            assert b[23]==0 and make_model(p)[3](46,-23)[0]==42
            print('ray false positive: p29 x46 H0, actual terminal42')

if __name__=='__main__':main()
