// Exact finite checks. Run with node audit.mjs (no dependencies).
function assert(b,s){if(!b)throw Error(s)}
function audit(w){
 const X=6*Math.floor(w*w/48),n=X/6,lp=new Int32Array(X+2);
 for(let i=2;i<lp.length;i++)if(!lp[i]){lp[i]=i;if(i*i<lp.length)for(let j=i*i;j<lp.length;j+=i)if(!lp[j])lp[j]=i;}
 const p=new Int32Array(n+1),dest=new Int32Array(n+1),len=new Int32Array(n+1);
 dest.fill(-1);
 let S=0,W=0;
 for(let q=5;q<=w;q++)if(lp[q]===q)S+=(q%6===1?q-1:q+1)/6;
 for(let i=1;i<=n;i++){let q=p[i]=Math.min(lp[6*i-1],lp[6*i+1]);if(q<=w){len[i]=(q%6===1?q-1:q+1)/6;dest[i]=i-len[i];W+=len[i];assert(dest[i]>=0,"nonnegative");}}
 function stop(i,j){while(dest[i]>j)i=dest[i];return i;}
 function local(i,j,h){while(p[i]<=Math.min(w,6*h+1)&&dest[i]>j)i=dest[i];return i;}
 const out={w,X,stripChecks:0,types:0,rankChecks:0,phaseChecks:0,layerChecks:0,budget:0,actualRank:0,bypasses:0,renewalChecks:0,longReturns:0,shortReturns:0,heavyShort:0};
 for(let h of [1,2,Math.max(3,Math.floor(w/30)),Math.max(4,Math.floor(w/8)),Math.max(5,Math.floor(w/4))]){
  if(h>=n/10)continue;
  let count=new Int32Array(n+1);
  let clipped=0;
  for(let i=1;i<=n;i++)if(dest[i]>=0){let k=Math.min(len[i],h);clipped+=k;count[i-k]++;count[i]--;}
  let z=0,tot=0;for(let j=0;j<n;j++){z+=count[j];count[j]=z;tot+=z;}assert(tot===clipped,"clipped cut integral");
  for(let z=0;z<40;z++){
   const j=Math.floor(n/4)+(z*7919)%Math.max(1,Math.floor(n/12));
   const types=new Set(),sparse=new Set();let k=0,t=0,tags=0;
   for(let i=j+1;i<=j+h;i++){
    let a=stop(i,j),b=local(i,j,h);
    assert(a===b,"local type source");out.stripChecks++;
    types.add(b);if(dest[i]===-1)t++;else if(dest[i]<=j)k++;
    if((i-j)%3===1){sparse.add(b);tags++;}
   }
   assert(k===count[j],"local capacity");assert(types.size===k+t,"capacity deficit");
   assert((sparse.size>k)===(t>types.size-sparse.size),"sample deficit");
   if(tags===2*k+1)assert((tags-sparse.size<=k)===(sparse.size>k),"rank threshold");
   out.types+=types.size;out.rankChecks++;
  }
 }
 for(let [h,period] of [[1,210],[2,30030]]){
  let shift=period/6;
  if(shift+n/4+2>n)continue;
  for(let j=Math.floor(n/4);j<Math.min(Math.floor(n/4)+100,n-shift-h);j++)
   for(let t=1;t<=h;t++){assert(local(j+t,j,h)-j===local(j+shift+t,j+shift,h)-(j+shift),"period");out.phaseChecks++;}
 }
 // Multiple layers, including edges that bypass layers and actual positive-cut controls.
 for(let h of [1,3,Math.max(4,Math.floor(w/50)),Math.max(5,Math.floor(w/9))]){
  const J=Math.floor(n/4);let marks=[];
  for(let i=Math.floor(n/2);i<=n;i+=Math.max(1,Math.floor(n/41)))marks.push(i);
  const layers=[];for(let top=n;top>J;){let bottom=Math.max(J,top-h);layers.push({top,bottom,entries:[],newTags:[]});top=bottom;}
  function layer(i){return Math.min(layers.length-1,Math.floor((n-i)/h));}
  for(let i=1;i<=n;i++)if(dest[i]>J){const a=layers[layer(dest[i])];assert(dest[i]>a.bottom&&dest[i]<=a.top,"destination layer");if(i>a.top)a.entries.push(i);}
  for(let i of marks)layers[layer(i)].newTags.push(i);
  let occ=new Set(),r=0,budget=0;
  for(let a of layers){
   const {top,bottom,entries,newTags}=a;
   const all=new Map();
   const add=(i)=>{let t=local(i,bottom,top-bottom);all.set(t,(all.get(t)||0)+1);};
   for(let e of entries)add(dest[e]);for(let i of newTags)add(i);
   let b=0,pairs=0;for(let v of all.values()){b+=v-1;pairs+=v*(v-1)/2;}assert(b<=pairs,"pair bound");
   let next=new Set(),ins=0;
   for(let i of occ){if(dest[i]>bottom){assert(dest[i]<=top,"occupied crossing");next.add(local(dest[i],bottom,top-bottom));ins++;}else{next.add(i);if(dest[i]>=0)out.bypasses++;}}
   for(let i of newTags)next.add(local(i,bottom,top-bottom));
   let inc=occ.size+newTags.length-next.size;assert(inc>=0&&inc<=b,"local rank bound");
   r+=inc;budget+=b;occ=next;out.layerChecks++;
  }
  let direct=new Set(marks.map(i=>stop(i,J)));
  assert(occ.size===direct.size&&[...occ].every(i=>direct.has(i)),"layer composition exact");
  assert(r===marks.length-direct.size&&r<=budget,"rank composition");
  out.budget+=budget;out.actualRank+=r;
 }
 // Complete physical ancestry mass ledger plus small-M/short-h controls.
 const mass=new Float64Array(n+1);mass.fill(1);
 let D=0;
 for(let i=n;i>=1;i--)if(dest[i]>=0){D+=mass[i]*len[i];mass[dest[i]]+=mass[i];}
 for(let [M,h] of [[2,3],[5,Math.max(4,Math.floor(w/18))],[16,Math.max(5,Math.floor(w/5))]]){
  let R=0,light=0,first=0,long=0,checkD=0;
  for(let x=1;x<=n;x++){let seen=new Map(),i=x,one=0,lg=0;
   while(dest[i]>=0){let q=p[i],v=seen.get(q);checkD+=len[i];
    if(v===undefined)one+=len[i];else if(v-i>h){lg+=len[i];out.longReturns++;}else out.shortReturns++;
    if(mass[i]<M)light+=len[i];
    else if(v===undefined)first+=len[i];
    else if(v-i>h)long+=len[i];
    else{R+=len[i];out.heavyShort++;}
    seen.set(q,i);i=dest[i];out.renewalChecks++;
   }
   assert(one<=S&&lg<=n/h*S+1e-8,"per-tag renewal");
  }
  assert(checkD===D&&D===R+light+first+long,"physical partition");
  assert(D-R<=M*W+(n+1)*S*(1+n/h)+1e-8,"lookback inequality");
 }
 return out;
}
const results=[101,401,1009,2003].map(audit);
console.log(JSON.stringify(results,null,2));
