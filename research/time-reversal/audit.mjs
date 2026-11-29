// MIN time-reversal duality finite audit. Node: node research/time-reversal/audit.mjs
// No dependencies. Finite checks, not an asymptotic proof.
function audit(){
 const mod=(a,p)=>((a%p)+p)%p, primes=[3,5,7,11,13];
 const product=a=>a.reduce((s,p)=>s*p,1);
 const active=(p,t)=>mod(t,2*p)===(mod(t,2)?p+2:0);
 const A=t=>mod(t,2)?1:-1, B=t=>A(t)+1;
 const choose=(x,t,ps,rev=false)=>ps.find(p=>active(p,t)&&mod(x-(rev?B(t):A(t)),p)===0)||0;
 const f=(x,t,ps)=>{let p=choose(x,t,ps);return [x-(p?p-1:0),p]};
 const g=(y,t,ps)=>{let p=choose(y,t,ps,true);return [y+(p?p-1:0),p]};
 let ctr={subsets:0,sites:0,reflection:0,mutual:0,alternating:0,interval:0,phaseSites:0,canonicalTicks:0,canonicalMoving:0,canonicalReverseMismatch:0,canonicalIdleMismatch:0,quotientChecks:0,powerOfTwoChecks:0,k3Checks:0,k1Checks:0,canonicalChains:0}, examples={}, maxDescent=0;
 function ck(b,s){if(!b)throw Error(s)}
 function checkChain(x,t,ps,canonical=false){
  let side=0,v=x,prev=Infinity,oldInterval=null,steps=0,first=f(x,t,ps)[1];
  while(true){
   const [w,p]=side?g(v,t,ps):f(v,t,ps),rank=p||Infinity,interval=[Math.min(v,w),Math.max(v,w)];
   ck(rank<=prev,"rank");
   if(rank===prev&&steps>0){ck(oldInterval[0]===interval[0]&&oldInterval[1]===interval[1],"matching");break}
   if(oldInterval&&prev!==Infinity){ck(interval[0]>=oldInterval[0]&&interval[1]<=oldInterval[1],"nested");ctr.interval++}
   if(canonical)ck(w>=0,"nonnegative");
   oldInterval=interval;prev=rank;v=w;side^=1;steps++;ck(steps<=ps.length+2,"termination");
  }
  if(first)ck(oldInterval[0]>=x-first+1&&oldInterval[1]<=x,"first interval");
  maxDescent=Math.max(maxDescent,steps);
  if(canonical)ctr.canonicalChains++;else ctr.alternating++;
  return {steps,root:oldInterval,label:prev};
 }
 for(let mask=0;mask<1<<primes.length;mask++){
  let ps=primes.filter((p,i)=>mask>>i&1),P=product(ps),C=P+1,K=P+1;ctr.subsets++;
  for(let t of [0,P+2]){
   let cnt=new Map(),idle=0;
   for(let x=0;x<2*P;x+=2){
    ctr.sites++;let [y,p]=f(x,t,ps),[v,q]=g(y,t,ps);
    for(let r of ps){let e=active(r,t)&&mod(x-A(t),r)===0;
     ck(e===(active(r,K+1-t)&&mod(C-(x-r+1)-A(K+1-t),r)===0),"reflection");ctr.reflection++}
    let [rX,rP]=f(C-y,K+1-t,ps);ck(rP===q&&rX===C-v,"reverse selector");
    if(v===x){if(p)cnt.set(p,(cnt.get(p)||0)+1);else idle++;ctr.mutual++}
    checkChain(x,t,ps);
   }
   let prod=1;
   for(let p of ps){ck((cnt.get(p)||0)===Math.round(P/p*prod),"per label density");prod*=1-2/p}
   ck(idle===Math.round(P*prod),"idle density");
  }
 }
 for(let ps of [primes.slice(0,3),primes.slice(0,4)]){
  let P=product(ps),counts=new Map(),mut=new Map(),idle=0;
  for(let t=0;t<2*P;t++)for(let x=0;x<2*P;x+=2){
   ctr.phaseSites++;let [y,p]=f(x,t,ps);counts.set(p,(counts.get(p)||0)+1);
   if(g(y,t,ps)[0]===x){if(p)mut.set(p,(mut.get(p)||0)+1);else idle++}
  }
  let N=2*P*P,U=1,V=1;
  for(let p of ps){ck(counts.get(p)===Math.round(N/p**2*U),"clock forward density");ck(mut.get(p)===Math.round(N/p**2*V),"clock mutual density");ck(4*mut.get(p)>=3*counts.get(p),"three quarter");U*=1-1/p**2;V*=1-2/p**2}
  ck(idle===Math.round(N*V),"clock idle density");
 }
 const all=[];for(let p=3;p<=2401;p+=2){let ok=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){ok=false;break}if(ok)all.push(p)}
 // Canonical births, all eligible odd primes; every nonzero clock factor is <=2401.
 for(let a=6;a<=2400;a+=6){
  let x=a,n=3-a/2;
  for(let k=1;k<=100;k++){
   let t=++n,ps=t===0?all:all.filter(p=>active(p,t));let [y,p]=f(x,t,ps);
   let pp=all.find(q=>q<=x+1&&active(q,t)&&mod(x-A(t),q)===0)||0;ck(p===pp,"actual canonical");
   let [z,q]=g(y,t,ps);
   ctr.canonicalTicks++;if(p){
    ctr.canonicalMoving++;checkChain(x,t,ps,true);
    let H=2*(t-1)+x,sigma=mod(t,2)?3:-3,M=t-(mod(t,2)?2:0),C=H-sigma;
    ck(C%p===0&&M%p===0,"height and clock factor");
    let u=C/p,v=M/p;
    ck(u%2!==0,"odd quotient");
    let bad=all.find(r=>r<p&&v%r===0&&(u-1)%r===0)||0;
    ck(!all.some(r=>r<p&&v%r===0&&u%r===0),"forward quotient");
    ck(q===(bad||p),"reverse quotient");ctr.quotientChecks++;
    let b=Math.abs(u-1);if(b){while(b%2===0)b/=2;if(b===1){ck(q===p,"power of two");ctr.powerOfTwoChecks++;}}
    if(u===3){ck(q===p,"k3");ctr.k3Checks++;if(!examples.k3)examples.k3={a,k,t,x,y,p,H,u}}
    if(u===1)ctr.k1Checks++;
   }
   if(z!==x){let key=p?"canonicalReverseMismatch":"canonicalIdleMismatch";ctr[key]++;if(!examples[key])examples[key]={a,k,t,x,y,p,z,q};if(p&&t!==0&&!examples.nonzeroMovingMismatch)examples.nonzeroMovingMismatch={a,k,t,x,y,p,z,q};}
   x=y;
  }
 }
 return {ctr,maxDescent,examples};
}
console.log(JSON.stringify(audit(), null, 2));
