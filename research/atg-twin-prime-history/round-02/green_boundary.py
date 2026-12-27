#!/usr/bin/env python3
"""Green identity, optimally shared residual, and additive boundary example.
Run python3 -B green_boundary.py /path/to/pinned/repo. Standard library.
"""
from fractions import Fraction as Q
from math import gcd,lcm,prod
from pathlib import Path
import json,runpy,sys


def nullfield(M,p):
    A=[[x%p for x in row] for row in M]
    piv=[];n=len(A[0])
    for j in range(n):
        k=len(piv);h=next((i for i in range(k,len(A)) if A[i][j]),None)
        if h is None:continue
        A[k],A[h]=A[h],A[k];inv=pow(A[k][j],-1,p)
        A[k]=[u*inv%p for u in A[k]]
        for i in range(len(A)):
            if i!=k:
                z=A[i][j];A[i]=[(u-z*v)%p for u,v in zip(A[i],A[k])]
        piv.append(j)
    ans=[]
    for j in range(n):
        if j not in piv:
            v=[0]*n;v[j]=1
            for i,c in enumerate(piv):v[c]=-A[i][j]%p
            ans.append(v)
    return ans


def actual(g,w,J,ids):
    ls,bd=g['graph'](w,J);nxt={v:(v-g['d'](qs[-1]),qs[-1]) for v,qs in ls.items() if qs and v not in bd}
    pairs=[];U=set();F={}
    for i in ids:
        q,r=ls[i][0],ls[i][-1];a,b=i-g['d'](q),i-g['d'](r)
        assert i>=J+2*w and i not in bd and a!=b;pairs.append((i,a,b))
        for s in (a,b):
            v=s
            while v not in U:
                U.add(v)
                if v not in nxt:break
                F[v]=nxt[v];v=F[v][0]
    V=sorted(U);ends=sorted(U-set(F));tau={};nu={};P={};path={}
    for v in V:
        if v not in F:tau[v]=v;nu[v]=0;P[v]=1;path[v]=()
        else:
            y,q=F[v];tau[v]=tau[y];nu[v]=q+nu[y];P[v]=q*P[y];path[v]=(v,)+path[y]
    return V,F,ends,pairs,tau,nu,P,path


def main(root):
    d=Path(__file__).parent;lib=runpy.run_path(str(d/'fork_boundary.py'))
    rk,determinantal,det=lib['rankq'],lib['determinantal'],lib['det']
    mod=runpy.run_path(str(d/'shared_boundary.py'))['dense_rank']
    g=runpy.run_path(str(root/'research/twin-prime-sparse-gate-transfer/verify.py'))
    V,F,T,pairs,tau,nu,P,path=actual(g,78,360,[516,528,534,576])
    E=sorted(F);SS={v for _,a,b in pairs for v in (a,b)}
    den={t:lcm(*(P[v] for v in SS if tau[v]==t)) for t in T}
    M=[];K=[];A=[];Delta=[]
    for _,a,b in pairs:
        r=[0]*len(T);r[T.index(tau[a])]+=den[tau[a]]//P[a];r[T.index(tau[b])]-=den[tau[b]]//P[b];M.append(r)
        K.append([(-Q(P[F[x][0]],P[a]) if x in path[a] else 0)+(Q(P[F[x][0]],P[b]) if x in path[b] else 0) for x in E])
        A.append([nu[a]-nu[b],a-b])
        Delta.append([int(v==a)-int(v==b) for v in V])
    D=[[int(v==F[x][0])-F[x][1]*int(v==x) for v in V] for x in E]
    R=[[nu[y]-q*nu[x],y-q*x] for x in E for y,q in [F[x]]]
    def verify(Fvals,R0):
        for i,(_,a,b) in enumerate(pairs):
            for j in range(2):
                v1=sum(M[i][t]*Q(Fvals[t0][j],den[t0]) for t,t0 in enumerate(T))
                v2=sum(K[i][t]*R0[t][j] for t in range(len(E)))
                assert Fvals[a][j]-Fvals[b][j]==v1+v2==A[i][j]
    verify({x:[nu[x],x] for x in V},R)
    assert rk(R)==2
    jm=[a+b for a,b in zip(M,A)]
    assert rk(jm)==4 and rk(M)==3
    # One *physical* error source suffices over Q when only the two observed differences are prescribed.
    src=504;j=E.index(src);L=[17,-3,0,0]
    assert sum(z*K[i][j] for i,z in enumerate(L))==3
    u=[Q(83,3),Q(22)]
    R1=[u if x==src else [Q(0),Q(0)] for x in E]
    Q0=[[Q(z)-K[i][j]*u[l] for l,z in enumerate(row)] for i,row in enumerate(A)]
    Z=[]
    for l in range(2):
        xx=-Q0[0][l]/186;yy=(35*xx-Q0[2][l])/29;zz=Q0[3][l]+yy
        Z.append([xx,yy,zz])
    U={}
    for x in V:
        if x in T:U[x]=[den[x]*Z[l][T.index(x)] for l in range(2)]
        else:
            y,q=F[x];U[x]=[(U[y][l]-R1[E.index(x)][l])/q for l in range(2)]
    verify(U,R1)
    assert rk(R1)==1
    fld={}
    for p in (29,31):
        nf=nullfield(D,p)
        obs=[[sum(c*v for c,v in zip(rr,z))%p for z in nf] for rr in Delta]
        q=mod(obs,p)
        assert q==mod(M,p)==2 and len(nf)==len(T)==3
        assert mod([r+x for r,x in zip(M,obs)],p)==2
        assert mod([r+x for r,x in zip(obs,A)],p)==mod(jm,p)==4
        for k in (0,1):assert mod([r+[a[k]] for r,a in zip(obs,A)],p)==3
        fld[p]={'field_homogeneous_dimension':len(nf),'observable_homogeneous_rank':q,
                'minimum_individual_error_ranks':[1,1],'minimum_joint_error_rank':2}
    H=[66*a-83*b for a,b in A];xx=Q(-H[0],186);yy=(35*xx-H[2])/29;zz=yy+H[3]
    assert [xx,yy,zz]==[Q(6,31),Q(-121434,899),Q(-3185226,899)]
    assert sum(L[i]*A[i][0] for i in range(4))==83 and sum(L[i]*A[i][1] for i in range(4))==66
    assert A[0][0]*A[1][1]-A[0][1]*A[1][0]==12
    one=dict(physical_vertices=V,terminal_order=T,terminal_lcm=den,actual_edge_sources=E,
       J=M,Delta_nu_coordinate=A,edge_residual_of_fixed_physical_fields=R,raw_rank=rk(R),
       rational_minimum_joint_residual_rank=1,one_rational_error={'actual_edge':[504,F[504][1],F[504][0]],
            'residual':[str(t) for t in u],'primitive_terminal_parameters_transposed':[[str(t) for t in row] for row in Z]},
       local=fld,homogeneous_integral_obstruction={'exposed_h':H,'primitive_terminal_parameters':[str(t) for t in [xx,yy,zz]]},
       minimum_joint_error_rank_over_Z=2,universal_one_scalar_loop_obstruction=12)
    V,F,T,pairs,tau,nu,P,path=actual(g,90,444,[630,636,648,666,690,714])
    SS={v for _,a,b in pairs for v in (a,b)}
    G={t:gcd(*(1+nu[x] for x in SS if tau[x]==t)) for t in T}
    assert all(v==1 for v in G.values())
    W=[];M=[];an=[];gx=[]
    for i,a,b in pairs:
        A0,B0=1+nu[a],1+nu[b]
        row=[0]*len(T);row[T.index(tau[a])]+=A0;row[T.index(tau[b])]-=B0;M.append(row)
        W.append((i,tau[a],tau[b],A0,B0));an.append(nu[a]-nu[b]);gx.append(a-b)
    assert all(sum(row)==y for row,y in zip(M,an)) and rk(M)==5
    assert determinantal(M)==[1,1,1,1,476]
    fields={p:lib['evaluate_constraint'](T,W,p) for p in (7,17)}
    for p in (7,17):
        assert fields[p]['rank']==mod(M,p)==4
    assert fields[7]['free_components']==[[522,618,642,660]]
    assert fields[17]['free_components']==[[642,660]]
    L=[(-1)**i*det([r for j,r in enumerate(M) if i!=j]) for i in range(len(M))]
    z=gcd(*L);L=[u//z for u in L]
    assert sum(u*v for u,v in zip(L,an))==0 and sum(u*v for u,v in zip(L,gx))==-2393178
    two=dict(roots=[i for i,_,_ in pairs],terminal_order=T,primitive_gcd=G,matrix=M,
             additive_col=an,mark_displacement_col=gx,terminal_homogeneous_realization=[1]*len(T),
             rank_Q=rk(M),determinantal_divisors=determinantal(M),local=fields,
             actual_used_labels=sorted({q for _,q in F.values()}),
             primitive_left_obstruction=L,application_to_mark_displacement=-2393178)
    return dict(multiplicative_forest=one,additive_unimodular_forest=two)


if __name__=='__main__':
    if not __debug__:raise RuntimeError('no -O')
    print(json.dumps(main(Path(sys.argv[1])),indent=2,sort_keys=True))
