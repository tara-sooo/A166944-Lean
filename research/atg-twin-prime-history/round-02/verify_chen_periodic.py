#!/usr/bin/env python3
"""Finite exact check: compress actual low least-factor moves into one wheel map.
Practical thresholds and prime ranges are not the asymptotic theorem's scales."""
from math import isqrt,prod
from collections import Counter
import json

def primes(n):
    a=bytearray([1])*(n+1);a[:2]=bytes([0,0])
    for p in range(2,isqrt(n)+1):
        if a[p]:a[p*p::p]=bytes(1+(n-p*p)//p)
    return [i for i in range(2,n+1) if a[i]]
T=13; B=200; k=5
small=[p for p in primes(T) if p>=5]
M=6*prod(small)
w=100003; X=6*(w*w//48)
P=primes(isqrt(X//2)+5)
def d(p):return p-(1 if p%6==1 else -1)
def pfull(n):
    for p in P:
        if p*p>n:break
        if n%p==0:return p
    return n
def least(v):return min(pfull(v-1),pfull(v+1))
def low(v):
    return next((p for p in small if v%p in (1,p-1)),None)
F={}
for r in range(0,M,6):
    p=low(r)
    if p is None:F[r]=r
    else:
        assert r-d(p)>=0
        F[r]=F[r-d(p)]
def gate(v):
    a,r=divmod(v,M);return a*M+F[r]
def direct(v):
    a=v;steps=0
    while (p:=low(v)) is not None:
        assert p==least(v) # only called on actual large sites
        v-=d(p);steps+=1
    assert v//M==a//M
    return v,steps
wheel_checked=0
for r in range(0,M,6):
    for j in (2,3):
        v=j*M+r; x=v
        while (p:=low(x)) is not None:x-=d(p)
        assert x==gate(v);wheel_checked+=1
roots=[]; stats=Counter();trials=0; example={}
for s in P:
    if not (350<s<=1000):continue
    t0=(X//4+4*w)//s
    t1=(X//3-4*w)//s
    for t in range(t0|1,t1+1,2):
        x=s*t-1;trials+=1
        if x%6 or x<X//4+4*w or x>X//3-4*w or t<=w:continue
        if pfull(t)!=t or pfull(x-1)!=x-1:continue
        assert least(x)==s and s<=w
        assert t>w and x-1>w
        a=x-d(s)
        J=6*((x-5*w//2)//6)
        assert X//4<=J<=X//3 and J+2*w<=x<=J+3*w
        v=a;v_fast=a;steps=[];word=[];residual_points=set()
        for j in range(k+1):
            b,n=direct(v); bfast=gate(v_fast)
            assert b==bfast and b>x-w
            p=least(b);assert b not in residual_points;residual_points.add(b)
            steps.append(n)
            stats['compared_gate_readouts']+=1
            stats['individual_low_steps']+=n
            if p>=B:
                stats['first_B_readout']+=1
                kind='archived'
                break
            if j==k:
                stats['completed_k_without_B']+=1;kind='completed'
                break
            assert T<p<=w and p<=least(b)**2
            word.append(p);v=b-d(p);v_fast=bfast-d(p)
        else:raise AssertionError("unreachable")
        if len(word)!=len(set(word)):stats['root_with_repeated_word_prime']+=1
        # reconstruct offsets from just a residue class and the actual word
        off=gate(a%M)
        for p in word:off=gate(off-d(p))
        assert b==a//M*M+off
        if kind not in example:example[kind]=dict(x=x,s=s,t=t,a=a,gate=b,word=word,low_steps=steps)
        roots.append(x)
        if len(roots)>=50:break
    if len(roots)>=50:break
assert roots and len(set(roots))==len(roots)
print(json.dumps(dict(mode='actual_integer_finite_check_not_asymptotic',X=X,w=w,T=T,M=M,B=B,k=k,
    wheel_translations_checked=wheel_checked,roots=len(roots),trials=trials,
    counts=dict(stats),examples=example),sort_keys=True,indent=2))
