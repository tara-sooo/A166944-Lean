// Finite arithmetic and actual trajectory audit of trimmed stopped HIGH connectors.
// Synthetic geometry deliberately tests collisions, independent of asymptotic claims.
const assert=(v,m)=>{if(!v)throw Error(m)};
const mod=(x,m)=>((x%m)+m)%m;
function factorsTable(N){const f=new Int32Array(N+1);for(let p=2;p<=N;p++)if(!f[p]){f[p]=p;if(p*p<=N)for(let n=p*p;n<=N;n+=p)if(!f[n])f[n]=p;}return f;}
function trim(a,T,D,win){
  let x=a.x0,g=0;const prefix=[[x,a.n0]],events=[];
  let last=null,kind="time";
  for(let w=1;w<=T;w++){
    const n=a.n0+w,p=win(x,n);
    if(p&&g+p-1>=D){
      kind="gain";
      if(2*g<D){
        assert(2*(p-1)>=D,"large last jump");
        last={x:x-p+1,n,p,source:x};events.push({x,n,p});x-=p-1;g+=p-1;
      }
      break;
    }
    if(p){events.push({x,n,p});x-=p-1;g+=p-1;}
    prefix.push([x,n]);
    assert(g<D,"trimmed prefix gain");
  }
  if(kind==="time")assert(prefix.length===T+1&&g<D,"time branch");
  else assert(2*g>=D,"gain branch threshold");
  const end=last?[last.x,last.n]:prefix.at(-1);
  assert(end[0]===a.x0-g,"gain identity");
  assert(end[0]/2+end[1]===a.x0/2+a.n0+(end[1]-a.n0)-g/2,"height identity");
  return {...a,prefix,last,events,kind,g,end};
}
function independent(paths,D,T){
  // Remove pairs with potentially intersecting PRE-gain envelopes.
  // Small finite instances: enumerate directly.
  const bad=new Set();let near=0,oldNear=0;
  for(let i=0;i<paths.length;i++)for(let j=i+1;j<paths.length;j++){
    const a=paths[i],b=paths[j],d=b.x0-a.x0;
    assert(b.n0-a.n0===b.r-a.r-d/2,"anchor clock formula");
    if(Math.abs(d)<=D&&Math.abs(b.n0-a.n0)<=T){bad.add(i);bad.add(j);near++;}
    if(Math.abs(d)<=(T+1)*(D+1)&&Math.abs(b.n0-a.n0)<=T)oldNear++;
  }
  const safe=paths.filter((_,i)=>!bad.has(i)),owners=new Map(),lastMap=new Map(),adj=safe.map(()=>new Set());
  function edge(i,j){if(i!==j){adj[i].add(j);adj[j].add(i);}}
  for(let i=0;i<safe.length;i++){
    const a=safe[i];for(const [x,n] of a.prefix){
      const key=x+","+n;assert(!owners.has(key),"prefix separation");owners.set(key,i);
    }
  }
  let maxLast=0,lastPrefix=0,lastLast=0,lastCount=0;
  for(let i=0;i<safe.length;i++)if(safe[i].last){
    const a=safe[i],{x,n,p,source}=a.last,key=x+","+n;
    assert(source===x+p-1&&2*(p-1)>=D,"last edge geometry");
    assert(owners.get(source+","+(n-1))===i,"last source owned");
    assert((n-(n%2===0?0:2))%p===0,"last clock pin");
    if(owners.has(key)){edge(i,owners.get(key));lastPrefix++;}
    const group=lastMap.get(key)||[];
    for(const j of group){assert(safe[j].last.p!==p,"unique source per last label");edge(i,j);lastLast++;}
    group.push(i);lastMap.set(key,group);maxLast=Math.max(maxLast,group.length);lastCount++;
  }
  // Deterministically select an independent subset using minimum degree.
  const remaining=new Set(safe.map((_,i)=>i)),chosen=[];
  while(remaining.size){
    let best=-1,deg=Infinity;
    for(const i of remaining){const d=[...adj[i]].filter(j=>remaining.has(j)).length;if(d<deg){best=i;deg=d;}}
    assert(deg<=maxLast+1,"induced average degree bound");
    chosen.push(best);remaining.delete(best);for(const j of adj[best])remaining.delete(j);
  }
  assert(chosen.length*(maxLast+2)>=safe.length,"constant fraction");
  const states=new Set();for(const i of chosen){
    const a=safe[i],all=a.last?[...a.prefix,[a.last.x,a.last.n]]:a.prefix;
    for(const state of all){const k=state.join(",");assert(!states.has(k),"full path separation");states.add(k);}
  }
  return {safe:safe.length,retained:chosen.length,near,oldNear,maxLast,lastPrefix,lastLast,lastCount,states:states.size};
}
let cases=[],actualAnchors=0,totalTime=0,totalGain=0,totalTicks=0;
for(const R of [100000,400000,1000000]){
 const f=factorsTable(2*R+1000),fac=n=>{n=Math.abs(n);const a=[];while(n>1){let p=f[n];assert(p>0,"factor range");a.push(p);while(n%p===0)n/=p;}return a;};
 const win=(x,n)=>{const s=n%2===0?1:-1;return fac(x+s).find(p=>p>2&&mod(n,2*p)===(s===1?0:p+2))||0};
 const cohort=[];
 for(let A=6*Math.ceil(R/6);A<=2*R;A+=6){
   const r=f[A-1],u=(A-1)/r;
   if(r<=23||r>R**.42||u<=r||u%4!==1)continue;
   if([...fac(A-1).filter(q=>q!==r),...fac(A+1)].some(q=>q<=3*r+7))continue;
   const w0=(3*r-1)/2,nb=3-A/2;
   let w=1;for(;w<=w0;w++)if(win(A,nb+w))break;
   assert(w===w0&&win(A,nb+w)===r,"actual first HIGH");
   cohort.push({A,r,x0:A-r+1,n0:nb+w0});
 }
 actualAnchors+=cohort.length;
 for(const [T,D] of [[8,8],[12,12],[24,24],[24,48],[48,24]]){
   const paths=cohort.filter(a=>a.r>D+3).map(a=>trim(a,T,D,win));
   let t=0,g=0,cutMass=0;const cuts=new Map(),unique=new Set();
   for(const a of paths){
     totalTicks+=a.end[1]-a.n0;
     if(a.kind==="time"){t++;assert(a.end[0]/2+a.end[1]>=a.r+3+T-D/2,"positive height branch");}
     else{
       g++;let big=0;
       for(const e of a.events)if(4*T*(e.p-1)>=D)big+=e.p-1;
       assert(4*big>=D,"flux gain");
     }
   }
   const s=independent(paths,D,T);
   totalTime+=t;totalGain+=g;
   cases.push({R,T,D,anchors:paths.length,time:t,gain:g,...s});
 }
}
assert(totalTime>0&&totalGain>0,"both actual branches");
const exponents=[[3265,3490,1600,1600],[3265,3490,1500,1700],[2855,2856,1400,1400],[2855,2856,1300,1500]];
for(const [a,c,t,d] of exponents){assert(t+d<a&&2*c<10000,"strict new margin");}
// Synthetic last-landing collisions: same clock, several prime labels and distinct sources.
// Check the geometry without claiming these simultaneous eligible edges are actual winners.
let syntheticGroups=0,syntheticMax=0;
for(const n of [-2*11*13*17,2-11*13*17]){
 const sign=n%2===0?1:-1,ps=[11,13,17],clock=n-(sign===1?0:2),c=sign===1?0:2;
 assert(ps.every(p=>clock%p===0),"synthetic clock");
 const P=11*13*17;
 for(let x=2*P+c;x<=6*P+c;x+=2*P){
   const sources=ps.map(p=>x+p-1);
   assert(new Set(sources).size===ps.length,"different incoming edges");
   for(let i=0;i<ps.length;i++)assert((sources[i]+sign)%ps[i]===0,"eligible pin");
   syntheticGroups++;syntheticMax=Math.max(syntheticMax,ps.length);
 }
}
console.log(JSON.stringify({actualAnchors,totalTime,totalGain,totalTicks,syntheticGroups,syntheticMax,cases},null,2));
