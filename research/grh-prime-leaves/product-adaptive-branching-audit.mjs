// Finite audit of product-adaptive reverse branching and actual cut phases.
// Run node research/grh-prime-leaves/product-adaptive-branching-audit.mjs.
// Tests exact arithmetic, not asymptotic sieve bounds, Dickman or Jacobsthal constants.
const ok=(x,m)=>{if(!x)throw Error(m)};
const mod=(x,q)=>(x%q+q)%q;
const len=q=>q%6===1?q-1:q+1;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(a,q){let r=q,s=mod(a,q),x=0,y=1;while(s){let k=Math.floor(r/s);[r,s]=[s,r-k*s];[x,y]=[y,x-k*y]}ok(r===1,"inverse");return mod(x,q)}
function run(X,W){
 const N=2*X+4,sp=new Int32Array(N+1),lp=new Int32Array(N+1);
 for(let p=2;p<=N;p++)if(!sp[p]){sp[p]=p;if(p*p<=N)for(let j=p*p;j<=N;j+=p)sp[j]||=p}
 for(let n=2;n<=N;n++)lp[n]=Math.max(sp[n],lp[n/sp[n]]);
 const q=b=>Math.min(sp[b-1],sp[b+1]),isroot=b=>q(b)===b-1,prime=n=>n>1&&sp[n]===n;
 const u=7,stop=new Int32Array(N+1);
 let R=0;
 for(let b=6;b<=2*X;b+=6){
  stop[b]=q(b)>u?b:stop[b-len(q(b))];
  if(q(b)<=u)R=Math.max(R,b-stop[b]);
 }
 ok(W>R+2,"finite big cutoff above repair");
 const adj=new Map(),sources=new Map(),Q=X**.36,U0=4,C=10;
 let edgeChecks=0,top=0,stripChecks=0,cofactorChecks=0,rawNonroots=0;
 for(let A=Math.ceil(X/6)*6;A<=2*X;A+=6){
  if(isroot(A))continue;rawNonroots++;
  let p=q(A);ok(p*p<=A+1,"nonroot square-root bound");
  if(p<=W)continue;
  let B=stop[A-len(p)],t=A-len(p)-B;
  ok(B>0&&B%6===0&&t%6===0&&t<=R,"macro repair");
  let c=p%6===1?(mod(B+t,p)===0?0:-2):(mod(B+t,p)===0?0:2);
  ok((B+t+c)%p===0&&A===B+t+len(p),"reverse pin");
  let n=(B+t+c)/2;
  if(p>Q){
   top++;ok(lp[n]>=p&&lp[n]<=Math.max(Math.sqrt(2*X+1),(X+1)/Q),"Dickman middle strip necessity");stripChecks++;
   let f=(B+t+c)/p+1;
   ok(p**3>A+1&&prime(f)&&f>=p,"large pin prime cofactor");cofactorChecks++;
  }
  const e={A,p,B,t,c};sources.set(A,e);if(!adj.has(B))adj.set(B,[]);adj.get(B).push(e);edgeChecks++;
 }
 let pairChecks=0,nearPairs=0,topPairs=0,sameChannel=0,sameNear=0,degreeChecks=0,maxNearDegree=0,binCounts={};
 let reconstructed=0,targetsChecked=0;
 for(let [B,es] of adj){
  ok(new Set(es.map(e=>e.p)).size===es.length,"distinct big labels");
  let nearLabels=es.filter(e=>e.p>=C*X*Math.exp(-U0)/Math.sqrt(2*X+1));
  maxNearDegree=Math.max(maxNearDegree,nearLabels.length);
  let channelDegree=new Map();
  for(let e of nearLabels){let k=e.t+":"+e.c;channelDegree.set(k,(channelDegree.get(k)||0)+1)}
  // Count potential primes directly per channel in the near band.
  for(let [k,num] of channelDegree){
   let [t,c]=k.split(":").map(Number),n=(B+t+c)/2,actual=0;
   while(n>1){let p=sp[n];if(p>=C*X*Math.exp(-U0)/Math.sqrt(2*X+1))actual++;while(n%p===0)n/=p}
   ok(num<=actual,"near degree via distinct channel divisors");degreeChecks++;
  }
  for(let i=0;i<es.length;i++)for(let j=0;j<i;j++){
   let a=es[i],b=es[j],U=Math.log(C*X/(a.p*b.p));ok(U>0,"positive free logarithm");
   let bin=2**Math.floor(Math.log2(U));binCounts[bin]=(binCounts[bin]||0)+1;
   ok(gcd(a.p,b.p)===1,"distinct prime CRT");
   let A1=a.A,A2=b.A;ok(A1!==A2&&new Set([A1-1,A1+1,A2-1,A2+1]).size===4,"four distinct forms");pairChecks++;
   if(U<=U0){
    nearPairs++;ok(nearLabels.includes(a)&&nearLabels.includes(b),"near-top product forces both labels");
   }
   if(a.p>Q&&b.p>Q){
    topPairs++;
    if(a.t===b.t&&a.c===b.c){
     sameChannel++;let k=(B+a.t+a.c)/(a.p*b.p);
     ok(Number.isInteger(k)&&k>=1&&k%2===0,"same channel factorization");
     ok(prime(k*a.p+1)&&prime(k*b.p+1),"two prime cofactors");
     if(U<=U0)sameNear++;
    }
   }
  }
  // Independent reverse scan over repair spans and divisors, on all sampled targets.
  if(targetsChecked<1500){
   let scan=new Set();
   for(let t=0;t<=R;t+=6)for(let c of [-2,0,2]){
    let n=(B+t+c)/2;if(n<2||n>N)continue;
    while(n>1){let p=sp[n];while(n%p===0)n/=p;if(p<=W||c===-2&&p%6!==1||c===2&&p%6!==5)continue;
     let A=B+t+len(p);
     if(A>=X&&A<=2*X&&!isroot(A)&&q(A)===p&&stop[A-len(p)]===B)scan.add(A);
    }
   }
   ok(scan.size===es.length&&es.every(e=>scan.has(e.A)),"independent reverse reconstruction");reconstructed+=scan.size;targetsChecked++;
  }
 }
 // Actual raw trajectories: cut-crossing phases and a chosen subset of labels.
 let pathChecks=0,cutChecks=0,primaryBlocks=0,secondaryCuts=0,capacityChecks=0,nonprimaryDistinct=0,pathsWithCuts=0;
 const cache=new Map();
 function hExact(S){let k=S.join(",");if(cache.has(k))return cache.get(k);let m=S.reduce((a,b)=>a*b,1),run=0,best=0;
  for(let n=1;n<=2*m;n++){if(gcd(n,m)!==1){run++;best=Math.max(best,run)}else run=0}
  let h=best+1;cache.set(k,h);return h;
 }
 for(let i=0;i<180;i++){
  let start=6*Math.floor((2*X-i*12)/6),B=start,steps=[],max=0;
  while(B>=X/2&&!isroot(B)){
   let p=q(B),l=len(p);steps.push([B,p,l]);max=Math.max(max,l);B-=l;if(steps.length>100000)break;
  }
  if(!steps.length)continue;
  // 210 pins all low labels. A multiple at least as large as every step.
  let P=210*Math.max(1,Math.ceil(max/210)),cross=[];
  for(let [b,p,l] of steps){
   let a=Math.floor(b/P);
   if(a*P<=b-l)continue;
   ok(l<=P&&p%6!==0&&P%p!==0,"no crossing when q divides grid");
   let s=b-a*P,sgn=(b-1)%p===0?-1:1,r=mod(-(s+sgn)*inv(P,p),p);
   ok(s>=0&&s<l&&mod(a,p)===r,"actual cut phase");
   cross.push({a,p,r});cutChecks++;
  }
  ok(cross.length===Math.floor(start/P)-Math.floor(B/P),"exact grid crossing count");pathChecks++;
  for(let j=1;j<cross.length;j++)ok(cross[j-1].a-cross[j].a===1,"consecutive grid indices");
  if(!cross.length)continue;pathsWithCuts++;
  let counts=new Map();
  for(let e of cross){if(e.p>47)continue;if(!counts.has(e.p))counts.set(e.p,new Map());let m=counts.get(e.p);m.set(e.r,(m.get(e.r)||0)+1)}
  let S=[...counts].sort((a,b)=>[...b[1].values()].reduce((x,y)=>x+y,0)-[...a[1].values()].reduce((x,y)=>x+y,0)).slice(0,3).map(x=>x[0]).sort((a,b)=>a-b);
  if(!S.length)continue;
  const primary=new Map(S.map(p=>[p,[...counts.get(p)].sort((a,b)=>b[1]-a[1])[0][0]])),h=hExact(S);
  let ex=cross.filter(e=>!primary.has(e.p)||primary.get(e.p)!==e.r).length;
  ok(ex>=Math.floor(cross.length/h),"actual Jacobsthal exception count");
  for(let j=0;j+h<=cross.length;j+=h){
   let block=cross.slice(j,j+h),safe=block.filter(e=>S.every(p=>mod(e.a,p)!==primary.get(p)));
   ok(safe.length>0&&safe.every(e=>!primary.has(e.p)||e.r!==primary.get(e.p)),"safe grid cut requires exceptional phase");primaryBlocks++;
  }
  secondaryCuts+=ex;
  let extra=0,capacity=0,out=cross.filter(e=>!primary.has(e.p)).length;
  for(let p of S){let t=counts.get(p).size-1;extra+=t;capacity+=t*(Math.floor((cross.length-1)/p)+1)}
  ok(ex-out<=capacity&&Math.floor(cross.length/h)<=out+capacity,"secondary class capacity");capacityChecks++;nonprimaryDistinct+=extra;
 }
 return {X,W,u,R,rawNonroots,edgeChecks,targets:adj.size,pairChecks,nearPairs,top,topPairs,sameChannel,sameNear,stripChecks,cofactorChecks,degreeChecks,maxNearDegree,binCounts,targetsChecked,reconstructed,pathChecks,pathsWithCuts,cutChecks,primaryBlocks,secondaryCuts,capacityChecks,nonprimaryDistinct,exactJacobsthalModuli:cache.size};
}
console.log(JSON.stringify([run(200000,67),run(600000,67),run(1200000,67)],null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
[
  {
    "X": 200000,
    "W": 67,
    "u": 7,
    "R": 24,
    "rawNonroots": 31689,
    "edgeChecks": 2815,
    "targets": 2511,
    "pairChecks": 333,
    "nearPairs": 135,
    "top": 2486,
    "topPairs": 238,
    "sameChannel": 32,
    "sameNear": 14,
    "stripChecks": 2486,
    "cofactorChecks": 2486,
    "degreeChecks": 2769,
    "maxNearDegree": 4,
    "binCounts": {
      "1": 1,
      "2": 134,
      "4": 198
    },
    "targetsChecked": 1500,
    "reconstructed": 1682,
    "pathChecks": 173,
    "pathsWithCuts": 143,
    "cutChecks": 296,
    "primaryBlocks": 79,
    "secondaryCuts": 118,
    "capacityChecks": 95,
    "nonprimaryDistinct": 0,
    "exactJacobsthalModuli": 6
  },
  {
    "X": 600000,
    "W": 67,
    "u": 7,
    "R": 24,
    "rawNonroots": 95733,
    "edgeChecks": 9104,
    "targets": 8060,
    "pairChecks": 1138,
    "nearPairs": 224,
    "top": 6340,
    "topPairs": 499,
    "sameChannel": 58,
    "sameNear": 23,
    "stripChecks": 6340,
    "cofactorChecks": 6340,
    "degreeChecks": 7261,
    "maxNearDegree": 4,
    "binCounts": {
      "2": 224,
      "4": 914
    },
    "targetsChecked": 1500,
    "reconstructed": 1681,
    "pathChecks": 172,
    "pathsWithCuts": 135,
    "cutChecks": 223,
    "primaryBlocks": 29,
    "secondaryCuts": 30,
    "capacityChecks": 46,
    "nonprimaryDistinct": 4,
    "exactJacobsthalModuli": 7
  },
  {
    "X": 1200000,
    "W": 67,
    "u": 7,
    "R": 24,
    "rawNonroots": 192240,
    "edgeChecks": 18880,
    "targets": 16552,
    "pairChecks": 2567,
    "nearPairs": 362,
    "top": 11711,
    "topPairs": 941,
    "sameChannel": 109,
    "sameNear": 47,
    "stripChecks": 11711,
    "cofactorChecks": 11711,
    "degreeChecks": 12089,
    "maxNearDegree": 3,
    "binCounts": {
      "1": 2,
      "2": 360,
      "4": 2205
    },
    "targetsChecked": 1500,
    "reconstructed": 1722,
    "pathChecks": 169,
    "pathsWithCuts": 124,
    "cutChecks": 259,
    "primaryBlocks": 5,
    "secondaryCuts": 10,
    "capacityChecks": 18,
    "nonprimaryDistinct": 0,
    "exactJacobsthalModuli": 5
  }
]
*/
