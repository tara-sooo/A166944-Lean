#!/usr/bin/env python3
"""Independent exact CRT enumeration of compressed greedy words (stdlib only)."""
from itertools import product
from math import isqrt

def lpf(n):
    for q in range(2,isqrt(n)+1):
        if n%q==0:return q
    return n

def p(x):return min(lpf(x-1),lpf(x+1)) if x else 10**20

def d(q):return q-1 if q%6==1 else q+1

def join(a,m,b,q):
    if m%q==0:
        return (a,m) if a%q==b%q else None
    return a+m*((b-a)*pow(m,-1,q)%q),m*q

def run(w,qs,R,K):
    P=6
    for q in (5,7):
        if q<=w:P*=q
    drops=[0]*(P//6)
    for a in range(6,P,6):
        q=p(a)
        if q<=w:drops[a//6]=d(q)+drops[(a-d(q))//6]
    def T(x):return x-drops[(x%P)//6]
    def literal(x):
        while x and p(x)<=w:x-=d(p(x))
        return x
    for x in range(6,3*P,6):assert T(x)==literal(x)
    for k in range(1,K+1):
        exact=set(); brute=set(); repeat=0; pins=0
        for x in range((R+5)//6*6,2*R+1,6):
            a=x;word=[]
            for i in range(k):
                q=p(a)
                if q not in qs or a<d(q):break
                word.append(q);a=literal(a-d(q))
            if len(word)==k and a>0 and p(a)>w:brute.add((x,tuple(word),a))
        for word in product(qs,repeat=k):
            for a in range(0,P,6):
                if a and p(a)<=w:continue
                D=0; ds=[]
                for q in word:
                    ds.append(D)
                    D+=d(q)
                    D+=drops[((a-D)%P)//6]
                for signs in product((-1,1),repeat=k):
                    ap=(a,P)
                    for q,Di,s in zip(word,ds,signs):
                        ap=join(*ap,Di+s,q)
                        if ap is None:break
                    if ap is None:continue
                    pins+=1
                    b,m=ap
                    for x in range(b+((R-b+m-1)//m)*m,2*R+1,m):
                        if x-D<=0 or any(p(x-Di)!=q for Di,q in zip(ds,word)):continue
                        assert p(x-D)>w
                        exact.add((x,word,x-D))
        assert exact==brute
        repeat=sum(len(set(word))<k for _,word,_ in exact)
        print(f'w={w} R={R} k={k} exact={len(exact)} repeated={repeat} nonempty_crt_classes={pins}')

for w in (5,7):run(w,(11,13,17,19,23,29),12000,3)
