// Exact exponent and clipped-Selberg sign budgets for one-sided sparse adaptive relations.
// These are arithmetic checks, not distribution-theorem verification.
function run(){
const B=1000000000000n;
const rows=[
 ["single",189700000000n,189800000000n,189900000000n,400900000000n,3000000000n,42000000000n,94000000000n,56000000000n,1000000n,2000000n,[2300000000n],7n],
 ["single",219900000000n,220000000000n,220100000000n,453000000000n,1200000000n,20000000000n,44500000000n,27000000000n,1000000n,2000000n,[900000000n],7n],
 ["single",239900000000n,240000000000n,240100000000n,485000000000n,290000000n,6500000000n,14200000000n,8500000000n,100000n,200000n,[210000000n],7n],
 ["single",249900000000n,249920000000n,249940000000n,499940000000n,180000n,27000000n,57000000n,35000000n,100n,200n,[130000n],7n],
 ["double",189700000000n,189800000000n,189900000000n,400000000000n,2000000000n,43000000000n,94000000000n,56000000000n,1000000n,2000000n,[350000000n,1500000000n],11n],
 ["double",239900000000n,240000000000n,240100000000n,485000000000n,200000000n,6500000000n,14200000000n,8500000000n,100000n,200000n,[35000000n,150000000n],11n],
 ["double",249900000000n,249920000000n,249940000000n,499940000000n,145000n,27000000n,57000000n,35000000n,100n,200n,[25000n,100000n],11n]
];
const results=[];
for(const [tag,a,A,b,d,c,u,mu,sigma,r,q,ts,K] of rows){
 const S=r+q+ts.reduce((x,y)=>x+y,0n);
 const sign=4n*(d-2n*b)*(u-K*c)**2n-d*K*c*c;
 const tests=[2n*b<d,d<3n*b,A<b,b<B/4n,mu<B/2n-d,mu<a,sigma<a,2n*sigma>mu,2n*(mu+sigma)<B-A,S+2n*u+c<mu,u>K*c,sign>0n,2n*S<a,100n*r<99n*q,2n*q<ts[0],ts.at(-1)<c,A+S+c<B];
 for(let j=1;j<ts.length;j++)tests.push(2n*ts[j-1]<ts[j]);
 if(!tests.every(Boolean))throw Error("budget failure "+tag+" "+A+" "+tests);
 results.push({tag,A:Number(A)/Number(B),checks:tests.length,sign:sign.toString(),ratio:Number(sign)/Number(2n*d*u*u),supportMargin:Number(mu-S-2n*u-c)/Number(B)});
}
return results;
}
console.log(JSON.stringify(run()));
