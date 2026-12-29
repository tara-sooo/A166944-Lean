"""One-parameter entropy-preserving exploratory tilt on sampled leaf weights."""
import sys,numpy as np
from finite_monoid_probe import primitive, transform, gate

def ratio(ps,t,z):
    dims=tuple(ps);N=int(np.prod(ps));oo=[primitive(p) for p in ps]
    signed=np.where(t%6==1,t,-t); rs=[signed%p for p in ps]
    a=np.bincount(np.ravel_multi_index(rs,dims),weights=z,minlength=N).reshape(dims)
    lg=np.zeros(dims);powers=[np.ones(len(t),dtype=np.int64) for p in ps];zk=np.ones_like(z)
    for k in range(1,50):
        for i,p in enumerate(ps):powers[i]=(powers[i]*rs[i])%p
        zk*=z;lg+=np.bincount(np.ravel_multi_index(powers,dims),weights=zk/k,minlength=N).reshape(dims)
    lh=transform(lg,ps,oo);eh=np.exp(lh);zero=np.zeros(dims);zero[(1,)*len(ps)]=1
    v=np.maximum(gate(transform(eh,ps,oo,inv=True).real-zero-a,ps),0);v/=v.sum()
    for i in range(25):
        v=np.maximum(gate(transform((eh-1)*transform(v,ps,oo),ps,oo,inv=True).real,ps),0)
        r=float(v.sum());v/=r
    return r
if __name__=='__main__':
    dat=np.loadtxt(sys.argv[1]);t=dat[:,0].astype(np.int64);z=dat[:,2];pi=dat[:,1]/dat[:,1].sum()
    ps=[5,7,11,13,17];h=np.isin(t,ps).astype(float);h-=np.dot(pi,h)
    for eps in (-.5,-.25,0,.25,.5,.75,1.,1.5):
        zz=z*np.exp(-eps*h);print('eps',eps,'Z',float(zz.sum()),'rho',float(zz.max()),'constraint residual',float(np.dot(pi,np.log(zz/z))),'B rate',ratio(ps,t,zz),flush=True)
