"""Finite rounded-sample only: critical-slice tilt of tested leaf costs.
No asymptotic estimation or certified floating inequalities.
"""
import numpy as np
from scipy.optimize import minimize
import sys

def primitive_root(p):
    return next(g for g in range(2,p) if len({pow(g,j,p) for j in range(p-1)})==p-1)

def setup(ps, t, z):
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
            a=np.moveaxis(a,i,0)
            a=np.concatenate([a.sum(axis=0,keepdims=True),np.fft.fft(a[1:],axis=0)],axis=0)
            a=np.moveaxis(a,0,i)
        return a
    def inv(f):
        a=np.asarray(f,dtype=np.complex128).reshape(shape)
        for i,p in enumerate(ps):
            a=np.moveaxis(a,i,0); u=np.fft.ifft(a[1:],axis=0)
            a=np.concatenate([a[:1]-u.sum(axis=0,keepdims=True),u],axis=0)
            a=np.moveaxis(a,0,i)
        return a
    def fwd_adj(f):
        a=np.asarray(f,dtype=np.complex128).reshape(shape)
        for i,p in enumerate(ps):
            a=np.moveaxis(a,i,0); u=(p-1)*np.fft.ifft(a[1:],axis=0)+a[:1]
            a=np.concatenate([a[:1],u],axis=0); a=np.moveaxis(a,0,i)
        return a
    def inv_adj(f):
        a=np.asarray(f,dtype=np.complex128).reshape(shape)
        for i,p in enumerate(ps):
            a=np.moveaxis(a,i,0); u=np.fft.fft(a[1:],axis=0)/(p-1)
            u[0]-=a[0]
            a=np.concatenate([a[:1],u],axis=0); a=np.moveaxis(a,0,i)
        return a
    unit=np.ones(shape,dtype=bool)
    for i,p in enumerate(ps):
        key=[slice(None)]*nd; key[i]=0; unit[tuple(key)]=False
    rev=np.ix_(*[ind[(2-val)%p] for p,val,ind in zip(ps,vals,inds)])
    def gate(f):return np.where(unit,f[rev],0)
    def gate_adj(f):return np.where(unit,f,0)[rev]
    def delta(res):
        a=np.zeros(shape); a[tuple(ind[res%p] for ind,p in zip(inds,ps))]=1
        return a
    def signed(p):return np.where(p%6==1,p,-p)
    # Costs of tested terminal leaves separately; all others receive a common tilt.
    take=np.isin(t,ps); ti=t[take]; zi=z[take]; to=t[~take]; zo=z[~take]
    order=np.argsort(ti); ti=ti[order]; zi=zi[order]
    A=zi/zo.sum()  # compensating tail tilt preserves finite sample cost constraint
    chis=np.stack([fwd(delta(int(s))) for s in signed(ti)])
    rs=[signed(to)%p for p in ps]
    rt=[np.ones(len(to),dtype=np.int64) for p in ps]
    zk=np.ones_like(zo); tk=[]
    K=96
    for k in range(1,K+1):
        rt=[(a*b)%p for a,b,p in zip(rt,rs,ps)]
        zk*=zo
        flat=np.ravel_multi_index([ind[x] for ind,x in zip(inds,rt)],shape)
        coef=np.bincount(flat,weights=zk/k,minlength=M).reshape(shape)
        tk.append(fwd(coef))
    tk=np.stack(tk); kk=np.arange(1,K+1)
    # Exact algebraic adjoint test on random complex/real numerical vectors.
    rng=np.random.default_rng(947); a=rng.normal(size=shape); b=rng.normal(size=shape)+1j*rng.normal(size=shape)
    assert np.allclose(np.vdot(fwd(a),b),np.vdot(a,fwd_adj(b)),rtol=1e-9,atol=1e-9)
    assert np.allclose(np.vdot(inv(b),a),np.vdot(b,inv_adj(a)),rtol=1e-9,atol=1e-9)
    def eval_obj(d, verbose=False):
        d0=-A@d; z1=zi*np.exp(-d)
        scale=np.exp(-kk*d0)
        tail_hat=np.tensordot(scale,tk,axes=(0,0))
        tail_der=np.tensordot(kk*scale,tk,axes=(0,0))
        # local unit characters extended at zero or global character
        w=z1.reshape((-1,)+(1,)*nd)*chis
        lh=tail_hat-np.sum(np.log1p(-w),axis=0)
        elh=np.exp(lh); Khat=elh-1
        def op(v):return gate(inv(Khat*fwd(v)).real)
        def adj(u):return np.where(unit,fwd_adj(np.conj(Khat)*inv_adj(gate_adj(u))).real,0)
        seed=unit.astype(float); seed/=seed.sum()
        def power(op):
            v=seed.copy()
            for n in range(100):
                new=op(v); s=new.sum(); new/=s
                err=np.abs(new-v).sum(); v=new
                if err<2e-12:break
            return s,v,n+1
        sr,v,ni=power(op); sl,u,nj=power(adj)
        if not np.isclose(sr,sl,rtol=1e-8,atol=1e-10):
            raise RuntimeError(("transpose spectrum mismatch",sr,sl))
        u/=np.sum(u*v)
        # Evaluate derivatives of B in forward mode on the right Perron vector.
        vh=fwd(v)
        der=[]
        for i in range(len(d)):
            dl=A[i]*tail_der-w[i]/(1-w[i])
            dv=gate(inv(elh*dl*vh).real)
            der.append(np.sum(u*dv)/sr)
        if verbose:
            print('detail','M',M,'gates',ps,'d',d,'tailcost',d0,'B',sr,
                  'Z',z1.sum()+zo.sum()*np.exp(-d0),'tested_z',z1,
                  'max_other',zo.max()*np.exp(-d0),'power_iters',ni,nj,'gradient',der,flush=True)
        return np.log(sr),np.array(der)
    init=np.zeros(len(ps)); print('INITIAL',flush=True); f0,g0=eval_obj(init,True)
    # Restrict trial weights strictly below .8.  This is a numerical
    # subdomain, not a proof of global minimization over all positive costs.
    low=np.log(zi/.8); tail_low=np.log(zo.max()/.8)
    # Check derivatives numerically on the sample.
    h=1e-5; fd=np.array([(eval_obj(init+h*np.eye(len(ps))[i])[0]-eval_obj(init-h*np.eye(len(ps))[i])[0])/(2*h) for i in range(len(ps))])
    print('gradient_check',np.max(np.abs(fd-g0)),flush=True)
    res=minimize(eval_obj,init,jac=True,method='SLSQP',
                 bounds=list(zip(low,np.full(len(ps),10.))),
                 constraints=[{'type':'ineq','fun':lambda d:-A@d-tail_low,'jac':lambda d:-A}],
                 options={'ftol':1e-11,'maxiter':60,'disp':False})
    print('OPTIMIZED','success',res.success,'nit',res.nit,'message',res.message,flush=True)
    eval_obj(res.x,True)

data=np.loadtxt('/tmp/atg69-lead/sample_leaf_weights_2pow24.txt')
t=data[:,0].astype(np.int64); z=data[:,2]
if len(sys.argv)>1: sets=[tuple(int(q) for q in sys.argv[1:])]
else: sets=[(5,7),(5,7,11),(5,7,11,13)]
for ps in sets:setup(ps,t,z)
