function audit(){
const A=(c,m)=>{if(!c)throw Error(m)},d=q=>q%6===1?q-1:q+1,mod=(a,b)=>(a%b+b)%b;
const N=4000000,spf=new Int32Array(N+2),pr=[];
for(let i=2;i<spf.length;i++)if(!spf[i]){spf[i]=i;pr.push(i);if(i*i<spf.length)for(let j=i*i;j<spf.length;j+=i)if(!spf[j])spf[j]=i}
const p=x=>Math.min(spf[x-1],spf[x+1]), twin=x=>spf[x-1]===x-1&&spf[x+1]===x+1;
const isqrt=n=>Math.floor(Math.sqrt(n)),ceilroot=n=>Math.ceil(Math.sqrt(n));
const W=[5,7,11,13,17,19,23],qr=W.map(q=>new Set(Array.from({length:q},(_,i)=>i*i%q)));
function fw(n){let M=ceilroot(n);while(M%2!==((n+1)/2)%2||((M%3===0)!==(n%3===2))||W.some((q,i)=>!qr[i].has(mod(M*M-n,q))))M++;return M-ceilroot(M*M-n)}
function ledger(J,h,starts){
 const V=Array.from({length:h/6},(_,i)=>J+6*(i+1)),b=h+1,z=ceilroot(J+h+1),max=Math.max(b,z),qs=pr.filter(q=>q>=5&&q<=max);
 // no full SPF used in initial policy: compute all allowed low labels by divisibility only
 const lab=V.map(x=>qs.filter(q=>q<=b&&x*x%q===1));
 let R=V.map(()=>true),E=V.map(x=>starts.has(x)),U=R.map((_,i)=>!E[i]),capture=new Map(),loss=new Set(),reach=E.slice(),atB=null,late=0,rows=[];
 const init=U.filter(Boolean).length;
 for(let q of qs){
  let reach1=V.map(x=>starts.has(x));
  if(q>b)reach1=reach.slice();else for(let i=V.length-1;i>=0;i--)if(reach1[i])for(let r of lab[i]){if(r>q)break;let j=i-d(r)/6;if(j>=0)reach1[j]=true}
  let R1=R.map((v,i)=>v&&V[i]%q!==1&&V[i]%q!==q-1),E1=R1.map((v,i)=>v&&reach1[i]),U1=R1.map((v,i)=>v&&!reach1[i]),C=0,D=0;
  for(let i=0;i<V.length;i++){let c=E1[i]&&!(E[i]&&R1[i]),l=U[i]&&!R1[i];A(+U[i]===+U1[i]+ +c+ +l,"conservation");if(c){A(!capture.has(V[i])&&!loss.has(V[i]),"capture once");capture.set(V[i],q);C++}if(l){A(!capture.has(V[i])&&!loss.has(V[i]),"loss once");loss.add(V[i]);D++}}
  if(q>b){A(C===0,"late control");late+=C}
  if(C||D)rows.push([q,C,D,U1.filter(Boolean).length]);
  R=R1;E=E1;U=U1;reach=reach1;
  if(q<=b)atB=V.filter((x,i)=>E[i]&&!starts.has(x));
 }
 A(init===capture.size+loss.size+U.filter(Boolean).length,"total conservation");
 let final=V.filter((x,i)=>E[i]&&!starts.has(x));A(final.every(twin),"terminal check");A(final.every(x=>capture.has(x)),"captured terminal");
 return {initial:init,captures:capture.size,loss:loss.size,remaining:U.filter(Boolean).length,late,atB:atB??[],survivors:final.length,earlyDeaths:capture.size-(atB??[]).length,lateDeaths:(atB??[]).length-final.length,rows,capture:[...capture],final};
}
function inv(a,M){let x=1,y=0,b=M;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}return a===1?mod(x,M):null}
const primeCount=(u,v)=>pr.filter(q=>q>u&&q<=v).length;
function match(items){
 const right=new Map(),left=new Map();
 function aug(i,seen){for(let q of items[i].Q){if(seen.has(q))continue;seen.add(q);if(!right.has(q)||aug(right.get(q),seen)){right.set(q,i);left.set(i,q);return true}}return false}
 for(let i=0;i<items.length;i++)aug(i,new Set());
 let L=new Set(items.map((_,i)=>i).filter(i=>!left.has(i))),R=new Set(),todo=[...L];
 while(todo.length){let i=todo.pop();for(let q of items[i].Q){if(R.has(q))continue;R.add(q);if(right.has(q)&&!L.has(right.get(q))){let j=right.get(q);L.add(j);todo.push(j)}}}
 A(L.size-R.size===items.length-right.size,"Hall deficit witness");
 return {matching:right.size,deficit:items.length-right.size,witness:[...L].map(i=>items[i]),union:[...R].sort((a,b)=>a-b)}
}
function old(items,b){let v=items.map(a=>a.deadline).sort((a,b)=>a-b);return Math.max(0,...v.map((x,i)=>i+1-primeCount(b,x)))}
function candidates(x,b,M,width){
 let sides=[x-1,x+1].map(n=>({n,F:fw(n)})),deadline=Math.max(...sides.map(a=>a.F)),Q=[];
 for(let q of pr){if(q<=b)continue;if(q>deadline)break;let iq=inv(q%M,M);if(iq===null)throw Error("nonunit late prime");
 let u=b+1+width*Math.floor((q-b-1)/width),v=u+width-1;
 if(sides.some(({n,F})=>{if(q>F)return false;let lo=Math.max(u,Math.ceil(n/v)),hi=Math.floor(n/u);let r=mod((n%M)*iq,M);return lo+mod(r-lo,M)<=hi}))Q.push(q)
 }
 return {x,deadline,Q}
}
let totals=[],example=null,exampleNoEmpty=null,unionExample=null,strict=0,positive=0,nontrivial=0,wholeOldZero=0,checks=0;
for(let [base,h] of [[100002,120],[500004,300],[1200000,480],[2400000,720],[3600000,960]]){
 let t={base,h,windows:0,captures:0,loss:0,remaining:0,earlyDeaths:0,lateDeaths:0,survivors:0,lateControl:0,allStartCapture:0,allStartLoss:0,atB:0,strict:0,positive:0,nontrivial:0};
 for(let k=0;k<80;k++){
  let J=base+6*137*k,V=Array.from({length:h/6},(_,i)=>J+6*(i+1));
  // predetermined starts: last quarter, every other site, plus top
  let S=new Set(V.filter((x,i)=>i>=Math.floor(3*V.length/4)&&i%2===0));S.add(V[V.length-1]);
  let a=ledger(J,h,S),control=ledger(J,h,new Set(V));t.windows++;for(let key of ["captures","loss","remaining","earlyDeaths","lateDeaths","survivors"])t[key]+=a[key];t.atB+=a.atB.length;t.lateControl+=a.late;t.allStartCapture+=control.captures;t.allStartLoss+=control.loss;
  let b=h+1;
  for(let [M,width] of [[210,12],[210,6],[330,12],[2310,30],[2310,12]]){
   let items=a.atB.map(x=>candidates(x,b,M,width));for(let it of items){checks++;if(!twin(it.x))A(it.Q.includes(p(it.x)),"true least factor retained")}
   const z=match(items),o=old(items,b);A(z.deficit>=o&&z.deficit<=a.survivors,"valid Hall bound");
   if(z.deficit>o){strict++;t.strict++;if(!example)example={J,h,starts:[...S],M,width,old:o,items,match:z,ledger:a}}
   if(z.deficit>0){positive++;t.positive++}
   let nonempty=items.filter(it=>it.Q.length>0&&it.deadline>b);let z2=match(nonempty),o2=old(nonempty,b);
   if(z2.deficit>o2&&z2.deficit>0){nontrivial++;t.nontrivial++;if(o===0)wholeOldZero++;if(!exampleNoEmpty)exampleNoEmpty={J,h,starts:[...S],M,width,old:o2,wholeOld:o,items:nonempty,match:z2,ledger:a}}
   let uni=new Set(items.flatMap(it=>it.Q));if(items.length>=2&&uni.size<primeCount(b,Math.max(...items.map(i=>i.deadline)))&&!unionExample)unionExample={J,h,M,width,items,unionSize:uni.size,oldCapacity:primeCount(b,Math.max(...items.map(i=>i.deadline)))}
  }
 }totals.push(t)
}
return {totals,checks,strict,positive,nontrivial,wholeOldZero,example,exampleNoEmpty,unionExample}
}
console.log(JSON.stringify(audit(),null,2));
