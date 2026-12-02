// Executed independent scope audit; Node: node audit.mjs
function scopeAudit(){
const check=(v,m)=>{if(!v)throw Error(m)};
const scales=[12000,120000,1200000,6000000],max=scales.at(-1)+2,spf=new Int32Array(max+1),pr=[];
for(let i=2;i<=max;i++){if(!spf[i]){spf[i]=i;pr.push(i)}for(const p of pr){if(p>spf[i]||p*i>max)break;spf[p*i]=p}}
const lpf=n=>n===1?Infinity:spf[n],least=x=>Math.min(lpf(x-1),lpf(x+1)),mod=(x,p)=>((x%p)+p)%p;
const dG=p=>p%6===1?p-1:p+1,sign=(x,p)=>mod(x,p)===1?1:-1;
function factors(n,w){let a=[];while(n>1){let p=spf[n];if(p>w)break;a.push(p);while(n%p===0)n/=p}return a}
function winner(x,t,w){let u=Infinity,p=Infinity;for(const [n,odd] of [[x+1,false],[x-1,true]])for(const q of factors(n,w)){let j=t+1+mod((odd?q+2:0)-t-1,2*q);if(j<u||j===u&&q<p){u=j;p=q}}return [u,p]}
function greedy(A,w){let a=[],x=A;while(x){let p=least(x);if(p>w)break;let d=dG(p);a.push({x,p,d,i:a.length});x-=d;check(x>=0&&x%6===0,"G") }return a}
function chrono(A){let a=[],x=A,t=3-A/2,w=least(A);while(x&&least(x)<=w){let [j,p]=winner(x,t,w),d=p-1,tau=j-t;check(tau>=1&&tau<=2*p,"clock");if(4*tau>d)check(least(x)>(p-1)/8,"slow rough");a.push({x,p,d,i:a.length,t:j,tau,slow:4*tau>d});x-=d;t=j;check(x>=0&&x%2===0,"MIN")}return a}
const H=[0];function harmonic(c){while(H.length<=c)H.push(H.at(-1)+1/H.length);return H[c]}
function word(a,b){
let n=a.length,m=n-1,ids=[],ts=[],last=new Map(),br=new Int32Array(n+2),S=[],s=[],e=[],Y=Infinity,Z=0,E=0,V=0,wrap=0,ret=0;
for(let i=0;i<n;i++){let v=a[i];Y=Math.min(Y,v.p);Z=Math.max(Z,v.p);S.push(a[0].x-v.x);s.push(sign(v.x,v.p));check(mod(v.x-s[i],v.p)===0,"pin");if(i){let r=a[i-1].x-v.x-a[i-1].d;check(r>=0&&r%b===0,"relay");e.push(r);E+=r}}
for(let i=0;i<n;i++){let p=a[i].p,j=last.get(p),id;
if(j!==undefined){ret++;let z=S[i]-S[j]-(i-j)*p-(s[j]-s[i]);check(z%p===0,"return");if(z===0){id=ids[j];check((i-j)%2===0&&ts[id].v===S[i]+s[i]-i*p,"thread")}
else{wrap++;br[j]++;br[i]--;let cost=0;for(let l=j;l<i;l++)cost+=Math.abs(a[l].p-p)+1+e[l];check(cost>=p-2,"wrap");V+=cost/(p-2)}}
if(id===undefined){id=ts.length;ts.push({p,v:S[i]+s[i]-i*p,first:i,last:i})}ids.push(id);ts[id].last=i;last.set(p,i)}
let delta=new Int32Array(n+2);for(const t of ts){delta[t.first]++;delta[t.last+2]--}
let c=0,h=0,live=0,dep=0;for(let i=0;i<n;i++){live+=delta[i];dep+=br[i];h=Math.max(h,dep);if(ts[ids[i]].first===i)c=Math.max(c,live-1-(i>0&&a[i-1].p===a[i].p?1:0))}
let k=last.size,B=E/m,W=Z-Y,C=c+4*(B+3)*harmonic(c),T=ts.length;
check(c<=k-1&&h<=k&&T===k+wrap&&wrap<=V+1e-7,"depth");
const pairs=new Map(),order=new Map();let same=0,abs=0,span=S.at(-1);
for(let i=0;i<m;i++){let p=a[i].p,q=a[i+1].p;if(p===q){same++;check(e[i]>=p-3,"same");continue}
let u=ids[i],v=ids[i+1],z=(ts[v].p-ts[u].p)*(i+1)+ts[v].v-ts[u].v;check(Math.abs(z)<=e[i]+3,"line");abs+=Math.abs(z);
let key=Math.min(u,v)+":"+Math.max(u,v);pairs.set(key,(pairs.get(key)||0)+1);
let key2=p+":"+q,r=order.get(key2);if(!r){r={N:0,E:0,M:4*(1+Math.floor(span/(b*p*q))),bins:new Map()};order.set(key2,r)}r.N++;r.E+=e[i];r.bins.set(e[i],(r.bins.get(e[i])||0)+1)}
let energy=0;for(const [key,N] of pairs){let [u,v]=key.split(":").map(Number);energy+=Math.abs(ts[u].p-ts[v].p)*Math.floor(N*N/4)}check(energy<=abs&&abs<=E+3*m,"energy");
let A=0;for(const r of order.values()){A+=r.M;for(const N of r.bins.values())check(N<=r.M,"CRT capacity");check(r.N*r.N<=r.M*(r.N+2*r.E/b),"CRT cost")}
check((m-same)**2<=A*(m-same+2*E/b)+1e-7,"CRT Cauchy");
const ok=B<=(Y-3)/4&&4*C*h*(W+1+B)<=Y-2+1e-9;
if(ok)check(m<=4*C*k+1e-7,"old contraction");
if(B<=(Y-3)/2)check(m<=4*A*(1+2*B/b)+1e-7||m===0,"new CRT bound");
return {n,m,k,Y,W,B,c,h,C,E,V,T,ret,wrap,ok,A,same,score:Math.max(4*B/(Y-3),4*C*h*(W+1+B)/(Y-2))}
}
const sum=a=>a.reduce((s,v)=>s+v.d,0);
function blank(){return {roots:0,empty:0,events:0,D:0,repeatedD:0,baseEvents:0,baseD:0,baseRepeatD:0,highEvents:0,highD:0,highRepeatD:0,coveredEvents:0,coveredD:0,repeatWindowEvents:0,repeatWindowD:0,internalRepeatEvents:0,internalRepeatD:0,wrapWindowD:0,wrapInternalRepeatD:0,highRepeatWindowD:0,highInternalRepeatD:0,candidates:0,repeatCandidates:0,wrapCandidates:0,eligible:0,eligibleRepeat:0,eligibleWrap:0,failB:0,failProduct:0,failBoth:0,fixB0:0,fixH1:0,fixC1:0,fixW0:0,fullRepeatWords:0,fullRepeatEligible:0,maxEvents:0,maxD:0,maxScore:0,zeroTerminals:0}}
function measure(a,b,slow,Yhigh,out,Aroot){
out.roots++;if(!a.length)out.empty++;out.events+=a.length;out.D+=sum(a);out.maxEvents=Math.max(out.maxEvents,a.length);out.maxD=Math.max(out.maxD,sum(a));if(a.length&&a.at(-1).x-a.at(-1).d===0)out.zeroTerminals++;
let seenAll=new Set();for(const v of a){if(seenAll.has(v.p))out.repeatedD+=v.d;seenAll.add(v.p)}
let base=a.filter(v=>v.p>=5&&(!slow||v.slow)),seenBase=new Set(),covered=new Set(),repWin=new Set(),repInt=new Set(),wrapWin=new Set(),wrapInt=new Set(),keys=new Set();
out.baseEvents+=base.length;out.baseD+=sum(base);
for(const v of base){let rep=seenBase.has(v.p);if(rep)out.baseRepeatD+=v.d;seenBase.add(v.p);if(v.p>=Yhigh){out.highEvents++;out.highD+=v.d;if(rep)out.highRepeatD+=v.d}}
function test(w){if(w.length<2)return;let key=w.map(v=>v.i).join(",");if(keys.has(key))return;keys.add(key);let z=word(w,b);out.candidates++;out.maxScore=Math.max(out.maxScore,z.score);if(z.ret)out.repeatCandidates++;if(z.wrap)out.wrapCandidates++;
if(z.ok){out.eligible++;for(const v of w)covered.add(v.i);if(z.ret){out.eligibleRepeat++;let ss=new Set();for(const v of w){repWin.add(v.i);if(ss.has(v.p))repInt.add(v.i);ss.add(v.p)}}if(z.wrap){out.eligibleWrap++;let ss=new Set();for(const v of w){wrapWin.add(v.i);if(ss.has(v.p))wrapInt.add(v.i);ss.add(v.p)}}}
else if(z.ret){let badB=z.B>(z.Y-3)/4,badP=4*z.C*z.h*(z.W+1+z.B)>z.Y-2;if(badB)out.failB++;if(badP)out.failProduct++;if(badB&&badP)out.failBoth++;
const test2=(B,c,h,W)=>B<=(z.Y-3)/4&&4*(c+4*(B+3)*harmonic(c))*h*(W+1+B)<=z.Y-2;
if(test2(0,z.c,z.h,z.W))out.fixB0++;if(test2(z.B,z.c,Math.min(1,z.h),z.W))out.fixH1++;if(test2(z.B,Math.min(1,z.c),z.h,z.W))out.fixC1++;if(test2(z.B,z.c,z.h,0))out.fixW0++}
}
function windows(w){test(w);for(let i=0;i<w.length;i++)for(let j=i+2;j<=Math.min(w.length,i+24);j++)test(w.slice(i,j))}
if(base.length>=2){let z=word(base,b);if(z.ret){out.fullRepeatWords++;if(z.ok)out.fullRepeatEligible++}}
windows(base);
let maxP=base.reduce((m,v)=>Math.max(m,v.p),0);
for(let lo=8;lo<=maxP;lo*=2){windows(base.filter(v=>v.p>=lo));let band=base.filter(v=>v.p>=lo&&v.p<2*lo);windows(band);let width=Math.max(1,Math.floor(Math.cbrt(lo))),groups=new Map();for(const v of band){let q=Math.floor((v.p-lo)/width);if(!groups.has(q))groups.set(q,[]);groups.get(q).push(v)}for(const w of groups.values())windows(w)}
for(const v of base){let i=v.i,hi=v.p>=Yhigh;if(covered.has(i)){out.coveredEvents++;out.coveredD+=v.d}if(repWin.has(i)){out.repeatWindowEvents++;out.repeatWindowD+=v.d;if(hi)out.highRepeatWindowD+=v.d}if(repInt.has(i)){out.internalRepeatEvents++;out.internalRepeatD+=v.d;if(hi)out.highInternalRepeatD+=v.d}if(wrapWin.has(i))out.wrapWindowD+=v.d;if(wrapInt.has(i))out.wrapInternalRepeatD+=v.d}
}
function info(A,a,b){let seen=new Set(),R=0;for(const v of a){if(seen.has(v.p))R+=v.d;seen.add(v.p)}let base=a.filter(v=>v.p>=5),z=base.length>=2?word(base,b):null;return {A,a,D:sum(a),n:a.length,R,score:z?z.score:0}}
function top(a,key,n=16){return [...a].sort((u,v)=>v[key]-u[key]||u.A-v.A).slice(0,n)}
function summary(x){return {A:x.A,D:x.D,n:x.n,R:x.R,score:x.score}}
function sampleRoots(X,N){let lo=6*Math.ceil(X/24),hi=X/6;lo/=6;let a=[];for(let j=0;j<Math.min(N,hi-lo+1);j++)a.push(6*(lo+Math.floor(j*(hi-lo)/Math.max(1,Math.min(N,hi-lo+1)-1))));return a}
function packing(X,Y,w){let lo=6*Math.ceil(X/24),N=(X-lo)/6,F=new Int32Array(N+1),take=new Int32Array(N+1),sources=0;for(let j=1;j<=N;j++){F[j]=F[j-1];let x=lo+6*j,p=least(x);if(p<Y||p>4*Y||p>w)continue;let d=dG(p),k=j-d/6;if(k<0)continue;sources++;if(d+F[k]>=F[j]){F[j]=d+F[k];take[j]=p}}
let a=[],j=N;while(j>0){let p=take[j];if(p){let d=dG(p);a.push({x:lo+6*j,p,d,i:a.length});j-=d/6}else j--}check(sum(a)===F[N],"packing");
let z=a.length>1?word(a,6):null;let t=3-X/2,clockWins=0,slowClockWins=0,clockWinD=0;for(const v of a){let s=sign(v.x,v.p),next=t+1+mod((s===1?v.p+2:0)-t-1,2*v.p),[u,p]=winner(v.x,t,4*Y);if(u===next&&p===v.p){clockWins++;clockWinD+=v.p-1;if(4*(next-t)>v.p-1)slowClockWins++}t=next}
return {lo,Y,upper:4*Y,sources,span:X-lo,D:F[N],n:a.length,word:z,clockWins,slowClockWins,clockWinD,first:a.slice(0,6),last:a.slice(-6)}
}
let result=[];
for(const X of scales){let w=Math.floor(Math.sqrt(8*X)),Yhigh=Math.max(5,Math.floor(Math.sqrt(X)/8)),roots=sampleRoots(X,3072),G=roots.map(A=>info(A,greedy(A,w),6)),C=[],twins=0;
for(const A of roots){if(least(A)>Math.sqrt(A+1)){twins++;continue}C.push(info(A,chrono(A),2))}
let end=new Int32Array(X/6+1),len=new Int32Array(X/6+1),maxD={A:0,D:-1},maxN={A:0,n:-1},lo=X/4;
for(let j=1;j<=X/6;j++){let x=6*j,p=least(x);if(p<=w){let k=j-dG(p)/6;end[j]=end[k];len[j]=len[k]+1}else end[j]=x;if(x>=lo){let D=x-end[j];if(D>maxD.D)maxD={A:x,D};if(len[j]>maxN.n)maxN={A:x,n:len[j]}}}
function cohorts(arr,b,extras=[]){let U=[],S=new Map();for(let j=0;j<Math.min(192,arr.length);j++)U.push(arr[Math.floor(j*(arr.length-1)/Math.max(1,Math.min(192,arr.length)-1))]);for(const key of ["D","n","R","score"])for(const x of top(arr,key))S.set(x.A,x);for(const A of extras)S.set(A,info(A,greedy(A,w),6));let uniform=blank(),stress=blank(),uniformSlow=blank(),stressSlow=blank();for(const x of U){measure(x.a,b,false,Yhigh,uniform,x.A);if(b===2)measure(x.a,b,true,Yhigh,uniformSlow,x.A)}for(const x of S.values()){measure(x.a,b,false,Yhigh,stress,x.A);if(b===2)measure(x.a,b,true,Yhigh,stressSlow,x.A)}
return {uniform,stress, ...(b===2?{uniformSlow,stressSlow}:{}),top:Object.fromEntries(["D","n","R","score"].map(k=>[k,summary(top(arr,k,1)[0])]))}}
result.push({X,w,Yhigh,scanRoots:roots.length,chronoCompositeScanned:C.length,chronoTwinOrigins:twins,greedyExactMaxD:maxD,greedyExactMaxN:maxN,greedy:cohorts(G,6,[maxD.A,maxN.A]),chrono:cohorts(C,2),relaxedGreedyPacking:packing(X,Yhigh,w)})
}
return result
}
console.log(JSON.stringify(scopeAudit(),null,2));
