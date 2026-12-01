// Growing-record CRT, local cofactor switching and signed transport audit.
// Node >=18, no dependencies; finite arithmetic/inequality checks, not an asymptotic test.
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const mod=(a,n)=>(a%n+n)%n;
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
function inverse(a,n){let [r,s,t,u]=[n,mod(a,n),0n,1n];while(s){let k=r/s;[r,s]=[s,r-k*s];[t,u]=[u,t-k*u]}assert(r===1n,"nonunit");return mod(t,n)}
function crt(a,n,b,q){return a+n*mod((b-a)*inverse(n,q),q)}
function sieve(n){let sp=new Int32Array(n+1),ps=[];for(let p=2;p<=n;p++)if(!sp[p]){ps.push(p);if(p*p<=n)for(let j=p*p;j<=n;j+=p)if(!sp[j])sp[j]=p}return ps}
const ps=sieve(3000000);
function isPrime(n){if(n<2n)return false;for(const p of ps){const q=BigInt(p);if(q*q>n)return true;if(n%q===0n)return false}throw Error("prime trial bound")}
function factor(n){let a=[];for(const p of ps){const q=BigInt(p);if(q*q>n)break;while(n%q===0n){a.push(q);n/=q}}if(n>1n){assert(isPrime(n),"unfactored");a.push(n)}return a}
function least(b){const a=factor(b-1n),c=factor(b+1n);return a[0]<c[0]?a[0]:c[0]}
const d=q=>q%6n===1n?q-1n:q+1n;
function stop(b,v){while(b>0n){let p=ps.find(p=>p>=5&&p<=v&&(b-1n)%BigInt(p)===0n||p>=5&&p<=v&&(b+1n)%BigInt(p)===0n);if(p===undefined)return b;b-=d(BigInt(p))}return b}
function symbolic(){
 const P=210n, a=mod(5743065249732n,P), q1=211n,q2=265861n;
 assert(isPrime(q1)&&isPrime(q2),"prime pins");
 let K=P*q1*q2,q3=K+1n;
 while(!isPrime(q3)){q3+=K;assert(q3<9000000000000n,"q3 search bound")}
 const qs=[q1,q2,q3],D=[a+P-stop(a+P-6n,7)];
 let B=a,M=P;
 for(const q of qs){assert(q%M===1n,"nested prime class");assert(q>D.at(-1)+4n,"separation");B=crt(B,M,mod(D.at(-1)-1n,q),q);M*=q;D.push(D.at(-1)+q-1n)}
 let pins=0,unit=0,low=0;
 for(let i=0;i<D.length;i++){
  let s=B-D[i];assert(mod(s,P)===mod(B-D[0],P),"phase preserved");
  for(const p of [2n,3n,5n,7n]){assert((s-1n)%p!==0n&&(s+1n)%p!==0n,"low rough");low+=2}
  for(let j=0;j<qs.length;j++)for(const e of [-1n,1n]){
   const divisible=mod(s+e,qs[j])===0n;
   assert(divisible===(i===j&&e===1n),"exact nested pin pattern");pins++;unit+=!divisible;
  }
 }
 for(const q of qs)for(let j=-2n;j<=2n;j++){assert(mod(B+j,q)!==0n,"initial unit");unit++}
 return {q:qs.map(String),modulus:String(M),phase:String(B),displacements:D.map(String),pins,unit,low};
}
function local(){
 // Test exact one-prime and two-prime conditional density comparison in
 // free p-variable B=mp+h. Small forbidden sets include B-1 and may
 // already contain B=h (the tested n=B-h is then a sifted form).
 let checks=0,collisions=0,dividing=0,empty=0,good=0;
 for(const r of ps.filter(p=>p>=17&&p<=109))for(let h=5;h<=40;h++)for(const m of [1,2,3,5,7,r,r*2,r+1]){
  const offs=[-2,-1,0,1,2,-7,-13,-19];
  for(const include of [false,true]){
   const veto=new Set(offs.map(j=>mod(-j,r)));if(include)veto.add(mod(h,r));
   const nu=veto.size;if(nu>=r/2)continue;
   let actual=0;for(let p=0;p<r;p++)actual+=p!==0&&!veto.has(mod(m*p+h,r));
   let old=1-nu/r,ratio=(actual/r)/old;
   if(m%r!==0){let collide=veto.has(mod(h,r));let expected=r-nu-(collide?0:1);
    assert(actual===expected,"unit affine map");
    assert(ratio<=(1-1/r)*(collide?1/(1-1/r):1)+1e-12,"collision ratio");
    collisions+=collide;good+=!collide;
   }else{
    assert(actual===(veto.has(mod(h,r))?0:r-1),"nonunit affine map");
    assert(ratio<=(1-1/r)/(1-nu/r)+1e-12,"cofactor divisor cost");dividing++;empty+=actual===0;
   }
   checks++;
  }
 }
 // When n has fixed gcd g with the squarefree phase modulus K,
 // the prime variable is in one reduced residue class mod K/g
 // if gcd(m,K)=g. Count exact CRT solutions.
 let gcdChecks=0;
 const K=210;
 for(let n=1;n<K;n+=2)for(let m=1;m<=K;m++){
  let g=Number(gcd(BigInt(n),BigInt(K)));
  if(Number(gcd(BigInt(m),BigInt(K)))!==g)continue;
  let hits=[];for(let p=0;p<K;p++)if(Number(gcd(BigInt(p),BigInt(K)))===1&&m*p%K===n)hits.push(p);
  let fixed=mod(BigInt(n/g)*inverse(BigInt(m/g),BigInt(K/g)),BigInt(K/g));
  assert(hits.length>0&&hits.every(p=>BigInt(p) % BigInt(K/g)===fixed),"reduced cofactor phase");
  assert(hits.length===Array.from({length:g},(_,j)=>j).filter(j=>Number(gcd(BigInt(j),BigInt(g)))===1).length,"lift multiplicity");
  gcdChecks++;
 }
 return {checks,collisions,good,dividing,empty,gcdChecks};
}
function actual(){
 const B=5743065249732n,X=3190591805406n,Y=Math.sqrt(Number(2n*X+1n));
 const q=[211n,265861n],S=[stop(B-6n,7)];
 assert(least(B)===7n&&isPrime(B-1n),"true seed");
 for(const p of ps.filter(p=>p>=7&&p<=19))for(let j=-2n;j<=2n;j++){
   assert((B+j)%BigInt(p)!==0n||(p===7&&j===1n),"seed roughness");
 }
 for(const r of q){assert(least(S.at(-1))===r,"actual least label");S.push(S.at(-1)-d(r))}
 const factors=S.map(s=>[-1n,1n].map(e=>factor(s+e)));
 const markers=factors.map(pair=>pair.map(a=>a.filter(p=>Number(p)>Y)));
 const used=new Set();let marks=0;
 for(const pair of markers)for(const side of pair)for(const p of side){assert(!used.has(String(p)),"large prime repeated in distinct short offsets");used.add(String(p));marks++}
 const H=markers.map(pair=>pair.map(a=>a.reduce((s,p)=>s+Math.log(Number(p))/Math.log(Number(X)),0)));
 const signed=H.slice(0,-1).map((h,i)=>h.map((v,j)=>v-H[i+1][j]));
 for(let j=0;j<2;j++)assert(Math.abs(signed.reduce((s,d)=>s+d[j],0)-(H[0][j]-H.at(-1)[j]))<1e-12,"signed transport telescopes");
 let gross=H.slice(0,-1).reduce((s,h)=>s+h[0]+h[1],0);
 return {B:String(B),X:String(X),vertices:S.map(String),leastLabels:q.map(String),factors:factors.map(pair=>pair.map(a=>a.map(String))),markers:markers.map(pair=>pair.map(a=>a.map(String))),marks,H,signed,grossDeparture:gross};
}
function cutAudit(X){
 const N=2*X+2,sp=new Int32Array(N+1);for(let p=2;p<=N;p++)if(!sp[p]){sp[p]=p;if(p*p<=N)for(let j=p*p;j<=N;j+=p)if(!sp[j])sp[j]=p}
 const Y=Math.sqrt(2*X+1),L=Math.log(X),label=b=>Math.min(sp[b-1],sp[b+1]);
 const largest=n=>{let p=0;while(n>1){p=sp[n];n/=p}return p};
 const H=b=>[-1,1].map(e=>{let p=largest(b+e);return p>Y?Math.log(p)/L:0});
 let edgeChecks=0,sideChecks=0,maxH=0,seedChecks=0,failed=0,crossings=0,positiveLoss=0;
 for(let b=Math.ceil((Y+1)/6)*6;b<=3*Y;b+=6){
  let q=label(b),s=b-Number(d(BigInt(q)));if(s<=0||!(b>Y+1&&s<=2*(Y+1)))continue;
  assert(b<3*Y,"crossing height");let h=H(b);
  for(let j=0;j<2;j++){assert((h[j]>0)===(sp[b+2*j-1]===b+2*j-1),"low cut large factor iff prime");sideChecks++}
  assert(!(h[0]>0&&h[1]>0),"non-twin crossing has at most one prime side");
  maxH=Math.max(maxH,h[0]+h[1]);edgeChecks++;
 }
 const cut=1.5*(Y+1);
 for(let B=Math.ceil(1.5*X/6)*6;B<=2*X;B+=6){
  // all-lattice finite stress test, not the analytic prime population
  if(B%30!==12||B%7!==6||sp[B-1]!==B-1)continue;
  let b=B-6;while(b>0&&label(b)<=7)b-=Number(d(BigInt(label(b))));
  if(b===0)continue;
  let start=H(b).reduce((a,v)=>a+v,0),cross=null;
  while(b>0){let q=label(b),next=b-Number(d(BigInt(q)));
    if(next===0){if(q<=Y)failed++;assert(q>Y||cross!==null,"failed seed must cross");break}
    if(b>cut&&next<=cut){cross=b;crossings++}
    b=next;
  }
  if(cross!==null){let end=H(cross).reduce((a,v)=>a+v,0);if(start-end>0)positiveLoss++;assert(end<=Math.log(3*Y)/L+1e-12,"cut cap")}
  seedChecks++;
 }
 return {X,Y,edgeChecks,sideChecks,maxH,seedChecks,failed,crossings,positiveLoss};
}
console.log(JSON.stringify({symbolic:symbolic(),local:local(),actual:actual(),cuts:[cutAudit(30000),cutAudit(300000),cutAudit(1000000)]},null,2));

// Executed in chat ECMAScript runtime (not Node/Lean):
/*
{
  "symbolic": {
    "q": [
      "211",
      "265861",
      "11780300911"
    ],
    "modulus": "138775489541927129010",
    "phase": "71370251776200233352",
    "displacements": [
      "24",
      "234",
      "266094",
      "11780567004"
    ],
    "pins": 24,
    "unit": 36,
    "low": 32
  },
  "local": {
    "checks": 13248,
    "collisions": 5670,
    "good": 4266,
    "dividing": 3312,
    "empty": 1890,
    "gcdChecks": 3145
  },
  "actual": {
    "B": "5743065249732",
    "X": "3190591805406",
    "vertices": [
      "5743065249708",
      "5743065249498",
      "5743064983638"
    ],
    "leastLabels": [
      "211",
      "265861"
    ],
    "factors": [
      [
        [
          "7817",
          "734689171"
        ],
        [
          "211",
          "389",
          "69969971"
        ]
      ],
      [
        [
          "1687319",
          "3403663"
        ],
        [
          "265861",
          "21601759"
        ]
      ],
      [
        [
          "5743064983637"
        ],
        [
          "239",
          "20663",
          "1162927"
        ]
      ]
    ],
    "markers": [
      [
        [
          "734689171"
        ],
        [
          "69969971"
        ]
      ],
      [
        [
          "3403663"
        ],
        [
          "21601759"
        ]
      ],
      [
        [
          "5743064983637"
        ],
        []
      ]
    ],
    "marks": 5,
    "H": [
      [
        0.7090686927711448,
        0.6273986303863471
      ],
      [
        0.5223939390774629,
        0.5865774664978588
      ],
      [
        1.0204154761329869,
        0
      ]
    ],
    "signed": [
      [
        0.18667475369368192,
        0.04082116388848833
      ],
      [
        -0.498021537055524,
        0.5865774664978588
      ]
    ],
    "grossDeparture": 2.4454387287328134
  },
  "cuts": [
    {
      "X": 30000,
      "Y": 244.95101551126504,
      "edgeChecks": 35,
      "sideChecks": 70,
      "maxH": 0.601074069478485,
      "seedChecks": 29,
      "failed": 0,
      "crossings": 0,
      "positiveLoss": 0
    },
    {
      "X": 300000,
      "Y": 774.5973147384387,
      "edgeChecks": 110,
      "sideChecks": 220,
      "maxH": 0.5826366274032568,
      "seedChecks": 234,
      "failed": 0,
      "crossings": 0,
      "positiveLoss": 0
    },
    {
      "X": 1000000,
      "Y": 1414.2139159264414,
      "edgeChecks": 204,
      "sideChecks": 408,
      "maxH": 0.5754765559659754,
      "seedChecks": 715,
      "failed": 0,
      "crossings": 0,
      "positiveLoss": 0
    }
  ]
}
*/
