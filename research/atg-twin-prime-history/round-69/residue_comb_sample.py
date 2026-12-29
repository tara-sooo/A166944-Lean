"""Finite sample diagnostics only; rounded leaf weights, floating point."""
import sys
import numpy as np

def primitive_root(p):
    return next(g for g in range(2,p) if len({pow(g,j,p) for j in range(p-1)})==p-1)

def setup(ps, r, z):
    shape=tuple(ps)
    nd=len(ps)
    vals=[]; inds=[]; powers=[]
    for p in ps:
        g=primitive_root(p)
        a=np.array([0]+[pow(g,k,p) for k in range(p-1)],dtype=np.int64)
        index=np.zeros(p,dtype=np.int64); index[a]=np.arange(p)
        vals.append(a); inds.append(index)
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
            a=np.moveaxis(a,i,0)
            u=np.fft.ifft(a[1:],axis=0)
            a=np.concatenate([a[:1]-u.sum(axis=0,keepdims=True),u],axis=0)
            a=np.moveaxis(a,0,i)
        return a
    unit=np.ones(shape,dtype=bool)
    for i,p in enumerate(ps):
        key=[slice(None)]*nd; key[i]=0; unit[tuple(key)]=False
    rev=np.ix_(*[ind[(2-val)%p] for p,val,ind in zip(ps,vals,inds)])
    def gate(f):
        return np.where(unit,f[rev],0)
    li=np.zeros(shape,dtype=np.float64)
    lx=np.zeros(shape,dtype=np.float64)
    rs=[r%p for p in ps]
    rt=[np.ones(len(r),dtype=np.int64) for p in ps]
    zk=np.ones_like(z)
    for k in range(1,81):
        rt=[(a*b)%p for a,b,p in zip(rt,rs,ps)]
        zk*=z
        flat=np.ravel_multi_index([ind[x] for ind,x in zip(inds,rt)],shape)
        coef=np.bincount(flat,weights=zk/k,minlength=int(np.prod(shape))).reshape(shape)
        lx+=coef
        if k==1:li[:]=coef
    li_hat=fwd(li)
    el_hat=np.exp(fwd(lx))
    el=inv(el_hat).real
    one=np.zeros(shape); one[(1,)*nd]=1
    A=gate(el-one-li)
    A=np.maximum(A,0)
    # B exact linear-comb operator.
    def B(v):
        return np.maximum(gate(inv((el_hat-1)*fwd(v)).real),0)
    rho=z.max()**2
    def D(vh):
        result=vh.copy()
        for k in range(2,41):
            f=np.ix_(*[np.array([0]+[1+(j*k)%(p-1) for j in range(p-1)]) for p in ps])
            result+=rho**(k-1)/k*vh[f]
        return result
    def Bstar(v):
        vh=fwd(v)
        return np.maximum(gate((inv(el_hat*D(vh)).real-v)),0)
    def F(v):
        vh=fwd(v)
        return np.maximum(gate(inv(el_hat*np.exp(D(vh))).real-one-li-v),0)
    def estimate(op):
        v=A.copy(); s=v.sum()
        if s==0:return np.nan
        v/=s
        ratios=[]
        for _ in range(80):
            v=op(v); s=v.sum()
            if not (s>0 and np.isfinite(s)):return np.nan
            v/=s; ratios.append(s)
        return ratios[-1],min(ratios[-10:]),max(ratios[-10:])
    x=np.zeros(shape); masses=[]
    for _ in range(20):
        x=F(x); s=x.sum(); masses.append(s)
        if not np.isfinite(s) or s>100:break
    # exact comb lower includes every one-internal-child step, numerical only.
    print('M',np.prod(shape),'gates',ps,'E_leaf',round(el.sum(),12),'A',round(A.sum(),12),
          'B',estimate(B),'Bstar',estimate(Bstar),'F_mass',masses,flush=True)

data=np.loadtxt('/tmp/atg69-lead/sample_leaf_weights_2pow24.txt')
p=data[:,0].astype(np.int64); z=data[:,2]; r=np.where(p%6==1,p,-p)
print('finite X=2^24 sample: leaf mass',z.sum(),'max',z.max(),flush=True)
for ps in ([5],[7],[11],[5,7],[5,7,11],[5,7,11,13],[5,7,11,13,17]):
    setup(ps,r,z)
