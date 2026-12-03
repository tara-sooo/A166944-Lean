"use strict";
function audit(){
 const N=1018076,spf=new Int32Array(N+1),om=new Uint8Array(N+1),big=new Int32Array(N+1),primes=[];
 for(let p=2;p<=N;p++)if(!spf[p]){primes.push(p);for(let n=p;n<=N;n+=p)if(!spf[n])spf[n]=p}
 spf[1]=N+1;
 for(let n=2;n<=N;n++){om[n]=om[n/spf[n]]+1;big[n]=Math.max(spf[n],big[n/spf[n]])}
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const settings=[{w:97,X:10194,T:7,Z:19},{w:241,X:62994,T:7,Z:19},{w:997,X:1018074,T:13,Z:43},{w:47,X:103824,T:5,Z:11},{w:97,X:912672,T:7,Z:19}];
 const records=[];
 for(const w of [47,97,241,997]){
  let M=6;while(Math.min(spf[M-1],spf[M+1])<=w)M+=6;
  records.push({w,M,primeEndpoints:om[M-1]===1&&om[M+1]===1});
  settings.push({w,X:M-6,T:5,Z:11,record:true});
 }
 let rows=[];
 for(const cfg of settings){
  const {w,X,T,Z}=cfg, v=Math.floor(w/2);
  for(const J of [...new Set([0,6*Math.floor(X/12)])]){
   const direct=[{},{}],switched=[{},{}],exactB=[{},{}],switchB=[{},{}];
   const add=(o,k)=>o[k]=(o[k]||0)+1;
   function tag(n){let p=spf[n];return p>w?"survive"+om[n]:p>v?"top":p>Z?"middle":"low"}
   for(let i=0;i<2;i++){
    const e=i===0?-1:1;
    for(let n=Math.max(2,J+e+1);n<=X+e;n++)if(spf[n]>Z)add(exactB[i],tag(n));
    for(let a=1;a<=Math.floor((X+1)/(Z+1));a++){
     if(a>1&&spf[a]<=Z)continue;
     const low=Math.max(Z+1,big[a],Math.floor((J+e)/a)+1,2),high=Math.floor((X+e)/a);
     if(low>high)continue;
     let l=0,r=primes.length;
     while(l<r){let m=(l+r)>>1;if(primes[m]<low)l=m+1;else r=m}
     for(let j=l;j<primes.length&&primes[j]<=high;j++){
      const h=primes[j],n=a*h,x=n-e;
      assert(h===big[n]&&n/big[n]===a,"unique largest");
      add(switchB[i],tag(n));
      if(x>J&&x<=X&&x%6===0&&spf[n-2*e]>T)add(switched[i],tag(n));
     }
    }
   }
   let R=0,HH=0,Rw=0,sm=0,sp=0,forced=[{},{}],top=[0,0];
   for(let x=J+6;x<=X;x+=6){
    const a=x-1,b=x+1,pa=spf[a],pb=spf[b];if(Math.min(pa,pb)<=T)continue;R++;
    if(pa<=w)sm++;if(pb<=w)sp++;if(pa<=w&&pb<=w)HH++;if(pa>w&&pb>w)Rw++;
    for(let i=0;i<2;i++){let n=i===0?a:b,o=i===0?b:a,p=spf[n],r=spf[o];
     if(p>Z)add(direct[i],tag(n));if(p>v&&p<=w)top[i]++;
     if(p>w&&r>T&&r<=v&&om[o]>1){assert(o%r===0&&spf[o/r]>=r&&o/r>=r,"actual cofactor");add(forced[i],String(om[n]))}
    }
   }
   for(let i=0;i<2;i++){
    for(const k of new Set([...Object.keys(exactB[i]),...Object.keys(switchB[i])]))assert((exactB[i][k]||0)===(switchB[i][k]||0),"unshifted switch");
    for(const k of new Set([...Object.keys(direct[i]),...Object.keys(switched[i])]))assert((direct[i][k]||0)===(switched[i][k]||0),"physical switch");
   }
   assert(R-sm-sp+HH===Rw,"capacity");if(cfg.record)assert(Rw===0,"record prefix");
   const A=direct.map(o=>Object.entries(o).filter(([k])=>k.startsWith("survive")).reduce((s,[k,v])=>s+v,0));
   assert(R-A[0]-A[1]+Rw===HH,"complement overlap");
   rows.push({...cfg,J,R,HH,Rw,side:[sm,sp],A,top,forced,unshifted:exactB,switched:direct})
  }
 }
 return {records,rows};
}
console.log(JSON.stringify(audit(),null,2));
