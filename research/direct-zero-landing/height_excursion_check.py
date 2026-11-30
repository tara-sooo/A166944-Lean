#!/usr/bin/env python3
"""Reproduce the finite CRT excursion certificate and a small canonical orbit."""
from math import isqrt


def primes(p):
    sieve = bytearray(b'\1') * (p + 1)
    sieve[:2] = b'\0\0'
    for q in range(2, isqrt(p) + 1):
        if sieve[q]:
            sieve[q*q:p+1:q] = b'\0' * ((p-q*q)//q+1)
    return [q for q in range(3,p+1,2) if sieve[q]]


def certificate():
    qs = [92821,91771,90931,81901,70981,60901,51241,83791,65101,47881,36541,88411]
    ks = [0,1,2,2,2,2,2,1,1,1,1,0]
    p = qs[0]
    ps = primes(p)
    assert len(set(qs)) == len(qs) and all(q in ps for q in qs)
    D = [0]
    for q in qs:
        D.append(D[-1]+q-1)
    # All A = 0 (mod 4), A = residues[r] (mod r) exist by CRT.
    # Choose A > max(D[-1],p*p), so the terminal is positive and A is non-twin.
    residues = {}
    for r in ps:
        if r in qs:
            i = qs.index(r)
            v = (D[i]-1)%r
            assert all((v-d)%r not in (1,r-1) for j,d in enumerate(D) if j!=i)
        else:
            forbidden = {(d+e)%r for d in D for e in (-1,1)}
            assert len(forbidden)<r
            v = next(v for v in range(r) if v not in forbidden)
        residues[r]=v
    assert residues[3]==0
    H=3; T=0
    print('p',p,'events',len(qs),'total displacement',D[-1])
    for i,(q,k) in enumerate(zip(qs,ks)):
        active = [r for r,v in residues.items() if (v-D[i])%r in (1,r-1)]
        assert active == [q] and (residues[q]-D[i]+1)%q==0
        A4q = next(residues[q]+l*q for l in range(4) if (residues[q]+l*q)%4==0)
        t = (3-A4q//2+T)%(2*q)
        d = 1+(-t-1)%(2*q)
        H += d-(q-1)//2
        T += d
        assert H==k*q
        print(q,d,H,D[i+1])
    assert H==0 and all((v-D[-1])%r not in (1,r-1) for r,v in residues.items())
    print('all CRT constraints, canonical gates, and positive terminal verified')


def small_orbit():
    A=1021830; p=37; ps=primes(p)
    assert min(q for q in ps if (A-1)%q==0 or (A+1)%q==0)==p
    x=A;t=3-A//2;maxH=3;steps=0
    while True:
        events=[]
        for q in ps:
            a=0 if (x+1)%q==0 else q+2 if (x-1)%q==0 else None
            if a is not None:
                events.append((1+(a-t-1)%(2*q),q))
        if not events:break
        d,q=min(events);t+=d;x-=q-1;steps+=1
        maxH=max(maxH,t+x//2)
    assert maxH==372 and A-x==450
    print('small canonical orbit',A,p,'maxH',maxH,'terminal',x,'steps',steps)


if __name__=='__main__':
    certificate()
    small_orbit()
