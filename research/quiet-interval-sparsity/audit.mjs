// Node.js, no dependencies. Deterministic Miller–Rabin bases for n < 2^64.
function audit(){
  const assert=(b,m)=>{if(!b)throw Error(m)};
  function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
  function pow(a,b,n){let r=1n;for(;b;b>>=1n,a=a*a%n)if(b&1n)r=r*a%n;return r}
  function prime(n){if(n<2n)return false;for(const p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n])if(n%p===0n)return n===p;
    let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++}
    for(let a of [2n,325n,9375n,28178n,450775n,9780504n,1795265022n]){a%=n;if(!a)continue;let x=pow(a,d,n);if(x===1n||x===n-1n)continue;let ok=false;for(let r=1;r<s;r++){x=x*x%n;if(x===n-1n){ok=true;break}}if(!ok)return false}return true}
  function rho(n){if(n%2n===0n)return 2n;for(let c=1n;;c++){let x=2n,y=2n,d=1n;const f=x=>(x*x+c)%n;while(d===1n){x=f(x);y=f(f(y));d=gcd(x>y?x-y:y-x,n)}if(d!==n)return d}}
  const cache=new Map();
  function factors(n){if(cache.has(n))return cache.get(n);let a=[];function rec(x){if(x===1n)return;if(prime(x)){a.push(x);return}let p=rho(x);rec(p);rec(x/p)}rec(n);a=[...new Set(a)];for(const p of a)assert(prime(p)&&n%p===0n,"factor");let m=n;for(const p of a)while(m%p===0n)m/=p;assert(m===1n,"factor completeness");cache.set(n,a);return a}
  const mod=(a,m)=>(a%m+m)%m;
  function event(s,C){let t=null;for(const [v,b] of [[C-1n,0],[C+1n,1]])for(const p of factors(v)){let m=2n*p,r=b?p+2n:0n;let w=mod(r-s-1n,m)+1n;let n=s+w;if(t===null||n<t)t=n}assert(t!==null,"no next event");let d=t%2n?gcd(t-2n,C+1n):gcd(t,C-1n);assert(d>1n,"nonunit");return {n:t,d,C,w:t-s,sign:t%2n?-1n:1n}}
  const ev=[];let s=2n,C=2n,limit=2000000000000000n;
  for(;;){let e=event(s,C);if(e.n>limit)break;ev.push(e);s=e.n;C+=e.d-1n}
  let literal=[];let a=2n;for(let n=2n;n<=100000n;n++){let d=gcd(n%2n?n-2n:n,a);a+=d;if(n>2n&&d>1n)literal.push([n,d])}
  const early=ev.filter(e=>e.n<=100000n);assert(early.length===literal.length,"literal length");for(let i=0;i<early.length;i++)assert(early[i].n===literal[i][0]&&early[i].d===literal[i][1],"literal mismatch");
  function lcmBound(bound){let P=2n;for(let y=3n;;y+=2n){let q=P/gcd(P,y)*y;if(Number(q)>bound)return P;P=q}}
  const rows=[];for(const k of [4,6,8,10,12,14,15]){let N=10n**BigInt(k);let es=ev.filter(e=>e.n>N&&e.n<=2n*N);let P=lcmBound(Math.sqrt(Number(N))/Math.log(Number(N)));let ex=es.filter(e=>P%e.d!==0n),seen=new Set(),repeats=0;for(const e of ex){if(seen.has(e.d))repeats++;seen.add(e.d)}rows.push({N:String(N),P:String(P),events:es.length,exceptions:ex.length,repeats})}
  function inspect(es,P,Y,Z,H){let ex=es.filter(e=>P%e.d!==0n),short=0,pairs=0,near=0,witness=null;let prev=new Map();
    const band=p=>p>=Y&&p<=Z&&prime(p);
    for(let i=0;i<ex.length;i++){
      const a=ex[i],b=ex[i+1],c=ex[i+2];if(!b)break;
      let l1=b.C-a.C-(a.d-1n);assert(l1>=0n&&l1<P,"low block");
      if(c&&band(a.d)&&a.d===c.d&&a.d>2n*P+4n){let l2=c.C-b.C-(b.d-1n),p=a.d,e=b.d,delta=c.sign-a.sign;assert(l2>=0n&&l2<P,"low block 2");assert(mod(e-2n-delta+l1+l2,p)===0n,"short congruence");assert(e>=p-2n*P&&e%p!==0n,"short size/coprime");short++}
      if(!band(a.d)||!band(b.d)||a.d===b.d)continue;pairs++;
      let key=a.d+","+b.d;let entries=prev.get(key)||[];
      for(const old of entries){let D=a.C-old.a.C;if(D>H)continue;const u=(D-(a.sign-old.a.sign))/a.d,v=(b.C-old.b.C-(b.sign-old.b.sign))/b.d;assert(u*a.d===D-(a.sign-old.a.sign)&&v*b.d===b.C-old.b.C-(b.sign-old.b.sign),"pair divisibility");let z=u*a.d-v*b.d;assert(z<=P+4n&&z>=-P-4n,"pair relation");near++;if(!witness)witness={p:String(a.d),q:String(b.d),u:String(u),v:String(v),delta:String(D)}}
      entries.push({a,b});prev.set(key,entries)
    }return {pairs,near,short,witness}}
  let seed=123456789;function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed}
  const controls=[{P:30n,Y:37n,Z:5000n,H:50000n},{P:6n,Y:13n,Z:5000n,H:50000n}];const totals=controls.map(()=>({pairs:0,near:0,short:0,witness:null}));
  for(let i=0;i<2000;i++){let s=BigInt(10+rnd()%20000),C=BigInt(2*(10+rnd()%20000)),es=[];for(let j=0;j<100;j++){let e=event(s,C);es.push(e);s=e.n;C+=e.d-1n}for(let j=0;j<controls.length;j++){let {P,Y,Z,H}=controls[j],r=inspect(es,P,Y,Z,H),t=totals[j];t.pairs+=r.pairs;t.near+=r.near;t.short+=r.short;if(!t.witness)t.witness=r.witness}}
  return {limit:String(limit),events:ev.length,literalEvents:early.length,rows,arbitrary:{histories:2000,eventsPerHistory:100,controls:controls.map((c,i)=>({...Object.fromEntries(Object.entries(c).map(([k,v])=>[k,String(v)])),...totals[i]}))}}
}
console.log(JSON.stringify(audit(),null,2));
