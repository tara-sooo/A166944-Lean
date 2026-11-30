// Run node adaptive-discovery-audit.mjs. Full finite CRT controls; not asymptotic tests.
function primes(v){let a=[];for(let p=5;p<=v;p++){let b=true;for(let k=2;k*k<=p;k++)if(p%k===0){b=false;break;}if(b)a.push(p);}return a}

function run(a,ps,cap,slack,bridge=0,segments=1){
 const mod=(x,p)=>((x%p)+p)%p, known=new Map(),miss=new Map(ps.map(p=>[p,new Set()]));
 let S=0,W=0,pos=a,seg=0,offsets=[],hits=[],queries=0,steps=0,stop="complete",preMax=0,band=new Map();
 const mx=Math.log(ps[ps.length-1]), eps=1e-9;
 outer:while(true){
  let winner=0;
  for(const p of ps){
   const candidates=[mod(a-pos+1,p),mod(a-pos-1,p)];
   if(known.has(p)){if(candidates.includes(known.get(p))){winner=p;break;}continue;}
   for(const c of candidates){
    const m=miss.get(p);if(m.has(c))continue;
    const n=p-m.size;queries++;
    if(mod(a,p)===c){
     known.set(p,c);S+=Math.log(p);hits.push([p,c]);
     if(S>cap+eps){stop="conductor";break outer;}
     winner=p;break;
    }else{
     if(n<2)throw Error("forced hit missed");m.add(c);
     const cost=-Math.log1p(-1/n),weight=Math.log(p);W+=weight*cost;
     if(W>2*cap+slack*mx+eps){stop="veto";break outer;}
    }
   }
   if(winner)break;
  }
  if(!winner){
   offsets.push(a-pos);seg++;
   if(seg===segments)break;
   pos-=bridge;continue;
  }
  pos-=winner-(winner%6===1?1:-1);steps++;
  if(steps>100000)throw Error("unexpected long test");
  preMax=Math.max(preMax,a-pos-(seg?bridge:0));
 }
 let Q=6,prob=1,prod=1,weightedFinal=0;
 for(const [p,c] of known){Q*=p;prob/=p;}
 for(const p of ps)if(!known.has(p)){const g=miss.get(p).size/p;prob*=1-g;weightedFinal-=Math.log(p)*Math.log(1-g);const j=Math.floor(Math.log2(Math.log(p)));band.set(j,(band.get(j)||0)-Math.log(1-g));}
 if(weightedFinal>W+1e-7)throw Error("weighted final bound");
 if(Q>6*Math.exp(cap+mx)+1e-5)throw Error("overshoot");
 const key=JSON.stringify([stop,hits]); // fixed p and budgets
 return {stop,key,prob,Q,S,W,steps,queries,offsets,known:[...known],miss:[...miss].filter(([p,m])=>!known.has(p)).map(([p,m])=>[p,[...m]]),weightedFinal,preMax};
}

function periodAudit(V,cap,slack,bridge,segments){
 const ps=primes(V),P=6*ps.reduce((a,b)=>a*b,1),N=P/6,leaves=new Map(),cnt={complete:0,conductor:0,veto:0};let maxQ=0,maxDiscover=0,maxW=0,maxSteps=0,highCheck=0;
 for(let i=0;i<N;i++){const a=6*i,t=run(a,ps,cap,slack,bridge,segments);cnt[t.stop]++;maxQ=Math.max(maxQ,t.Q);maxDiscover=Math.max(maxDiscover,t.known.length);maxW=Math.max(maxW,t.W);maxSteps=Math.max(maxSteps,t.steps);
  if(!leaves.has(t.key))leaves.set(t.key,{n:0,t});const x=leaves.get(t.key);x.n++;
  if(x.t.prob!==t.prob||JSON.stringify(x.t.offsets)!==JSON.stringify(t.offsets)||JSON.stringify(x.t.miss)!==JSON.stringify(t.miss))throw Error("history key collision");
  if(t.stop==="complete"){let x0=a;for(let s=0;s<segments;s++){while(true){let p=ps.find(p=>(x0%p+p)%p===1||(x0%p+p)%p===p-1);if(!p)break;x0-=p-(p%6===1?1:-1);}if(a-x0!==t.offsets[s])throw Error("oracle");if(s+1<segments)x0-=bridge;}}
 }
 let sum=0,maxErr=0,vetoProb=0;for(const {n,t} of leaves.values()){sum+=t.prob;maxErr=Math.max(maxErr,Math.abs(n/N-t.prob));if(t.stop==="veto")vetoProb+=t.prob;}
 if(Math.abs(sum-1)>1e-9||maxErr>1e-9||vetoProb>Math.exp(-slack/2)+1e-9)throw Error("CRT measure");
 // Independent membership check for sample leaves on arbitrary translated phases
 let membership=0;for(const {t} of [...leaves.values()].slice(0,80))for(let i=0;i<120;i++){const a=6*((i*7919+137)%N),match=t.known.every(([p,c])=>a%p===c)&&t.miss.every(([p,cs])=>!cs.includes(a%p));if(match!==(run(a,ps,cap,slack,bridge,segments).key===t.key))throw Error("leaf membership");membership++;}
 return {V,P,N,cap,slack,bridge,segments,cnt,leaves:leaves.size,sum,maxErr,vetoProb,maxQ,maxDiscover,maxW,maxSteps,membership};
}

function localAudit(){
 let max=0,tests=0;for(let n=2;n<=251;n++)for(let j=1;j<=100;j++){const x=j/200,h=1/n,e=(1-h)**(1-x)+h*Math.exp(-2*x);max=Math.max(max,e-1);if(e>1+1e-12)throw Error("mgf");tests++}
 // q,u -> a=q*u+c, conditioned q nonzero
 let pairChecks=0;
 for(const r of primes(43))for(const c of [0,1,7,14])for(const E of [[],[0],[1,2],[0,2,4]]){let n=0;const es=new Set(E.map(x=>x%r));for(let q=1;q<r;q++)for(let u=0;u<r;u++)if(!es.has((q*u+c)%r))n++;if(n!==(r-1)*(r-es.size))throw Error("pair density");pairChecks++}
 return {tests,maxExcess:max,pairChecks};
}
const args=[[11,3.6888794541139363,0.3,0,1],[13,4.787491742782046,1,0,1],[13,9.210340371976184,0,0,1],[13,4.787491742782046,0.3,18,2],[17,6.214608098422191,1,30,2],[17,13.815510557964274,0,30,2]];
console.log(JSON.stringify({cases:args.map(a=>periodAudit(...a)),local:localAudit()},null,2));
