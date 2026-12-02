function audit(){
 const A=(b,m)=>{if(!b)throw Error(m)},d=q=>q%6===1?q-1:q+1;
 function run(w){
  const X=6*Math.floor(w*w/48),N=X/6,spf=new Int32Array(X+2);
  for(let i=2;i<spf.length;i++)if(!spf[i]){spf[i]=i;for(let j=i*i;j<spf.length;j+=i)if(!spf[j])spf[j]=i;}
  const p=x=>Math.min(spf[x-1],spf[x+1]);
  function labels(x,limit){let a=[];for(let z of [x-1,x+1])while(z>1){let q=spf[z];if(q<=limit)a.push(q);while(z%q===0)z/=q;}return a.sort((a,b)=>a-b);}
  function cut(J,h,H,B,detail=false){
   let n=h/6,E=Array(n+1),ps=new Int32Array(n+1),trap=new Uint8Array(n+1),old=new Uint8Array(n+1),remove=new Uint8Array(n+1),gnew=new Uint8Array(n+1),degree=new Int32Array(n+1);
   const x=i=>J+6*i;
   for(let i=1;i<=n;i++){let v=x(i);ps[i]=p(v);E[i]=labels(v,w).map(q=>[q,i-d(q)/6]);if(6*i<=H||E[i].length&&E[i][0][1]<=0)trap[i]=1;degree[i]=new Set(E[i].filter(e=>e[0]<=B).map(e=>e[1])).size;}
   let oldcounts=[0,0,0],newcounts={near:0,chain:0,two:0,three:0},ng=0,nremoved=0,ngret=0,nold=0,ntrap=0,oldmultiFar=0,oldmultiNear=0,chainEqual=0,examples={};
   function nearrough(i){if(trap[i]){A(6*i>H&&ps[i]+1>=6*i,"high trap");return 0;}A(remove[i]&&degree[i]<=1,"removed target");let small=labels(x(i),B);A(small.length<=2,"near rough defect");return small.length;}
   for(let i=1;i<=n;i++){
    if(trap[i]){ntrap++;continue;}
    if(!E[i].length)continue;
    A(E[i][0][1]>0,"least internal");
    let y=E[i][0][1];
    if(trap[y]&&!E[i].some(e=>e[0]<=B&&e[1]>0&&!trap[e[1]])){
     old[i]=1;nold++;oldcounts[Math.min(degree[i],2)]++;
     if(degree[i]<=1){remove[i]=1;nremoved++;}else{
      if(6*i<=H+B+2)oldmultiNear++;
      else{let ss=[...new Set(E[i].filter(e=>e[0]<=B).map(e=>e[1]))];A(ss.every(j=>j>0&&trap[j]&&6*j>H),"old multi high seeds");A(ss.every(j=>j<i),"old multi distinct shift");if(ss.length===2)A(labels(x(i),B).length<=4,"two marks");oldmultiFar++;}
     }
    }
   }
   const forbidden=i=>i<=0||trap[i]||remove[i];
   for(let i=1;i<=n;i++){
    if(forbidden(i)||!E[i].length)continue;
    if(old[i]&&!remove[i]){ngret++;continue;}
    let y=E[i][0][1];
    if(!forbidden(y)||E[i].some(e=>e[0]<=B&&!forbidden(e[1])))continue;
    gnew[i]=1;ng++;
    if(6*i<=H+B+2||6*y<=H||remove[y]&&6*E[y][0][1]<=H){newcounts.near++;continue;}
    if(degree[i]<=1){
     A(remove[y],"chain enters removed gate");let z=E[y][0][1],q=ps[i],r=ps[y];
     A(z>0&&trap[z]&&6*z>H&&z<y&&y<i,"chain three sites");
     A(q!==r&&q<=h+1&&r<=h+1,"chain CRT product");A(labels(x(i),B).length<=2&&labels(x(y),B).length<=2,"chain defects");newcounts.chain++;
     if(!examples.chain)examples.chain={v:x(i),gate:x(y),seed:x(z),q,r};
    }else{
     let ss=[...new Set(E[i].filter(e=>e[0]<=B).map(e=>e[1]))];A(ss.every(j=>j>0&&forbidden(j)&&6*j>H),"multi targets");
     ss.slice(0,3).forEach(nearrough);
     if(ss.length===2){A(labels(x(i),B).length<=4,"source defects");newcounts.two++;}
     else newcounts.three++;
     if(!examples.multi)examples.multi={v:x(i),labels:E[i].filter(e=>e[0]<=B).map(e=>e[0]),targets:ss.map(x)};
    }
   }
   A(Object.values(newcounts).reduce((a,b)=>a+b,0)===ng,"classification");
   const S=[];for(let i=Math.ceil(n/2);i<=Math.floor(4*n/5);i++)if(x(i)%30===0&&!forbidden(i))S.push(i);
   function graph(second){
    const ends=new Uint8Array(n+1),real=new Uint8Array(n+1),adj=Array(n+1);
    const bad=i=>i<=0||trap[i]||second&&remove[i];
    let actualGate=0;
    for(let i=1;i<=n;i++){
     if(bad(i)){adj[i]=[];continue;}
     let a=[...new Set(E[i].map(e=>e[1]).filter(j=>!bad(j)))];adj[i]=a;
     if(!a.length){ends[i]=1;if(E[i].length){actualGate++;A(second?(old[i]&&!remove[i]||gnew[i]):old[i],"actual gate in envelope");}else real[i]=1;}
    }
    const reach=Array(n+1);for(let i=1;i<=n;i++){let t=new Set();if(ends[i])t.add(i);else for(let j of adj[i])for(let k of reach[j])t.add(k);reach[i]=t;}
    let union=new Set(),good=0,maxOne=0,one=null;for(let i of S){for(let j of reach[i])union.add(j);if([...reach[i]].some(j=>real[j]))good++;if(reach[i].size>maxOne){maxOne=reach[i].size;one={x:x(i),stops:[...reach[i]].sort((a,b)=>a-b).map(j=>({x:x(j),true:!!real[j]}))};}}
    const nn=2*n+2,src=nn-2,sink=nn-1,res=Array.from({length:nn},()=>[]),orig=[];
    const id=i=>2*(i-1);
    function add(a,b){let f={to:b,rev:res[b].length,c:1},r={to:a,rev:res[a].length,c:0};res[a].push(f);res[b].push(r);orig.push([a,b]);}
    for(let i=1;i<=n;i++)if(!bad(i)){add(id(i),id(i)+1);if(ends[i])add(id(i)+1,sink);else for(let j of adj[i])add(id(i)+1,id(j));}
    for(let i of S)add(src,id(i));let f=0,pr=new Int32Array(nn),ei=new Int32Array(nn),queue=new Int32Array(nn);
    for(;;){pr.fill(-1);let h0=0,t=0;pr[src]=src;queue[t++]=src;while(h0<t&&pr[sink]<0){let a=queue[h0++];for(let k=0;k<res[a].length;k++){let e=res[a][k];if(e.c&&pr[e.to]<0){pr[e.to]=a;ei[e.to]=k;queue[t++]=e.to;}}}if(pr[sink]<0){A(orig.filter(([a,b])=>pr[a]>=0&&pr[b]<0).length===f,"mincut");break;}for(let a=sink;a!==src;a=pr[a]){let b=pr[a],e=res[b][ei[a]];e.c--;res[a][e.rev].c++;}f++;}
    A(f<=union.size&&f<=S.length&&f<=actualGate+good,"flow/union");return {actualGate,f,union:union.size,trueReachable:good,maxOne,one};
   }
   let result={J,h,H,B,S:S.length,trap:ntrap,old:nold,oldcounts,oldmultiFar,oldmultiNear,removed:nremoved,retained:ngret,newGates:ng,newcounts,examples};
   if(detail){result.first=graph(false);result.second=graph(true);}
   return result;
  }
  let h=6*Math.floor(w/12),H=6*Math.max(4,Math.floor(Math.sqrt(h)/6)),B=Math.max(17,Math.floor(H*0.75));if(B>=H)B=H-1;
  if(h<=H+B+18){h=6*Math.floor(w/6);H=24;B=17;}
  let jmin=Math.ceil(N/4),jmax=Math.floor(N/3),res=[];
  for(let k=0;k<96;k++){let j=jmin+Math.floor((jmax-jmin)*k/95);if(res.at(-1)?.J===6*j)continue;res.push(cut(6*j,h,H,B,true));}
  const sum=fn=>res.reduce((a,b)=>a+fn(b),0),largest=res.reduce((a,b)=>b.second.maxOne>a.second.maxOne?b:a),worse=res.find(z=>z.second.actualGate>z.first.actualGate),loss=res.find(z=>z.second.f<z.first.f);
  // Exact witness pattern for the fixed-phase one-edge lower-bound construction,
  // with practical h0; search every eligible phase in the macroscopic range.
  let h0=120,H0=24,B0=17,patternCount=0,patternExample=null;
  if(w>2*h0)for(let v=6*Math.ceil(X/4/6);v<=X/3;v+=6){
   if(v%5!==4||v%11!==1||v%17!==0)continue;
   let a=labels(v,2*h0);if(a.length!==2||a[0]!==5||a[1]!==11)continue;
   if(p(v-6)<=2*h0||p(v-12)<=2*h0||p(v-6)>w||p(v-12)>w)continue;
   let J=v-72,u=v+18;if(J%6||J<X/4-1000)continue;
   let vv=labels(v,w),uu=labels(u,w);A(uu.includes(17),"precursor");A(vv.filter(q=>d(q)<v-J).join(",")==="5,11","actual gate");A(d(p(v-6))>=v-6-J&&d(p(v-12))>=v-12-J,"forced seeds");
   patternCount++;if(!patternExample)patternExample={J,h:h0,H:H0,B:B0,u,v,seeds:[v-6,v-12],seedLabels:[p(v-6),p(v-12)],vLabels:vv};
  }
  return {w,X,h,H,B,cuts:res.length,totals:{old:sum(z=>z.old),old0:sum(z=>z.oldcounts[0]),old1:sum(z=>z.oldcounts[1]),old2plus:sum(z=>z.oldcounts[2]),oldmultiFar:sum(z=>z.oldmultiFar),removed:sum(z=>z.removed),retained:sum(z=>z.retained),newGates:sum(z=>z.newGates),newNear:sum(z=>z.newcounts.near),newChain:sum(z=>z.newcounts.chain),newTwo:sum(z=>z.newcounts.two),newThree:sum(z=>z.newcounts.three),firstActual:sum(z=>z.first.actualGate),secondActual:sum(z=>z.second.actualGate),firstFlow:sum(z=>z.first.f),secondFlow:sum(z=>z.second.f),firstUnion:sum(z=>z.first.union),secondUnion:sum(z=>z.second.union)},largest,worse:worse||null,loss:loss||null,patternCount,patternExample};
 }
 return [401,1009,2003,4001,8009].map(run);
}
console.log(JSON.stringify(audit(),null,2));
