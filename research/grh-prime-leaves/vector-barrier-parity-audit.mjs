// Vector Bonferroni and parity-surrogate local-law audit. Node >=18.
function primes(n){let a=[];for(let p=2;p<=n;p++)if(!a.some(q=>q*q<=p&&p%q===0))a.push(p);return a}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
const mod=(a,p)=>(a%p+p)%p;
const d=q=>q%6===1?q-1:q+1;
function choose(n,k){if(k<0||k>n)return 0;let c=1;for(let i=1;i<=k;i++)c=c*(n-i+1)/i;return c}
function partial(c,k){let s=0;for(let j=0;j<=Math.min(c,k);j++)s+=(-1)**j*choose(c,j);return s}
function vectorAudit(){
 let patterns=0,strict=0,meanChecks=0;
 const configs=[[3,3],[4,3,2],[5,4,3],[6,5,4],[3,3,3,3]];
 for(const ns of configs){
  let n=ns.reduce((s,v)=>s+v,0);
  const ks=ns.map((v,i)=>i%2?2:0);
  let total=0,expected=0,truth=0;
  // Independent Bernoulli probability 1/4; exact truth compared to product.
  for(let mask=0;mask<2**n;mask++){
   let off=0,counts=ns.map(v=>{let c=0;for(let j=0;j<v;j++)c+=(mask>>(off+j))&1;off+=v;return c});
   let us=counts.map((c,i)=>partial(c,ks[i])),ls=counts.map((c,i)=>partial(c,ks[i]+1));
   let I=counts.every(c=>c===0)?1:0;
   let lb=us.reduce((a,v)=>a*v,1);
   for(let i=0;i<ns.length;i++)lb-=(us[i]-ls[i])*us.reduce((a,v,j)=>a*(i===j?1:v),1);
   if(us.some((u,i)=>u<Number(counts[i]===0)||ls[i]>Number(counts[i]===0)||u<0)||lb>I)throw Error('vector bound');
   patterns++;strict+=lb<I;
   let s=counts.reduce((a,b)=>a+b,0),p=0.25**s*0.75**(n-s);
   total+=p*lb;truth+=p*I;expected+=p;
  }
  const eu=ns.map((n,i)=>{let s=0;for(let j=0;j<=ks[i];j++)s+=(-1)**j*choose(n,j)*0.25**j;return s});
  let main=eu.reduce((a,b)=>a*b,1);
  for(let i=0;i<ns.length;i++)main-=choose(ns[i],ks[i]+1)*0.25**(ks[i]+1)*eu.reduce((a,v,j)=>a*(i===j?1:v),1);
  if(Math.abs(total-main)>1e-9||Math.abs(truth-0.75**n)>1e-9||Math.abs(expected-1)>1e-9)throw Error('vector main');
  meanChecks++;
 }
 return {patterns,strict,meanChecks};
}
function localAudit(){
 let checks=0,nonzero=0,pinChecks=0;
 for(const q of [19,23,29,31])for(const r of [37,41,43])for(const ell of primes(31).filter(p=>p>=7&&p!==q)){
  // local history: five initial forms plus two later endpoint forms; optional actual side pin.
  for(let h=6;h<=120;h+=6)for(const mode of [0,1,2]){
   const ok=B=>{
    if([-2,-1,0,1,2].some(j=>mod(B+j,ell)===0))return false;
    if(mode===0)return mod(B-h-1,ell)!==0&&mod(B-h+1,ell)!==0;
    return mod(B-h+(mode===1?1:-1),ell)===0;
   };
   let a=0,b=0,c=0;
   for(let p=1;p<ell;p++)a+=ok(p+1);
   for(let m=1;m<ell;m++)b+=ok(q*m-1);
   for(let s=1;s<ell;s++)c+=ok(q*r*s-1);
   if(a!==b||a!==c)throw Error('local main mismatch');
   checks++;nonzero+=a>0;pinChecks+=mode!==0;
  }
  let qpin=0;
  for(let p=0;p<q*q;p++)if(gcd(p,q)===1&&(p+2)%q===0&&(p+2)%(q*q)!==0)qpin++;
  if(qpin!==q-1||qpin*q!==q*(q-1))throw Error('q-adic count');
 }
 return {checks,nonzero,pinChecks};
}
function actualAudit(X,q,z,r,U){
 const sp=new Int32Array(2*X+2);
 for(let p=2;p<sp.length;p++)if(!sp[p]){sp[p]=p;if(p*p<sp.length)for(let j=p*p;j<sp.length;j+=p)if(!sp[j])sp[j]=p;}
 const prime=n=>n>=2&&sp[n]===n, lp=b=>Math.min(sp[b-1],sp[b+1]);
 const rough=(n,except)=>{while(n>1){let p=sp[n];if(p>=7&&p<=z&&p!==except)return false;while(n%p===0)n/=p;}return true;};
 const omega=n=>{let c=0;while(n>1){n/=sp[n];c++;}return c;};
 const P=primes(U).reduce((a,b)=>a*b,1);
 const end=new Int32Array(P/6);
 // Compute the low rules on phase representatives directly (can exceed SPF table in other configs).
 for(let i=1;i<end.length;i++){
  let b=6*i,p=primes(U).find(p=>mod(b-1,p)===0||mod(b+1,p)===0);
  end[i]=p===undefined?b:end[(b-d(p))/6];
 }
 let tags=[0,0,0],weights=[0,0,0],checks=0,phaseChecks=0,primeSideSurrogateOverlap=[0,0],phaseHist=[{}, {}, {}];
 for(let B=Math.ceil(X/30)*30+12;B<=2*X;B+=30){
  if((B+1)%q!==0||(B+1)%(q*q)===0)continue;
  if(![-2,-1,0,1,2].every(j=>rough(B+j,q)))continue;
  const m=(B+1)/q;
  const w=[prime(B-1)?Math.log(B-1):0,prime(m)?Math.log(m):0,m%r===0&&prime(m/r)?r*Math.log(m/r):0];
  if(!w.some(x=>x>0))continue;
  if(lp(B)!==q)throw Error('initial label');
  const n=omega(B+1);
  if(w[1]&&n!==2||w[2]&&n!==3)throw Error('surrogate parity');
  if(w[0]&&w[1])primeSideSurrogateOverlap[0]++;
  if(w[0]&&w[2])primeSideSurrogateOverlap[1]++;
  let b=B,labels=[];
  for(let k=0;k<3;k++){
   if(b<=0)break;
   const p=lp(b);labels.push(p);
   const s=b-d(p);if(s<=0){b=0;break;}
   let t=s;while(t>0&&lp(t)<=U)t-=d(lp(t));
   const a=s%P;
   const via=s-a+end[a/6];
   if(t!==via)throw Error('actual low phase mismatch');
   phaseChecks++;b=t;
  }
  for(let i=0;i<3;i++)if(w[i]){tags[i]++;weights[i]+=w[i];let key=String(labels[1]??0);phaseHist[i][key]=(phaseHist[i][key]||0)+1;checks++}
 }
 return {X,q,z,r,U,P,tags,weights:weights.map(v=>Math.round(v)),checks,phaseChecks,primeSideSurrogateOverlap,distinctSecondLabels:phaseHist.map(h=>Object.keys(h).length)};
}
console.log(JSON.stringify({vector:vectorAudit(),local:localAudit(),actual:[actualAudit(300000,19,23,29,7),actualAudit(1000000,23,29,31,11),actualAudit(3000000,29,31,37,13)]},null,2));

// Observed in chat ECMAScript runtime (not Node or Lean):
/*
{
  "vector": {
    "patterns": 41536,
    "strict": 19288,
    "meanChecks": 5
  },
  "local": {
    "checks": 5040,
    "nonzero": 3903,
    "pinChecks": 3360
  },
  "actual": [
    {
      "X": 300000,
      "q": 19,
      "z": 23,
      "r": 29,
      "U": 7,
      "P": 210,
      "tags": [
        12,
        15,
        1
      ],
      "weights": [
        156,
        151,
        199
      ],
      "checks": 28,
      "phaseChecks": 47,
      "primeSideSurrogateOverlap": [
        9,
        1
      ],
      "distinctSecondLabels": [
        9,
        10,
        1
      ]
    },
    {
      "X": 1000000,
      "q": 23,
      "z": 29,
      "r": 31,
      "U": 11,
      "P": 2310,
      "tags": [
        21,
        26,
        3
      ],
      "weights": [
        299,
        289,
        709
      ],
      "checks": 50,
      "phaseChecks": 109,
      "primeSideSurrogateOverlap": [
        10,
        1
      ],
      "distinctSecondLabels": [
        11,
        18,
        3
      ]
    },
    {
      "X": 3000000,
      "q": 29,
      "z": 31,
      "r": 37,
      "U": 13,
      "P": 30030,
      "tags": [
        44,
        63,
        1
      ],
      "weights": [
        674,
        753,
        315
      ],
      "checks": 108,
      "phaseChecks": 220,
      "primeSideSurrogateOverlap": [
        27,
        0
      ],
      "distinctSecondLabels": [
        28,
        33,
        1
      ]
    }
  ]
}
*/
