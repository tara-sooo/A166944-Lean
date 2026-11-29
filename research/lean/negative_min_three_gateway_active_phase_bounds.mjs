// Exact rational margins for removing the stationary branch of the phase-selective label-three sieve.
function audit(){
 const ck=(b,m)=>{if(!b)throw Error(m)},E=10n**12n,z0=5000000000n,u0=100000000000n;
 const rows=[
 [500n,1000n,490000000000n,990000000000n,4000000000n],
 [50n,100n,499000000000n,999000000000n,400000000n],
 [5n,10n,499900000000n,999900000000n,40000000n]
 ];
 ck(4n*z0*5n<=u0&&2n*u0<E,"upper normalization");
 return rows.map(([a,b,c,d,u])=>{
  const ln=2n*(d-2n*c),ld=d;
  ck(a>0n&&a<b&&b<z0&&z0<c&&a+2n*u+b+d<E,"phase levels");
  ck(ln>0n&&ln<ld&&u>4n*b,"positive lambda");
  // Pen<=2 b^2/u^2; require it <= lambda/4 * (1-4b/u)^2.
  ck(8n*b*b*ld<ln*(u-4n*b)**2n,"quarter penalty");
  // lower after preemption >=lambda*b/(8*c)*V_low;
  // stationary upper <=5*(b/z0)^2*V_low, <half the lower.
  ck(80n*b*c*ld<ln*z0*z0,"strict active subtraction");
  ck(a+2n*u0<E,"upper level");
  return{A:Number(a)/Number(E),b:Number(b)/Number(E),c:Number(c)/Number(E),d:Number(d)/Number(E),u:Number(u)/Number(E),ratioUpperToHalfLower:Number(80n*b*c*ld)/Number(ln*z0*z0),lowerRatio:Number(ln*b)/Number(8n*c*ld)};
 });
}
console.log(JSON.stringify(audit(),null,2));
