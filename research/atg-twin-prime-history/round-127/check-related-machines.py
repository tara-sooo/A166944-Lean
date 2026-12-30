"""Replay finite arithmetic macros on the two exact public transition tables.
Pass the official .tm files named in the README as the two positional arguments.
This test does not decide either nontermination or PA equivalence.
"""
from pathlib import Path
import sys, hashlib

def read_table(path, blob):
    b=Path(path).read_bytes()
    assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\x00'+b).hexdigest()==blob
    rows=b.decode().strip().split('_')
    return {chr(65+i):(row[:3],row[3:]) for i,row in enumerate(rows)}
def tick(tab, tape, h, state):
    w,d,st=tab[state][int(h in tape)]
    if w=='1': tape.add(h)
    else: tape.discard(h)
    return h+(1 if d=='R' else -1),st
def encoded(n,p):
    return {p+2*i+j for i in range(n.bit_length()) for j in (0,1) if j==0 or (n>>i)&1}
def run12(t):
    ct=0
    for n in range(1,513):
        for p in (-19,0,7):
            dest=n//2 if n%2==0 else (3*n+1)//2
            nsteps=3 if n==1 else 2 if n%2==0 else 4*dest.bit_length()+4
            tape=encoded(n,p)
            h,st=p,'A'
            for _ in range(nsteps):
                assert st!='Z'; h,st=tick(t,tape,h,st)
            if n==1: assert (st,h,tape)==('Z',p+1,set())
            else: assert (st,h,tape)==('A',p+2,encoded(dest,p+2)),(n,st,h,tape)
            ct+=1
    return ct
def canonical(M,v): return set(range(M))-{v-1}
def run16(tab):
    tape=set();h=0;st='A'
    for _ in range(4): h,st=tick(tab,tape,h,st)
    assert (st,h,tape)==('D',0,canonical(2,2))
    ctr=0
    for M in range(2,81):
      for v in range(1,M+1):
        tape=canonical(M,v); h=0; st='D'
        u=(3*v+1)//2 if v%2 else v//2
        if v==1 or u>M: want=('D',0,canonical(M+1,M+1))
        elif u==M: want=('Z',M+1,canonical(M,M))
        else: want=('D',0,canonical(M,u))
        for _ in range(100*M*M):
            h,st=tick(tab,tape,h,st)
            if (st,h,tape)==want: break
            assert st!='Z',(M,v,st,h,tape)
        else: raise AssertionError((M,v,"not seen"))
        ctr+=1
    return ctr
if __name__=="__main__":
    t12=read_table(sys.argv[1],"79423e1ef356eb473989e8145f5e08830dc5b09c")
    t16=read_table(sys.argv[2],"1b7ee6fb8f844a3be802efbe6ed2480fa7db1a90")
    print("evaluator macro cases:",run12(t12))
    print("cycle-detector macro cases:",run16(t16))
