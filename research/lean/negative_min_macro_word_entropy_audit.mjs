// Exact finite wall, first-use weighted entropy, symbolic q-pin and actual trajectory encoding checks. Not an asymptotic population test.
function audit(){
 const ck=(a,m)=>{if(!a)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){return b?gcd(b,a%b):a}
 const primes=[];for(let p=2;p<=1000;p++)if(primes.every(q=>q*q>p||p%q!==0))primes.push(p);
 let walls=0;
 for(const a of [[3],[3,5],[3,5,7],[3,5,7,11]]){
  const Q=2*a.reduce((u,v)=>u*v,1);
  for(let x=Q;x<4*Q;x+=2)for(const p of a)for(const s of [-1,1]){
   if((x+s)%p)continue;
   ck(Math.floor((x-p+1)/Q)===Math.floor(x/Q),"small-alphabet wall");walls++;
  }
 }
 // Exact finite first-use weighted word sum; free symbols, old charged
 // labels, new labels, and all their repeats are separate choices.
 const F=3,den=[10n,12n,16n,19n,23n,29n],D=den.reduce((a,b)=>a*b,1n),h=den.reduce((a,b)=>a+D/b,0n);
 let dp=new Map([[0,1n]]),wordChecks=0,totals=[];
 const weights=mask=>den.reduce((a,b,i)=>mask>>i&1?a*(D/b):a*D,1n);
 // Store the number of words in each first-use subset, independently
 // of the weight. The common denominator is D^6.
 for(let j=0;j<=8;j++){
  const mass=[...dp].reduce((a,[mask,c])=>a+c*weights(mask),0n);
  let bound=D**6n*(BigInt(F+j)*D+h)**BigInt(j),denom=D**BigInt(j);
  ck(mass*denom<=bound,"first-use entropy power");
  const nx=new Map();
  for(const [mask,c] of dp){
   nx.set(mask,(nx.get(mask)||0n)+BigInt(F)*c);
   for(let i=0;i<den.length;i++){const m=mask|(1<<i);nx.set(m,(nx.get(m)||0n)+c);}
  }
  const mass2=[...nx].reduce((a,[mask,c])=>a+c*weights(mask),0n);
  ck(mass2*D<=mass*(BigInt(F+j)*D+h),"one-step entropy recursion");wordChecks+=2;
  totals.push({length:j,subsets:dp.size,weighted:Number(mass)/Number(D**6n)});
  dp=nx;
 }
 // q-charge for old fixed n residues. A word records symbolic q
 // occurrences, fixed r/u and other labels, and wall-block gains.
 let chargeChecks=0,degenerate=0,unitCases=0,localRatioChecks=0,repeatChecks=0,clockChecks=0;
 for(const p of primes.filter(p=>p>=3&&p<=73))for(let m=0;m<=12;m++)for(let n0=0;n0<p;n0++)for(const e of [-1,1]){
  const c=2*((n0*17+m*19+7)%53),u=83;
  const f=mod(n0-(u-1)-c+m+e,p);
  let hits=0;
  for(let q=1;q<p;q++){
   const g=m*(q-1)+c;
   const actual=mod(n0-q-(u-1)-g+e,p)===0;
   const residue=mod((m+1)*q-f,p)===0;
   ck(actual===residue,"symbolic q pin");if(actual)hits++;chargeChecks++;
  }
  if((m+1)%p){ck(hits<=1,"invertible old-pin q charge");unitCases++;}
  else{ck(hits===0||hits===p-1,"small old-pin degeneracy");degenerate++;}
 }
 for(const p0 of primes.filter(p=>p>=11))for(let n=0;4*(n+2)<=p0;n++){
  const p=BigInt(p0),v=BigInt(n),a=p-1n-v;
  // Worst case: two genuinely new reduced roots.
  ck((a-2n)*p*p<=a*(p-1n)**2n,"two-root ratio upper");
  ck((a-2n)*p**4n>=a*(p-1n)**2n*(p*p-8n*(v+1n)),"two-root ratio lower");
  localRatioChecks+=2;
 }
 for(const q of [101,109,127])for(const u of [103,107,131,211,223,307,401])for(let g=0;g<Math.min(q,u)-3;g+=2)for(const e of [-1,1])for(const s of [-1,1]){
  const c=e===1?0:2;
  ck(mod(c-g+s,u)!==0,"no immediate medium-label repeat");
  ck((mod(-u+1-g+s,q)===0)===(mod(u-(1-g+s),q)===0),"old q recurrence pin");
  repeatChecks+=2;
  for(const w of [1,2,11,100])for(const h of [0,3,q,2*q]){
   const b=s===1?0:3,F=2*h+2*w-g+1-2*b;
   ck(Math.abs(F)%2===1&&F!==0,"nonzero fast clock factor");clockChecks++;
  }
 }
 const E=1000000n,rows=[[500,241000],[1000,237000],[2000,229000],[3000,221000],[5000,205000],[8000,185000],[10000,175000],[15000,164000],[20000,153000],[30000,132000],[50000,92000],[60000,72000]];
 const budgets=rows.map(([a,b])=>{
  const A=BigInt(a),B=BigInt(b),theta=E/2n-A-B-1000n,rho=theta+500n;
  ck(100n*A<99n*B&&theta>B&&A+B+rho+E/2n+200n<E,"relative terminal and q AP margin");
  ck(A+B+theta<E&&rho<E/2n,"fast deletion and sub-square product");
  return{A:a/1e6,B:b/1e6,theta:Number(theta)/1e6,rho:Number(rho)/1e6};
 });
 ck(28n*105n<3000n&&16n*105n<1800n,"example entropy exponents");
 // Actual finite paths; broad label bands, no claim of asymptotic supply.
 const max=400000,spf=new Int32Array(max+1),ps=[];
 for(let i=2;i<=max;i++){if(!spf[i]){spf[i]=i;ps.push(i)}for(const p of ps){if(p>spf[i]||p*i>max)break;spf[p*i]=p}}
 function factors(a){ck(a>=1&&a<=max,"factor range");const fs=[];while(a>1){let p=spf[a];fs.push(p);while(a%p===0)a/=p}return fs}
 function next(x,n){let best=null;for(const s of [1,-1])for(const p of factors(x+s)){let w=mod((s===1?0:p+2)-n,2*p)||2*p;if(!best||w<best.w||w===best.w&&p<best.p)best={p,w,s};}return best;}
 let sources=0,medium=0,macroEvents=0,smallEvents=0,wallBlocks=0,encoded=0,elapsed=0;
 for(const R of [12000,48000,192000])for(let A=Math.ceil(R/6)*6;A<=2*R;A+=6){
  let x=A,n=3-A/2,e=next(x,n);if(!e||e.p<5||e.p>43)continue;
  const r=e.p;if(e.s!==1)continue;
  x-=r-1;n+=e.w;if(x/2+n!==r)continue;
  e=next(x,n);if(!e||e.s!==1||e.p<2*r||e.p>R**0.6)continue;
  const q=e.p;
  x-=q-1;n+=e.w;if(x/2+n!==q)continue;
  sources++;
  const start=x;let u=0;
  if(sources%2===0){e=next(x,n);if(!e||e.p<11||e.p>R**.6)continue;u=e.p;x-=u-1;n+=e.w;medium++;}
  const base=x,initialH=x/2+n;let gain=0,small=0,blockX=x,word=[],offsets=[],totalW=0;
  const Q=30;
  for(let j=0;j<100&&word.length<6&&x>R/2;j++){
   e=next(x,n);if(!e||x-e.p+1<R/2)break;
   const old=x;x-=e.p-1;n+=e.w;gain+=e.p-1;totalW+=e.w;elapsed+=e.w;
   if(Q%e.p===0){
    small+=e.p-1;smallEvents++;
    ck(Math.floor(old/Q)===Math.floor(x/Q)&&Math.floor(blockX/Q)===Math.floor(x/Q)&&small<Q,"actual small-block wall");
   }else{
    offsets.push(small);word.push({p:e.p,s:e.s});small=0;blockX=x;macroEvents++;wallBlocks++;
   }
   ck(x===base-gain&&x/2+n===initialH+totalW-gain/2,"actual signed height");
   ck(gain===word.reduce((a,b)=>a+b.p-1,0)+offsets.reduce((a,b)=>a+b,0)+small,"word displacement");
   ck(start-x===(u?u-1:0)+gain,"medium start offset");encoded++;
  }
 }
 ck(sources>0&&medium>0&&macroEvents>0&&smallEvents>0,"nonvacuous actual controls");
 return {walls,wordChecks,totals,chargeChecks,unitCases,degenerate,localRatioChecks,repeatChecks,clockChecks,budgets,sources,medium,macroEvents,smallEvents,wallBlocks,encoded,elapsed};
}
console.log(JSON.stringify(audit(),null,2));
