// Finite actual canonical and BigInt wall audits. Run: node research/time-reversal/global_reverse_audit.mjs
function audit(){
 const mod=(a,p)=>((a%p)+p)%p;
 const N=50000,spf=new Int32Array(N+1);for(let p=2;p<=N;p++)if(!spf[p]){spf[p]=p;if(p*p<=N)for(let q=p*p;q<=N;q+=p)if(!spf[q])spf[q]=p}
 function fac(v){v=Math.abs(v);if(v===0)throw Error("zero factors");let out=[];while(v>1){let p=spf[v];if(!p)throw Error("spf range "+v);if(p!==2)out.push(p);while(v%p===0)v/=p}return out}
 const active=(p,t)=>mod(t,2*p)===(mod(t,2)?p+2:0);
 function f(x,t){if(x===0)return 1;let a=mod(t,2)?1:-1;return fac(x-a).find(p=>active(p,t))||1}
 function g(y,t){let b=mod(t,2)?2:0;let M=t-(b?2:0);let v=y-b;if(v===0){if(M===0)return 3;return fac(M)[0]||1}return fac(v).find(p=>active(p,t))||1}
 function ports(y,Y){return [...fac(y).map(p=>({p,s:0})),...fac(y-2).map(p=>({p,s:p+2}))].filter(o=>o.p>=Y).sort((a,b)=>a.p-b.p)}
 const ck=(v,s)=>{if(!v)throw Error(s)};
 let stats={ticks:0,moving:0,highNonreset:0,highReset:0,uniqueHigh:0,nonresetSmallerReverse:0,candidatePortTests:0,decodedPrefixes:0,decodedEvents:0,terminalStates:0,multipleFiberStates:0,resetControls:0,wallTicks:0,wallPrimeTicks:0,wallCompositeTicks:0};let samples=[],counterexample=null,resetExamples=[];
 for(const [R,T] of [[3000,128],[12000,256],[24000,512]]){
  const Y=Math.floor(Math.sqrt(2*T+6))+1;
  let cases=new Map(),maxFiber=0,accepted=0,maxK=0,maxJ=0,dmax=0;
  for(let A=Math.ceil(R/6)*6;A<=2*R;A+=6){
   let x=A,n=3-A/2,events=[],allHigh=true;
   for(let age=1;age<=T;age++){
    let t=++n,p=f(x,t),y=x-(p-1),H=2*t+y,b=mod(t,2)?2:0,D=H-3*b;
    ck(H>=0&&H<=2*age+6,"actual height");stats.ticks++;
    if(p>1){stats.moving++;events.push({p,t,y});if(p<Y)allHigh=false;
     if(p>=Y&&D!==0){
      stats.highNonreset++;ck(D>0&&D<Y*Y&&D%p===0,"adjusted positive height bound");
      let eligible=ports(y,Y).filter(o=>mod(t,2*o.p)===o.s);
      ck(eligible.length===1&&eligible[0].p===p,"unique high predecessor");stats.uniqueHigh++;
      ck(fac(D).at(-1)===p,"largest odd factor of adjusted height");
      let q=g(y,t);if(q<p){stats.nonresetSmallerReverse++;ck(q<Y&&q<=D/p,"smaller reverse competitor");if(!counterexample)counterexample={A,age,t,x,y,p,q,H,D,Y}}
     }else if(p>=Y){stats.highReset++}
     if(p>=Y){let port=ports(y,Y).find(o=>o.p===p);ck(port&&mod(t,2*p)===port.s,"port");stats.candidatePortTests++}
    }
    x=y;
    if(allHigh&&events.length>0){
     let xc=x,nc=n,code=[],js=0;
     for(let i=events.length-1;i>=0;i--){
      let e=events[i];ck(e.y===xc,"last center");
      let ps=ports(xc,Y),rank=ps.findIndex(o=>o.p===e.p);ck(rank>=0,"rank");
      dmax=Math.max(dmax,ps.length);let {p,s}=ps[rank],latest=nc-mod(nc-s,2*p);
      let j=(latest-e.t)/(2*p);ck(Number.isInteger(j)&&j>=0,"clock rank");js+=j;
      code.push([rank,j]);xc+=p-1;nc=e.t-1;
     }
     ck(xc===A&&nc>=3-A/2,"birth recovered");let K=Math.floor((2*age+6)/(Y-1)),J=Math.floor(age/(2*Y));
     ck(code.length<=K&&js<=J,"code budgets");
     xc=x;nc=n;
     for(const [rank,j] of code){let {p,s}=ports(xc,Y)[rank],t=nc-mod(nc-s,2*p)-2*p*j;
      ck(t<=nc&&f(xc+p-1,t)===p,"decode event");for(let tt=t+1;tt<=nc;tt++)ck(f(xc,tt)===1,"decode idle");
      xc+=p-1;nc=t-1;stats.decodedEvents++;
     }
     ck(xc===A&&nc>=3-A/2,"decode A");for(let tt=4-A/2;tt<=nc;tt++)ck(f(A,tt)===1,"birth idle");
     stats.decodedPrefixes++;accepted++;maxK=Math.max(maxK,code.length);maxJ=Math.max(maxJ,js);
     const key=n+":"+x;let set=cases.get(key);if(!set)cases.set(key,set=new Set());let codeKey=JSON.stringify(code);ck(!set.has(codeKey),"code collision at same endpoint");set.add(codeKey);maxFiber=Math.max(maxFiber,set.size);
    }
   }
  }
  stats.terminalStates+=cases.size;stats.multipleFiberStates+=[...cases.values()].filter(s=>s.size>1).length;
  samples.push({R,T,Y,accepted,maxFiber,maxK,maxJ,dmax});
 }
 for(let A=12;A<=300;A+=6){let x=A,n=3-A/2;while(n<0){let t=++n,p=f(x,t);x-=p-1;if(t===0&&x===0&&p>1){stats.resetControls++;resetExamples.push({A,p})}}}
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r}return a};
 function oddPart(a){while(a%2n===0n&&a!==0n)a/=2n;return a}
 let walls=[];
 for(let T of [10,30,100,300,1000,3000]){
  let P=1n;for(let p=3;p<=2*T+7;p+=2)if(spf[p]===p)P*=BigInt(p);
  let A=2n*P,nb=3n-P,drift=0,primeDrift=0,compositeDrift=0;
  for(let w=1;w<=T;w++){
   let t=nb+BigInt(w),odd=w%2!==0,a=odd?1n:-1n,b=a+1n,M=t-(odd?2n:0n);
   ck(oddPart(gcd(M,A-a))===1n,"wall actual forward gcd");
   let d=oddPart(gcd(M,A-b));let expected=odd?1:spf[w+3];
   let q=d===1n?1:spf[Number(d)];ck(q===expected,"wall reverse gcd");drift+=q-1;stats.wallTicks++;
   if(q>1){if(spf[w+3]===w+3){primeDrift+=q-1;stats.wallPrimeTicks++}else{compositeDrift+=q-1;stats.wallCompositeTicks++}}
  }
  ck(drift===primeDrift+compositeDrift,"wall decomposition");walls.push({T,A_digits:String(A).length,signedDiscrepancy:-drift,primeContribution:primeDrift,compositeContribution:compositeDrift,ratio:drift/T})
 }
 return {stats,samples,counterexample,resetExamples:resetExamples.slice(0,8),walls};
}
console.log(JSON.stringify(audit(),null,2));
