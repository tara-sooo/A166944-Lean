// Moving top band, spatially separated pair stopping and early word audit.
// Node >=18, no dependencies. Finite arithmetic and forest identities only.
function assert(x,m){if(!x)throw Error(m)}
const d=q=>q%6===1?q-1:q+1;
function audit(X,u,W,Q,D,M,z,k,V){
 const max=Math.floor(2*X/6),lim=2*X+Math.ceil(3*Math.sqrt(2*X))+100;
 const sp=new Int32Array(lim+1),ps=[];
 for(let p=2;p<=lim;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=lim)for(let j=p*p;j<=lim;j+=p)sp[j]||=p}
 const q=b=>Math.min(sp[b-1],sp[b+1]),prime=n=>sp[n]===n;
 const F=new Int32Array(max+1),R=new Int32Array(max+1),G=new Int32Array(max+1),lab=new Int32Array(max+1),leaf=new Uint8Array(max+1);leaf.fill(1);
 let lowMax=0;
 for(let i=1;i<=max;i++){lab[i]=q(6*i);F[i]=i-d(lab[i])/6;R[i]=lab[i]<=u?R[F[i]]:i;G[i]=R[F[i]];lowMax=Math.max(lowMax,6*(i-R[i]))}
 for(let b=6;b<lim;b+=6){let j=(b-d(q(b)))/6;if(j>0&&j<=max)leaf[j]=0}
 assert(W>lowMax+2,"same-label separation");
 const cut=Math.ceil(X/6),bs=new Map();
 let ordinary=0,top=0,all=0,ordinaryPairs=0,bigPairs=0,topPairs=0,maxDegree=0,pinChecks=0;
 for(let i=cut;i<=max;i++)if(lab[i]>W&&F[i]){
   let j=G[i],t=6*(F[i]-j),p=lab[i],b=6*j;
   assert(t>=0&&t<=lowMax,"repair bound");
   assert((b+t)%p===0||(b+t-(p%6===1?2:-2))%p===0,"inverse pin");pinChecks++;
   let a=bs.get(j)||[];a.push(i);bs.set(j,a);all++;if(p<=Q)ordinary++;else top++;
 }
 for(let a of bs.values()){
   maxDegree=Math.max(maxDegree,a.length);
   for(let j=0;j<a.length;j++)for(let h=0;h<j;h++){
     assert(lab[a[j]]!==lab[a[h]],"distinct big parents");bigPairs++;
     if(lab[a[j]]<=Q&&lab[a[h]]<=Q)ordinaryPairs++;else topPairs++;
   }
 }
 assert(bigPairs===ordinaryPairs+topPairs&&topPairs<=top*maxDegree,"top pair charge");
 const analytic=[],dense=[];
 for(let i=Math.ceil(1.5*X/6);i<=max;i++)if(leaf[i]&&lab[i]>u){
   dense.push(i);let b=6*i;
   if(b%30===12&&prime(b-1)&&ps.filter(p=>p>=7&&p<=z).every(p=>[-2,-1,0,1,2].every(j=>(b+j)%p!==0)))analytic.push(i);
 }
 function run(seeds,cut0){
   // Delete crowded origins, using original counts within D (incl self).
   const kept=[];let l=0,r=0,close=0,removed=0;
   for(let i=0;i<seeds.length;i++){
     while(6*(seeds[i]-seeds[l])>D)l++;
     while(r<seeds.length&&6*(seeds[r]-seeds[i])<=D)r++;
     let n=r-l;close+=n-1;if(n<=M)kept.push(seeds[i]);else removed++;
   }
   assert(removed*M<=close,"crowding deletion");
   const active=new Map(),terminal=new Map(),stop=new Set();
   for(let i of kept)active.set(i,[{src:0,tags:[i]}]);
   let threshold=0,thresholdMass=0,rootMass=0,exitMass=0,farEnergy=0,farBig=0,farMed=0,allEnergy=0,localChecks=0,smallCap=0,farTerminal=0,allTerminal=0;
   for(let i=max;i>=1;i--){
     let arr=active.get(i);if(!arr)continue;active.delete(i);
     let tags=arr.flatMap(e=>e.tags),m=tags.length,f=0;
     for(let a=0;a<m;a++)for(let b=0;b<a;b++)if(6*Math.abs(tags[a]-tags[b])>D)f+=2;
     for(let a=0;a<arr.length;a++){
       let edge=arr[a];if(edge.src){assert(edge.tags.length<2*M,"active cap");smallCap++}
       for(let b=0;b<a;b++){
         let e=arr[b],x=0;
         for(let h of edge.tags)for(let j of e.tags)if(6*Math.abs(h-j)>D)x+=2;
         farEnergy+=x;allEnergy+=2*edge.tags.length*e.tags.length;
         if(edge.src&&e.src&&lab[edge.src]>W&&lab[e.src]>W)farBig+=x;else farMed+=x;
       }
     }
     assert(new Set(tags).size===m,"no duplicate tags");
     assert(f>=m*(m-M),"local near-neighbor mass");
     localChecks++;
     if(f>=M*m||i<cut0||F[i]===0){
       stop.add(i);terminal.set(i,tags);farTerminal+=f;allTerminal+=m*(m-1);
       if(f>=M*m){threshold++;thresholdMass+=m}else if(i<cut0)exitMass+=m;else rootMass+=m;
     }else{
       assert(m<2*M,"active cap from far count");
       let j=G[i];assert(j>0&&j<i,"positive macro");
       let a=active.get(j)||[];a.push({src:i,tags});active.set(j,a);
     }
   }
   assert(thresholdMass+rootMass+exitMass===kept.length,"tag conservation");
   assert(farEnergy===farTerminal&&allEnergy===allTerminal&&farEnergy===farBig+farMed,"pair telescope");
   assert(farEnergy>=M*thresholdMass&&farBig<=2*(2*M-1)**2*bigPairs,"far threshold and big cap");
   let independent=new Map();
   for(let i of kept){let j=i;while(!stop.has(j)){assert(G[j]>0,"naive positive macro");j=G[j]}let a=independent.get(j)||[];a.push(i);independent.set(j,a)}
   assert(independent.size===terminal.size&&[...independent].every(([j,a])=>a.length===terminal.get(j).length&&a.every(i=>terminal.get(j).includes(i))),"individual stopped paths");
   return {origins:seeds.length,kept:kept.length,removed,close,threshold,thresholdMass,rootMass,exitMass,farEnergy,farBig,farMed,allEnergy,localChecks,smallCap};
 }
 // Verify exact phase/word reconstruction using fixed finite cutoff u.
 const P=ps.filter(p=>p<=u).reduce((a,b)=>a*b,1),phase=new Int32Array(P/6);
 for(let i=1;i<phase.length;i++){let b=6*i,p=ps.find(p=>p<=u&&(b-1)%p===0||p<=u&&(b+1)%p===0);phase[i]=p===undefined?b:phase[(b-d(p))/6]}
 const mod=(a,p)=>(a%p+p)%p;
 const stopPhase=b=>b-mod(b,P)+phase[mod(b,P)/6];
 let wordChecks=0,earlyPairs=0,earlyFar=0,visited=new Map(),repeated=0,censored=0;
 for(let i of analytic){
   let j=i,off=0,seen=new Set(),a=6*i%P;
   for(let h=0;h<=k;h++){
     let arr=visited.get(j)||[];for(let old of arr){assert(old!==i,"strict descent");earlyPairs++;earlyFar+=6*Math.abs(old-i)>D}
     arr.push(i);visited.set(j,arr);
     if(h===k||F[j]===0||lab[j]>V){if(h<k&&lab[j]>V)censored++;break}
     let p=lab[j];assert(p>u,"high word");
     if(seen.has(p))repeated++;seen.add(p);
     let t=a-off-d(p);off=a-stopPhase(t);let s=G[j];
     assert(6*i-off===6*s,"phase/word reconstruction");wordChecks++;j=s;
   }
 }
 return {X,u,W,Q,D,M,z,lowMax,ordinary,top,all,ordinaryPairs,bigPairs,topPairs,maxDegree,pinChecks,analytic:run(analytic,cut),dense:run(dense,cut),localCut:run(dense.filter(i=>i>=Math.ceil(1.5*X/6)&&i<Math.ceil(1.5*X/6)+700),Math.ceil(1.5*X/6)),wordChecks,earlyPairs,earlyFar,repeated,censored};
}
console.log(JSON.stringify([audit(300000,7,97,250,60,3,13,8,251),audit(1000000,7,97,500,120,4,17,8,499),audit(3000000,7,97,900,180,5,19,8,887)],null,2));

// Actual run in chat ECMAScript runtime (not Node/Lean):
/*
[
  {
    "X": 300000,
    "u": 7,
    "W": 97,
    "Q": 250,
    "D": 60,
    "M": 3,
    "z": 13,
    "lowMax": 24,
    "ordinary": 1918,
    "top": 1573,
    "all": 3491,
    "ordinaryPairs": 95,
    "bigPairs": 331,
    "topPairs": 236,
    "maxDegree": 3,
    "pinChecks": 3491,
    "analytic": {
      "origins": 164,
      "kept": 164,
      "removed": 0,
      "close": 0,
      "threshold": 2,
      "thresholdMass": 8,
      "rootMass": 156,
      "exitMass": 0,
      "farEnergy": 66,
      "farBig": 4,
      "farMed": 62,
      "allEnergy": 66,
      "localChecks": 1003,
      "smallCap": 863
    },
    "dense": {
      "origins": 1624,
      "kept": 1624,
      "removed": 0,
      "close": 674,
      "threshold": 163,
      "thresholdMass": 753,
      "rootMass": 871,
      "exitMass": 0,
      "farEnergy": 3302,
      "farBig": 168,
      "farMed": 3134,
      "allEnergy": 3506,
      "localChecks": 5573,
      "smallCap": 4786
    },
    "localCut": {
      "origins": 45,
      "kept": 45,
      "removed": 0,
      "close": 20,
      "threshold": 2,
      "thresholdMass": 9,
      "rootMass": 30,
      "exitMass": 6,
      "farEnergy": 66,
      "farBig": 0,
      "farMed": 66,
      "allEnergy": 70,
      "localChecks": 166,
      "smallCap": 141
    },
    "wordChecks": 372,
    "earlyPairs": 24,
    "earlyFar": 24,
    "repeated": 44,
    "censored": 146
  },
  {
    "X": 1000000,
    "u": 7,
    "W": 97,
    "Q": 500,
    "D": 120,
    "M": 4,
    "z": 17,
    "lowMax": 24,
    "ordinary": 9112,
    "top": 3413,
    "all": 12525,
    "ordinaryPairs": 696,
    "bigPairs": 1333,
    "topPairs": 637,
    "maxDegree": 4,
    "pinChecks": 12525,
    "analytic": {
      "origins": 360,
      "kept": 360,
      "removed": 0,
      "close": 86,
      "threshold": 0,
      "thresholdMass": 0,
      "rootMass": 360,
      "exitMass": 0,
      "farEnergy": 74,
      "farBig": 4,
      "farMed": 70,
      "allEnergy": 84,
      "localChecks": 2423,
      "smallCap": 2100
    },
    "dense": {
      "origins": 5380,
      "kept": 4949,
      "removed": 431,
      "close": 13732,
      "threshold": 310,
      "thresholdMass": 2037,
      "rootMass": 2912,
      "exitMass": 0,
      "farEnergy": 13132,
      "farBig": 634,
      "farMed": 12498,
      "allEnergy": 15900,
      "localChecks": 18352,
      "smallCap": 16304
    },
    "localCut": {
      "origins": 45,
      "kept": 41,
      "removed": 4,
      "close": 110,
      "threshold": 2,
      "thresholdMass": 12,
      "rootMass": 23,
      "exitMass": 6,
      "farEnergy": 78,
      "farBig": 10,
      "farMed": 68,
      "allEnergy": 104,
      "localChecks": 134,
      "smallCap": 113
    },
    "wordChecks": 965,
    "earlyPairs": 17,
    "earlyFar": 13,
    "repeated": 99,
    "censored": 293
  },
  {
    "X": 3000000,
    "u": 7,
    "W": 97,
    "Q": 900,
    "D": 180,
    "M": 5,
    "z": 19,
    "lowMax": 24,
    "ordinary": 32376,
    "top": 8065,
    "all": 40441,
    "ordinaryPairs": 2997,
    "bigPairs": 4773,
    "topPairs": 1776,
    "maxDegree": 4,
    "pinChecks": 40441,
    "analytic": {
      "origins": 782,
      "kept": 782,
      "removed": 0,
      "close": 124,
      "threshold": 0,
      "thresholdMass": 0,
      "rootMass": 782,
      "exitMass": 0,
      "farEnergy": 228,
      "farBig": 16,
      "farMed": 212,
      "allEnergy": 244,
      "localChecks": 5955,
      "smallCap": 5270
    },
    "dense": {
      "origins": 16106,
      "kept": 16106,
      "removed": 0,
      "close": 47742,
      "threshold": 926,
      "thresholdMass": 7585,
      "rootMass": 8521,
      "exitMass": 0,
      "farEnergy": 61086,
      "farBig": 4348,
      "farMed": 56738,
      "allEnergy": 73338,
      "localChecks": 58373,
      "smallCap": 52848
    },
    "localCut": {
      "origins": 46,
      "kept": 46,
      "removed": 0,
      "close": 134,
      "threshold": 1,
      "thresholdMass": 11,
      "rootMass": 22,
      "exitMass": 13,
      "farEnergy": 126,
      "farBig": 60,
      "farMed": 66,
      "allEnergy": 164,
      "localChecks": 168,
      "smallCap": 147
    },
    "wordChecks": 2253,
    "earlyPairs": 65,
    "earlyFar": 50,
    "repeated": 217,
    "censored": 621
  }
]
*/
