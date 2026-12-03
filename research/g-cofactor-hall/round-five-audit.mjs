function roundFive(){
 const ok=(x,m)=>{if(!x)throw Error(m)},mod=(a,b)=>(a%b+b)%b;
 const N=6000000,spf=new Int32Array(N+2),pr=[];
 for(let i=2;i<=N+1;i++)if(!spf[i]){spf[i]=i;pr.push(i);if(i*i<=N+1)for(let j=i*i;j<=N+1;j+=i)if(!spf[j])spf[j]=i}
 const prime=n=>n>=2&&spf[n]===n,least=n=>n===1?Infinity:spf[n],m=a=>Math.min(least(a-1),least(a+1));
 function labels(a,c){let ls=[];for(let s of [1,-1]){let n=a+s;while(n>1){let q=spf[n];if(q>c)break;ls.push({q,s});while(n%q===0)n/=q}}return ls}
 function event(a,t,c){let e=null;for(let {q,s} of labels(a,c)){let r=s===1?0:q+2,at=t+1+mod(r-t-1,2*q);if(!e||at<e.at||(at===e.at&&q<e.q))e={a,t,q,s,at,b:a-q+1,tau:at-t};}return e}
 function mark(a,X,w){let u=spf[a-1],v=(a-1)/u,q=spf[a+1],r=(a+1)/q;
  let kinds=[];
  if(prime(a+1)&&u<=w&&u>X**.13)kinds.push({kind:"prime",e:1,u,v,n:a+1});
  if(prime(a-1)&&q<=w&&q>X**.13)kinds.push({kind:"prime",e:-1,u:q,v:r,n:a-1});
  if(w<=X**.345){
   if(q>X**.345&&q<=X**.498&&q<r&&prime(r)&&u>X**.251&&u<=w&&u<v&&prime(v))kinds.push({kind:"pair",e:1,u,v,q,r});
   if(u>X**.345&&u<=X**.498&&u<v&&prime(v)&&q>X**.251&&q<=w&&q<r&&prime(r))kinds.push({kind:"pair",e:-1,u:q,v:r,q:u,r:v});
  }
  return kinds
 }
 // Exhaustive residue proof check over a whole even period, for each q.
 let residue={primes:0,sideChecks:0,minusFactorSkipped:0,plusFactorSkipped:0,roughResidues:0};
 for(let ell of pr){if(ell<3)continue;if(ell>2000)break;residue.primes++;
  for(let s of [1,-1]){
   let A=2*ell+ell-s,B=A-ell+1;
   for(let x=B+2;x<A;x+=2){let d=A-x;
    ok(d>=2&&d<=ell-3&&d%2===0,"offset");ok(mod(x,2*ell)===ell-s-d,"residue formula");
    ok((x-1)%ell!==0,"never skip minus-factor");
    if((x+1)%ell===0){ok(s===-1&&d===2,"only plus-factor skip");residue.plusFactorSkipped++}
    else {ok(mod(x,2*ell)>=2&&mod(x,2*ell)<=ell-3,"rough lower half");residue.roughResidues++}
    residue.sideChecks++;
   }
  }
 }
 const rows=[],examples={pairSkip:null,pairVisit:null,primeSkip:null,smallSkip:null,coveredAllSkipped:null,bothOrientations:null,largestCoveredSkip:null,pairSmallSkip:null,pairPlusAllSkipped:null,pairAllSkipped:null},byOwner={},recheck=[];
 for(let X of [100000,1000000,3000000])for(let exponent of [.345,.4]){
  let w=Math.floor(X**exponent),row={X,w,exponent,roots:0,events:0,zero:0,fullyCovered:0,coveredEvents:0,totalGain:0,marks:0,visit:0,skip:0,pairVisit:0,pairSkip:0,primeVisit:0,primeSkip:0,plusVisit:0,plusSkip:0,minusVisit:0,minusSkip:0,selfPlus:0,selfMinus:0,plusSkippedBy3:0,ownerCoprime:0,smallOwner:0,tickChecks:0,coveredPathsWithMarks:0,coveredAllSkipped:0,intervalIdentityChecks:0,thresholdSettings:0,shallowChecks:0,ownerLabels:0};
  let owners=new Set();row.collapsedResidueGroups=0;row.collapsedResiduePoints=0;row.competingWitness=0;row.competingSlowExcluded=0;row.ownerTripleGroups=0;row.ownerTriplePoints=0;row.ownerTripleCapacity=0;row.actualPlusSkipped=0;row.actualPlusSkippedSmall=0;row.ownerSupportPair=0;row.ownerSupportPrime=0;row.maxOffsetsPerLabel=0;row.coveredPlusAllSkipped=0;row.pairSmallOwner=0;row.maxFullPathEvents=0;row.truncatedCoveredPaths=0;
  for(let A=6*Math.ceil(X/6);A<=2*X;A+=6){
   let p=m(A);if(!(p>w&&p*p<=A+1))continue;
   let e0=event(A,3-A/2,p);ok(e0&&e0.q===p,"first canonical");let a=e0.b,t=e0.at,ev=[],found=[],allCovered=true,visitedGain=0,gain=0,actualEvents=0;
   row.roots++;
   while(a>0){let e=event(a,t,w);if(!e)break;
    if(ev.length<100)ev.push(e);
    let lo=Math.max(X,e.b),hi=Math.min(2*X,e.a);
    if(hi>lo){gain+=hi-lo;for(let x=6*Math.ceil((Math.floor(lo)+1)/6);x<=hi;x+=6){
      if(m(x)>w)allCovered=false;
      for(let f of mark(x,X,w)){
       let visit=x===e.a,d=e.a-x,ell=e.q,rec={x,...f,visit,d,owner:ell,ownerSide:e.s,ownerA:e.a,ownerB:e.b,ownerT:e.t,ownerAt:e.at};
       ok(e.b<x&&x<=e.a,"half-open");
       if(visit){ok(ell>=f.u,"visited minimum");if(f.kind==="pair")ok(ell===f.u,"unique semiprime visitor");visitedGain+=ell-1}
       else {ok(d%2===0&&d>=2&&d<=ell-3,"strict interior");
        ok(mod(x,2*ell)===ell-e.s-d,"signed residue");
        if(f.e===1){ok((x-1)%ell!==0&&(x+1)%ell!==0,"plus orientation skip coprime");ok(ell!==f.u&&ell!==3,"plus no self or 3");row.ownerCoprime++;if(ell<=7)row.smallOwner++}
        if(f.e===-1&&ell===f.u)ok(e.s===-1&&d===2,"minus self skip");
       }found.push(rec)
      }
    }}
    row.events++;actualEvents++;a=e.b;t=e.at;
   }
   if(a===0)row.zero++;
   let end=Math.max(X,a),start=Math.min(2*X,e0.b);
   if(start>end){
    ok(gain===start-end,"disjoint clipped gain");
    let expected=[];for(let x=6*Math.ceil((Math.floor(end)+1)/6);x<=start;x+=6)for(let f of mark(x,X,w))expected.push(x+":"+f.kind+":"+f.e);
    ok(expected.sort().join("|")===found.map(f=>f.x+":"+f.kind+":"+f.e).sort().join("|"),"independent physical enumeration");
    row.intervalIdentityChecks++;
   }
   ok(found.filter(f=>f.visit).length<=Math.floor((gain+2*w)/(X**.13-1)),"visit count");
   if(allCovered&&start>end){row.fullyCovered++;row.coveredEvents+=actualEvents;row.maxFullPathEvents=Math.max(row.maxFullPathEvents,actualEvents);if(actualEvents>ev.length)row.truncatedCoveredPaths++;row.totalGain+=gain;
    if(found.length){row.coveredPathsWithMarks++;if(found.every(f=>!f.visit))row.coveredAllSkipped++}
    let snap=()=>({X,w,A,p,first:e0,terminal:a,coverage:[end,start],gain,marks:found,events:ev,eventsTruncated:actualEvents>ev.length});
    for(let f of found){row.marks++;row[f.visit?"visit":"skip"]++;row[f.kind+(f.visit?"Visit":"Skip")]++;row[(f.e===1?"plus":"minus")+(f.visit?"Visit":"Skip")]++;
     if(!f.visit){owners.add(f.owner);byOwner[f.owner]=(byOwner[f.owner]||0)+1;if(f.e===1&&f.owner===f.u)row.selfPlus++;if(f.e===-1&&f.owner===f.u)row.selfMinus++}
     if(f.kind==="pair"&&f.e===1&&!f.visit&&!examples.pairSkip)examples.pairSkip=snap();
     if(f.kind==="pair"&&f.e===1&&f.visit&&!examples.pairVisit)examples.pairVisit=snap();
     if(f.kind==="prime"&&f.e===1&&!f.visit&&!examples.primeSkip)examples.primeSkip=snap();
     if(f.e===1&&!f.visit&&f.owner===5&&!examples.smallSkip)examples.smallSkip=snap();
    }
    let plus=found.filter(f=>f.e===1),plusSkipped=plus.filter(f=>!f.visit);
    row.actualPlusSkipped+=plusSkipped.length;row.actualPlusSkippedSmall+=plusSkipped.filter(f=>f.owner<=7).length;
    if(plus.length&&plus.every(f=>!f.visit))row.coveredPlusAllSkipped++;
    if(plus.some(f=>f.kind==="pair")&&plus.every(f=>!f.visit)&&!examples.pairPlusAllSkipped)examples.pairPlusAllSkipped=snap();
    if(found.some(f=>f.kind==="pair"&&f.e===1)&&found.every(f=>!f.visit)&&!examples.pairAllSkipped)examples.pairAllSkipped=snap();
    let pairSmall=plusSkipped.filter(f=>f.kind==="pair"&&f.owner<=7);row.pairSmallOwner+=pairSmall.length;if(pairSmall.length&&!examples.pairSmallSkip)examples.pairSmallSkip=snap();
    let groups=new Map(),collapsed=new Map(),offsets=new Map(),pairSupport=new Set(),primeSupport=new Set();
    for(let f of plusSkipped){
     let {u,q,owner:ell,ownerSide:s,d,x,kind}=f;
     ok(ell!==u&&(kind!=="pair"||ell!==q),"distinct owner primes");
     ok(mod(x+ s+d,ell)===0&&mod(x-1,u)===0&&mod(x,6)===0,"triple congruence");
     if(kind==="pair"){ok(mod(x+1,q)===0,"pair side congruence");pairSupport.add(q+","+u)}else primeSupport.add(String(u));
     let key=[kind,u,q||0,ell,s,d].join(","),M=6*u*ell*(q||1),a=mod(x,M),g=groups.get(key)||{M,a,points:[]};
     ok(g.M===M&&g.a===a,"CRT residue");g.points.push(x);groups.set(key,g);
     let j=mod(x,2*ell);ok(j>=2&&j<=ell-3&&j%2===0,"collapsed owner residue");
     let dp=ell-1-j,dm=ell+1-j;ok(d===(s===1?dp:dm),"two possible signed offsets");
     let ck=[kind,u,q||0,ell,j].join(","),cg=collapsed.get(ck)||{M,a,points:[]};ok(cg.a===a&&cg.M===M,"collapsed CRT");cg.points.push(x);collapsed.set(ck,cg);
     if(mod(d,u)===0||mod(d+2,u)===0){
      let us=mod(d,u)===0?-1:1,ut=f.ownerT+1+mod((us===1?0:u+2)-f.ownerT-1,2*u);
      ok(f.ownerAt<ut||(f.ownerAt===ut&&ell<u),"actual witness competitor");
      row.competingWitness++;
      if(ell-1>=8*u){ok(4*(f.ownerAt-f.ownerT)<=ell-1,"slow owner forbidden");row.competingSlowExcluded++}
     }
     let base=[kind,u,q||0,ell].join(","),o=offsets.get(base)||new Set();o.add(s+","+d);offsets.set(base,o);
    }
    for(let {M,a,points} of groups.values()){let capacity=Math.floor((start-a)/M)-Math.floor((end-a)/M);ok(new Set(points).size===points.length&&points.length<=capacity,"exact raw owner CRT capacity");row.ownerTripleGroups++;row.ownerTriplePoints+=points.length;row.ownerTripleCapacity+=capacity;}
    for(let {M,a,points} of collapsed.values()){let capacity=Math.floor((start-a)/M)-Math.floor((end-a)/M);ok(new Set(points).size===points.length&&points.length<=capacity,"collapsed exact CRT capacity");row.collapsedResidueGroups++;row.collapsedResiduePoints+=points.length}
    row.ownerSupportPair+=pairSupport.size;row.ownerSupportPrime+=primeSupport.size;for(let o of offsets.values())row.maxOffsetsPerLabel=Math.max(row.maxOffsetsPerLabel,o.size);
    if(found.length>=2&&found.every(f=>!f.visit)&&!examples.coveredAllSkipped)examples.coveredAllSkipped=snap();
    if(found.some(f=>f.e===1&&!f.visit)&&found.some(f=>f.e===-1&&!f.visit)&&!examples.bothOrientations)examples.bothOrientations=snap();
    if(found.filter(f=>!f.visit).length>(examples.largestCoveredSkip?.marks.filter(f=>!f.visit).length||0)&&ev.length<100)examples.largestCoveredSkip=snap();
    // Group actual footprints by threshold Q; low runs merged and clipped.
    for(let Q of [11,31,Math.max(11,Math.floor(Math.sqrt(w)))])if(ev.length<100){
     let blocks=[],cur=null;for(let e of ev){
      let lo=Math.max(end,e.b),hi=Math.min(start,e.a);if(hi<=lo)continue;
      if(e.q<Q){if(cur){ok(cur.lo===hi,"consecutive low");cur.lo=lo}else{cur={lo,hi,high:false};blocks.push(cur)}}
      else{cur=null;blocks.push({lo,hi,high:true,q:e.q})}
     }
     ok(blocks.reduce((s,b)=>s+b.hi-b.lo,0)===gain,"block tiling");
     let Hn=blocks.filter(b=>b.high).length;ok(Hn<=Math.floor((gain+2*w)/(Q-1)),"high block count");
     ok(blocks.length<=2*Hn+1,"low blocks bound");
     for(let f of found){let bs=blocks.filter(b=>b.lo<f.x&&f.x<=b.hi);ok(bs.length===1,"owner block");if(bs[0].high){ok(bs[0].q===f.owner,"high block owner");row.shallowChecks++}}
     row.thresholdSettings++;
    }
   }
   if(row.tickChecks<200&&actualEvents===ev.length){let a1=e0.b,t1=e0.at;for(let e of ev){let ls=labels(a1,w),q=0,s=0;do{t1++;let side=t1%2===0?1:-1;for(let l of ls)if(l.s===side&&mod(side===1?t1:t1-2,l.q)===0&&(!q||l.q<q)){q=l.q;s=side}}while(!q);ok(q===e.q&&s===e.s&&t1===e.at&&a1===e.a,"tick");a1-=q-1}ok(a1===a&&!labels(a,w).length||a===0,"tick terminal");row.tickChecks++}
  }
  row.ownerLabels=owners.size;rows.push(row)
 }
 return {N,residue,rows,examples,byOwner}
}
console.log(JSON.stringify(roundFive(),null,2));
