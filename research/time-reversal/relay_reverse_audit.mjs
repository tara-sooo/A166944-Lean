// Actual low/high scale-gap reverse code audit. Run: node research/time-reversal/relay_reverse_audit.mjs
function relayAudit(){
 const mod=(a,p)=>((a%p)+p)%p,N=50000,spf=new Int32Array(N+1);
 for(let p=2;p<=N;p++)if(!spf[p]){spf[p]=p;if(p*p<=N)for(let q=p*p;q<=N;q+=p)if(!spf[q])spf[q]=p}
 function fac(v){v=Math.abs(v);if(v<1||v>N)throw Error("factor range "+v);let out=[];while(v>1){let p=spf[v];if(p!==2)out.push(p);while(v%p===0)v/=p}return out}
 const active=(p,t)=>mod(t,2*p)===(mod(t,2)?p+2:0);
 function f(x,t){if(x===0)return 1;return fac(x-(mod(t,2)?1:-1)).find(p=>active(p,t))||1}
 function ports(y,Y){return [...fac(y).map(p=>({p,s:0})),...fac(y-2).map(p=>({p,s:p+2}))].filter(o=>o.p>=Y).sort((a,b)=>a.p-b.p)}
 const ck=(v,s)=>{if(!v)throw Error(s)};
 let totals={ticks:0,mediumRejectedRoots:0,acceptedSamples:0,highStepsInCodes:0,lowStepsInSamples:0,independentReplayTicks:0,actualLowWallChecks:0,waitBudgetChecks:0,roughnessChecks:0,fullHorizonRoots:0,gridWitnesses:0,gridReplayChecks:0},slabs=[];
 for(const [R,T,z,Y] of [[3000,128,3,17],[12000,256,5,23],[24000,512,7,33],[24000,512,3,17]]){
  let Q=2;for(let p=3;p<=z;p+=2)if(spf[p]===p)Q*=p;
  const D=2*Math.floor(Math.log(2*R)/Math.log(Y)+1e-10),groups=new Map(),witnesses=new Map();
  let accepted=0,full=0,grid=0,maxFiber=0,maxK=0,maxJ=0,maxOffset=0,maxLowEvents=0,distinctRough=new Set();
  function check(A,age,x,n,events,kind){
   const birth=3-A/2,highs=events.filter(e=>e.p>=Y);
   let xc=x,nc=n,code=[],js=0;
   for(let i=highs.length-1;i>=0;i--){
    const e=highs[i],d=e.y-xc;ck(d>=0&&d<Q&&d%2===0,"relay gain");maxOffset=Math.max(maxOffset,d);
    const pp=ports(e.y,Y),rank=pp.findIndex(o=>o.p===e.p);ck(rank>=0&&pp.length<=D,"spatial rank");
    const {p,s}=pp[rank],t0=nc-mod(nc-s,2*p),j=(t0-e.t)/(2*p);ck(Number.isInteger(j)&&j>=0,"calendar rank");
    code.push([d,rank,j]);js+=j;xc=e.y+p-1;nc=e.t-1;totals.highStepsInCodes++;
   }
   const d0=A-xc;ck(d0>=0&&d0<Q&&d0%2===0&&nc>=birth,"initial relay");
   const K=Math.floor((2*age+6)/(Y-1)),J=Math.floor(age/(2*Y));ck(code.length<=K&&js<=J,"global code budgets");
   maxK=Math.max(maxK,code.length);maxJ=Math.max(maxJ,js);maxOffset=Math.max(maxOffset,d0);
   // Decode using only endpoint, ranks and offsets, then literal forward replay from recovered canonical birth.
   xc=x;nc=n;
   for(const [d,rank,j] of code){let zz=xc+d,{p,s}=ports(zz,Y)[rank],tt=nc-mod(nc-s,2*p)-2*p*j;
    ck(f(zz+p-1,tt)===p,"decoded high event");
    let vv=zz;for(let u=tt+1;u<=nc;u++){let a=f(vv,u);ck(a<=z,"decoded relay contains medium/high");vv-=a-1;totals.independentReplayTicks++}
    ck(vv===xc,"decoded relay landing");xc=zz+p-1;nc=tt-1;
   }
   ck(xc+d0===A&&nc>=birth,"decoded seed");let vv=A;for(let u=birth+1;u<=nc;u++){let p=f(vv,u);ck(p<=z,"initial decoded low relay");vv-=p-1;totals.independentReplayTicks++}ck(vv===xc,"initial relay endpoint");
   const gkey=n+":"+x,ckey=JSON.stringify([d0,code]);
   let g=groups.get(gkey);if(!g)groups.set(gkey,g=new Map());
   if(g.has(ckey))ck(g.get(ckey)===A,"same code different root");else g.set(ckey,A);
   maxFiber=Math.max(maxFiber,g.size);totals.acceptedSamples++;accepted++;
   // Exact event wait partition and low wall.
   let prev=birth,last=A,lowWait=0,lowGain=0,blockStart=A,lowCount=0,best={len:-1};
   for(const e of events){
    const w=e.t-prev;ck(e.y===last-e.p+1,"event displacement");
    if(e.p<=z){ck(Math.floor(e.y/Q)===Math.floor(last/Q),"wall crossing");totals.actualLowWallChecks++;
     ck(w<=2*e.p&&w<=3*(e.p-1),"low full wait");lowWait+=w;lowGain+=e.p-1;lowCount++;
    }else{ck(blockStart-last<Q,"completed low block");if(w-1>best.len)best={len:w-1,x:last,start:prev+1,end:e.t-1};blockStart=e.y}
    last=e.y;prev=e.t;
   }
   ck(blockStart-last<Q&&last===x,"terminal low block");let tail=n-prev;if(tail>best.len)best={len:tail,x,start:prev+1,end:n};
   ck(lowGain<Q*(highs.length+1)&&lowWait<=3*lowGain,"low total budget");
   ck(best.len+1>=(age-lowWait)/(highs.length+1)-1e-10,"max wait lower");totals.waitBudgetChecks++;
   totals.lowStepsInSamples+=lowCount;maxLowEvents=Math.max(maxLowEvents,lowCount);
   if(best.len>0){for(let v of [best.x-1,best.x+1])ck(fac(v)[0]>best.len/2,"rough occupied interval");totals.roughnessChecks++}
   if(kind==="full"){
    full++;totals.fullHorizonRoots++;
    const g=Math.max(1,Math.floor(Y/10)),h0=best.start+best.x/2,h=Math.ceil(h0/g)*g,tt=h-best.x/2;
    if(best.len>=g&&tt<=best.end){
     let xx=A;for(let u=birth+1;u<=tt;u++){let p=f(xx,u);xx-=p-1;totals.gridReplayChecks++}
     ck(xx===best.x&&tt-birth<=age&&h>=0,"grid witness actual");
     const key=best.x+":"+h;let s=witnesses.get(key);if(!s)witnesses.set(key,s=new Set());s.add(A);grid++;totals.gridWitnesses++;distinctRough.add(best.x);
    }
   }
  }
  for(let A=Math.ceil(R/6)*6;A<=2*R;A+=6){
   let x=A,n=3-A/2,events=[],ok=true;
   for(let age=1;age<=T;age++){
    let t=++n,p=f(x,t),y=x-p+1;totals.ticks++;
    if(p>z&&p<Y){ok=false;totals.mediumRejectedRoots++;break}
    if(p>1)events.push({p,t,y});x=y;
    if(age%16===0||p>=Y||age===T)check(A,age,x,n,events,age===T?"full":"prefix");
   }
  }
  slabs.push({R,T,z,Y,Q,D,accepted,full,grid,distinctRoughCenters:distinctRough.size,gridPhysicalStates:witnesses.size,maxGridFiber:Math.max(0,...[...witnesses.values()].map(s=>s.size)),maxSampleFiber:maxFiber,maxK,maxJ,maxOffset,maxLowEvents})
 }
 return {totals,slabs};
}
console.log(JSON.stringify(relayAudit(),null,2));
