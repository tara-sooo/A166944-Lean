// Run node spatial-renewal-audit.mjs. Finite identity checks; diagnostic W thresholds deliberately varied.
function primeList(n){const p=[];for(let i=5;i<=n;i++){let ok=true;for(let d=2;d*d<=i;d++)if(i%d===0){ok=false;break}if(ok)p.push(i)}return p}

function projectionAudit(){
 let cases=0,maxError=0,disjoint=0;
 for(const r of [5,7,11,17]){
  const limit=r<=7?1<<r:128;
  for(let i=0;i<limit;i++)for(let j=0;j<limit;j++){
   const em=r<=7?i:((i*8191+3)&((1<<r)-1)),jm=r<=7?j:((j*3571+7)&((1<<r)-1));
   const E=Array.from({length:r},(_,k)=>k).filter(k=>em>>k&1),J=Array.from({length:r},(_,k)=>k).filter(k=>jm>>k&1),e=E.length,k=J.filter(x=>E.includes(x)).length,l=J.length;
   if(e===r)continue;
   const a=J.map(x=>E.includes(x)?0:1/(r-e)),b=J.map(x=>1/r);a.push(1-a.reduce((s,x)=>s+x,0));b.push(1-l/r);
   const tv=a.reduce((s,x,t)=>s+Math.abs(x-b[t]),0)/2,expected=Math.max(k/r,(l-k)*e/(r*(r-e)));
   maxError=Math.max(maxError,Math.abs(tv-expected));if(Math.abs(tv-expected)>1e-12)throw Error("TV");
   if(a.some((x,t)=>x>b[t]*r/(r-e)+1e-12))throw Error("likelihood");
   if(k===0){disjoint++;if(a[a.length-1]>b[b.length-1]+1e-12)throw Error("no-hit domination")}
   cases++;
  }
 }
 return {cases,disjoint,maxError};
}

function audit(X,R,Y,T){
 X-=X%6;const V=R+1,N=X/6+1,ps=primeList(V),spf=new Int32Array(X+2);
 for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=X+1)for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i;}
 const w=Math.floor(Math.sqrt(8*X)),p=new Int32Array(N),d=new Int32Array(N);
 for(let i=1;i<N;i++){p[i]=Math.min(spf[6*i-1],spf[6*i+1]);d[i]=p[i]-(p[i]%6===1?1:-1)}
 const mod=(x,r)=>((x%r)+r)%r, A=4*(Math.sqrt(R)+1)*Math.log(R+2);
 const next=new Int32Array(N),paid=new Float64Array(N),total=new Float64Array(N),ep=new Uint32Array(N),shadow=new Int32Array(N+1);
 let veto=0,gates=0,boundarySmall=0,boundaryLarge=0,maxS=0,maxW=0,maxEpochs=0,sumPaid=0,sumD=0,maxPaid=0,checks=0,archivedDiff=0,archiveEx=null;
 function query(a,x,known,miss){
  let W=0;
  for(const r of ps){
   for(const c of [mod(a-x+1,r),mod(a-x-1,r)]){
    if(known.has(r)){if(known.get(r)===c)return {winner:r,W};continue}
    let E=miss.get(r);if(!E){E=new Set();miss.set(r,E)}
    if(E.has(c))continue;
    if(mod(a,r)===c){known.set(r,c);return {winner:r,W}}
    const h=1/(r-E.size);if(h>=1)throw Error("forced miss");W-=Math.log(r)*Math.log1p(-h);E.add(c);
   }
  }
  return {winner:0,W};
 }
 for(let i=1;i<N;i++){
  const a=6*i;let x=a,known=new Map(),miss=new Map(),S=0,W=0,st=false,cut=false;
  while(true){
   const q=query(a,x,known,miss);W+=q.W;S=Array.from(known.keys()).reduce((s,r)=>s+Math.log(r),0);
   if(S>A+1e-8)throw Error("conductor overflow");
   if(W>T)st=true;maxS=Math.max(maxS,S);maxW=Math.max(maxW,W);
   const k=x/6,actual=x&&p[k]<=V?p[k]:0;if(actual!==q.winner)throw Error("low winner");
   if(!actual||p[k]>w)break;
   if(a-x+d[k]>R){cut=true;break}
   x-=d[k];checks++;
  }
  const k=x/6,active=x>0&&p[k]<=w,bd=active?d[k]:0;
  const g=!st&&!cut&&active&&p[k]>=Y;const small=bd<=R+2;
  if(active&&a-x+bd<=R)throw Error("renewal progress");
  if(st)veto++;if(g)gates++;
  if(active){if(small)boundarySmall++;else boundaryLarge++}
  if(st||g){const lo=Math.max(0,i-Math.ceil((2*R+2)/6));shadow[lo]++;shadow[i]--}
  next[i]=active?(x-bd)/6:k;
  if(next[i]>=i&&active)throw Error("descent");
  paid[i]=(st?a-x+(small?bd:0):g?a-x:0);
  if(st&&paid[i]>2*R+2)throw Error("shadow span");
  if(active){paid[i]+=paid[next[i]];total[i]=6*(i-next[i])+total[next[i]];ep[i]=ep[next[i]]+1;}
  else {total[i]=a-x;ep[i]=1;}
  maxEpochs=Math.max(maxEpochs,ep[i]);if(ep[i]>Math.floor(total[i]/R)+1)throw Error("epoch bound");
  sumPaid+=paid[i];sumD+=total[i];maxPaid=Math.max(maxPaid,paid[i]);
 }
 let cover=0,acc=0;for(let i=0;i<N-1;i++){acc+=shadow[i];if(acc>0)cover+=6;}
 for(let i=1;i<N;i++){if(paid[i]>cover+1e-8)throw Error("path shadow bound");let k=i;while(k&&p[k]<=w)k-=d[k]/6;if(total[i]!==6*(i-k))throw Error("lifetime oracle")}
 // Sample archived versus fresh query states on actual spatial epochs.
 for(let j=1;j<=Math.min(1600,N-1);j++){
  const a=6*(1+((j*7919)%(N-1)));let x=a,archiveK=new Map(),archiveE=new Map();
  while(x&&p[x/6]<=w){
   let s=x,localK=new Map(),localE=new Map(),used=new Set(),wc=0,wf=0;
   while(true){
    const c=query(a,x,archiveK,archiveE),f=query(a,x,localK,localE);wc+=c.W;wf+=f.W;
    if(c.winner!==f.winner)throw Error("reset changed winner");
    if(c.winner)used.add(c.winner);
    const k=x/6;if(!c.winner||p[k]>w||s-x+d[k]>R)break;
    x-=d[k];
   }
   const localS=[...used].reduce((s,r)=>s+Math.log(r),0);if(localS>A+1e-8)throw Error("archive local support");
   if(Math.abs(wc-wf)>1e-8){archivedDiff++;if(!archiveEx)archiveEx={a,start:s,end:x,archivedW:wc,freshW:wf}}
   if(!x||p[x/6]>w)break;x-=d[x/6];
  }
 }
 return {X,R,V,Y,T,N,A,veto,gates,boundarySmall,boundaryLarge,maxS,maxW,maxEpochs,sumPaid,sumD,maxPaid,shadowLength:cover,checks,archivedDiff,archiveEx};
}
const args=[[60000,24,101,5],[240000,60,251,20],[240000,60,251,5],[960000,120,601,40],[960000,120,601,12]];
console.log(JSON.stringify({projection:projectionAudit(),cases:args.map(a=>audit(...a))},null,2));
