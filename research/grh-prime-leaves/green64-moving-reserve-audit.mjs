// Lane XXX: finite audits of the physical-matrix Schur/truncation bound,
// actual history CRT densities, and signed prime-core cell decomposition.
// These are toy finite parameters, not asymptotic tests or Green64 verification.
const assert=(b,m)=>{if(!b)throw Error(m)};
const mod=(n,p)=>(n%p+p)%p;
const near=(a,b)=>Math.abs(a-b)<=1e-8*(1+Math.abs(a)+Math.abs(b));
function sieve(N){
 const sp=new Int32Array(N+1),d=new Int32Array(N+1),ps=[];d[1]=1;
 for(let p=2;p<=N;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=N)for(let j=p*p;j<=N;j+=p)if(!sp[j])sp[j]=p}
 for(let n=2;n<=N;n++){let r=n,e=0,p=sp[n];while(r%p===0){r/=p;e++}d[n]=(e+1)*d[r]}
 return {sp,d,ps,prime:n=>n>=2&&sp[n]===n};
}
function physical(){
 const N=300000,groups=[[3,5,7,11,13],[17,19,23,29,31]],V=groups.map(g=>g.reduce((s,p)=>s+1/p,0)),q=.5,M=2;
 const {d,ps}=sieve(N),states=[],at=new Map(),perms=[[0,1],[1,0]],jointPerms=perms.flatMap(a=>perms.map(b=>[a,b]));
 const lists=a=>a.flatMap(p=>a.filter(r=>r!==p).map(r=>[p,r]));
 // The unrestricted two-group comparison needs five distinct labels in
 // EACH group (two source, two target, one auxiliary). Construct a sparse
 // carrier with actual comparison edges by CRT; retain ordinary small positions.
 const positions=new Set();for(let n=1;n<=N;n++)positions.add(n);
 function crt(pins){let a=0,m=1;for(let [p,r] of pins){let h=0;while(mod(a+h*m-r,p)!==0)h++;a+=h*m;m*=p;}return a||m}
 let forced=0;
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)for(let o=0;o<3;o++){
  let aux=[groups[0][i],groups[1][j]],D=aux[0]*aux[1],pins=[];
  for(let h=0;h<2;h++){let a=groups[h].filter(p=>p!==aux[h]);a=a.slice(o).concat(a.slice(0,o));pins.push([a[0],0],[a[1],0],[a[2],-2*D],[a[3],-2*D]);}
  let n=crt(pins);assert(Number.isSafeInteger(n+2*D),"safe exact CRT carrier");positions.add(n);positions.add(n+2*D);forced++;
 }
 for(let n of positions){
  let div=groups.map(g=>g.filter(p=>n%p===0));if(div.some(g=>g.length<M))continue;
  let ids=[];for(let a of lists(div[0]))for(let b of lists(div[1])){
   let id=states.length;states.push({n,p:[a,b],w:div.map(g=>g.length)});ids.push(id);
  }at.set(n,ids);
 }
 const R=new Float64Array(states.length),C=new Float64Array(states.length),Ag=new Float64Array(states.length);
 const m0=V.reduce((p,v)=>p*v**(-M),1),g=states.map(s=>Math.sqrt(m0)*(s.n%3===1?1:-1)),fr=[0,0],entry=new Map();
 const bounds=[1,2].map((t,i)=>(i===0?1:2)*V.reduce((z,v,j)=>{
  let B=0;for(let w=M;w<=groups[j].length;w++){let f=1;for(let a=0;a<t;a++)f*=w-a;B=Math.max(B,f*q**((w-M)/2))}
  return z*B/v**t;
 },1));
 let rowsByPattern=[new Float64Array(states.length),new Float64Array(states.length)],colsByPattern=[new Float64Array(states.length),new Float64Array(states.length)];
 for(let [i,s] of states.entries())for(let pat=0;pat<2;pat++)for(let pi of jointPerms){
  let shared=groups.map((_,j)=>s.p[j][pi[j][0]]);
  let choices=pat?groups[0].filter(p=>!s.p[0].includes(p)).flatMap(a=>groups[1].filter(p=>!s.p[1].includes(p)).map(b=>[a,b])):[shared];
  for(let z of choices){
   let n2=s.n+2*z[0]*z[1],ids=at.get(n2)||[];
   let aux=pat?1/(V[0]*z[0]*V[1]*z[1]):1;
   for(let j of ids){let t=states[j];for(let pj of jointPerms){
    if(pat?groups.some((_,h)=>t.p[h].includes(z[h])):groups.some((_,h)=>t.p[h][pj[h][0]]!==shared[h]))continue;
    let w=aux;for(let h=0;h<2;h++)w*=q**((s.w[h]+t.w[h]-2*M)/2)/(4*V[h]**(pat?2:1));
    let K=pat?-(1+((z[0]+z[1]+s.p[0][0]+t.p[1][0])%3)/3):1;
    let a=w*K;fr[pat]++;R[i]+=Math.abs(a);C[j]+=Math.abs(a);rowsByPattern[pat][i]+=Math.abs(a);colsByPattern[pat][j]+=Math.abs(a);Ag[i]+=a*g[j];
    let key=i+":"+j;entry.set(key,(entry.get(key)||0)+a);
   }}
  }
 }
 const max=a=>a.reduce((s,v)=>Math.max(s,v),0),norm=a=>Math.sqrt(a.reduce((s,v)=>s+v*v,0));
 for(let pat=0;pat<2;pat++){assert(max(rowsByPattern[pat])<=bounds[pat]*(1+1e-9),"absolute frame row bound");assert(max(colsByPattern[pat])<=bounds[pat]*(1+1e-9),"absolute frame column bound")}
 assert(fr[0]>0&&fr[1]>0,"both raw and signed comparison frames present");
 const r=max(R),c=max(C),schur=Math.sqrt(r*c);
 assert(norm(Ag)<=schur*norm(g)*(1+1e-9),"Schur bound on actual finite vector");
 let coeff=states.map(s=>{let n=s.n;for(let p of groups.flat())while(n%p===0)n/=p;if(n<=N)return d[n]**2;let z=1;for(let p of ps){if(p*p>n)break;let e=0;while(n%p===0){n/=p;e++}z*=e+1}if(n>1)z*=2;return z**2});
 let moment4=m0*coeff.reduce((s,a)=>s+a**4,0),tails=[];
 for(let K of [2,4,8,16,32,64]){
  let f=coeff.map(a=>a>K?Math.sqrt(m0)*a:0),lhs=Math.abs(f.reduce((s,a,i)=>s+a*Ag[i],0));
  assert(norm(f)**2<=moment4/K**2*(1+1e-9),"fourth-moment truncation");
  assert(lhs<=schur*norm(f)*norm(g)*(1+1e-9),"signed pairing tail");
  tails.push({K,tailStates:coeff.filter(a=>a>K).length,tailEnergy:norm(f)**2});
 }
 return {N,forcedComparisonCarrierPairs:forced,states:states.length,positions:at.size,frames:fr,matrixEntries:entry.size,rows:R.length,columns:C.length,explicitPatternBounds:bounds,actualAbsoluteRowMax:r,actualAbsoluteColMax:c,tailChecks:tails};
}
function history(){
 const N=160000,v=7,V=43,W=53,k=4,{sp,ps}=sieve(N+10),small=ps.filter(p=>p<=v),histp=ps.filter(p=>p<=V),wp=ps.filter(p=>p<=W),P=small.reduce((a,p)=>a*p,1);
 const len=q=>q%6===1?q-1:q+1,least=b=>Math.min(sp[b-1],sp[b+1]);
 const low=b=>{let a=b;while(a>0&&least(a)<=v)a-=len(least(a));return a};
 const residueLow=b=>{let a=mod(b,P);while(a>0){let p=small.find(p=>mod(a-1,p)===0||mod(a+1,p)===0);if(!p)break;a-=len(p)}return mod(b,P)-a};
 function word(n){
  let b=n+1,s=low(b),es=[];
  for(let i=0;i<k;i++){let p=least(s);if(p>V)return {phase:mod(n,P),es,censor:b-s};
   let sg=mod(s-1,p)===0?-1:1;es.push({p,sg,D:b-s});s=low(s-len(p))}
  return {phase:mod(n,P),es,censor:null};
 }
 const enc=w=>JSON.stringify(w);
 function match(n,w){
  if(mod(n,P)!==w.phase)return false;let b=n+1,D=residueLow(b);
  for(let e of w.es){
   if(D!==e.D||mod(b-D+e.sg,e.p)!==0)return false;
   for(let p of histp){if(p>=e.p)break;if(mod(b-D-1,p)===0||mod(b-D+1,p)===0)return false}
   D+=len(e.p)+residueLow(b-D-len(e.p));
  }
  if(w.censor!==null){
   if(D!==w.censor)return false;
   for(let p of histp)if(mod(b-D-1,p)===0||mod(b-D+1,p)===0)return false;
  }
  return true;
 }
 let origins=0,pins=0,censored=0,complete=0,candidates=0,matching=0,localFactors=0,productChecks=0,words=new Set();
 for(let n=10001;n<=N-2000;n+=2){
  if(n%6!==5||sp[n]<=W)continue;
  let w=word(n);origins++;pins+=w.es.length;words.add(enc(w));if(w.censor===null)complete++;else censored++;
  assert(match(n,w),"exact history encoding");assert(residueLow(n+1)===n+1-low(n+1),"initial periodic repair");
  for(let z of [n,n+P,n-P,n+2*P]){
   if(z<1000||z>=N-100)continue;
   let ok=match(z,w),actual=enc(word(z))===enc(w);assert(ok===actual,"word cell iff");candidates++;matching+=Number(ok);
  }
  // Model reduced residue of n modulo 11^2, together with the phase and pins.
  let fixed=new Map(small.map(p=>[p,1]));fixed.set(11,2);for(let e of w.es)if(!fixed.has(e.p))fixed.set(e.p,1);
  let un=1,ru=1,vw=1;
  for(let p of wp){
   vw*=1-1/p;let e=fixed.get(p)||0;
   if(e){ru/=p**e;un/=p**(e-1)*(p-1)}
   else{
    let ban=new Set();for(let h of w.es)if(p<h.p){ban.add(mod(h.D-2,p));ban.add(mod(h.D,p))}
    if(w.censor!==null&&p<=V){ban.add(mod(w.censor-2,p));ban.add(mod(w.censor,p))}
    ban.delete(0);let allowed=p-1-ban.size;assert(allowed>=1,"unforced positive local mass");
    ru*=allowed/p;un*=allowed/(p-1);
   }
   localFactors++;
  }
  assert(near(ru/un,vw),"exact rough/unit CRT ratio");productChecks++;
 }
 return {N,v,V,W,k,origins,pins,censored,complete,distinctWords:words.size,candidates,matching,localFactors,productChecks};
}
function primeLift(){
 const X=100000,W=17,P=[7,11,13],{sp,prime}=sieve(X),cells=new Map(),cid=n=>Math.floor(40*Math.log(n));
 for(let m=W+1;m<=X;m++)if(sp[m]>W){let j=cid(m),a=cells.get(j)||[0,0];a[0]++;a[1]+=Number(prime(m));cells.set(j,a)}
 const delta=m=>m>W&&sp[m]>W?Number(prime(m))-cells.get(cid(m))[1]/cells.get(cid(m))[0]:0;
 const h=d=>d%4===1?1:-1,chi=n=>n%5===0?0:(n%5===1||n%5===4?1:-1);
 let D=new Set([1]),cellSums=new Map(),lhs=0,rhs=0,tests=0,support=0;
 for(let n=W+1;n<=X;n++){
  let m=n,d=1;for(let p of P)while(m%p===0){d*=p;m/=p}
  let a=h(d)*delta(m);D.add(d);lhs+=a*chi(n)/n;
  if(a!==0){support++;assert(chi(n)!==0&&m>W&&sp[m]>W,"prime-lift unit support")}
 }
 for(let d of D){
  let local=new Map();for(let m=W+1;m<=Math.floor(X/d);m++)if(P.every(p=>m%p!==0)){
   let a=delta(m);rhs+=h(d)*chi(d)/d*a*chi(m)/m;
   let j=cid(m);local.set(j,(local.get(j)||0)+h(d)*a);
  }
  for(let [j,s] of local){
   // Ignore cut cells at either endpoint, as the real proxy is defined on full cells.
   if(Math.exp(j/40)>W+1&&Math.exp((j+1)/40)<=X/d){assert(Math.abs(s)<1e-8,"lifted full-cell cancellation");tests++}
  }
 }
 assert(near(lhs,rhs),"exact signed Mellin convolution reindexing");
 return {X,cofactors:D.size,fullCellChecks:tests,nonzeroSupport:support,direct:lhs,reindexed:rhs};
}
console.log(JSON.stringify({physical:physical(),history:history(),primeLift:primeLift()},null,2));

// Actual run in chat ECMAScript runtime, not Node or Lean:
/*
{
  "physical": {
    "N": 300000,
    "forcedComparisonCarrierPairs": 75,
    "states": 6864,
    "positions": 1244,
    "frames": [
      5568,
      19712
    ],
    "matrixEntries": 6800,
    "rows": 6864,
    "columns": 6864,
    "explicitPatternBounds": [
      24.051561679958446,
      2856.6796012091136
    ],
    "actualAbsoluteRowMax": 17.96277271329674,
    "actualAbsoluteColMax": 17.962772713296733,
    "tailChecks": [
      {
        "K": 2,
        "tailStates": 3884,
        "tailEnergy": 32847473.26091062
      },
      {
        "K": 4,
        "tailStates": 1820,
        "tailEnergy": 31904083.38940774
      },
      {
        "K": 8,
        "tailStates": 1820,
        "tailEnergy": 31904083.38940774
      },
      {
        "K": 16,
        "tailStates": 408,
        "tailEnergy": 25637328.214643177
      },
      {
        "K": 32,
        "tailStates": 248,
        "tailEnergy": 22780648.61343409
      },
      {
        "K": 64,
        "tailStates": 24,
        "tailEnergy": 9309576.018788356
      }
    ]
  },
  "history": {
    "N": 160000,
    "v": 7,
    "V": 43,
    "W": 53,
    "k": 4,
    "origins": 10116,
    "pins": 10477,
    "censored": 9167,
    "complete": 949,
    "distinctWords": 2946,
    "candidates": 40464,
    "matching": 15957,
    "localFactors": 161856,
    "productChecks": 10116
  },
  "primeLift": {
    "X": 100000,
    "cofactors": 44,
    "fullCellChecks": 2309,
    "nonzeroSupport": 23528,
    "direct": -0.005320971725869388,
    "reindexed": -0.005320971725869376
  }
}
*/
