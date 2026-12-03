import numpy as np,sys
N=int(sys.argv[1]);Q=N**4;S=10000
x,y,z=np.meshgrid(np.arange(N,dtype=np.int64),np.arange(N,dtype=np.int64),np.arange(N,dtype=np.int64),indexing='ij');x=x.ravel();y=y.ravel();z=z.ravel();ceil=lambda x,y:(x+y-1)//y
sums=[0,0];sums_factor=[0,0];cells=0
for w in range(N):
 lo=[x*y*z*w,y*z*w*N,z*w*N*N,np.full_like(x,w*N**3)];hi=[(x+1)*(y+1)*(z+1)*(w+1),(y+1)*(z+1)*(w+1)*N,(z+1)*(w+1)*N*N,np.full_like(x,(w+1)*N**3)]; vl=sum(lo);vh=sum(hi)
 hl=sum(((hi[i]+hi[j])*250<=249*Q).astype('int64') for i in range(4) for j in range(i+1,4));sh=sum((v*250<=249*Q).astype('int64') for v in lo)
 mask=(lo[0]*2<=Q)&(sh>=2)&(vh*250>498*Q)&(vl<=3*Q)&(hl<sh-1)
 if not np.any(mask):continue
 lo=[v[mask] for v in lo];hi=[v[mask] for v in hi];vl=vl[mask];vh=vh[mask];bl=1-sh[mask]+hl[mask];cells+=len(vl)
 def lower(t):return np.clip(t*S//np.maximum(hi[0],1),0,S)
 def upper(t):return np.where(t<=0,0,np.where(lo[0]==0,S,np.minimum(S,ceil(np.maximum(t,0)*S,np.maximum(lo[0],1)))))
 al=np.zeros_like(vl)
 for k in range(4):
  ids=[j+2 for j in range(2) if k>>j&1];tl=Q-sum((hi[j] for j in ids),0);th=Q-sum((lo[j] for j in ids),0)
  if len(ids)%2:al-=np.minimum(upper(th),upper(hi[0]+hi[1]-tl))
  else:al+=np.minimum(lower(tl),lower(lo[0]+lo[1]-th))
 al=np.maximum(al,-2*S); val=np.maximum(-al,0)*np.maximum(-bl,0)
 for j in (1,2):
  end=(4-j)*Q;ok=vl<=end
  if j==1:fu=ceil(4*Q*S,4*Q-np.minimum(vh,end))
  else:
   r=np.maximum(np.maximum(Q,vl),(498*Q)//250);r=np.minimum(r,2*Q)
   logup=ceil((2*Q-r)*S,Q);logup=ceil(logup*(S+ceil(Q*S,3*Q-r)),2*S);fu=ceil(logup*ceil(4*Q*S,4*Q-r),S)
  sums[j-1]+=int((val*fu*ok).sum())
  if j==1:
   # coefficient (2/h)/4; endpoint bound on h(R), R=(4-v/Q)/4.
   vmin=np.maximum(vl,(498*Q)//250);vmax=np.minimum(vh,3*Q)
   fac=np.minimum(S,np.maximum(ceil(2*Q*S,np.maximum(vmin,1)),ceil(10*Q*S,20*Q-3*vmax)))
   fu=ceil(fu*fac,S)
  sums_factor[j-1]+=int((val*fu*ok).sum())
print(N,'cells',cells,'numerators',sums,'denominator',N**4*S**2,'bounds',[v/(N**4*S**2) for v in sums], 'total',sum(sums)/(N**4*S**2))

print("factorable",sums_factor,[v/(N**4*S**2) for v in sums_factor],sum(sums_factor)/(N**4*S**2))
