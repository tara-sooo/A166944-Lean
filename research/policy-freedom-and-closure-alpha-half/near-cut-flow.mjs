function flowAudit(){
 const A=(v,m)=>{if(!v)throw Error(m)},d=q=>q%6===1?q-1:q+1;
 function run(w,J0,U,T){
  let X=6*Math.floor(w*w/48),J=J0/6,N=X/6,M=Math.min(N,Math.floor((J0+3*w)/6));
  let spf=new Int32Array(X+2);for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i;}
  let E=Array.from({length:N+1},()=>[]),p=new Int32Array(N+1),P=6*[5,7,11,13].filter(q=>q<=U).reduce((a,b)=>a*b,1),m=P/6,inc=Array.from({length:Math.floor(N/m)+1},()=>new Set());
  for(let i=1;i<=N;i++){let x=6*i;p[i]=Math.min(spf[x-1],spf[x+1]);for(let a of [x-1,x+1])while(a>1){let q=spf[a];if(q<=w&&q<=p[i]*p[i]){let j=i-d(q)/6;E[i].push([q,j]);if(q>=T)inc[Math.floor(j/m)].add(i);}while(a%q===0)a/=q;}E[i].sort((a,b)=>a[0]-b[0]);}
  let B=new Uint8Array(M+1),seed=new Uint8Array(M+1),stop=new Int32Array(M+1),greedy=new Int32Array(M+1),dist=new Int32Array(M+1);dist.fill(999999);
  let K=0,Klabel=0;
  for(let i=J+1;i<=M;i++){
   let ce=E[i].filter(e=>e[1]<=J);
   if(ce.length){K++;Klabel+=ce.length;seed[i]=B[i]=1;dist[i]=0;}
   else if(E[i].length&&E[i].every(e=>B[e[1]]))B[i]=1;
   if(seed[i]||!E[i].length)greedy[i]=stop[i]=i;else{greedy[i]=greedy[E[i][0][1]];stop[i]=stop[E[i][0][1]];for(let e of E[i])if(stop[e[1]]!==stop[i])stop[i]=-1;}
   if(!seed[i])for(let [q,j] of E[i])if(j>J&&(q<=U||q>=T))dist[i]=Math.min(dist[i],dist[j]+(q>=T?1:0));
  }
  const S=[],two=[],priv=[],blocks=new Set();let privateExample=null;
  for(let i=Math.ceil((J0+2*w)/6);i<=M;i++)if(i%m===0){
   S.push(i);let aa=E[i].filter(e=>e[0]>=T&&e[0]<=w/4),bb=E[i].filter(e=>e[0]>=w/3&&e[0]<=2*w/3),pair=null;
   for(let a of aa)for(let b of bb)if(Math.abs(a[1]-b[1])>=m){pair=[a,b];break;}
   if(!pair)continue;two.push(i);
   let bs=pair.map(e=>Math.floor(e[1]/m)),ib=Math.floor(i/m);
   if(new Set([ib,...bs]).size!==3||inc[ib].size||bs.some(b=>[...inc[b]].some(j=>j!==i)))continue;
   A([ib,...bs].every(b=>!blocks.has(b)),"private blocks");[ib,...bs].forEach(b=>blocks.add(b));priv.push(i);
   if(!privateExample)privateExample={x:6*i,labels:pair.map(e=>e[0]),targets:pair.map(e=>6*e[1])};
  }
  function maxflow(S){
   let n=2*(M-J)+2,src=n-2,snk=n-1,adj=Array.from({length:n},()=>[]);
   const I=i=>2*(i-J-1);
   function add(a,b){let f={to:b,rev:adj[b].length,cap:1},r={to:a,rev:adj[a].length,cap:0};adj[a].push(f);adj[b].push(r);}
   for(let i=J+1;i<=M;i++){
    let a=I(i);add(a,a+1);
    if(seed[i]||!E[i].length)add(a+1,snk);
    else for(let j of new Set(E[i].map(e=>e[1])))add(a+1,I(j));
   }
   for(let i of S)add(src,I(i));
   let f=0,prev=new Int32Array(n),ei=new Int32Array(n),queue=new Int32Array(n);
   for(;;){prev.fill(-1);let h=0,t=0;prev[src]=src;queue[t++]=src;
    while(h<t&&prev[snk]<0){let a=queue[h++];for(let j=0;j<adj[a].length;j++){let e=adj[a][j];if(e.cap&&prev[e.to]<0){prev[e.to]=a;ei[e.to]=j;queue[t++]=e.to;}}}
    if(prev[snk]<0){
     let cut=0;for(let a=0;a<n;a++)if(prev[a]>=0)for(let e of adj[a])if(prev[e.to]<0){A(e.cap===0,"residual cut");if(adj[e.to][e.rev].cap===1)cut++;}
     // Reverse residual arcs have their paired original arc cap 1 only when unused, so this count is
     // not an original cut capacity. Independently certify using original topology below.
     let originalCut=0;const hit=(a,b)=>{if(prev[a]>=0&&prev[b]<0)originalCut++;};
     for(let i=J+1;i<=M;i++){let a=I(i);hit(a,a+1);if(seed[i]||!E[i].length)hit(a+1,snk);else for(let j of new Set(E[i].map(e=>e[1])))hit(a+1,I(j));}
     for(let i of S)hit(src,I(i));A(originalCut===f,"max-flow/min-cut equality");return f;
    }
    for(let a=snk;a!==src;a=prev[a]){let b=prev[a],e=adj[b][ei[a]];e.cap--;adj[a][e.rev].cap++;}
    f++;
   }
  }
  function stats(s){let f=maxflow(s),g=new Set(s.map(i=>greedy[i])).size,out=s.filter(i=>!B[i]).length;A(f>=g&&f<=s.length,"flow");A(f<=K+out,"capacity+outside bound");return {n:s.length,greedy:g,flow:f,outsideB:out,outsideV4:s.filter(i=>dist[i]>4).length};}
  let counter=null;for(let i=J+1;i<=M;i++)if(stop[i]>0&&stop[i]!==i&&new Set(E[i].map(e=>e[1])).size>=2){counter={x:6*i,edges:E[i].map(e=>[e[0],6*e[1]]),uniqueStop:6*stop[i]};break;}
  return {w,X,J:J0,U,T,P,Ksrc:K,Klabel,S:stats(S),two:stats(two),private:stats(priv),privateExample,counter};
 }
 return [[101,342,5,11],[401,5466,5,23],[1009,32772,7,37],[2003,144954,5,101],[4001,562572,5,101]].map(a=>run(...a));
}
console.log(JSON.stringify(flowAudit(),null,2));
