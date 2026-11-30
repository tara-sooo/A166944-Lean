// Finite CRT and actual integer diagnostics; no asymptotic or GRH verification.
function forwardAudit(){
 function check(c,m){if(!c)throw Error(m);}
 function mod(a,p){return (a%p+p)%p;}
 function d(q){return q%6===1?q-1:q+1;}
 const full=[];
 for(const Y of [7,11,13]){
  const rs=[7,11,13].filter(r=>r<=Y),P=30*rs.reduce((a,b)=>a*b,1);
  const units=[];for(let u=1;u<P;u++)if(u%2&&u%3&&u%5&&rs.every(r=>u%r))units.push(u);
  let phases=0,checks=0,none=0,first5=0;
  for(let a=0;a<P;a+=6)if(a%5===2&&rs.every(r=>![0,1,2,r-1,r-2].includes(a%r))){
   phases++;let c={none:0};for(const r of [5,...rs])c[r]=0;
   for(const u of units){const y=a-d(u);let p=[5,...rs].find(r=>mod(y-1,r)===0||mod(y+1,r)===0);c[p??"none"]++;checks++;}
   let expected=5;for(const r of rs)expected*=r-3;
   check(c.none===expected,"no low CRT");
   check(c[5]===3*rs.reduce((s,r)=>s*(r-1),1),"5 CRT");
   for(let i=0;i<rs.length;i++)check(c[rs[i]]===10*rs.slice(0,i).reduce((s,r)=>s*(r-3),1)*rs.slice(i+1).reduce((s,r)=>s*(r-1),1),"first low CRT");
   none+=c.none;first5+=c[5];
  }
  full.push({Y,P,phases,units:units.length,checks,none,first5});
 }
 const slabs=[];
 for(const [X,Y,z,U,K] of [[100000,7,19,17,4],[300000,11,37,29,4],[1000000,13,67,43,5],[3000000,19,107,71,5]]){
  const N=2*X+2,spf=new Uint32Array(N+1);
  for(let p=2;p<=N;p++)if(!spf[p]){spf[p]=p;if(p*p<=N)for(let i=p*p;i<=N;i+=p)if(!spf[i])spf[i]=p;}
  const low=[];for(let r=5;r<=Y;r++)if(spf[r]===r)low.push(r);
  const P=6*low.reduce((a,b)=>a*b,1);
  function label(x){check(x>=6&&x+1<=N,"label range");return Math.min(spf[x-1],spf[x+1]);}
  function lowPhase(a){let t=a,visits=0;while(true){let p=low.find(r=>mod(t-1,r)===0||mod(t+1,r)===0);if(!p)return {offset:a-t,visits};t-=d(p);visits++;check(a-t<P,"period span");}}
  let candidates=0,composites=0,twins=0,immediate5=0,noLow=0,late=0,early=0,nearTop=0,checks=0,repeatVisits=0,lowVisits=0,maxLowDrift=0,maxEarlyIndex=0,example=null;const hist=Array(K+1).fill(0);
  for(let B=6*Math.ceil(X/6);B<=2*X;B+=6){
   if(B%5!==2||!low.filter(r=>r>=7).every(r=>![0,1,2,r-1,r-2].includes(B%r))||spf[B-1]!==B-1||spf[B+1]<=z)continue;
   candidates++;if(spf[B+1]===B+1){twins++;continue;}
   composites++;let q=label(B),m=(B+1)/q;check(Number.isInteger(m)&&q<=m&&spf[m]>=q,"unique cofactor");let x=B-d(q);
   check(x===q*(m-1)+(q%6===1?0:-2),"forward identity");check(q>z&&q*q<=B+1,"q range");checks+=3;
   if(q>=Math.sqrt(X)/2)nearTop++;
   if(label(x)===5)immediate5++;if(label(x)>Y)noLow++;
   let seen=new Map(),offset=d(q),j=0,terminal=false;
   for(;j<K;j++){
    const repair=lowPhase(mod(B-offset,P));let actual=x,lv=0;
    while(label(actual)<=Y){actual-=d(label(actual));lv++;}
    check(actual===x-repair.offset&&lv===repair.visits,"low replay");checks++;
    x=actual;offset+=repair.offset;lowVisits+=lv;maxLowDrift=Math.max(maxLowDrift,repair.offset);
    let p=label(x);check(x===B-offset,"offset");checks++;
    if(p>=U){early++;hist[j]++;maxEarlyIndex=Math.max(maxEarlyIndex,j+1);terminal=true;break;}
    check(p>Y&&p<U,"medium");
    let sign=mod(x,p);check(sign===1||sign===p-1,"pin");checks++;
    let known=[...seen].filter(([r,c])=>[1,r-1].includes(mod(c-offset,r))).map(([r])=>r).sort((a,b)=>a-b);
    if(seen.has(p)){check(seen.get(p)===mod(B,p)&&known[0]===p,"known repeat unique");repeatVisits++;checks++;}
    else seen.set(p,mod(B,p));
    x-=d(p);offset+=d(p);
   }
   if(!terminal){late++;hist[K]++;if(!example)example={B,q,m,afterK:x,distinct:seen.size};}
  }
  check(candidates===twins+composites&&composites===early+late,"partition");
  slabs.push({X,Y,z,U,K,P,candidates,composites,twins,immediate5,noLow,nearTop,early,late,hist,repeatVisits,lowVisits,maxLowDrift,maxEarlyIndex,checks,example});
 }
 return {full,slabs};
}
const expected={
  "full": [
    {
      "Y": 7,
      "P": 210,
      "phases": 2,
      "units": 48,
      "checks": 96,
      "none": 40,
      "first5": 36
    },
    {
      "Y": 11,
      "P": 2310,
      "phases": 12,
      "units": 480,
      "checks": 5760,
      "none": 1920,
      "first5": 2160
    },
    {
      "Y": 13,
      "P": 30030,
      "phases": 96,
      "units": 5760,
      "checks": 552960,
      "none": 153600,
      "first5": 207360
    }
  ],
  "slabs": [
    {
      "X": 100000,
      "Y": 7,
      "z": 19,
      "U": 17,
      "K": 4,
      "P": 210,
      "candidates": 259,
      "composites": 137,
      "twins": 122,
      "immediate5": 42,
      "noLow": 59,
      "nearTop": 40,
      "early": 137,
      "late": 0,
      "hist": [
        91,
        39,
        5,
        2,
        0
      ],
      "repeatVisits": 2,
      "lowVisits": 187,
      "maxLowDrift": 24,
      "maxEarlyIndex": 4,
      "checks": 852,
      "example": null
    },
    {
      "X": 300000,
      "Y": 11,
      "z": 37,
      "U": 29,
      "K": 4,
      "P": 2310,
      "candidates": 392,
      "composites": 188,
      "twins": 204,
      "immediate5": 51,
      "noLow": 85,
      "nearTop": 50,
      "early": 185,
      "late": 3,
      "hist": [
        108,
        45,
        25,
        7,
        3
      ],
      "repeatVisits": 8,
      "lowVisits": 434,
      "maxLowDrift": 60,
      "maxEarlyIndex": 4,
      "checks": 1326,
      "example": {
        "B": 376842,
        "q": 191,
        "m": 1973,
        "afterK": 376542,
        "distinct": 3
      }
    },
    {
      "X": 1000000,
      "Y": 13,
      "z": 67,
      "U": 43,
      "K": 5,
      "P": 30030,
      "candidates": 791,
      "composites": 383,
      "twins": 408,
      "immediate5": 144,
      "noLow": 109,
      "nearTop": 106,
      "early": 376,
      "late": 7,
      "hist": [
        205,
        105,
        43,
        18,
        5,
        7
      ],
      "repeatVisits": 13,
      "lowVisits": 1184,
      "maxLowDrift": 84,
      "maxEarlyIndex": 5,
      "checks": 2814,
      "example": {
        "B": 1307442,
        "q": 167,
        "m": 7829,
        "afterK": 1306998,
        "distinct": 4
      }
    },
    {
      "X": 3000000,
      "Y": 19,
      "z": 107,
      "U": 71,
      "K": 5,
      "P": 9699690,
      "candidates": 1266,
      "composites": 563,
      "twins": 703,
      "immediate5": 218,
      "noLow": 123,
      "nearTop": 150,
      "early": 556,
      "late": 7,
      "hist": [
        340,
        136,
        53,
        22,
        5,
        7
      ],
      "repeatVisits": 17,
      "lowVisits": 2343,
      "maxLowDrift": 180,
      "maxEarlyIndex": 5,
      "checks": 3907,
      "example": {
        "B": 3238812,
        "q": 149,
        "m": 21737,
        "afterK": 3238314,
        "distinct": 4
      }
    }
  ]
};
const actual=forwardAudit();
if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error('reproduction mismatch');
console.log(JSON.stringify(actual,null,2));
