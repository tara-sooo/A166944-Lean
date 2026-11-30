// Reproducible finite audit of the clock-reset forest. Node.js >=18, no packages.
function audit(X, z, U, qlo, qhi, K) {
  const N=2*X+2, sp=new Int32Array(N+1);
  for(let p=2;p<=N;p++) if(!sp[p]) {
    sp[p]=p;
    if(p*p<=N) for(let j=p*p;j<=N;j+=p) if(!sp[j])sp[j]=p;
  }
  const isPrime=n=>n>=2&&sp[n]===n;
  const lp=b=>Math.min(sp[b-1],sp[b+1]);
  const d=q=>q%6===1?q-1:q+1;
  const P=Array.from({length:U-1},(_,i)=>i+2).filter(isPrime).reduce((a,b)=>a*b,1);
  const max=Math.floor(2*X/6);
  const lab=new Int32Array(max+1), dest=new Int32Array(max+1);
  for(let i=1;i<=max;i++){let b=6*i,q=lp(b);lab[i]=q;dest[i]=(b-d(q))/6;if(dest[i]<0||dest[i]>=i)throw Error("bad edge");}
  let lowEnd=new Int32Array(P/6), lowDist=new Int32Array(P/6);
  for(let i=1;i<P/6;i++){
    const b=6*i,q=lp(b);
    lowEnd[i]=q<=U?lowEnd[(b-d(q))/6]:b;
    lowDist[i]=b-lowEnd[i];
  }
  const compress=b=>b-lowDist[(b%P)/6];
  const direct=b=>{while(b>0&&lp(b)<=U)b-=d(lp(b));return b;};
  let compressionChecks=0;
  for(let i=Math.ceil(X/6);i<=max;i++){
    const b=6*i;
    if(compress(b)!==direct(b))throw Error("compression mismatch");
    compressionChecks++;
  }
  const rough=(n,q)=>{while(n>1){let r=sp[n];if(r>=7&&r<=z&&r!==q)return false;while(n%r===0)n/=r;}return true;};
  const tags=[];
  for(let b=Math.ceil(1.5*X/6)*6;b<=2*X;b+=6){
    if(b%30!==12||!isPrime(b-1))continue;
    const q=lp(b);
    if(q<qlo||q>qhi|| (b+1)%q!==0)continue;
    if(![-2,-1,0,1,2].every(j=>rough(b+j,q)))continue;
    tags.push(b);
  }
  const thresholds=[Math.floor(U**1.2),Math.floor(U**1.4)], survival=thresholds.map(()=>Array(K+1).fill(0)), firstLabels={};
  let wordChecks=0, forcedPinChecks=0, fullWords=0;
  for(const B of tags){
    let b=B, labels=[], shifts=[], pins=[];
    const first=lp(B);
    for(let k=0;k<=K;k++){
      if(b<=0)break;
      let q=lp(b);
      if(q<=U)throw Error("not high");
      labels.push(q);shifts.push(B-b);
      let pin=(b+1)%q===0?1:-1;
      if((b+pin)%q!==0)throw Error("missing pin");
      pins.push(pin);forcedPinChecks++;
      if(k===K)break;
      let s=b-d(q);
      if(s<=0){b=0;break;}
      b=compress(s);
    }
    let b2=B;
    for(let i=0;i<labels.length;i++){
      if(B-shifts[i]!==b2||lp(b2)!==labels[i]||(b2+pins[i])%labels[i]!==0)throw Error("word mismatch");
      if(i+1<labels.length)b2=direct(b2-d(labels[i]));
      wordChecks++;
    }
    if(labels.length===K+1)fullWords++;
    if(labels.length>1)firstLabels[labels[1]]=(firstLabels[labels[1]]||0)+1;
    for(let t=0;t<thresholds.length;t++){survival[t][0]++;for(let k=1;k<=K;k++)if(labels.length>k&&labels.slice(1,k+1).every(q=>q>thresholds[t]))survival[t][k]++;}
  }
  // Tagged forest, no twin-to-zero edges. Cut indices are lattice units.
  const mass=new Float64Array(max+1), incomingPairs=new Float64Array(max+1), merge=new Float64Array(max+1);
  for(const B of tags)mass[B/6]++;
  const rootAt=new Float64Array(max+1), jDiff=new Float64Array(max+2), wDiff=new Float64Array(max+2), eDiff=new Float64Array(max+2);
  const pair=m=>m*(m-1);
  for(let i=max;i>=1;i--){
    const m=mass[i],v=dest[i];
    merge[i]=pair(m)-incomingPairs[i];
    if(merge[i]<0)throw Error("negative first merge");
    if(v===0){rootAt[i]=m;continue;}
    mass[v]+=m;incomingPairs[v]+=pair(m);
    jDiff[v+1]++;jDiff[i+1]--;
    wDiff[v+1]+=m;wDiff[i+1]-=m;
    eDiff[v+1]+=pair(m);eDiff[i+1]-=pair(m);
  }
  let aboveRoot=0, aboveRootPairs=0, aboveMerge=0;
  const rootSuffix=new Float64Array(max+2), rootPairSuffix=new Float64Array(max+2), mergeSuffix=new Float64Array(max+2);
  for(let i=max;i>=1;i--){aboveRoot+=rootAt[i];aboveRootPairs+=pair(rootAt[i]);aboveMerge+=merge[i];rootSuffix[i]=aboveRoot;rootPairSuffix[i]=aboveRootPairs;mergeSuffix[i]=aboveMerge;}
  let j=0,w=0,e=0,cutChecks=0,sumJ=0,maxJ=0,maxMassEnergy=0,maxRootMass=0,cutMin=Math.ceil(X/6),cutMax=Math.floor(1.25*X/6);
  for(let i=1;i<=max;i++){
    j+=jDiff[i];w+=wDiff[i];e+=eDiff[i];
    if(i<cutMin||i>cutMax)continue;
    if(w+rootSuffix[i]!==tags.length)throw Error("tag flux mismatch");
    if(e+rootPairSuffix[i]!==mergeSuffix[i])throw Error("first-merge energy mismatch");
    if(j>0&&w*w>j*(e+w)+1e-6)throw Error("Cauchy violation");
    cutChecks++;sumJ+=j;maxJ=Math.max(maxJ,j);maxMassEnergy=Math.max(maxMassEnergy,e);maxRootMass=Math.max(maxRootMass,rootSuffix[i]);
  }
  // check fresh-label low-run reduction for all possible residue starts (not just seeds)
  return {X,z,U,P,qlo,qhi,K,tags:tags.length,compressionChecks,wordChecks,forcedPinChecks,fullWords,thresholds,survival,firstLabelDistinct:Object.keys(firstLabels).length,cutChecks,meanCrossingEdges:sumJ/cutChecks,maxCrossingEdges:maxJ,maxOrderedPairEnergy:maxMassEnergy,maxTagMassInRootsAboveCut:maxRootMass};
}
const configs=[[300000,43,7,29,43,5],[1000000,61,11,41,61,5],[3000000,97,13,61,97,5]];
const results=configs.map(a=>audit(...a));
console.log(JSON.stringify(results,null,2));

function denseCutAudit(X) {
 const max=Math.floor((X+12000)/6), sp=new Int32Array(6*max+2);
 for(let p=2;p<sp.length;p++)if(!sp[p]){sp[p]=p;if(p*p<sp.length)for(let j=p*p;j<sp.length;j+=p)if(!sp[j])sp[j]=p;}
 const first=Math.ceil(X/6), F=new Int32Array(max+1);
 for(let i=1;i<=max;i++){let q=Math.min(sp[6*i-1],sp[6*i+1]);F[i]=i-(q%6===1?q-1:q+1)/6;}
 const m=new Float64Array(max+1), root=new Float64Array(max+1);
 for(let i=first;i<=max;i++)m[i]=1;
 for(let i=max;i>=1;i--){if(F[i])m[F[i]]+=m[i];else root[i]=m[i];}
 const result=[];
 for(const t of [first,first+10,first+50,first+100,first+200,first+500,first+1000]){
  if(t>max)continue;
  const naive=new Map(),naiveRoot=new Map();
  for(let seed=t;seed<=max;seed++){
    let i=seed;
    while(i>=t && F[i] && F[i]>=t)i=F[i];
    const map=F[i]===0?naiveRoot:naive;
    map.set(i,(map.get(i)||0)+1);
  }
  let W=0,E=0,R=0,RE=0,J=0;
  for(let i=t;i<=max;i++){
    if(!F[i]){if(root[i]!== (naiveRoot.get(i)||0))throw Error("dense naive root mismatch");R+=root[i];RE+=root[i]*(root[i]-1);}
    else if(F[i]<t){if(m[i]!== (naive.get(i)||0))throw Error("dense naive edge mismatch");W+=m[i];E+=m[i]*(m[i]-1);J++;}
  }
  if(W+R!==max-t+1)throw Error("dense conservation");
  result.push({cut:6*t,tags:max-t+1,edgeCount:J,crossingMass:W,crossingOrderedPairs:E,rootMass:R,rootOrderedPairs:RE});
 }
 return result;
}
console.log(JSON.stringify({denseIndependent:denseCutAudit(1000000)},null,2));

// Observed in chat ECMAScript runtime (not a Node process):
/*
[
  {
    "X": 300000,
    "z": 43,
    "U": 7,
    "P": 210,
    "qlo": 29,
    "qhi": 43,
    "K": 5,
    "tags": 6,
    "compressionChecks": 50001,
    "wordChecks": 36,
    "forcedPinChecks": 36,
    "fullWords": 6,
    "thresholds": [
      10,
      15
    ],
    "survival": [
      [
        6,
        6,
        6,
        6,
        6,
        6
      ],
      [
        6,
        5,
        3,
        3,
        1,
        0
      ]
    ],
    "firstLabelDistinct": 6,
    "cutChecks": 12501,
    "meanCrossingEdges": 4.772498200143988,
    "maxCrossingEdges": 12,
    "maxOrderedPairEnergy": 0,
    "maxTagMassInRootsAboveCut": 6
  },
  {
    "X": 1000000,
    "z": 61,
    "U": 11,
    "P": 2310,
    "qlo": 41,
    "qhi": 61,
    "K": 5,
    "tags": 14,
    "compressionChecks": 166667,
    "wordChecks": 72,
    "forcedPinChecks": 72,
    "fullWords": 9,
    "thresholds": [
      17,
      28
    ],
    "survival": [
      [
        14,
        9,
        5,
        3,
        2,
        2
      ],
      [
        14,
        6,
        2,
        2,
        2,
        1
      ]
    ],
    "firstLabelDistinct": 10,
    "cutChecks": 41667,
    "meanCrossingEdges": 6.202798377612979,
    "maxCrossingEdges": 15,
    "maxOrderedPairEnergy": 0,
    "maxTagMassInRootsAboveCut": 14
  },
  {
    "X": 3000000,
    "z": 97,
    "U": 13,
    "P": 30030,
    "qlo": 61,
    "qhi": 97,
    "K": 5,
    "tags": 25,
    "compressionChecks": 500001,
    "wordChecks": 130,
    "forcedPinChecks": 130,
    "fullWords": 18,
    "thresholds": [
      21,
      36
    ],
    "survival": [
      [
        25,
        22,
        13,
        11,
        7,
        4
      ],
      [
        25,
        15,
        5,
        3,
        1,
        0
      ]
    ],
    "firstLabelDistinct": 20,
    "cutChecks": 125001,
    "meanCrossingEdges": 8.379908960728315,
    "maxCrossingEdges": 20,
    "maxOrderedPairEnergy": 0,
    "maxTagMassInRootsAboveCut": 25
  }
]
{
  "denseIndependent": [
    {
      "cut": 1000002,
      "tags": 2000,
      "edgeCount": 9,
      "crossingMass": 49,
      "crossingOrderedPairs": 1144,
      "rootMass": 1951,
      "rootOrderedPairs": 336364
    },
    {
      "cut": 1000062,
      "tags": 1990,
      "edgeCount": 7,
      "crossingMass": 59,
      "crossingOrderedPairs": 1372,
      "rootMass": 1931,
      "rootOrderedPairs": 335984
    },
    {
      "cut": 1000302,
      "tags": 1950,
      "edgeCount": 7,
      "crossingMass": 25,
      "crossingOrderedPairs": 180,
      "rootMass": 1925,
      "rootOrderedPairs": 335970
    },
    {
      "cut": 1000602,
      "tags": 1900,
      "edgeCount": 3,
      "crossingMass": 5,
      "crossingOrderedPairs": 4,
      "rootMass": 1895,
      "rootOrderedPairs": 335212
    },
    {
      "cut": 1001202,
      "tags": 1800,
      "edgeCount": 7,
      "crossingMass": 31,
      "crossingOrderedPairs": 218,
      "rootMass": 1769,
      "rootOrderedPairs": 331222
    },
    {
      "cut": 1003002,
      "tags": 1500,
      "edgeCount": 6,
      "crossingMass": 143,
      "crossingOrderedPairs": 5590,
      "rootMass": 1357,
      "rootOrderedPairs": 290848
    },
    {
      "cut": 1006002,
      "tags": 1000,
      "edgeCount": 5,
      "crossingMass": 52,
      "crossingOrderedPairs": 740,
      "rootMass": 948,
      "rootOrderedPairs": 261276
    }
  ]
}
*/
