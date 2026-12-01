// Fixed ancestral occupancy kernel; exact arithmetic/forest tests, not asymptotic evidence.
// Node >=18, no dependencies.
const assert=(b,m)=>{if(!b)throw Error(m)};
const close=(a,b,m)=>assert(Math.abs(a-b)<1e-7*(1+Math.abs(a)+Math.abs(b)),m+": "+a+" != "+b);
const d=q=>q%6===1?q-1:q+1;
function build(X,u,z,W){
 const max=Math.floor(2*X/6),lim=2*X+Math.ceil(3*Math.sqrt(2*X))+100;
 const sp=new Int32Array(lim+1),ps=[];
 for(let p=2;p<=lim;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=lim)for(let j=p*p;j<=lim;j+=p)sp[j]||=p}
 const q=b=>Math.min(sp[b-1],sp[b+1]), F=new Int32Array(max+1),R=new Int32Array(max+1),G=new Int32Array(max+1),lab=new Int32Array(max+1),leaf=new Uint8Array(max+1);
 leaf.fill(1);
 for(let i=1;i<=max;i++){lab[i]=q(6*i);F[i]=i-d(lab[i])/6;R[i]=lab[i]<=u?R[F[i]]:i;G[i]=R[F[i]]}
 for(let b=6;b<lim;b+=6){let j=(b-d(q(b)))/6;if(j>0&&j<=max)leaf[j]=0}
 const cut=Math.ceil(X/6),rough=ps.filter(p=>p>=7&&p<=z),tags=[];
 for(let i=Math.ceil(1.5*X/6);i<=max;i++)if(leaf[i]&&6*i%30===12&&lab[i]>u&&rough.every(p=>[-2,-1,0,1,2].every(j=>(6*i+j)%p!==0)))tags.push(i);
 const prime=tags.filter(i=>sp[6*i-1]===6*i-1);
 const terminal=new Int32Array(max+1);
 for(let i=1;i<=max;i++)terminal[i]=i<cut||!F[i]?i:terminal[G[i]];
 let Pbig=0,counts=new Map();
 for(let i=cut;i<=max;i++)if(F[i]&&lab[i]>W){let j=G[i];counts.set(j,(counts.get(j)||0)+1)}
 for(let n of counts.values())Pbig+=n*(n-1)/2;
 return {X,u,z,W,max,F,R,G,lab,cut,tags,prime,terminal,Pbig};
}
const occ=(n,t)=>-Math.expm1(n*Math.log1p(-t));
function countNear(a,b,D){
 // ordered orientation: one pair per unordered origin pair across the two branches
 let h=0;for(let i of a)for(let j of b)if(6*Math.abs(i-j)<=D)h++;
 return h;
}
function evaluate(g,tags,t,D,actual=false){
 const {max,F,G,lab,cut,W,terminal,Pbig}=g;
 let pending=new Map(),rootOcc=0,exitOcc=0,big=0,med=0,farMed=0,near=0,merges=0,termCount=0,rootCount=0,exitCount=0,branchChecks=0;
 let pairN=0,allNear=0;
 for(let i of tags)pending.set(i,[{src:0,a:[i]}]);
 const f=n=>actual?Number(n>0):occ(n,t);
 for(let i=max;i>=1;i--){
  let a=pending.get(i);if(!a)continue;pending.delete(i);
  a.sort((x,y)=>Number(lab[y.src]>W)-Number(lab[x.src]>W)||x.src-y.src);
  let prev=[],sum=0;
  for(let e of a){
   if(prev.length){
    assert(e.src>0,"leaf has no incoming");
    let cross=e.a.length*prev.length,ne=countNear(e.a,prev,D);
    let prob=f(e.a.length)*f(prev.length),m=prob*ne/cross;
    if(lab[e.src]>W)big+=prob;else{med+=prob;farMed+=prob-m}
    near+=m;pairN+=cross;allNear+=ne;merges++;
   }
   prev.push(...e.a);sum+=f(e.a.length);
  }
  close(sum-f(prev.length),a.reduce((s,e,j)=>s+(j?f(e.a.length)*f(a.slice(0,j).reduce((x,b)=>x+b.a.length,0)):0),0),"local occupancy telescope");branchChecks++;
  if(i<cut||!F[i]){
   termCount++;assert(prev.every(j=>terminal[j]===i),"fixed terminal");
   if(i<cut){exitOcc+=f(prev.length);exitCount++}else{rootOcc+=f(prev.length);rootCount++}
  }else{
   let j=G[i];assert(j>0&&j<i,"macro descent");let b=pending.get(j)||[];b.push({src:i,a:prev});pending.set(j,b);
  }
 }
 let init=actual?tags.length:t*tags.length;
 close(init,rootOcc+exitOcc+big+med,"global occupancy telescope");
 assert(big<=Pbig+1e-6,"big capacity");
 assert(near<=(actual?1:t*t)*allNear+1e-7,"close pair charge");
 let expectedPairs=0,groups=new Map();
 for(let i of tags)groups.set(terminal[i],(groups.get(terminal[i])||0)+1);
 for(let n of groups.values())expectedPairs+=n*(n-1)/2;
 assert(pairN===expectedPairs,"one geometric first meeting per pair");
 return {tags:tags.length,t,init,rootOcc,exitOcc,big,med,farMed,near,merges,termCount,rootCount,exitCount,branchChecks,pairN,allNear};
}
function coarseAudit(g,t,lambda,D){
 const cells=new Map(),n=new Map(),r=new Map(),pr=new Set(g.prime);
 for(let i of g.tags){
  let color=g.terminal[i],key=Math.floor(6*i/3000)+":"+6*i%210;
  let c=cells.get(key)||{r:0,n:0,colors:new Map()};
  let z=c.colors.get(color)||{r:0,n:0};z.r++;c.r++;r.set(color,(r.get(color)||0)+1);
  if(pr.has(i)){z.n++;c.n++;n.set(color,(n.get(color)||0)+1)}
  c.colors.set(color,z);cells.set(key,c);
 }
 let E=0,disagree=0,disagreeP=0,actualErr=0,occErr=0,loChecks=0;
 for(let c of cells.values()){
  E+=Math.abs(c.n-lambda*c.r);
  let best=[...c.colors.values()].sort((a,b)=>b.r-a.r)[0];
  disagree+=c.r-best.r;disagreeP+=c.n-best.n;
  for(let a of c.colors.values()){
   let lo=Math.max(0,c.n-(c.r-a.r)),hi=Math.min(c.n,a.r);
   assert(lo<=a.n&&a.n<=hi,"cell sharp interval");loChecks++;
  }
 }
 for(let [j,m] of r){let x=n.get(j)||0;actualErr+=Math.abs(x-lambda*m);occErr+=Math.abs(occ(x,t)-occ(m,t*lambda))}
 const bound=E+2*disagreeP+2*lambda*disagree;
 assert(actualErr<=bound+1e-8,"coarse terminal l1");
 assert(occErr<=(-Math.log1p(-t))*bound+2*t*t*lambda*g.tags.length+1e-8,"coarse occupation bound");
 return {cells:cells.size,E,disagree,disagreeP,actualErr,occErr,bound,loChecks};
}
function run(X,z){
 const g=build(X,7,z,97),t=1/Math.log(X),lambda=g.prime.length/g.tags.length,D=120;
 assert(g.prime.length>0&&lambda<1,"nonempty");
 const a=evaluate(g,g.prime,t,D),b=evaluate(g,g.tags,t*lambda,D);
 // Exhaust actual independently sampled subsets of a single occupied basin.
 let by=new Map();for(let i of g.tags){let k=g.terminal[i],v=by.get(k)||[];v.push(i);by.set(k,v)}
 let v=[...by.values()].sort((a,b)=>b.length-a.length)[0].slice(0,10),p=.23;
 let expected=evaluate(g,v,p,D),mean={rootOcc:0,exitOcc:0,big:0,med:0,farMed:0},sum=0;
 for(let m=0;m<2**v.length;m++){
  let set=v.filter((_,i)=>m>>i&1),w=p**set.length*(1-p)**(v.length-set.length),res=evaluate(g,set,p,D,true);sum+=w;
  for(let k of Object.keys(mean))mean[k]+=w*res[k];
 }
 close(sum,1,"subset weights");for(let k of Object.keys(mean))close(mean[k],expected[k],"exhaustive "+k);
 return {X,z,lambda,Pbig:g.Pbig,prime:a,rough:b,coarse:coarseAudit(g,t,lambda,D),exhaustive:{tags:v.length,subsets:2**v.length,mean}};
}
console.log(JSON.stringify([run(300000,13),run(1000000,17),run(3000000,19)],null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
[
  {
    "X": 300000,
    "z": 13,
    "lambda": 0.422680412371134,
    "Pbig": 331,
    "prime": {
      "tags": 164,
      "t": 0.07929247166639193,
      "init": 13.003965353288276,
      "rootOcc": 12.801889410721081,
      "exitOcc": 0,
      "big": 0.012574592125931134,
      "med": 0.18950135044125926,
      "farMed": 0.14671026271830534,
      "near": 0.04279108772295394,
      "merges": 24,
      "termCount": 140,
      "rootCount": 140,
      "exitCount": 0,
      "branchChecks": 1007,
      "pairN": 33,
      "allNear": 7
    },
    "rough": {
      "tags": 388,
      "t": 0.033515374621877,
      "init": 13.003965353288276,
      "rootOcc": 12.69059956599916,
      "exitOcc": 0,
      "big": 0.02176284366730604,
      "med": 0.2916029436217556,
      "farMed": 0.24299578866557603,
      "near": 0.05190295282841241,
      "merges": 139,
      "termCount": 249,
      "rootCount": 249,
      "exitCount": 0,
      "branchChecks": 2115,
      "pairN": 288,
      "allNear": 47
    },
    "coarse": {
      "cells": 100,
      "E": 74.28865979381445,
      "disagree": 213,
      "disagreeP": 100,
      "actualErr": 144.51546391752578,
      "occErr": 11.183516347796408,
      "bound": 454.35051546391753,
      "loChecks": 307
    },
    "exhaustive": {
      "tags": 8,
      "subsets": 256,
      "mean": {
        "rootOcc": 0.8764263708452348,
        "exitOcc": 0,
        "big": 0,
        "med": 0.96357362915477,
        "farMed": 0.9106736291547689
      }
    }
  },
  {
    "X": 1000000,
    "z": 17,
    "lambda": 0.38626609442060084,
    "Pbig": 1333,
    "prime": {
      "tags": 360,
      "t": 0.07238241365054197,
      "init": 26.057668914195112,
      "rootOcc": 25.8395180690526,
      "exitOcc": 0,
      "big": 0.015717641417634494,
      "med": 0.20243320372474485,
      "farMed": 0.18166596197168255,
      "near": 0.026006455558940475,
      "merges": 37,
      "termCount": 323,
      "rootCount": 323,
      "exitCount": 0,
      "branchChecks": 2423,
      "pairN": 42,
      "allNear": 5
    },
    "rough": {
      "tags": 932,
      "t": 0.027958872225531232,
      "init": 26.05766891419511,
      "rootOcc": 25.548487448800028,
      "exitOcc": 0,
      "big": 0.04658406795186354,
      "med": 0.46259739744336875,
      "farMed": 0.3993135639414694,
      "near": 0.06473647642145255,
      "merges": 323,
      "termCount": 609,
      "rootCount": 609,
      "exitCount": 0,
      "branchChecks": 5926,
      "pairN": 673,
      "allNear": 84
    },
    "coarse": {
      "cells": 331,
      "E": 215.13304721030022,
      "disagree": 458,
      "disagreeP": 184,
      "actualErr": 328.4377682403433,
      "occErr": 23.374150394068927,
      "bound": 936.9527896995705,
      "loChecks": 788
    },
    "exhaustive": {
      "tags": 10,
      "subsets": 1024,
      "mean": {
        "rootOcc": 0.9267331952741478,
        "exitOcc": 0,
        "big": 0.6790444246368699,
        "med": 0.6942223800890015,
        "farMed": 0.611357175088999
      }
    }
  },
  {
    "X": 3000000,
    "z": 19,
    "lambda": 0.3757808745795291,
    "Pbig": 4773,
    "prime": {
      "tags": 782,
      "t": 0.0670505406374469,
      "init": 52.43352277848348,
      "rootOcc": 51.89341802857308,
      "exitOcc": 0,
      "big": 0.03566475585387219,
      "med": 0.5044399940561558,
      "farMed": 0.4687752382022834,
      "near": 0.03566475585387219,
      "merges": 97,
      "termCount": 685,
      "rootCount": 685,
      "exitCount": 0,
      "branchChecks": 5955,
      "pairN": 122,
      "allNear": 8
    },
    "rough": {
      "tags": 2081,
      "t": 0.025196310801770053,
      "init": 52.43352277848348,
      "rootOcc": 51.4961954045306,
      "exitOcc": 0,
      "big": 0.0659587469301784,
      "med": 0.8713686270220277,
      "farMed": 0.8129606372551005,
      "near": 0.06332487557545159,
      "merges": 736,
      "termCount": 1345,
      "rootCount": 1345,
      "exitCount": 0,
      "branchChecks": 15715,
      "pairN": 1518,
      "allNear": 101
    },
    "coarse": {
      "cells": 917,
      "E": 550.2335415665532,
      "disagree": 912,
      "disagreeP": 375,
      "actualErr": 738.4334454589122,
      "occErr": 48.775771443593015,
      "bound": 1985.6578567996144,
      "loChecks": 1827
    },
    "exhaustive": {
      "tags": 10,
      "subsets": 1024,
      "mean": {
        "rootOcc": 0.9267331952741478,
        "exitOcc": 0,
        "big": 0,
        "med": 1.373266804725858,
        "farMed": 1.3203668047258605
      }
    }
  }
]
*/
