function audit(){
 const A=(ok,msg)=>{if(!ok)throw Error(msg)},d=q=>q%6===1?q-1:q+1;
 function run(w,Jold,U,T){
  const X=6*Math.floor(w*w/48),N=X/6,spf=new Int32Array(X+2);
  for(let i=2;i<spf.length;i++)if(!spf[i]){spf[i]=i;for(let j=i*i;j<spf.length;j+=i)if(!spf[j])spf[j]=i;}
  const E=Array.from({length:N+1},()=>[]),p=new Int32Array(N+1),diff=new Int32Array(N+2),diffg=new Int32Array(N+2);
  for(let i=1;i<=N;i++){
   let x=6*i;p[i]=Math.min(spf[x-1],spf[x+1]);
   for(let a of [x-1,x+1])while(a>1){let q=spf[a];if(q<=w){let j=i-d(q)/6;A(j>=0&&j<i,"descent");E[i].push([q,j]);if(q<=p[i]*p[i]){diff[j]++;diff[i]--;}}while(a%q===0)a/=q;}
   E[i].sort((a,b)=>a[0]-b[0]);if(E[i].length){A(E[i][0][0]===p[i],"min label");A(E[i].every(e=>e[1]<=E[i][0][1]),"monotone displacement");diffg[E[i][0][1]]++;diffg[i]--;}
   else A(p[i]>w,"true terminal");
  }
  let K=new Int32Array(N+1),Kg=new Int32Array(N+1),s=0,t=0;for(let i=0;i<=N;i++){s+=diff[i];t+=diffg[i];K[i]=s;Kg[i]=t;}
  function cut(J,H,B,R,detail=false){
   const M=Math.min(N,Math.floor((6*J+4*w)/6)),n=M-J,old=new Uint8Array(n+1),forced=new Uint8Array(n+1),trap=new Uint8Array(n+1),gate=new Uint8Array(n+1),owner=new Int32Array(n+1);
   const limit=Math.min(M,J+Math.ceil((w+R+2)/6)),Hidx=Math.floor(H/6);
   let oldSrc=0,nforced=0;
   for(let i=J+1;i<=limit;i++){
    let e=E[i],r=i-J;
    if(e.some(([q,j])=>q<=p[i]*p[i]&&j<=J)){old[r]=1;oldSrc++;}
    if(e.length&&e[0][1]<=J){forced[r]=1;nforced++;}
   }
   A(nforced===Kg[J],"forced count");A(nforced<=oldSrc&&oldSrc<=K[J],"cut capacity");
   for(let j=1;j<=Math.min(n,Hidx);j++)trap[j]=1;
   for(let r=Hidx+1;r<=n;r++)if(forced[r]){
    A(p[J+r]+1>=6*r&&p[J+r]+1>H,"rough forced");
    for(let j=Math.max(1,r-Math.floor(R/6));j<=Math.min(n,r+Math.floor(R/6));j++){trap[j]=1;if(!owner[j])owner[j]=r;}
   }
   for(let r=1;r<=n;r++)if(forced[r])A(trap[r],"forced contained");
   let classes={near:0,strip:0,high:0,noAlternative:0,collision:0},ng=0,nt=0,bypass=null,gateExample=null;
   for(let r=1;r<=n;r++){
    let i=J+r;if(trap[r]){nt++;continue;}if(!E[i].length)continue;
    let inside=E[i].filter(e=>e[1]>J);A(inside.length&&inside[0][0]===p[i],"fallback");
    let safe=inside.filter(e=>!trap[e[1]-J]);
    if(!safe.length){
     gate[r]=1;ng++;A(6*r<=2*w+R+H+4,"gate spatial support");
     let [q,y]=inside[0],yr=y-J;A(trap[yr],"entry");
     let typ=null;
     if(6*r<=H+B+R+2)typ="near";
     else if(yr<=Hidx)typ="strip";
     else {
      let xr=owner[yr];A(xr>Hidx&&forced[xr]&&Math.abs(6*(yr-xr))<=R,"seed witness");A(xr!==r,"distinct source/seed");
      if(q>B)typ="high";
      else {
       let alt=E[i].find(e=>e[0]<=B&&Math.abs(d(e[0])-d(q))>2*R);
       if(!alt)typ="noAlternative";
       else{
        let z=alt[1]-J;A(z>Hidx&&z>0&&trap[z]&&owner[z]&&owner[z]!==xr,"second seed witness");
        A(Math.abs(6*(z-owner[z]))<=R,"second offset");typ="collision";
       }
      }
     }
     classes[typ]++;if(!gateExample&&typ!=="near"&&typ!=="strip")gateExample={v:6*i,q:p[i],labels:E[i].map(e=>e[0]),targets:E[i].map(e=>6*e[1]),class:typ};
    } else if(trap[inside[0][1]-J]&&!safe.some(([q])=>q<=p[i]*p[i])&&!bypass){
     bypass={v:6*i,p:p[i],fallback:6*inside[0][1],alternative:safe[0][0],landing:6*safe[0][1]};A(bypass.alternative>p[i]*p[i],"bypass violates alpha");
    }
   }
   A(Object.values(classes).reduce((a,b)=>a+b,0)===ng,"classification");
   if(!detail)return {J:6*J,H,B,R,Klabel:K[J],Ksrc:oldSrc,Kforced:nforced,trap:nt,gates:ng,classes,bypass,gateExample};
   const S=[];for(let i=Math.ceil((6*J+3*w)/6);i<=M;i++)if(i%5===0)S.push(i);
   A(S.every(i=>!trap[i-J]&&!gate[i-J]),"sample outside");
   function stats(kind){
    let count=2*n+2,src=count-2,snk=count-1,adj=Array.from({length:count},()=>[]),original=[],good=new Uint8Array(n+1),g=new Int32Array(n+1);
    const id=r=>2*(r-1);
    function add(a,b){let f={to:b,rev:adj[b].length,c:1},z={to:a,rev:adj[a].length,c:0};adj[a].push(f);adj[b].push(z);original.push([a,b]);}
    for(let r=1;r<=n;r++){
     let i=J+r;if(kind==="gate"&&trap[r])continue;
     let terminal=!E[i].length,stop=kind==="old"?old[r]:kind==="free"?forced[r]:gate[r];
     add(id(r),id(r)+1);
     if(terminal||stop){add(id(r)+1,snk);good[r]=terminal?1:0;g[r]=r;}
     else{
      let targets=E[i].filter(([q,j])=>j>J&&(kind!=="old"||q<=p[i]*p[i])&&(kind!=="gate"||!trap[j-J])).map(e=>e[1]-J);
      A(targets.length,"no artificial stop");g[r]=g[targets[0]];good[r]=targets.some(y=>good[y])?1:0;
      for(let y of new Set(targets))add(id(r)+1,id(y));
     }
    }
    for(let i of S)add(src,id(i-J));
    let f=0,prev=new Int32Array(count),ei=new Int32Array(count),queue=new Int32Array(count);
    for(;;){prev.fill(-1);let h=0,t=0;prev[src]=src;queue[t++]=src;
     while(h<t&&prev[snk]<0){let a=queue[h++];for(let j=0;j<adj[a].length;j++){let e=adj[a][j];if(e.c&&prev[e.to]<0){prev[e.to]=a;ei[e.to]=j;queue[t++]=e.to;}}}
     if(prev[snk]<0){let c=original.filter(([a,b])=>prev[a]>=0&&prev[b]<0).length;A(c===f,"min cut");break;}
     for(let a=snk;a!==src;a=prev[a]){let b=prev[a],e=adj[b][ei[a]];e.c--;adj[a][e.rev].c++;}
     f++;
    }
    let ngood=S.filter(i=>good[i-J]).length,ngreedy=new Set(S.map(i=>g[i-J])).size,cap=kind==="old"?oldSrc:kind==="free"?nforced:ng;
    A(f>=ngreedy&&f<=Math.min(S.length,cap+ngood),"certificate bound");
    return {flow:f,stopTypes:ngreedy,trueReachable:ngood,capacity:cap};
   }
   return {J:6*J,H,B,R,Klabel:K[J],Ksrc:oldSrc,Kforced:nforced,trap:nt,gates:ng,classes,bypass,gateExample,S:S.length,old:stats("old"),free:stats("free"),gate:stats("gate")};
  }
  // Fixed practical bands for the independent forward-obstruction diagnostic.
  const P=6*[5,7,11,13].filter(q=>q<=U).reduce((a,b)=>a*b,1),m=P/6,inc=Array.from({length:Math.floor(N/m)+1},()=>new Set()),canFinishRestrictedFirst=new Uint8Array(N+1);
  for(let i=1;i<=N;i++){
   let a=E[i].filter(([q])=>q<=p[i]*p[i]);
   for(let [q,j] of a){if(q<=U)A(Math.floor(i/m)===Math.floor(j/m),"low barrier");if(q>=T)inc[Math.floor(j/m)].add(i);}
   canFinishRestrictedFirst[i]=!a.length||a.some(([q,j])=>q>=T||q<=U&&canFinishRestrictedFirst[j])?1:0;
   if(!canFinishRestrictedFirst[i]&&!a.some(e=>e[0]<=U))A(p[i]>U&&p[i]<T,"medium-only pseudo-terminal");
  }
  let cohort=0,blocked=0,privateN=0,privateBlocked=0,blockedExample=null;
  for(let i=Math.ceil(2*N/3);i<=Math.floor(3*N/4);i++)if(i%m===0&&p[i]>U){
   let a=E[i].filter(([q])=>q<=p[i]*p[i]),lo=a.filter(e=>e[0]>=T&&e[0]<=w/4),hi=a.filter(e=>e[0]>=w/3&&e[0]<=2*w/3),pair=null;
   for(let q of lo)for(let r of hi)if(Math.abs(q[1]-r[1])>=m){pair=[q,r];break;}if(!pair)continue;
   cohort++;let blockedAll=a.filter(e=>e[0]>=T).every(e=>!canFinishRestrictedFirst[e[1]]);
   if(blockedAll){blocked++;if(!blockedExample)blockedExample={x:6*i,labels:pair.map(e=>e[0]),targets:pair.map(e=>6*e[1])};}
   let b=Math.floor(i/m),bs=pair.map(e=>Math.floor(e[1]/m));
   if(new Set([b,...bs]).size!==3||inc[b].size||bs.some(z=>[...inc[z]].some(v=>v!==i)))continue;
   privateN++;if(blockedAll)privateBlocked++;
  }
  let J=Jold/6,H=6*Math.max(2,Math.floor(Math.sqrt(w)/6)),B=Math.max(5,Math.floor(H/2));
  const controls=[cut(J,0,0,0,true),cut(J,H,B,0,true),cut(J,H,B,6,true)];
  // Deterministic sampled cuts; choose by gate count only, not endpoint information.
  const jmin=Math.ceil(N/4),jmax=Math.floor(N/3),cuts=[];
  for(let k=0;k<65;k++){let j=jmin+Math.floor((jmax-jmin)*k/64);if(!cuts.includes(j))cuts.push(j);}
  let sample=cuts.map(j=>cut(j,0,0,0)),best=sample.reduce((a,b)=>b.gates<a.gates?b:a),worse=sample.find(z=>z.gates>z.Kforced),extra=sample.find(z=>z.bypass);
  return {w,X,forward:{U,T,P,cohort,blocked,privateN,privateBlocked,blockedExample},controls,sampled:{n:sample.length,meanForced:sample.reduce((a,b)=>a+b.Kforced,0)/sample.length,meanGate:sample.reduce((a,b)=>a+b.gates,0)/sample.length,best:cut(best.J/6,0,0,0,true),worse:worse||null,alphaBypass:extra?.bypass||null}};
 }
 return [[101,342,5,11],[401,5466,5,23],[1009,32772,7,37],[2003,144954,5,101],[4001,562572,5,101]].map(a=>run(...a));
}
console.log(JSON.stringify(audit(),null,2));
