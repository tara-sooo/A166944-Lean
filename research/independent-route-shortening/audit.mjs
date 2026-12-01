function audit(){
 const out=[];
 function check(b,msg){if(!b)throw Error(msg);}
 for(const w of [101,401,1009,2003,4001]){
  const X=6*Math.floor(w*w/48), n=X/6, N=n+1, spf=new Int32Array(X+2);
  for(let p=2;p<=X+1;p++)if(!spf[p]){spf[p]=p;if(p*p<=X+1)for(let k=p*p;k<=X+1;k+=p)if(!spf[k])spf[k]=p;}
  const pa=new Int32Array(N).fill(-1), qv=new Int32Array(N), mass=new Float64Array(N).fill(1), diff=new Int32Array(N+1), sink=new Int32Array(N);
  let W0=0,Sw=0;
  for(let p=5;p<=w;p++)if(spf[p]===p)Sw+=p+(p%6===5?1:-1);
  for(let i=1;i<=n;i++){let x=6*i,p=Math.min(spf[x-1],spf[x+1]);if(x===6)p=5;
   qv[i]=p;if(p<=w){let d=p+(p%6===5?1:-1),j=i-d/6;check(j>=0&&j<i,"edge");pa[i]=j;W0+=d;diff[j]++;diff[i]--;sink[i]=sink[j];}
   else{sink[i]=i;check(spf[x-1]===x-1&&spf[x+1]===x+1,"terminal twin");}}
  for(let i=n;i>0;i--)if(pa[i]>=0)mass[pa[i]]+=mass[i];
  const M=Math.ceil(Math.sqrt(X)*Math.pow(Math.log(X),1.5));
  let D=0,light=0,firstHeavy=0,repeatHeavy=0,lightEdge=0,heavyBirths=0;
  const heavyChild=new Uint8Array(N);
  for(let i=1;i<=n;i++)if(pa[i]>=0){const d=6*(i-pa[i]);D+=d*mass[i];if(mass[i]<M)lightEdge+=d*mass[i];if(mass[i]>=M)heavyChild[pa[i]]=1;}
  for(let i=0;i<=n;i++)if(mass[i]>=M&&!heavyChild[i])heavyBirths++;
  check(heavyBirths*M<=N,"heavy births");
  let endpointD=0;
  for(let i=0;i<=n;i++){endpointD+=6*(i-sink[i]);let a=i,seen=new Set(),heavy=false;while(pa[a]>=0){const p=qv[a],d=6*(a-pa[a]),h=mass[a]>=M;
    check(!heavy||h,"monotonic mass");heavy=h;if(!h)light+=d;else if(seen.has(p))repeatHeavy+=d;else firstHeavy+=d;seen.add(p);a=pa[a];}check(a===sink[i],"sink");}
  check(D===endpointD&&D===light+firstHeavy+repeatHeavy&&light===lightEdge,"heavy ledger");
  check(light<=M*W0&&firstHeavy<=N*Sw,"budget");
  let cur=0,total=0,K=Infinity,J=-1;for(let j=0;j<n;j++){cur+=diff[j];total+=cur;if(j>=Math.ceil(n/4)&&j<=Math.floor(n/3)&&cur<K){K=cur;J=j;}}
  check(6*total===W0,"cut integral");
  const start=Math.ceil(n/2),sN=n-start+1, buckets=new Map(),keys=new Int32Array(sN);let survive=0;
  for(let a=start;a<=n;a++){let t=a;while(pa[t]>=0&&pa[t]>J)t=pa[t];let key;if(pa[t]>=0){check(t>J&&pa[t]<=J,"cross");key=t;}else{check(t>J&&qv[t]>w,"stop above");key=-t;survive++;}keys[a-start]=key;if(key>0){if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(a);}}
  check(buckets.size<=K,"cut capacity");
  let far=0,near=0,pairs=0,rank=null,sample=0,gap=null;
  if(K>0){
    const h=Math.floor(sN/(8*K));for(const arr of buckets.values()){pairs+=arr.length*(arr.length-1)/2;let l=0;for(let r=0;r<arr.length;r++){while(l<r&&arr[r]-arr[l]>h)l++;near+=r-l;}}
    far=pairs-near;check(near<=sN*h,"near bound");check(far+1e-7>=(sN-survive)**2/(2*K)-(sN-survive)/2-sN*h,"far bound");
    if(2*K+1<=sN){gap=Math.floor((sN-1)/(2*K));const end=new Set();sample=2*K+1;for(let i=0;i<sample;i++)end.add(keys[i*gap]);rank=sample-end.size;if(rank<=K)check([...end].some(x=>x<0),"rank witness");}
  }else check(survive===sN,"zero cut");
  out.push({w,X,N,M,W0,Sw,D,light,firstHeavy,repeatHeavy,heavyBirths,J:6*J,K,upper:sN,survive,pairs,far,sample,gap:gap===null?null:6*gap,rank});
 }
 // Pure combinatorial full-collapse control; not an arithmetic model.
 const a=Array.from({length:120},(_,i)=>i),K=3,h=Math.floor(a.length/(8*K));
 const bins=Array.from({length:K},(_,j)=>a.filter(i=>i%K===j));
 let far=0;for(const b of bins)for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)if(b[j]-b[i]>h)far++;
 check(far>=a.length*a.length/(2*K)-a.length/2-a.length*h,"synthetic far");
 return {slabs:out,synthetic:{origins:a.length,K,h,far}};
}
console.log(JSON.stringify(audit(), null, 2));
