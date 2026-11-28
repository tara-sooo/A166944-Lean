// Exact terminal budget and local survival-ratio arithmetic; not a sieve theorem test.
function audit(){
 const B=1000000000000n,rows=[
 [189800000000n,1000000n,2000000n,350000000n,1500000000n,308000000000n,347000000n],
 [240000000000n,100000n,200000n,35000000n,150000000n,259000000000n,814700000n],
 [249920000000n,100n,200n,25000n,100000n,250050000000n,29874700n]
 ];
 const checks=[];for(const [A,r,q,t1,t2,theta,expected] of rows){let margin=B/2n-A-r-q-t1-t2-theta;if(theta<=A||margin!==expected||margin<=0n)throw Error("budget");checks.push({A:Number(A)/Number(B),theta:Number(theta)/Number(B),margin:Number(margin)/Number(B)});}
 let factorChecks=0,collisionChecks=0;
 for(const l0 of [3,5,7,11,13,17,19,23,29,31,37,41,43,47]){
  const l=BigInt(l0);
  for(let n=0n;n<l-1n;n++){
   if(n+2n<l){
    // Adding two fresh forbidden classes reduces the local survival by
    // no more than (1-1/l)^2, even if the old set already has many classes.
    if((l-n-2n)*l*l>(l-n)*(l-1n)**2n)throw Error("local ratio");factorChecks++;
   }
   // A new form may collide at a determinant prime; using ratio <=1 is safe.
   for(let extra=0n;extra<=2n&&n+extra<l;extra++){
    if(l-n-extra>l-n)throw Error("collision ratio");collisionChecks++;
   }
  }
 }
 return {checks,factorChecks,collisionChecks};
}
console.log(JSON.stringify(audit(),null,2));
