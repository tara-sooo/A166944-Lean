function round3(){
 const ok=(c,m)=>{if(!c)throw Error(m)},mod=(a,b)=>(a%b+b)%b,d=q=>q%6===1?q-1:q+1;
 const N=12000000,spf=new Int32Array(N+2),ps=[];
 for(let i=2;i<=N+1;i++)if(!spf[i]){spf[i]=i;ps.push(i);if(i*i<=N+1)for(let j=i*i;j<=N+1;j+=i)if(!spf[j])spf[j]=i}
 const m=x=>Math.min(spf[x-1],spf[x+1]),tw=x=>spf[x-1]===x-1&&spf[x+1]===x+1;
 const W=[5,7,11,13,17,19,23],QR=W.map(q=>new Set(Array.from({length:q},(_,i)=>i*i%q)));
 function f(n){let s=Math.ceil(Math.sqrt(n));while(s%2!==((n+1)/2)%2||(s%3===0)!==(n%3===2)||W.some((q,i)=>!QR[i].has(mod(s*s-n,q))))s++;return s-Math.ceil(Math.sqrt(s*s-n))}
 function inv(a,M){for(let t=1;t<M;t++)if(a*t%M===1)return t;throw Error("inverse")}
 function rough(x,w){return !ps.some(q=>q<=w&&((x-1)%q===0||(x+1)%q===0))}
 function capture(J,h,w,S){
  const V=Array.from({length:h/6},(_,i)=>J+6*(i+1)),reach=new Set(S),R=new Set(V),C=new Map(),D=new Set(),initial=V.length-S.size;
  for(let q of ps){if(q<5)continue;if(q>w)break;const old=new Set(reach),oldR=new Set(R);
   for(let x of V)if(x%q===1||x%q===q-1)R.delete(x);
   for(let i=V.length-1;i>=0;i--){let x=V[i];if(!reach.has(x))continue;for(let r of ps){if(r<5)continue;if(r>q)break;let y=x-d(r);if(y>J&&(x%r===1||x%r===r-1))reach.add(y)}}
   for(let x of V){let u=oldR.has(x)&&!old.has(x),v=R.has(x)&&!reach.has(x),c=R.has(x)&&reach.has(x)&&!(oldR.has(x)&&old.has(x)),dd=u&&!R.has(x);ok(+u===+v+ +c+ +dd,"stage conservation");if(c){ok(!C.has(x)&&!D.has(x),"capture once");C.set(x,q)}if(dd){ok(!C.has(x)&&!D.has(x),"loss once");D.add(x)}}
  }
  const A=V.filter(x=>R.has(x)&&reach.has(x)&&!S.has(x)),remaining=V.filter(x=>R.has(x)&&!reach.has(x)).length;ok(initial===C.size+D.size+remaining,"total conservation");return {A,C,loss:D.size,remaining}
 }
 function candidates(x,w,M,width,primeOnly){
  const sides=[x-1,x+1].map(n=>({n,F:f(n)})),Q=[],signed=[];
  for(let q of ps){if(q<=w)continue;if(q>Math.max(...sides.map(s=>s.F)))break;let u=w+1+width*Math.floor((q-w-1)/width),v=u+width-1,iq=inv(q%M,M);
   for(let {n,F} of sides){if(q>F)continue;let lo=Math.max(q,Math.ceil(n/v)),hi=Math.floor(n/u),a=mod(n*iq,M),r0=lo+mod(a-lo,M),hit=null;
    for(let r=r0;r<=hi;r+=M){if(!primeOnly||(n>=q**3?spf[r]>=q:spf[r]===r)){hit=r;break}}
    if(hit!==null)signed.push({q,s:n-x,n,F,u,v,lo,hi,r:hit,slack:q*hit-n});
   }if(signed.some(z=>z.q===q))Q.push(q)
  }return {x,Q,signed}
 }
 function deficit(items){
  const mt=new Map(),left=new Map();
  function aug(i,seen){for(let q of items[i].Q){if(seen.has(q))continue;seen.add(q);if(!mt.has(q)||aug(mt.get(q),seen)){mt.set(q,i);left.set(i,q);return true}}return false}
  for(let i=0;i<items.length;i++)aug(i,new Set());
  const B=new Set(items.map((_,i)=>i).filter(i=>!left.has(i))),R=new Set(),stack=[...B];while(stack.length){let i=stack.pop();for(let q of items[i].Q){if(R.has(q))continue;R.add(q);if(mt.has(q)&&!B.has(mt.get(q))){B.add(mt.get(q));stack.push(mt.get(q))}}}ok(B.size-R.size===items.length-mt.size,"matching");return {deficit:B.size-R.size,B:[...B].map(i=>items[i]),union:[...R].sort((a,b)=>a-b)}
 }
 // New radius: consecutive 6-lattice hits of q have gaps 2q±2 and 4q∓2.
 let sep=0;for(let q of ps){if(q<5)continue;if(q>2000)break;let hit=[];for(let x=0;x<6*q;x+=6)if(x%q===1||x%q===q-1)hit.push(x);ok(hit.length===2,"two hits");let a=hit[1]-hit[0],b=6*q-a;ok(Math.min(a,b)===(q%6===1?2*q-2:2*q+2),"exact spacing");sep++}
 let totals=[],example=null,nonemptyExample=null,strict=0,positives=0,checks=0;
 for(let [base,h] of [[200004,240],[800004,480],[2000004,720],[5000004,1200],[9000000,1800]]){
  let w=h/2+1,b=h+1,t={base,h,w,windows:0,captures:0,loss:0,remaining:0,atW:0,atB:0,trueAtW:0,lateDeaths:0,strict:0,positive:0,nonemptyStrict:0};
  for(let k=0;k<48;k++){
   let J=base+6*137*k,V=Array.from({length:h/6},(_,i)=>J+6*(i+1)),S=new Set(V.filter((x,i)=>i>=Math.floor(3*V.length/4)&&i%2===0));S.add(V.at(-1));let a=capture(J,h,w,S),ab=capture(J,h,b,S);t.windows++;t.captures+=a.C.size;t.loss+=a.loss;t.remaining+=a.remaining;t.atW+=a.A.length;t.atB+=ab.A.length;t.trueAtW+=a.A.filter(tw).length;t.lateDeaths+=a.A.filter(x=>!tw(x)).length;
   for(let [M,width] of [[210,12],[330,12],[2310,24]]){
    let items=a.A.map(x=>candidates(x,w,M,width,true)),oldItems=ab.A.map(x=>candidates(x,b,M,width,true));
    for(let it of items){checks++;if(!tw(it.x))ok(it.Q.includes(m(it.x)),"actual factor retained")}
    let z=deficit(items),z0=deficit(oldItems);ok(z.deficit<=a.A.filter(tw).length&&z0.deficit<=ab.A.filter(tw).length,"valid bounds");
    if(z.deficit>0){positives++;t.positive++}
    if(z.deficit>z0.deficit){strict++;t.strict++;if(!example)example={J,h,w,b,S:[...S],M,width,newBound:z.deficit,oldBound:z0.deficit,items,oldItems,witness:z}}
    let nonempty=items.filter(it=>it.Q.length),zz=deficit(nonempty);
    if(zz.deficit>z0.deficit&&zz.deficit>0&&zz.union.some(q=>q<=b)){
     t.nonemptyStrict++;if(!nonemptyExample)nonemptyExample={J,h,w,b,S:[...S],M,width,newBound:zz.deficit,oldBound:z0.deficit,items,oldItems,witness:zz,captures:zz.B.map(it=>[it.x,a.C.get(it.x)])};
    }
   }
  }totals.push(t)
 }
 // Actual canonical clock; event oracle uses all permitted labels, not greedy minimum.
 function labels(x,cap){let a=[];for(let side of [1,-1]){let n=x+side;while(n>1){let q=spf[n];if(q>cap)break;a.push([q,side]);while(n%q===0)n/=q}}return a}
 function next(x,t,cap){let out=null;for(let [q,s] of labels(x,cap)){let phase=s===1?0:q+2,tt=t+1+mod(phase-t-1,2*q);if(!out||tt<out.t||(tt===out.t&&q<out.q))out={q,s,t:tt}}return out}
 function clock(A,p,after=p){let x=A,t=3-A/2,count=0,first=null,wait=0,high=0;while(x>0){let a=next(x,t,count?after:p);if(!a)break;let tau=a.t-t;if(!count){ok(a.q===p,"first minimum");first={...a,tau,k:(A+a.s)/p,afterHeight:2*a.t+x-p+1}}
  else{ok(tau<=2*m(x)||x%6!==0,"local wait");if(a.q>after)high++}
  x-=a.q-1;t=a.t;count++;wait+=tau;ok(x>=0&&2*t+x>=0,"clock height");
 }return {terminal:x,count,first,wait,high,t}}
 let records=[],prior=3,recNonTwin=0,allCut=0;for(let x=6;x<=N;x+=6){let p=m(x);if(p<=prior)continue;let r=prior,a=clock(x,p),b=clock(x,p,r);ok(a.terminal===0&&b.terminal===0,"record zero both");if(!tw(x))recNonTwin++;
  if(p>7){let k=a.first.k,side=a.first.s,fast=side===1?k%4===1:k%4===3;let tau=side===1?(fast?(p-7)/2:(3*p-7)/2):(fast?(p-1)/2:(3*p-1)/2);ok(a.first.tau===tau,"clock closed form");allCut++}
  records.push({x,p,prior:r,twin:tw(x),first:a.first,events:a.count,lowerCapEvents:b.count});prior=p
 }
 // Real rough nonrecord controls: compare ordinary p-capped paths and the stronger record-specific suffix cap.
 let control={sources:0,nonTwin:0,positiveTerminal:0,zero:0,formula:0,examples:[]};
 for(let x=100002;x<=N;x+=6006){let p=m(x);if(p<=7||tw(x))continue;let a=clock(x,p),k=a.first.k,s=a.first.s,fast=s===1?k%4===1:k%4===3;let tau=s===1?(fast?(p-7)/2:(3*p-7)/2):(fast?(p-1)/2:(3*p-1)/2);ok(a.first.tau===tau,"control first clock");control.sources++;control.nonTwin++;control.formula++;if(a.terminal){control.positiveTerminal++;if(control.examples.length<3)control.examples.push({x,p,terminal:a.terminal,first:a.first})}else control.zero++
 }
 // Test record-aware approximate prime-product completion on predetermined rough nonrecord controls.
 const fake=[];for(let w of [31,61,101,151]){
  const base=6*Math.floor(w**3.1/6),M=210,ell=11,width=Math.ceil(w**.8),tot={w,base,width,points:0,eligible:0,primeFake:0,smallerMarked:0,greater:0,examples:[]};
  for(let i=0;i<600;i++){let x=base+6*i;if(x+1>N||m(x)<=w)continue;if(tot.points>=12)break;tot.points++;
   for(let q of ps){if(q<2*w)continue;if(q>3*w)break;let u=w+1+width*Math.floor((q-w-1)/width),v=u+width-1;if(u<=w||v>4*w)continue;
    let witness=null,marked=null;for(let n of [x-1,x+1]){if(q>f(n))continue;let lo=Math.max(q,Math.ceil(n/v)),hi=Math.floor(n/u),a=mod(n*inv(q%M,M),M);tot.eligible++;
     for(let r=lo+mod(a-lo,M);r<=hi;r+=M){if(spf[r]!==r||q*r===n)continue;let y=q*r-(n-x),other=q*r-2*(n-x);if(y%6!==0)throw Error("fake lattice");if(y<x){if(other%ell!==0)continue;ok(other>ell,"proper small factor");marked={x,n,q,r,y,ell,slack:q*r-n};witness=marked;break}else if(!witness)witness={x,n,q,r,y,slack:q*r-n};}
     if(witness){tot.primeFake++;if(marked)tot.smallerMarked++;else tot.greater++;if(tot.examples.length<3)tot.examples.push(witness);witness=null;marked=null}
    }
   }
  }fake.push(tot)
 }
 return {sep,totals,checks,strict,positives,example,nonemptyExample,recordCount:records.length,firstRecords:records.slice(0,12),lastRecords:records.slice(-12),recNonTwin,clockFormulaChecks:allCut,control,fake}
}
console.log(JSON.stringify(round3(),null,2));
