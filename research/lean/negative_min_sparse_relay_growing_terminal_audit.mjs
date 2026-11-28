// Finite exact checks of shifted relay pin geometry and the new residual budgets.
// No prime-distribution or asymptotic orbit assertion is made by this audit.
const assert=(b,msg)=>{if(!b)throw Error(msg)};
const mod=(a,m)=>((a%m)+m)%m;
function inv(a,m){for(let i=1n;i<m;i++)if(mod(a*i,m)===1n)return i;throw Error("no inverse")}
const B=1000000000n;
const rows=[
 [189800000n,[400000n,1600000n],308000000n],
 [240000000n,[40000n,160000n],259000000n],
 [249800000n,[150n,500n],250100000n]
];
const budgets=rows.map(([A,ts,theta])=>{
 const sum=ts.reduce((a,b)=>a+b,0n);
 assert(theta>A,"strict new exponent");
 const margin=B/2n-A-sum-theta;
 assert(margin>0n,"near-square residual pin budget");
 return {A:Number(A)/Number(B),theta:Number(theta)/Number(B),margin:Number(margin)/Number(B)};
});
let checks=0,phaseChecks=0,reverseChecks=0;
const labels=[101n,409n,1601n], compact=[17n,29n];
const g=compact.reduce((s,p)=>s+p-1n,0n), G=[0n];
for(const t of labels)G.push(G.at(-1)+t-1n);
for(let i=0;i<labels.length;i++){
 const t=labels[i], a=g+G[i]-1n;
 for(let p=1n;p<t;p++){
  const v=mod(1n+a*inv(p,t),t);
  const x=mod(p*(v-1n),t);
  assert(mod(x-g-G[i]+1n,t)===0n,"designated plus pin");
  assert((v===0n)===(mod(p+a,t)===0n),"long factor exclusion");
  assert((mod(p*v-2n,t)===0n)===(mod(p+a-2n,t)===0n),"opposite exclusion");
  checks+=3;
 }
 // At fixed earlier phase, p residues with parity fixed enumerate one
 // parity of clock waits; retain central interval and reduced units.
 for(const delta of [0n,16n,28n,54n,100n]){
  let cnt=0;
  for(let r=1n;r<t;r++){
   let p=r;
   while(mod(p,4n)!==1n)p+=t;
   let w=mod((3n*t-1n)/2n-p-delta,2n*t);
   if(w===0n)w=2n*t;
   if(10n*w<11n*t||10n*w>14n*t)continue;
   if(mod(p+a,t)===0n||mod(p+a-2n,t)===0n)continue;
   assert(w-(t-1n)/2n>=t/2n,"positive increment");
   cnt++; phaseChecks++;
  }
  assert(10n*BigInt(cnt)>=t-1n,"phase density");
 }
 const source=1000000n*t-1n;
 const landing=source-t+1n;
 assert(landing%t===0n&&landing+t-1n===source,"reverse pin");
 reverseChecks++;
}
console.log(JSON.stringify({budgets,checks,phaseChecks,reverseChecks}));
