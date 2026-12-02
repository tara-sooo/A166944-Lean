// True least-label relaxed packing, thinned for local prime/cofactor gap consequences of finite twins; fictional relay time e/2.
function spacingPackingAudit(){
const check=(b,m)=>{if(!b)throw Error(m)},scales=[12000,120000,1200000,6000000],max=scales.at(-1)+2,spf=new Int32Array(max+1),pr=[];
for(let n=2;n<=max;n++){if(!spf[n]){spf[n]=n;pr.push(n)}for(let p of pr){if(p>spf[n]||p*n>max)break;spf[p*n]=p}}
const least=x=>Math.min(x-1===1?Infinity:spf[x-1],spf[x+1]),mod=(a,b)=>((a%b)+b)%b,d=p=>p%6===1?p-1:p+1;
function factors(n,w){let a=[];while(n>1){let q=spf[n];if(q>w)break;a.push(q);while(n%q===0)n/=q}return a}
function race(x,t,w){let bt=Infinity,bq=Infinity;for(let [v,odd] of [[x+1,false],[x-1,true]])for(let q of factors(v,w)){let j=t+1+mod((odd?q+2:0)-t-1,2*q);if(j<bt||j===bt&&q<bq){bt=j;bq=q}}return [bt,bq]}
function packing(X,Y){let lo=X/4,N=(X-lo)/6,F=new Int32Array(N+1),take=new Int32Array(N+1);for(let j=1;j<=N;j++){F[j]=F[j-1];let p=least(lo+6*j);if(p<Y||p>4*Y)continue;let k=j-d(p)/6;if(k>=0&&d(p)+F[k]>=F[j]){F[j]=d(p)+F[k];take[j]=p}}let a=[];for(let j=N;j>0;){let p=take[j];if(p){a.push({x:lo+6*j,p,d:d(p)});j-=d(p)/6}else j--}return a}

// Filter the optimal packing to satisfy the *local* numerical consequences of finite twins:
// prime cofactors, distinct label gaps >=4, same-label cofactor gaps >=4.
// This does not assume actual twin primes are finite in the tested range.
function thin(a){
let weight=new Map();for(const v of a)weight.set(v.p,(weight.get(v.p)||0)+v.d);
const ps=[...weight.keys()].sort((a,b)=>a-b),allow=new Set();
for(let i=0;i<ps.length;i++){
if(i+1<ps.length&&ps[i+1]-ps[i]===2){
check(i+2===ps.length||ps[i+2]-ps[i+1]!==2,"prime triple outside 3,5,7");
allow.add(weight.get(ps[i])>=weight.get(ps[i+1])?ps[i]:ps[i+1]);i++;
}else allow.add(ps[i])}
const prev=new Map(),res=[];
for(const v of a){let p=v.p;if(!allow.has(p))continue;let s=mod(v.x,p)===1?1:-1,cf=(v.x-s)/p;if(cf<=1||spf[cf]!==cf)continue;
let old=prev.get(p);if(old&&old.cf-cf<4)continue;
if(old)check(old.x-v.x>=4*p-2,"finite-twin local gap");
prev.set(p,{cf,x:v.x});res.push(v)}
const used=[...new Set(res.map(v=>v.p))].sort((a,b)=>a-b);for(let j=1;j<used.length;j++)check(used[j]-used[j-1]>=4,"label gaps");
return res;
}

function roughBatch(a){let groups=new Map(),pmin=Infinity,cofactorPrime=0;for(let v of a){let p=v.p,s=mod(v.x,p)===1?1:-1,cf=(v.x-s)/p;check(least(v.x)===p&&Number.isInteger(cf),"least pin");check(cf===1||spf[cf]>=p,"rough cofactor");check(spf[v.x+s]>=p,"rough other side");if(cf>1&&spf[cf]===cf)cofactorPrime++;pmin=Math.min(p,pmin);if(!groups.has(p))groups.set(p,[]);groups.get(p).push({...v,cf})}let minRatio={},batchCount={},minGap=Infinity;for(let K of [2,5,10,20,50]){let min=Infinity,count=0;for(let [p,z] of groups){check(new Set(z.map(v=>v.cf)).size===z.length,"distinct cf");for(let j=1;j<z.length;j++){check(z[j-1].x-z[j].x>=p-1,"gap");minGap=Math.min(minGap,(z[j-1].x-z[j].x)/p)}for(let j=0;j+K<z.length;j+=K){min=Math.min(min,(z[j].x-z[j+K].x)/(p*K*Math.log(K)**2));count++}}minRatio[K]=Number.isFinite(min)?min:null;batchCount[K]=count}return {labels:groups.size,cofactorPrime,minGapRatio:Number.isFinite(minGap)?minGap:null,minRatio,batchCount}}
function replay(a,X,Y,requireSlow){let i0=a.findIndex(v=>v.p>=3.8*Y);if(i0<0)i0=a.findIndex(v=>v.p===Math.max(...a.map(v=>v.p)));let A=a[i0].x,w=a[i0].p,t=3-A/2,lastLanding=A,sel=[],relay=0,relayTime=0,skipped=0,fastSkipped=0,wrongWinner=0;
for(let i=i0;i<a.length;i++){let v=a[i];if(v.p>w){skipped++;continue}let e=lastLanding-v.x;check(e>=0&&e%2===0,"relay geometry");let rt=e/2,n=t+rt,[j,q]=race(v.x,n,w);if(q!==v.p){wrongWinner++;continue}let tau=j-n;if(i!==i0&&requireSlow&&4*tau<=q-1){fastSkipped++;continue}check(q===least(v.x)&&tau>=1&&tau<=2*q,"true local race");sel.push({x:v.x,p:q,d:q-1,t:j,tau,e,rt});relay+=e;relayTime+=rt;lastLanding=v.x-q+1;t=j}
let D=sel.reduce((s,v)=>s+v.d,0),slowD=sel.filter(v=>4*v.tau>v.d).reduce((s,v)=>s+v.d,0);check(A-lastLanding===D+relay&&relayTime===relay/2&&t-(3-A/2)<=3*(D+relay),"time ledger");
return {A,w,n:sel.length,D,slowD,relay,relayTime,skipped,wrongWinner,fastSkipped,span:A-lastLanding,ratio:D/(A-lastLanding),rough:roughBatch(sel),first:sel.slice(0,4),last:sel.slice(-4)}}
let result=[];
for(let X of scales){let Y=Math.max(5,Math.floor(Math.sqrt(X)/8)),a=thin(packing(X,Y));result.push({X,Y,packingN:a.length,packingD:a.reduce((s,v)=>s+v.d,0),rough:roughBatch(a),clockRelaxed:replay(a,X,Y,false),clockSlowRelaxed:replay(a,X,Y,true)})}
return result
}
console.log(JSON.stringify(spacingPackingAudit(),null,2));
