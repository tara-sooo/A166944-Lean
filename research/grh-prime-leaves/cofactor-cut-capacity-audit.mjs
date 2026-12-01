// Cofactor-resolved edge capacities and macro coverage. Node >=18, no dependencies.
// Finite arithmetic checks only; no asymptotic or GRH verification.
const check=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function spf(n){const s=new Int32Array(n+1),ps=[];for(let p=2;p<=n;p++)if(!s[p]){s[p]=p;ps.push(p);if(p*p<=n)for(let j=p*p;j<=n;j+=p)s[j]||=p}return [s,ps]}
const step=q=>q%6===1?q-1:q+1;
const mod=(a,m)=>(a%m+m)%m;
function audit(X,K0,U){
 const [sp,ps]=spf(2*X+2),Y=Math.sqrt(2*X+1),L=Math.log(X),T=Math.ceil(Y*K0),hi=Math.floor(3*T/6),lo=Math.ceil(T/6);
 check(3*T<=2*X,"range");
 function largest(n){let p=0;while(n>1){p=sp[n];n/=p}return p}
 const label=b=>Math.min(sp[b-1],sp[b+1]);
 function record(b){const Q=[largest(b-1),largest(b+1)];return {Q,m:[(b-1)/Q[0],(b+1)/Q[1]],marked:Q.map(p=>p>Y)}}
 const cap={double:0,bothComposite:0,composite:0},cnt={double:0,bothComposite:0,composite:0},groups=new Map();
 let pinChecks=0,detChecks=0,rawLog=0,smallLog=0,logChecks=0,capChecks=0;
 const cover={double:0,bothComposite:0,composite:0},occupied={double:new Uint8Array(T),bothComposite:new Uint8Array(T),composite:new Uint8Array(T)};
 const max=Math.floor(2*X/6),F=new Int32Array(max+1),R=new Int32Array(max+1),lowD=new Int32Array(max+1);
 for(let i=1;i<=max;i++){const q=label(6*i);F[i]=i-step(q)/6;R[i]=q<=U?R[F[i]]:i;lowD[i]=6*(i-R[i])}
 let maxLow=0;for(let i=1;i<=hi;i++)maxLow=Math.max(maxLow,lowD[i]);
 let macroD=0,macroC=0,macroDc=0,macroCc=0,largeSourceChecks=0;
 for(let i=lo;i<=hi;i++){
  const b=6*i,q=label(b),s=6*F[i],r=record(b);
  if(b<=2*T)for(let e of [-1,1]){let n=b+e,a=n,sm=0,big=0;while(a>1){let p=sp[a];if(p<=Y)sm+=Math.log(p);else big+=Math.log(p);a/=p}
   check(Math.abs(sm+big-Math.log(n))<1e-10,"log decomposition");rawLog+=big/L;smallLog+=sm/L;logChecks++}
  if(!s)continue;
  const both=r.marked.every(Boolean),bc=both&&r.m.every(m=>m>1),cm=r.marked.some((x,j)=>x&&r.m[j]>1);
  const types=[...(both?["double"]:[]),...(bc?["bothComposite"]:[]),...(cm?["composite"]:[])];
  if(both){
   const [m,n]=r.m;check(gcd(m,n)===1&&gcd(m*n,6)===1,"cofactor coprimality");
   check(m<=3*T/Y+1&&n<=3*T/Y+1,"cofactor bound");
   const least=Math.min(m===1?Infinity:sp[m],n===1?Infinity:sp[n]);
   check(q===least,"cofactor least label");pinChecks++;
   const key=m+","+n;groups.set(key,(groups.get(key)||0)+1);
   check(6*n*r.Q[1]-6*m*r.Q[0]===12,"determinant");detChecks++;
   for(const p of ps.filter(p=>p>=5&&p<=31)){let bad=0;for(let t=0;t<p;t++)bad+=mod(r.Q[0]+6*n*t,p)===0||mod(r.Q[1]+6*m*t,p)===0;
    check(bad===(m*n%p===0?1:2),"local cofactor roots");capChecks++}
  }
  if(cm)for(let j=0;j<2;j++)if(r.marked[j]&&r.m[j]>1){
    check(q<=sp[r.m[j]],"composite mark label cap");
    check(r.m[j]%q===0||(b+(j===0?1:-1))%q===0,"mark cofactor/other pin");largeSourceChecks++}
  let length=Math.max(0,Math.min(2*T,b)-Math.max(T,s));
  for(const kind of types){cnt[kind]++;cap[kind]+=length;for(let t=Math.max(T,s);t<Math.min(2*T,b);t++)occupied[kind][t-T]=1}
  if(q>U){let end=6*R[F[i]],ell=b-end;
   if(both){macroD+=ell;macroDc++;check(ell<=step(q)+maxLow,"macro length")}
   if(cm){macroC+=ell;macroCc++;check(ell<=step(q)+maxLow,"composite macro length")}}
 }
 for(const k of Object.keys(cap)){cover[k]=occupied[k].reduce((a,b)=>a+b,0);check(cover[k]<=cap[k],"support <= multiplicity integral")}
 check(macroD<=Array.from(groups.entries()).reduce((a,[key,n])=>{let [m,r]=key.split(",").map(Number);let q=Math.min(m===1?Infinity:sp[m],r===1?Infinity:sp[r]);return a+n*(step(q)+maxLow)},0),"cofactor macro sum");
 let cleanCuts=0,cleanEdges=0,primeSide=0;
 for(let i=lo;i<=hi;i++){let b=6*i,s=6*F[i];if(!s)continue;
  let a=Math.max(T,s),z=Math.min(2*T,b);if(a>=z)continue;let r=record(b);
  for(let t=a;t<z;t++)if(!occupied.composite[t-T]){
    cleanEdges++;let primes=r.Q.map((p,j)=>p===b+(j===0?-1:1));
    check(r.marked.every((m,j)=>m===primes[j]),"clean cut mark iff prime");primeSide+=primes.filter(Boolean).length;
    check(primes.filter(Boolean).length<=1,"non-twin")}}
 for(let t=0;t<T;t++)if(!occupied.composite[t])cleanCuts++;
 return {X,T,U,Y,K:3*T/Y,cnt,cap,cover,groups:groups.size,pinChecks,detChecks,capChecks,largeSourceChecks,cleanCuts,cleanEdges,primeSide,logChecks,meanLog:rawLog/logChecks,smallLog:smallLog/logChecks,maxLow,macroD,macroC,macroDc,macroCc};
}
function harmonicAudit(N){
 const [sp,ps]=spf(N),f=new Float64Array(N+1);f[1]=1;
 for(let n=2;n<=N;n++){let p=sp[n],m=n/p;f[n]=f[m]*(m%p===0||p<5?1:1+2/p)}
 let pairs=0,w=0,wcc=0,bound=0,boundcc=0;
 for(let m=1;m<=N;m++)if(gcd(m,6)===1)for(let n=1;n<=N;n++)if(gcd(n,6)===1&&gcd(m,n)===1&&(m!==1||n!==1)){
  let q=Math.min(m===1?Infinity:sp[m],n===1?Infinity:sp[n]);w+=step(q)*f[m]*f[n]/(m*n);if(m>1&&n>1)wcc+=step(q)*f[m]*f[n]/(m*n);pairs++}
 for(const q of ps.filter(p=>p>=5)){
  let a=0,b=0;for(let n=1;n<=N;n++)if(n===1||sp[n]>=q){b+=f[n]/n;if(n<=N/q)a+=f[n]/n}
  const term=2*(q+1)/q*f[q]*a;bound+=term*b;boundcc+=term*(b-1)}
 check(w<=bound+1e-9&&wcc<=boundcc+1e-9,"harmonic majorant");
 return {N,pairs,w,wcc,bound,boundcc};
}
console.log(JSON.stringify({edge:[audit(300000,20,7),audit(1000000,50,11),audit(3000000,80,13)],harmonic:[harmonicAudit(100),harmonicAudit(300),harmonicAudit(900)]},null,2));

// Actual run in chat ECMAScript runtime (not Node/Lean):
/*
{
  "edge": [
    {
      "X": 300000,
      "T": 15492,
      "U": 7,
      "Y": 774.5973147384387,
      "K": 60.000207999292805,
      "cnt": {
        "double": 1450,
        "bothComposite": 495,
        "composite": 2716
      },
      "cap": {
        "double": 6444,
        "bothComposite": 1458,
        "composite": 12060
      },
      "cover": {
        "double": 5670,
        "bothComposite": 1422,
        "composite": 9690
      },
      "groups": 188,
      "pinChecks": 1450,
      "detChecks": 1450,
      "capChecks": 13050,
      "largeSourceChecks": 3211,
      "cleanCuts": 5802,
      "cleanEdges": 12828,
      "primeSide": 9456,
      "logChecks": 5166,
      "meanLog": 0.4088294784237046,
      "smallLog": 0.38681957030581643,
      "maxLow": 24,
      "macroD": 14376,
      "macroC": 23538,
      "macroDc": 578,
      "macroCc": 966
    },
    {
      "X": 1000000,
      "T": 70711,
      "U": 11,
      "Y": 1414.2139159264414,
      "K": 150.00064531328925,
      "cnt": {
        "double": 8072,
        "bothComposite": 3443,
        "composite": 14513
      },
      "cap": {
        "double": 54385,
        "bothComposite": 15318,
        "composite": 90407
      },
      "cover": {
        "double": 40825,
        "bothComposite": 14292,
        "composite": 56659
      },
      "groups": 1010,
      "pinChecks": 8072,
      "detChecks": 8072,
      "capChecks": 72648,
      "largeSourceChecks": 17956,
      "cleanCuts": 14052,
      "cleanEdges": 42066,
      "primeSide": 32718,
      "logChecks": 23570,
      "meanLog": 0.44159047289534037,
      "smallLog": 0.3946193801480295,
      "maxLow": 60,
      "macroD": 126810,
      "macroC": 182838,
      "macroDc": 2815,
      "macroCc": 4251
    },
    {
      "X": 3000000,
      "T": 195960,
      "U": 13,
      "Y": 2449.489946907315,
      "K": 240.00098499781456,
      "cnt": {
        "double": 22761,
        "bothComposite": 10267,
        "composite": 41715
      },
      "cap": {
        "double": 195648,
        "bothComposite": 51576,
        "composite": 316950
      },
      "cover": {
        "double": 131850,
        "bothComposite": 47328,
        "composite": 170154
      },
      "groups": 2493,
      "pinChecks": 22761,
      "detChecks": 22761,
      "capChecks": 204849,
      "largeSourceChecks": 51982,
      "cleanCuts": 25806,
      "cleanEdges": 94056,
      "primeSide": 73482,
      "logChecks": 65322,
      "meanLog": 0.4398219995150765,
      "smallLog": 0.40313464701089274,
      "maxLow": 90,
      "macroD": 451368,
      "macroC": 644892,
      "macroDc": 6887,
      "macroCc": 10301
    }
  ],
  "harmonic": [
    {
      "N": 100,
      "pairs": 978,
      "w": 69.22398969430769,
      "wcc": 15.88837439600229,
      "bound": 78.89275142829801,
      "boundcc": 22.968711982365097
    },
    {
      "N": 300,
      "pairs": 9116,
      "w": 169.28260847013527,
      "wcc": 37.57130268722948,
      "bound": 184.13071137668481,
      "boundcc": 48.910232758601424
    },
    {
      "N": 900,
      "pairs": 82070,
      "w": 401.3031671688739,
      "wcc": 79.91053096759454,
      "bound": 422.4510210020525,
      "boundcc": 96.6388442959521
    }
  ]
}
*/
