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
    assert(b.n0-a.n0===b.k*b.r-a.k*a.r-d/2,"anchor clock formula");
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

// Check arbitrary positive multiples h=k*r+b_s, including later actual arrivals.
let roots=0,firstGain=0,relayCandidates=0,nonunitK=0,pinTests=0,eligibleTests=0;
let cases=[],syntheticPairs=0,samePrimePairs=0;
for(const R of [100000,400000,1000000]){
 const f=factorsTable(2*R+1000),fac=n=>{n=Math.abs(n);const a=[];while(n>1){let p=f[n];assert(p>0,"factor range");a.push(p);while(n%p===0)n/=p;}return a;};
 const win=(x,n)=>{const s=n%2===0?1:-1;return fac(x+s).find(p=>p>2&&mod(n,2*p)===(s===1?0:p+2))||0};
 const seen=new Map();
 for(let A=6*Math.ceil(R/6);A<=2*R;A+=6){
   const r=f[A-1],u=(A-1)/r;
   if(r<=23||r>R**.42||u<=r||u%4!==1)continue;
   if([...fac(A-1).filter(q=>q!==r),...fac(A+1)].some(q=>q<=3*r+7))continue;
   const w0=(3*r-1)/2,nb=3-A/2;let w=1;for(;w<=w0;w++)if(win(A,nb+w))break;
   assert(w===w0&&win(A,nb+w)===r,"actual first HIGH");
   const a={A,r,k:1,x0:A-r+1,n0:nb+w0};
   roots++;
   const pth=trim(a,32,48,win);
   if(pth.kind==="gain")firstGain++;
   for(const e of pth.events){
     if(e.p<13)continue;
     const x0=e.x-e.p+1,n0=e.n,h0=x0/2+n0,s=n0%2===0?1:-1,b=s===1?0:3,c=s===1?0:2;
     assert(mod(x0-c,e.p)===0&&mod(h0-b,e.p)===0,"actual relay pins");
     const k=(h0-b)/e.p;if(k<1)continue;
     const key=x0+","+n0;if(seen.has(key))continue;
     seen.set(key,{A,r:e.p,k,x0,n0,s,b,c});relayCandidates++;if(k>1)nonunitK++;
   }
 }
 for(const s of [1,-1]){
   const group=[...seen.values()].filter(a=>a.s===s);
   const T=12,D=8;
   for(const a of group){
     assert(a.r>D+3,"finite small gain condition");
     for(let g=0;g<D;g+=2)for(let w=1;w<=T;w++){
       const x=a.x0-g,n=a.n0+w,ss=n%2===0?1:-1,b=ss===1?0:3;
       const F=2*(a.k*a.r+a.b)+2*w-g+1-2*b;
       // F can be small in proxy cases, but exact equivalence does not require a large F.
       assert(F>0,"positive F");
       const direct=fac(x+ss).filter(q=>q>2&&mod(n,2*q)===(ss===1?0:q+2));
       const via=fac(F).filter(q=>q>2&&mod(x+ss,q)===0);
       assert(JSON.stringify(direct)===JSON.stringify(via),"pin equivalence");
       assert(!direct.includes(a.r),"old label excluded");
       pinTests++;eligibleTests+=direct.length;
     }
   }
   const paths=group.map(a=>trim(a,T,D,win));
   for(const a of paths){
     const h0=a.k*a.r+a.b,h1=a.end[0]/2+a.end[1];
     if(a.kind==="time")assert(h1-h0>=T-D/2,"positive increment");
     else assert(a.g>=D/2,"gain alternative");
   }
   cases.push({R,s,anchors:group.length,nonunit:group.filter(a=>a.k>1).length,time:paths.filter(a=>a.kind==="time").length,gain:paths.filter(a=>a.kind==="gain").length,...independent(paths,D,T)});
 }
}
// Check near-pair arithmetic and same-prime exclusion on synthetic anchors.
const rs=[13,17,19,23,29],T=7,D=8,ss=-1,b=3,c=2;
const arr=[];
for(const r of rs)for(let k=1;k<=4;k++)for(let x=100;x<=300;x+=2)if(mod(x-c,r)===0)arr.push({r,k,x,n:k*r+b-x/2});
for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++){
 const a=arr[i],z=arr[j],d=z.x-a.x;if(Math.abs(d)>D||Math.abs(z.n-a.n)>T)continue;
 syntheticPairs++;assert(Math.abs(z.k*z.r-a.k*a.r-d/2)<=T,"general clock bound");
 assert(Math.abs(z.r-(a.k*a.r+d/2)/z.k)<=T/z.k+1e-9,"label interval");
 if(z.r===a.r){samePrimePairs++;assert(false,"distinct same-prime anchors cannot be near");}
}
assert(nonunitK>0&&relayCandidates>0&&syntheticPairs>0&&firstGain>0,"nonvacuity");
// Fixed exponent arithmetic, in units of 10^-4.
for(const [a,c,k,t,d] of [[2855,2856,0,10,2830],[2810,2850,60,10,2660],[2640,2740,230,1080,1080],[3265,3500,0,50,3150],[3090,3210,420,1100,1100]]){
 assert(t+d+2*k<a&&2*c+k<10000,"relay power margins");
}
console.log(JSON.stringify({roots,firstGain,relayCandidates,nonunitK,pinTests,eligibleTests,syntheticPairs,samePrimePairs,cases},null,2));
