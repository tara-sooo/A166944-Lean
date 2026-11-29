// Finite proxy audit of old-label gain cells, rank capacity, and common additive covers.
// Run: node research/time-reversal/additive_dictionary_audit.mjs
function audit(){
 const ck=(b,s)=>{if(!b)throw Error(s)};
 const maxR=1920000,M=2*maxR+10,spf=new Int32Array(M+1);
 for(let p=2;p<=M;p++)if(!spf[p]){spf[p]=p;if(p*p<=M)for(let j=p*p;j<=M;j+=p)if(!spf[j])spf[j]=p}
 const mod=(a,p)=>((a%p)+p)%p;
 function fac(x){if(x<1||x>M)throw Error("factor range");let a=[];while(x>1){let p=spf[x];if(p!==2)a.push(p);while(x%p===0)x/=p}return a}
 function next(x,n){let t=Infinity,p=0,sg=0;for(let sign of [-1,1])for(let q of fac(x+sign)){let c=sign===1?0:q+2,u=n+1+mod(c-n-1,2*q);if(u<t||(u===t&&q<p)){t=u;p=q;sg=sign}}return {t,p,y:x-p+1,sg}}
 function differences(a,b){let d=new Set();for(let x of a)for(let y of b)d.add(x-y);return d}
 const totals={seeds:0,events:0,roughWitnesses:0,rankChecks:0,oneHigh:0,twoHigh:0,singleCongruences:0,doubleCongruences:0,coverChecks:0,triangleChecks:0,rankBins:0};
 let slabs=[];
 for(let R of [120000,480000,1920000]){
  let L=Math.log(R),T=Math.ceil(Math.sqrt(2*R+1)),Y=Math.ceil(T/5),G=Math.min(Y-2,Math.floor(L*L)),cut=4*Math.floor(R**.32);
  let records=[],oneCells=new Map(),twoCells=new Map(),maxOne=0,maxTwo=0;
  function inspect(A,r,x0,events,x){
   let hi=events.filter(e=>e.p>=Y),low=events.filter(e=>e.p<Y).reduce((s,e)=>s+e.p-1,0),D=x0-x;
   if(low>G||hi.length<1||hi.length>2)return;
   let k=hi.length,prev=0,ds=[];
   for(let e of hi){let offset=x0-e.x-prev;ds.push(offset);prev+=e.p-1;
    ck(offset>=0&&offset<=low&&offset%2===0,"low offset");
    ck(mod(x0-offset-(prev-(e.p-1))+e.sg,e.p)===0,"high congruence");
   }
   ck(D===prev+low,"total gain");
   let [a,b]=hi;
   if(k===1){ck(a.p===D-low+1,"single high from gain");totals.oneHigh++;totals.singleCongruences++;
    ck(mod(x0+2,r)===0&&mod(x0-ds[0]+a.sg,a.p)===0,"two pin single");
    ck(a.p!==r||mod(x0-ds[0]+a.sg,r)===0,"same prime case");
    let key=r+":"+D,s=oneCells.get(key)||new Set();s.add(A);oneCells.set(key,s);maxOne=Math.max(maxOne,s.size);
   }else{
    ck(a.p!==b.p,"adjacent high labels distinct");ck(b.p===D-low+2-a.p,"two high sum");totals.twoHigh++;totals.doubleCongruences+=2;
    ck(mod(x0-ds[0]+a.sg,a.p)===0&&mod(x0-(a.p-1)-ds[1]+b.sg,b.p)===0,"double pin");
    let key=r+":"+D,s=twoCells.get(key)||new Set();s.add(A);twoCells.set(key,s);maxTwo=Math.max(maxTwo,s.size);
   }
  }
  for(let r=Math.ceil(R**.22);r<=Math.floor(R**.32);r++)if(spf[r]===r&&r%3===2&&r>=5){
   let v0=Math.ceil((R+1)/r);v0+=mod(11-v0,12);
   for(let v=v0;v<=Math.floor((2*R+1)/r);v+=12)if(spf[v]===v&&spf[r*v-2]>cut){
    let A=r*v-1,n=3-A/2,a=next(A,n);ck(a.p===r,"first high");
    let b=next(a.y,a.t);if(b.p!==3||b.t!==a.t+2)continue;
    let x0=b.y,x=x0,end=b.t+T; n=b.t;let events=[],best=null;totals.seeds++;
    while(true){
     let q=Math.min(spf[x-1],spf[x+1]),D=x0-x;
     if(q>=Math.sqrt(R)/20&&(!best||q>best.q||(q===best.q&&D<best.D)))best={r,D,q,x,A};
     let e=next(x,n);if(e.t>end)break;
     events.push({...e,x});x=e.y;n=e.t;totals.events++;
     if(e.p>=Y)inspect(A,r,x0,events,x);
    }
    if(best){records.push(best);totals.roughWitnesses++}
   }
  }
  ck(records.length>0,"nonempty witness set");
  let by=new Map(),C=0,maxCell=0;for(let v of records){let a=by.get(v.r)||{r:v.r,ds:new Set(),freq:new Map(),n:0};a.ds.add(v.D);a.n++;let f=(a.freq.get(v.D)||0)+1;a.freq.set(v.D,f);C=Math.max(C,f*v.r);maxCell=Math.max(maxCell,f);by.set(v.r,a)}
  let labels=[...by.values()],N=records.length,W=labels.reduce((s,a)=>s+1/a.r,0),S=labels.reduce((s,a)=>s+a.ds.size/a.r,0);
  ck(N<=C*S+1e-8,"cell cap lower on weighted list size");
  let rankCounts=new Map(),rankMap=new Map(),rankBase=Math.ceil(L),rankScore=0;
  for(let a of labels){let rr=new Map();[...a.freq].sort((a,b)=>b[1]-a[1]||a[0]-b[0]).forEach(([d,c],i)=>{rr.set(d,i+1);ck((i+1)*c<=a.n,"frequency rank");totals.rankChecks++});rankMap.set(a.r,rr)}
  for(let v of records){let k=rankMap.get(v.r).get(v.D),j=0;while(k>rankBase*2**j)j++;rankCounts.set(j,(rankCounts.get(j)||0)+1);rankScore+=2**(-j)/(j+1)**2}
  let rankCap=0;for(let [j,n] of rankCounts){ck(n<=C*W*rankBase*2**j+1e-8,"rank bin cell capacity");rankCap+=C*W*rankBase/(j+1)**2;totals.rankBins++}
  ck(rankScore<=rankCap+1e-8,"rank score cap");
  // Use untruncated off-diagonal difference sizes; all gains lie in [0,2R].
  let mat=new Map(),weightedCost=0,probCost=0;
  for(let a of labels)for(let b of labels)if(a.r!==b.r){let D=differences(a.ds,b.ds),size=D.size;mat.set(a.r+":"+b.r,size);weightedCost+=size/(a.r*b.r);probCost+=size*a.n*b.n/(N*N)}
  // Exact Ruzsa covering and triangle: choose reference minimizing tag-weighted cross cost among labels
  // with at least the median list size. Check every other label rather than only a good subcohort.
  let sizes=labels.map(a=>a.ds.size).sort((a,b)=>a-b),median=sizes[Math.floor(sizes.length/2)];
  let ref=labels.filter(a=>a.ds.size>=median).map(a=>({a,c:labels.reduce((s,b)=>s+(a.r===b.r?0:b.n/N*mat.get(a.r+":"+b.r)),0)})).sort((a,b)=>a.c-b.c)[0].a;
  let dict=differences(ref.ds,ref.ds),maxCover=0,avgCover=0,tri=Infinity;
  for(let b of labels)if(b.r!==ref.r){
    let D=differences(b.ds,ref.ds),used=new Set(),translations=[];
    for(let d of b.ds){let block=[...ref.ds].map(a=>d-a);if(block.every(z=>!used.has(z))){translations.push(d);for(let z of block)used.add(z)}}
    ck(translations.length*ref.ds.size<=D.size,"cover cardinality");
    for(let d of b.ds){ck(translations.some(t=>dict.has(d-t)),"cover all gains");totals.coverChecks++}
    ck(dict.size*b.ds.size<=D.size**2,"Ruzsa triangle");totals.triangleChecks++;
    tri=Math.min(tri,D.size**2/b.ds.size);maxCover=Math.max(maxCover,translations.length);avgCover+=b.n/N*translations.length;
  }
  slabs.push({R,T,Y,G,N,labels:labels.length,weightedListMass:S,W,largestCell:maxCell,exactWeightedCellCap:C,rankScore:rankScore/N,rankCap:rankCap/N,weightedCost,probCost,ref:ref.r,refList:ref.ds.size,dictionary:dict.size,triangleBound:tri,maxCover,avgCover,oneCells:oneCells.size,twoCells:twoCells.size,maxOne,maxTwo})
 }
 return {totals,slabs}
}
console.log(JSON.stringify(audit(),null,2));
