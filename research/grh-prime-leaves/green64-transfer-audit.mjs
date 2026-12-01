// Green64-inspired actual-history collision audit and finite marginal/alpha identities.
// Run: node research/grh-prime-leaves/green64-transfer-audit.mjs
// These tests check exact finite arithmetic; not Green64 re-verification or asymptotics.
const ok=(b,m)=>{if(!b)throw Error(m)};
const mod=(x,p)=>(x%p+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function inv(a,p){let r=p,s=mod(a,p),u=0,v=1;while(s){let k=Math.floor(r/s);[r,s]=[s,r-k*s];[u,v]=[v,u-k*v]}ok(r===1,"inverse");return mod(u,p)}
function sieve(N){const sp=new Int32Array(N+1),om=new Uint8Array(N+1),ps=[];for(let p=2;p<=N;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=N)for(let j=p*p;j<=N;j+=p)sp[j]||=p;}for(let n=2;n<=N;n++)om[n]=om[n/sp[n]]+1;return{sp,om,ps,prime:n=>n>=2&&sp[n]===n}}
function histories(X,u,k){
 const {sp}=sieve(2*X+4),q=b=>Math.min(sp[b-1],sp[b+1]),len=p=>p%6===1?p-1:p+1,stop=new Int32Array(2*X+4);
 let R=0;for(let b=6;b<=2*X;b+=6){let p=q(b);stop[b]=p>u?b:stop[b-len(p)];R=Math.max(R,b-stop[b]);}
 let windows=0,events=0,repeats=0,largeRepeats=0,guaranteed=0,nonconsecutive=0,congruences=0,crtWindows=0,crtPins=0,shortProduct=0,forestChecks=0,forestTerms=0,forestRepeated=0,repairChecks=0;
 for(let b=Math.ceil(X/6)*6;b<=2*X;b+=6){
  if(q(b)<=u||q(b)===b-1)continue;
  let a=b,es=[];
  for(let j=0;j<k&&a>=X;j++){
   let p=q(a);if(p===a-1)break;ok(p>u,"high macro source");
   let sg=(a-1)%p===0?-1:1,bb=stop[a-len(p)],t=a-len(p)-bb;
   ok(t>=0&&t<=R&&t%6===0&&(a+sg)%p===0,"actual macro pin");repairChecks++;
   es.push({a,p,sg,t,d:len(p),off:b-a});a=bb;
  }
  if(!es.length)continue;windows++;events+=es.length;
  const last=new Map(),first=new Map();
  for(let j=0;j<es.length;j++){
   let e=es[j],p=e.p,r0=mod(e.off-e.sg,p);
   if(!first.has(p))first.set(p,r0);else ok(first.get(p)===r0,"repeated pin consistency");
   if(last.has(p)){
    let i=last.get(p),f=es[i],seg=es.slice(i,j),D=f.a-e.a;
    ok(D>=2*p-2&&D%6===0,"repeat spacing");
    ok(D===seg.reduce((s,z)=>s+z.d+z.t,0)&&mod(D-(e.sg-f.sg),p)===0,"repeat shift congruence");
    repeats++;
    if(j-i>1)nonconsecutive++;
    if(p>=31&&p>k){
     largeRepeats++;
     const others=seg.filter(z=>z.p!==p),max=others.reduce((m,z)=>Math.max(m,z.p),0);
     let required=p-3-(j-i)*(R+1);
     ok((j-i-1)*max>=required,"intermediate label lower bound");
     if(p>=2*(k*(R+1)+3)){ok(max>=p/(2*k),"large intermediate witness");guaranteed++}
     if(max>=1){
      let coeff=seg.filter(z=>z.p===max).length,C=seg.reduce((s,z)=>s+z.d+z.t-(z.p===max?max:0),0);
      ok(coeff>=1&&coeff<=k&&coeff<p&&max!==p,"nonzero witness coefficient");
      let residue=mod((e.sg-f.sg-C)*inv(coeff,p),p);
      ok(mod(max,p)===residue,"solve one independent label mod repeated prime");congruences++;
     }
    }
   }
   last.set(p,j);
  }
  // Independent BigInt CRT reconstruction on a deterministic subset of actual windows.
  if(windows%11===1){
   let M=1n,z=0n;
   for(let [p,r] of first){let P=BigInt(p),i=inv(Number(M%P),p),h=mod((r-Number(z%P))*i,p);z+=M*BigInt(h);M*=P;crtPins++}
   ok(z>=0n&&z<M&&BigInt(b)%M===z,"full distinct-label CRT");crtWindows++;
   if(M<=BigInt(X)){let firstB=BigInt(X)+((z-BigInt(X))%M+M)%M;let count=firstB>BigInt(2*X)?0n:1n+(BigInt(2*X)-firstB)/M;ok(count>=1n&&count<=BigInt(X)/M+1n,"CRT interval count");shortProduct++}
  }
  if(windows%257===1){
   const list=es.slice(0,6).map((e,j)=>e.p>=11?e.p:"star"+j);
   let prod=1,expected=Number(new Set(list).size===list.length);
   for(let j=0;j<list.length;j++)prod*=1-list.slice(0,j).filter(z=>z===list[j]).length;
   let sum=0;function expand(j,c){if(j===list.length){sum+=c;forestTerms++;return}expand(j+1,c);for(let i=0;i<j;i++)expand(j+1,-c*Number(list[i]===list[j]));}expand(0,1);
   ok(sum===prod&&prod===expected,"Green birth-list signed forest identity on actual visit windows");forestChecks++;forestRepeated+=1-expected;
  }
 }
 return{X,u,k,R,windows,events,repeats,largeRepeats,guaranteed,nonconsecutive,congruences,crtWindows,crtPins,shortProduct,forestChecks,forestTerms,forestRepeated,repairChecks};
}
function finiteMargins(){
 // Synthetic nonnegative finite odd-parity weights; not the asymptotic Green64 weight.
 const X=20000,{sp,om,ps,prime}=sieve(2*X+5),W=11,ds=[1,3,5,7,11,15,21,33,35,55,77,105],P=ps.filter(p=>p>=41&&p<=101),S=P.filter((p,i)=>i%3!==0),weight=u=>u>=X&&u<=2*X&&sp[u]>W&&om[u]%2===1?1+(u%5):0;
 let N=new Map(),F=new Map(),T=new Map(),proxy=new Map(),mass=0,alphaCells=0,alphaChecks=0,signChecks=0,nonunitChecks=0,counts=0;
 let cells=new Map();
 for(let m=2;m<=2*X+2;m++){let c=Math.floor(Math.log(m)*40);let a=cells.get(c)||{rough:0,p:0,odd:0};if(sp[m]>W){a.rough++;a.p+=Number(prime(m));a.odd+=(-1)**om[m]}cells.set(c,a)}
 for(let m=2;m<=2*X+2;m++){let c=Math.floor(Math.log(m)*40),a=cells.get(c),r=Number(sp[m]>W);proxy.set(m,r?(a.p/a.rough):0)}
 for(let [c,a] of cells){let p=0,s=0;for(let m=Math.max(2,Math.floor(Math.exp(c/40))-1);m<=Math.min(2*X+2,Math.ceil(Math.exp((c+1)/40))+1);m++)if(Math.floor(Math.log(m)*40)===c&&sp[m]>W){p+=Number(prime(m))-a.p/a.rough;s+=((-1)**om[m]-a.odd/a.rough)/2;alphaChecks++;}ok(Math.abs(p)<1e-8&&Math.abs(s)<1e-8,"full cell mean zero for prime and signed multiplicity proxy");alphaCells++;}
 function nonunit(d){if(N.has(d))return N.get(d);let s=0;for(let u=X;u<=2*X;u++)if(gcd(u,d)>1)s+=weight(u);N.set(d,s);return s}
 for(let u=X;u<=2*X;u++)mass+=weight(u);
 for(let p of P){
  let f=0,t=0,b=0;
  for(let u=X;u<=2*X;u++)if((u+2)%p===0){let m=(u+2)/p,w=weight(u);if(sp[u+2]>W)f+=w;t+=w*Number(prime(m));b+=w*(proxy.get(m)||0);}
  F.set(p,f);T.set(p,t);counts++;
  // Exact duality for marginal discrepancy. Independent direct cofactor enumeration.
  let d=0;for(let m=Math.ceil((X+2)/p);m<=Math.floor((2*X+2)/p);m++)d+=weight(p*m-2)*(Number(prime(m))-(proxy.get(m)||0));
  ok(Math.abs(d-(t-b))<1e-8,"exact weighted companion discrepancy");signChecks++;
  T.set(p,{t,b,d});
 }
 let lhs=0,rhs=0;for(let p of S)for(let d of ds){ok(gcd(p,d)===1,"sieve and companion prime disjoint");let n=nonunit(p*d),a=nonunit(p)+nonunit(d);ok(n<=a,"nonunit union inequality");nonunitChecks++;lhs+=n;rhs+=a;}
 ok(lhs<=rhs,"summed nonunit bound");
 let tv=0,dual=0,coarse=new Map();for(let p of P){let {d}=T.get(p);tv+=Math.abs(d);dual+=Math.sign(d)*d;let k=p%3;coarse.set(k,(coarse.get(k)||0)+d);}
 ok(Math.abs(tv-dual)<1e-8&&[...coarse.values()].reduce((s,v)=>s+Math.abs(v),0)<=tv+1e-8,"bounded companion duality and pushforward contraction");
 return{X,mass,primes:P.length,subset:S.length,alphaCells,alphaChecks,signChecks,nonunitChecks,counts,nonunitActual:lhs,nonunitUpper:rhs,finiteTV:tv};
}
console.log(JSON.stringify({histories:[histories(200000,3,8),histories(600000,3,10),histories(1200000,7,12)],finiteMargins:finiteMargins()},null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
{
  "histories": [
    {
      "X": 200000,
      "u": 3,
      "k": 8,
      "R": 0,
      "windows": 31689,
      "events": 204944,
      "repeats": 60153,
      "largeRepeats": 297,
      "guaranteed": 297,
      "nonconsecutive": 60153,
      "congruences": 297,
      "crtWindows": 2881,
      "crtPins": 13131,
      "shortProduct": 1245,
      "forestChecks": 124,
      "forestTerms": 66909,
      "forestRepeated": 10,
      "repairChecks": 204944
    },
    {
      "X": 600000,
      "u": 3,
      "k": 10,
      "R": 0,
      "windows": 95733,
      "events": 756979,
      "repeats": 259761,
      "largeRepeats": 1606,
      "guaranteed": 1606,
      "nonconsecutive": 259761,
      "congruences": 1606,
      "crtWindows": 8703,
      "crtPins": 45271,
      "shortProduct": 3292,
      "forestChecks": 373,
      "forestTerms": 205764,
      "forestRepeated": 37,
      "repairChecks": 756979
    },
    {
      "X": 1200000,
      "u": 7,
      "k": 12,
      "R": 24,
      "windows": 77953,
      "events": 562909,
      "repeats": 103425,
      "largeRepeats": 7701,
      "guaranteed": 1,
      "nonconsecutive": 100484,
      "congruences": 7701,
      "crtWindows": 7087,
      "crtPins": 41646,
      "shortProduct": 2258,
      "forestChecks": 304,
      "forestTerms": 126473,
      "forestRepeated": 115,
      "repairChecks": 562909
    }
  ],
  "finiteMargins": {
    "X": 20000,
    "mass": 7798,
    "primes": 14,
    "subset": 9,
    "alphaCells": 315,
    "alphaChecks": 8311,
    "signChecks": 14,
    "nonunitChecks": 108,
    "counts": 14,
    "nonunitActual": 5856,
    "nonunitUpper": 5856,
    "finiteTV": 29.666666666666664
  }
}
*/
