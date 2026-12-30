"""Exact rational verification of all remaining near-omission six-slot cells.

The optional --generate mode uses a numerical LP only to find sparse candidate
multipliers. The normal mode verifies every one by exact Fraction inequalities
and does not require a solver.
"""
from itertools import combinations
from fractions import Fraction as Q
from pathlib import Path
import json,sys
T=list(combinations(range(6),3));M=[sum(1<<i for i in t) for t in T]
idx={m:i for i,m in enumerate(M)}
pred=[sum(1<<j for j,u in enumerate(T) if all(a<=b for a,b in zip(u,t))) for t in T]
comp=[idx[63^m] for m in M]
F=[]
for mask in range(1,1<<20,2):
    ii=[i for i in range(20) if mask>>i&1]
    if any((pred[i]&mask)!=pred[i] or mask>>comp[i]&1 for i in ii):continue
    F.append(mask)
assert len(F)==35
rows=[(Q(1,3650),Q('.01'),Q('.195')),(Q('.01'),Q('.02'),Q('.190')),
      (Q('.02'),Q('.03'),Q('.185')),(Q('.03'),Q('.04'),Q('.185')),
      (Q('.04'),Q('.05'),Q('.180')),(Q('.05'),Q('.06'),Q('.175')),
      (Q('.06'),Q('.07'),Q('.170')),(Q('.07'),Q('.08'),Q('.170'))]
def wsup(cs):
    beta=max(Q(sum(cs[j:]),6-j) for j in range(6))
    return beta*(1 if beta>=0 else Q('.99'))+Q('.01')*max(0,-cs[0])
def constraints(tr,lower,rank,a0,a1,z):
    A=[]; b=[]
    def add(ix,v,sign=1):
        row=[0]*6
        for i in ix:row[i]+=sign
        A.append(row);b.append(Q(v)*sign)
    add(range(6),1);add(range(6),Q('.99'),-1)
    for i in range(5):
        row=[0]*6;row[i]=1;row[i+1]=-1;A.append(row);b.append(Q(0))
    add([0],a1);add([0],a0,-1);add([1],z);add([1],z-Q('.02'),-1)
    add([rank-1],z);add([rank],z,-1);add(range(4),Q('.49'),-1)
    for t in T:
        if t in lower:add(t,Q('.46'))
        elif t in tr:add(t,Q('.48'));add(t,Q('.46'),-1)
        else:add(t,Q('.48'),-1)
    # Slots constrained to [0,1] by the mathematical hypotheses.
    # b>.08 is not needed; allowing its absence enlarges the cells.
    return A,b
def cases():
    total=0; easy=0; failed_labels=0
    out={}
    for mask in F:
        tr=[t for i,t in enumerate(T) if mask>>i&1]
        n=len(tr);E={p for t in tr for p in combinations(t,2)};U=len(E)
        ni=[sum(i in t for t in tr) for i in range(6)];D=[sum(i in e for e in E) for i in range(6)]
        for rank in (2,3,4):
            omit=[t for t in tr if t[0]==0 and t[1]>=rank]
            o=len(omit)
            if not o:continue
            for Lmask in F:
                if Lmask&mask!=Lmask:continue
                lower={t for i,t in enumerate(T) if Lmask>>i&1}
                need={(0,1,2)}|{(0,1,j) for _,j,k in omit}
                if not need<=lower:continue
                ell=sum(t in lower and t not in omit for t in tr)
                XA=6*(n-o)+24*ell; XP=Q(3,2)*(n-o)+Q(9,2)*ell
                ca=[4+n-U+D[i]-ni[i] for i in range(6)]
                ma=sum(D[i]-ni[i]-1 for i in range(5))+max(0,D[5]-ni[5]-1)
                cp=[U-4-n+ni[i]-D[i] for i in range(6)]
                cp[0]=U-4-n+max(ni[0]-D[0],-1)
                for tab,(a0,a1,z) in enumerate(rows):
                    total+=1
                    tiny=a1<=Q('.03')
                    ea=Q('1.54')*min(4,15-U) if tiny else Q('.54')*(15-U)
                    ep=Q('.54')*(min(4,15-U) if tiny else 15-U)
                    A=wsup(ca)+ma+4*(3*n-U)+ea-XA
                    P=wsup(cp)+3*n-U+ep-XP
                    if max(A,P)<=0:easy+=1;continue
                    failed_labels+=int(A>0)+int(P>0)
                    key=f'{mask}:{Lmask}:{rank}:{tab}'
                    assert key not in out
                    out[key]=constraints(tr,lower,rank,a0,a1,z)
    assert easy==5070 and failed_labels==93
    return out,total,easy,failed_labels
def verify_weights(A,b,weights,den):
    l=[Q(0)]*len(b)
    for j,n in weights:
        assert 0<=j<len(b) and l[j]==0 and n>0
        l[j]=Q(n,den)
    residual=[sum(li*row[i] for li,row in zip(l,A)) for i in range(6)]
    rhs=sum(li*bi for li,bi in zip(l,b))
    lhs_lower=sum(min(Q(0),c) for c in residual)
    assert rhs<lhs_lower
    return lhs_lower-rhs
def main():
    cells,total,easy,failed_labels=cases()
    fn=Path(__file__).with_name('six-factor-near-farkas-certificates.json')
    if '--generate' in sys.argv:
        import numpy as np
        from scipy.optimize import linprog
        den=10**9; cert={}
        for key,(A,b) in cells.items():
            A0=np.array(A,dtype=float); b0=np.array([float(q) for q in b])
            sol=linprog([0.]*6+[1.],A_ub=np.column_stack([A0,-np.ones(len(b))]),b_ub=b0,
                        bounds=[(0,1)]*6+[(0,None)],method='highs')
            assert sol.success and sol.fun>0, (key,sol)
            ws=[[j,round(-m*den)] for j,m in enumerate(sol.ineqlin.marginals) if round(-m*den)>0]
            verify_weights(A,b,ws,den)
            cert[key]=ws
        fn.write_text(json.dumps(dict(denominator=den,cells=cert),sort_keys=True,indent=2)+'\n')
    data=json.loads(fn.read_text());den=data['denominator'];cert=data['cells']
    assert den>0 and set(cert)==set(cells)
    margins=[verify_weights(A,b,cert[key],den) for key,(A,b) in cells.items()]
    print('families',len(F),'cells',total,'coarse nonpositive',easy,
          'remaining labels',failed_labels,'exact infeasible cells',len(cells))
    print('minimum rational strict separation',min(margins))
if __name__=='__main__':main()
