// Exact exponent signs, two-sided local degrees, and gateway HIGH/RESET calendars. Not an asymptotic sieve test.
function audit(){
 const ck=(b,m)=>{if(!b)throw Error(m)},E=1000000000n;
 // A, old cutoff b, low cutoff c, root level u, high level d, small modulus mu, conductor sigma, wait exponent.
 const rows=[
 [189800000,189900000,5600000,43000000,400900000,97000000,5000000,4500000],
 [220000000,220100000,2300000,20500000,453000000,46000000,5000000,1800000],
 [240000000,240100000,520000,6700000,485000000,14500000,5000000,400000],
 [249900000,249910000,500,45000,499900000,96000,1000000,400]
 ];
 let lower=[];
 for(const row of rows){
  const [A,b,c,u,d,mu,sigma,w]=row.map(BigInt),a=99n*A/100n,eps=E/2n-d;
  ck(A<b&&b<d&&2n*b<d&&d<3n*b,"high sieve");
  ck(u>3n*c&&4n*(d-2n*b)*(u-3n*c)**2n>3n*d*c*c,"positive clipped sign");
  ck(2n*u+c<mu&&mu<eps&&mu<a&&sigma<a&&2n*(mu+sigma)<E-A&&d<E-A,"two-sided dispersion");
  ck(w<c&&A+w<E&&c<a,"actualness");
  lower.push({A:Number(A)/Number(E),b:Number(b)/Number(E),c:Number(c)/Number(E),w:Number(w)/Number(E),slack:Number(mu-2n*u-c)/Number(E),signNumerator:String(4n*(d-2n*b)*(u-3n*c)**2n-3n*d*c*c)});
 }
 // Fixed-r integer phase sieve: dimension 4 in low block, dimension 1 above it (both terminal roots, primes 1 mod 4).
 const phase=[
 [50000,100000,490000000,990000000,4000000],
 [500,1000,499000000,999000000,400000],
 [5,10,499900000,999900000,40000]
 ].map(row=>{
  const [a,b,c,d,u]=row.map(BigInt);
  ck(0n<a&&a<b&&b<c&&2n*c<d&&d<3n*c,"phase order");
  ck(a+2n*u+b+d<E&&u>4n*b,"phase level");
  ck((d-2n*c)*(u-4n*b)**2n>d*b*b,"phase sign");
  return{A:Number(a)/Number(E),b:Number(b)/Number(E),c:Number(c)/Number(E),d:Number(d)/Number(E),u:Number(u)/Number(E),slack:Number(E-a-2n*u-b-d)/Number(E)};
 });
 const mod=(a,p)=>(a%p+p)%p;
 const ps=[];for(let n=2;n<=499;n++)if(ps.every(p=>p*p>n||n%p!==0))ps.push(n);
 let phases=0,gateway=0,relations=0,padded=0,collisions=0;
 for(const p of ps.filter(p=>p>7)){
  const roots=new Map();
  for(let r=1;r<p;r++){
   let inv=1;while(r*inv%p!==1)inv++;
   const f=[mod(2*inv,p),mod(1+inv,p),mod(1+3*inv,p)];
   for(let v=1;v<p;v++){
    ck((f[0]===v)===(mod(r*v-2,p)===0),"old root");
    ck((f[1]===v)===(mod(r*(v-1)-1,p)===0),"plus landing root");
    ck((f[2]===v)===(mod(r*(v-1)-3,p)===0),"minus landing root");relations+=3;
   }
   const set=new Set(f.filter(v=>v));if(set.size<3)collisions++;
   for(let v=1;set.size<3;v++)if(!set.has(v)){set.add(v);padded++;}
   for(const v of set)roots.set(v,(roots.get(v)||0)+1);
  }
  ck(Math.max(...roots.values())<=7,"bounded column degree");
  for(const s of [-1,1]){
   // find one y=0 mod4 with y+s divisible by p.
   let y=4;while(mod(y+s,p)!==0)y+=4;
   for(let h=4;h<Math.floor(p/2)-2;h++){
    let w=mod((s===1?0:p+2)-(h-y/2),2*p)||2*p;
    let post=h+w-(p-1)/2;
    ck(post===(p%4===3?p:0)+(s===1?0:3),"phase at y=0 mod4");
    phases++;
   }
  }
 }
 for(const r of ps.filter(p=>p>7&&p%3===2))for(let v=11;v<400;v+=12){
  const A=r*v-1,X=r*(v-1),y=X-2,n=r-X/2;
  ck(A%6===0&&X%4===2&&X%3===2&&y%12===0,"canonical 3 gateway");
  ck(mod(n+2,6)===0&&mod(X+1,3)===0,"actual candidate at tick2");
  ck((X-1)===y+1,"tick1 spatial coincidence");
  ck(r+2-(3-1)/2===r+1,"height");gateway++;
 }
 return{lower,phase,phases,gateway,relations,padded,collisions};
}
console.log(JSON.stringify(audit(),null,2));
