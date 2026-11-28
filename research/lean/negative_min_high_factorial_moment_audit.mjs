// Exact finite CRT and factorial-moment checks, not an asymptotic estimate.
function audit(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(x,p)=>((x%p)+p)%p;
 const max=1600000,spf=new Int32Array(max+1),ps=[];
 for(let n=2;n<=max;n++){if(!spf[n]){spf[n]=n;ps.push(n)}for(const p of ps){if(p>spf[n]||n*p>max)break;spf[n*p]=p}}
 const rr=[13,19,31,37,43,61],ells=[11,17,23,29,47,53,71],gains=[0,6,12,18,24];
 let crtCases=0,distinctCases=0,collisionCases=0;
 for(let i=0;i<rr.length;i++)for(let j=i+1;j<rr.length;j++)for(let k=j+1;k<rr.length;k++)for(const g of gains)for(const d of gains)for(const f of gains)for(const s of [1,-1]){
   const r=[rr[i],rr[j],rr[k]],g0=[g,d,f],a=r.map((p,i)=>p+g0[i]),cs=1-s;
   const offs=[-1,1,...a.flatMap(b=>[b,b-2])];if(new Set(offs).size!==8)continue;
   assert(a.every((b,i)=>i===0||mod(b-a[0],6)===0),"canonical differences");
   let x=0,M=1;for(let i=0;i<3;i++){while(mod(x-cs+g0[i],r[i]))x+=M;M*=r[i]}
   assert(x<M,"CRT range");
   for(const ell of ells){let raw=0,div=0;for(let t=0;t<ell;t++){let y=x+M*t,forms=[y-1,y+1],divs=[y-1,y+1];for(let i=0;i<3;i++){let A=y+a[i]-1;forms.push(A+s,A-s);divs.push((A+s)/r[i],A-s)}
     assert(divs.every(Number.isInteger),"integral cofactor");if(forms.some(v=>mod(v,ell)===0))raw++;if(divs.some(v=>mod(v,ell)===0))div++}
    assert(raw===div,"eight-form CRT");
    let clean=true;for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(mod(offs[i]-offs[j],ell)===0)clean=false;
    assert((raw===8)===clean,"determinant condition");
    crtCases++;if(clean)distinctCases++;else collisionCases++;
   }
 }
 function next(x,n){let best=null;for(const s of [1,-1]){let m=x+s;while(m>1){const p=spf[m];while(m%p===0)m/=p;if(p===2)continue;const w=mod((s===1?0:p+2)-n,2*p)||2*p;if(!best||w<best.w||w===best.w&&p<best.p)best={p,w,s}}}return best}
 const rows=[];let roots=0,triples=0,distinctPrimeTriples=0,repeatedPrimeTriples=0;
 for(const R of [48000,192000,768000]){
   const H=Math.floor(R**.35),D=Math.floor(Math.log(R)**2),Q=Math.max(3,Math.floor(H/8)),buckets=[new Map(),new Map()];
   for(let A=Math.ceil(R/6)*6;A<=2*R;A+=6){let n=3-A/2,e=next(A,n),r=e.p,s=e.s,c=1-s,b=s===1?0:3,x=A-r+1;n+=e.w;if(r<7||r>R**.30||x/2+n!==r+b||3+e.w-1>=H||x/2+n>=H)continue;let G=0;while(G<=D){let q=next(x,n);if(x/2+n+q.w-1>=H){if(Math.min(spf[x-1],spf[x+1])>=Q){let m=buckets[s===1?0:1];if(!m.has(x))m.set(x,[]);m.get(x).push({A,r,G})}break}G+=q.p-1;x-=q.p-1;n+=q.w}}
   let N=0,K=0,F2=0,F3=0,hi=0;
   for(const m of buckets)for(const [x,B] of m){const b=B.length;N+=b;K++;F2+=b*(b-1);F3+=b*(b-1)*(b-2);if(b>=4)hi+=b;for(let i=0;i<b;i++)for(let j=i+1;j<b;j++)for(let k=j+1;k<b;k++){const v=[B[i],B[j],B[k]],a=v.map(t=>t.r+t.G);assert(new Set(v.map(t=>t.A)).size===3,"distinct roots");assert(v.every(t=>t.A===x+t.r+t.G-1),"anchor reconstruction");assert(new Set([-1,1,...a.flatMap(u=>[u,u-2])]).size===8,"eight distinct shifts");for(let u=0;u<3;u++)for(let w=u+1;w<3;w++)if(v[u].r===v[w].r)assert(v[u].G!==v[w].G&&(v[u].G-v[w].G)%v[u].r===0,"repeated prime constraint");triples++;if(new Set(v.map(t=>t.r)).size===3)distinctPrimeTriples++;else repeatedPrimeTriples++}}
   assert(6*triples>=F3,"factorial count");assert(hi*3*2<=F3,"multiplicity tail");roots+=N;rows.push({R,H,D,Q,N,K,F2,F3,hi})
 }
 assert(crtCases>0&&distinctCases>0&&collisionCases>0&&triples>0&&repeatedPrimeTriples>0&&distinctPrimeTriples>0,"nonvacuity");
 return {crtCases,distinctCases,collisionCases,roots,triples,distinctPrimeTriples,repeatedPrimeTriples,rows};
}
console.log(JSON.stringify(audit(),null,2));
