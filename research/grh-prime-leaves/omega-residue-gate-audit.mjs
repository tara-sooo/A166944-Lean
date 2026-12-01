// Finite audit: Omega residue gates, cofactor cut bounds and oriented pin avoidance.
// Node >=18. No asymptotic or conjectural assertion is tested.
const ok=(x,m)=>{if(!x)throw Error(m)};
const d=q=>q%6===1?q-1:q+1;
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return Math.abs(a)};
const mod=(a,b)=>(a%b+b)%b;
function run(X){
 const top=2*X+2,sp=new Int32Array(top+1),om=new Uint8Array(top+1),lp=new Int32Array(top+1),ps=[];
 for(let p=2;p<=top;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=top)for(let j=p*p;j<=top;j+=p)sp[j]||=p}
 for(let n=2;n<=top;n++){let a=n/sp[n];om[n]=om[a]+1;lp[n]=Math.max(sp[n],lp[a])}
 const q=b=>Math.min(sp[b-1],sp[b+1]),Y=Math.sqrt(2*X+1),mods=[2,3,4,5],T=Math.floor(Y*20),K=Math.ceil((3*T+1)/Y);
 let gateTests=0,rootGates=0,markedTests=0,doubleTests=0;
 const T2=Math.floor(Math.min(Y*400,X/2)),K2=Math.ceil((3*T2+1)/Y),broad=mods.map(r=>({r,m:4*r,composite:0,double:0,maxQ:0}));
 let ieChecks=0,ieTerms=0;
 for(let n=X;n<X+5000;n++)for(let alpha of [.26,.4,.51]){
  let a=n,large=[],v=X**alpha;
  while(a>1){let p=sp[a];if(p>v)large.push(p);while(a%p===0)a/=p}
  let sum=0;for(let mask=0;mask<2**large.length;mask++){
   let k=0,d=1;for(let i=0;i<large.length;i++)if(mask>>i&1){k++;d*=large[i]}
   ok(n%d===0&&om[n]===om[d]+om[n/d],"multiplicative divisor decomposition");sum+=(-1)**k;ieTerms++;
  }
  ok(sum===Number(lp[n]<=v),"largest-factor inclusion-exclusion");ieChecks++;
 }
 const caps=mods.map(m=>({m,composite:0,double:0,compositeLength:0,doubleLength:0,maxCompositeQ:0,maxDoubleQ:0}));
 for(let b=6;b<=2*X;b+=6){
  let p=q(b),twin=p===b-1;
  if(b>=T2&&b<=3*T2&&!twin){
   let marked=[-1,1].filter(e=>lp[b+e]>Y);
   for(let a of broad){let allowed=e=>om[b+e]%a.m<2||om[b+e]%a.m>a.r;
    let comp=marked.filter(e=>allowed(e)&&sp[b+e]!==b+e);
    for(let e of comp){let c=(b+e)/lp[b+e];ok(om[c]>=a.r&&BigInt(p)**BigInt(a.r)<=BigInt(c)&&c<=K2,"broad cofactor gate");a.composite++;a.maxQ=Math.max(a.maxQ,p)}
    if(marked.length===2&&allowed(-1)&&allowed(1)){ok(comp.length>0&&BigInt(p)**BigInt(a.r)<=BigInt(K2),"broad double");a.double++}
   }
  }
  for(let m of mods){
   gateTests++;
   if(om[b-1]%m===1&&om[b+1]%m===1&&BigInt(p)**BigInt(m+1)>BigInt(b+1)){ok(twin,"exact twin gate");rootGates++}
   if(b<T||b>3*T||twin)continue;
   let a=caps[mods.indexOf(m)],marked=[-1,1].filter(e=>lp[b+e]>Y),comp=marked.filter(e=>sp[b+e]!==b+e&&om[b+e]%m===1);
   for(let e of comp){let c=(b+e)/lp[b+e];ok(c>1&&om[c]%m===0&&om[c]>=m&&BigInt(p)**BigInt(m)<=BigInt(c)&&c<=K,"cofactor gate");markedTests++}
   if(comp.length){a.composite++;a.compositeLength+=d(p);a.maxCompositeQ=Math.max(a.maxCompositeQ,p)}
   if(marked.length===2&&om[b-1]%m===1&&om[b+1]%m===1){ok(comp.length>0&&BigInt(p)**BigInt(m)<=BigInt(K),"double gate");a.double++;a.doubleLength+=d(p);a.maxDoubleQ=Math.max(a.maxDoubleQ,p);doubleTests++}
  }
 }
 // Fixed raw history, all labels <=19; congruence reconstruction including repeated pins.
 const V=19,P=ps.filter(p=>p<=V).reduce((a,b)=>a*b,1);
 const origins=[],cells=new Map();
 let steps=0,repeat=0,translated=0,distinctOffsets=0,shiftTests=0,avoidedPins=0;
 for(let b=Math.ceil(1.5*X/6)*6;b<=2*X;b+=6)if(b%30===12){
  let s=b,word=[],seen=new Set(),offsets=new Set(),forms=[];
  for(let j=0;j<5;j++){
   let p=q(s);if(p>V||d(p)>=s)break;
   let e=(s-1)%p===0?-1:1;ok((s+e)%p===0,"pin");
   let shift=b-s;for(let a of [-1,1]){ok(!offsets.has(-shift+a),"distinct offsets");offsets.add(-shift+a);forms.push(om[s+a]%2);distinctOffsets++}
   if(seen.has(p))repeat++;seen.add(p);word.push({p,e,shift});
   for(let h of [0,P,-P]){
    let n=b+h-shift;
    let least=ps.find(r=>r<=V&&(mod(n-1,r)===0||mod(n+1,r)===0));
    ok(least===p&&mod(n+e,p)===0,"periodic history");translated++;
   }
   s-=d(p);steps++;
  }
  if(word.length!==5)continue;
  let key=word.map(w=>w.p+":"+w.e).join(",");let c=cells.get(key)||{n:0,both:0,sides:0};c.n++;for(let j=0;j<5;j++){c.both+=forms[2*j]===1&&forms[2*j+1]===1;c.sides+=forms[2*j]+forms[2*j+1]}cells.set(key,c);
  if(origins.length<150)origins.push({b,word});
 }
 for(let {b,word} of origins){
  let support=[...new Set(word.map(w=>w.p).filter(p=>p>5))],Q=support.reduce((a,p)=>a*p,1);
  for(let start of [17,93,301,1007]){
   let a=start;while(gcd(a,Q)!==1)a++;
   for(let w of word)if(w.p>5){ok(mod(b+30*a-w.shift+w.e,w.p)!==0,"oriented pin avoided");avoidedPins++}
   shiftTests++;
  }
 }
 let full=[...cells.values()].reduce((a,c)=>({n:a.n+c.n,both:a.both+c.both,sides:a.sides+c.sides}),{n:0,both:0,sides:0});
 return {X,Y,T,K,T2,K2,broad,ieChecks,ieTerms,gateTests,rootGates,markedTests,doubleTests,caps,steps,repeat,translated,distinctOffsets,cells:cells.size,full,shiftTests,avoidedPins};
}
console.log(JSON.stringify([run(300000),run(1000000),run(3000000)],null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
[
  {
    "X": 300000,
    "Y": 774.5973147384387,
    "T": 15491,
    "K": 60,
    "T2": 150000,
    "K2": 581,
    "broad": [
      {
        "r": 2,
        "m": 8,
        "composite": 13684,
        "double": 4471,
        "maxQ": 23
      },
      {
        "r": 3,
        "m": 12,
        "composite": 1117,
        "double": 339,
        "maxQ": 7
      },
      {
        "r": 4,
        "m": 16,
        "composite": 0,
        "double": 0,
        "maxQ": 0
      },
      {
        "r": 5,
        "m": 20,
        "composite": 0,
        "double": 0,
        "maxQ": 0
      }
    ],
    "ieChecks": 15000,
    "ieTerms": 32201,
    "gateTests": 400000,
    "rootGates": 21320,
    "markedTests": 259,
    "doubleTests": 93,
    "caps": [
      {
        "m": 2,
        "composite": 257,
        "double": 93,
        "compositeLength": 1542,
        "doubleLength": 558,
        "maxCompositeQ": 7,
        "maxDoubleQ": 7
      },
      {
        "m": 3,
        "composite": 0,
        "double": 0,
        "compositeLength": 0,
        "doubleLength": 0,
        "maxCompositeQ": 0,
        "maxDoubleQ": 0
      },
      {
        "m": 4,
        "composite": 0,
        "double": 0,
        "compositeLength": 0,
        "doubleLength": 0,
        "maxCompositeQ": 0,
        "maxDoubleQ": 0
      },
      {
        "m": 5,
        "composite": 0,
        "double": 0,
        "compositeLength": 0,
        "doubleLength": 0,
        "maxCompositeQ": 0,
        "maxDoubleQ": 0
      }
    ],
    "steps": 9373,
    "repeat": 2104,
    "translated": 28119,
    "distinctOffsets": 18746,
    "cells": 143,
    "full": {
      "n": 686,
      "both": 820,
      "sides": 3385
    },
    "shiftTests": 600,
    "avoidedPins": 1972
  },
  {
    "X": 1000000,
    "Y": 1414.2139159264414,
    "T": 28284,
    "K": 61,
    "T2": 500000,
    "K2": 1061,
    "broad": [
      {
        "r": 2,
        "m": 8,
        "composite": 54279,
        "double": 17225,
        "maxQ": 31
      },
      {
        "r": 3,
        "m": 12,
        "composite": 5910,
        "double": 1725,
        "maxQ": 7
      },
      {
        "r": 4,
        "m": 16,
        "composite": 178,
        "double": 38,
        "maxQ": 5
      },
      {
        "r": 5,
        "m": 20,
        "composite": 0,
        "double": 0,
        "maxQ": 0
      }
    ],
    "ieChecks": 15000,
    "ieTerms": 32397,
    "gateTests": 1333332,
    "rootGates": 59480,
    "markedTests": 457,
    "doubleTests": 145,
    "caps": [
      {
        "m": 2,
        "composite": 455,
        "double": 145,
        "compositeLength": 2730,
        "doubleLength": 870,
        "maxCompositeQ": 7,
        "maxDoubleQ": 7
      },
      {
        "m": 3,
        "composite": 0,
        "double": 0,
        "compositeLength": 0,
        "doubleLength": 0,
        "maxCompositeQ": 0,
        "maxDoubleQ": 0
      },
      {
        "m": 4,
        "composite": 0,
        "double": 0,
        "compositeLength": 0,
        "doubleLength": 0,
        "maxCompositeQ": 0,
        "maxDoubleQ": 0
      },
      {
        "m": 5,
        "composite": 0,
        "double": 0,
        "compositeLength": 0,
        "doubleLength": 0,
        "maxCompositeQ": 0,
        "maxDoubleQ": 0
      }
    ],
    "steps": 31213,
    "repeat": 7006,
    "translated": 93639,
    "distinctOffsets": 62426,
    "cells": 265,
    "full": {
      "n": 2282,
      "both": 2787,
      "sides": 11242
    },
    "shiftTests": 600,
    "avoidedPins": 1960
  },
  {
    "X": 3000000,
    "Y": 2449.489946907315,
    "T": 48989,
    "K": 60,
    "T2": 979795,
    "K2": 1200,
    "broad": [
      {
        "r": 2,
        "m": 8,
        "composite": 103405,
        "double": 31306,
        "maxQ": 31
      },
      {
        "r": 3,
        "m": 12,
        "composite": 11705,
        "double": 3175,
        "maxQ": 7
      },
      {
        "r": 4,
        "m": 16,
        "composite": 382,
        "double": 89,
        "maxQ": 5
      },
      {
        "r": 5,
        "m": 20,
        "composite": 0,
        "double": 0,
        "maxQ": 0
      }
    ],
    "ieChecks": 15000,
    "ieTerms": 32094,
    "gateTests": 4000000,
    "rootGates": 151660,
    "markedTests": 712,
    "doubleTests": 255,
    "caps": [
      {
        "m": 2,
        "composite": 710,
        "double": 255,
        "compositeLength": 4260,
        "doubleLength": 1530,
        "maxCompositeQ": 7,
        "maxDoubleQ": 7
      },
      {
        "m": 3,
        "composite": 0,
        "double": 0,
        "compositeLength": 0,
        "doubleLength": 0,
        "maxCompositeQ": 0,
        "maxDoubleQ": 0
      },
      {
        "m": 4,
        "composite": 0,
        "double": 0,
        "compositeLength": 0,
        "doubleLength": 0,
        "maxCompositeQ": 0,
        "maxDoubleQ": 0
      },
      {
        "m": 5,
        "composite": 0,
        "double": 0,
        "compositeLength": 0,
        "doubleLength": 0,
        "maxCompositeQ": 0,
        "maxDoubleQ": 0
      }
    ],
    "steps": 93642,
    "repeat": 20999,
    "translated": 280926,
    "distinctOffsets": 187284,
    "cells": 352,
    "full": {
      "n": 6850,
      "both": 8484,
      "sides": 34139
    },
    "shiftTests": 600,
    "avoidedPins": 1972
  }
]
*/
