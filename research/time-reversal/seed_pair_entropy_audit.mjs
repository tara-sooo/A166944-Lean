// Actual MIN gateway seed-pair and adaptive weighted support audit.
// Run: node research/time-reversal/seed_pair_entropy_audit.mjs
function runAudit(){
 const ck=(v,s)=>{if(!v)throw Error(s)};
 const Rmax=7680000,M=2*Rmax+20,spf=new Int32Array(M+1);
 for(let p=2;p<=M;p++)if(spf[p]===0){spf[p]=p;if(p*p<=M)for(let j=p*p;j<=M;j+=p)if(spf[j]===0)spf[j]=p}
 const mod=(a,p)=>((a%p)+p)%p;
 function fac(x){if(x<1||x>M)throw Error("factor range "+x);let a=[];while(x>1){let p=spf[x];if(p!==2)a.push(p);while(x%p===0)x/=p}return a}
 function first(x,n){
  let best=Infinity,label=0;for(let sign of [-1,1]){
   for(let p of fac(x+sign)){let c=sign===1?0:p+2,t=n+1+mod(c-(n+1),2*p);if(t<best||(t===best&&p<label)){best=t;label=p}}
  }
  return {p:label,t:best,y:x-label+1};
 }
 function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let r=a%b;a=b;b=r}return a}
 function oddPart(x){while(x>0&&x%2===0)x/=2;return x}
 const lit=(x,t)=>{let odd=mod(t,2),m=t-(odd?2:0),d=oddPart(gcd(x+(odd?-1:1),m));return d>1?spf[d]:1};
 const results=[],totals={sourceCandidates:0,actualGatewaySeeds:0,completedEvents:0,rootWitnesses:0,independentTickChecks:0,seedPairChecks:0,shiftedFormsChecks:0,crtChecks:0,listPotentialPairs:0,collisionChecks:0,entropyChecks:0,kernelChecks:0,translatedListChecks:0,unifiedCapacityChecks:0,tubeChecks:0,rankBinChecks:0,rankEntropyChecks:0,rankKernelChecks:0,rankFrequencyChecks:0};
 for(let R of [120000,480000,1920000,7680000]){
  let L=Math.log(R),Dbase=L*L,S=Math.sqrt(2*R+1),T=Math.ceil(S),rlo=Math.ceil(R**.22),rhi=Math.floor(R**.32),cut=4*rhi;
  const seeds=[];
  const bin=d=>{let j=0;while(d>Math.ceil(Dbase*2**j))j++;return j};
  const weight=x=>{let q=Math.min(spf[x-1],spf[x+1],S),d=Math.log(S/q);return (Math.log(q)/Math.log(S))**2/((1+d)*(1+Math.log1p(d))**2)};
  const discount=j=>2**(-j/2)/(j+1)**2;
  for(let r=rlo;r<=rhi;r++)if(spf[r]===r&&r%3===2&&r>=5){
   let v0=Math.ceil((R+1)/r),vmax=Math.floor((2*R+1)/r);v0+=mod(11-v0,12);
   for(let v=v0;v<=vmax;v+=12)if(spf[v]===v&&spf[r*v-2]>cut){
    totals.sourceCandidates++;let A=r*v-1,n=3-A/2,e=first(A,n);ck(e.p===r&&e.y===r*(v-1),"first actual HIGH");ck(e.t+e.y/2===r,"high height");
    if(totals.independentTickChecks<50000){for(let t=n+1;t<=e.t;t++){let p=lit(A,t);ck(p===(t===e.t?r:1),"independent first high");totals.independentTickChecks++}}
    let g=first(e.y,e.t);if(g.p!==3||g.t!==e.t+2)continue;
    let x0=g.y,n0=g.t;ck(x0===r*(v-1)-2&&n0+x0/2===r+1,"gateway exact");
    totals.actualGatewaySeeds++;
    let xx=x0,nn=n0,end=n0+T,bestQ=null,bestK=null,bestFirst=null,last=null,k=0;
    while(true){
     let d=x0-xx,j=bin(d),w=weight(xx),q=Math.min(spf[xx-1],spf[xx+1]),s=discount(j)*Math.sqrt(w),obs={x:xx,d,j,w,q,s};
     if(!bestQ||w>bestQ.w||(w===bestQ.w&&d<bestQ.d))bestQ=obs;
     if(!bestK||s>bestK.s)bestK=obs;
     if(!bestFirst&&q>=S/20)bestFirst=obs;
     last=obs;let z=first(xx,nn);
     if(z.t>end)break;
     if(totals.independentTickChecks<100000){for(let t=nn+1;t<=z.t;t++){ck(lit(xx,t)===(t===z.t?z.p:1),"literal relay winner");totals.independentTickChecks++}}
     ck(z.y<xx&&z.t>nn,"moving order");xx=z.y;nn=z.t;k++;totals.completedEvents++;
    }
    ck(x0-last.x<=2*T+2*(r+1),"gain bound");
    seeds.push({r,v,A,x0,n0,k,obs:{bestQ,bestK,last,firstRough:bestFirst||last},hasRough:!!bestFirst});
   }
  }
  seeds.sort((a,b)=>a.x0-b.x0||a.r-b.r);
  const N=seeds.length;ck(N>0,"nonempty slab "+R);
  const counts=new Map();let B0=0;
  for(let a of seeds){let m=(counts.get(a.x0)||0)+1;counts.set(a.x0,m);B0=Math.max(B0,m);ck(a.x0+2===a.r*(a.v-1),"seed pin")}
  let maxJ=0;for(let a of seeds)for(let o of Object.values(a.obs))maxJ=Math.max(maxJ,o.j);
  const capD=Math.ceil(Dbase*2**maxJ),shiftCount=new Int32Array(capD+1),pairs=[];
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
   const a=seeds[i],b=seeds[j],d=b.x0-a.x0;if(d>capD)break;
   shiftCount[d]++;pairs.push([i,j,d]);totals.seedPairChecks++;
   ck(a.A!==b.A,"unique birth via prime factor");let F=[a.r*a.v,a.r*a.v-2,b.r*b.v,b.r*b.v-2];
   ck(new Set(F).size===4,"no overlap of old forms");totals.shiftedFormsChecks++;
   if(a.r===b.r)ck(d%a.r===0&&d!==0,"same prime shift");
   else{ck(mod(a.x0+2,a.r)===0&&mod(a.x0+d+2,b.r)===0,"distinct-prime CRT pins");totals.crtChecks++}
  }
  const tube=[];
  for(let G of [Math.floor(L),Math.floor(Dbase/2),Math.floor(Dbase),Math.floor(2*Dbase)]){
   let bad=new Set(),close=0;
   for(let [i,j,d] of pairs)if(d<=G){bad.add(i);bad.add(j);close++}
   ck(bad.size<=2*close,"tube removal charge");
   let keep=seeds.filter((_,i)=>!bad.has(i));
   for(let i=1;i<keep.length;i++)ck(keep[i].x0-G>keep[i-1].x0,"disjoint spatial tubes");
   totals.tubeChecks+=keep.length;
   tube.push({G,close,removed:bad.size,retained:keep.length});
  }
  const cumulative=new Float64Array(capD+1);for(let i=1;i<=capD;i++)cumulative[i]=cumulative[i-1]+shiftCount[i];
  let allNonTwin=0;for(let x=2*Math.ceil((R-2*T-3*rhi-20)/2);x<=2*R;x+=2)if(spf[x-1]!==x-1||spf[x+1]!==x+1)allNonTwin+=weight(x);
  const maps={};
  for(let name of ["bestQ","bestK","last","firstRough"]){
   let groups=new Map(),byR=new Map(),bins=new Map(),mass=new Map(),sumCost=0,meanJ=0,meanD=0,meanQ=0,sumScore=0,maxD=0,maxFiber=0,realPairs=0,realCross=0,realSame=0;
   for(let a of seeds){
    let o=a.obs[name],m=(groups.get(o.x)||0)+1;groups.set(o.x,m);maxFiber=Math.max(maxFiber,m);
    let u=byR.get(a.r);if(!u){u={ds:new Set(),N:0};byR.set(a.r,u)}u.ds.add(o.d);u.N++;
    let b=bins.get(o.j);if(!b){b={N:0,groups:new Map()};bins.set(o.j,b)}b.N++;b.groups.set(o.x,(b.groups.get(o.x)||0)+1);
    sumCost-=Math.log(o.w);meanJ+=o.j;meanD+=o.d;meanQ+=o.q;sumScore+=o.s;maxD=Math.max(maxD,o.d);
    mass.set(o.x,(mass.get(o.x)||0)+discount(o.j));totals.rootWitnesses++;
   }
   let H=0,support=0,twinCount=0,actualNorm=0;
   for(let [x,m] of groups){H+=m*Math.log(m)/N;support+=weight(x);actualNorm+=mass.get(x)**2;if(spf[x-1]===x-1&&spf[x+1]===x+1)twinCount++}
   realPairs=[...groups.values()].reduce((s,m)=>s+m*(m-1),0);
   let sameCap=0,distinctOffsets=new Set(),diffs=new Map(),weightedDiff=0,maxList=0,maxResidue=0,totalList=0;
   for(let [r,u] of byR){let residues=new Map(),b=0;for(let d of u.ds){let c=mod(d,r),m=(residues.get(c)||0)+1;residues.set(c,m);b=Math.max(b,m);distinctOffsets.add(d)}u.B=b;sameCap+=b*u.N;maxList=Math.max(maxList,u.ds.size);maxResidue=Math.max(maxResidue,b);totalList+=u.ds.size}
   for(let [r,a] of byR)for(let [s,b] of byR)if(r!==s){
    let d=new Set();for(let x of a.ds)for(let y of b.ds)d.add(y-x);
    for(let e of [-2,0,2])d.delete(r-s+e);
    diffs.set(r+":"+s,d);weightedDiff+=d.size/(r*s);
   }
   let crossCap=0,samePairCap=0,sameWeightedDiff=0;for(let [r,u] of byR){let dd=new Set();for(let a of u.ds)for(let b of u.ds)if(a!==b&&mod(b-a,r)===0)dd.add(b-a);sameWeightedDiff+=dd.size/r;diffs.set(r+':'+r,dd)}
   for(let [i,j,d] of pairs){
    if(d>maxD)continue;
    let a=seeds[i],b=seeds[j],ca=a.obs[name].x===b.obs[name].x;
    if(a.r===b.r){let potential=diffs.get(a.r+':'+b.r).has(d);if(potential)samePairCap+=2;if(ca){ck(potential,'same-label CRT difference');realSame+=2}}
    else{
     let potential=diffs.get(a.r+":"+b.r).has(d);
     if(potential){crossCap+=2;totals.listPotentialPairs++}
     if(ca){ck(potential,"actual collision in list capacity");realCross+=2;totals.collisionChecks++}
    }
   }
   ck(realPairs===realCross+realSame,"real collision decomposition");
   ck(N+realSame<=sameCap&&realCross<=crossCap,"list collision capacity");
   let unifiedCap=N+samePairCap+crossCap;ck(N+realPairs<=unifiedCap,'unified lcm collision capacity');totals.unifiedCapacityChecks++;let listCap=Math.min(sameCap,N+samePairCap)+crossCap,intervalCap=B0*N+2*cumulative[maxD];
   ck(N+realPairs<=listCap&&N+realPairs<=intervalCap,"both capacities");
   let entropyBound=0,Hj=0,mink=0;
   for(let [j,b] of bins){
    let f=b.N/N,U=Math.min(capD,Math.ceil(Dbase*2**j)),bound=B0*b.N+2*cumulative[U],norm=[...b.groups.values()].reduce((s,m)=>s+m*m,0);
    ck(norm<=bound,"bin collision");
    Hj-=f*Math.log(f);entropyBound+=f*Math.log(bound/b.N);mink+=discount(j)*Math.sqrt(bound);
   }
   entropyBound+=Hj;ck(H<=entropyBound+1e-9&&H<=Math.log(listCap/N)+1e-9&&H<=Math.log(intervalCap/N)+1e-9,"entropy bounds");
   totals.entropyChecks+=3;
   let jensen=N*Math.exp(-H-sumCost/N),kernel=sumScore**2/(mink*mink),directKernel=sumScore**2/actualNorm;
   ck(actualNorm<=mink*mink+1e-8&&kernel<=directKernel+1e-8&&directKernel<=support+1e-8&&jensen<=support+1e-8,"weighted support");
   totals.kernelChecks+=4;
   for(let [r,u] of byR){let moved=new Map();for(let d of u.ds){let c=mod(d+r*1234567,r);moved.set(c,(moved.get(c)||0)+1)}ck(Math.max(...moved.values())===u.B,"translation invariant residue cost");totals.translatedListChecks++}
   // Rank offsets independently for each old prime r by actual frequency.
   let freq=new Map(),ranks=new Map(),rankBins=new Map(),rankMass=new Map(),meanRankLog=0,offsetH=0,excess=0,rankNum=0;
   for(let a of seeds){let m=freq.get(a.r);if(!m){m=new Map();freq.set(a.r,m)}let d=a.obs[name].d;m.set(d,(m.get(d)||0)+1)}
   for(let [r,m] of freq){let rr=new Map(),nr=byR.get(r).N;[...m.entries()].sort((a,b)=>b[1]-a[1]||a[0]-b[0]).forEach(([d,c],i)=>{let k=i+1;ck(k*c<=nr,"rank-frequency inequality");totals.rankFrequencyChecks++;rr.set(d,k)});ranks.set(r,rr)}
   const rankBase=Math.ceil(L),rankDiscount=j=>2**(-j)/(j+1)**2;
   for(let a of seeds){
    let o=a.obs[name],k=ranks.get(a.r).get(o.d),j=0;while(k>rankBase*2**j)j++;
    let p=freq.get(a.r).get(o.d)/byR.get(a.r).N;meanRankLog+=Math.log(k)/N;offsetH-=Math.log(p)/N;excess+=Math.max(0,Math.log(k)-Math.log(rankBase))/N;
    let b=rankBins.get(j);if(!b){b={N:0,groups:new Map(),lists:new Map()};rankBins.set(j,b)}b.N++;
    b.groups.set(o.x,(b.groups.get(o.x)||0)+1);let dl=b.lists.get(a.r);if(!dl){dl=new Set();b.lists.set(a.r,dl)}dl.add(o.d);
    let w=rankDiscount(j);rankNum+=w*Math.sqrt(o.w);rankMass.set(o.x,(rankMass.get(o.x)||0)+w);
   }
   let rankBound=0,rankHj=0,rankMink=0;
   for(let [j,b] of rankBins){
    let dif=new Map();
    for(let [r,A] of b.lists)for(let [s,B] of b.lists){let D=new Set();ck(A.size<=rankBase*2**j&&B.size<=rankBase*2**j,"rank list size");for(let d of A)for(let e of B)if(r!==s||d!==e)D.add(e-d);dif.set(r+":"+s,D)}
    let cnt=0;
    for(let [i,k,d] of pairs){let A=seeds[i],B=seeds[k];if(dif.get(A.r+":"+B.r)?.has(d))cnt+=2}
    let cap=b.N+cnt,norm=[...b.groups.values()].reduce((s,m)=>s+m*m,0);ck(norm<=cap,"rank bin pair capacity");totals.rankBinChecks++;
    let f=b.N/N;rankHj-=f*Math.log(f);rankBound+=f*Math.log(cap/b.N);rankMink+=rankDiscount(j)*Math.sqrt(cap);
   }
   rankBound+=rankHj;ck(H<=rankBound+1e-9&&meanRankLog<=offsetH+1e-9,"rank entropy");totals.rankEntropyChecks+=2;
   let rankNorm=[...rankMass.values()].reduce((s,m)=>s+m*m,0),rankKernel=rankNum**2/rankMink**2;
   ck(rankNorm<=rankMink**2+1e-8&&rankKernel<=rankNum**2/rankNorm+1e-8&&rankNum**2/rankNorm<=support+1e-8,"rank kernel");totals.rankKernelChecks+=3;
   maps[name]={rankEntropyBound:rankBound,rankBinEntropy:rankHj,meanRankLog,offsetEntropy:offsetH,rankExcess:excess,rankKernel,distinct:groups.size,twins:twinCount,maxFiber,meanD:meanD/N,maxD,meanQ:meanQ/N,meanPenalty:sumCost/N,actualEntropy:H,intervalEntropyBound:Math.log(intervalCap/N),listEntropyBound:Math.log(listCap/N),binnedEntropyBound:entropyBound,binEntropy:Hj,distinctOffsets:distinctOffsets.size,totalList,maxList,maxResidue,weightedDiff,sameWeightedDiff,unifiedCap,crossCap,sameCap,samePairCap,support,jensen,kernel,directKernel,meanScore:sumScore/N};
  }
  results.push({R,T,rlo,rhi,cut,N,B0,anchorsWithNearRough:seeds.filter(a=>a.hasRough).length,capD,distinctLabelCount:new Set(seeds.map(a=>a.r)).size,maxPositiveShiftCount:Math.max(0,...shiftCount.slice(1)),pairCount:pairs.length,tube,nonTwinCapacity:allNonTwin,maps});
 }
 return {totals,results};
}
console.log(JSON.stringify(runAudit(),null,2));
