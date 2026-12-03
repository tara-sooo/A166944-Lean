import numpy as np, sys
N=int(sys.argv[1]);Q=N**4;S=10000
x,y,z=np.meshgrid(np.arange(N,dtype=np.int64),np.arange(N,dtype=np.int64),np.arange(N,dtype=np.int64),indexing='ij');x=x.ravel();y=y.ravel();z=z.ravel()
ceil=lambda x,y:(x+y-1)//y
sums=np.zeros((2,4),dtype=np.int64); signs=np.zeros((2,4),dtype=np.int64)
for w in range(N):
 lo=[x*y*z*w,y*z*w*N,z*w*N*N,np.full_like(x,w*N**3)];hi=[(x+1)*(y+1)*(z+1)*(w+1),(y+1)*(z+1)*(w+1)*N,(z+1)*(w+1)*N*N,np.full_like(x,(w+1)*N**3)]; vl=sum(lo);vh=sum(hi)
 sl=sum((v*250<=249*Q).astype('int64') for v in hi);sh=sum((v*250<=249*Q).astype('int64') for v in lo);hl=sum(((hi[i]+hi[j])*250<=249*Q).astype('int64') for i in range(4) for j in range(i+1,4));hh=sum(((lo[i]+lo[j])*250<=249*Q).astype('int64') for i in range(4) for j in range(i+1,4));bl=1-sh+hl;bh=1-np.maximum(sl,2)+hh
 # H_a,b(T)/a in [0,1]. For H use positive numerator lower/upper.
 def lower(t): return np.clip(t*S//np.maximum(hi[0],1),0,S)
 def upper(t): return np.where(t<=0,0,np.where(lo[0]==0,S,np.minimum(S,ceil(np.maximum(t,0)*S,np.maximum(lo[0],1)))))
 al=np.zeros_like(x);ah=np.zeros_like(x)
 for mask in range(4):
  i=[j+2 for j in range(2) if mask>>j&1];tl=Q-sum((hi[j] for j in i),0);th=Q-sum((lo[j] for j in i),0)
  l=np.minimum(lower(tl),lower(lo[0]+lo[1]-th));h=np.minimum(upper(th),upper(hi[0]+hi[1]-tl))
  if len(i)%2:al-=h;ah-=l
  else:al+=l;ah+=h
 al=np.maximum(al,-2*S);ah=np.minimum(ah,S)
 ah=np.where((hi[0]+hi[1]<=Q)&(lo[2]+lo[3]>=Q),np.minimum(ah,0),ah)
 ps=np.array([al*bl,al*bh,ah*bl,ah*bh]);wl=ps.min(axis=0);wh=ps.max(axis=0)
 poss=(lo[0]*2<=Q)&(sh>=2)&(vh>Q);sure=(hi[0]*2<=Q)&(sl>=2)&(vl>=Q)&(lo[0]>0)
 for j in (1,2):
  end=(4-j)*Q;ok=poss&(vl<=end);full=sure&(vh<=end)
  if j==1:fu=ceil(4*Q*S,4*Q-np.minimum(vh,end));fl=4*Q*S//np.maximum(4*Q-vl,1)
  else:
   r=np.clip(vl,Q,2*Q);logup=ceil((2*Q-r)*S, Q);logup=ceil(logup*(S+ceil(Q*S,3*Q-r)),2*S);fu=ceil(logup*ceil(4*Q*S,4*Q-r),S)
   r=np.clip(vh,Q,2*Q);loglo=2*(2*Q-r)*S//(4*Q-r);fl=loglo*(4*Q*S//(4*Q-r))//S
  vals=[np.maximum(wh,0)*fu*ok,np.maximum(wl,0)*fl*full,np.maximum(-wl,0)*fu*ok,np.maximum(-wh,0)*fl*full]
  for k,v in enumerate(vals):sums[j-1,k]+=v.sum()
  signs[j-1,0]+=(np.maximum(wl,0)*fl*full*(bl>0)*(al>0)).sum()
  signs[j-1,1]+=(np.maximum(wl,0)*fl*full*(bh<0)*(ah<0)).sum()
  signs[j-1,2]+=(np.maximum(bh,0)*np.maximum(ah,0)*fu*ok).sum()
  signs[j-1,3]+=(np.maximum(-bl,0)*np.maximum(-al,0)*fu*ok).sum()
print(N,sums.tolist(), sums/(N**4*S**2), 'total',sums.sum(axis=0)/(N**4*S**2));print('lower split',signs.tolist(),signs/(N**4*S**2))
