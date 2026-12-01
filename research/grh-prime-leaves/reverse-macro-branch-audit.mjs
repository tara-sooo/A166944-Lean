// Reverse macro fan-in and bounded-active-mass forest audit. Node >=18.
// Finite deterministic tests, not asymptotic or GRH verification.
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(a,m)=>(a%m+m)%m;
const d=q=>q%6===1?q-1:q+1;
function audit(X,u,v,Q,M,z){
 const max=Math.floor(2*X/6), bound=2*X+Math.ceil(3*Math.sqrt(2*X))+100;
 const sp=new Int32Array(bound+1);
 for(let p=2;p<=bound;p++)if(!sp[p]){sp[p]=p;if(p*p<=bound)for(let j=p*p;j<=bound;j+=p)if(!sp[j])sp[j]=p}
 const label=b=>Math.min(sp[b-1],sp[b+1]), prime=n=>sp[n]===n;
 const F=new Int32Array(max+1),R=new Int32Array(max+1),low=new Int32Array(max+1),qs=new Int32Array(max+1),root=new Uint8Array(max+1),incomingRaw=new Uint8Array(max+1),G=new Int32Array(max+1);
 for(let i=1;i<=max;i++){let b=6*i,q=label(b);qs[i]=q;F[i]=i-d(q)/6;root[i]=F[i]===0;R[i]=q<=u?R[F[i]]:i;low[i]=6*(i-R[i]);G[i]=R[F[i]]}
 // Include possible raw parents above 2X when identifying full leaves.
 for(let b=6;b<=bound-1;b+=6){let q=label(b),j=(b-d(q))/6;if(j>0&&j<=max)incomingRaw[j]=1}
 let Rmax=0;for(let i=1;i<=max;i++)Rmax=Math.max(Rmax,low[i]);assert(v>Rmax+2,"separation of big pins");
 const cut=Math.ceil(X/6), lists=new Map();
 let pinChecks=0,top=0,moderate=0,allBig=0,macroChecks=0;
 for(let i=cut;i<=max;i++)if(qs[i]>u&&!root[i]){
  let j=G[i];assert(j>0&&j<i&&qs[j]>u,"macro endpoint");
  let t=6*(F[i]-j),q=qs[i],b=6*j;
  assert(t>=0&&t<=Rmax&&t%6===0,"repair span");macroChecks++;
  assert(mod(b+t,q)===0||mod(b+t-(q%6===1?2:-2),q)===0,"reverse pin");pinChecks++;
  if(q>v){let a=lists.get(j)||[];a.push(i);lists.set(j,a);allBig++;if(q>Q)top++;else moderate++}
 }
 let pairs=0,modPairs=0,topPairs=0,excess=0,maxBig=0,maxTop=0;
 for(let a of lists.values()){
  maxBig=Math.max(maxBig,a.length);maxTop=Math.max(maxTop,a.filter(i=>qs[i]>Q).length);
  excess+=a.length-1;
  for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){assert(qs[a[i]]!==qs[a[j]],"same large label shares endpoint");pairs++;if(qs[a[i]]<=Q&&qs[a[j]]<=Q)modPairs++;else topPairs++}
 }
 assert(excess<=modPairs+top,"large excess");
 const primes=[];for(let p=7;p<=z;p++)if(prime(p))primes.push(p);
 const analytic=[],dense=[];
 for(let i=Math.ceil(1.5*X/6);i<=max;i++)if(!incomingRaw[i]&&qs[i]>u){
  dense.push(i);let b=6*i;
  if(b%30===12&&prime(b-1)&&primes.every(p=>[-2,-1,0,1,2].every(j=>(b+j)%p!==0)))analytic.push(i);
 }
 function stopped(seeds){
  const w=new Float64Array(max+1),born=new Uint8Array(max+1),stop=new Uint8Array(max+1),incoming=new Map(),rep=new Int32Array(max+1);
  for(let i of seeds){w[i]=1;born[i]=1;rep[i]=i}
  let groupCount=0,groupMass=0,rootMass=0,exitMass=0,term=0,remBig=0,remMed=0,energyBig=0,energyMed=0,energy=0,usedBigPairs=0,mergeMed=0,terminalEnergy=0;
  let terminal=new Map(),lossEdges=new Set(),seenReps=new Set();
  for(let i=max;i>=1;i--)if(w[i]){
   let a=incoming.get(i)||[];
   assert(!born[i]||a.length===0,"true leaf birth");
   let sum=a.reduce((s,e)=>s+e.w,0)+born[i];assert(sum===w[i],"mass");
   if(a.length){
    a.sort((x,y)=>Number(qs[y.src]>v)-Number(qs[x.src]>v));
    rep[i]=a[0].rep;
    for(let j=1;j<a.length;j++){
     assert(!seenReps.has(a[j].rep),"representative removed twice");seenReps.add(a[j].rep);
     if(qs[a[j].src]>v)remBig++;else{remMed++;lossEdges.add(a[j].src)}}
    for(let j=0;j<a.length;j++)for(let h=0;h<j;h++){
     let m=2*a[j].w*a[h].w;energy+=m;
     if(qs[a[j].src]>v&&qs[a[h].src]>v){energyBig+=m;usedBigPairs++}else energyMed+=m;
    }
    if(a.length>=2)mergeMed+=a.filter(e=>qs[e.src]<=v).length;
   }
   if(w[i]>=M||i<cut||root[i]){
    stop[i]=1;term++;terminal.set(i,w[i]);terminalEnergy+=w[i]*(w[i]-1);
    if(w[i]>=M){groupCount++;groupMass+=w[i]}else if(i<cut)exitMass+=w[i];else rootMass+=w[i];continue;
   }
   let j=G[i];assert(j>0&&j<i&&w[i]<M,"active edge");
   w[j]+=w[i];let b=incoming.get(j)||[];b.push({src:i,w:w[i],rep:rep[i]});incoming.set(j,b);
  }
  assert(groupMass+rootMass+exitMass===seeds.length,"terminal conservation");
  assert(remBig+remMed===seeds.length-term&&remBig<=excess&&lossEdges.size===remMed&&remMed<=mergeMed,"representative excess");
  assert(energy===terminalEnergy&&energy===energyBig+energyMed&&energyBig<=2*(M-1)**2*usedBigPairs&&usedBigPairs<=pairs,"energy telescoping");
  let independent=new Map();
  for(let i of seeds){let j=i;while(!stop[j])j=G[j];independent.set(j,(independent.get(j)||0)+1)}
  assert(independent.size===terminal.size&&[...independent].every(([i,n])=>terminal.get(i)===n),"naive stopped paths");
  return {tags:seeds.length,groupCount,groupMass,rootMass,exitMass,term,remBig,remMed,mergeMed,energy,energyBig,energyMed,usedBigPairs,independentStops:independent.size};
 }
 return {X,u,v,Q,M,z,Rmax,pinChecks,macroChecks,top,moderate,allBig,pairs,modPairs,topPairs,excess,maxBig,maxTop,analytic:stopped(analytic),dense:stopped(dense)};
}
console.log(JSON.stringify([audit(300000,7,97,250,4,13),audit(1000000,7,97,500,8,17),audit(3000000,7,97,900,8,19)],null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
[
  {
    "X": 300000,
    "u": 7,
    "v": 97,
    "Q": 250,
    "M": 4,
    "z": 13,
    "Rmax": 24,
    "pinChecks": 19093,
    "macroChecks": 19093,
    "top": 1573,
    "moderate": 1918,
    "allBig": 3491,
    "pairs": 331,
    "modPairs": 95,
    "topPairs": 236,
    "excess": 311,
    "maxBig": 3,
    "maxTop": 2,
    "analytic": {
      "tags": 164,
      "groupCount": 2,
      "groupMass": 8,
      "rootMass": 156,
      "exitMass": 0,
      "term": 140,
      "remBig": 2,
      "remMed": 22,
      "mergeMed": 31,
      "energy": 66,
      "energyBig": 4,
      "energyMed": 62,
      "usedBigPairs": 2,
      "independentStops": 140
    },
    "dense": {
      "tags": 1624,
      "groupCount": 183,
      "groupMass": 800,
      "rootMass": 824,
      "exitMass": 0,
      "term": 796,
      "remBig": 46,
      "remMed": 782,
      "mergeMed": 1164,
      "energy": 3324,
      "energyBig": 178,
      "energyMed": 3146,
      "usedBigPairs": 48,
      "independentStops": 796
    }
  },
  {
    "X": 1000000,
    "u": 7,
    "v": 97,
    "Q": 500,
    "M": 8,
    "z": 17,
    "Rmax": 24,
    "pinChecks": 64727,
    "macroChecks": 64727,
    "top": 3413,
    "moderate": 9112,
    "allBig": 12525,
    "pairs": 1333,
    "modPairs": 696,
    "topPairs": 637,
    "excess": 1239,
    "maxBig": 4,
    "maxTop": 3,
    "analytic": {
      "tags": 360,
      "groupCount": 0,
      "groupMass": 0,
      "rootMass": 360,
      "exitMass": 0,
      "term": 323,
      "remBig": 3,
      "remMed": 34,
      "mergeMed": 52,
      "energy": 84,
      "energyBig": 6,
      "energyMed": 78,
      "usedBigPairs": 3,
      "independentStops": 323
    },
    "dense": {
      "tags": 5380,
      "groupCount": 224,
      "groupMass": 1973,
      "rootMass": 3407,
      "exitMass": 0,
      "term": 2066,
      "remBig": 179,
      "remMed": 3135,
      "mergeMed": 4632,
      "energy": 22616,
      "energyBig": 1170,
      "energyMed": 21446,
      "usedBigPairs": 184,
      "independentStops": 2066
    }
  },
  {
    "X": 3000000,
    "u": 7,
    "v": 97,
    "Q": 900,
    "M": 8,
    "z": 19,
    "Rmax": 24,
    "pinChecks": 197303,
    "macroChecks": 197303,
    "top": 8065,
    "moderate": 32376,
    "allBig": 40441,
    "pairs": 4773,
    "modPairs": 2997,
    "topPairs": 1776,
    "excess": 4358,
    "maxBig": 4,
    "maxTop": 3,
    "analytic": {
      "tags": 782,
      "groupCount": 0,
      "groupMass": 0,
      "rootMass": 782,
      "exitMass": 0,
      "term": 685,
      "remBig": 7,
      "remMed": 90,
      "mergeMed": 128,
      "energy": 244,
      "energyBig": 16,
      "energyMed": 228,
      "usedBigPairs": 7,
      "independentStops": 685
    },
    "dense": {
      "tags": 16106,
      "groupCount": 811,
      "groupMass": 7224,
      "rootMass": 8882,
      "exitMass": 0,
      "term": 5447,
      "remBig": 702,
      "remMed": 9957,
      "mergeMed": 14394,
      "energy": 77978,
      "energyBig": 5254,
      "energyMed": 72724,
      "usedBigPairs": 741,
      "independentStops": 5447
    }
  }
]
*/
