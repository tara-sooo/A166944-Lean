"use strict";
function audit(){
 const qs=[101,251,503,1009],N=qs.at(-1)**2+2,spf=new Int32Array(N+1),primes=[];
 for(let p=2;p<=N;p++)if(!spf[p]){primes.push(p);for(let n=p;n<=N;n+=p)if(!spf[n])spf[n]=p}
 const assert=(c,s)=>{if(!c)throw Error(s)};
 function fac(n){let ps=[];while(n>1){let p=spf[n];ps.push(p);while(n%p===0)n/=p}return ps}
 function inv(a,m){let b=m,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}assert(a===1,"inverse");return (u%m+m)%m}
 function mod(a,m){return (a%m+m)%m}
 const out=[];
 for(const q of qs){
  const w=primes[primes.indexOf(q)-1],X=q*q-7,K=X/6,y=7,T=19,D=Math.floor(X**0.85),L=Math.floor(Math.log2(X+1)),W=p=>Math.floor(Math.log2(p)),band=primes.filter(p=>T<p&&p<=w);
  const ry=new Uint8Array(K+1),rt=new Uint8Array(K+1),loMinus=new Int32Array(K+1),loPlus=new Int32Array(K+1);
  let Ry=0,Rt=0,twins=0,sideM=0,sideP=0,overlap=0,LL=0,LH=0,HH=0,weightedHH=0,weightedMixed=0,highM=0,highP=0,relaxedM=0,relaxedP=0;
  for(let k=1;k<=K;k++){
   let x=6*k,pm=spf[x-1],pp=spf[x+1],m=Math.min(pm,pp);
   assert(pm!==pp,"distinct");
   if(m<=y)continue;
   ry[k]=1;Ry++;
   if(pm<=w)sideM++;if(pp<=w)sideP++;if(pm<=w&&pp<=w)overlap++;
   if(pm<=T)loMinus[k]=pm;if(pp<=T)loPlus[k]=pp;
   const fm=fac(x-1).filter(p=>T<p&&p<=w),fp=fac(x+1).filter(p=>T<p&&p<=w),sm=fm.reduce((s,p)=>s+W(p),0),sp=fp.reduce((s,p)=>s+W(p),0);
   assert(sm<=L&&sp<=L,"log budget");
   if(pm<=T&&pp<=T)LL++;
   else if(pm<=T||pp<=T){
    if(pm<=w&&pp<=w)LH++;
    weightedMixed+=pm<=T?sp:sm;
   }else{
    rt[k]=1;Rt++;
    if(pm<=w)highM++;if(pp<=w)highP++;
    if(pm<=w&&pp<=w)HH++;
    for(const p of fm)for(const r of fp)if(p*r<=D)weightedHH+=W(p)*W(r);
    if(m>w){twins++;assert(pm===x-1&&pp===x+1,"twin")}
   }
   // Upper side count: exact minimum if <=T, otherwise all marks >T with selected side T-rough.
   relaxedM+=pm<=T?1:fm.length;relaxedP+=pp<=T?1:fp.length;
  }
  assert(overlap===LL+LH+HH,"partition");
  assert(weightedHH<=HH*L*L&&weightedMixed<=LH*L,"weighted lower");
  assert(Ry-sideM-sideP+overlap===twins,"union");
  assert(Rt-highM-highP+HH===twins,"high union");
  assert(relaxedM>=sideM&&relaxedP>=sideP,"relaxed upper");
  function visit(p,r,fn){if(p===r)return;let a=inv(6,p),b=mod(-inv(6,r),r),k= a+p*mod((b-a)*inv(p,r),r),M=p*r;for(;k<=K;k+=M)if(k>=1)fn(k)}
  let crtHH=0,crtMixed=0,crtLL=0;
  for(const p of band)for(const r of band)if(p!==r&&p*r<=D)visit(p,r,k=>{if(rt[k])crtHH+=W(p)*W(r)});
  const low=primes.filter(p=>y<p&&p<=T);
  for(const p of low)for(const r of band){
   visit(p,r,k=>{if(ry[k]&&loMinus[k]===p&&loPlus[k]===0)crtMixed+=W(r)});
   visit(r,p,k=>{if(ry[k]&&loPlus[k]===p&&loMinus[k]===0)crtMixed+=W(r)});
  }
  for(const p of low)for(const r of low)visit(p,r,k=>{if(ry[k]&&loMinus[k]===p&&loPlus[k]===r)crtLL++});
  assert(crtHH===weightedHH&&crtMixed===weightedMixed&&crtLL===LL,"CRT equality");
  const lbHH=Math.ceil(weightedHH/(L*L)),lbLH=Math.ceil(weightedMixed/L),lb=LL+lbLH+lbHH;
  const cap=sideM+sideP-lb,stageCap=Ry-Rt+highM+highP-lbHH;
  assert(cap>=Ry-twins&&stageCap>=Ry-twins,"capacity upper");
  out.push({q,w,X,y,T,D,L,Ry,Rt,sideM,sideP,relaxedM,relaxedP,overlap,LL,LH,HH,weightedMixed,weightedHH,lbLH,lbHH,lb,cap,stageCap,deficit:Ry-cap,stageDeficit:Ry-stageCap,twins})
 }
 // Check the finite Mellin identity numerically for s>0, including squareful integers.
 const H=2;let checks=0,maxError=0;
 for(let n=3;n<=3000;n++)for(const s of [0.001,0.1,1,3]){
  let ps=fac(n),div=[[1,1]];for(const p of ps)div=div.concat(div.map(([d,m])=>[d*p,-m]));
  const lhs=div.reduce((a,[d,m])=>a+m*Math.exp(-s*Math.log(Math.max(H,d))),0);
  const rhs=ps.reduce((a,p)=>a*(-Math.expm1(-s*Math.log(p))),1)-(1-Math.exp(-s*Math.log(H)));
  const e=Math.abs(lhs-rhs);assert(e<1e-12,"Mellin");maxError=Math.max(maxError,e);checks++;
 }
 return {checks,maxError,capacity:out}
}
console.log(JSON.stringify(audit(),null,2));
