function audit(){
 const ceil=(a,b)=>(a+b-1n)/b,N=100n,B=12n*N,S=10n**12n;let J=0n;
 for(let i=0n;i<N;i++){let l=3n*N+i,c=B-3n*l,d=B-l;J+=ceil(2n*c*(3n*d*d-2n*c*c)*B*S,3n*d*(d*d-c*c)*l*(B-l))}
 let sn=2n,sd=1n;for(let p of [3n,5n,7n,11n,13n,17n]){sn*=p*(p-2n);sd*=(p-1n)**2n}sn*=16n;sd*=17n;
 const cn=11n*(263n*S-240n*J),cd=25n*240n*S;
 // log(1+10/207) upper x-x²/2+x³/3.
 const jn=6n*10n*207n**2n-3n*100n*207n+2n*1000n,jd=6n*207n**3n;
 const tn=(900n-116n)*jn,td=261n*jd;
 if(!(4n*sn>5n*sd&&1000n*cn>416n*cd&&1000n*tn<142n*td&&100n*(cn*td-tn*cd)>27n*cd*td))throw Error("rational bounds");
 // Fraction arithmetic.
 const gcd=(a,b)=>{if(a<0n)a=-a;while(b){let c=a%b;a=b;b=c}return a},frac=(n,d=1n)=>{let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],str=a=>`${a[0]}/${a[1]}`;
 function run(X){
 const top=2*X+2,spf=new Int32Array(top+1),mu=new Int8Array(top+1),phi=new Int32Array(top+1);mu[1]=1;phi[1]=1;
 for(let p=2;p<=top;p++)if(!spf[p])for(let k=p;k<=top;k+=p)if(!spf[k])spf[k]=p;
 for(let n=2;n<=top;n++){let p=spf[n],m=n/p;mu[n]=m%p===0?0:-mu[m];phi[n]=phi[m]*(m%p===0?p:p-1)}
 const fac=n=>{let f=[];while(n>1){f.push(spf[n]);n/=spf[n]}return f},prime=n=>n>=2&&spf[n]===n;
 // Finite proxy parameters, not the asymptotic powers.
 const V=13,Y=16,Q=Math.floor(Math.sqrt(X)),seen=new Set(),summary={2:{cores:0,moduli:0,primeRows:0,centerPositive:0,centerNegative:0},3:{cores:0,moduli:0,primeRows:0,centerPositive:0,centerNegative:0}};let negH=null,examples={};
 const M=t=>{let s=frac(0n);for(let d=1;d<=t;d+=2)if(mu[d])s=add(s,frac(BigInt(mu[d]),BigInt(phi[d])));return s};
 function coeff(k){let f=fac(k),m=new Map();if(mu[k])for(let p of f)if(p>V&&k/p>Y)m.set(p,-mu[k]);return m}
 const same=(a,b,f)=>a.size===b.size&&[...a].every(([p,c])=>b.get(p)===f*c);
 for(let b=Math.floor(X/6)+1;b<=X;b+=1){if(!mu[b]||b%2===0)continue;const f=fac(b);if((f.length!==2&&f.length!==3)||f[0]**4<=X||f[0]<=Y)continue;const A=coeff(b),out=summary[f.length];if(A.size!==f.length)throw Error("core coeff");out.cores++;
  let center=frac(0n),allowed=[];
  for(let d=1;d*b<=2*X;d+=2){if(!mu[d])continue;let k=d*b;if(k>2*X/3&&k<=X)continue;
    if(k<=Q||gcd(BigInt(d),BigInt(b))!==1n||seen.has(k))throw Error("group overlap");seen.add(k);allowed.push(d);out.moduli++;
    if(!same(coeff(k),A,mu[d]))throw Error("coefficient stability");
    center=add(center,frac(BigInt(mu[d]),BigInt(phi[k])));
  }
  const H=add(add(M(2*X/b),neg(M(X/b))),M(2*X/(3*b)));
  if(!eq(center,mul(frac(1n,BigInt(phi[b])),H)))throw Error("center");
  const signed=H[0]*BigInt(mu[b]);if(signed>0n)out.centerPositive++;if(signed<0n)out.centerNegative++;
  for(let r=3;r*b<=2*X;r+=2){let n=r*b;if(n<=X||!prime(n+2))continue;out.primeRows++;
   let sum=0;for(let d of allowed)if(r%d===0)sum+=mu[d];if(sum!==0)throw Error("real cancellation");
   if(!examples[r])examples[r]={r,b,f,n,p:n+2,moduli:allowed.filter(d=>r%d===0).map(d=>d*b)};
  }
 }
 // Find a negative H on a wider x range (not a numerical assertion of global sign).
 for(let u=3;u<2000&&!negH;u++){let x=u/2,H=add(add(M(2*x),neg(M(x))),M(2*x/3));if(H[0]<0n)negH={x,H:str(H)}}
 return {X,proxy:{Y,V,Q,coreLower:"X/6"},summary,distinctModuli:seen.size,examples,negativeH:negH};
 }
 const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
 const f=[61,73,79],b=f.reduce((a,b)=>a*b,1),n=3*b,X=2**20;if(!f.every(prime)||!prime(n+2)||!(X<n&&n<=2*X))throw Error("failure witness");
 // actual Y=16,V0=2; a_b=+log b, a_(3b)=-log(3b), hence -log3.
 const local=[];for(let r of [1,3,5,9,15])for(let l of [3,5,7,11,13,17]){for(let k of [2,3]){let hits=0,total=(l-1)**k;function rec(j,prod){if(j===k){if((r*prod+2)%l===0)hits++;return}for(let a=1;a<l;a++)rec(j+1,prod*a%l)}rec(0,1);if(hits!==(r%l===0?0:total/(l-1)))throw Error("local density");local.push({r,l,k,hits,total})}}
 let J3=0;const nn=20000;for(let i=0;i<nn;i++){let t=.25+(1/3-.25)*(i+.5)/nn;J3+=Math.log((1-2*t)/t)/(t*(1-t))*(1/3-.25)/nn}
 return {rational:{J3Upper:J.toString()+"/"+S.toString(),singularLower:sn.toString()+"/"+sd.toString(),groupLower:cn.toString()+"/"+cd.toString(),terminalCostUpper:tn.toString()+"/"+td.toString(),groupLowerDecimal:Number(cn)/Number(cd),terminalCostUpperDecimal:Number(tn)/Number(td)},display:{J2:Math.log(3),J3,groupCoefficientUsingSapprox:(1-Math.log(2)/1.32032363169)*(Math.log(3)-J3)},finite:[run(2**16),run(2**18)],failure:{X,Y:16,V0:2,b,f,n,p:n+2,r:3,remaining:"-log(3)"},localChecks:local.length};
}
console.log(JSON.stringify(audit(),null,2));
