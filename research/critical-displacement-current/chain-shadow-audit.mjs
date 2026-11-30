// Run node chain-shadow-audit.mjs. Exact finite diagnostics, not asymptotic tests.
const mod=(a,p)=>((a%p)+p)%p;
const d=p=>p-(p%6===1?1:-1);
const hit=(x,p)=>[1,p-1].includes(mod(x,p));
const low=(x,B)=>{while(true){const p=B.find(p=>hit(x,p));if(!p)return x;x-=d(p)}};
function crt(B,M,H,k,h){
 const C=B.reduce((a,b)=>a*b,1),Q=H.reduce((a,b)=>a*b,1),F=M.reduce((a,b)=>a*b,1),N=C*Q*F;
 const bound=(1+2*H.reduce((a,p)=>a+1/p,0))**k;
 let leaves=0,repeats=0,newPins=0,weight=0,exact=0,actual=0,actualRepeat=0,brute=0;
 for(let i=0;i<C;i++){
  const a=6*i;
  function visit(pos,pins,ds){
   if(ds.length===k){leaves++;let n=Q;for(const p of pins.keys())n/=p;weight+=n/(C*Q);for(const r of M)n*=r-new Set(ds.flatMap(t=>[mod(t+1,r),mod(t-1,r)])).size;exact+=n;return}
   const x=low(pos,B),D=a-x,next=[...ds,D],old=H.find(p=>pins.has(p)&&hit(pins.get(p)-D,p));
   if(old){repeats++;visit(x-d(old),pins,next)}
   if(pins.size<h)for(const p of H)if(!pins.has(p))for(const s of [-1,1]){newPins++;const q=new Map(pins);q.set(p,mod(D+s,p));visit(x-d(p),q,next)}
  }
  visit(a,new Map(),[]);
 }
 for(let i=0;i<N;i++){
  const a=6*i;
  function visit(pos,pins,j){
   if(j===k)return 1;const x=low(pos,B);if(M.some(p=>hit(x,p)))return 0;
   const old=H.find(p=>pins.has(p)&&hit(x,p));let n=old?visit(x-d(old),pins,j+1):0;
   if(pins.size<h)for(const p of H)if(!pins.has(p)&&hit(x,p)){const q=new Set(pins);q.add(p);n+=visit(x-d(p),q,j+1)}return n;
  }
  const n=visit(a,new Set(),0);brute+=n;let x=a,j=0,pins=new Set();
  for(;j<k;j++){x=low(x,B);const p=[...M,...H].sort((a,b)=>a-b).find(p=>hit(x,p));if(!p||!H.includes(p))break;pins.add(p);if(pins.size>h)break;x-=d(p)}
  if(j===k){if(!n)throw Error('missing actual word');actual++;if(pins.size<k)actualRepeat++}
 }
 if(exact!==brute||actual>exact||weight>bound+1e-9)throw Error('CRT bound');
 return {B,M,H,k,h,N,bound,leaves,repeats,newPins,weight,exact,brute,actual,actualRepeat};
}
function slab(X,V,Y,Z,R,k,h){
 const N=X/6+1,w=Math.floor(Math.sqrt(8*X)),spf=new Int32Array(X+2);
 for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=X+1)for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i}
 const p=new Int32Array(N),edge=new Int32Array(N),lo=new Int32Array(N),link=new Int32Array(N),len=new Int32Array(N),run=new Float64Array(N),end=new Int32Array(N),ok=new Uint8Array(N),diff=new Int32Array(N+1);
 const H=k*(Z+1+R),A=4*(Math.sqrt(R)+1)*Math.log(R+2);
 let starts=0,sparse=0,dense=0,repeated=0,maxLen=0,maxRun=0,maxBlock=0,maxS=0,checks=0,example=null;
 for(let i=1;i<N;i++){
  p[i]=Math.min(spf[6*i-1],spf[6*i+1]);edge[i]=p[i]<=w?i-d(p[i])/6:i;lo[i]=p[i]<=V?lo[edge[i]]:i;
  const x=lo[i],q=p[x];if(6*(i-x)<=R&&x>0&&q>=Y&&q<=Z&&q<=w){link[i]=edge[x];len[i]=1+len[link[i]];run[i]=6*(i-link[i])+run[link[i]];maxLen=Math.max(maxLen,len[i]);maxRun=Math.max(maxRun,run[i])}
  if(len[i]<k)continue;starts++;let t=i,seen=new Map(),used=new Set(),word=[],gaps=[];
  for(let j=0;j<k;j++){
   const y=lo[t],r=p[y],D=6*(i-y);for(let u=t;u!==y;u=edge[u])used.add(p[u]);
   if(!hit(6*y,r)||!hit(mod(6*i,r)-D,r)||r!==Math.min(spf[6*y-1],spf[6*y+1]))throw Error('source');
   const old=[...seen.keys()].filter(q=>hit(seen.get(q)-D,q)).sort((a,b)=>a-b)[0];
   if((seen.has(r)&&old!==r)||(old!==undefined&&r>old))throw Error('priority');
   seen.set(r,mod(6*i,r));word.push(r);gaps.push(6*(t-y));t=link[t];checks++;
  }
  const span=6*(i-t),S=[...used].reduce((a,p)=>a+Math.log(p),0);if(span>H||S>k*A+1e-8)throw Error('budget');
  maxBlock=Math.max(maxBlock,span);maxS=Math.max(maxS,S);end[i]=t;
  if(seen.size<k){repeated++;if(!example)example={start:6*i,end:6*t,word,gaps,span}}
  if(seen.size<=h){ok[i]=1;sparse++;diff[t]++;diff[i]--}else dense++;
 }
 const prefix=new Int32Array(N+1),counts=new Int32Array(N+1);let active=0,shadow=0;
 for(let i=0;i<N;i++){active+=diff[i];if(i<N-1&&active>0)shadow+=6;prefix[i+1]=shadow;counts[i+1]=counts[i]+ok[i]}
 const paid=new Float64Array(N),total=new Float64Array(N),pr=new Float64Array(N),dr=new Float64Array(N),rest=new Float64Array(N);let sumPaid=0,sumD=0,maxPaid=0,maxRest=0,maxDense=0;
 for(let i=1;i<N;i++){
  if(edge[i]<i)total[i]=6*(i-edge[i])+total[edge[i]];
  paid[i]=ok[i]?6*(i-end[i])+paid[end[i]]:edge[i]<i?paid[edge[i]]:0;
  if(len[i]>=k){const t=end[i],s=6*(i-t);pr[i]=pr[t]+(ok[i]?s:0);dr[i]=dr[t]+(ok[i]?0:s);rest[i]=rest[t]}else rest[i]=run[i];
  if(paid[i]>shadow||pr[i]>shadow||rest[i]>H||pr[i]+dr[i]+rest[i]!==run[i])throw Error('shadow or partition');
  sumPaid+=paid[i];sumD+=total[i];maxPaid=Math.max(maxPaid,paid[i]);maxRest=Math.max(maxRest,rest[i]);maxDense=Math.max(maxDense,dr[i]);
 }
 for(let j=1;j<=2000;j++){const l=j*7919%N,r=Math.min(N-1,l+1+j*137%1000),rr=Math.min(N-1,r+Math.ceil(H/6));if(prefix[r]-prefix[l]>H*(counts[rr+1]-counts[l]))throw Error('local shadow')}
 const mass=new Float64Array(N);mass.fill(1);let reverse=0;for(let i=N-1;i>0;i--)if(edge[i]<i){reverse+=mass[i]*6*(i-edge[i]);mass[edge[i]]+=mass[i]}
 if(reverse!==sumD)throw Error('reverse current');
 return {X,N,w,V,Y,Z,R,k,h,H,starts,sparse,dense,repeated,maxLen,maxRun,maxBlock,maxS,checks,shadow,sumPaid,sumD,maxPaid,maxRest,maxDense,localChecks:2000,example};
}
const ca=[[[5],[],[7,11,13],3,3],[[5],[],[7,11,13],6,2],[[5],[7],[11,13,17],3,3],[[5],[7],[11,13,17],5,2]];
const sa=[[240000,17,23,151,120,3,3],[960000,17,23,251,180,4,4],[960000,17,23,251,180,4,2],[6000000,29,31,607,240,5,5],[6000000,29,31,607,240,5,3],[6000000,29,67,1009,240,3,3]];
console.log(JSON.stringify({crt:ca.map(a=>crt(...a)),slabs:sa.map(a=>slab(...a))},null,2));
