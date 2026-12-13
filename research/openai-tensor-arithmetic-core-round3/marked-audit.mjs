const auditCore = function auditCore(caseID){
 const ck=(x,m)=>{if(!x)throw Error(m)},mod=(a,b)=>((a%b)+b)%b;
 function primesTo(w){let a=new Uint8Array(w+1),p=[];for(let i=2;i<=w;i++)if(!a[i]){p.push(i);if(i*i<=w)for(let j=i*i;j<=w;j+=i)a[j]=1}return p}
 function graph(w,J,primes){
  const X=6*Math.floor(w*w/48),n=Math.floor(3*w/6),m=Math.ceil((4*w+300)/6),min=new Int32Array(m+1),A=Array.from({length:m+1},()=>[]);
  for(let q of primes)if(q>=5){let inv=q%6===1?(5*q+1)/6:(q+1)/6,d=(q-(q%6===1?1:-1))/6;for(let sign of [-1,1]){let i=mod(mod(sign-J,q)*inv,q);if(!i)i=q;for(;i<=m;i+=q){if(!min[i])min[i]=q;if(q<=min[i]*min[i])A[i].push({q,to:i-d})}}}
  let B=new Uint8Array(n+1),T=new Uint8Array(n+1),K=0;
  for(let i=1;i<=n;i++){if(!min[i])T[i]=1;else if(A[i].some(e=>e.to<=0)){B[i]=T[i]=1;K++}else ck(A[i].length>0,"nonterminal")}
  return {w,X,J,n,m,min,A,B,T,K,primes};
 }
 function maxflow(G,S,filter,which="all"){
  const {n,A,T,B}=G,seen=new Uint8Array(n+1),queue=[];for(let s of S)if(!seen[s]){seen[s]=1;queue.push(s)}
  for(let k=0;k<queue.length;k++){let i=queue[k];if(T[i])continue;for(let e of A[i])if(filter(i,e)&&!seen[e.to]){ck(e.to>0&&e.to<=n,"reach");seen[e.to]=1;queue.push(e.to)}}
  let ids=new Int32Array(n+1);ids.fill(-1);queue.forEach((v,k)=>ids[v]=k);
  let N=2*queue.length+2,src=N-2,sink=N-1,adj=Array.from({length:N},()=>[]);function add(u,v){let a={v,c:1,initial:1,r:adj[v].length},b={v:u,c:0,initial:0,r:adj[u].length};adj[u].push(a);adj[v].push(b)}
  for(let i of queue){let u=2*ids[i];add(u,u+1);if(T[i]){if(which==="all"||(which==="true"&&!B[i])||(which==="boundary"&&B[i]))add(u+1,sink)}else for(let e of A[i])if(filter(i,e))add(u+1,2*ids[e.to])}
  for(let i of S)add(src,2*ids[i]);
  let f=0,prev=new Int32Array(N),arc=new Int32Array(N),q=new Int32Array(N);
  while(true){prev.fill(-1);prev[src]=src;q[0]=src;let b=1;for(let a=0;a<b&&prev[sink]<0;a++){let u=q[a];for(let j=0;j<adj[u].length;j++){let e=adj[u][j];if(e.c&&prev[e.v]<0){prev[e.v]=u;arc[e.v]=j;q[b++]=e.v;if(e.v===sink)break}}}if(prev[sink]<0)break;f++;for(let v=sink;v!==src;v=prev[v]){let e=adj[prev[v]][arc[v]];e.c--;adj[v][e.r].c++}}
  let cut=0;for(let i=0;i<N;i++)if(prev[i]>=0)for(let e of adj[i])if(prev[e.v]<0)cut+=e.initial;ck(cut===f,'maxflow mincut');
  return {rank:f,cut,reachableVertices:queue.length,reachableTrue:queue.filter(i=>T[i]&&!B[i]).length,reachableBoundary:queue.filter(i=>B[i]).length,deficiency:S.length-f};
 }
 function diagnose(G,cfg){
  const {w,X,J,n,m,A,min,T,B,K,primes}=G,{Q,R,P,q1,q2,pmin}=cfg,bsize=P/6,Ri=R/6;
  const block=i=>Math.floor((J+6*i)/P),base=block(1),nb=block(m)+1-base,bi=i=>block(i)-base,medium=(i,e)=>e.q<Q&&block(i)!==block(e.to),high=(i,e)=>e.q>=Q&&block(i)!==block(e.to);
  let rough=new Int32Array(m+1),hin=new Int32Array(m+1),hiByB=Array.from({length:nb},()=>[]),outByB=Array.from({length:nb},()=>[]);
  for(let i=1;i<=m;i++){rough[i]=rough[i-1]+Number(!min[i]||min[i]>=Math.sqrt(Q));for(let e of A[i])if(e.q>=Q&&e.to>0){hin[e.to]++;hiByB[bi(e.to)].push({i,e});if(high(i,e))outByB[bi(i)].push({i,e})}}
  let hpre=new Int32Array(m+1);for(let i=1;i<=m;i++)hpre[i]=hpre[i-1]+hin[i];const sum=(a,l,r)=>a[Math.min(m,r)]-a[Math.max(0,l-1)];
  let candidate=0,forward=0,privateRows=[],possibleCount=0,collisionBy=new Map(),highBad=0;
  for(let i=Math.ceil(2*w/6);i<=n;i++){let x=J+6*i;if(!min[i]||min[i]<pmin||T[i])continue;let a=A[i].find(e=>e.q>=q1[0]&&e.q<=q1[1]&&(x-1)%e.q===0),b=A[i].find(e=>e.q>=q2[0]&&e.q<=q2[1]&&(x+1)%e.q===0);if(!a||a.q<Q||(!cfg.oneMark&&(!b||b.q<Q||Math.abs(a.to-b.to)<=2*Ri)))continue;if(cfg.oneMark)b=null;candidate++;
   if((cfg.oneMark?[a]:A[i]).some(e=>e.to-Ri<1||sum(rough,e.to-Ri,e.to)>0))continue;forward++;
   let ingress=[a,b].filter(Boolean).some(e=>{let l=e.to-2*Ri,r=e.to+2*Ri,own=A[i].filter(f=>f.q>=Q&&f.to>=l&&f.to<=r).length;return sum(hpre,l,r)>own});if(ingress)continue;
   let possible=new Set(),last=[];for(let v=a.to-Ri;v<=a.to;v++){ck(!T[v]&&A[v].every(e=>e.q<Q),"private window");for(let e of A[v])if(e.to<a.to-Ri){possible.add(e.to);last.push([v,e.q,e.to])}}
   let exit=a.to,prefix=[exit];while(exit>=a.to-Ri){exit=A[exit][0].to;prefix.push(exit)}ck(possible.has(exit),"exit");
   let bs=new Set([...possible].map(bi)),bad=[...bs].some(j=>hiByB[j].length>0);
   if(bad)highBad++;possibleCount+=last.length;let row={origin:i,a:a.to,b:b?b.to:null,mark:a.q,second:b?b.q:null,exit,prefix,possible:[...possible],highBad:bad};let id=privateRows.length;privateRows.push(row);
   for(let j of bs){if(!collisionBy.has(j))collisionBy.set(j,[]);collisionBy.get(j).push(id)}
   if(cfg.sampleCap&&privateRows.length>=cfg.sampleCap)break;
  }
  let conflicts=new Set(),badRows=new Set();for(let list of collisionBy.values())for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){let u=list[i],v=list[j];conflicts.add(u+","+v);badRows.add(u);badRows.add(v)}
  let protectedRows=privateRows.filter((r,i)=>!r.highBad&&!badRows.has(i)),S=protectedRows.map(r=>r.exit),allS=[...new Set(privateRows.map(r=>r.exit))];ck(new Set(S.map(block)).size===S.length,"protected starts distinct");
  // Check separation using the actual two-mark hypotheses (even same origin's windows disjoint).
  let landings=privateRows.flatMap(r=>r.b===null?[r.a]:[r.a,r.b]).sort((a,b)=>a-b);for(let i=1;i<landings.length;i++)ck(landings[i]-landings[i-1]>2*Ri,"private landings separated");
  // Actual high-edge exceptions, no redefinition of original stops. Practical top band w/2.
  const cap=w/2,badEdge=new Set(),tag=(i,e)=>i+":"+e.q;let top=0,pairs=0,through=0,highEdges=0;
  for(let i=1;i<=n;i++)if(!T[i])for(let e of A[i])if(high(i,e)){highEdges++;if(e.q>cap){badEdge.add(tag(i,e));top++}}
  for(let j=0;j<nb;j++){
   let h=hiByB[j].filter(z=>z.i<=n&&!T[z.i]&&high(z.i,z.e)&&z.e.q<=cap),o=outByB[j].filter(z=>z.i<=n&&!T[z.i]&&z.e.q<=cap);
   for(let a=0;a<h.length;a++)for(let b=a+1;b<h.length;b++)if(h[a].i!==h[b].i){pairs++;badEdge.add(tag(h[a].i,h[a].e));badEdge.add(tag(h[b].i,h[b].e))}
   for(let a of h)for(let b of o){ck(a.e.q!==b.e.q,"equal-label high through block");through++;badEdge.add(tag(a.i,a.e));badEdge.add(tag(b.i,b.e))}
  }
  let allowed=()=>true;const rankAll=maxflow(G,allS,allowed),nontrivial=allS.filter(i=>!T[i]),rankNontrivial=maxflow(G,nontrivial,allowed,"true"),originRank=maxflow(G,privateRows.map(r=>r.origin),allowed);
  let bandRanks={all:rankAll.rank,removeTop:maxflow(G,allS,(i,e)=>e.q<=cap).rank,removeHigh:maxflow(G,allS,(i,e)=>e.q<Q).rank,removeMediumCross:maxflow(G,allS,(i,e)=>!medium(i,e)).rank,protected:maxflow(G,S,allowed).rank,protectedTrueNonterminal:maxflow(G,S.filter(i=>!T[i]),allowed,"true").rank};
  const pick=(i,mode)=>{let a=A[i];if(mode==="least")return a[0];if(mode==="greatest")return a[a.length-1];return a.find(e=>!medium(i,e))||a[0]};
  function policy(S,mode,limit=Infinity,stopBad=false){
   let sB=new Map(),incoming=new Map(),verts=new Set(),used=new Set(),physicalVertices=new Set(),physicalEdges=new Set(),end=[],paths=[],maxLen=0,maxMed=0,maxDisp=0;for(let i of S)sB.set(block(i),(sB.get(block(i))||0)+1);
   let par=new Map();function rt(x){if(!par.has(x))par.set(x,x);let y=x;while(par.get(y)!==y)y=par.get(y);while(par.get(x)!==x){let z=par.get(x);par.set(x,y);x=z}return y}function join(a,b){let x=rt(a),y=rt(b);if(x!==y)par.set(x,y)}
   for(let start of S){let i=start,t=0,steps=0,typ="";rt(block(i));while(true){verts.add(block(i));physicalVertices.add(i);if(T[i]){typ=B[i]?"boundary":"true";break}if(t>=limit){typ="horizon";break}let e=pick(i,mode);if(stopBad&&badEdge.has(tag(i,e))){typ="exception";break}
     if(medium(i,e))t++;steps++;let k=tag(i,e);physicalEdges.add(k);if(block(i)!==block(e.to)&&!used.has(k)){used.add(k);let j=block(e.to),v=incoming.get(j)||[0,0];v[e.q>=Q?0:1]++;incoming.set(j,v);join(block(i),j)}i=e.to;
    }end.push({i,typ,steps,t});paths.push([start,i]);maxLen=Math.max(maxLen,steps);maxMed=Math.max(maxMed,t);maxDisp=Math.max(maxDisp,6*(start-i))}
   let D=0,M=0,H=0,highStart=0;for(let b of verts){let s=sB.get(b)||0,[h,m]=incoming.get(b)||[0,0];D+=Math.max(0,s+h+m-1);M+=Math.max(0,s+h+m-1)-Math.max(0,s+h-1);H+=Math.max(0,h-1);highStart+=Math.max(0,s+h-1)-Math.max(0,h-1)}
   let components=new Set([...verts].map(rt)).size;ck(D===S.length+used.size-verts.size,"block Euler");ck(components>=S.length-D,"component lower");ck(D===M+H+highStart,"merge decomposition");
   if(stopBad){ck(H===0,"exception-free high excess");ck(highStart===0,"protected ingress");for(let a of end)if(a.typ==="horizon")ck(a.t===limit,"horizon")}
   let groups=new Map();for(let [a,b] of paths){if(!groups.has(b))groups.set(b,[]);groups.get(b).push(a)}let E=0,withinPairs=0,withinLog=0,groupVand=0,cong=[5,7,11,13,17,19,23,29,31].map(p=>[p,0]),example=null;
   for(let [b,list] of groups){E+=list.length**2;for(let u=0;u<list.length;u++)for(let v=u+1;v<list.length;v++){let d=Math.abs(list[u]-list[v])*6;withinPairs++;withinLog+=Math.log(d);for(let a of cong)if(d%a[0]===0)a[1]++;if(!example&&d%5&&d%7)example={starts:[J+6*list[u],J+6*list[v]],end:J+6*b,difference:d}}let lg=0;for(let j=1;j<list.length;j++){lg+=Math.log(j);groupVand-=lg}}
   groupVand+=withinLog;
   let counts={true:0,boundary:0,horizon:0,exception:0};for(let a of end)counts[a.typ]++;
   return {mode,limit:Number.isFinite(limit)?limit:null,starts:S.length,counts,uniqueEnds:groups.size,components,physicalComponents:physicalVertices.size-physicalEdges.size,D,M,H,highStart,maxSteps:maxLen,maxMedium:maxMed,maxDisplacement:maxDisp,energy:E,withinPairs,withinGroupNormalizedVandermondeLog:groupVand,withinPairCongruences:cong,example,blockEdges:used.size};
  }
  function flowCost(S,mode,t){
   let states=new Map(),sB=new Float64Array(nb),mh=new Float64Array(nb),hh=new Float64Array(nb),msq=new Float64Array(nb),F=new Map();
   function add(i,k,f){let a=states.get(i);if(!a){a=new Map();states.set(i,a)}a.set(k,(a.get(k)||0)+f)}
   for(let i of S){add(i,0,1);sB[bi(i)]++}
   let term=new Map(),total=0,counts={true:0,boundary:0,horizon:0,exception:0};
   function stop(i,m,typ){total+=m;term.set(i,(term.get(i)||0)+m);counts[typ]+=m}
   for(let i=n;i>=1;i--){let row=states.get(i);if(!row)continue;states.delete(i);for(let [k,mass] of row){
    if(T[i]){stop(i,mass,B[i]?"boundary":"true");continue}if(k===t){stop(i,mass,"horizon");continue}
    let options=A[i];if(mode==="prefer"){let good=options.filter(e=>!medium(i,e));if(good.length)options=good}
    let f=mass/options.length;for(let e of options){if(badEdge.has(tag(i,e))){stop(i,f,"exception");continue}let cross=block(i)!==block(e.to),me=medium(i,e);if(cross){let j=bi(e.to),key=tag(i,e),a=F.get(key);if(a)a.f+=f;else F.set(key,{j,me,f})}add(e.to,k+Number(me),f)}
   }}
   ck(Math.abs(total-S.length)<1e-7*Math.max(1,S.length),"mass");
   for(let {j,me,f} of F.values())if(me){mh[j]+=f;msq[j]+=f*f}else hh[j]+=f;
   let cost=0;for(let j=0;j<nb;j++)cost+=sB[j]*mh[j]+mh[j]*hh[j]+(mh[j]*mh[j]-msq[j])/2;let energy=0;for(let v of term.values())energy+=v*v;
   return {mode,t,starts:S.length,cost,ratio:S.length?cost/S.length:null,terminalEnergy:energy,counts};
  }
  let policies=[...["least","greatest","prefer"].map(mode=>policy(S,mode)),...["least","prefer"].flatMap(mode=>[1,4,16,64].map(t=>policy(S,mode,t,true)))];
  let flowCosts=S.length?[1,4,16,64].flatMap(t=>["uniform","prefer"].map(mode=>flowCost(S,mode,t))):[];
  // exact log factor check for all chosen exit points (ordinary physical coordinates).
  let sorted=allS.slice().sort((a,b)=>a-b),nV=sorted.length,logV=0,baseline=0,vps={},bvps={};function factor(d,M){for(let p of primes){if(p*p>d)break;while(d%p===0){M[p]=(M[p]||0)+1;d/=p}}if(d>1)M[d]=(M[d]||0)+1}
  for(let i=0;i<nV;i++)for(let j=i+1;j<nV;j++){let d=6*(sorted[j]-sorted[i]);logV+=Math.log(d);factor(d,vps);let a=j-i;baseline+=Math.log(a);factor(a,bvps)}
  let factorLog=0;for(let p of new Set([...Object.keys(vps),...Object.keys(bvps)])){let d=(vps[p]||0)-(bvps[p]||0);ck(d>=0,"Vandermonde baseline");factorLog+=d*Math.log(Number(p))}
  ck(Math.abs(logV-baseline-factorLog)<1e-7*Math.max(1,factorLog),"Vandermonde identity");
  return {w,X,J,K,cfg,candidate,forward,private:privateRows.length,allPossibleExitEdges:possibleCount,distinctChosenExits:allS.length,chosenExitBlocks:new Set(allS.map(block)).size,anyExitCollisionPairs:conflicts.size,windowsWithPossibleHighIngress:highBad,protected:protectedRows.length,initialTrueExits:allS.filter(i=>T[i]&&!B[i]).length,initialBoundaryExits:allS.filter(i=>B[i]).length,originRank,rankAll,rankNontrivial,bandRanks,highExceptions:{highEdges,top,pairs,through,removed:badEdge.size},policies,flowCosts,vandermonde:{n:nV,logDet:factorLog,width:nV?6*(sorted.at(-1)-sorted[0]):0},privateRows:privateRows.map(r=>({origin:J+6*r.origin,mark:r.mark,second:r.second,landing:J+6*r.a,secondLanding:r.b===null?null:J+6*r.b,exit:J+6*r.exit,prefix:r.prefix.map(i=>J+6*i),possible:r.possible.map(i=>J+6*i),highBad:r.highBad})),protectedOrigins:protectedRows.map(r=>J+6*r.origin)};
 }

 const a={Q:401,R:6,P:6,q1:[409,2003],q2:[2203,10007],pmin:5},b={Q:2500,R:12,P:6,q1:[2503,10007],q2:[12007,40009],pmin:5},c={Q:10000,R:30,P:30,q1:[10007,40009],q2:[45007,100003],pmin:5},d={Q:2500,R:12,P:30,q1:[2503,40009],q2:[1,1],pmin:5,oneMark:true,sampleCap:64},e={Q:401,R:6,P:6,q1:[409,10007],q2:[1,1],pmin:5,oneMark:true,sampleCap:64};
 const cases=[[100003,.255,a],[100003,.255,b],[300007,.255,a],[300007,.302,b],[600011,.255,a],[600011,.255,c],[600011,.302,b],[100003,.255,e],[300007,.302,d]];
 let [w,f,cfg]=cases[caseID??0],X=6*Math.floor(w*w/48),J=6*Math.floor(X*f/6);
 return diagnose(graph(w,J,primesTo(w)),cfg);
};
console.log(JSON.stringify(auditCore(typeof process==="undefined"?0:Number(process.argv[2]||0)),null,2));
