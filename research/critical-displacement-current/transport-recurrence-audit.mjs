// Run node transport-recurrence-audit.mjs. Executed finite diagnostics; finite thresholds are not asymptotic.
function audit(X,w,V,Y,k,M,K0,eps,K,h,Hfactor){
 const N=X/6+1,spf=new Int32Array(X+2);
 for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=X+1)for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i;}
 const d=p=>p-(p%6===1?1:-1), band=p=>Math.floor(Math.log2(p))-2, J=band(w)+1;
 const p=new Int32Array(N),edge=new Int32Array(N),lo=new Int32Array(N),D=new Float64Array(N),heads=new Int32Array(w+1),bn=new Int32Array(N);
 heads.fill(-1);let W0=0,maxLow=0,totalD=0,primeSum=0;
 const S=new Float64Array(J),H=Array.from({length:J},(_,i)=>Hfactor*2**(i+3));
 for(let q=5;q<=w;q++)if(spf[q]===q){S[band(q)]+=d(q);primeSum+=d(q)}
 for(let i=1;i<N;i++){
  const q=p[i]=Math.min(spf[6*i-1],spf[6*i+1]);
  edge[i]=q<=w?i-d(q)/6:i;
  lo[i]=q<=V&&q<=w?lo[edge[i]]:i;maxLow=Math.max(maxLow,6*(i-lo[i]));
  if(edge[i]<i){D[i]=6*(i-edge[i])+D[edge[i]];W0+=d(q);bn[i]=heads[q];heads[q]=i}
  totalD+=D[i]
 }
 // Early endpoint diagnostic, including positive terminals and the landing after k nonbase moves.
 const rare=new Uint8Array(N),pe=new Int32Array(N);let rareCount=0,earlyMax=0,earlyCurrent=0;
 for(let a=0;a<N;a++){
  let t=a,n=0,end=-1;
  while(true){
   if(n<=k&&t&&p[t]>=Y)rare[a]=1;
   if(n===k&&end<0)end=t;
   if(n>k||edge[t]===t||!t)break;
   if(p[t]>V)n++;t=edge[t];
  }
  pe[a]=end<0?t:end;
  if(rare[a])rareCount++;else {const z=6*(a-pe[a]);earlyMax=Math.max(earlyMax,z);earlyCurrent+=z;if(z>k*(Y+1+maxLow)+maxLow)throw Error("prefix span")}
 }
 // Insert edges in prime priority and decreasing source, recording real first-heavy exposure.
 const root=new Int32Array(N),mass=new Float64Array(N),orig=new Float64Array(N),first=new Int32Array(N),last=new Int32Array(N),next=new Int32Array(N),exposure=new Int32Array(N);
 next.fill(-1);exposure.fill(-1);for(let i=0;i<N;i++){root[i]=first[i]=last[i]=i;mass[i]=1;orig[i]=i}
 function find(i){let x=i;while(root[x]!==x)x=root[x];while(root[i]!==i){const t=root[i];root[i]=x;i=t}return x}
 let pair=0,stageD=0,diag=0,reuse=0,LL=0,cap=0,capShort=0,capDense=0,capSparse=0,capSparseL=0,HL=0,HH=0,HLcount=0,HHcount=0,births=0,exposed=0,endpointChecks=0,sparseCaps=0,phaseChecks=0,largestBirth=0,initialHole=0,receiverDense=0;
 function mark(r,y,q){
  for(let a=first[r];a>=0;a=next[a]){
   if(exposure[a]>=0)throw Error("double exposure");exposure[a]=y;exposed++;
   if(r&&q>=Y&&!rare[a]){endpointChecks++;if(!(r<pe[a]))throw Error("late endpoint")}
  }
 }
 const matrices=Array.from({length:4},()=>Array.from({length:J},()=>new Float64Array(J)));
 const capBands=new Float64Array(J);
 for(let q=5;q<=w;q++){
  if(heads[q]<0)continue;
  let enter=0,jd=0,jr=0;for(let s=heads[q];s>=0;s=bn[s])enter+=mass[s];
  for(let s=heads[q];s>=0;s=bn[s]){
   if(find(s)!==s)throw Error("source not root");
   const z=edge[s],y=find(z),a=mass[s],b=mass[y],gap=6*(s-y),L=6*(z-y),jd0=a*d(q),jr0=a*L;
   if(!(y<s)||gap!==d(q)+L)throw Error("macro");
   const ha=orig[s]-a*s-a*(a-1)/2,hb=orig[y]-b*y-b*(b-1)/2;
   if(ha<0||hb<0)throw Error("negative hole");
   const nh=orig[s]+orig[y]-(a+b)*y-(a+b)*(a+b-1)/2;
   if(nh!==ha+hb+a*(s-y-b))throw Error("hole identity");
   pair+=a*b;stageD+=a*gap;diag+=jd0;reuse+=jr0;jd+=jd0;jr+=jr0;
   if(gap<=eps*b)receiverDense+=a*gap;
   if(a<M&&b<M){
    LL+=a*gap;
    if(a+b>=M){births++;largestBirth=Math.max(largestBirth,a+b);mark(s,y,q);mark(y,y,q)}
   }else if(a<M){
    cap+=a*gap;mark(s,y,q);
    if(L<=K0*q)capShort+=a*gap;
    else if(L<=eps*b)capDense+=a*gap;
    else {capSparse+=a*gap;capSparseL+=a*L;sparseCaps++;for(let t=s;t!==y;t=edge[t])capBands[band(p[t])]+=a*d(p[t])}
   }else if(b<M){HL+=a*gap;HLcount++;mark(y,y,q)}
   else {HH+=a*gap;HHcount++}
   root[s]=y;mass[y]+=a;orig[y]+=orig[s];next[last[y]]=first[s];last[y]=last[s];
  }
  if(jd>2*d(q)*enter+d(q)/(3*q-d(q))*jr+1e-7)throw Error("phase contraction");
  phaseChecks++;
 }
 let finalPair=0,finalHole=0;for(let i=0;i<N;i++)if(root[i]===i){const m=mass[i];finalPair+=m*(m-1)/2;finalHole+=orig[i]-m*i-m*(m-1)/2}
 if(stageD!==totalD||pair!==finalPair||stageD!==6*(pair+finalHole)||diag+reuse!==stageD||LL+cap+HL+HH!==stageD||LL>2*(M-1)*W0||cap!==capShort+capDense+capSparse||capDense>(1+1.2/K0)*eps*pair+1e-7||receiverDense>eps*pair+1e-7||HHcount>N/M)throw Error("stage ledger");
 const star=new Float64Array(N),shortPrev=new Float64Array(N),bandD=new Float64Array(J),firstD=new Float64Array(J),shortD=new Float64Array(J),farD=new Float64Array(J),medD=new Float64Array(J),resE=new Float64Array(J);
 let suffixD=0,excludedD=0,maxActive=0,checks=0,rareD=0,preHeavyD=0,earlySuffixD=0;
 for(let a=1;a<N;a++){
  if(rare[a]){rareD+=D[a];excludedD+=D[a];continue}
  if(exposure[a]<0){preHeavyD+=D[a];excludedD+=D[a];continue}
  const start=Math.min(pe[a],exposure[a]);excludedD+=6*(a-start);preHeavyD+=6*(a-exposure[a]);earlySuffixD+=6*(exposure[a]-start);
  const xs=[],qs=[],events=[],seen=new Map();
  let x=start;
  while(edge[x]!==x&&x>0){
   const i=xs.length,q=p[x],j=band(q),v=d(q);xs.push(x);qs.push(q);events.push([]);
   star[x]++;suffixD+=v;bandD[j]+=v;
   const t=seen.get(q);
   if(t===undefined)firstD[j]+=v;
   else{
    const g=6*(xs[t]-x);if(g<2*v)throw Error("repeat phase minimum");
    if(g<=K*q){shortD[j]+=v;shortPrev[xs[t]]++}
    else {
     const type=g>H[j]?0:1;if(type===0)farD[j]+=v;else medD[j]+=v;
     const e=[type,j,1,v/g];events[t].push(e);events[i].push([type,j,-1,-v/g]);checks++;
    }
   }
   seen.set(q,i);x=edge[x];
  }
  const f=new Float64Array(J),m=new Float64Array(J),fc=new Int32Array(J),mc=new Int32Array(J);
  for(let i=0;i<xs.length;i++){
   for(const [type,j,c,v] of events[i]){if(type===0){f[j]+=v;fc[j]+=c}else{m[j]+=v;mc[j]+=c}}
   const q=qs[i],j=band(q),v=d(q);
   for(let b=0;b<J;b++){
    if(fc[b]){if(f[b]>S[b]/H[b]+1e-8)throw Error("far load");matrices[0][b][j]+=v*f[b]}
    if(mc[b]){
     maxActive=Math.max(maxActive,mc[b]);if(mc[b]<=h){if(m[b]>1.2*h/K+1e-8)throw Error("sparse load");matrices[1][b][j]+=v*m[b]}else matrices[2][b][j]+=v*m[b]
    }
   }
  }
 }
 let shortCheck=0,shortCap=0,excess=0,shortSources=0,clippedSources=0;
 for(let i=1;i<N;i++)if(shortPrev[i]){
  if(shortPrev[i]!==star[i])throw Error("previous-source mass");
  const q=p[i],v=d(q);shortCheck+=star[i]*v;shortCap+=Math.min(star[i],M)*v;
  const e=Math.max(0,star[i]-M)*v;excess+=e;resE[band(q)]+=e;shortSources++;if(e)clippedSources++;
 }
 const sum=a=>Array.from(a).reduce((s,x)=>s+x,0),rows=m=>m.map(sum),fr=rows(matrices[0]),sr=rows(matrices[1]),dr=rows(matrices[2]),same=(a,b)=>Math.abs(a-b)<=1e-7*Math.max(1,a,b);
 for(let j=0;j<J;j++){
  if(!same(fr[j],farD[j])||!same(sr[j]+dr[j],medD[j])||bandD[j]!==firstD[j]+shortD[j]+farD[j]+medD[j])throw Error("row recurrence");
  for(let q=0;q<J;q++)if(matrices[0][j][q]+matrices[1][j][q]>(S[j]/H[j]+1.2*h/K)*bandD[q]+1e-5)throw Error("matrix coefficient");
 }
 if(!same(shortCheck,sum(shortD))||shortCap+excess!==shortCheck||suffixD+excludedD!==totalD||preHeavyD>LL+cap||excludedD>LL+cap+rareD+earlyCurrent||sum(firstD)>N*primeSum||sum(capBands)!==capSparse)throw Error("suffix ledger");
 return {X,w,N,V,Y,k,M,K0,eps,K,h,Hfactor,W0,maxLow,totalD,rareCount,earlyMax,earlyCurrent,exposed,births,largestBirth,endpointChecks,pair,finalHole,phaseChecks,diag,reuse,LL,cap,capShort,capDense,capSparse,capSparseL,sparseCaps,HL,HH,HLcount,HHcount,receiverDense,suffixD,excludedD,rareD,preHeavyD,earlySuffixD,primeSum,firstCurrent:sum(firstD),shortCurrent:shortCheck,shortCap,excess,shortSources,clippedSources,farCurrent:sum(farD),mediumCurrent:sum(medD),sparseOverlap:sum(sr),denseOverlap:sum(dr),maxActive,checks,bandRows:Array.from({length:J},(_,j)=>({band:[2**(j+2),2**(j+3)],S:S[j],H:H[j],current:bandD[j],first:firstD[j],short:shortD[j],far:farD[j],medium:medD[j],sparse:sr[j],dense:dr[j],excess:resE[j],capSparse:capBands[j]})),transfer:{far:matrices[0].map(r=>Array.from(r)),sparse:matrices[1].map(r=>Array.from(r)),dense:matrices[2].map(r=>Array.from(r))}}
}
const args=[[60000,693,11,37,3,20,2,0.5,2,1,6],[240000,1386,17,67,4,50,2,0.5,3,1,8],[960000,2772,17,101,4,100,2,0.5,3,1,8],[960000,2772,17,101,4,50,1,2,2,2,5]];
console.log(JSON.stringify({cases:args.map(a=>audit(...a))},null,2));
