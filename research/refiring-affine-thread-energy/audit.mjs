/* Single-orbit affine-thread finite audit. Actual paths and separately marked arithmetic controls. */
function main(){
const check=(b,m)=>{if(!b)throw new Error(m)};
const max=240005,spf=new Int32Array(max+1),pr=[];
for(let i=2;i<=max;i++){if(!spf[i]){spf[i]=i;pr.push(i)}for(const q of pr){if(q>spf[i]||i*q>max)break;spf[i*q]=q}}
const lpf=x=>x===1?Infinity:spf[x];
const least=x=>Math.min(lpf(x-1),lpf(x+1));
const mod=(x,p)=>((x%p)+p)%p;
const sign=(x,p)=>{const s=mod(x,p);check(s===1||s===p-1,"source pin");return s===1?1:-1};
const dG=p=>p%6===1?p-1:p+1;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let r=a%b;a=b;b=r}return a};
function factors(x,w){let r=[];while(x>1){const p=spf[x];if(p>w)break;r.push(p);while(x%p===0)x/=p}return r}
function greedy(A,w){const ev=[];let x=A;while(x){let p=least(x);if(p>w)break;let d=dG(p);ev.push({x,p,d});x-=d;check(x>=0&&x%6===0,"greedy descent")}return ev}
function chrono(A,tick=false){let x=A,t=3-A/2,w=least(A);const ev=[];while(x&&least(x)<=w){let best=Infinity,qbest=Infinity;
if(tick){for(let j=t+1;;j++){let g=j%2===0?gcd(j,x+1):gcd(j-2,x-1);let p=lpf(g);if(p<=w){best=j;qbest=p;break}}}
else for(const [v,odd] of [[x+1,false],[x-1,true]])for(const q of factors(v,w)){let a=odd?q+2:0,j=t+1+mod(a-t-1,2*q);if(j<best||(j===best&&q<qbest)){best=j;qbest=q}}
let p=qbest,d=p-1,tau=best-t;check(Number.isFinite(best)&&tau>=1&&tau<=2*p,"arrival");const s=sign(x,p);check(mod(best-s-1,p)===0,"clock pin");ev.push({x,p,d,t:best,tau,slow:4*tau>d,Q:2*best+x-3*s-2});if(4*tau>d)check(least(x)>(p-1)/8,"slow rough");x-=d;t=best;check(x>=0&&x%2===0,"chronological descent");}
return ev}
const counts={greedyRoots:0,chronRoots:0,greedyEvents:0,chronEvents:0,literalTickRoots:0,stageChecks:0,stageDiff:0,repeatEvents:0,words:0,wordEvents:0,returns:0,coherent:0,wraps:0,transitions:0,sameTransitions:0,pairMultiTransitions:0,energyPositive:0,contractions:0,contractionsWithRepeat:0,clockChecks:0,clockLocked:0,strongSlowEligible:0,strongSlowReturns:0,roughChecks:0,batches:0,batchGapChecks:0,arithmeticWords:0,arithmeticCoherent:0,arithmeticWraps:0};
function harmonic(c){let s=0;for(let j=1;j<=c;j++)s+=1/j;return s}
function auditWord(a,control=false){
const n=a.length;if(n<2)return;counts.words++;counts.wordEvents+=n;if(control)counts.arithmeticWords++;
const m=n-1,labels=[...new Set(a.map(v=>v.p))],k=labels.length,Y=Math.min(...labels),W=Math.max(...labels)-Y;
check(Y>3,"labels");
const s=a.map(v=>sign(v.x,v.p)),S=a.map(v=>a[0].x-v.x),e=[],EP=[0];
for(let i=0;i<m;i++){e[i]=a[i].x-a[i+1].x-a[i].d;check(e[i]>=0&&e[i]%2===0,"relay");EP[i+1]=EP[i]+e[i]}
const E=EP[m],B=E/m,threads=[],ids=[],last=new Map(),br=new Int32Array(n+1);
let V=0,co=0,wr=0;
for(let i=0;i<n;i++){const p=a[i].p,j=last.get(p);let thread;
if(j!==undefined){counts.returns++;let D=S[i]-S[j],N=i-j,delta=s[j]-s[i],v=D-N*p-delta;check(v%p===0,"return congruence");
if(N*(W+1)+EP[i]-EP[j]+2<p)check(v===0,"no-wrap sufficient");
if(v===0){co++;counts.coherent++;if(control)counts.arithmeticCoherent++;check(N%2===0,"coherent parity");thread=ids[j];check(threads[thread].b===S[i]+s[i]-i*p,"affine thread");
if(a[i].t!==undefined){const T=a[i].t-a[j].t,ell=(T-s[i]+s[j])/p;check(Number.isInteger(ell),"clock difference");check(a[i].Q-a[j].Q===(2*ell-N)*p,"clock winding");counts.clockChecks++;if(Math.abs(a[i].Q-a[j].Q)<2*p){check(ell===N/2,"locked clock");counts.clockLocked++}}
}else{wr++;counts.wraps++;if(control)counts.arithmeticWraps++;let cost=0;for(let l=j;l<i;l++)cost+=Math.abs(a[l].p-p)+1+e[l];check(cost>=p-2,"wrap cost");V+=cost/(p-2);br[j]++;br[i]--}}
if(thread===undefined){thread=threads.length;threads.push({p,b:S[i]+s[i]-i*p,first:i,last:i})}
ids[i]=thread;threads[thread].last=i;last.set(p,i)}
const T=threads.length;check(T===k+wr,"thread count");
let h=0,depth=0;for(let i=0;i<m;i++){depth+=br[i];h=Math.max(h,depth)}check(h<=k,"wrap depth");
check(T-k<=V+1e-8&&T-k<=h*((W+1)*m+E)/(Y-2)+1e-8,"wrap bound");
let c=0,P=0,RS=0;for(let i=0;i<T;i++){let d=0,seen=new Set();for(let j=0;j<i;j++)if(threads[j].p!==threads[i].p&&threads[j].last+1>=threads[i].first){check(!seen.has(threads[j].p),"same slope overlap");seen.add(threads[j].p);d++;P++;RS+=1/Math.abs(threads[i].p-threads[j].p)}c=Math.max(c,d)}
const H=harmonic(c);check(c<=k-1&&P<=c*T&&RS<=T*H+1e-8,"intersection capacity");
let same=0,absSum=0;const pairs=new Map();
for(let i=0;i<m;i++){counts.transitions++;if(a[i].p===a[i+1].p){same++;counts.sameTransitions++;check(e[i]>=a[i].p-3,"same-label relay");continue}
let u=ids[i],v=ids[i+1],t=i+1,f=threads[v].p*t+threads[v].b-threads[u].p*t-threads[u].b;
check(f===e[i]+a[i].d-a[i].p+s[i+1]-s[i]&&Math.abs(f)<=e[i]+3,"line transition");absSum+=Math.abs(f);
let key=Math.min(u,v)+":"+Math.max(u,v);pairs.set(key,(pairs.get(key)||0)+1)}
let energy=0;for(const [key,r] of pairs){let [u,v]=key.split(":").map(Number);energy+=Math.abs(threads[u].p-threads[v].p)*Math.floor(r*r/4);if(r>1)counts.pairMultiTransitions++}
if(energy>0)counts.energyPositive++;
check(energy<=absSum&&absSum<=E+3*m&&same<=E/(Y-3)+1e-8,"intersection energy");
check(m-same<=c*T+2*Math.sqrt(T*H*(E+3*m))+1e-8,"Cauchy");
if(B<=(Y-3)/4){const C=c+4*(B+3)*H;check(m<=2*C*T+1e-8&&m<=2*C*(k+V)+1e-8,"thread charge");if(4*C*h*(W+1+B)<=Y-2){counts.contractions++;if(co+wr)counts.contractionsWithRepeat++;check(m<=4*C*k+1e-8,"contraction")}}
if(a[0].t!==undefined&&a.every(v=>4*v.tau>=3*(v.p-1))&&Math.max(...a.map(v=>v.Q))-Math.min(...a.map(v=>v.Q))<2*Y&&.75*(Y-1)>(Y+W)/2+1){counts.strongSlowEligible++;counts.strongSlowReturns+=co+wr;check(co===0,"strong slow no coherent return")}
}
function auditStage(A,ev){let x=A,idx=0,maxP=0,seen=new Set(),J=0,F=0,R=0,U=0,diff=0;let D=0;for(const p of [...new Set(ev.map(v=>v.p))].sort((a,b)=>a-b)){while(idx<ev.length&&least(x)<=p){let v=ev[idx];check(v.x===x&&v.p===least(x),"actual stage traversal");maxP=Math.max(maxP,v.p);check(maxP===p,"running maximum");const fresh=!seen.has(v.p),newStage=v.p===p;seen.add(v.p);if(fresh)F+=v.d;else{R+=v.d;counts.repeatEvents++}if(newStage)J+=v.d;else U+=v.d;if((!fresh)!==(!newStage))diff+=v.d;D+=v.d;x-=v.d;idx++;counts.stageChecks++}}
check(idx===ev.length&&D===J+U&&D===F+R&&R-U===J-F&&diff<=J+F,"stage symmetric difference");counts.stageDiff+=diff}
function auditBatches(a,slow){const by=new Map();for(const v of a){if(v.p<5)continue;const q=v.p,s=sign(v.x,q),cf=(v.x-s)/q;check(Number.isInteger(cf)&&cf>=1,"cofactor");const th=slow?(q-1)/8:q;check(lpf(cf)>=th&&lpf(v.x+s)>=th,"cofactor rough");counts.roughChecks++;if(!by.has(q))by.set(q,[]);by.get(q).push({...v,cf})}
for(const [q,arr] of by){check(new Set(arr.map(v=>v.cf)).size===arr.length,"distinct cofactors");for(const K of [2,3,5]){let sum=arr[0].d,end=Infinity,j=0;for(;j+K<arr.length;j+=K){const hi=arr[j].x,lo=arr[j+K].x;check(hi<=end&&hi>lo,"batch disjointness");end=lo;let d=0;for(let l=j+1;l<=j+K;l++){d+=arr[l].d;check(arr[l-1].x-arr[l].x>=q-1,"same prime interval");counts.batchGapChecks++}check(d===K*arr[j].d,"batch distance");sum+=d;counts.batches++}for(let l=j+1;l<arr.length;l++)sum+=arr[l].d;check(sum===arr.reduce((a,v)=>a+v.d,0),"batch total")}}}
function subsets(a){auditWord(a.filter(v=>v.p>=5));for(const [lo,hi] of [[5,17],[11,29],[23,53],[31,101],[101,257],[251,701]])auditWord(a.filter(v=>v.p>=lo&&v.p<=hi));for(let i=0;i<a.length;i+=12)auditWord(a.slice(i,i+12).filter(v=>v.p>=5))}
for(let A=6;A<=240000;A+=102){let ev=greedy(A,1400);counts.greedyRoots++;counts.greedyEvents+=ev.length;auditStage(A,ev);subsets(ev);auditBatches(ev,false)}
for(let A=6;A<=180000;A+=114){let ev=chrono(A);counts.chronRoots++;counts.chronEvents+=ev.length;subsets(ev);const slow=ev.filter(v=>v.slow);subsets(slow);subsets(ev.filter(v=>4*v.tau>=3*(v.p-1)));auditBatches(slow,true);if(A<=5000){check(JSON.stringify(ev)===JSON.stringify(chrono(A,true)),"literal clock mismatch");counts.literalTickRoots++}}
const p=pr.find(p=>p>60000&&p<100000&&spf[p+2]===p+2),q=p+2;check(p>60000,"twin control");
let k=(q+3)/2;if(k%2===0)k+=q;let x=1+p*k;const a=[];for(const [r,relay] of [[p,0],[q,0],[p,4],[q,0]]){a.push({x,p:r,d:r-1});x-=r-1+relay}auditWord(a,true);
let x2=2*p*10+1+p;check(x2%2===0&&mod(x2,p)===1,"wrap control");auditWord([{x:x2,p,d:p-1},{x:x2-2*p,p,d:p-1}],true);
let rng=13579;const rand=n=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n};
for(let i=0;i<600;i++){const a=[];let x=100000000;const pool=pr.slice(4+rand(20),35);for(let j=0;j<6+rand(25);j++){const p=pool[rand(pool.length)],s=rand(2)?1:-1;let res=s===1?p+1:p-1;x-=mod(x-res,2*p);let d=p-1;a.push({x,p,d});x-=d+2*rand(8)}auditWord(a,true)}
return counts
}
console.log(JSON.stringify(main(),null,2));
