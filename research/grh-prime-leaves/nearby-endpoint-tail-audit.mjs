// Nearby endpoints and edge-disjoint terminal tails in the actual positive macro forest.
// node research/grh-prime-leaves/nearby-endpoint-tail-audit.mjs
const ok=(x,m)=>{if(!x)throw Error(m)};
const mod=(x,p)=>(x%p+p)%p;
function run(X){
 const N=2*X+4,sp=new Int32Array(N+1),stop=new Int32Array(N+1),out=new Map(),inc=new Map();
 for(let p=2;p<=N;p++)if(!sp[p]){sp[p]=p;if(p*p<=N)for(let j=p*p;j<=N;j+=p)sp[j]||=p}
 const prime=n=>n>=2&&sp[n]===n,q=b=>Math.min(sp[b-1],sp[b+1]),len=p=>p%6===1?p-1:p+1;
 let R=0;for(let b=6;b<=2*X;b+=6){let p=q(b);stop[b]=p>7?b:stop[b-len(p)];R=Math.max(R,b-stop[b]);}
 const W=101,h=18,D0=60;ok(W>2*h+R+4,"finite separation");
 const high=[],byEnd=new Map(),bad=new Set(),pairs=new Set();let endpointChecks=0,detChecks=0,topCross=0,localChecks=0;
 for(let A=Math.ceil(X/6)*6;A<=2*X;A+=6){
  const p=q(A);if(p<=7||p===A-1)continue;
  const B=stop[A-len(p)],t=A-len(p)-B,sig=(A-1)%p===0?-1:1,c=len(p)-p+sig;
  const e={A,B,p,t,c,opp:-2*sig,m:(B+t+c)/p};
  out.set(A,e);inc.set(B,(inc.get(B)||0)+1);
  if(p>=W){high.push(e);for(let kind of ["A","B"]){let k=e[kind];if(!byEnd.has(k))byEnd.set(k,[]);byEnd.get(k).push({e,kind});}}
 }
 for(let e of high)for(let kind of ["A","B"])for(let d=-2*h;d<=2*h;d+=6)for(let f of byEnd.get(e[kind]+d)||[]){
  if(e.A===f.e.A)continue;
  let a=e,b=f.e;ok(a.p!==b.p,"near distinct labels");endpointChecks++;
  let key=[a.A,b.A].sort((x,y)=>x-y).join(":");pairs.add(key);bad.add(a.A);bad.add(b.A);
  if(kind==="B"&&f.kind==="A"){
   const p=a.p,x=b.p,y=b.m+1,delta=a.B-b.A+a.t+a.c+len(x)-x-b.c;
   ok(p*a.m-x*y===delta&&delta%2!==0&&delta!==0&&Math.abs(delta)<p,"cross determinant");
   ok(mod(x*y+delta,p)===0,"cross hyperbola");detChecks++;
   if(p**3>2*X+1&&x**3>2*X+1){
    ok(prime(a.m+1)&&prime(y),"top prime cofactors");topCross++;
    for(let s of [13,17,19,23,29,31])if(s<Math.min(p,x)){
     ok([x,y,x*y+delta+p,x*y+delta+p+a.opp,x*y+b.opp].every(v=>mod(v,s)!==0),"cross five-form survival");localChecks++;
    }
   }
  }
 }
 let seeds=[];for(let b=Math.ceil(1.5*X/6)*6;b<=2*X;b+=6)
  if(b%30===12&&prime(b-1)&&[-2,-1,0,1,2].every(j=>(b+j)%7!==0)&&q(b)>7&&!inc.has(b))seeds.push(b);
 ok(seeds.length>0,"nonempty finite leaf population");
 const near=new Set(),incidences=new Set();
 for(let b of seeds)for(let d=-2*h;d<=2*h;d+=6)for(let x of byEnd.get(b+d)||[]){near.add(b);incidences.add(b+":"+x.e.A);}
 // Fixed full-origin ancestry counts, independent of the sample.
 const mass=new Map(seeds.map(b=>[b,1])),anc=new Map(seeds.map(b=>[b,new Set([b])]));
 for(let b=6*Math.floor(2*X/6);b>=X;b-=6){let e=out.get(b),n=mass.get(b)||0;if(!e||!n)continue;mass.set(e.B,(mass.get(e.B)||0)+n);let v=anc.get(e.B)||new Set();for(let a of anc.get(b)||[]){ok(!v.has(a),"disjoint fixed incoming ancestries");v.add(a);}anc.set(e.B,v);}
 let fullMassChecks=0;for(let [b,v] of anc){ok(v.size===mass.get(b),"ancestry count");fullMassChecks++;}
 let sampleResults=[];
 for(let stride of [1,2,3]){
  const sample=seeds.filter((_,i)=>i%stride===0),live=new Map(sample.map(b=>[b,{birth:b,last:b,high:null,trail:[]}]));
  let killed=0,roots=0,exits=0,far=0,short=0,long=0,shortBoth=0,shortBirth=0,shortBad=0,tailEdges=0,tailDistance=0;
  let used=new Set(),tailUsed=new Set(),charges=new Set(),mixedCharges=new Set(),birthCharges=new Set(),badCharges=new Set(),disjointAncestryChecks=0,smallShortBoth=0,smallShortMixed=0,highTransitions=0,closeTransitions=0;
  for(let b=6*Math.floor(2*X/6);b>=X;b-=6){
   const list=live.get(b);if(!list)continue;live.delete(b);
   const e=out.get(b);if(!e){ok(q(b)===b-1,"terminal root");roots++;continue;}
   ok(!used.has(e.A),"one rep per edge");used.add(e.A);
   if(e.p>=W){if(list.high){highTransitions++;if(list.high.B-e.A<=h){let k=[list.high.A,e.A].sort((x,y)=>x-y).join(':');ok(pairs.has(k),'near consecutive high edges');closeTransitions++;}}list.last=e.B;list.high=e;list.trail=[];}else list.trail.push(e);
   if(e.B<X){exits++;continue;}
   const old=live.get(e.B);if(!old){live.set(e.B,list);continue;}
   const tail=r=>r.last-e.B;
   let a=old,c=list;if(tail(a)>tail(c)||tail(a)===tail(c)&&a.birth>c.birth)[a,c]=[c,a];
   // a survives, c dies.
   killed++;
   if(Math.abs(a.birth-c.birth)>D0){
    far++;
    if(tail(c)>=h){
     long++;let dist=0;
     for(let f of c.trail){ok(f.p<W&&!tailUsed.has(f.A),"disjoint low tail");tailUsed.add(f.A);dist+=f.A-f.B;tailEdges++;}
     ok(dist===tail(c)&&dist>=h,"exact terminal displacement");tailDistance+=dist;
    }else{
     short++;ok(tail(a)<h,"both tails short");
     if(a.high&&c.high){
      let k=[a.high.A,c.high.A].sort((x,y)=>x-y).join(":");ok(pairs.has(k)&&!charges.has(k),"unique nearby high pair");charges.add(k);shortBoth++;let v=anc.get(a.high.A),w=anc.get(c.high.A);ok(v.has(a.birth)&&w.has(c.birth)&&[...v].every(b=>!w.has(b)),'incomparable high histories');disjointAncestryChecks++;if(Math.min(v.size,w.size)<=3)smallShortBoth++;
     }else{
      ok(a.high||c.high,"far births cannot both be close");
      let b0=a.high?c:a,hr=a.high?a:c;
      ok(near.has(b0.birth),"birth near high endpoint");
      let k=b0.birth+":"+hr.high.A;
      ok(incidences.has(k)&&!mixedCharges.has(k),"unique birth/high-edge incidence");
      mixedCharges.add(k);shortBirth++;
      let v=anc.get(hr.high.A);ok(v.has(hr.birth)&&!v.has(b0.birth),"mixed disjoint ancestry");disjointAncestryChecks++;
      if(v.size<=3)smallShortMixed++;
     }
    }
   }
   live.set(e.B,a);
  }
  ok(live.size===0&&sample.length===killed+roots+exits,"representative conservation");
  ok(far===long+short&&short===shortBoth+shortBirth+shortBad,"tail partition");
  let sampled=new Set(sample),I=[...incidences].filter(k=>sampled.has(+k.split(':')[0])).length;ok(short<=pairs.size+I,"direct short-tail incidence capacity");
  sampleResults.push({stride,sample:sample.length,killed,roots,exits,far,short,long,shortBoth,shortBirth,shortBad,tailEdges,tailDistance,disjointAncestryChecks,smallShortBoth,smallShortMixed,highTransitions,closeTransitions});
 }
 return {X,R,W,h,D0,edges:out.size,high:high.length,endpointChecks,nearPairs:pairs.size,badEdges:bad.size,detChecks,topCross,localChecks,seeds:seeds.length,nearSeeds:near.size,incidences:incidences.size,fullMassChecks,sampleResults};
}
console.log(JSON.stringify([run(200000),run(600000),run(1200000)],null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
[
  {
    "X": 200000,
    "R": 24,
    "W": 101,
    "h": 18,
    "D0": 60,
    "edges": 12640,
    "high": 2206,
    "endpointChecks": 6726,
    "nearPairs": 3234,
    "badEdges": 2096,
    "detChecks": 1819,
    "topCross": 1819,
    "localChecks": 10914,
    "seeds": 250,
    "nearSeeds": 211,
    "incidences": 385,
    "fullMassChecks": 1169,
    "sampleResults": [
      {
        "stride": 1,
        "sample": 250,
        "killed": 50,
        "roots": 200,
        "exits": 0,
        "far": 50,
        "short": 4,
        "long": 46,
        "shortBoth": 4,
        "shortBirth": 0,
        "shortBad": 0,
        "tailEdges": 172,
        "tailDistance": 5898,
        "disjointAncestryChecks": 4,
        "smallShortBoth": 4,
        "smallShortMixed": 0,
        "highTransitions": 107,
        "closeTransitions": 44
      },
      {
        "stride": 2,
        "sample": 125,
        "killed": 14,
        "roots": 111,
        "exits": 0,
        "far": 14,
        "short": 2,
        "long": 12,
        "shortBoth": 2,
        "shortBirth": 0,
        "shortBad": 0,
        "tailEdges": 40,
        "tailDistance": 1332,
        "disjointAncestryChecks": 2,
        "smallShortBoth": 2,
        "smallShortMixed": 0,
        "highTransitions": 70,
        "closeTransitions": 30
      },
      {
        "stride": 3,
        "sample": 84,
        "killed": 2,
        "roots": 82,
        "exits": 0,
        "far": 2,
        "short": 0,
        "long": 2,
        "shortBoth": 0,
        "shortBirth": 0,
        "shortBad": 0,
        "tailEdges": 5,
        "tailDistance": 144,
        "disjointAncestryChecks": 0,
        "smallShortBoth": 0,
        "smallShortMixed": 0,
        "highTransitions": 40,
        "closeTransitions": 12
      }
    ]
  },
  {
    "X": 600000,
    "R": 24,
    "W": 101,
    "h": 18,
    "D0": 60,
    "edges": 38590,
    "high": 7342,
    "endpointChecks": 24962,
    "nearPairs": 12144,
    "badEdges": 7156,
    "detChecks": 6722,
    "topCross": 5966,
    "localChecks": 35796,
    "seeds": 702,
    "nearSeeds": 608,
    "incidences": 1249,
    "fullMassChecks": 3680,
    "sampleResults": [
      {
        "stride": 1,
        "sample": 702,
        "killed": 165,
        "roots": 537,
        "exits": 0,
        "far": 165,
        "short": 16,
        "long": 149,
        "shortBoth": 13,
        "shortBirth": 3,
        "shortBad": 0,
        "tailEdges": 429,
        "tailDistance": 15108,
        "disjointAncestryChecks": 16,
        "smallShortBoth": 13,
        "smallShortMixed": 3,
        "highTransitions": 391,
        "closeTransitions": 186
      },
      {
        "stride": 2,
        "sample": 351,
        "killed": 43,
        "roots": 308,
        "exits": 0,
        "far": 43,
        "short": 5,
        "long": 38,
        "shortBoth": 4,
        "shortBirth": 1,
        "shortBad": 0,
        "tailEdges": 116,
        "tailDistance": 3984,
        "disjointAncestryChecks": 5,
        "smallShortBoth": 4,
        "smallShortMixed": 1,
        "highTransitions": 238,
        "closeTransitions": 103
      },
      {
        "stride": 3,
        "sample": 234,
        "killed": 20,
        "roots": 214,
        "exits": 0,
        "far": 20,
        "short": 0,
        "long": 20,
        "shortBoth": 0,
        "shortBirth": 0,
        "shortBad": 0,
        "tailEdges": 55,
        "tailDistance": 1692,
        "disjointAncestryChecks": 0,
        "smallShortBoth": 0,
        "smallShortMixed": 0,
        "highTransitions": 205,
        "closeTransitions": 90
      }
    ]
  },
  {
    "X": 1200000,
    "R": 24,
    "W": 101,
    "h": 18,
    "D0": 60,
    "edges": 77953,
    "high": 15279,
    "endpointChecks": 55044,
    "nearPairs": 26864,
    "badEdges": 14930,
    "detChecks": 14577,
    "topCross": 10178,
    "localChecks": 61068,
    "seeds": 1354,
    "nearSeeds": 1190,
    "incidences": 2581,
    "fullMassChecks": 7352,
    "sampleResults": [
      {
        "stride": 1,
        "sample": 1354,
        "killed": 372,
        "roots": 982,
        "exits": 0,
        "far": 372,
        "short": 34,
        "long": 338,
        "shortBoth": 31,
        "shortBirth": 3,
        "shortBad": 0,
        "tailEdges": 1070,
        "tailDistance": 38250,
        "disjointAncestryChecks": 34,
        "smallShortBoth": 31,
        "smallShortMixed": 3,
        "highTransitions": 820,
        "closeTransitions": 369
      },
      {
        "stride": 2,
        "sample": 677,
        "killed": 119,
        "roots": 558,
        "exits": 0,
        "far": 119,
        "short": 11,
        "long": 108,
        "shortBoth": 9,
        "shortBirth": 2,
        "shortBad": 0,
        "tailEdges": 383,
        "tailDistance": 13338,
        "disjointAncestryChecks": 11,
        "smallShortBoth": 9,
        "smallShortMixed": 2,
        "highTransitions": 535,
        "closeTransitions": 234
      },
      {
        "stride": 3,
        "sample": 452,
        "killed": 51,
        "roots": 401,
        "exits": 0,
        "far": 51,
        "short": 4,
        "long": 47,
        "shortBoth": 4,
        "shortBirth": 0,
        "shortBad": 0,
        "tailEdges": 178,
        "tailDistance": 6210,
        "disjointAncestryChecks": 4,
        "smallShortBoth": 4,
        "smallShortMixed": 0,
        "highTransitions": 397,
        "closeTransitions": 166
      }
    ]
  }
]
*/
