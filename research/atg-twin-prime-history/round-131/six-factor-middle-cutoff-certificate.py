"""Exact extra-inactive upper triple comparison in the far one-low branch."""
from itertools import combinations
from fractions import Fraction as Q
import importlib.util
from pathlib import Path
p=Path(__file__).with_name('six-factor-near-farkas.py')
spec=importlib.util.spec_from_file_location('near',p)
near=importlib.util.module_from_spec(spec)
spec.loader.exec_module(near)
T,F,rows,wsup=near.T,near.F,near.rows,near.wsup
# Original exact far comparisons when the extra middle cut removes nothing.
oldcount=0; oldmax=None
for mask in F:
    tr={t for i,t in enumerate(T) if mask>>i&1}
    n=len(tr); E={p for t in tr for p in combinations(t,2)}; U=len(E)
    ni=[sum(i in t for t in tr) for i in range(6)]
    D=[sum(i in e for e in E) for i in range(6)]
    ca=[4+n-U+D[i]-ni[i] for i in range(6)]
    ma=sum(D[i]-ni[i]-1 for i in range(5))+max(0,D[5]-ni[5]-1)
    cp=[U-4-n+ni[i]-D[i] for i in range(6)]
    cp[0]=U-4-n+max(ni[0]-D[0],-1)
    for rank in (2,3,4):
        omit={t for t in tr if t[0]==0 and t[1]>=rank}
        if not omit:continue
        need={(0,1,2)}|{(0,1,i) for _,j,k in omit for i in (j,k)}
        assert need<=tr and not need&omit
        ell=len(need)
        XA=6*(n-len(omit))+24*ell
        XP=Q('1.5')*(n-len(omit))+Q('4.5')*ell
        for tiny in (True,False):
            ea=Q('1.54')*min(4,15-U) if tiny else Q('.54')*(15-U)
            ep=Q('.54')*(min(4,15-U) if tiny else 15-U)
            A=wsup(ca)+ma+4*(3*n-U)+ea-XA
            P=wsup(cp)+3*n-U+ep-XP
            oldcount+=1
            val=max(A,P)
            oldmax=val if oldmax is None else max(oldmax,val)
assert oldcount==94 and oldmax==Q('-3.59')
print('far without extra-inactive cases',oldcount,'max',oldmax)
cnt=0; maxA=None; maxP=None
for mask in F:
    tr={t for i,t in enumerate(T) if mask>>i&1}
    n=len(tr); E={p for t in tr for p in combinations(t,2)}; U=len(E)
    ni=[sum(i in t for t in tr) for i in range(6)]
    D=[sum(i in e for e in E) for i in range(6)]
    ca=[4+n-U+D[i]-ni[i] for i in range(6)]
    ma=sum(D[i]-ni[i]-1 for i in range(5))+max(0,D[5]-ni[5]-1)
    cp=[U-4-n+ni[i]-D[i] for i in range(6)]
    cp[0]=U-4-n+max(ni[0]-D[0],-1)
    for rank in (2,3,4,5):
        omit={t for t in tr if t[0]==0 and t[1]>=rank}
        need={(0,1,2)}|{(0,1,i) for _,j,k in omit for i in (j,k)}
        for Lmask in F:
            if Lmask&mask!=Lmask:continue
            lower={t for i,t in enumerate(T) if Lmask>>i&1}
            if not need<=lower:continue
            for m in (2,3):
                miss={t for t in tr-lower if t[1]<m}
                if not miss:continue
                if any(t[2]!=5 for t in miss):continue
                if any((i,j,k) not in lower for i,j,_ in miss for k in (3,4)):continue
                ell=len(lower-omit)
                # miss is the extra upper loss, disjoint from lower. Count
                # the union: no double debit even in enlarged abstract cells.
                cntin=n-len(omit|miss)
                XA=6*cntin+24*ell
                XP=Q('1.5')*cntin+Q('4.5')*ell
                for a0,a1,z in rows:
                    tiny=a1<=Q('.03')
                    ea=Q('1.54')*min(4,15-U) if tiny else Q('.54')*(15-U)
                    ep=Q('.54')*(min(4,15-U) if tiny else 15-U)
                    A=wsup(ca)+ma+4*(3*n-U)+ea-XA
                    P=wsup(cp)+3*n-U+ep-XP
                    assert A<=0 and P<=0, (mask,Lmask,rank,m,a0,A,P)
                    cnt+=1
                    maxA=A if maxA is None else max(maxA,A)
                    maxP=P if maxP is None else max(maxP,P)
assert cnt==4112
print('far extra-inactive cases',cnt,'maxA',maxA,'maxP',maxP)
