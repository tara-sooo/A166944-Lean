// Macroscopic trial detector, actual tagged rates, and sparse-alphabet CRT audit.
// Node >=18, no dependencies. Finite identities only.
const ok=(x,m)=>{if(!x)throw Error(m)};
const mod=(a,m)=>(a%m+m)%m;
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function spf(n){let s=new Int32Array(n+1),ps=[];for(let p=2;p<=n;p++)if(!s[p]){s[p]=p;ps.push(p);if(p*p<=n)for(let j=p*p;j<=n;j+=p)if(!s[j])s[j]=p}return [s,ps]}
const d=q=>q%6===1?q-1:q+1;
function trialAudit(X,u){
 const [sp,ps]=spf(2*X+2),Y=Math.sqrt(2*X+1),Ystar=(2*X+1)/u,max=Math.floor(2*X/6);
 const F=new Int32Array(max+1),R=new Int32Array(max+1),mass=new Float64Array(max+1),roots=new Int32Array(max+1);
 const label=b=>Math.min(sp[b-1],sp[b+1]),prime=n=>sp[n]===n;
 function largest(n){let p=0;while(n>1){p=sp[n];n/=p}return p}
 let trials=0,primeTests=0,maxLow=0;
 for(let i=1;i<=max;i++){let b=6*i,q=label(b);F[i]=i-d(q)/6;R[i]=q<=u?R[F[i]]:i;roots[i]=F[i]?roots[F[i]]:i;maxLow=Math.max(maxLow,6*(i-R[i]));
  if(b>=X&&q>u){trials++;for(let e of [-1,1]){ok((largest(b+e)>Ystar)===prime(b+e),"local detector");primeTests++}}}
 let seeds=[],N=0,success=0,visits=0,hits=0,failVisits=0;
 for(let i=Math.ceil(1.5*X/6);i<=max;i++){let b=6*i;if(b%30!==12||b%7!==6||!prime(b-1))continue;
  seeds.push(i);N++;mass[i]++;success+=6*roots[i]-1>Y;
  let j=i,a=0,h=0;while(j&&6*j>=X){if(label(6*j)>u){a++;h+=F[j]===0}j=F[j]}
  visits+=a;hits+=h;if(6*roots[i]-1<=Y)failVisits+=a;
 }
 let dpVisits=0,dpHits=0;
 for(let i=max;i>=1;i--){if(6*i>=X&&label(6*i)>u){dpVisits+=mass[i];if(!F[i])dpHits+=mass[i]}if(F[i])mass[F[i]]+=mass[i]}
 ok(visits===dpVisits&&hits===dpHits&&hits<=success,"tagged trial counts");
 // Independent local crossing stress test: tags near cuts, not the far prime population.
 let crossingCases=0,trialCrossings=0,distinctLabels=0,minRatio=Infinity;
 for(let i=Math.ceil(X/6);i<=Math.min(max,Math.ceil(X/6)+1200);i++){
  let b=6*i,t=b-60,j=i,labels=new Set(),n=0;while(j&&6*j>t&&F[j]){let q=label(6*j);if(q>u){n++;labels.add(q)}j=F[j]}
  if(j&&6*j<=t){crossingCases++;trialCrossings+=n;distinctLabels+=labels.size;
   let span=b-6*j,cap=Math.sqrt(2*X+1)+1+maxLow;
   ok(span<=n*cap+maxLow+1e-9,"path low/high displacement");minRatio=Math.min(minRatio,n)}
 }
 return {X,u,Ystar,trials,primeTests,N,success,visits,hits,failVisits,maxLow,crossingCases,trialCrossings,distinctLabels,minCrossTrials:Number.isFinite(minRatio)?minRatio:null};
}
function barrierAudit(A,low,high){
 const Q=[...low,...high],P=Q.reduce((a,b)=>a*b,1),sets=[];
 for(let q of Q){let bad=new Uint8Array(q);for(let s=0;s<d(q);s+=6)if(gcd(s-1,A)===1&&gcd(s+1,A)===1)
  for(let n=0;n<q;n++)if(mod(A*n+s-1,q)===0||mod(A*n+s+1,q)===0)bad[n]=1;
  sets.push(bad)}
 const eps=sets.map(b=>b.reduce((a,b)=>a+b,0)/b.length),bs=sets.map(b=>b.reduce((a,b)=>a+b,0));
 let values=new Int32Array(P),upper=new Int32Array(P),joint=new Int32Array(P);
 let patterns=0,good=0,loMean=0,upMean=0,jointMean=0,exactLower=0;
 // Three low primes; even degree two / odd degree three is exact lower.
 ok(low.length===3,"three low factors");
 for(let n=0;n<P;n++){
  const c=sets.slice(0,3).reduce((s,b,i)=>s+b[n%Q[i]],0);
  const U=1-c+c*(c-1)/2,L=U-c*(c-1)*(c-2)/6;
  const h=sets.slice(3).reduce((s,b,i)=>s+b[n%Q[i+3]],0);
  const I=Number(c===0&&h===0),bound=L-U*h;
  ok(U>=Number(c===0)&&L===Number(c===0)&&bound<=I,"pointwise union lower");
  values[n]=I;upper[n]=U;joint[n]=U*h;patterns++;good+=I;loMean+=L;upMean+=U;jointMean+=U*h;exactLower+=bound;
 }
 const mu=eps.slice(0,3).reduce((a,b)=>a*(1-b),1),gap=eps[0]*eps[1]*eps[2],sumHigh=eps.slice(3).reduce((a,b)=>a+b,0);
 ok(Math.abs(loMean/P-mu)<1e-12&&Math.abs(upMean/P-mu-gap)<1e-12&&Math.abs(jointMean/P-(mu+gap)*sumHigh)<1e-12,"CRT mean");
 const E=bs.slice(0,3).reduce((a,b)=>a*(1+b),1),R=E*(1+bs.slice(3).reduce((a,b)=>a+b,0));
 let windows=0,positivePredictions=0;
 // Direct interval count, including nonperiod-length windows.
 for(let start of [0,1,27,179,P-71])for(let M of [23,113,997,5000,Math.floor(P/2),P+101]){
  let count=0;for(let j=0;j<M;j++)count+=values[(start+j)%P];
  let lower=M*(mu-(mu+gap)*sumHigh)-R;
  ok(count+1e-7>=lower,"interval union lower");
  windows++;positivePredictions+=lower>0;
 }
 return {A,low,high,P,eps,patterns,good,mu,gap,sumHigh,windows,positivePredictions,roundingBound:R};
}
console.log(JSON.stringify({trials:[trialAudit(30000,5),trialAudit(300000,11),trialAudit(1000000,17)],barriers:[barrierAudit(30,[7,11,13],[17,19]),barrierAudit(210,[11,13,17],[19,23])]},null,2));

// Actual run in chat ECMAScript runtime (not Node/Lean):
/*
{
  "trials": [
    {
      "X": 30000,
      "u": 5,
      "Ystar": 12000.2,
      "trials": 3001,
      "primeTests": 6002,
      "N": 29,
      "success": 29,
      "visits": 306,
      "hits": 29,
      "failVisits": 0,
      "maxLow": 6,
      "crossingCases": 810,
      "trialCrossings": 2267,
      "distinctLabels": 1932,
      "minCrossTrials": 1
    },
    {
      "X": 300000,
      "u": 11,
      "Ystar": 54545.545454545456,
      "trials": 17533,
      "primeTests": 35066,
      "N": 234,
      "success": 234,
      "visits": 1891,
      "hits": 234,
      "failVisits": 0,
      "maxLow": 60,
      "crossingCases": 963,
      "trialCrossings": 1458,
      "distinctLabels": 1445,
      "minCrossTrials": 0
    },
    {
      "X": 1000000,
      "u": 17,
      "Ystar": 117647.11764705883,
      "trials": 43635,
      "primeTests": 87270,
      "N": 715,
      "success": 715,
      "visits": 4957,
      "hits": 715,
      "failVisits": 0,
      "maxLow": 162,
      "crossingCases": 884,
      "trialCrossings": 1031,
      "distinctLabels": 1025,
      "minCrossTrials": 0
    }
  ],
  "barriers": [
    {
      "A": 30,
      "low": [
        7,
        11,
        13
      ],
      "high": [
        17,
        19
      ],
      "P": 323323,
      "eps": [
        0.2857142857142857,
        0.18181818181818182,
        0.15384615384615385,
        0.23529411764705882,
        0.21052631578947367
      ],
      "patterns": 323323,
      "good": 96525,
      "mu": 0.49450549450549447,
      "gap": 0.007992007992007992,
      "sumHigh": 0.4458204334365325,
      "windows": 30,
      "positivePredictions": 20,
      "roundingBound": 243
    },
    {
      "A": 210,
      "low": [
        11,
        13,
        17
      ],
      "high": [
        19,
        23
      ],
      "P": 1062347,
      "eps": [
        0.18181818181818182,
        0.15384615384615385,
        0.23529411764705882,
        0.21052631578947367,
        0.2608695652173913
      ],
      "patterns": 1062347,
      "good": 328185,
      "mu": 0.5294117647058822,
      "gap": 0.00658165364047717,
      "sumHigh": 0.47139588100686497,
      "windows": 30,
      "positivePredictions": 15,
      "roundingBound": 495
    }
  ]
}
*/
