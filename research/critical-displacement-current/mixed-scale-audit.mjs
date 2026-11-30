// Run node mixed-scale-audit.mjs. Finite CRT and actual least-factor diagnostics.
function mod(a,p){return ((a%p)+p)%p}

function d(p){return p-(p%6===1?1:-1)}

function hit(a,p){return [1,p-1].includes(mod(a,p))}

function low(a,B){while(true){const p=B.find(p=>hit(a,p));if(!p)return a;a-=d(p)}}

function crtAudit(B,H,pool,K,cap,tilt){
 const C=B.reduce((a,b)=>a*b,1),Q=H.reduce((a,b)=>a*b,1),N=C*Q,u=Math.log(H[H.length-1]);
 const lam=p=>pool.filter(r=>r<p).reduce((a,r)=>a+1/r,0);
 const Cstar=1+2*H.reduce((a,p)=>a+Math.exp(-lam(p)+tilt*Math.log(p)/u)/p,0);
 let leaves=0,exact=0,weight=0,raw=0,overlapLeaves=0,repeatedLeaves=0,brute=0,actual=0,actualRepeated=0;
 const passed=(pins,ds,word,a)=>{
  for(const r of pool)if(!pins.has(r))for(let i=0;i<word.length;i++)if(r<word[i]&&hit(a-ds[i],r))return false;
  return true
 };
 function leaf(pins,ds,word,S,phi){
  leaves++;let n=1;
  for(const r of H)if(!pins.has(r)){const bad=new Set();if(pool.includes(r))for(let i=0;i<word.length;i++)if(r<word[i]){bad.add(mod(ds[i]+1,r));bad.add(mod(ds[i]-1,r))}n*=r-bad.size}
  const mu=1/(C*[...pins.keys()].reduce((a,p)=>a*p,1));
  raw+=mu;weight+=mu*Math.exp(-phi+tilt*S/u);exact+=n;
  if(pool.some(r=>pins.has(r)&&word.some(p=>p>r)))overlapLeaves++;
  if(pins.size<word.length)repeatedLeaves++;
 }
 for(let ph=0;ph<C;ph++){
  const a=6*ph;
  function visit(pos,pins,ds,word,S,phi){
   if(cap>0&&S>=cap-1e-10){leaf(pins,ds,word,S,phi);return}
   if(word.length===K){if(cap<=0)leaf(pins,ds,word,S,phi);return}
   const x=low(pos,B),D=a-x;
   const old=H.find(p=>pins.has(p)&&hit(pins.get(p)-D,p));
   if(old)visit(x-d(old),pins,[...ds,D],[...word,old],S,phi+lam(old));
   for(const p of H)if(!pins.has(p))for(const sig of [-1,1]){
    const q=new Map(pins);q.set(p,mod(D+sig,p));visit(x-d(p),q,[...ds,D],[...word,p],S+Math.log(p),phi+lam(p))
   }
  }
  visit(a,new Map(),[],[],0,0)
 }
 for(let ph=0;ph<N;ph++){
  const a=6*ph;
  function visit(pos,pins,ds,word,S){
   if(cap>0&&S>=cap-1e-10)return passed(pins,ds,word,a)?1:0;
   if(word.length===K)return cap<=0&&passed(pins,ds,word,a)?1:0;
   const x=low(pos,B),D=a-x,old=H.find(p=>pins.has(p)&&hit(x,p));
   let n=old?visit(x-d(old),pins,[...ds,D],[...word,old],S):0;
   for(const p of H)if(!pins.has(p)&&hit(x,p)){
    const q=new Set(pins);q.add(p);n+=visit(x-d(p),q,[...ds,D],[...word,p],S+Math.log(p))
   }
   return n
  }
  const n=visit(a,new Set(),[],[],0);brute+=n;
  let x=a,S=0,j=0;const pins=new Set();
  for(;j<K;){x=low(x,B);const p=H.find(p=>hit(x,p));if(!p)break;if(!pins.has(p)){pins.add(p);S+=Math.log(p)}x-=d(p);j++;if(cap>0&&S>=cap-1e-10)break}
  if(cap>0?S>=cap-1e-10:j===K){if(!n)throw Error("actual missing");actual++;if(pins.size<j)actualRepeated++}
 }
 const bound=cap>0?Array.from({length:K},(_,i)=>Cstar**(i+1)).reduce((a,b)=>a+b,0):Cstar**K;
 if(exact!==brute||actual>exact||weight>bound+1e-8)throw Error("mixed CRT identity");
 return {B,H,pool,K,cap,tilt,N,Cstar,bound,leaves,exact,brute,raw,weight,overlapLeaves,repeatedLeaves,actual,actualRepeated}
}

function slabAudit(X,V,Y,Z,U,z,K,capFraction,K0,prefixProduct){
 X-=X%6;const N=X/6+1,w=Math.floor(Math.sqrt(8*X)),spf=new Int32Array(X+2);
 for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=X+1)for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i}
 const lam=new Float64Array(w+2);let cum=0;for(let p=2;p<=w+1;p++){lam[p]=cum;if(p>U&&p<=z&&spf[p]===p)cum+=1/p}
 const T=.55*K*lam[Y],mmax=Math.floor(T/lam[Y]+1e-10),cap=capFraction*K*Math.log(Z),A0=Math.log(prefixProduct);
 if(!(lam[Y]>0&&mmax<K))throw Error("finite score parameters");
 const p=new Int32Array(N),edge=new Int32Array(N),lo=new Int32Array(N),link=new Int32Array(N),qv=new Int32Array(N),len=new Int32Array(N),end=new Int32Array(N),kind=new Uint8Array(N),blockHigh=new Float64Array(N),blockMid=new Uint16Array(N),diff=new Int32Array(N+1);
 const D=new Float64Array(N);
 let starts=0,good=0,dense=0,ordinary=0,goodMixed=0,maxLow=0,maxBlock=0,maxS=0,maxPhi=0,checks=0,example=null;
 for(let i=1;i<N;i++){
  p[i]=Math.min(spf[6*i-1],spf[6*i+1]);edge[i]=p[i]<=w?i-d(p[i])/6:i;
  lo[i]=p[i]<=V?lo[edge[i]]:i;const x=lo[i],q=p[x];maxLow=Math.max(maxLow,6*(i-x));
  if(edge[i]<i)D[i]=6*(i-edge[i])+D[edge[i]];
  if(x&&q<=w){qv[i]=q;link[i]=edge[x];if(q<=Z)len[i]=1+len[link[i]]}
  if(len[i]<K)continue;
  starts++;let t=i,phi=0,S=0,hi=0,mid=0;const pins=new Map(),word=[],gaps=[];
  for(let j=0;j<K;j++){
   const x=lo[t],q=qv[t],off=6*(i-x),old=[...pins.keys()].filter(r=>hit(pins.get(r)-off,r)).sort((a,b)=>a-b)[0];
   if(!hit(6*x,q)||!hit(mod(6*i,q)-off,q)||(pins.has(q)&&old!==q)||(old!==undefined&&q>old))throw Error("interface");
   if(!pins.has(q)){pins.set(q,mod(6*i,q));S+=Math.log(q)}
   phi+=lam[q];if(q>=Y)hi+=d(q);else mid++;
   word.push(q);gaps.push(6*(t-x));t=link[t];checks++;
  }
  const span=6*(i-t);maxBlock=Math.max(maxBlock,span);maxS=Math.max(maxS,S);maxPhi=Math.max(maxPhi,phi);
  end[i]=t;blockHigh[i]=hi;blockMid[i]=mid;
  if(S>cap+1e-10){kind[i]=2;dense++}
  else if(phi>=T-1e-10){kind[i]=1;good++;diff[t]++;diff[i]--;if(mid){goodMixed++;if(!example)example={s:6*i,t:6*t,word,gaps,phi,S,span}}}
  else {kind[i]=3;ordinary++;if(K-mid>mmax||hi>(Z+1)*mmax/(K-mmax)*mid+1e-9)throw Error("ordinary toll")}
 }
 const H=K*(Z+1+maxLow),prefix=new Int32Array(N+1),counts=new Int32Array(N+1);let active=0,shadow=0;
 for(let i=0;i<N;i++){active+=diff[i];if(i<N-1&&active>0)shadow+=6;prefix[i+1]=shadow;counts[i+1]=counts[i]+(kind[i]===1?1:0)}
 const paid=new Float64Array(N),marked=new Float64Array(N),gSpan=new Float64Array(N),gHigh=new Float64Array(N),denseHigh=new Float64Array(N),ordinaryHigh=new Float64Array(N),ordinaryMid=new Float64Array(N),tailHigh=new Float64Array(N),above=new Float64Array(N);
 let sumD=0,sumGSpan=0,sumGHigh=0,sumDense=0,sumOrd=0,sumMid=0,sumTail=0,sumAbove=0,sumMarked=0;
 let crossing=0,earlyLarge=0,maxOvershoot=0,maxPrefix=0,maxCrossAt=0,repeatedCross=0,completedK=0,terminalEarly=0;
 for(let i=1;i<N;i++){
  sumD+=D[i];
  if(qv[i]){
   const t=link[i],q=qv[i];marked[i]=marked[t]+(q>=Y&&q<=Z?d(q):0);
   if(len[i]>=K){
    const e=end[i],k=kind[i];
    gSpan[i]=gSpan[e]+(k===1?6*(i-e):0);
    gHigh[i]=gHigh[e]+(k===1?blockHigh[i]:0);
    denseHigh[i]=denseHigh[e]+(k===2?blockHigh[i]:0);
    ordinaryHigh[i]=ordinaryHigh[e]+(k===3?blockHigh[i]:0);
    ordinaryMid[i]=ordinaryMid[e]+(k===3?blockMid[i]:0);
    tailHigh[i]=tailHigh[e];above[i]=above[e];
   }else{
    gSpan[i]=gSpan[t];gHigh[i]=gHigh[t];denseHigh[i]=denseHigh[t];ordinaryHigh[i]=ordinaryHigh[t];ordinaryMid[i]=ordinaryMid[t];
    tailHigh[i]=tailHigh[t]+(q>=Y&&q<=Z?d(q):0);above[i]=above[t]+(q>Z?1:0)
   }
  }
  if(gSpan[i]>shadow||gHigh[i]+denseHigh[i]+ordinaryHigh[i]+tailHigh[i]!==marked[i]||ordinaryHigh[i]>(Z+1)*mmax/(K-mmax)*ordinaryMid[i]+1e-8||tailHigh[i]>K*(Z+1)*(1+above[i]))throw Error("partition or toll");
  sumGSpan+=gSpan[i];sumGHigh+=gHigh[i];sumDense+=denseHigh[i];sumOrd+=ordinaryHigh[i];sumMid+=ordinaryMid[i];sumTail+=tailHigh[i];sumAbove+=above[i];sumMarked+=marked[i];
  let t=i,S=0,n=0,big=false,st=false;const used=new Set();
  while(n<K0&&qv[t]){
   const q=qv[t],old=used.has(q);if(!old){used.add(q);S+=Math.log(q)}
   if(q>=prefixProduct)big=true;t=link[t];n++;
   if(S>=A0-1e-10){if(old)throw Error("overflow at repeat");crossing++;maxCrossAt=Math.max(maxCrossAt,n);maxOvershoot=Math.max(maxOvershoot,S-A0);if(used.size<n)repeatedCross++;st=true;break}
  }
  if(big){earlyLarge++;if(!st)throw Error("large label escaped budget")}
  if(!st){if(n===K0)completedK++;else terminalEarly++;maxPrefix=Math.max(maxPrefix,6*(i-t));if(6*(i-t)>K0*(prefixProduct+maxLow+1))throw Error("prefix drift")}
 }
 for(let j=1;j<=1500;j++){
  const l=j*7919%N,r=Math.min(N-1,l+1+j*137%1000),rr=Math.min(N-1,r+Math.ceil(H/6));
  if(prefix[r]-prefix[l]>H*(counts[rr+1]-counts[l]))throw Error("local shadow")
 }
 const mass=new Float64Array(N);mass.fill(1);let reverse=0;const freq=new Float64Array(w+1);
 for(let i=N-1;i>0;i--)if(edge[i]<i){reverse+=mass[i]*6*(i-edge[i]);freq[p[i]]+=mass[i];mass[edge[i]]+=mass[i]}
 if(reverse!==sumD)throw Error("reverse displacement");
 const mesh=[];for(let j=3;j<=Math.floor(Math.log(w));j++)mesh.push({j,Zj:Math.floor(Math.exp(j)),Kj:Math.ceil(j/2)});
 let sumBoundary=0,minBoundary=Infinity,maxRatio=0;const Kmax=Math.max(...mesh.map(q=>q.Kj));
 for(const m of mesh){let n=0;for(let r=m.Zj+1;r<=w;r++)n+=freq[r];m.count=n;m.toll=m.Kj*(m.Zj+1)*n;sumBoundary+=m.toll;minBoundary=Math.min(minBoundary,m.toll)}
 for(let r=5;r<=w;r++)if(freq[r]){const v=mesh.filter(m=>r>m.Zj).reduce((s,m)=>s+m.Kj*(m.Zj+1),0);maxRatio=Math.max(maxRatio,v/(Kmax*d(r)));if(v>4*Kmax*d(r)+1e-8)throw Error("geometric boundary bound")}
 if(sumBoundary>4*Kmax*sumD+1e-6)throw Error("aggregate boundary");
 return {X,N,w,V,Y,Z,U,z,K,T,mmax,cap,K0,prefixProduct,starts,good,dense,ordinary,goodMixed,maxLow,maxBlock,maxS,maxPhi,checks,shadow,sumD,sumGSpan,sumGHigh,sumDense,sumOrd,sumMid,sumTail,sumAbove,sumMarked,crossing,earlyLarge,maxOvershoot,maxCrossAt,repeatedCross,completedK,terminalEarly,maxPrefix,mesh,sumBoundary,minBoundary,maxRatio,intervalChecks:1500,example}
}
const crtArgs=[[[5],[7,11,13,17],[7,11,13],3,0,0.8],[[5],[7,11,13,17],[7,11,13,17],4,4.787491742782046,0.8],[[5,7],[11,13,17],[11,13,17],4,0,1],[[5,7],[11,13,17],[11,13,17],5,5.991464547107982,1]], slabArgs=[[240000,17,67,251,19,149,5,0.7,5,200],[960000,17,67,607,19,251,6,0.68,6,500],[6000000,29,101,1009,31,401,6,0.68,6,1000]];
console.log(JSON.stringify({crt:crtArgs.map(a=>crtAudit(...a)),slabs:slabArgs.map(a=>slabAudit(...a))},null,2));
