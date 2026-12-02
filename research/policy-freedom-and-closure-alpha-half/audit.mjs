function audit(){
 const A=(v,m)=>{if(!v)throw Error(m)},d=q=>q%6===1?q-1:q+1;
 function run(w,U,T){
  const X=6*Math.floor(w*w/48),N=X/6,spf=new Int32Array(X+2);
  for(let i=2;i<spf.length;i++)if(!spf[i]){spf[i]=i;for(let j=i*i;j<spf.length;j+=i)if(!spf[j])spf[j]=i;}
  const E=Array.from({length:N+1},()=>[]),p=new Int32Array(N+1),diff=new Int32Array(N+2);
  let W=0,labels=0,distinct=0,branch=0;
  for(let i=1;i<=N;i++){let x=6*i;p[i]=Math.min(spf[x-1],spf[x+1]);for(let a of [x-1,x+1])while(a>1){let q=spf[a];if(q<=w&&q<=p[i]*p[i]){let j=i-d(q)/6;A(j>=0&&j<i,"descent");E[i].push([q,j]);W+=d(q);labels++;diff[j]++;diff[i]--;}while(a%q===0)a/=q;}E[i].sort((a,b)=>a[0]-b[0]);let n=new Set(E[i].map(e=>e[1])).size;distinct+=n;if(n>1)branch++;A((E[i].length===0)===(p[i]>w),"terminal");}
  let cnt=new Int32Array(N+1);
  for(let q=5;q<=w;q++)if(spf[q]===q)for(let s of [-1,1]){let a=s===1?(q%6===1?5:1):(q%6===1?1:5),i=(a*q+s)/6;A(Number.isInteger(i),"progression");for(;i<=N;i+=q)if(i>0&&q<=p[i]*p[i]){A(E[i].some(e=>e[0]===q),"label");cnt[i]++;}}
  let K=new Int32Array(N+1),sum=0,r=0;for(let i=0;i<=N;i++){A(cnt[i]===E[i].length,"count");r+=diff[i];K[i]=r;sum+=r;}A(sum*6===W,"incidence");
  const P=6*[5,7,11,13,17,19,23].filter(q=>q<=U).reduce((a,b)=>a*b,1),m=P/6,nb=Math.floor(N/m)+1,inflow=Array.from({length:nb},()=>new Set()),root=new Int32Array(N+1),un=new Int32Array(N+1);
  let lowAmb=0,lowAmbExample=null;
  for(let i=1;i<=N;i++){let lo=E[i].filter(e=>e[0]<=U);for(let [q,j] of E[i]){if(q<=U)A(Math.floor(i/m)===Math.floor(j/m),"barrier");if(q>=T){inflow[Math.floor(j/m)].add(i);let y=6*j,e=q%6===1?1:-1;A(y%q===0||(y-2*e)%q===0,"gate");}}root[i]=lo.length?root[lo[0][1]]:i;un[i]=lo.length?un[lo[0][1]]:i;for(let [q,j] of lo)if(un[j]!==un[i])un[i]=-1;if(un[i]<0){lowAmb++;if(!lowAmbExample)lowAmbExample=6*i;}}
  let start=Math.ceil(N/4),end=Math.floor(N/3),J=start;for(let j=start;j<=end;j++)if(K[j]<K[J])J=j;
  let seed=new Uint8Array(N+1),B=new Uint8Array(N+1),stop=new Int32Array(N+1),g=new Int32Array(N+1),nseed=0,kcheck=0,blocks=new Map();
  for(let i=J+1;i<=N;i++){let c=E[i].filter(e=>e[1]<=J);kcheck+=c.length;if(c.length){seed[i]=B[i]=1;nseed++;let b=Math.floor(i/m);blocks.set(b,(blocks.get(b)||0)+1);}else if(E[i].length&&E[i].every(e=>B[e[1]]))B[i]=1;if(seed[i]||!E[i].length)stop[i]=g[i]=i;else{g[i]=g[E[i][0][1]];stop[i]=stop[E[i][0][1]];for(let [q,j] of E[i])if(stop[j]!==stop[i])stop[i]=-1;}}
  A(kcheck===K[J],"cut");for(let i=J+1;i<=N;i++){if(!B[i])A(!E[i].length||E[i].some(e=>!B[e[1]]),"escape");else if(!seed[i])A(E[i].length&&E[i].every(e=>B[e[1]]),"AND");}
  let bad=new Set();for(let [b,n] of blocks)if(n>1||inflow[b].size)bad.add(b);for(let i=J+1;i<=N;i++)if(seed[i]&&!E[i].some(e=>e[0]>=T&&e[1]<=J))bad.add(Math.floor(i/m));
  let dist=new Int32Array(N+1);dist.fill(999999);for(let i=J+1;i<=N;i++){if(seed[i])dist[i]=0;else for(let [q,j] of E[i])if(j>J&&(q<=U||q>=T))dist[i]=Math.min(dist[i],dist[j]+(q>=T?1:0));}
  let reachable=[0,0,0,0,0],D=0;for(let b=0;b<nb;b++)D=Math.max(D,inflow[b].size);
  for(let i=J+1;i<=N;i++)for(let k=0;k<reachable.length;k++)if(dist[i]<=k)reachable[k]++;
  for(let k=0;k<reachable.length;k++){let bd=blocks.size,term=bad.size;for(let j=1;j<=k;j++){term*=D;bd+=term;}A(reachable[k]<=m*bd,"reverse block bound");}
  let S=[],candidates=0,privateExample=null,remerge=null,closed=0,privateBlocks=new Set(),roots=new Set(),gtypes=new Set();
  for(let i=Math.ceil(2*N/3);i<=Math.floor(3*N/4);i++)if(i%m===0){
   let lo=E[i].filter(e=>e[0]>=T&&e[0]<=Math.floor(w/4)),hi=E[i].filter(e=>e[0]>=Math.ceil(w/3)&&e[0]<=Math.floor(w*2/3)),pair=null;
   for(let a of lo)for(let b of hi)if(Math.abs(a[1]-b[1])>=m){pair=[a,b];break;}
   if(!pair)continue;candidates++;let bs=pair.map(e=>Math.floor(e[1]/m)),ib=Math.floor(i/m);
   if(inflow[ib].size||bs.some(b=>[...inflow[b]].some(j=>j!==i))||new Set([ib,...bs]).size!==3)continue;
   A([ib,...bs].every(b=>!privateBlocks.has(b)),"private block overlap");[ib,...bs].forEach(b=>privateBlocks.add(b));
   let rr=pair.map(e=>root[e[1]]);A(rr[0]!==rr[1]&&!roots.has(rr[0])&&!roots.has(rr[1]),"distinct roots");rr.forEach(r=>roots.add(r));if(B[i]){closed++;A(rr.every(r=>B[r]),"forced roots");}
   S.push(i);gtypes.add(g[i]);let e={x:6*i,labels:pair.map(a=>a[0]),targets:pair.map(a=>6*a[1]),roots:rr.map(r=>6*r),stop:stop[i]>0?6*stop[i]:null};if(!privateExample)privateExample=e;if(!remerge&&stop[i]>0)remerge=e;
  }
  return {w,X,U,T,P,W,labels,distinct,branch,cut:6*J,Klabel:K[J],Ksrc:nseed,seedBlocks:blocks.size,badBlocks:bad.size,reachable,closedAll:B.reduce((a,b)=>a+b,0),upperVertices:N-J,lowAmb,lowAmbExample,candidates,privateCount:S.length,forcedClosed:closed,privateExample,remerge,greedyTypes:gtypes.size};
 }
 return [[101,5,11],[401,5,23],[1009,7,37],[2003,5,101],[4001,5,101],[1009,13,101]].map(a=>run(...a));
}
console.log(JSON.stringify(audit(),null,2));
