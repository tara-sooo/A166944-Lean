"use strict";
function audit(){
 const scales=[10000,100000,1000000],N=2*scales.at(-1)+3,spf=new Int32Array(N+1),omega=new Uint8Array(N+1);
 for(let p=2;p<=N;p++)if(!spf[p])for(let n=p;n<=N;n+=p)if(!spf[n])spf[n]=p;
 for(let n=2;n<=N;n++)omega[n]=1+omega[n/spf[n]];
 const assert=(c,m)=>{if(!c)throw Error(m)},mod=(x,m)=>(x%m+m)%m,lp=n=>n===1?Infinity:spf[n];
 function floorPow(X,num,den){let x=Math.floor(X**(num/den)),m=BigInt(X)**BigInt(num);while(BigInt(x+1)**BigInt(den)<=m)x++;while(BigInt(x)**BigInt(den)>m)x--;return x}
 function labels(a,cap){let l=[];for(let s of [1,-1]){let n=a+s;while(n>1){let q=spf[n];if(q>cap)break;l.push({q,s});while(n%q===0)n/=q}}return l}
 function event(a,t,cap){let e=null;for(let {q,s} of labels(a,cap)){let at=t+1+mod((s===1?0:q+2)-t-1,2*q);if(!e||at<e.at||at===e.at&&q<e.q)e={a,t,q,s,at,B:a-q+1,slow:4*(at-t)>q-1}}return e}
 function tick(a,t,cap){let l=labels(a,cap);if(!l.length)return null;for(let at=t+1;;at++){let win=null;for(let {q,s} of l)if(mod(at-(s===1?0:q+2),2*q)===0&&(!win||q<win.q))win={q,s,at};if(win)return win}}
 function factor(n){let f=[];while(n>1){let p=spf[n];f.push(p);n/=p}return f}
 let out=[];
 for(const X of scales){
  const a=floorPow(X,251,1000),b=floorPow(X,69,200),c=floorPow(X,249,500),T=Math.max(3,floorPow(X,1,8)),smallCut=Math.max(7,Math.floor(X**.17));
  for(const mode of ["semiprime","prime"]){
   const w=mode==="semiprime"?b:Math.floor(Math.sqrt(2*X)),low=mode==="semiprime"?a:T;
   let sources=0,firsts=0,events=0,visits=0,skips=0,aligned=0,nextU=0,small=0,large=0,slow=0,empty=0,zero=0,ticks=0,maskChecks=0,sourceChecks=0,coveredGain=0,alignedBound=0,visitGain=0,examples={},maxRun=0,uniqueCenters=new Set();
   function point(x){if(x%6||x<=X||x>2*X)return null;let n=x+1,m=x-1,u=spf[m];if(u<=low||u>w)return null;
    if(mode==="semiprime"){let q=spf[n],r=n/q,v=m/u;if(omega[n]!==2||q<=b||q>c||r<=q||omega[m]!==2||v<=u)return null;assert(u<q&&q<r&&r<v,"order");return {x,u,q,r,v}}
    if(spf[n]!==n||n<=w)return null;return {x,u,v:m/u}
   }
   for(let A=6*(Math.floor(X/6)+1);A<=2*X;A+=6){
    let p=Math.min(lp(A-1),lp(A+1));
    if(mode==="semiprime"){if(!(p>w&&p*p<=A+1))continue}else{if(!(p<=w&&p*p<=A+1))continue}
    let t=3-A/2,first=event(A,t,p);assert(first&&first.q===p,"first minimum");firsts++;
    let start=first.B,cur=start;t=first.at;const path=[];
    while(cur>0){let e=event(cur,t,w);if(!e)break;if(ticks<3000){let v=tick(cur,t,w);assert(v.q===e.q&&v.s===e.s&&v.at===e.at,"tick");ticks++}path.push(e);cur=e.B;t=e.at}
    if(!path.length){empty++;continue}sources++;if(!cur)zero++;maxRun=Math.max(maxRun,path.length);events+=path.length;
    let counted=new Set(),masks=new Map(),pathAligned=0,pathAlignedBound=0,pathVisit=0,pathVisitGain=0;
    for(let j=0;j<path.length;j++){
     const e=path[j],{a:A0,B,q:ell,s:sg}=e;
     const physicalLen=Math.max(0,Math.min(A0,2*X)-Math.max(B,X));coveredGain+=physicalLen;
     if(A0<=X||B>=2*X)continue;
     let eligible=labels(A0,w);let largeEligible=eligible.filter(z=>z.q>low).length;
     if(ell>=2*(low+1)-1)pathAlignedBound+=largeEligible*(Math.floor((ell-1)/(low+1))+1);
     for(let x=6*Math.floor(A0/6);x>B;x-=6){let f=point(x);if(!f)continue;assert(!counted.has(x),"unique half-open");counted.add(x);uniqueCenters.add(x);let d=A0-x,u=f.u;
      if(!d){assert(ell>=u&&sg===-1&&(mode==="prime"||eligible.length===1&&ell===u),"visit minimum");visits++;pathVisit++;pathVisitGain+=ell-1;visitGain+=ell-1;continue}
      skips++;assert(d>=2&&d%2===0&&d<=ell-3&&ell!==u&&d+sg!==1,"skip geometry");
      assert((A0+sg)%ell===0&&(x-1)%u===0&&(x+d+sg)%ell===0,"source CRT");if(mode==="semiprime")assert((x+1)%f.q===0&&ell!==f.q,"triple CRT");
      let isAligned=eligible.some(z=>z.q===u);
      assert(isAligned===(d%u===0||(d+2)%u===0),"aligned source equivalence");
      if(isAligned){aligned++;pathAligned++;assert(d>=2*u-2&&ell>=2*u+1,"alignment length");if(e.slow)assert(ell-1<8*u,"slow competitor");if(!examples.aligned)examples.aligned={initial:A,p,w,terminal:cur,event:e,point:f,offset:d,eligible,sourceFactors:[factor(A0-1),factor(A0+1)]}}
      if(j+1<path.length&&path[j+1].q===u&&B===x-2)nextU++;
      if(e.slow)slow++;
      let type=ell<=smallCut?"small":"large";if(type==="small")small++;else large++;
      if(!examples[type])examples[type]={initial:A,p,w,terminal:cur,event:e,point:f,offset:d,eligible,sourceFactors:[factor(A0-1),factor(A0+1)]};
      let key=[f.q||1,u,ell,sg,d].join(":");let m=masks.get(key)||[];m.push(x);masks.set(key,m);sourceChecks++;
     }
    }
    let direct=[];for(let x=6*(Math.floor(Math.max(cur,X)/6)+1);x<=Math.min(start,2*X);x+=6)if(point(x))direct.push(x);
    assert(direct.length===counted.size&&direct.every(x=>counted.has(x)),"path coverage exact");
    assert(pathAligned<=pathAlignedBound&&pathVisit*(low)<=pathVisitGain,"alignment and visit bound");alignedBound+=pathAlignedBound;
    for(let [key,sites] of masks){let [q,u,ell,sg,d]=key.split(":").map(Number),M=6*q*u*ell;let v=sites[0];for(let x of sites)assert((x-v)%M===0,"tuple CRT spacing");assert(sites.length<=1+Math.floor((Math.max(...sites)-Math.min(...sites))/M),"tuple capacity");maskChecks++}
   }
   assert(skips===small+large,"partition");
   out.push({X,mode,w,low,smallCut,firsts,sources,empty,events,zero,maxRun,visits,skips,aligned,nextU,small,large,slow,ticks,maskChecks,sourceChecks,coveredGain,alignedBound,visitGain,distinctCenters:uniqueCenters.size,examples})
  }
 }
 return out;
}
console.log(JSON.stringify(audit(),null,2));
