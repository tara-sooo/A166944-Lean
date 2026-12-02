// U1 round two: run node round-two-audit.mjs
// z is a finite control, not the asymptotic X^epsilon. Proxy sums are exact BigInt; smooth sums are numerical.
function audit(X,z) {
 const limit=2*X+2, spf=new Int32Array(limit+1);
 for(let p=2;p<=limit;p++)if(!spf[p])for(let m=p;m<=limit;m+=p)if(!spf[m])spf[m]=p;
 function factor(n){const p=[];let squarefree=true;while(n>1){const q=spf[n];n/=q;p.push(q);if(n%q===0)squarefree=false;}return {p,squarefree};}
 function subsets(ps){let r=[{d:1,k:0,score:0}];for(const p of ps)r=r.concat(r.map(o=>({d:o.d*p,k:o.k+1,score:o.score+Math.round(1000*Math.log(p))})));return r;}
 function step(t){if(t<=0)return 0;if(t>=1)return 1;const a=Math.exp(-1/t),b=Math.exp(-1/(1-t));return a/(a+b);}
 function f(t){return step((t-.205)/.005)*step((.245-t)/.005);}
 const L=Math.log(X), logD=.5*L-Math.sqrt(L), minp=X**.32;
 const stats=Array.from({length:4},()=>({n:0,groups:0,active:0,plateau:0,proxy:"0",sum:0,absAfter:0,absBefore:0}));
 let nW=0,maxErr=0;
 for(let n=X+1;n<=2*X;n++){
  const m=factor(n+2);if(!m.squarefree||m.p[0]<=minp||m.p.length%2!==1)continue;
  nW++;
  const v=factor(n);if(!v.squarefree)continue;
  if(n%2===0)throw Error("even n");
  const k=Math.min(3,v.p.filter(p=>p<=z).length), P=v.p.slice(0,k),rest=v.p.slice(k), all=subsets(v.p), ps=subsets(P),cs=subsets(rest),t=stats[k];t.n++;
  const sgn=j=>j%2?-1:1;
  const proxy=d=>d>X**.2&&d<X**.25?BigInt(1+(n/d)%101):0n;
  const weight=d=>f(Math.log(d)/L)*Math.max(0,Math.log(n/d)-logD);
  let p0=0n,p1=0n,S0=0,S1=0,abs=0;
  for(const d of all){const sign=sgn(v.p.length-d.k);p0+=BigInt(sign)*proxy(d.d);const w=weight(d.d);S0+=sign*w;t.absBefore+=w;}
  for(const c of cs){
   const arr=ps.map(q=>({d:c.d*q.d,k:q.k,score:c.score+q.score}));
   let r=0,rp=0n,aff=0n;
   for(const o of arr){const sign=sgn(k-o.k);r+=sign*weight(o.d);rp+=BigInt(sign)*proxy(o.d);aff+=BigInt(sign)*BigInt(100000-o.score);}
   const s=sgn(rest.length-c.k);p1+=BigInt(s)*rp;S1+=s*r;abs+=Math.abs(r);t.groups++;
   if(arr.some(o=>weight(o.d)>0))t.active++;
   if(k>=2&&arr.every(o=>Math.log(o.d)/L>=.21&&Math.log(o.d)/L<=.24)){
    if(aff!==0n||Math.abs(r)>1e-10)throw Error("plateau finite difference");
    t.plateau++;
   }
  }
  if(p0!==p1)throw Error("exact signed proxy");
  const err=Math.abs(S0-S1);maxErr=Math.max(maxErr,err);if(err>1e-9)throw Error("smooth signed sum");
  t.proxy=String(BigInt(t.proxy)+p0);t.sum+=S0;t.absAfter+=abs;
 }
 return {X,z,nW,maxErr,stats};
}
console.log(JSON.stringify([[65536,13],[262144,19],[1048576,31]].map(a=>audit(...a)),null,2));
