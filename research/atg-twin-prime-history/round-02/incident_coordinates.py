"""Exact finite checks for global-incident-coordinates.md and twisted-diamonds.md."""
from collections import defaultdict
from fractions import Fraction
from importlib.util import module_from_spec, spec_from_file_location
from math import isqrt, prod
from pathlib import Path
import itertools, json

REPO=Path(__file__).resolve().parents[3]
spec=spec_from_file_location("actual",REPO/"research/twin-prime-sparse-gate-transfer/verify.py")
old=module_from_spec(spec);spec.loader.exec_module(old)

def add_congruence(a,m,b,n):
    return a+m*(((b-a)*pow(m,-1,n))%n),m*n

def nearest(r,m,t):
    return r + m*((2*(t-r)+m)//(2*m))

def feature():
    w,J=160,936
    labels,_=old.graph(w,J); a=2
    F=lambda v: v*(v*v-1)*(v*v-4)
    D=1<<(2*max(abs(F(v)) for v in labels)**a).bit_length()
    incidence=defaultdict(dict); edges=defaultdict(list)
    for x, qs in labels.items():
        for p in qs:
            y=x-old.d(p)
            if y not in labels: continue
            s=1 if x%p==1 else -1;k=(x-s)//p
            assert y==p*(k-1)+s+(p-old.d(p))
            for z in (x,y):
                assert p not in incidence[z]
                incidence[z][p]=(s,k)
            edges[p].append((x,y))
    poles={}
    for v in labels:
        unscaled=[0,0];m=1
        assert F(v)%prod(incidence[v])==0
        for p,pair in incidence[v].items():
            for j,val in enumerate(pair):
                unscaled[j],mnew=add_congruence(unscaled[j],m,D*val,p**a)
            m=mnew
        aa=nearest(unscaled[0],m,D*v);cc=nearest(unscaled[1],m,0)
        assert 4*abs(aa-D*v)<D and 4*abs(cc)<D
        poles[v]=(aa,cc)
    assert [v for v in sorted(poles,key=lambda z:poles[z][0])]==sorted(poles)
    detected=0
    for p,ee in edges.items():
        m=p**a; col=set()
        for x,y in ee:
            xx=tuple((u*pow(D,-1,m))%m for u in poles[x])
            yy=tuple((u*pow(D,-1,m))%m for u in poles[y])
            assert xx==yy==tuple(t%m for t in incidence[x][p])
            if p**(a+1)>3*w:
                assert xx not in col;detected+=1;col.add(xx)
    return dict(w=w,J=J,vertices=len(labels),edges=sum(map(len,edges.values())),
                denominator_bits=D.bit_length(),precision=a,
                distinct_at_high_precision_edges=detected)

def diamond():
    Q=1000
    ps=list(old.primes(2*Q))
    aa=[x for x in ps if Q<x<2*Q and x%30==1]
    bb=[x for x in ps if Q<x<2*Q and x%30==29]
    p,t,r,s=next((p,t,r,s) for p,t in itertools.combinations(aa,2)
                 for r,s in itertools.combinations(bb,2)
                 if p+t-r-s==4 and old.d(p)!=old.d(r))
    u,m=0,30
    for q,z in [(p,1),(r,-1),(t,old.d(p)+1),(s,old.d(r)-1)]:
        u,m=add_congruence(u,m,z,q)
    for q in old.primes(isqrt(2*Q)):
        if m%q==0:continue
        out=next(i for i in range(q) if all((i-v)%q not in (1,q-1)
                 for v in (0,old.d(p),old.d(r))))
        u,m=add_congruence(u,m,out,q)
    x=u+m; a=x-old.d(p);b=x-old.d(r);z=a-old.d(t)
    assert z==b-old.d(s) and len({x,a,b,z})==4
    w=isqrt(28*x);X=6*(w*w//48);J=6*((2*x-5*w)//12)
    assert X//4<=J<=X//3 and J+2*w<=x<=J+3*w and z>J+w+1
    for v,q in [(x,p),(x,r),(a,t),(b,s)]:
        assert (v*v-1)%q==0 and q<=w
        assert all((v*v-1)%p0 for p0 in old.primes(isqrt(2*Q)))
    sign=lambda q: q-old.d(q)
    assert sign(p)+sign(t)-sign(r)-sign(s)==4
    return dict(Q=Q,top=x,w=w,cut=J,labels_plus=[p,t],labels_minus=[r,s],
                physical_displacement=x-z,plus_integer_gain=p+t,minus_integer_gain=r+s,
                sign_holonomy=4,min_label=min(p,t,r,s))
if __name__=="__main__":
    if not __debug__:raise SystemExit("Run with assertions")
    print(json.dumps(dict(dictionary=feature(),twisted_diamond=diamond()),indent=2))
