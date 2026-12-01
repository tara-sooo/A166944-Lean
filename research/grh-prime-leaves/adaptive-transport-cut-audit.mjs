// Exact adaptive history reconstruction and intermediate-cut transport audit.
// Node >=18. Finite checks only; no GRH or asymptotic verification.
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(a,m)=>(a%m+m)%m;
function spf(n){let s=new Int32Array(n+1),ps=[];for(let p=2;p<=n;p++)if(!s[p]){s[p]=p;ps.push(p);if(p*p<=n)for(let j=p*p;j<=n;j+=p)if(!s[j])s[j]=p}return [s,ps]}
const d=q=>q%6===1?q-1:q+1;
function adaptive(X,v,z,V,K){
 const [sp,ps]=spf(2*X+2),small=ps.filter(p=>p<=v),P=small.reduce((a,p)=>a*p,1);
 const label=b=>Math.min(sp[b-1],sp[b+1]), prime=n=>sp[n]===n;
 const phaseStop=new Int32Array(P/6);
 for(let b=6;b<P;b+=6){let q=small.find(p=>(b-1)%p===0||(b+1)%p===0);phaseStop[b/6]=q===undefined?b:phaseStop[(b-d(q))/6]}
 const comp=b=>b-mod(b,P)+phaseStop[mod(b,P)/6];
 const direct=b=>{while(b>0&&label(b)<=v)b-=d(label(b));return b};
 const seeds=[];for(let B=Math.ceil(1.5*X/6)*6;B<=2*X;B+=6){
  if(B%30!==12||B%7!==6||!prime(B-1))continue;
  if(ps.filter(p=>p>=7&&p<=z).some(p=>[-2,-1,0,1,2].some(j=>(B+j)%p===0&&!(p===7&&j===1))))continue;
  seeds.push(B);
 }
 const hist=new Map();let events=0,rep=0,compChecks=0,tail=0,full=0,cellChecks=0,pinChecks=0,nonincreasing=0;
 for(const B of seeds){let b=direct(B-6);assert(b===comp(B-6),"initial compression");compChecks++;
  let entries=[],D=[B-b],seen=new Set();
  for(let j=0;j<K;j++){let q=label(b);if(q>V){tail++;break}assert(q>v,"high");let e=(b+1)%q===0?1:-1;
   if(seen.has(q))rep++;seen.add(q);if(entries.length&&q<=entries.at(-1)[0])nonincreasing++;
   entries.push([q,e]);let next=b-d(q);assert(next>0,"finite bounded prefix");b=direct(next);assert(b===comp(next),"compression");compChecks++;D.push(B-b);events++;
  }
  if(entries.length===K)full++;
  // Reconstruct offsets using only phase and ordered labels, independent of B.
  let a=mod(B,P),dd=a-comp(a-6);assert(dd===D[0],"phase displacement");
  for(let i=0;i<entries.length;i++){let [q,e]=entries[i];assert((B-dd+e)%q===0,"history pin");pinChecks++;
   assert(label(B-dd)===q,"true minimal label");dd=a-comp(a-dd-d(q));assert(dd===D[i+1],"history displacement");
  }
  let key=JSON.stringify([a,entries,entries.length<K]);let old=hist.get(key)||{a,entries,D,censored:entries.length<K,seeds:[]};
  assert(JSON.stringify(D)===JSON.stringify(old.D),"cell displacement");old.seeds.push(B);hist.set(key,old);
 }
 // Independently define each history cell using only seed condition, congruences and least-label vetoes.
 for(const h of hist.values()){
  let actual=[];
  for(const B of seeds){if(B%P!==h.a)continue;let ok=true;
   for(let i=0;i<h.entries.length;i++){let [q,e]=h.entries[i],s=B-h.D[i];
    if((s+e)%q!==0||sp[s-1]<q||sp[s+1]<q){ok=false;break}
   }
   if(ok&&h.censored){let t=B-h.D.at(-1);if(sp[t-1]<=V||sp[t+1]<=V)ok=false}
   if(ok)actual.push(B);
  }
  assert(JSON.stringify(actual)===JSON.stringify(h.seeds),"history cell exactness");cellChecks++;
 }
 return {X,v,z,V,K,P,seeds:seeds.length,cells:hist.size,events,rep,nonincreasing,tail,full,compChecks,pinChecks,cellChecks};
}
function cut(X){
 const [sp]=spf(2*X+2),Y=Math.sqrt(2*X+1),L=Math.log(X),max=Math.floor(2*X/6),F=new Int32Array(max+1),mass=new Float64Array(max+1),seed=new Uint8Array(max+1);
 const q=b=>Math.min(sp[b-1],sp[b+1]);
 const largest=n=>{let p=0;while(n>1){p=sp[n];n/=p}return p};
 const H=b=>[-1,1].map(e=>largest(b+e)).map(p=>p>Y?Math.log(p)/L:0);
 let N=0,initial=0;
 // Dense actual lattice tags, NOT the asymptotic prime-sided population.
 for(let i=1;i<=max;i++){let b=6*i;F[i]=i-d(q(b))/6;if(b>=1.5*X){mass[i]=1;seed[i]=1;N++;initial+=H(b).reduce((a,v)=>a+v,0)}}
 for(let i=max;i>=1;i--)if(F[i])mass[F[i]]+=mass[i];
 let rows=[],doubleSources=0,checks=0,nonzero=0,capChecks=0;
 for(const t of [Math.ceil(6*Y),Math.ceil(10*Y),Math.ceil(X**.7),Math.ceil(X**.8),Math.ceil(X**.9),Math.ceil(X*0.9)]){
  if(t>=1.5*X)continue;
  let cross=0,J=0,E=0,M=0,D=0,JD=0,maxSource=0;
  for(let i=Math.floor(t/6)+1;i<=max;i++){
   if(!F[i]||6*F[i]>t)continue;let b=6*i,h=H(b),w=mass[i];
   cross+=w;J++;E+=w*(w-1);M+=w*(h[0]+h[1]);maxSource=Math.max(maxSource,b);
   if(h[0]>0&&h[1]>0){D+=w;JD++;doubleSources++;
     assert(q(b)<=(b+1)/Y+1e-12,"double-mark label bound");
     assert(q(b)<=Math.max(3*t/Y,1)+1e-12,"cut label bound");
     capChecks++;
   }
  }
  const A=Math.log(maxSource+1)/L;
  assert(M<=A*(cross+D)+1e-8,"mass upper");
  assert(D*D<=JD*(E+cross)+1e-8,"energy tradeoff");
  assert(cross*cross<=J*(E+cross)+1e-8,"ordinary Cauchy");
  checks+=3;nonzero+=D>0;
  rows.push({t,cross,J,E,JD,D,M:M/N,maxSource,A});
 }
 return {X,N,initial:initial/N,checks,capChecks,doubleSources,nonzero,rows};
}
console.log(JSON.stringify({adaptive:[adaptive(300000,7,13,97,8),adaptive(1000000,11,17,127,8),adaptive(3000000,13,19,181,8)],cuts:[cut(30000),cut(300000),cut(1000000)]},null,2));

function independentMarkedCut(X,T){
 const [sp]=spf(2*X+2),Y=Math.sqrt(2*X+1),L=Math.log(X),max=Math.floor(2*X/6);
 const q=b=>Math.min(sp[b-1],sp[b+1]);
 const largest=n=>{let p=0;while(n>1){p=sp[n];n/=p}return p};
 const H=b=>[-1,1].map(e=>largest(b+e)).map(p=>p>Y?Math.log(p)/L:0);
 const F=new Int32Array(max+1);
 for(let i=1;i<=max;i++)F[i]=i-d(q(6*i))/6;
 let cases=0,checks=0,totalMarked=0,totalCross=0,totalPairs=0;
 for(let t=T;t<T+600;t+=6){
  const lo=Math.floor(t/6)+1,hi=Math.min(max,lo+200);
  const mass=new Float64Array(hi+1),naive=new Map();for(let i=lo;i<=hi;i++)mass[i]=1;
  for(let i=hi;i>=lo;i--){if(F[i]>=lo)mass[F[i]]+=mass[i]}
  for(let i=lo;i<=hi;i++){
   let j=i;while(F[j]>=lo)j=F[j];
   if(F[j]>0)naive.set(j,(naive.get(j)||0)+1);
  }
  let J=0,JD=0,D=0,E=0,W=0,M=0,A=0;
  for(let i=lo;i<=hi;i++)if(F[i]>0&&F[i]<lo){
   let w=mass[i],b=6*i,h=H(b);assert(w===(naive.get(i)||0),"independent cut mass");
   J++;W+=w;E+=w*(w-1);M+=w*(h[0]+h[1]);A=Math.max(A,Math.log(b+1)/L);
   if(h[0]&&h[1]){JD++;D+=w;assert(q(b)<=(b+1)/Y,"marked edge cap")}
  }
  assert(M<=A*(W+D)+1e-8&&D*D<=JD*(E+W)+1e-8&&W*W<=J*(E+W)+1e-8,"cut energy");
  cases++;checks+=3;totalMarked+=D;totalCross+=W;totalPairs+=E;
 }
 assert(totalCross>0&&totalMarked>0&&totalPairs>0,"nonvacuous marked test");
 return {X,T,cases,checks,totalMarked,totalCross,totalPairs};
}
console.log(JSON.stringify({independentLocalCut:[independentMarkedCut(300000,24000),independentMarkedCut(1000000,900000)]},null,2));

// Executed in chat ECMAScript runtime, not Node/Lean:
/*
{
  "adaptive": [
    {
      "X": 300000,
      "v": 7,
      "z": 13,
      "V": 97,
      "K": 8,
      "P": 210,
      "seeds": 90,
      "cells": 59,
      "events": 225,
      "rep": 33,
      "nonincreasing": 87,
      "tail": 82,
      "full": 8,
      "compChecks": 315,
      "pinChecks": 225,
      "cellChecks": 59
    },
    {
      "X": 1000000,
      "v": 11,
      "z": 17,
      "V": 127,
      "K": 8,
      "P": 2310,
      "seeds": 224,
      "cells": 171,
      "events": 525,
      "rep": 54,
      "nonincreasing": 181,
      "tail": 212,
      "full": 12,
      "compChecks": 749,
      "pinChecks": 525,
      "cellChecks": 171
    },
    {
      "X": 3000000,
      "v": 13,
      "z": 19,
      "V": 181,
      "K": 8,
      "P": 30030,
      "seeds": 475,
      "cells": 387,
      "events": 1075,
      "rep": 107,
      "nonincreasing": 384,
      "tail": 451,
      "full": 24,
      "compChecks": 1550,
      "pinChecks": 1075,
      "cellChecks": 387
    }
  ],
  "cuts": [
    {
      "X": 30000,
      "N": 2501,
      "initial": 1.3757876062278593,
      "checks": 18,
      "capChecks": 2,
      "doubleSources": 2,
      "nonzero": 0,
      "rows": [
        {
          "t": 1470,
          "cross": 0,
          "J": 1,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 1476,
          "A": 0.7079058875099424
        },
        {
          "t": 2450,
          "cross": 0,
          "J": 3,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 2478,
          "A": 0.75813817264602
        },
        {
          "t": 1362,
          "cross": 0,
          "J": 1,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 1368,
          "A": 0.70054020646139
        },
        {
          "t": 3817,
          "cross": 0,
          "J": 0,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 0,
          "A": 0
        },
        {
          "t": 10701,
          "cross": 0,
          "J": 2,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 10722,
          "A": 0.9002026250104199
        },
        {
          "t": 27000,
          "cross": 0,
          "J": 4,
          "E": 0,
          "JD": 2,
          "D": 0,
          "M": 0,
          "maxSource": 27090,
          "A": 0.9901060936436893
        }
      ]
    },
    {
      "X": 300000,
      "N": 25001,
      "initial": 1.3136150217315452,
      "checks": 18,
      "capChecks": 3,
      "doubleSources": 3,
      "nonzero": 0,
      "rows": [
        {
          "t": 4648,
          "cross": 0,
          "J": 1,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 4662,
          "A": 0.6698163587839479
        },
        {
          "t": 7746,
          "cross": 0,
          "J": 1,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 7752,
          "A": 0.7101303044218589
        },
        {
          "t": 6824,
          "cross": 0,
          "J": 1,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 6888,
          "A": 0.7007615873840277
        },
        {
          "t": 24083,
          "cross": 0,
          "J": 5,
          "E": 0,
          "JD": 1,
          "D": 0,
          "M": 0,
          "maxSource": 24138,
          "A": 0.800186643842177
        },
        {
          "t": 84999,
          "cross": 0,
          "J": 5,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 85080,
          "A": 0.9000773136974469
        },
        {
          "t": 270000,
          "cross": 0,
          "J": 2,
          "E": 0,
          "JD": 2,
          "D": 0,
          "M": 0,
          "maxSource": 270120,
          "A": 0.9916812311117412
        }
      ]
    },
    {
      "X": 1000000,
      "N": 83334,
      "initial": 1.291368710562922,
      "checks": 18,
      "capChecks": 5,
      "doubleSources": 5,
      "nonzero": 0,
      "rows": [
        {
          "t": 8486,
          "cross": 0,
          "J": 2,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 8508,
          "A": 0.6549797539427973
        },
        {
          "t": 14143,
          "cross": 0,
          "J": 2,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 14172,
          "A": 0.6919102978540552
        },
        {
          "t": 15849,
          "cross": 0,
          "J": 2,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 15858,
          "A": 0.7000459665186418
        },
        {
          "t": 63096,
          "cross": 0,
          "J": 2,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 63108,
          "A": 0.8000152164287418
        },
        {
          "t": 251189,
          "cross": 0,
          "J": 1,
          "E": 0,
          "JD": 0,
          "D": 0,
          "M": 0,
          "maxSource": 251190,
          "A": 0.9000006791454416
        },
        {
          "t": 900000,
          "cross": 0,
          "J": 5,
          "E": 0,
          "JD": 5,
          "D": 0,
          "M": 0,
          "maxSource": 900102,
          "A": 0.9923820348643594
        }
      ]
    }
  ]
}
{
  "independentLocalCut": [
    {
      "X": 300000,
      "T": 24000,
      "cases": 100,
      "checks": 300,
      "totalMarked": 478,
      "totalCross": 4342,
      "totalPairs": 157222
    },
    {
      "X": 1000000,
      "T": 900000,
      "cases": 100,
      "checks": 300,
      "totalMarked": 3159,
      "totalCross": 3919,
      "totalPairs": 133660
    }
  ]
}
*/
