// Finite audit of multiplicative sign filtering and separated-scale valuation laws.
// Node >=18: node research/grh-prime-leaves/multiplicative-lift-phase-audit.mjs
// Finite arithmetic only, not verification of GRH, Elliott or circle-method asymptotics.
const ok=(a,m)=>{if(!a)throw Error(m)};
const near=(a,b,m)=>ok(Math.abs(a-b)<=1e-9*(1+Math.abs(a)+Math.abs(b)),m);
const mod=(a,m)=>(a%m+m)%m;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(a,m){if(m===1)return 0;let r=m,s=mod(a,m),u=0,v=1;while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}ok(r===1,"inverse");return mod(u,m)}
function sieve(N){
 const sp=new Int32Array(N+1),om=new Uint8Array(N+1),ps=[];
 for(let p=2;p<=N;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=N)for(let n=p*p;n<=N;n+=p)sp[n]||=p}
 for(let n=2;n<=N;n++)om[n]=om[n/sp[n]]+1;
 return {ps,sp,om,prime:n=>n>=2&&sp[n]===n};
}
const square=n=>Math.floor(Math.sqrt(n))**2===n;
const parity=n=>{let s=0;while(n){s^=1;n&=n-1}return s};
function run(X,P,D){
 const N=2*X+2,{sp,om,prime}=sieve(N),z=X**.4;
 ok(P.every(p=>p<z)&&X/D>z,"finite gate parameters");
 const labels=new Int32Array(N-X+1),mask=new Uint16Array(labels.length),gate=new Uint8Array(labels.length);
 let gateTests=0,ordinaryGate=0,heavy=0;
 // Independent multiplicative prime definitions, evaluated on all n.
 for(let n=X;n<=2*X;n++){
  let c=n,d=1,k=0;
  P.forEach((p,i)=>{while(c%p===0){c/=p;d*=p;k^=1<<i}});
  let rough=c===1||sp[c]>z,g1=Number(rough),g2=g1*(-1)**om[c];
  // Complete multiplicative reconstruction by prime-by-prime decomposition.
  let a=n,u=1,v=1,bit=0;
  while(a>1){let p=sp[a],j=P.indexOf(p);a/=p;if(j>=0){bit^=1<<j}else if(p<=z){u=0;v=0}else{v=-v}}
  ok(k===bit&&g1===u&&g2===v,"prime-value product");
  let B=(g1-g2)/2;
  ok(B===Number(prime(c)&&c>z),"rough parity exact core gate");gateTests++;
  if(B){ordinaryGate++;if(d>D)heavy++}
  if(B&&d<=D){labels[n-X]=d;mask[n-X]=k;gate[n-X]=1;ok(prime(c)&&c>X/D-1,"supported core")}
 }
 let pairs=0,diag=0,off=0,pin=0,squareOff=0,squarePin=0,exactSigns=0,identityChecks=0,phaseGateChecks=0;
 let totals=[];
 for(let p of P){
  const a=Array(2**P.length).fill(0),f=Array(a.length).fill(0),s=Array(a.length).fill(0);
  let exactPin=0,exactOff=0,falsePin=0,falseOff=0,pp=0;
  for(let n=X;n+2*p<=2*X;n++){
   let i=n-X,j=i+2*p;if(!gate[i]||!gate[j])continue;
   pairs++;let d=labels[i],e=labels[j],g=gcd(d,e),isPin=n%p===0,k=mask[i]^mask[j];
   ok(g===(isPin?p:1),"common P-part gcd");
   ok((k===0)===(square(d/g)&&square(e/g)),"square-ratio identity");
   if(d===e){diag++;ok(d===g,"exact matched label");ok(prime(n/g)&&prime((n+2*p)/g),"genuine core pair");if(isPin){exactPin++;pin++}else{exactOff++;off++}}
   else if(k===0){if(isPin){falsePin++;squarePin++}else{falseOff++;squareOff++}}
   a[k]+=Number(isPin)*p-1;
   f[k]+=Number(isPin);
   s[k]+=Number(!isPin);pp++;
  }
  let m=a.length,avg=0,avgP=0,avgF=0;
  for(let color=0;color<m;color++){
   let v=0,w=0,t=0;
   for(let k=0;k<m;k++){let sig=parity(k&color)?-1:1;v+=sig*a[k];w+=sig*f[k];t+=sig*s[k]}
   avg+=v;avgP+=w;avgF+=t;exactSigns++;
   // Explicit real two-mode formula on sampled supported/unsupported sites.
   for(let n=X;n<=Math.min(2*X,X+500);n++){
    let c=n,d=1,bits=0;
    P.forEach((p,i)=>{while(c%p===0){c/=p;d*=p;bits^=1<<i}});
    let sg=parity(bits&color)?-1:1;
    let rough=c===1||sp[c]>z,plus=sg*Number(rough),minus=plus*(-1)**om[c];
    ok((plus-minus)/2===sg*Number(prime(c)&&c>z),"signed two-mode gate");phaseGateChecks++;
   }
  }
  ok(avg===m*((p-1)*(exactPin+falsePin)-(exactOff+falseOff)),"averaged centered sign filter");
  ok(avgP===m*(exactPin+falsePin)&&avgF===m*(exactOff+falseOff),"pin/offpin sign extraction");
  let directPin=0,directOff=0;
  for(let n=X;n+2*p<=2*X;n++){if(prime(n)&&prime(n+2*p))directOff++;if(n%p===0&&p<=D&&prime(n/p)&&prime(n/p+2)&&n/p>z)directPin++}
  ok(directPin===exactPin&&directOff===exactOff,"direct genuine diagonal");
  identityChecks++;
  totals.push({p,supportedPairs:pp,exactPin,exactOff,falsePin,falseOff,centeredNumerator:avg/m});
 }
 return {X,P,D,z,gateTests,ordinaryGate,heavy,pairs,diag,pin,off,squarePin,squareOff,exactSigns,identityChecks,phaseGateChecks,totals};
}
// Exact p-adic distribution for valuations of n,n+2u p at a low prime r.
// Last bin records valuation >=K. Model probabilities are represented by integer counts.
function valuation(){
 let cells=0,marginals=0,normalizations=0;
 for(let r of [3,5,7,11,13])for(let t=0;t<=3;t++){
  const K=4,M=r**K,h=2*r**t*17;
  const val=n=>{let j=0;n=mod(n,M);while(j<K&&n%r===0){n/=r;j++}return j};
  let C=Array.from({length:K+1},()=>Array(K+1).fill(0));
  for(let n=0;n<M;n++)C[val(n)][val(n+h)]++;
  for(let i=0;i<=K;i++)for(let j=0;j<=K;j++){
   let expected=0;
   if(i===j&&i<t)expected=(r-1)*r**(K-i-1);
   else if(i===j&&i===t)expected=(r-2)*r**(K-t-1);
   else if(Math.min(i,j)===t&&Math.max(i,j)>t){let k=Math.max(i,j);expected=k===K?1:(r-1)*r**(K-k-1)}
   ok(C[i][j]===expected,"local valuation count");cells++;
  }
  for(let i=0;i<=K;i++){
   let ex=i===K?1:(r-1)*r**(K-i-1);
   ok(C[i].reduce((s,v)=>s+v,0)===ex&&C.reduce((s,row)=>s+row[i],0)===ex,"geometric marginals");marginals+=2;
  }
  ok(C.flat().reduce((s,v)=>s+v,0)===M,"local normalization");normalizations++;
 }
 return {cells,marginals,normalizations};
}
// Finite cofactor matrix: reconstruct separately by CRT and prime tests.
// For every positive entry check gcd and reduced-coefficient compatibility.
function separated(X,P,H,umults,D){
 const {ps,prime}=sieve(2*X+2),shifts=ps.filter(p=>p>H&&p<=2*H);
 let labs=[];
 function gen(i,d){if(i===P.length){labs.push(d);return}while(d<=D){gen(i+1,d);d*=P[i]}}
 gen(0,1);labs.sort((a,b)=>a-b);
 const label=new Int32Array(X+1);
 for(let d of labs)for(let q of ps){
  if(q<=Math.max(...P)||d*q<X)continue;
  if(d*q>2*X)break;
  ok(label[d*q-X]===0,"unique two-scale lift");label[d*q-X]=d;
 }
 let rowChecks=0,pairChecks=0,invalid=0,positive=0,weightSum=0,crtTotal=0,diagonal=0;
 for(let u of umults)for(let p of shifts){
  let h=2*u*p;if(h>X)continue;
  const obs=new Map();
  for(let n=X;n+h<=2*X;n++){
   let d=label[n-X],e=label[n+h-X];if(!d||!e)continue;
   let key=d+":"+e;obs.set(key,(obs.get(key)||0)+1);pairChecks++;
   if(d===e)diagonal++;
  }
  for(let d of labs)for(let e of labs){
   let g=gcd(d,e),d1=d/g,e1=e/g,count=0;
   if(u%g===0&&gcd(u/g,d1*e1)===1){
    let h1=h/g,modulus=d*e1;
    let residue=d*mod(-h1*inv(d1,e1),e1);
    for(let n=residue+Math.ceil((X-residue)/modulus)*modulus;n+h<=2*X;n+=modulus){
     let q=n/d,r=(n+h)/e;
     if(prime(q)&&prime(r)&&q>Math.max(...P)&&r>Math.max(...P))count++;
    }
   }else invalid++;
   ok(count===(obs.get(d+":"+e)||0),"separated CRT pair reconstruction");rowChecks++;crtTotal+=count;if(count)positive++;
  }
  weightSum+=[...obs.values()].reduce((s,v)=>s+v,0)/p;
 }
 ok(crtTotal===pairChecks,"total CRT count");
 return {X,P,H,shifts,umults,D,labels:labs.length,rowChecks,pairChecks,invalid,positive,weightSum,diagonal};
}
// General prime-order signed color filter: exact integer numerator over all prime colors.
function colorFilter(){
 let checks=0,examples=0;
 for(let J of [2,3,5]){
  const vectors=[];
  for(let k=0;k<216;k++){let t=k,v=[];for(let i=0;i<3;i++){v.push(t%6);t=Math.floor(t/6)}vectors.push(v)}
  for(let i=0;i<vectors.length;i++)for(let j=0;j<vectors.length;j+=7){
   let a=vectors[i],b=vectors[j],sum=0;
   for(let k=0;k<J**3;k++){let t=k,c=0;for(let i=0;i<3;i++){c+=(a[i]-b[i])*(t%J);t=Math.floor(t/J)}sum+=J*Number(mod(c,J)===0)-1;checks++}
   ok(sum===(J-1)*J**3*Number(a.every((x,i)=>mod(x-b[i],J)===0)),"prime-order character extraction");examples++;
  }
 }
 return {checks,examples};
}
// Local singular-series factors from exact triples of nonzero residues.
function localSingular(){
 let cases=0,zeros=0;
 for(let r of [2,3,5,7,11,13,17,19]){
  for(let a=0;a<r;a++)for(let b=0;b<r;b++)for(let u=0;u<r;u++){
   let z=Number(a===0)+Number(b===0)+Number(u===0);
   if(z===3)continue;
   // Count a*x-b*y+u*v=0, x,y,v nonzero; iterate two free variables.
   let coeff=[a,mod(-b,r),u],k=coeff.findIndex(x=>x!==0),rest=[0,1,2].filter(i=>i!==k),count=0;
   let i0=inv(coeff[k],r);
   for(let x=1;x<r;x++)for(let y=1;y<r;y++)if(mod((-coeff[rest[0]]*x-coeff[rest[1]]*y)*i0,r)!==0)count++;
   let expected=z===0?(r-1)*(r-2):z===1?(r-1)**2:0;
   ok(count===expected,"local three-prime factor");cases++;if(!count)zeros++;
  }
 }
 return {cases,zeros};
}
console.log(JSON.stringify({colorFilter:colorFilter(),localSingular:localSingular(),runs:[run(200000,[5,7,11,13],1000),run(600000,[7,11,13,17,19],2000),run(1200000,[11,13,17,19,23],3000)],valuation:valuation(),separated:separated(120000,[5,7,11],101,[1,5,25,35],150)},null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
{
  "colorFilter": {
    "checks": 1071360,
    "examples": 20088
  },
  "localSingular": {
    "cases": 15795,
    "zeros": 208
  },
  "runs": [
    {
      "X": 200000,
      "P": [
        5,
        7,
        11,
        13
      ],
      "D": 1000,
      "z": 131.95079107728947,
      "gateTests": 200001,
      "ordinaryGate": 30868,
      "heavy": 260,
      "pairs": 27679,
      "diag": 9070,
      "pin": 1172,
      "off": 7898,
      "squarePin": 332,
      "squareOff": 1609,
      "exactSigns": 64,
      "identityChecks": 4,
      "phaseGateChecks": 32064,
      "totals": [
        {
          "p": 5,
          "supportedPairs": 6935,
          "exactPin": 416,
          "exactOff": 2201,
          "falsePin": 138,
          "falseOff": 276,
          "centeredNumerator": -261
        },
        {
          "p": 7,
          "supportedPairs": 6906,
          "exactPin": 325,
          "exactOff": 1991,
          "falsePin": 88,
          "falseOff": 415,
          "centeredNumerator": 72
        },
        {
          "p": 11,
          "supportedPairs": 6917,
          "exactPin": 233,
          "exactOff": 1863,
          "falsePin": 57,
          "falseOff": 453,
          "centeredNumerator": 584
        },
        {
          "p": 13,
          "supportedPairs": 6921,
          "exactPin": 198,
          "exactOff": 1843,
          "falsePin": 49,
          "falseOff": 465,
          "centeredNumerator": 656
        }
      ]
    },
    {
      "X": 600000,
      "P": [
        7,
        11,
        13,
        17,
        19
      ],
      "D": 2000,
      "z": 204.767251107922,
      "gateTests": 600001,
      "ordinaryGate": 75547,
      "heavy": 590,
      "pairs": 65223,
      "diag": 25880,
      "pin": 2582,
      "off": 23298,
      "squarePin": 293,
      "squareOff": 2680,
      "exactSigns": 160,
      "identityChecks": 5,
      "phaseGateChecks": 80160,
      "totals": [
        {
          "p": 7,
          "supportedPairs": 13063,
          "exactPin": 820,
          "exactOff": 5024,
          "falsePin": 114,
          "falseOff": 366,
          "centeredNumerator": 214
        },
        {
          "p": 11,
          "supportedPairs": 13097,
          "exactPin": 557,
          "exactOff": 4704,
          "falsePin": 77,
          "falseOff": 577,
          "centeredNumerator": 1059
        },
        {
          "p": 13,
          "supportedPairs": 13018,
          "exactPin": 484,
          "exactOff": 4563,
          "falsePin": 52,
          "falseOff": 572,
          "centeredNumerator": 1297
        },
        {
          "p": 17,
          "supportedPairs": 12993,
          "exactPin": 372,
          "exactOff": 4523,
          "falsePin": 24,
          "falseOff": 569,
          "centeredNumerator": 1244
        },
        {
          "p": 19,
          "supportedPairs": 13052,
          "exactPin": 349,
          "exactOff": 4484,
          "falsePin": 26,
          "falseOff": 596,
          "centeredNumerator": 1670
        }
      ]
    },
    {
      "X": 1200000,
      "P": [
        11,
        13,
        17,
        19,
        23
      ],
      "D": 3000,
      "z": 270.1920077041228,
      "gateTests": 1200001,
      "ordinaryGate": 126498,
      "heavy": 758,
      "pairs": 89392,
      "diag": 44741,
      "pin": 3779,
      "off": 40962,
      "squarePin": 203,
      "squareOff": 2548,
      "exactSigns": 160,
      "identityChecks": 5,
      "phaseGateChecks": 80160,
      "totals": [
        {
          "p": 11,
          "supportedPairs": 17849,
          "exactPin": 1004,
          "exactOff": 8411,
          "falsePin": 62,
          "falseOff": 425,
          "centeredNumerator": 1824
        },
        {
          "p": 13,
          "supportedPairs": 17971,
          "exactPin": 888,
          "exactOff": 8365,
          "falsePin": 52,
          "falseOff": 471,
          "centeredNumerator": 2444
        },
        {
          "p": 17,
          "supportedPairs": 17925,
          "exactPin": 704,
          "exactOff": 8123,
          "falsePin": 46,
          "falseOff": 533,
          "centeredNumerator": 3344
        },
        {
          "p": 19,
          "supportedPairs": 17805,
          "exactPin": 646,
          "exactOff": 8079,
          "falsePin": 22,
          "falseOff": 564,
          "centeredNumerator": 3381
        },
        {
          "p": 23,
          "supportedPairs": 17842,
          "exactPin": 537,
          "exactOff": 7984,
          "falsePin": 21,
          "falseOff": 555,
          "centeredNumerator": 3737
        }
      ]
    }
  ],
  "valuation": {
    "cells": 500,
    "marginals": 200,
    "normalizations": 20
  },
  "separated": {
    "X": 120000,
    "P": [
      5,
      7,
      11
    ],
    "H": 101,
    "shifts": [
      103,
      107,
      109,
      113,
      127,
      131,
      137,
      139,
      149,
      151,
      157,
      163,
      167,
      173,
      179,
      181,
      191,
      193,
      197,
      199
    ],
    "umults": [
      1,
      5,
      25,
      35
    ],
    "D": 150,
    "labels": 11,
    "rowChecks": 9680,
    "pairChecks": 271494,
    "invalid": 6520,
    "positive": 2995,
    "weightSum": 1854.7233633738151,
    "diagonal": 136686
  }
}
*/
