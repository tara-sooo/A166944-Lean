// Prime-ordered transfer, record-word CRT, and true tagged-path audit. Node >=18, no dependencies.
const assert=(b,msg)=>{if(!b)throw Error(msg)};
const mod=(a,m)=>(a%m+m)%m;
const step=q=>q%6===1?q-1:q+1;
function primes(n){const ps=[];for(let p=2;p<=n;p++)if(!ps.some(q=>q*q<=p&&p%q===0))ps.push(p);return ps}
function buildStages(V){
  const qs=primes(V).filter(p=>p>=5);
  let P=6, arr=new Int32Array(1);
  const stages=[{q:3,P,arr}];
  for(const q of qs){
    P*=q;
    const a=new Int32Array(P/6);
    const allowed=qs.filter(p=>p<=q);
    for(let i=1;i<a.length;i++){
      const b=6*i,p=allowed.find(p=>b%p===1||b%p===p-1);
      if(p===undefined){a[i]=b;continue}
      const s=b-step(p);
      assert(s>=0&&s<b&&s%6===0,"canonical descent");
      a[i]=a[s/6];
    }
    stages.push({q,P,arr:a});
  }
  return stages
}
function R(b,{P,arr}){const s=mod(b,P);return b-s+arr[s/6]}
function word(b,stages){
  let w=0,cur=b;
  for(let j=1;j<stages.length;j++){
    const next=R(b,stages[j]);
    if(next!==cur)w|=1<<(j-1);
    cur=next;
  }
  return w
}
function crtAudit(V){
  const stages=buildStages(V), qs=stages.slice(1).map(s=>s.q), P=stages.at(-1).P;
  const words=new Int32Array(1<<qs.length), actualWords=new Int32Array(words.length);
  let uniformChecks=0,restrictedChecks=0,restricted=0,nonempty=0,collisions=0,plateaus=0,operatorChecks=0,maxFiber=0;
  const valid=(b,q)=>q===5?b%5===2:q===7?b%7===6:![-2,-1,0,1,2].some(j=>mod(b+j,q)===0);
  for(let j=1;j<stages.length;j++){
    const old=stages[j-1],now=stages[j],q=now.q;
    const fiber=new Int32Array(now.P/6);
    for(let b=0;b<old.P;b+=6){
      let active=0,good=0,goodActive=0;
      const D=b-R(b-6,old);
      const allowedLower=qs.filter(p=>p<q).every(p=>valid(b,p));
      for(let l=0;l<q;l++){
        const B=b+l*old.P, s=B-6, a=R(s,old), z=R(s,now);
        const moved=Number(a!==z);
        assert(z===R(a,now),"composition");
        assert(moved===Number(mod(a-1,q)===0||mod(a+1,q)===0),"activation pin");
        active+=moved;uniformChecks++;
        if(valid(B,q)){good++;goodActive+=moved}
        if(a===s)fiber[mod(z,now.P)/6]++;
      }
      assert(active===2,"two active lifts");
      if(q>7&&allowedLower){
        const c=[D-1,D+1].filter(x=>[-2,-1,0,1,2].includes(mod(x,q))||[-2,-1,0,1,2].map(y=>mod(y,q)).includes(mod(x,q))).length;
        assert(good===q-5&&goodActive===2-c,"restricted hazard");
        restrictedChecks++;collisions+=c;
      }
    }
    // Exact unweighted norm^2 of pushforward is the largest column-fiber size;
    // weighted Cauchy gives contraction against its pushed-forward baseline.
    const byDest=new Map();
    for(let a=0;a<now.P;a+=6)if(R(a,old)===a){
      const z=R(a,now),v=byDest.get(z)||[0,0,0];
      const x=(a/6%11)-5, w=1+a/6%3;
      v[0]+=x;v[1]+=w;v[2]+=x*x/w;
      byDest.set(z,v);
    }
    for(const [z,[sx,sw,se]] of byDest){assert(sx*sx/sw<=se+1e-9,"weighted contraction");operatorChecks++}
    const counts=new Map();for(let a=0;a<now.P;a+=6)if(R(a,old)===a){const z=R(a,now);counts.set(z,(counts.get(z)||0)+1)}
    for(const n of counts.values())maxFiber=Math.max(maxFiber,n);
  }
  for(let B=0;B<P;B+=6){
    const w=word(B-6,stages);words[w]++;
    if(qs.every(q=>valid(B,q))){actualWords[w]++;restricted++}
  }
  for(let w=0;w<words.length;w++){
    let exact=1;for(let i=0;i<qs.length;i++)exact*=w&(1<<i)?2:qs[i]-2;
    assert(words[w]===exact,"joint independent word counts");
    nonempty+=actualWords[w]>0;
  }
  return {V,P,latticePhases:P/6,uniformChecks,wordPatterns:words.length,restricted,restrictedChecks,restrictedCollisionPins:collisions,restrictedNonemptyWords:nonempty,operatorChecks,maxFiber}
}
function actualAudit(X,z,V){
  const stages=buildStages(V), qs=stages.slice(1).map(s=>s.q), N=2*X+2, sp=new Int32Array(N+1);
  for(let p=2;p<=N;p++)if(!sp[p]){sp[p]=p;if(p*p<=N)for(let j=p*p;j<=N;j+=p)if(!sp[j])sp[j]=p}
  const label=b=>Math.min(sp[b-1],sp[b+1]), f=b=>b-step(label(b));
  const root=new Int32Array(Math.floor(2*X/6)+1);
  for(let i=1;i<root.length;i++){const b=6*i,s=f(b);root[i]=s===0?b:root[s/6]}
  const rough=n=>{while(n>1){const p=sp[n];if(p>=7&&p<=z&&p!==7)return false;while(n%p===0)n/=p}return true};
  let tags=0,records=0,stageChecks=0,chronologicalChecks=0,rootGateChecks=0,largeRoot=0,maxSpan=0,largestRecord=0;
  let survival=Array(qs.length).fill(0);const cut=Math.sqrt(2*X+1);
  for(let B=Math.ceil(1.5*X/6)*6;B<=2*X;B+=6){
    if(B%30!==12||B%7!==6||sp[B-1]!==B-1||![-2,-1,0,1,2].every(j=>rough(B+j)))continue;
    tags++;assert(label(B)===7,"fixed initial pin");
    const S=f(B);let b=S, max=0, rec=[],path=[S];
    while(b>0){const q=label(b);if(q>max){rec.push(q);max=q}b=f(b);path.push(b);chronologicalChecks++}
    const w=word(S,stages);
    let expected=0;for(let i=0;i<qs.length;i++)if(rec.includes(qs[i]))expected|=1<<i;
    assert(w===expected,"sweep vs chronological record");
    for(let j=1;j<stages.length;j++){
      let t=S;while(t>0&&label(t)<=stages[j].q)t=f(t);
      assert(t===R(S,stages[j]),"actual truncation");
      stageChecks++;if(w&(1<<(j-1)))records++;
      if(t===R(S,stages.at(-1)))survival[j-1]++;
    }
    maxSpan=Math.max(maxSpan,S-R(S,stages.at(-1)));
    largestRecord=Math.max(largestRecord,max);
    const r=root[S/6],flag=rec.some(q=>q>cut);
    assert(flag===(label(r)>cut),"large record iff large twin root");
    rootGateChecks++;largeRoot+=flag;
  }
  return {X,z,V,tags,records,stageChecks,chronologicalChecks,rootGateChecks,largeRoot,maxSpan,largestRecord,survival}
}
console.log(JSON.stringify({crt:[crtAudit(13),crtAudit(17),crtAudit(19)],actual:[actualAudit(300000,37,13),actualAudit(1000000,43,17),actualAudit(3000000,67,19)]},null,2));

// Executed in chat ECMAScript runtime (not Node/Lean):
/*
{
  "crt": [
    {
      "V": 13,
      "P": 30030,
      "latticePhases": 5005,
      "uniformChecks": 5430,
      "wordPatterns": 16,
      "restricted": 48,
      "restrictedChecks": 7,
      "restrictedCollisionPins": 6,
      "restrictedNonemptyWords": 4,
      "operatorChecks": 1638,
      "maxFiber": 3
    },
    {
      "V": 17,
      "P": 510510,
      "latticePhases": 85085,
      "uniformChecks": 90515,
      "wordPatterns": 32,
      "restricted": 576,
      "restrictedChecks": 55,
      "restrictedCollisionPins": 6,
      "restrictedNonemptyWords": 8,
      "operatorChecks": 23913,
      "maxFiber": 3
    },
    {
      "V": 19,
      "P": 9699690,
      "latticePhases": 1616615,
      "uniformChecks": 1707130,
      "wordPatterns": 64,
      "restricted": 8064,
      "restrictedChecks": 631,
      "restrictedCollisionPins": 131,
      "restrictedNonemptyWords": 16,
      "operatorChecks": 402588,
      "maxFiber": 3
    }
  ],
  "actual": [
    {
      "X": 300000,
      "z": 37,
      "V": 13,
      "tags": 30,
      "records": 72,
      "stageChecks": 120,
      "chronologicalChecks": 625,
      "rootGateChecks": 30,
      "largeRoot": 30,
      "maxSpan": 66,
      "largestRecord": 599477,
      "survival": [
        0,
        20,
        25,
        30
      ]
    },
    {
      "X": 1000000,
      "z": 43,
      "V": 17,
      "tags": 78,
      "records": 193,
      "stageChecks": 390,
      "chronologicalChecks": 2127,
      "rootGateChecks": 78,
      "largeRoot": 78,
      "maxSpan": 96,
      "largestRecord": 1997087,
      "survival": [
        0,
        46,
        52,
        61,
        78
      ]
    },
    {
      "X": 3000000,
      "z": 67,
      "V": 19,
      "tags": 145,
      "records": 368,
      "stageChecks": 870,
      "chronologicalChecks": 3740,
      "rootGateChecks": 145,
      "largeRoot": 145,
      "maxSpan": 126,
      "largestRecord": 5991239,
      "survival": [
        0,
        84,
        96,
        112,
        127,
        145
      ]
    }
  ]
}
*/
