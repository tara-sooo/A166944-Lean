// Mass-normalized path budgets, rank charges, and binary frontier loss accounting.
// Run: node research/grh-prime-leaves/ancestry-normalized-transport-audit.mjs
// Finite arithmetic/expected Bernoulli identities only.
const ok=(x,m)=>{if(!x)throw Error(m)};
const close=(x,y,m)=>ok(Math.abs(x-y)<=1e-8*(1+Math.abs(x)+Math.abs(y)),m);
function run(X){
 const limit=2*X+4,sp=new Int32Array(limit+1),stop=new Int32Array(limit+1);
 for(let p=2;p<=limit;p++)if(!sp[p]){sp[p]=p;if(p*p<=limit)for(let n=p*p;n<=limit;n+=p)sp[n]||=p;}
 const q=b=>Math.min(sp[b-1],sp[b+1]),prime=n=>n>=2&&sp[n]===n,len=p=>p%6===1?p-1:p+1;
 let R=0;
 for(let b=6;b<=2*X;b+=6){let p=q(b);stop[b]=p>7?b:stop[b-len(p)];R=Math.max(R,b-stop[b]);}
 const edges=new Map(),indeg=new Set();
 for(let A=Math.ceil(X/6)*6;A<=2*X;A+=6){
  const p=q(A);if(p<=7||p===A-1)continue;
  let B=stop[A-len(p)];edges.set(A,{A,B,p,length:A-B});indeg.add(B);
 }
 const seeds=[];
 for(let b=Math.ceil(1.5*X/6)*6;b<=2*X;b+=6)
  if(b%30===12&&prime(b-1)&&[-2,-1,0,1,2].every(j=>(b+j)%7!==0)&&q(b)>7&&!indeg.has(b))seeds.push(b);
 ok(seeds.length>0,"nonempty origins");
 // Compute fixed ancestry lists and binary expansion independently of sample.
 let nodes=[],pending=new Map(),byOrigin=new Map(),mass=new Map(),roots=[],joins=[],terminalCount=0;
 const add=(v,a)=>{if(!pending.has(v))pending.set(v,[]);pending.get(v).push(a)};
 const leaf=b=>{let a={id:nodes.length,ids:[b],m:1,parent:null,children:null};nodes.push(a);byOrigin.set(b,a);return a};
 for(let b of seeds)add(b,leaf(b));
 for(let v=6*Math.floor(2*X/6);v>=X;v-=6){
  const list=pending.get(v);if(!list)continue;pending.delete(v);
  list.sort((a,b)=>a.ids[0]-b.ids[0]);
  let cur=list[0];for(let i=1;i<list.length;i++){
   let a=cur,b=list[i],ids=[...a.ids,...b.ids].sort((x,y)=>x-y);
   ok(new Set(ids).size===ids.length,"disjoint children");
   cur={id:nodes.length,m:a.m+b.m,ids,children:[a,b],parent:null,v};
   ok(!a.parent&&!b.parent,"unique parents");a.parent=cur;b.parent=cur;nodes.push(cur);joins.push(cur);
  }
  mass.set(v,cur);
  let e=edges.get(v);
  if(!e||e.B<X){if(!e)ok(q(v)===v-1,"root sink");roots.push(cur);terminalCount++}
  else add(e.B,cur);
 }
 ok(pending.size===0&&joins.length===seeds.length-terminalCount,"forest conservation");
 let rhs=0,spanRhs=0,occupiedEdges=0;
 for(let [v,a] of mass){let e=edges.get(v);if(e){rhs+=Math.log(e.p)**2;spanRhs+=e.length;occupiedEdges++;}}
 const closeCounts=new Map(seeds.map(b=>[b,seeds.filter(x=>x!==b&&Math.abs(x-b)<=60).length]));
 let spreadChecks=0,spreadWitnesses=0;
 let lhs=0,spanLhs=0,pathChecks=0,rankChecks=0,rankExceptional=0,rankCap=0,rankSet=new Set(),rankUnion=new Set(),lightChecks=0,bandChecks=0,firstHeavyChecks=0,firstHeavy=0;
 for(let [v,a] of mass){
  let e=edges.get(v);if(!e)continue;
  let K=Math.floor(Math.log(e.p)**2/10);rankCap+=2*Math.min(K,a.m);
  for(let i=0;i<a.m;i++)if(i+1<=K||a.m-i<=K){rankExceptional++;rankSet.add(a.ids[i])}
 }
 // Independent path enumeration, rank tests, and simultaneous light-cost inequalities.
 for(let b of seeds){
  let v=b,B=0,T=0,history=[],prev=0;
  while(v>=X){
   let a=mass.get(v);ok(a&&a.m>=prev&&a.ids.includes(b),"path ancestry and monotonic mass");prev=a.m;
   const e=edges.get(v);if(!e)break;
   let i=a.ids.indexOf(b),K=Math.floor(Math.log(e.p)**2/10);
   ok(i>=0&&i+1+a.m-i===a.m+1,"two-sided rank");rankChecks++;
   if(i+1<=K||a.m-i<=K)rankUnion.add(b);
   else if(K>=1&&closeCounts.get(b)<K){let lo=a.ids.filter(x=>x<b-60).length,hi=a.ids.filter(x=>x>b+60).length;ok(lo>=K-closeCounts.get(b)&&hi>=K-closeCounts.get(b),'rank and crowding imply two-sided distant ancestry');spreadChecks++;spreadWitnesses+=lo+hi;}
   let w=Math.log(e.p)**2;
   B+=w/a.m;T+=e.length/a.m;history.push({e,n:a.m,w});
   pathChecks++;v=e.B;
  }
  lhs+=B;spanLhs+=T;
  for(let K of [1,3,7]){
   let light=history.filter(z=>z.n<=K);
   ok(light.every((z,i)=>z===history[i]),"light prefix");
   let S=light.reduce((s,z)=>s+z.w,0);
   ok(S<=K*B+1e-8,"light path log-square budget");lightChecks++;
   for(let V of [11,31,101]){
    const D=light.filter(z=>z.e.p<=V).reduce((s,z)=>s+z.e.length,0);
    const C=light.filter(z=>z.e.p>=V).length;
    ok(D<=K*B*(V+1+R)/(Math.log(7)**2)+1e-8,"light small-label transport");
    ok(C<=K*B/(Math.log(V)**2)+1e-8,"light high-label count");bandChecks+=2;
   }
   let f=history.findIndex(z=>z.n>K);
   if(f>=0){firstHeavy++;let D=b-history[f].e.A;
    ok(D===history.slice(0,f).reduce((s,z)=>s+z.e.length,0),"first-heavy displacement");
    let cap=(Math.floor(K*B/Math.log(7)**2)+1)*(Math.exp(Math.sqrt(K*B))+1+R);
    ok(D<=cap+1e-8,"first-heavy displacement cap");firstHeavyChecks++;
   }
  }
 }
 close(lhs,rhs,"mass-normalized log-square identity");close(spanLhs,spanRhs,"mass-normalized displacement identity");
 ok(rankSet.size===rankUnion.size&&[...rankSet].every(b=>rankUnion.has(b))&&rankExceptional<=rankCap,"rank union charge");
 // Exact fixed-tree expectation, threshold boundary partition, asym accretion.
 let tests=[];
 for(let [t,lo,hi] of [[.12,1,4],[.23,2,5],[.37,2,7],[.10,3,8],[.4,1,2],[.25,1,3]]){
  let F=m=>-Math.expm1(m*Math.log1p(-t));
  let total=0,lightLoss=0,bigLoss=0,bigCount=0,asymLoss=0,asymMass=0,asymCount=0,middleLoss=0;
  let asymOrigins=new Set();
  for(let j of joins){
   let [a,b]=j.children;if(a.m>b.m)[a,b]=[b,a];
   let f=F(a.m)*F(b.m);total+=f;
   if(j.m<=lo)lightLoss+=f;
   else if(a.m>=hi){bigLoss+=f;bigCount++}
   else if(a.m<=lo&&b.m>=hi){
    asymLoss+=f;asymMass+=a.m;asymCount++;
    for(let x of a.ids){ok(!asymOrigins.has(x),"asymmetric small cohorts disjoint");asymOrigins.add(x)}
   }else middleLoss+=f;
  }
  const frontier=nodes.filter(a=>a.m<=lo&&(!a.parent||a.parent.m>lo));
  const seen=new Set();let frontierLoss=0;
  for(let a of frontier){for(let b of a.ids){ok(!seen.has(b),"light frontier partition");seen.add(b)}
   frontierLoss+=t*a.m-F(a.m);}
  ok(seen.size===seeds.length,"all origins in frontier");
  close(frontierLoss,lightLoss,"light frontier exact loss");
  close(total,t*seeds.length-roots.reduce((s,a)=>s+F(a.m),0),"expected loss conservation");
  close(total,lightLoss+bigLoss+asymLoss+middleLoss,"mass classes partition");
  ok(lightLoss<=t*t*(lo-1)*seeds.length/2+1e-9,"light loss upper");
  const minimalHeavy=nodes.filter(a=>a.m>=hi&&(!a.children||a.children.every(x=>x.m<hi)));
  const heavyRoots=roots.filter(a=>a.m>=hi);
  ok(bigCount===minimalHeavy.length-heavyRoots.length&&bigCount<=seeds.length/hi,"heavy skeleton join identity");
  ok(asymMass===asymOrigins.size&&asymMass<=seeds.length,"asym unique origin charge");
  ok(asymLoss<=t*asymMass+1e-9&&asymLoss+1e-9>=t*asymMass*Math.max(0,1-t*(lo-1)/2)*(1-Math.exp(-t*hi)),"asym occupancy bounds");
  tests.push({t,lo,hi,lightLoss,bigCount,bigLoss,asymCount,asymMass,asymLoss,middleLoss,total,frontier:frontier.length,minimalHeavy:minimalHeavy.length});
 }
 return {X,R,seeds:seeds.length,edges:edges.size,occupiedEdges,joins:joins.length,terminals:terminalCount,pathChecks,rankChecks,rankExceptional,rankCap,rankDistinct:rankSet.size,spreadChecks,spreadWitnesses,lightChecks,bandChecks,firstHeavy,firstHeavyChecks,lhs,rhs,spanLhs,spanRhs,tests};
}
console.log(JSON.stringify([run(200000),run(600000),run(1200000)],null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
[
  {
    "X": 200000,
    "R": 24,
    "seeds": 250,
    "edges": 12640,
    "occupiedEdges": 969,
    "joins": 50,
    "terminals": 200,
    "pathChecks": 1313,
    "rankChecks": 1313,
    "rankExceptional": 604,
    "rankCap": 1046,
    "rankDistinct": 142,
    "spreadChecks": 34,
    "spreadWitnesses": 94,
    "lightChecks": 750,
    "bandChecks": 4500,
    "firstHeavy": 91,
    "firstHeavyChecks": 91,
    "lhs": 13416.890070772275,
    "rhs": 13416.890070772348,
    "spanLhs": 77682,
    "spanRhs": 77682,
    "tests": [
      {
        "t": 0.12,
        "lo": 1,
        "hi": 4,
        "lightLoss": 0,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 2,
        "asymMass": 2,
        "asymLoss": 0.0960731136,
        "middleLoss": 0.9833453567999996,
        "total": 1.0794184703999994,
        "frontier": 250,
        "minimalHeavy": 5
      },
      {
        "t": 0.23,
        "lo": 2,
        "hi": 5,
        "lightLoss": 1.6927999999999988,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 0,
        "asymMass": 0,
        "asymLoss": 0,
        "middleLoss": 2.0494940671000004,
        "total": 3.742294067100003,
        "frontier": 218,
        "minimalHeavy": 3
      },
      {
        "t": 0.37,
        "lo": 2,
        "hi": 7,
        "lightLoss": 4.380799999999997,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 0,
        "asymMass": 0,
        "asymLoss": 0,
        "middleLoss": 4.6402721828999995,
        "total": 9.0210721829,
        "frontier": 218,
        "minimalHeavy": 0
      },
      {
        "t": 0.1,
        "lo": 3,
        "hi": 8,
        "lightLoss": 0.5290000000000004,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 0,
        "asymMass": 0,
        "asymLoss": 0,
        "middleLoss": 0.22867000000000004,
        "total": 0.7576700000000004,
        "frontier": 207,
        "minimalHeavy": 0
      },
      {
        "t": 0.4,
        "lo": 1,
        "hi": 2,
        "lightLoss": 0,
        "bigCount": 1,
        "bigLoss": 0.50176,
        "asymCount": 17,
        "asymMass": 17,
        "asymLoss": 4.766720000000001,
        "middleLoss": 5.120000000000004,
        "total": 10.388480000000005,
        "frontier": 250,
        "minimalHeavy": 32
      },
      {
        "t": 0.25,
        "lo": 1,
        "hi": 3,
        "lightLoss": 0,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 6,
        "asymMass": 6,
        "asymLoss": 0.9199218749999999,
        "middleLoss": 3.4560546874999996,
        "total": 4.375976562499999,
        "frontier": 250,
        "minimalHeavy": 11
      }
    ]
  },
  {
    "X": 600000,
    "R": 24,
    "seeds": 702,
    "edges": 38590,
    "occupiedEdges": 3143,
    "joins": 165,
    "terminals": 537,
    "pathChecks": 4361,
    "rankChecks": 4361,
    "rankExceptional": 2066,
    "rankCap": 3586,
    "rankDistinct": 448,
    "spreadChecks": 140,
    "spreadWitnesses": 428,
    "lightChecks": 2106,
    "bandChecks": 12636,
    "firstHeavy": 305,
    "firstHeavyChecks": 305,
    "lhs": 46869.58846997569,
    "rhs": 46869.58846997507,
    "spanLhs": 333365.99999999994,
    "spanRhs": 333366,
    "tests": [
      {
        "t": 0.12,
        "lo": 1,
        "hi": 4,
        "lightLoss": 0,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 8,
        "asymMass": 8,
        "asymLoss": 0.42643424673791996,
        "middleLoss": 3.342198067200005,
        "total": 3.7686323139379265,
        "frontier": 702,
        "minimalHeavy": 19
      },
      {
        "t": 0.23,
        "lo": 2,
        "hi": 5,
        "lightLoss": 5.395800000000009,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 4,
        "asymMass": 4,
        "asymLoss": 0.6852947457465299,
        "middleLoss": 6.8495218355999965,
        "total": 12.93061658134652,
        "frontier": 600,
        "minimalHeavy": 8
      },
      {
        "t": 0.37,
        "lo": 2,
        "hi": 7,
        "lightLoss": 13.963800000000022,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 0,
        "asymMass": 0,
        "asymLoss": 0,
        "middleLoss": 16.857020792309683,
        "total": 30.820820792309743,
        "frontier": 600,
        "minimalHeavy": 1
      },
      {
        "t": 0.1,
        "lo": 3,
        "hi": 8,
        "lightLoss": 1.7039999999999997,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 0,
        "asymMass": 0,
        "asymLoss": 0,
        "middleLoss": 0.9467289000000003,
        "total": 2.6507288999999945,
        "frontier": 564,
        "minimalHeavy": 0
      },
      {
        "t": 0.4,
        "lo": 1,
        "hi": 2,
        "lightLoss": 0,
        "bigCount": 7,
        "bigLoss": 3.2358399999999996,
        "asymCount": 56,
        "asymMass": 56,
        "asymLoss": 15.859865600000003,
        "middleLoss": 16.32000000000001,
        "total": 35.41570559999998,
        "frontier": 702,
        "minimalHeavy": 102
      },
      {
        "t": 0.25,
        "lo": 1,
        "hi": 3,
        "lightLoss": 0,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 20,
        "asymMass": 20,
        "asymLoss": 3.1954956054687496,
        "middleLoss": 11.898437499999998,
        "total": 15.093933105468748,
        "frontier": 702,
        "minimalHeavy": 39
      }
    ]
  },
  {
    "X": 1200000,
    "R": 24,
    "seeds": 1354,
    "edges": 77953,
    "occupiedEdges": 6370,
    "joins": 372,
    "terminals": 982,
    "pathChecks": 9438,
    "rankChecks": 9438,
    "rankExceptional": 4350,
    "rankCap": 7466,
    "rankDistinct": 890,
    "spreadChecks": 344,
    "spreadWitnesses": 1356,
    "lightChecks": 4062,
    "bandChecks": 24372,
    "firstHeavy": 717,
    "firstHeavyChecks": 717,
    "lhs": 98435.53538606015,
    "rhs": 98435.53538606063,
    "spanLhs": 818616.0000000001,
    "spanRhs": 818616,
    "tests": [
      {
        "t": 0.12,
        "lo": 1,
        "hi": 4,
        "lightLoss": 0,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 30,
        "asymMass": 30,
        "asymLoss": 1.6677228279103493,
        "middleLoss": 7.814636273115367,
        "total": 9.482359101025718,
        "frontier": 1354,
        "minimalHeavy": 40
      },
      {
        "t": 0.23,
        "lo": 2,
        "hi": 5,
        "lightLoss": 11.108999999999975,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 18,
        "asymMass": 20,
        "asymLoss": 3.4396636895959536,
        "middleLoss": 17.14764695501336,
        "total": 31.696310644609405,
        "frontier": 1144,
        "minimalHeavy": 22
      },
      {
        "t": 0.37,
        "lo": 2,
        "hi": 7,
        "lightLoss": 28.749000000000095,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 3,
        "asymMass": 3,
        "asymLoss": 1.0662773149052462,
        "middleLoss": 43.81472432740545,
        "total": 73.63000164231033,
        "frontier": 1144,
        "minimalHeavy": 8
      },
      {
        "t": 0.1,
        "lo": 3,
        "hi": 8,
        "lightLoss": 3.714999999999984,
        "bigCount": 0,
        "bigLoss": 0,
        "asymCount": 0,
        "asymMass": 0,
        "asymLoss": 0,
        "middleLoss": 2.9906826700999973,
        "total": 6.7056826700999785,
        "frontier": 1059,
        "minimalHeavy": 4
      },
      {
        "t": 0.4,
        "lo": 1,
        "hi": 2,
        "lightLoss": 0,
        "bigCount": 16,
        "bigLoss": 8.225784217600001,
        "asymCount": 146,
        "asymMass": 146,
        "asymLoss": 42.39254528000003,
        "middleLoss": 33.59999999999999,
        "total": 84.21832949759958,
        "frontier": 1354,
        "minimalHeavy": 210
      },
      {
        "t": 0.25,
        "lo": 1,
        "hi": 3,
        "lightLoss": 0,
        "bigCount": 1,
        "bigLoss": 0.5009546279907227,
        "asymCount": 61,
        "asymMass": 61,
        "asymLoss": 10.090682983398436,
        "middleLoss": 26.254272460937496,
        "total": 36.84591007232666,
        "frontier": 1354,
        "minimalHeavy": 90
      }
    ]
  }
]
*/
