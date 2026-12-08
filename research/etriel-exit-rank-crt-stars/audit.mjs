// Exact finite checks; node audit.mjs (stdlib only).
function audit(){
const assert=(c,m)=>{if(!c)throw Error(m)};
let seed=902812;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
function sieve(n){const sp=new Int32Array(n+1);for(let i=0;i<=n;i++)sp[i]=i;for(let i=2;i*i<=n;i++)if(sp[i]===i)for(let j=i*i;j<=n;j+=i)if(sp[j]===j)sp[j]=i;return sp}
function graph(w,J){const X=6*Math.floor(w*w/48),sp=sieve(X+1),lo=J+6,hi=6*Math.floor(Math.min(X,J+3*w)/6),p=x=>Math.min(sp[x-1],sp[x+1]);const out=new Map(),lab=new Map(),stops=[];
for(let x=lo;x<=hi;x+=6){let a=[];for(let n of [x-1,x+1])while(n>1){const q=sp[n];if(q>=5&&q<=w&&q<=p(x)**2)a.push([q,x-q+(q%6===1?1:-1)]);while(n%q===0)n/=q}
a.sort((a,b)=>a[0]-b[0]);lab.set(x,a);let d=a.some(t=>t[1]<=J)?[]:[...new Set(a.map(t=>t[1]))];out.set(x,d);if(!d.length)stops.push(x);
for(let [q,y] of a)assert(y>=0&&y<x&&y%6===0&&(y%q===0||(y-2)%q===0||(y+2)%q===0),"landing");}
return {w,J,X,lo,hi,p,out,lab,stops}}
function maxflow(g,starts){
 const n=(g.hi-g.lo)/6+1,S=2*n,T=S+1,adj=Array.from({length:T+1},()=>[]),id=x=>2*((x-g.lo)/6);
 function add(u,v,c){adj[u].push({v,c,rev:adj[v].length});adj[v].push({v:u,c:0,rev:adj[u].length-1})}
 for(let [x,ys] of g.out){add(id(x),id(x)+1,1);for(let y of ys)add(id(x)+1,id(y),starts.length+1);if(!ys.length)add(id(x)+1,T,1)}
 for(let x of starts)add(S,id(x),1);
 let f=0;
 for(;;){let prev=Array(T+1).fill(null),queue=[S];prev[S]=[-1,-1];for(let i=0;i<queue.length&&!prev[T];i++)for(let k=0;k<adj[queue[i]].length;k++){let e=adj[queue[i]][k];if(e.c&&!prev[e.v]){prev[e.v]=[queue[i],k];queue.push(e.v)}}
 if(!prev[T]){let cut=[];for(let x of g.out.keys())if(prev[id(x)]&&!prev[id(x)+1])cut.push(x);return {f,vertexCut:cut.length}}
 for(let v=T;v!==S;){let [u,k]=prev[v],e=adj[u][k];e.c--;adj[v][e.rev].c++;v=u}f++}
}
function energy(g,starts,split){
 const n=g.out.size,unit=1n<<BigInt(n+1),incoming=new Map(),initial=new Set(starts);let C=0n,D=0n,stopE=0n,stopMass=0n,occupied=0,initialCross=0;
 for(let x=g.hi;x>=g.lo;x-=6){let a=initial.has(x)?unit:0n,ins=incoming.get(x)||[],m=a+ins.reduce((v,z)=>v+z,0n),sum2=ins.reduce((v,z)=>v+z*z,0n);
 C+=m*m-a*a-sum2;if(a&&ins.some(z=>z>0n))initialCross++;
 let ys=g.out.get(x);if(!ys.length){stopE+=m*m;stopMass+=m;if(m)occupied++;continue}
 if(!m)continue;let ys2=split&&ys.length>1?[ys[0],ys.at(-1)]:[ys[0]];assert(m%BigInt(ys2.length)===0n,"dyadic exact");let f=m/BigInt(ys2.length);D+=m*m-BigInt(ys2.length)*f*f;for(let y of ys2){if(!incoming.has(y))incoming.set(y,[]);incoming.get(y).push(f)}}
 assert(stopMass===BigInt(starts.length)*unit,"mass");assert(stopE===BigInt(starts.length)*unit*unit+C-D,"energy");
 const rat=a=>Number(a*1000000n/(unit*unit))/1000000;
 return {occupied,stopEnergy:rat(stopE),C:rat(C),D:rat(D),initialCross};
}
function windows(w,J){
 const g=graph(w,J),R=12,Q=121,starts=[];
 for(let y=6*Math.ceil((J+2*w+R)/6);y<=g.hi;y+=R+6){
 if(Array.from({length:R/6+1},(_,i)=>y-6*i).every(v=>g.p(v)**2<Q&&g.out.get(v)?.length))starts.push(y)}
 const owner=v=>starts.findIndex(y=>y-R<=v&&v<=y),paths=starts.map(y=>{let a=[y];while(a.at(-1)>=y-R){let v=a.at(-1),dest=g.out.get(v)[0];assert(dest!==undefined,"window nonterminal");a.push(dest)}return a});
 let by=new Map();for(let i=0;i<paths.length;i++){let y=paths[i].at(-1);if(!by.has(y))by.set(y,[]);by.get(y).push(i)}
 let maxSmall=0,maxLarge=0,maxMult=0;for(let ids of by.values()){let s=0,l=0;for(let i of ids){let a=paths[i],v=a.at(-2),y=a.at(-1),q=g.lab.get(v).find(t=>t[1]===y)[0];if(q<=R)s++;else l++}maxSmall=Math.max(maxSmall,s);maxLarge=Math.max(maxLarge,l);maxMult=Math.max(maxMult,ids.length);assert(s<=3,"geometric multiplicity")}
 const ids=[...by.values()].map(a=>a[0]),idSet=new Set(ids),color=new Map();
 for(let i of [...ids].sort((a,b)=>starts[a]-starts[b])){let j=owner(paths[i].at(-1));assert(j<0||starts[j]<starts[i],"descending conflict");color.set(i,idSet.has(j)?1-color.get(j):0)}
 const chosen=[0,1].map(c=>ids.filter(i=>color.get(i)===c)).sort((a,b)=>b.length-a.length)[0];
 let used=new Set();for(let i of chosen)for(let x of paths[i]){assert(!used.has(x),"exit disjoint");used.add(x)}
 assert(chosen.length*2>=ids.length,"half");
 // quotient by 30 (labels <=5 never leave it); construct tails with t block changes.
 let tails=chosen.map(i=>{let a=paths[i].slice(),x=a.at(-1),b=Math.floor(x/30),t=0;while(g.out.get(x).length&&t<3){let y=g.out.get(x)[0];let c=Math.floor(y/30);if(c!==b){t++;b=c}a.push(y);x=y}return {a,t,stopped:!g.out.get(x).length}});
 let pack=[];used=new Set();for(let a of tails){if(a.a.some(v=>used.has(v)))continue;pack.push(a);for(let v of a.a)used.add(v)}
 let rank=maxflow(g,starts);
 return {w,J,R,Q,N:starts.length,distinctExits:by.size,maxSmall,maxLarge,maxMult,exitPacking:chosen.length,threeBlockPacking:pack.length,threeBlockEarlyStops:pack.filter(a=>a.stopped).length,fullRank:rank.f,greedy:energy(g,starts,false),split:energy(g,starts,true),note:"disjoint roughness windows, not screened for marked ingress"};
}
const mod=(a,p)=>((a%p)+p)%p;
function inv(a,p){let x=1,b=a;for(let e=p-2;e;e=Math.floor(e/2)){if(e%2)x=x*b%p;b=b*b%p}return x}
function crt(a,M,r,p){let bp=BigInt(p),s=Number(a%bp),m=Number(M%bp);assert(m!==0,"coprime");let k=mod((r-s)*inv(m,p),p);return [a+BigInt(k)*M,M*bp]}
function star(U){
 const sp=sieve(Math.floor(U*U/2)+1),ps=[];for(let p=2;p<sp.length;p++)if(sp[p]===p)ps.push(p);
 let z=Math.floor(Math.sqrt(U)),old=ps.filter(p=>p<=U),pool=ps.filter(q=>q>=U*U/4&&q%6===1&&old.every(p=>p>z||(q-2)%p!==0));let left=0,best=[];
 for(let right=0;right<pool.length;right++){while(pool[right]-pool[left]>U/2)left++;if(right-left+1>best.length)best=pool.slice(left,right+1)}
 let selected=[],res=null;
 for(let j=0;j<800;j++){let a=old.map(p=>p<=z?0:(()=>{let v;do{v=rnd(p)}while(v===1||v===p-1);return v})());let eligible=best.filter(q=>old.every((p,i)=>mod(a[i]-q,p)!==0&&mod(a[i]-q+2,p)!==0));if(eligible.length>selected.length){selected=eligible;res=a}}
 assert(selected.length>0,"star");
 let a=0n,M=1n;for(let i=0;i<old.length;i++)[a,M]=crt(a,M,res[i],old[i]);for(let q of selected)[a,M]=crt(a,M,1,q);
 let x=a+2n*M,leaves=selected.map(q=>x-BigInt(q-1));assert(x%6n===0n,"lattice");
 for(let p of old){let b=BigInt(p);assert((x-1n)%b!==0n&&(x+1n)%b!==0n,"source rough");for(let y of leaves)assert((y-1n)%b!==0n&&(y+1n)%b!==0n,"leaf rough")}
 for(let q of selected){let b=BigInt(q);assert((x-1n)%b===0n&&q<=U*U,"alpha legal");for(let y of leaves)assert((y-1n)%b!==0n&&(y+1n)%b!==0n,"pinned prime safe")}
 assert(selected.at(-1)-selected[0]<=U/2,"compact");
 const T=12000, B=20*U, fresh=ps.filter(p=>p>U&&p<=B&&!selected.includes(p)),alive=selected.map(()=>new Uint8Array(T).fill(1));let prod=1,pair=1;
 for(let p of fresh){let b=BigInt(p),inM=inv(Number(M%b),p),ax=Number(a%b);prod*=1-2/p;pair*=1-4/p;
 for(let i=0;i<selected.length;i++){for(let s of [-1,1]){let k=mod((selected[i]-1+s-ax)*inM,p);for(;k<T;k+=p)alive[i][k]=0}}}
 let hist=Array(selected.length+1).fill(0);for(let k=0;k<T;k++)hist[alive.reduce((s,a)=>s+a[k],0)]++;
 let mean=hist.reduce((s,c,i)=>s+c*i,0)/T,pairMean=hist.reduce((s,c,i)=>s+c*i*(i-1),0)/T;
 return {U,z,pool:best.length,labels:selected,diameter:selected.at(-1)-selected[0],conductorDigits:M.toString().length,phase:a.toString(),conductor:M.toString(),T,B,hist,mean,predictedFullPeriodMean:selected.length*prod,pairMean,predictedFullPeriodPair:selected.length*(selected.length-1)*pair};
}
function collision(){
 const g=graph(401,5466),incoming=new Map(),memo=new Map();
 for(let [x,ys] of g.out)if(ys.length===1){let y=ys[0];if(!incoming.has(y))incoming.set(y,[]);incoming.get(y).push(x)}
 for(let [x,ys] of g.out){let s=ys.length?new Set(ys.flatMap(y=>[...memo.get(y)])):new Set([x]);memo.set(x,s)}
 for(let [y,a] of incoming)if(a.length>=2&&memo.get(y).size>=2){
 let starts=a.slice(0,2),f=maxflow(g,starts);assert(f.f===1,"forced merger");return {w:g.w,J:g.J,starts,y,stops:[...memo.get(y)].sort((a,b)=>a-b),rank:f.f,greedy:energy(g,starts,false),split:energy(g,starts,true)}}
 throw Error("no collision control");
}
function batch(){
 let ds=[0,6,12],qs=[17,19,23],T=qs.reduce((a,b)=>a*b,1),cnt=0,all=0,mu=qs.reduce((a,p)=>a*(1-2/p),1);
 for(let k=0;k<T;k++){let z=ds.filter(d=>qs.every(q=>mod(k-d,q)!==1&&mod(k-d,q)!==q-1)).length;if(!z)cnt++;all+=z}
 assert(cnt<=T*(1-mu)**ds.length+1e-9,"negative association");assert(Math.abs(all/T-ds.length*mu)<1e-12,"mean");
 return {ds,qs,T,extinction:cnt,negAssociationUpper:T*(1-mu)**ds.length,mean:all/T};
}

function forcedCRT(qs){
 const Q=Math.max(...qs),sp=sieve(Q*Q),ps=[];for(let p=2;p<sp.length;p++)if(sp[p]===p)ps.push(p);
 let a=0n,M=1n;
 for(let p of ps){let v=0;if(!qs.includes(p)){while(qs.some(q=>mod(v+q-2,p)===0||mod(v+q,p)===0))v++;assert(v<p,"admissible residue")}else{assert(qs.every(q=>q===p||(mod(q-2,p)!==0&&mod(q,p)!==0)),"pin compatibility")}
 [a,M]=crt(a,M,v,p)}
 let y=a+M;assert(y%6n===0n,"landing lattice");let checks=0;
 for(let q of qs){let x=y+BigInt(q-1);for(let p of ps){if(p>q*q)break;let hit=(x-1n)%BigInt(p)===0n||(x+1n)%BigInt(p)===0n;assert(hit===(p===q),"unique allowed prime");checks++}}
 return {qs,conductorDigits:M.toString().length,landingDigits:y.toString().length,checks};
}
function truncation(){
 const ds=[0,6,12,18],ps=[23,29,31],full=ps.reduce((a,b)=>a*b,1);
 let tests=0,largestError=0;
 for(let start of [0,1,14,99])for(let T of [7,73,213,1000,full]){
  let extinct=0;for(let k=start;k<start+T;k++)if(ds.every(d=>ps.some(q=>[1,q-1].includes(mod(k-d,q)))))extinct++;
  let sigma=ps.reduce((a,p)=>a+2/p,0);
  for(let j=1;j<=ds.length;j++){assert(extinct/T<=sigma**j+(2*ps.length)**j/T+1e-12,"truncation");tests++}
  for(let j=1;j<=ds.length;j++){
   let c=0;for(let k=start;k<start+T;k++)if(ds.slice(0,j).every(d=>ps.every(q=>![1,q-1].includes(mod(k-d,q)))))c++;
   let e=T*ps.reduce((a,p)=>a*(1-2*j/p),1);largestError=Math.max(largestError,Math.abs(c-e));assert(Math.abs(c-e)<=(1+2*j)**ps.length+1e-9,"CRT rounding");tests++
  }
 }
 return {tests,largestError,full};
}
function quotientAudit(w,J){
 const g=graph(w,J),P=30,blocks=new Map(),pred=new Map();
 for(let [x,ys] of g.out){let b=Math.floor(x/P);if(!blocks.has(b))blocks.set(b,[]);blocks.get(b).push(x);for(let y of ys){let a=Math.floor(y/P);if(b===a)continue;if(!pred.has(a))pred.set(a,new Set());pred.get(a).add(b)}}
 function omega(n){let r=0;for(let p=2;p*p<=n;p++)if(n%p===0){r++;while(n%p===0)n/=p}return r+(n>1?1:0)}
 const degreeBound=b=>blocks.get(b).reduce((s,y)=>s+omega(y)+omega(y-2)+omega(y+2),0);
 let max=0;
 for(let b of blocks.keys()){const d=pred.get(b)?.size||0;assert(d<=degreeBound(b),"block indegree via factors");max=Math.max(max,d)}
 let tests=0;
 for(let b of blocks.keys()){if(tests>300)break;let seen=new Set([b]);for(let t=1;t<=3;t++){for(let v of [...seen])for(let z of pred.get(v)||[])seen.add(z);let bound=0;for(let j=0;j<=t;j++)bound+=max**j;assert(seen.size<=bound,"reverse radius");tests++}}
 return {w,J,blocks:blocks.size,max,tests};
}

return {forcedCRT:[[31,61],[151,181,211]].map(forcedCRT),truncation:truncation(),quotient:quotientAudit(4001,562572),windows:[[101,342],[401,5466],[1009,32772],[2003,144954],[4001,562572]].map(a=>windows(...a)),forcedMerger:collision(),stars:[60,120,240,500].map(star),batch:batch()};
}
console.log(JSON.stringify(audit(),null,2));
