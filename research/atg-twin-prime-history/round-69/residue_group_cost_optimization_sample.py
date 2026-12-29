"""Finite X=2^24 rounded-sample diagnostic: all occupied residue group cost tilts.
Same critical sample constraint, no certified arithmetic or asymptotic conclusions.
"""
import numpy as np
from scipy.optimize import minimize
import sys

def primitive_root(p):
    return next(g for g in range(2,p) if len({pow(g,j,p) for j in range(p-1)})==p-1)

def setup(ps,t,z):
    shape=tuple(ps); nd=len(ps); M=int(np.prod(shape))
    vals=[]; inds=[]
    for p in ps:
        g=primitive_root(p)
        a=np.array([0]+[pow(g,k,p) for k in range(p-1)],dtype=np.int64)
        i=np.zeros(p,dtype=np.int64); i[a]=np.arange(p)
        vals.append(a); inds.append(i)
    def fwd(f):
        a=np.asarray(f,dtype=np.complex128).reshape(shape)
        for i,p in enumerate(ps):
            a=np.moveaxis(a,i,0); a=np.concatenate([a.sum(axis=0,keepdims=True),np.fft.fft(a[1:],axis=0)],axis=0); a=np.moveaxis(a,0,i)
        return a
    def inv(f):
        a=np.asarray(f,dtype=np.complex128).reshape(shape)
        for i,p in enumerate(ps):
            a=np.moveaxis(a,i,0); u=np.fft.ifft(a[1:],axis=0); a=np.concatenate([a[:1]-u.sum(axis=0,keepdims=True),u],axis=0); a=np.moveaxis(a,0,i)
        return a
    def fwd_adj(f):
        a=np.asarray(f,dtype=np.complex128).reshape(shape)
        for i,p in enumerate(ps):
            a=np.moveaxis(a,i,0); u=(p-1)*np.fft.ifft(a[1:],axis=0)+a[:1]; a=np.concatenate([a[:1],u],axis=0); a=np.moveaxis(a,0,i)
        return a
    def inv_adj(f):
        a=np.asarray(f,dtype=np.complex128).reshape(shape)
        for i,p in enumerate(ps):
            a=np.moveaxis(a,i,0); u=np.fft.fft(a[1:],axis=0)/(p-1); u[0]-=a[0]; a=np.concatenate([a[:1],u],axis=0); a=np.moveaxis(a,0,i)
        return a
    unit=np.ones(shape,dtype=bool)
    for i,p in enumerate(ps):
        key=[slice(None)]*nd; key[i]=0; unit[tuple(key)]=False
    rev=np.ix_(*[ind[(2-val)%p] for p,val,ind in zip(ps,vals,inds)])
    def gate(f):return np.where(unit,f[rev],0)
    def gate_adj(f):return np.where(unit,f,0)[rev]
    r=np.where(t%6==1,t,-t)
    groups=np.ravel_multi_index([ind[r%p] for p,ind in zip(ps,inds)],shape)
    weight0=np.bincount(groups,weights=z,minlength=M)
    active=np.flatnonzero(weight0>0); weight=weight0[active]
    max_z=np.zeros(M); np.maximum.at(max_z,groups,z); max_z=max_z[active]
    sqrtw=np.sqrt(weight)
    # (a^k) at each coordinate in the actual CRT monoid basis.
    rr=np.unravel_index(active,shape); res=[val[x] for val,x in zip(vals,rr)]
    cur=[np.ones(len(active),dtype=np.int64) for p in ps]
    K=96; zk=np.ones_like(z); gk=[]; pk=[]
    for k in range(1,K+1):
        zk*=z
        gk.append(np.bincount(groups,weights=zk,minlength=M)[active])
        cur=[(a*b)%p for a,b,p in zip(cur,res,ps)]
        pk.append(np.ravel_multi_index([ind[x] for ind,x in zip(inds,cur)],shape))
    gk=np.stack(gk); pk=np.stack(pk); kk=np.arange(1,K+1)
    seed=unit.astype(float); seed/=seed.sum()
    def obj(s,verbose=False):
        d=s/sqrtw
        wk=gk*np.exp(-kk[:,None]*d)
        lc=np.zeros(M)
        for k,zv,ix in zip(kk,wk,pk):np.add.at(lc,ix,zv/k)
        elh=np.exp(fwd(lc)); Khat=elh-1
        def op(v):return gate(inv(Khat*fwd(v)).real)
        def adj(u):return np.where(unit,fwd_adj(np.conj(Khat)*inv_adj(gate_adj(u))).real,0)
        def power(op):
            v=seed.copy()
            for n in range(100):
                new=op(v); s=new.sum(); new/=s
                err=np.abs(new-v).sum(); v=new
                if err<2e-12:break
            return s,v,n+1
        sr,v,ni=power(op); sl,u,nj=power(adj)
        assert np.isclose(sr,sl,rtol=1e-8)
        u/=np.sum(u*v)
        # derivative with respect to monoid-Euler logarithm coefficient at a:
        # G(a)=<Gamma^* u, delta_a*(E_L*v)>/sr.
        G=fwd_adj(np.conj(elh*fwd(v))*inv_adj(gate_adj(u))).real.ravel()/sr
        grad_d=-np.sum(wk*G[pk],axis=0)
        if verbose:
            print('detail','M',M,'gates',ps,'groups',len(active),'B',sr,
                  'Z',np.sum(weight*np.exp(-d)), 'cost_balance',weight@d,
                  'max_z',np.max(max_z*np.exp(-d)),
                  'minmax_d',d.min(),d.max(),'iters',ni,nj,flush=True)
        return np.log(sr),grad_d/sqrtw
    init=np.zeros(len(active)); f0,g0=obj(init,True)
    rng=np.random.default_rng(420); vec=rng.normal(size=len(active))
    vec-=sqrtw*(sqrtw@vec)/(sqrtw@sqrtw); vec/=np.linalg.norm(vec)
    h=1e-5; fd=(obj(init+h*vec)[0]-obj(init-h*vec)[0])/(2*h)
    print('directional_gradient_error',abs(fd-g0@vec),flush=True)
    # Same sample critical slice. Restrict to z<=.8 and cost shift <=8
    # to keep all finite floating power truncations safely bounded.
    low=np.log(max_z/.8)*sqrtw; hi=8*sqrtw
    res=minimize(obj,init,jac=True,method='SLSQP',
                 bounds=list(zip(low,hi)),
                 constraints=[{'type':'eq','fun':lambda s:sqrtw@s,'jac':lambda s:sqrtw}],
                 options={'ftol':1e-10,'maxiter':60,'disp':False})
    print('OPTIMIZED','success',res.success,'nit',res.nit,'message',res.message,flush=True)
    obj(res.x,True)
data=np.loadtxt('/tmp/atg69-lead/sample_leaf_weights_2pow24.txt')
t=data[:,0].astype(np.int64); z=data[:,2]
if len(sys.argv)>1: sets=[tuple(int(q) for q in sys.argv[1:])]
else: sets=[(5,7),(5,7,11)]
for ps in sets:setup(ps,t,z)
