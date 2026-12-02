// Run: node research/five-assumptions-unconditional-routes/audit.mjs
// Finite arithmetic audit only; no asymptotic or Lean verification.
function audit(){
const assert=(x,s)=>{if(!x)throw Error(s)};
const N=240020,sp=new Int32Array(N+1),big=new Int32Array(N+1),om=new Uint8Array(N+1),pr=[];
for(let i=2;i<=N;i++){if(!sp[i]){sp[i]=i;pr.push(i)}; for(const p of pr){if(p>sp[i]||p*i>N)break;sp[p*i]=p}big[i]=Math.max(sp[i],big[Math.floor(i/sp[i])]);om[i]=1+om[Math.floor(i/sp[i])]}
const lpf=n=>n===1?Infinity:sp[n];
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return Math.abs(a)};
const mod=(a,b)=>(a%b+b)%b;
function factors(n){let a=[];while(n>1){let q=sp[n];a.push(q);while(n%q===0)n/=q}return a}
const label=x=>Math.min(lpf(x-1),lpf(x+1)), jump=p=>p%6===1?p-1:p+1;
const paritySign=n=>om[n]%2?-1:1;
let clock={positions:0,pairs:0,isolated:0,movingParents:0};
function winner(x,t,cap){let even=t%2===0, z=x+(even?1:-1),h=t-(even?0:2);for(const p of factors(z)){if(p>=3&&p<=cap&&h%p===0)return p}return 0}
for(let y=4;y<=3000;y+=2){clock.positions++; const lists=[factors(y+1),factors(y),factors(y-1),factors(y-2)].map(a=>a.filter(q=>q>=3));
 const set=new Set(lists.flat().filter(q=>q>=5));
 for(const p of set)assert(lists.filter(a=>a.includes(p)).length===1,"one residue per q>=5");
 for(let s=-100;s<=100;s++){clock.pairs++;
 const potential=(s%3===0&& (lists[0].includes(3)||lists[1].includes(3)))||(mod(2*s-1,3)===0&&(lists[2].includes(3)||lists[3].includes(3)))||[...set].some(p=>(lists[0].includes(p)||lists[1].includes(p))?s%p===0:(2*s-1)%p===0);
 let any=false;for(let j=0;j<2;j++){const t=2*s+j;const out=winner(y,t,Infinity);if(out)any=true; for(const q of lists[j?3:1]){if((t-(j?2:0))%q===0&&winner(y+q-1,t,Infinity)===q){any=true;clock.movingParents++}}}
 if(!potential){assert(!any,"isolated actual pair");clock.isolated++}
 }
}
let marks={direct:0,switched:0,cells:0,weighted:0,phaseChecks:0};
for(const X of [30000,60000,120000])for(const Q of [30,210,2310]){
 const cut=Math.floor(Math.sqrt(2*X))+1;
 const A=new Int32Array(Q*3), B=new Int32Array(Q*3);
 const F=(m,b)=>mod(m+3*b,5)-2;
 for(let n=X;n<2*X;n++){const q=big[n];if(q<=cut)continue;const b=n%Q,d=gcd(b,Q),m=n/(d*q);assert(Number.isInteger(m)&&gcd(m,Q/d)===1&&q>11,"direct cofactor");A[3*b]++;A[3*b+1]+=paritySign(m);A[3*b+2]+=F(m,b);marks.direct++}
 for(const q of pr){if(q<=cut)continue;if(q>=2*X)break;for(let k=Math.ceil(X/q);k*q<2*X;k++){const n=q*k,b=n%Q,d=gcd(b,Q),m=k/d;assert(Number.isInteger(m)&&mod(q*m,Q/d)===b/d,"switched reduced residue");B[3*b]++;B[3*b+1]+=paritySign(m);B[3*b+2]+=F(m,b);marks.switched++}}
 for(let i=0;i<A.length;i++){assert(A[i]===B[i],"marked cofactor cell");marks.cells++}
}
let transport=[],far=[],slow={roots:0,events:0,slow:0,highSlow:0};
for(const X of [12000,48000,120000]){
 const w=Math.ceil(Math.sqrt(8*X)), n=X/6, p=new Int32Array(n+1),d=new Int32Array(n+1),low=new Int32Array(n+1),root=new Int32Array(n+1);
 for(let i=1;i<=n;i++){p[i]=label(6*i);d[i]=jump(p[i])/6;assert(Number.isInteger(d[i])&&d[i]<=i,"greedy edge");low[i]=p[i]<=7?low[i-d[i]]:i;root[i]=p[i]<=w?root[i-d[i]]:i}
 for(let i=35;i<=n;i++){assert(low[i]===low[i-35]+35,"low period Q=210");assert(i-low[i]<35,"barrier");marks.phaseChecks++}
 let J=0,R=0,stages=0,newEvents=0;
 for(let a=1;a<=n;a++){
 let i=a,s=0,start=i,cof=[];
 const flush=()=>{if(!s)return;stages++;if(s>7){
 const uniq=new Set(cof);assert(uniq.size===cof.length,"stage distinct cofactors");
 const span=6*(start-i);let bound=8*Math.ceil((span/s+3)/30);
 assert(cof.length<=bound,"cofactor block occupancy");
 }cof=[]};
 while(i&&p[i]<=w){let q=p[i];if(q>s){flush();s=q;start=i}if(q===s){J+=6*d[i];newEvents++;let m=(6*i-1)%q===0?(6*i-1)/q:(6*i+1)/q;assert(Number.isInteger(m)&& (q<=7||gcd(m,30)===1),"rough cofactor");cof.push(m)}else R+=6*d[i];i-=d[i]}
 flush();assert(root[a]===i,"final root");
 }
 const parent=Int32Array.from({length:n+1},(_,i)=>i),mass=new Int32Array(n+1).fill(1);
 const find=i=>{while(parent[i]!==i)i=parent[i];return i};
 let J2=0,R2=0;const edges=Array.from({length:n},(_,i)=>i+1).filter(i=>p[i]<=w).sort((a,b)=>p[a]-p[b]||b-a);
 for(const i of edges){let j=find(i-d[i]);assert(parent[i]===i,"stage source root");J2+=mass[i]*6*d[i];R2+=mass[i]*6*(i-d[i]-j);mass[j]+=mass[i];parent[i]=j}
 let D=0;for(let a=1;a<=n;a++)D+=6*(a-root[a]);
 assert(J===J2&&R===R2&&J+R===D,"stage/current ledger");
 transport.push({X,w,J,R,D,stages,newEvents});
 const q0=Math.ceil(w*.45),protectedY=y=>y>=6&&[y/2-1,y/2,y/2+1].every(m=>big[m]>w&&m/big[m]<q0);
 let prot=0,high=0,candidates=[];
 for(let i=1;i<=n;i++){if(protectedY(6*i))prot++;if(p[i]>=q0&&p[i]<=w){high++;assert(!protectedY(6*(i-d[i])),"protected no high parent")}}
 for(let i=Math.ceil(n/2);i<=n;i++)if(protectedY(6*low[i]))candidates.push(i);
 let control=null;
 for(let j=Math.ceil(n/4);j<=Math.floor(n/3)&&!control;j++){
 let K=0;for(let i=j+1;i<=Math.min(n,j+Math.ceil((w+1)/6));i++)if(p[i]<=w&&i-d[i]<=j)K++;
 if(!K||candidates.length<2*K+1)continue;
 let g=Math.max(1,Math.floor(candidates.length/(4*K))),sample=[];for(const i of candidates)if(!sample.length||i-sample.at(-1)>=g){sample.push(i);if(sample.length===2*K+1)break}
 if(sample.length!==2*K+1)continue;
 const stop=i=>{while(i>j&&p[i]<=w&&i-d[i]>j)i-=d[i];return i};
 for(const i of sample){assert(low[i]>j&&stop(i)===stop(low[i]),"cut rank unchanged by low prefix");assert(protectedY(6*low[i]),"seed protection")}
 control={j,K,g,marks:sample.length,rank:sample.length-new Set(sample.map(stop)).size,distinctLow:new Set(sample.map(i=>low[i])).size};
 }
 far.push({X,q0,protectedVertices:prot,highEdges:high,protectedTags:candidates.length,control});
 let direct=0,grouped=0,counts=new Map();for(let i=Math.ceil(n/2);i<=n;i++){let a=i%35,weight=1+(a%7);direct+=weight*(protectedY(6*low[i])?1:0);let k=35*Math.floor(i/35)+low[a];assert(k===low[i],"periodic phase endpoint");counts.set(a,(counts.get(a)||0)+1)}
 for(const [a,k] of counts){let first=Math.ceil((Math.ceil(n/2)-a)/35);for(let h=0;h<k;h++){let y=6*(35*(first+h)+low[a]);grouped+=(1+a%7)*(protectedY(y)?1:0)}}assert(direct===grouped,"inherited phase weights");marks.weighted+=candidates.length;
}
for(let A=6;A<=6000;A+=6){slow.roots++;let x=A,t=3-A/2,cap=label(A);while(x>0){let q=0,eligible=[...factors(x-1),...factors(x+1)].filter(q=>q>=3&&q<=cap);if(!eligible.length)break;let dt=0;do{dt++;q=winner(x,t+dt,cap);assert(dt<=2*cap,"wait bound")}while(!q);slow.events++;if(4*dt>q-1){slow.slow++;assert(8*label(x)>q-1,"slow roughness");if(q>=17){slow.highSlow++;let m=(x-1)%q===0?(x-1)/q:(x+1)/q;assert(m===1||8*lpf(m)>q-1,"slow cofactor rough");}}x-=q-1;t+=dt}}
return {clock,marks,transport,far,slow};
}
console.log(JSON.stringify(audit(),null,2));
