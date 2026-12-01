// Finite arithmetic checks of modular-hyperbola top-parent sieve.
// Run: node research/grh-prime-leaves/top-parent-hyperbola-audit.mjs
// No numerical proof of a sieve asymptotic or twin infinitude.
const ok=(x,m)=>{if(!x)throw Error(m)};
const mod=(x,p)=>(x%p+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function inv(a,p){let r=p,s=mod(a,p),u=0,v=1;while(s){let k=Math.floor(r/s);[r,s]=[s,r-k*s];[u,v]=[v,u-k*v]}ok(r===1,"inverse");return mod(u,p)}
const bad5=(x,y,A,s,t,p)=>[x,y+1,x*y+A,x*y+A+s,x*y+x+t].some(n=>mod(n,p)===0);
const bad6=(x,y,k,s,t,p)=>[x,y,k*x+1,k*y+1,k*x*y+x+s,k*x*y+y+t].some(n=>mod(n,p)===0);
function local(){
 let cases5=0,cases6=0,maxLoss5=0,maxLoss6=0;
 for(let p of [13,17,19,23,29,31,37,41,43])for(let s of [-2,2])for(let t of [-2,2]){
  for(let A=0;A<p;A++){
   let count=0,formula=p;
   for(let x=0;x<p;x++)for(let y=0;y<p;y++)count+=Number(bad5(x,y,A,s,t,p));
   for(let x=1;x<p;x++)formula+=new Set([-1,-A*inv(x,p),-(A+s)*inv(x,p),-1-t*inv(x,p)].map(v=>mod(v,p))).size;
   ok(count===formula&&count>=5*p-8&&count<=5*p-4,"five curves exact and uniform");cases5++;maxLoss5=Math.max(maxLoss5,5*p-count);
  }
  for(let k=1;k<p;k++){
   let count=0;for(let x=0;x<p;x++)for(let y=0;y<p;y++)count+=Number(bad6(x,y,k,s,t,p));
   ok(count<=6*p&&count>=6*p-20,"six curves uniform");cases6++;maxLoss6=Math.max(maxLoss6,6*p-count);
  }
 }
 return {cases5,cases6,maxLoss5,maxLoss6};
}
function rectangles(){
 let cells=0,fourierChecks=0,moduli=0,largestNormalizedError=0;
 for(let p of [17,29,43,61])for(let Delta of [-6,2,12])for(let d of [1,5,7,35]){
  if(gcd(d,p)>1)continue;
  let X=[p-3,3*p+9],Y=[2,2*p+13];
  let counts=Array.from({length:d},()=>new Int32Array(d)),sum=0;
  for(let x=X[0];x<=X[1];x++)for(let y=Y[0];y<=Y[1];y++)if(mod(x*y+Delta,p)===0){counts[mod(x,d)][mod(y,d)]++;sum++}
  let rebuild=0,localBad=0,actualBad=0;
  for(let a=0;a<d;a++)for(let b=0;b<d;b++){
   let x0=X[0]+mod(a-X[0],d),y0=Y[0]+mod(b-Y[0],d),M=0,N=0,c=0;
   for(let x=x0;x<=X[1];x+=d){M++;if(mod(x,p)!==0){let target=mod(-Delta*inv(x,p),p),yfirst=y0+d*mod((target-y0)*inv(d,p),p);if(yfirst<=Y[1])c+=1+Math.floor((Y[1]-yfirst)/(d*p));}}
   for(let y=y0;y<=Y[1];y+=d)N++;
   ok(c===counts[a][b],"AP hyperbola reconstruction");rebuild+=c;cells++;
   let err=Math.abs(c-(p-1)*M*N/(p*p));largestNormalizedError=Math.max(largestNormalizedError,err/(Math.sqrt(p)*Math.log(p)**2));
   if(d>1&&[5,7].filter(s=>d%s===0).every(s=>bad5(a,b,Delta+p,2,-2,s))){localBad++;actualBad+=c;}
  }
  ok(rebuild===sum,"residue partition");moduli++;
  if(d===1){
   // Full finite Fourier identity including the zero term.
   let R=0,I=0;
   let C=Array.from({length:p},(_,k)=>{let re=0,im=0;for(let x=X[0];x<=X[1];x++){let a=-2*Math.PI*k*mod(x,p)/p;re+=Math.cos(a);im+=Math.sin(a)}return [re,im]});
   let E=Array.from({length:p},(_,k)=>{let re=0,im=0;for(let y=Y[0];y<=Y[1];y++){let a=-2*Math.PI*k*mod(y,p)/p;re+=Math.cos(a);im+=Math.sin(a)}return [re,im]});
   for(let h=0;h<p;h++)for(let k=0;k<p;k++){
    let r=0,i=0;for(let u=1;u<p;u++){let a=2*Math.PI*mod(h*u-k*Delta*inv(u,p),p)/p;r+=Math.cos(a);i+=Math.sin(a)}
    let [a,b]=C[h],[c,e]=E[k],f=a*c-b*e,g=a*e+b*c;R+=(f*r-g*i)/(p*p);I+=(f*i+g*r)/(p*p);
   }
   ok(Math.abs(R-sum)<1e-7&&Math.abs(I)<1e-7,"hyperbola Fourier identity");fourierChecks++;
  }
 }
 return {cells,moduli,fourierChecks,largestNormalizedError};
}
function graph(X){
 const lim=2*X+4,spf=new Int32Array(lim+1),stop=new Int32Array(lim+1);
 for(let p=2;p<=lim;p++)if(!spf[p]){spf[p]=p;if(p*p<=lim)for(let j=p*p;j<=lim;j+=p)spf[j]||=p;}
 const q=b=>Math.min(spf[b-1],spf[b+1]),len=p=>p%6===1?p-1:p+1,prime=n=>n>1&&spf[n]===n;
 for(let b=6;b<=2*X;b+=6){let p=q(b);stop[b]=p>7?b:stop[b-len(p)];}
 let top=new Map(),edges=0,pairs=0,zero=0,nonzero=0,local5=0,local6=0;
 const cutoff=Math.pow(2*X+1,1/3);
 for(let A=Math.ceil(X/6)*6;A<=2*X;A+=6){
  let p=q(A);if(p===A-1||p<=cutoff)continue;
  let B=stop[A-len(p)],t=A-len(p)-B;
  let sig=mod(A-1,p)===0?-1:1,c=len(p)-p+sig,m=(B+t+c)/p;
  ok(Number.isInteger(m)&&m>0&&p*(m+1)===A+sig&&prime(m+1),"actual pinned semiprime");
  if(!top.has(B))top.set(B,[]);
  top.get(B).push({p,m,t,c,opp:-2*sig,A});edges++;
 }
 for(let [B,es] of top)for(let j=0;j<es.length;j++)for(let i=0;i<j;i++){
  let a=es[i],b=es[j],p=a.p,x=b.p,y=b.m,Delta=a.t+a.c-b.t-b.c,A=Delta+p,s=a.opp,t=b.opp;
  ok(p!==x&&p*a.m-x*y===Delta,"determinant");
  ok(x*y+A===p*(a.m+1)&&x*y+A+s===a.A+a.opp/2&&x*y+x+t===b.A+b.opp/2,"opposite forms");
  pairs++;
  if(Delta!==0){
   nonzero++;ok(mod(x*y+Delta,p)===0&&mod(y,p)===mod(-Delta*inv(x,p),p),"nonzero hyperbola");
   for(let r of [13,17,19,23,29,31])if(r<Math.min(p,x)){ok(!bad5(x,y,A,s,t,r),"actual five-form survival");local5++;}
  }else{
   zero++;let k=(B+a.t+a.c)/(p*x);
   ok(a.t===b.t&&a.c===b.c&&Number.isInteger(k)&&k>0&&a.m===k*x&&b.m===k*p,"zero determinant channel");
   for(let r of [13,17,19,23,29,31])if(r<Math.min(p,x)){ok(!bad6(p,x,k,s,t,r),"actual six-form survival");local6++;}
  }
 }
 return {X,edges,pairs,zero,nonzero,local5,local6};
}
console.log(JSON.stringify({local:local(),rectangles:rectangles(),graph:[graph(200000),graph(600000),graph(1200000)]},null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
{
  "local": {
    "cases5": 1012,
    "cases6": 976,
    "maxLoss5": 8,
    "maxLoss6": 12
  },
  "rectangles": {
    "cells": 15600,
    "moduli": 48,
    "fourierChecks": 12,
    "largestNormalizedError": 0.09116657185402893
  },
  "graph": [
    {
      "X": 200000,
      "edges": 2590,
      "pairs": 270,
      "zero": 38,
      "nonzero": 232,
      "local5": 1392,
      "local6": 228
    },
    {
      "X": 600000,
      "edges": 6911,
      "pairs": 614,
      "zero": 72,
      "nonzero": 542,
      "local5": 3252,
      "local6": 432
    },
    {
      "X": 1200000,
      "edges": 12761,
      "pairs": 1123,
      "zero": 136,
      "nonzero": 987,
      "local5": 5922,
      "local6": 816
    }
  ]
}
*/
