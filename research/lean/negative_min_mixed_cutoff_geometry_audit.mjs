// Exact Selberg diagonalization and ascending HIGH CRT geometry. Finite synthetic checks only.
function audit(){
 const chk=(b,m)=>{if(!b)throw Error(m)},B=BigInt,mod=(x,m)=>(x%m+m)%m;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function eg(a,b){if(!b)return[a,1n,0n];let[d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
 function crt(a,m,b,n){let[d,u]=eg(m,n);chk(d===1n,"CRT");return mod(a+m*mod((b-a)*u,n),m*n)}
 // Rational exact diagonalization, allowing arbitrary zeta entries, including zero.
 const primes=[5n,7n,11n,13n],roots=[2n,3n,4n,1n],N=1<<primes.length;
 const Q=primes.reduce((a,b)=>a*b,1n);
 function frac(n,d=1n){let g=gcd(n<0n?-n:n,d);return[n/g,d/g]}
 const add=([a,b],[c,d])=>frac(a*d+b*c,b*d);
 const neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>frac(a*c,b*d);
 const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 let f=[],fp=[],g=[],mu=[];
 for(let d=0;d<N;d++){let F=frac(1n),G=frac(1n),FP=frac(1n),s=1n;
  for(let i=0;i<primes.length;i++)if(d>>i&1){F=mul(F,frac(primes[i],roots[i]));FP=mul(FP,frac(primes[i]-roots[i],roots[i]));G=mul(G,frac(roots[i],primes[i]));s=-s;}
  f[d]=F;fp[d]=FP;g[d]=G;mu[d]=s;
 }
 let diagChecks=0,weightChecks=0;
 for(let test=0;test<32;test++){
  const z=Array.from({length:N},(_,d)=>frac(B((test*13+d*17+d*d)%23),7n));
  if(z[0][0]===0n)z[0]=frac(1n);
  const inv=(a)=>[a[1],a[0]],lambda=[];
  for(let d=0;d<N;d++){let s=frac(0n);for(let r=0;r<N;r++)if((r&d)===d)s=add(s,mul(z[r],inv(fp[r])));lambda[d]=mul(frac(mu[d]),mul(f[d],s));}
  for(let l=-1;l<primes.length;l++){
   let mask=l===-1?0:1<<l,left=frac(0n),right=frac(0n);
   for(let d=0;d<N;d++)for(let e=0;e<N;e++)left=add(left,mul(mul(lambda[d],lambda[e]),g[d|e|mask]));
   for(let r=0;r<N;r++)if(!(r&mask)){
    let v=l===-1?z[r]:add(z[r],neg(z[r|mask]));right=add(right,mul(mul(v,v),inv(fp[r])));
   }
   if(l!==-1)right=mul(right,g[mask]);
   chk(eq(left,right),"exact diagonal identity");diagChecks++;
  }
  for(let mask=0;mask<N;mask++){
   let s=frac(0n),n=0;for(let d=0;d<N;d++)if((d&mask)===d)s=add(s,lambda[d]);
   for(let i=0;i<primes.length;i++)if(mask>>i&1)n++;
   let rhs=mul(frac(B(1-n)),mul(s,s));if(!mask)chk(eq(rhs,mul(lambda[0],lambda[0])),"equality on good");else chk(rhs[0]<=0n,"nonpositive on bad");weightChecks++;
  }
 }
 const isPrime=n=>{if(n<2n)return false;for(let d=2n;d*d<=n;d++)if(n%d===0n)return false;return true};
 let chains=0,pinChecks=0,clockChecks=0,reverse=0,unitChecks=0;
 // Finite increasing prime tuples in fixed class, synthetic CRT centers; not roughness verification.
 const Q0=4n*3n*5n*7n,labels=[];
 let G=[0n],max=10n;
 for(let j=0;j<6;j++){
  let p=((max+Q0-1n)/Q0)*Q0+1n;
  while(!isPrime(p)||p<=10n*(G.at(-1)+10n)||labels.some((l,i)=>{
   let d=G.at(-1)+p-1n-G[i+1];return mod(d-1n,l)===0n||mod(d+1n,l)===0n;
  }))p+=Q0;
  labels.push(p);G.push(G.at(-1)+p-1n);max=p+1n;
  if(j===5)break;
 }
 // Avoid exponential trial primality: six labels chosen sequentially, all in 64-bit proxy range.
 for(let count=3;count<=6;count++){
  let M=Q0,A=Q0/2n; // 2 mod4, 0 mod odd small primes
  for(let i=0;i<count;i++){const p=labels[i];A=crt(A,M,mod(G[i]-1n,p),p);M*=p;}
  A+=20n*M;
  chk(A%6n===0n&&A%4n===2n,"canonical class");
  let h=3n,x=A;
  for(let i=0;i<count;i++){
   let p=labels[i];chk(mod(x+1n,p)===0n,"intended plus pin");pinChecks++;
   for(let j=0;j<count;j++){
    const q=labels[j];if(j!==i){chk(mod(x+1n,q)!==0n&&mod(x-1n,q)!==0n,"unintended pin units");unitChecks+=2;}else{chk(mod(x-1n,q)!==0n,"other side unit");unitChecks++;}
   }
   let n=h-x/2n,w=mod(-n,2n*p)||2n*p,pre=h+w-1n,post=h+w-(p-1n)/2n;
   chk(pre===(3n*p-3n)/2n&&post===p,"exact HIGH calendar");
   chk(i===0||pre>(3n*labels[i-1]-3n)/2n,"record preheight");clockChecks++;
   x-=p-1n;h=post;
  }
  for(let i=count-1;i>=0;i--){chk(mod(x,labels[i])===0n,"reverse pin");x+=labels[i]-1n;reverse++;}
  chk(x===A,"reverse canonical root");chains++;
 }
 return{diagChecks,weightChecks,chains,pinChecks,clockChecks,reverse,unitChecks,labels:labels.map(String),finiteModelModulus:String(Q)};
}
console.log(JSON.stringify(audit(),null,2));
