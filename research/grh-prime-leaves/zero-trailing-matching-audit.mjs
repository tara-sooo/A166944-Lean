// Exact finite diagnostic for zero-trailing matching covariance.
// Run with: node research/grh-prime-leaves/zero-trailing-matching-audit.mjs
function audit(){
 const N=1000000, E=2*N, groups=[[5,7,11],[13,17,19]], low=[2,3,5,7,11,13,17,19];
 const rough=a=>a>1&&low.every(p=>a%p!==0);
 const map=new Map();
 for(const p of groups[0])for(const q of groups[1]){const D=p*q;for(let a=Math.ceil(N/D);a*D<E;a++){if(!rough(a))continue;let n=a*D;if(map.has(n))throw Error("nonunique marked part");map.set(n,{p,q,D,a});}}
 const vertices=new Set([...map.values()].map(x=>x.a));
 // Components must be built on the whole rough universe, not just on the physical sample.
 const component=a=>rough(a-2)?a-2:a;
 const role=a=>rough(a-2)?1:0;
 let edges=0;
 for(const a of vertices){if(rough(a-2)&&rough(a+2))throw Error("degree >1");if(rough(a+2))edges++;}
 const av=(a,r)=>8*(r===role(a)?1:0)-1;
 for(const a of vertices){let sum=0;for(let r=0;r<8;r++)sum+=av(a,r);if(sum!==0)throw Error("bad marginal");}
 let raw=0,cmp=0,minGap=Infinity,rawCovUnits=0,cmpCovUnits=0;const examples={};
 for(const [n,s] of map){
   const t=map.get(n+2*s.D);
   if(t){if(t.D!==s.D||t.a!==s.a+2||component(t.a)!==component(s.a))throw Error("bad raw quotient");let sum=0;for(let r=0;r<8;r++)sum+=av(s.a,r)*av(t.a,r);if(sum!==-8)throw Error("bad adjacent covariance");raw++;rawCovUnits+=sum/8;examples.raw??={n,s,t};}
   for(const p of groups[0])for(const q of groups[1]){if(p===s.p||q===s.q)continue;const t=map.get(n+2*p*q);if(!t||p===t.p||q===t.q)continue;if(t.D===s.D||Math.abs(t.a-s.a)<=2||component(t.a)===component(s.a))throw Error("comparison did not separate quotients");let sum=0;for(let r=0;r<8;r++)for(let u=0;u<8;u++)sum+=av(s.a,r)*av(t.a,u);if(sum!==0)throw Error("nonzero independent covariance");cmp++;cmpCovUnits+=sum/64;minGap=Math.min(minGap,Math.abs(t.a-s.a));examples.comparison??={n,s,t,aux:[p,q]};}
 }
 if(!raw||!cmp)throw Error("vacuous audit");
 let state=123456789;const draw=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>16)%8;};const choices=new Map();let chosen=0;const select=a=>{if(!rough(a))return false;let c=component(a);if(!choices.has(c))choices.set(c,draw());return choices.get(c)===role(a);};
 for(const a of vertices){if(select(a)){chosen++;if(select(a+2)||select(a-2))throw Error("artificial twin");}}
 return {N,E,physicalPositions:map.size,roughCoreVertices:vertices.size,verticesWithRightRoughNeighbor:edges,rawFrames:raw,comparisonFrames:cmp,minComparisonQuotientGap:minGap,rawCovarianceTimes64:rawCovUnits,comparisonCovarianceTimes64:cmpCovUnits,selectedInOneSample:chosen,examples};
}
console.log(JSON.stringify(audit(),null,2));
// Observed result:
// {"N":1000000,"E":2000000,"physicalPositions":13992,"roughCoreVertices":4449,"verticesWithRightRoughNeighbor":1014,"rawFrames":3204,"comparisonFrames":235,"minComparisonQuotientGap":474,"rawCovarianceTimes64":-3204,"comparisonCovarianceTimes64":0,"selectedInOneSample":558,"examples":{"raw":{"n":1001065,"s":{"p":5,"q":13,"D":65,"a":15401},"t":{"p":5,"q":13,"D":65,"a":15403}},"comparison":{"n":1039285,"s":{"p":5,"q":13,"D":65,"a":15989},"t":{"p":7,"q":17,"D":119,"a":8737},"aux":[11,19]}}}
