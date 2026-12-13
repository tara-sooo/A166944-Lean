const thresholdAudit = function thresholdAudit(){
const ck=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>((x%p)+p)%p;
function determinant(A){let M=A.map(r=>r.map(BigInt)),n=M.length,sign=1n,prev=1n;if(!n)return 1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!M[j][i])j++;if(j===n)return 0n;if(j!==i){[M[j],M[i]]=[M[i],M[j]];sign=-sign}let a=M[i][i];for(j=i+1;j<n;j++){for(let k=i+1;k<n;k++){let t=M[j][k]*a-M[j][i]*M[i][k];ck(t%prev===0n,"Bareiss");M[j][k]=t/prev}M[j][i]=0n}prev=a}return sign*M[n-1][n-1]}
function vp(n,p){p=BigInt(p);ck(n!==0n,"zero");let a=0;while(n%p===0n){a++;n/=p}return a}
function graph(w){let X=6*Math.floor(w*w/48),J=6*Math.floor(X/24),n=Math.floor(3*w/6),spf=Array.from({length:X+2},(_,i)=>i);for(let i=2;i*i<=X+1;i++)if(spf[i]===i)for(let j=i*i;j<=X+1;j+=i)if(spf[j]===j)spf[j]=i;function fs(x){let a=[];while(x>1){let p=spf[x];a.push(p);while(x%p===0)x/=p}return a}let E=[],stops=[],starts=[],boundary=0,by=Array.from({length:n},()=>[]);for(let i=0;i<n;i++){let x=J+6*(i+1),f=[...new Set([...fs(x-1),...fs(x+1)])],p=Math.min(...f),a=f.filter(q=>q>=5&&q<=w&&q<=p*p).map(q=>({q,u:i,v:i-(q-(q%6===1?1:-1))/6}));if(x>=J+2*w)starts.push(i);if(!a.length||a.some(e=>e.v<0)){stops.push(i);if(a.length)boundary++}else for(let e of a){e.id=E.length;E.push(e);by[i].push(e)}}return {w,X,J,n,E,by,starts,stops,boundary,primes:Array.from({length:w-1},(_,i)=>i+2).filter(p=>spf[p]===p)}}
function flow(G,S,T,p,cut=Infinity){let {n,E}=G,N=2*n+2,src=2*n,sink=src+1,A=Array.from({length:N},()=>[]);function add(u,v,c){let e={v,cap:1,c,rev:A[v].length},r={v:u,cap:0,c:-c,rev:A[u].length};A[u].push(e);A[v].push(r);return e}for(let i=0;i<n;i++)add(2*i,2*i+1,0);let es=E.map(e=>add(2*e.u+1,2*e.v,Number(e.q===p))),ss=S.map(i=>add(src,2*i,0)),tt=T.map(i=>add(2*i+1,sink,0)),f=0,c=0;
 while(true){let d=Array(N).fill(Infinity),prev=Array(N),inq=Array(N).fill(false),q=[src];d[src]=0;inq[src]=true;for(let k=0;k<q.length;k++){let u=q[k];inq[u]=false;for(let i=0;i<A[u].length;i++){let e=A[u][i];if(e.cap&&d[e.v]>d[u]+e.c){d[e.v]=d[u]+e.c;prev[e.v]=[u,i];if(!inq[e.v]){q.push(e.v);inq[e.v]=true}}}}if(!Number.isFinite(d[sink])||d[sink]>=cut)break;for(let v=sink;v!==src;){let [u,i]=prev[v],e=A[u][i];e.cap--;A[v][e.rev].cap++;v=u}f++;c+=d[sink]}
 return {f,c,S:S.filter((_,i)=>!ss[i].cap),T:T.filter((_,i)=>!tt[i].cap),used:es.map(e=>!e.cap)}
}

function checkThreshold(G,z,p,a){let m=BigInt(p)**BigInt(a),P=BigInt(p),T=G.stops,S=G.starts,tmap=new Map(T.map((v,j)=>[v,j])),W=[];const modB=x=>((x%m)+m)%m;
 for(let i=0;i<G.n;i++){let b=Array(T.length).fill(0n);if(tmap.has(i))b[tmap.get(i)]=1n;else for(let e of G.by[i])for(let j=0;j<T.length;j++)b[j]=modB(b[j]+BigInt(e.q*z[e.id])*W[e.v][j]);W.push(b)}
 let A=S.map(i=>W[i].slice()),rank=0,vals=[];
 function valuation(x){if(!x)return a;let v=0;while(x%P===0n){v++;x/=P}return v}
 function inv(u,M){let a=u,b=M,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inverse");return (x%M+M)%M}
 for(let k=0;k<Math.min(S.length,T.length);k++){let v=a,ii=-1,jj=-1;for(let i=k;i<S.length;i++)for(let j=k;j<T.length;j++){let t=valuation(A[i][j]);if(t<v){v=t;ii=i;jj=j}}if(v===a)break;[A[k],A[ii]]=[A[ii],A[k]];for(let i=k;i<S.length;i++)[A[i][k],A[i][jj]]=[A[i][jj],A[i][k]];let d=P**BigInt(v),M=m/d,u=inv(A[k][k]/d,M);for(let i=k+1;i<S.length;i++){let t=(A[i][k]/d*u)%M;for(let j=k;j<T.length;j++)A[i][j]=modB(A[i][j]-t*A[k][j]);if(A[i][k])throw Error("Smith row")}rank++;vals.push(v)}
 return {rank,vals};
}
function run(w){const G=graph(w),{n,E,primes}=G,V=E.map(e=>({i:e.u,j:e.v,q:e.q,id:e.id}));
 function local(p){let a=1+(p%3),f=flow(G,G.starts,G.stops,p,a),r=f.f,S=f.S,T=f.T,N=n+r; const fixed=[...Array.from({length:n},(_,i)=>({i,j:i,q:0})),...S.map((j,k)=>({i:n+k,j,q:0})),...T.map((i,k)=>({i,j:n+k,q:0}))],all=[...fixed,...V]; if(!r)return {p,a,r,mu:0,zero:true};let match=Array(N);for(let e of fixed)match[e.i]=e;for(let e of V)if(f.used[e.id])match[e.i]=e;ck(new Set(match.map(e=>e.j)).size===N,"permutation");
  const cost=e=>Number(e.q===p);
  let v=Array(N).fill(0),passes=0;while(true){let changed=false;for(let e of all){let m=match[e.i],b=v[m.j]+cost(e)-cost(m);if(v[e.j]>b){v[e.j]=b;changed=true}}if(!changed)break;ck(++passes<N,"negative cycle")}
  let u=match.map((e,i)=>cost(e)-v[e.j]);ck(u.reduce((a,b)=>a+b,0)+v.reduce((a,b)=>a+b,0)===f.c,"dual");
  let norm=e=>{let t=cost(e)-u[e.i]-v[e.j];ck(t>=0,"dual feasible");return t?0:mod(e.q?(e.q===p?-1:-e.q):1,p)};
  const invtab=Array(p).fill(0);for(let j=1;j<p;j++){let k=1;while(j*k%p!==1)k++;invtab[j]=k}
  let M=Array.from({length:N},()=>new Int32Array(N)),B=Array.from({length:N},(_,i)=>{let a=new Int32Array(N);a[i]=1;return a});
  for(let e of fixed)M[e.i][e.j]=mod(M[e.i][e.j]+norm(e),p);for(let e of V)if(f.used[e.id])M[e.i][e.j]=mod(M[e.i][e.j]+norm(e),p);
  for(let j=0;j<N;j++){let i=j;while(i<N&&!M[i][j])i++;ck(i<N,"initial invertible");if(i!==j){[M[i],M[j]]=[M[j],M[i]];[B[i],B[j]]=[B[j],B[i]]}let a=invtab[M[j][j]];if(a!==1)for(let k=0;k<N;k++){M[j][k]=M[j][k]*a%p;B[j][k]=B[j][k]*a%p}for(i=0;i<N;i++)if(i!==j&&M[i][j]){let t=M[i][j];for(let k=0;k<N;k++){M[i][k]=mod(M[i][k]-t*M[j][k],p);B[i][k]=mod(B[i][k]-t*B[j][k],p)}}}
  return {p,a,r,mu:f.c,used:f.used,norm:V.map(norm),B,invtab,passes}
 }
 let L=primes.map(local),z=[],maxForbidden=0,updates=0;for(let e of V){let forb=[];for(let a of L){if(a.zero)continue;let t=a.norm[e.id]*a.B[e.j][e.i]%a.p;if(t)forb.push([a.p,mod(Number(a.used[e.id])-a.invtab[t],a.p)])}maxForbidden=Math.max(maxForbidden,forb.length);let x=0;while(forb.some(([p,b])=>x%p===b))x++;z.push(x);
  for(let a of L){if(a.zero)continue;let N=a.B.length,p=a.p,delta=mod((x-Number(a.used[e.id]))*a.norm[e.id],p);if(!delta)continue;let B=a.B,den=(1+delta*B[e.j][e.i])%p;ck(den!==0,"update invertible");let f=delta*a.invtab[den]%p,row=Array.from(B[e.j]),col=B.map(v=>v[e.i]);for(let i=0;i<N;i++)if(col[i]){let t=f*col[i]%p;for(let j=0;j<N;j++)if(row[j])B[i][j]=mod(B[i][j]-t*row[j],p)}updates++}
 }

 let thresholds=L.map(t=>{let actual=checkThreshold(G,z,t.p,t.a);ck(actual.rank===t.r,"threshold rank");return {p:t.p,a:t.a,generic:t.r,actual:actual.rank,smithBelow:actual.vals,minimumCost:t.mu}});
 return {w,n,starts:G.starts.length,stops:G.stops.length,variables:E.length,primes:primes.length,maxWeight:Math.max(...z),maxForbidden,updates,thresholds,weights:z};
}
return {graphs:[101,211,401,701].map(run)};
};
console.log(JSON.stringify(thresholdAudit(),null,2));
