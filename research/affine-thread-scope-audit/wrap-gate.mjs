// Necessary 53-event gate for every wrapped contraction (including arbitrary subsequences).
function wrapGateAudit(){
const Xs=[12000,120000,1200000,6000000],max=Xs.at(-1)+2,spf=new Int32Array(max+1),pr=[];
for(let i=2;i<=max;i++){if(!spf[i]){spf[i]=i;pr.push(i)}for(let q of pr){if(q>spf[i]||q*i>max)break;spf[q*i]=q}}
const least=x=>Math.min(x===2?Infinity:spf[x-1],spf[x+1]),d=p=>p%6===1?p-1:p+1,mod=(x,p)=>((x%p)+p)%p;
function fs(n,w){let a=[];while(n>1){let q=spf[n];if(q>w)break;a.push(q);while(n%q===0)n/=q}return a}
function chrono(A){let x=A,t=3-A/2,w=least(A),a=[];while(x&&least(x)<=w){let bt=Infinity,p=Infinity;for(let [n,odd] of [[x+1,false],[x-1,true]])for(let q of fs(n,w)){let j=t+1+mod((odd?q+2:0)-t-1,2*q);if(j<bt||j===bt&&q<p){bt=j;p=q}}a.push({x,p,d:p-1,slow:4*(bt-t)>p-1,t:bt});x-=p-1;t=bt}return a}
function greedy(A,w){let a=[];for(let x=A;x&&least(x)<=w;){let p=least(x);a.push({x,p,d:d(p)});x-=d(p)}return a}
function narrowMax(a){let p=a.filter(v=>v.p>=5).map(v=>v.p).sort((a,b)=>a-b),n=p.length,max=0,band=null;for(let i=0,j=0;i<n;i++){j=Math.max(j,i);while(j<n&&52*(p[j]-p[i]+1)<=p[i]-2)j++;if(j-i>max){max=j-i;band=[p[i],p[j-1]]}}return {max,band}}
let result=[],motifG=null,motifC=null;
function motif(a,onlySlow){for(let i=0;i+2<a.length;i++)for(let j=i+2;j<Math.min(a.length,i+12);j++){let w=a.slice(i,j+1);if(w.some(v=>v.p<5||onlySlow&&!v.slow))continue;let seen=new Map(),ok=true,repeat=0;for(let l=0;l<w.length;l++){let v=w[l],k=seen.get(v.p);if(k!==undefined){repeat++;let z=w[k],s1=mod(z.x,z.p)===1?1:-1,s2=mod(v.x,v.p)===1?1:-1;if(z.x-v.x-(l-k)*v.p!==s1-s2){ok=false;break}}seen.set(v.p,l)}if(ok&&repeat)return w}return null}
for(let X of Xs){let w=Math.floor(Math.sqrt(8*X)),lo=X/4,N=X/6,dp=new Int32Array(N+1),G={roots:0,longRoots:0,maxNarrow:0,example:null,guaranteedNoWrap:0,notRuledOut:0},C={roots:0,longRoots:0,maxNarrow:0,example:null,guaranteedNoWrap:0,notRuledOut:0},CS={roots:0,longRoots:0,maxNarrow:0,example:null,guaranteedNoWrap:0,notRuledOut:0};
function record(g,a,A){g.roots++;if(a.length<53){g.guaranteedNoWrap++;return}g.longRoots++;let z=narrowMax(a);if(z.max>g.maxNarrow){g.maxNarrow=z.max;g.example={A,n:a.length,band:z.band}}if(z.max<53)g.guaranteedNoWrap++;else g.notRuledOut++}
for(let j=1;j<=N;j++){let x=6*j,p=least(x);if(p<=w)dp[j]=1+dp[j-d(p)/6];if(x<lo)continue;if(dp[j]<53){G.roots++;G.guaranteedNoWrap++;if(!motifG&&dp[j]>=3)motifG=motif(greedy(x,w),false);continue}record(G,greedy(x,w),x)}
let low=lo/6,high=N,count=Math.min(3072,high-low+1);for(let i=0;i<count;i++){let A=6*(low+Math.floor(i*(high-low)/Math.max(1,count-1)));if(least(A)>Math.sqrt(A+1))continue;let a=chrono(A);record(C,a,A);record(CS,a.filter(v=>v.slow),A);if(!motifC)motifC=motif(a,false)}
result.push({X,G,C,CS})}
return {result,motifG,motifC}
}
console.log(JSON.stringify(wrapGateAudit(),null,2));
