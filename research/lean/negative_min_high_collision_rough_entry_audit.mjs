// Exact finite geometry, trajectory and moment checks. No asymptotic inference.
function audit() {
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const mod=(n,d)=>((n%d)+d)%d;
 const max=1600000,spf=new Int32Array(max+1),pr=[];
 for(let n=2;n<=max;n++){if(!spf[n]){spf[n]=n;pr.push(n)}for(const p of pr){if(p>spf[n]||p*n>max)break;spf[p*n]=p}}
 function factors(n){assert(n>0&&n<=max,"factor range");const f=[];while(n>1){const p=spf[n];f.push(p);while(n%p===0)n/=p}return f}
 function qmin(x){return Math.min(spf[x-1],spf[x+1])}
 function next(x,n){let b=null;for(const s of [1,-1])for(const p of factors(x+s)){if(p===2)continue;const w=mod((s===1?0:p+2)-n,2*p)||2*p;if(!b||w<b.w||w===b.w&&p<b.p)b={p,w,s}}return b}
 let local=0,degenerate=0,crt=0,samePin=0;
 const rr=pr.filter(p=>p>=13&&p<=47),ellset=[7,11,13,17,19,23,29,31,37,41,43,53];
 for(const r of rr)for(const v of rr)for(let g=0;g<=28;g+=4)for(let d=0;d<=28;d+=4)for(const s of [1,-1]){
   const cs=1-s, a=r+g,b=v+d;const offsets=[-1,1,a,a-2,b,b-2];
   if(new Set(offsets).size!==6){degenerate++;continue}
   if(r===v){if(mod(g-d,r)===0)samePin++;continue}
   let x0=mod(cs-g,r);while(mod(x0-cs+d,v)!==0)x0+=r;
   assert(x0<r*v&&mod(x0-cs+g,r)===0,"CRT");
   assert(mod(x0+a-1+s,r)===0&&mod(x0+b-1+s,v)===0,"cofactor divisibility");
   for(const ell of ellset)if(ell!==r&&ell!==v){
    let raw=0,div=0;for(let t=0;t<ell;t++){
      const x=x0+r*v*t,A=x+a-1,B=x+b-1;
      const f=[x-1,x+1,A+s,A-s,B+s,B-s];
      const h=[x-1,x+1,(A+s)/r,A-s,(B+s)/v,B-s];
      assert(h.every(Number.isInteger),"integral forms");
      if(f.some(z=>mod(z,ell)===0))raw++;
      if(h.some(z=>mod(z,ell)===0))div++;
    }
    assert(raw===div,"divided root equivalence");
    const P=[a-3,a-1,a+1,b-3,b-1,b+1,a-b,a-b-2,a-b+2];
    assert((raw===6)===P.every(z=>mod(z,ell)!==0),"six root determinant");
    local++;if(raw<6)crt++;
   }
 }
 for(const r of rr)for(let g=0;g<=6*r;g+=2){const d=g+2*r;assert(mod(g-d,r)===0,"same pin");samePin++}
 let totalRoots=0,totalHits=0,totalLow=0,totalPair=0,totalLowPair=0,totalEntry=0,totalStrongEntry=0,totalWeakEntry=0,totalEvents=0;
 const rows=[];
 for(const R of [12000,48000,192000,768000]){
   const H=Math.floor(R**0.35),D=Math.max(4,Math.floor(Math.log(R)**2)),Q=Math.max(3,Math.floor(H/8)),roughZ=Math.max(3,Math.floor(R**.08));
   const buckets=[new Map(),new Map()],low=[new Map(),new Map()];
   let roots=0,hits=0,lowHits=0,entry=0,strongEntry=0,weakEntry=0,events=0;
   for(let A=Math.ceil(R/6)*6;A<=2*R;A+=6){
     const n=3-A/2,e=next(A,n),r=e.p,s=e.s,c=1-s,b=s===1?0:3,h0=r+b;
     if(r<7||r>R**.30||3+e.w-1>=H||h0>=H)continue;
     const u=(A+s)/r;if(u<=1||spf[u]<roughZ||spf[A-s]<roughZ)continue;
     const x0=A-r+1,n0=n+e.w;
     if(x0/2+n0!==h0)continue;
     assert(x0===r*(u-1)+c,"HIGH pin");roots++;
     let x=x0,k=n0,G=0,W=0,hit=false,I=0,firstEntry=null,strong=null;
     while(G<=Math.max(D,4*H)){
       let h=x/2+k;
       assert(h<H,"prior first hit");
       const q=qmin(x);if(q>=Q&&firstEntry===null)firstEntry={G,W,x};
       if(q>2*H+3&&strong===null)strong={G,W,x};
       const f=next(x,k);
       if(h+f.w-1>=H){I=H-h;hit=true;break}
       G+=f.p-1;W+=f.w;x-=f.p-1;k+=f.w;events++;
       assert(24*W<=51*G+790,"potential");
       assert(x===x0-G&&k===n0+W,"identity");
     }
     if(firstEntry&&firstEntry.G<=D){entry++;assert(24*firstEntry.W<=51*D+790,"entry time")}
     if(strong&&strong.G<=D){strongEntry++;assert(hit&&x===strong.x&&G===strong.G,"strong rough entry => first H")}
     if(!hit)continue;hits++;
     assert(24*I>=24*(H-h0)-39*G-790,"idle identity");
     const item={A,r,g:G,w:1+G%7};
     const j=s===1?0:1;
     function put(m){let a=m.get(x);if(!a)m.set(x,a=[]);a.push(item)}
     if(qmin(x)>=Q)put(buckets[j]);
     if(G<=D&&qmin(x)>=Q){put(low[j]);lowHits++;assert(firstEntry&&firstEntry.G<=G&&firstEntry.W<=W,"entry exists");weakEntry++}
   }
   function stats(m){
     let pairs=0,N=0,M=0n,E=0n,diag=0n;
     for(const [x,b] of m){let sum=0n;for(let i=0;i<b.length;i++){const u=b[i];N++;sum+=BigInt(u.w);diag+=BigInt(u.w*u.w);for(let j=0;j<i;j++){let v=b[j];assert(u.A!==v.A&&Math.abs(u.A-v.A)>=6,"distinct canonical roots");assert(u.A===x+u.r+u.g-1&&v.A===x+v.r+v.g-1,"source shift");assert(new Set([-1,1,u.r+u.g,u.r+u.g-2,v.r+v.g,v.r+v.g-2]).size===6,"six shifts");if(u.r===v.r)assert((u.g-v.g)%u.r===0&&u.g!==v.g,"same-r difference");pairs++}}M+=sum;E+=sum*sum}
     assert(BigInt(m.size)*E>=M*M&&E>=diag,"weighted Cauchy-Schwarz");return {pairs,N,sinks:m.size}
   }
   const a=buckets.map(stats),b=low.map(stats);
   totalRoots+=roots;totalHits+=hits;totalLow+=lowHits;totalPair+=a.reduce((s,z)=>s+z.pairs,0);totalLowPair+=b.reduce((s,z)=>s+z.pairs,0);totalEntry+=entry;totalStrongEntry+=strongEntry;totalWeakEntry+=weakEntry;totalEvents+=events;
   rows.push({R,H,D,Q,roots,hits,entry,strongEntry,lowHits,roughSinks:a.reduce((s,z)=>s+z.sinks,0),lowSinks:b.reduce((s,z)=>s+z.sinks,0),roughPairs:a.reduce((s,z)=>s+z.pairs,0),lowPairs:b.reduce((s,z)=>s+z.pairs,0)})
 }
 assert(local>0&&crt>0&&samePin>0&&totalRoots>0&&totalStrongEntry>0&&totalPair>0&&totalLowPair>0,"nonvacuous");
 return {local,degenerate,crt,samePin,totalRoots,totalHits,totalLow,totalPair,totalLowPair,totalEntry,totalStrongEntry,totalWeakEntry,totalEvents,rows};
}
console.log(JSON.stringify(audit(),null,2));
