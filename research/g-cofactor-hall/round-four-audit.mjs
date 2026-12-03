function roundFour(){
 const assert=(c,m)=>{if(!c)throw Error(m)},mod=(x,m)=>(x%m+m)%m,modB=(x,m)=>(x%m+m)%m;
 const N=6000000,spf=new Int32Array(N+2),pr=[];
 for(let i=2;i<=N+1;i++)if(!spf[i]){spf[i]=i;pr.push(i);if(i*i<=N+1)for(let j=i*i;j<=N+1;j+=i)if(!spf[j])spf[j]=i}
 function labels(a,cap){let arr=[];for(let s of [1,-1]){let n=a+s;while(n>1){let q=spf[n];if(q>cap)break;arr.push({q,s});while(n%q===0)n/=q}}return arr}
 function event(a,t,cap){let win=null;for(let {q,s} of labels(a,cap)){let phase=s===1?0:q+2,at=t+1+mod(phase-t-1,2*q);if(!win||at<win.at||(at===win.at&&q<win.q))win={q,s,at}}return win}
 function path(A,p){let a=A,t=3-A/2,events=[];while(a>0){let e=event(a,t,p);if(!e)break;let {q,s,at}=e,k=(a+s)/q,H=2*t+a,nextA=a-q+1,Hnext=2*at+nextA,tau=at-t,slow=4*tau>q-1;
  assert(Number.isInteger(k)&&k%2===1,"odd cofactor");
  assert(mod(Hnext-(s===1?(k-1)*q:(k+1)*q+6),4*q)===0,"G");
  assert(Hnext>=H-q+3&&Hnext<=H+3*q+1&&Hnext>=0,"height interval");
  let m=Math.min(a>2?spf[a-1]:Infinity,spf[a+1]);assert(tau<=2*m,"min wait");if(slow)assert(m>(q-1)/8,"slow competitor");
  if(events.length){let e0=events.at(-1);assert(k*q===e0.q*(e0.k-1)+1+s-e0.s,"H");if(q===e0.q)assert(q===3&&e0.s===-1&&s===1&&tau===1,"adjacent repeated label")}
  events.push({a,t,q,s,k,tau,at,H,Hnext,slow});a=nextA;t=at;
 }return {A,p,terminal:a,events}}
 let packing={paths:0,groups:0,relays:0,spaceChecks:0,clockChecks:0,lowBlocks:0,positivePairGain:0,maxPairGain:0,maxDistinctKeys:0,thresholds:{3:0,5:0,7:0}};
 let scan={sources:0,events:0,suffixEvents:0,adjacentChecks:0,highSlow:0,highSlowAdjacent:0,highSlowGain:0,suffixGain:0,maxHighRun:0,maxHighRunExample:null,maxSuffixRatio:0,maxSuffixRatioExample:null,lowRelayChecks:0,repeatedLabels:0,shortRepeat:0,localScaleNonTwinZero:0,tickChecks:0};
 // Controls only: not records. Scan all composite-centred canonical starts in
 // p^2<=A+1 and A<=p^(16/5), p>=11, up to N.
 for(let A=12;A<=N;A+=6){let p=Math.min(spf[A-1],spf[A+1]);if(p<11||p*p>A+1||A>p**3.2)continue;
  let z=path(A,p),e=z.events;assert(e[0].q===p,"first actual minimum");scan.sources++;scan.events+=e.length;scan.suffixEvents+=e.length-1;scan.adjacentChecks+=e.length-1;if(!z.terminal)scan.localScaleNonTwinZero++;
  let Q=Math.max(11,Math.ceil(p/2)),last=-1,run=0,runStart=-1,sg=0,hg=0;
  for(let i=0;i<e.length;i++){let a=e[i];if(i)sg+=a.q-1;
   if(i&&a.q>=Q&&a.slow){hg+=a.q-1;scan.highSlow++;if(i>1&&e[i-1].q>=Q&&e[i-1].slow)scan.highSlowAdjacent++}
   if(a.q>=Q&&a.slow){if(!run)runStart=i;run++;if(run>scan.maxHighRun){scan.maxHighRun=run;scan.maxHighRunExample={A,p,Q,terminal:z.terminal,start:runStart,events:e.slice(runStart,i+1)}}}else run=0;
   if(a.q>=Q){if(last>=0){let relay=e.slice(last+1,i);if(relay.every(v=>v.q<=7)){let g=relay.reduce((s,v)=>s+v.q-1,0),b=e[last];scan.lowRelayChecks++;assert(a.k*a.q===b.q*(b.k-1)+1+a.s-b.s-g,"relay H");if(a.q===b.q){scan.repeatedLabels++;assert(g>=a.q-1,"same-label spacing");if(g<a.q-1)scan.shortRepeat++}}}last=i}
  }
  scan.suffixGain+=sg;scan.highSlowGain+=hg;
  // Actual suffix packing: no abstract label word or hypothetical gate.
  for(let z0 of [3,5,7]){
   let B=z0===3?4:z0===5?28:208;if(B>=Q-1)continue;
   let ev=e.slice(1),D=ev.reduce((s,v)=>s+v.q-1,0),L=0,mid=0,hi=0,block=0,lowWait=0,prev=null,breakGain=0,pairGain=0,groups=new Map();
   for(let v of ev){
    if(v.q<=z0){L+=v.q-1;block+=v.q-1;lowWait+=v.tau;assert(block<=B,"conductor bound");continue}
    if(block)packing.lowBlocks++;
    if(v.q<Q)mid++;else{
     hi++;
     if(v.slow){
      if(!prev||prev.q<Q)breakGain+=v.q-1;
      else{
       assert(prev.q!==v.q,"no repeat below conductor threshold");
       assert(v.k*v.q===prev.q*(prev.k-1)+1+v.s-prev.s-block,"physical relay equation");
       assert(v.H===prev.Hnext+2*lowWait-block&&lowWait<=3*block,"height transfer across actual relay");
       const rho=v.s===1?(v.k-1)*v.q:(v.k+1)*v.q+6;
       let tau0=1+mod((rho-v.H+v.q-1)/2-1,2*v.q);
       assert(tau0===v.tau,"exact selected gate with inherited height");
       let key=[prev.q,prev.s,v.q,v.s].join(","),a=groups.get(key)||{q:prev.q,r:v.q,sites:[],g:[]};a.sites.push(prev.a);a.g.push(block);groups.set(key,a);pairGain+=v.q-1;packing.relays++;packing.clockChecks++;
      }
     }
    }
    prev=v;block=0;lowWait=0;
   }
   if(block)packing.lowBlocks++;
   assert(L<=B*(1+mid+hi)&&L<=B*(1+mid+D/(Q-1)),"whole low budget");
   assert(hg===breakGain+pairGain&&breakGain<=(p-1)*(1+mid),"slow partition");
   let C1=0,C2=0,G=0,actual=0;
   for(let {q,r,sites,g} of groups.values()){
    let span=Math.max(...sites)-Math.min(...sites),c=1+Math.floor(span/(2*q*r)),occ=new Map(),sum=g.reduce((s,v)=>s+v,0);
    for(let v of g)occ.set(v,(occ.get(v)||0)+1);
    assert([...occ.values()].every(n=>n<=c),"CRT capacity");packing.spaceChecks+=g.length;
    let lower=g.reduce((s,_,i)=>s+2*Math.floor(i/c),0);
    assert(sum>=lower&&c*(g.length+sum)>=g.length*g.length,"convex packing");
    C1+=(r-1)*c;C2+=(r-1)**2*c;G+=sum;actual+=(r-1)*g.length;
   }
   assert(G<=L&&actual===pairGain,"no double count");
   assert(BigInt(Math.max(0,pairGain-C1))**2n<=BigInt(C2)*BigInt(L),"weighted slow packing bound");
   packing.paths++;packing.thresholds[z0]++;packing.groups+=groups.size;if(pairGain)packing.positivePairGain++;packing.maxPairGain=Math.max(packing.maxPairGain,pairGain);packing.maxDistinctKeys=Math.max(packing.maxDistinctKeys,groups.size);
  }
  if(sg&&hg/sg>scan.maxSuffixRatio){scan.maxSuffixRatio=hg/sg;scan.maxSuffixRatioExample={A,p,Q,terminal:z.terminal,events:e}}
  if(scan.tickChecks<1000){let a=A,t=3-A/2,i=0;while(a&&i<e.length){let allowed=labels(a,p),q=0,s=0;do{t++;let side=t%2===0?1:-1;for(let v of allowed)if(v.s===side&&mod(side===1?t:t-2,v.q)===0&&(!q||v.q<q)){q=v.q;s=side}}while(!q);assert(q===e[i].q&&s===e[i].s&&t===e[i].at,"tick independent");a-=q-1;i++}assert(a===z.terminal&&!labels(a,p).length||a===0,"tick terminal");scan.tickChecks++}
 }
 // Construct all-slow legal finite chains using CRT, testing exact q-eligibility
 // at every state incl terminal. Greedy deterministic searches for narrow sets.
 function inverse(a,m){let x=1,y=0,b=m;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}assert(a===1,"inverse unit");return mod(x,m)}
 function choose(k){
  let small=pr.filter(p=>p>=5&&p<=2*(k+1));let rng=1234567+k;
  function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
  for(let limit of [600,1200,2500,5000,10000,20000]){
   let pool=pr.filter(q=>q>=Math.floor(limit*.75)&&q<=limit&&q%12===1);if(pool.length<k)continue;
   for(let rep=0;rep<12000;rep++){
    let arr=[...pool],qs=[];for(let i=0;i<k;i++){let j=rnd(arr.length);qs.push(arr.splice(j,1)[0])}qs.sort((a,b)=>b-a);let D=[0];for(let q of qs)D.push(D.at(-1)+q-1);
    let good=true;for(let i=0;i<k&&good;i++)for(let j=0;j<=k;j++)if(i!==j){let v=mod(D[i]-D[j],qs[i]);if(v===0||v===2){good=false;break}}
    if(!good)continue;for(let l of small){let ban=new Set();for(let d of D){ban.add(mod(d-1,l));ban.add(mod(d+1,l))}if(ban.size===l){good=false;break}}if(good)return {qs,D}
   }
  }throw Error("no chain k="+k)
 }
 function crtChain(k){
  let {qs,D}=choose(k),p=qs[0],a=0n,M=12n,marks=0;const capPr=pr.filter(q=>q>=5&&q<=p);
  for(let l of capPr){let i=qs.indexOf(l),res;
   if(i>=0)res=mod(D[i]-1,l);else{let ban=new Set();for(let d of D){ban.add(mod(d-1,l));ban.add(mod(d+1,l))}for(res=0;ban.has(res);res++);assert(res<l,"nonempty residue")}
   let L=BigInt(l),delta=mod(res-Number(a%L),l),inv=inverse(Number(M%L),l),t=mod(delta*inv,l);a+=M*BigInt(t);M*=L;marks++;
  }
  let A=a+M;while(A<=BigInt(p*p+D.at(-1)+10))A+=M;
  assert(A%12n===0n&&A>BigInt(p*p),"canonical composite source");
  let x=A,t=3n-A/2n,events=[];
  for(let i=0;i<=k;i++){
   let allowed=[];for(let q of [3,...capPr]){let Q=BigInt(q);for(let s of [1,-1])if((x+BigInt(s))%Q===0n)allowed.push({q,s})}
   if(i===k){assert(!allowed.length,"positive terminal rough");break}
   assert(allowed.length===1&&allowed[0].q===qs[i]&&allowed[0].s===1,"unique actual eligible prime");
   let q=qs[i],Q=BigInt(q),at=t+1n+modB(-t-1n,2n*Q),tau=Number(at-t),H=Number(2n*t+x),xn=x-Q+1n,Hnext=Number(2n*at+xn);
   assert(4*tau>q-1&&Hnext===0,"all slow zero height");assert(tau===(q-(i===0?7:1))/2,"closed wait");
   // independent strictly later tick oracle using the complete eligible list
   let tt=t;do{tt++}while(tt%2n!==0n||tt%Q!==0n);assert(tt===at,"tick oracle");
   events.push({q,s:1,tau,H,Hnext,offset:D[i]});x=xn;t=at;
  }
  return {k,p,labels:qs,displacement:D.at(-1),allSlow:true,marks,sourceBits:A.toString(2).length,conductorBits:M.toString(2).length,source:A.toString(),terminal:x.toString(),events}
 }
 let chains=[];for(let k of [2,4,6,8,10])chains.push(crtChain(k));
 return {N,scan,packing,chains}
}
console.log(JSON.stringify(roundFour(),null,2));
