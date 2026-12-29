"""Exploratory floating-point finite-monoid lower/upper iteration.
Not a proof of convergence, divergence, or a statement about infinite endpoints.
The sample label weights are normalized from finite actual occurrence counts.
"""
import numpy as np, sys, time


def primitive(p):
    for g in range(2,p):
        order=[]; a=1
        for i in range(p-1):
            order.append(a);a=a*g%p
        if len(set(order))==p-1:return np.asarray(order)
    raise ValueError(p)

def transform(a, primes, orders, inv=False):
    a=np.array(a,dtype=np.complex128,copy=True)
    for i,(p,g) in enumerate(zip(primes,orders)):
        x=np.moveaxis(a,i,0); y=np.empty_like(x)
        if not inv:
            y[0]=np.sum(x,axis=0)
            y[1:]=np.fft.fft(x[g],axis=0)
        else:
            unit=np.fft.ifft(x[1:],axis=0)
            y[g]=unit;y[0]=x[0]-unit.sum(axis=0)
        a=np.moveaxis(y,0,i)
    return a

def transpose_transform(a,primes,orders):
    a=np.array(a,dtype=np.complex128,copy=True)
    for i,(p,g) in enumerate(zip(primes,orders)):
        x=np.moveaxis(a,i,0);y=np.empty_like(x)
        y[0]=x[0]
        y[g]=x[0]+np.fft.fft(x[1:],axis=0)
        a=np.moveaxis(y,0,i)
    return a

def column_survival(eh,ps,orders):
    c=np.ones(tuple(ps),dtype=np.complex128)
    for i,(p,g) in enumerate(zip(ps,orders)):
        j=int(np.flatnonzero(g==2)[0]); c1=np.r_[1,-np.exp(2j*np.pi*np.arange(p-1)*j/(p-1))/(p-1)]
        shape=[1]*len(ps);shape[i]=p;c*=c1.reshape(shape)
    out=transpose_transform(c*(eh-1),ps,orders)
    out=out[tuple(slice(1,None) for _ in ps)]
    return float(np.min(out.real)),float(np.max(out.real)),float(np.mean(out.real))

def powerhat(xh,k,ps):
    a=xh
    for i,p in enumerate(ps):
        inds=np.r_[0,1+((np.arange(p-1)*k)%(p-1))]
        a=np.take(a, inds,axis=i)
    return a

def gate(g,ps):
    for i,p in enumerate(ps):
        g=np.take(g,(2-np.arange(p))%p,axis=i)
        a=[slice(None)]*len(ps);a[i]=0;g[tuple(a)]=0
    return g

def run(ps,t,z,max_iter=40):
    dims=tuple(ps);n=int(np.prod(ps));ordr=[primitive(p) for p in ps]
    signed=np.where(t%6==1,t,-t)
    residues=[signed%p for p in ps]
    ind=np.ravel_multi_index(residues,dims)
    leaf=np.bincount(ind,weights=z,minlength=n).reshape(dims)
    lg=np.zeros(dims,dtype=float)
    powers=[np.ones(len(t),dtype=np.int64) for p in ps];zk=np.ones_like(z)
    for k in range(1,36):
        for i,p in enumerate(ps):powers[i]=(powers[i]*residues[i])%p
        zk*=z
        ind=np.ravel_multi_index(powers,dims)
        lg+=np.bincount(ind,weights=zk/k,minlength=n).reshape(dims)
    lh=transform(lg,ps,ordr); rho=float(max(z));zero=np.zeros(dims);zero[(1,)*len(ps)]=1
    print('M',n,'primes',ps,'Z',sum(z),'L_A total',np.exp(lg.sum()),flush=True)
    leaf_euler=transform(np.exp(lh),ps,ordr,inv=True).real
    print('comb unit columns min/max/mean (numerical)',column_survival(np.exp(lh),ps,ordr),flush=True)
    v=np.maximum(gate(leaf_euler-zero-leaf,ps),0); v/=v.sum(); rates=[]
    for _ in range(24):
        w=np.maximum(gate(transform((np.exp(lh)-1)*transform(v,ps,ordr),ps,ordr,inv=True).real,ps),0)
        rate=float(w.sum());rates.append(rate);v=w/rate
    print('comb_B reachable_seed last rates', ','.join(f'{a:.9g}' for a in rates[-5:]),flush=True)
    for typ in ('lower_distinguishable_1_over_kfact','upper_internal_repeat_bound'):
        x=np.zeros(dims); vals=[]; start=time.time()
        for step in range(max_iter):
            xh=transform(x,ps,ordr)
            ih=xh.copy()
            if typ.startswith('upper'):
                for k in range(2,15):ih+=(rho**(2*(k-1))/k)*powerhat(xh,k,ps)
            ye=transform(np.exp(lh+ih),ps,ordr,inv=True)
            if np.max(abs(ye.imag))>1e-7*max(1,np.max(abs(ye.real))):print('imag warning',float(np.max(abs(ye.imag))))
            xx=gate(ye.real-zero-leaf-x,ps)
            if np.min(xx)<-1e-7: print('negative numerical warning',float(np.min(xx)))
            xx=np.maximum(xx,0)
            val=float(xx.sum()); vals.append(val)
            if val>20 or not np.isfinite(val) or (step>1 and abs(val-float(x.sum()))<1e-9):break
            x=xx
        print(typ,'iterations',len(vals),'total sequence',','.join(f'{v:.6g}' for v in vals[:10]),'last',vals[-1],'sec',round(time.time()-start,2),flush=True)

def check_transform():
    ps=[5,7];dims=tuple(ps);N=int(np.prod(ps));oo=[primitive(p) for p in ps]
    a=np.arange(N,dtype=float).reshape(dims)%7;b=np.arange(N,dtype=float).reshape(dims)%11
    coords=np.array(np.unravel_index(np.arange(N),dims)).T
    dst=np.ravel_multi_index(tuple((coords[:,None,i]*coords[None,:,i])%p for i,p in enumerate(ps)),dims)
    exact=np.bincount(dst.ravel(), weights=(a.ravel()[:,None]*b.ravel()[None,:]).ravel(),minlength=N).reshape(dims)
    calc=transform(transform(a,ps,oo)*transform(b,ps,oo),ps,oo,inv=True)
    err=np.max(abs(calc-exact))
    assert err<1e-8
    powidx=np.ravel_multi_index(tuple((coords[:,i]**3)%p for i,p in enumerate(ps)),dims)
    powexact=np.bincount(powidx,weights=a.ravel(),minlength=N).reshape(dims)
    err2=np.max(abs(powerhat(transform(a,ps,oo),3,ps)-transform(powexact,ps,oo)))
    assert err2<1e-8
    print('finite direct sum checks M35: convolution max error',float(err),'power pushforward max error',float(err2),flush=True)

if __name__=='__main__':
    if len(sys.argv)<2:sys.exit('usage: finite_monoid_probe.py weights.txt [number of gates (1..6)]')
    check_transform()
    dat=np.loadtxt(sys.argv[1]);ts=dat[:,0].astype(np.int64);zs=dat[:,2]
    ps=[5,7,11,13,17,19]
    limits=int(sys.argv[2]) if len(sys.argv)>2 else 5
    assert 1<=limits<=len(ps)
    for j in range(1,limits+1):run(ps[:j],ts,zs)
