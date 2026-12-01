// Finite audit of odd cubic prime filter, short-cutoff comparison and signed CRT expansion.
// Run: node research/grh-prime-leaves/short-cutoff-parity-audit.mjs
function audit(){
 const N=320002, spf=new Int32Array(N+1),mu=new Int8Array(N+1),om=new Uint8Array(N+1);mu[1]=1;
 for(let p=2;p<=N;p++)if(!spf[p])for(let n=p;n<=N;n+=p)if(!spf[n])spf[n]=p;
 for(let n=2;n<=N;n++){const p=spf[n],a=n/p;om[n]=om[a]+1;mu[n]=a%p===0?0:-mu[a];}
 const A3=new Float64Array(N+1),A5=new Float64Array(N+1),B=new Float64Array(N+1),A=new Float64Array(N+1),prime=n=>n>=2&&spf[n]===n;
 const delta=.2,k=31,K=9,M=6;
 const bin=(n,r)=>{let z=1;for(let i=1;i<=r;i++)z=z*(n-i+1)/i;return z;};
 const psi=t=>{if(t<=delta/2)return 1;if(t>=delta)return 0;let u=2*t/delta-1,z=0;for(let j=0;j<=K;j++)z+=bin(2*K+1,j)*u**j*(1-u)**(2*K+1-j);return z;};
 let checks=0,triples=0,oddOther=0,maxOdd=0,maxGapError=0,shortChecks=0,gateResiduals=0;
 for(let n=2;n<=N;n++){
   if(!mu[n])continue;
   let ps=[],m=n;while(m>1){ps.push(spf[m]);m/=spf[m];}
   let x=ps.map(p=>Math.log(p)/Math.log(n));
   for(let b=0;b<(1<<ps.length);b++){let t=0,j=0;for(let i=0;i<ps.length;i++)if(b>>i&1){t+=x[i];j++;}let h=Math.max(0,1-2*t),s=j%2?-1:1;A3[n]+=s*h**3;A5[n]+=s*h**5;A[n]+=s*h**k;B[n]+=s*h**k*psi(t);}
   if(om[n]%2){const p=prime(n)?1:0;
    if(om[n]===3){triples++;const expected=24*x[0]*x[1]*x[2];if(Math.abs(A3[n]-expected)>1e-12)throw Error("triple formula");maxOdd=Math.max(maxOdd,A3[n]);}
    else if(om[n]>1){oddOther++;if(Math.abs(A3[n])>1e-12)throw Error("odd high");}
    if(!p&&A3[n]>8/9+1e-12)throw Error("uniform gap");
    if(A3[n]<-1e-12||A3[n]>A5[n]+1e-12)throw Error("odd domination");
    const V=Math.max(0,A3[n])**15;const err=V-p;
    if(err< -1e-12||err>(8/9)**14*Math.abs(A5[n])+1e-12)throw Error("power bound");maxGapError=Math.max(maxGapError,err);
    checks++;
   }
   const G=om[n]%M===1?1:0,p=prime(n)?1:0;
   const bound=Math.abs(A[n]-B[n])+(om[n]>=M+1?Math.abs(A[n]):0);
   if(Math.abs(G*B[n]-p)>bound+1e-12)throw Error("short gate comparison");
   if(!p&&G)gateResiduals++;
   shortChecks++;
 }
 let rows=[];
 for(const X of [10000,50000,150000]){
  let T=0,ap=0,err=0,short=0,shortAbs=0,absAA=0;
  for(let n=X;n+2<2*X;n++){const pp=(prime(n)&&prime(n+2))?1:0;T+=pp;
    const v=n=>om[n]%2?Math.max(0,A3[n])**15:0;
    ap+=v(n)*v(n+2);
    const s=n=>om[n]%M===1?B[n]:0;
    short+=s(n)*s(n+2);shortAbs+=Math.abs(s(n)*s(n+2)-pp);
    absAA+=Math.abs(A5[n]*A5[n+2]);
  }
  err=ap-T;if(err< -1e-8||err>2*(8/9)**14*absAA+1e-8)throw Error("power pair inequality");
  rows.push({X,T,V15Pair:ap,V15Error:err,shortGatePair:short,shortGateAbsoluteError:shortAbs});
 }
 // BigInt exact formulas for arbitrary log partitions, not rounded integer prime logs.
 let st=20261202;const rand=()=>{st=(Math.imul(st,1664525)+1013904223)>>>0;return 1+st%101;};
 let synthetic=0,highGate=0;
 for(let r=1;r<=13;r+=2)for(let z=0;z<50;z++){
  let w=Array.from({length:r},rand),T=w.reduce((s,p)=>s+p,0);
  let h3=0n,h5=0n;
  for(let b=0;b<(1<<r);b++){let t=T,j=0;for(let i=0;i<r;i++)if(b>>i&1){t-=2*w[i];j++;}if(t>0){h3+=(j%2?-1n:1n)*BigInt(t)**3n;h5+=(j%2?-1n:1n)*BigInt(t)**5n;}}
  const Q=BigInt(T);
  const expected=r===1?Q**3n:r===3?24n*w.reduce((s,p)=>s*BigInt(p),1n):0n;
  if(h3!==expected||h3<0n||h3*Q*Q>h5)throw Error("exact odd formula/domination");
  if(r>1&&9n*h3>8n*Q**3n)throw Error("exact gap");
  if(r>=M+1&&r%M===1)highGate++;
  synthetic++;
 }
 // Exact signed-divisor CRT expansion with integer weights, including nonunit m residues.
 const gcd=(a,b)=>{while(b){let r=a%b;a=b;b=r;}return a;},lcm=(a,b)=>a/gcd(a,b)*b;
 let crtTests=0,nonunit=0;
 for(let D of [5,11,17])for(let E of [7,13])for(let Y of [2,5,9]){
  const X=6000,L=12000,F=(d,n)=>d+((n%5)*2),G=(e,n)=>e-(n%3); // integer weights, not smooth; finite algebra only
  let direct=0,expanded=0;
  for(let n=X;n+2<L;n++){let u=0,v=0,q=0;for(let d=1;d<=D;d++)if(n%d===0)u+=mu[d]*F(d,n);for(let e=1;e<=E;e++)if((n+2)%e===0)v+=mu[e]*G(e,n+2);for(let h=1;h<=Y;h++)if((n+2)%(h*h)===0)q+=mu[h];direct+=mu[n]*u*v*q;}
  for(let d=1;d<=D;d++)if(mu[d])for(let e=1;e<=E;e++)if(mu[e])for(let h=1;h<=Y;h++)if(mu[h]){
    const q=lcm(e,h*h),g=gcd(d,q);if(2%g)continue;
    const Q=q/g;let a=-1;for(let m=0;m<Q;m++)if((d*m+2)%q===0){a=m;break;}
    if(a<0)throw Error("CRT existence");
    if(gcd(a,Q)>1)nonunit++;
    for(let m=Math.ceil(X/d);d*m+2<L;m++)if(m%Q===a&&gcd(m,d)===1)expanded+=mu[m]*mu[e]*mu[h]*F(d,d*m)*G(e,d*m+2);
  }
  if(direct!==expanded)throw Error("CRT expansion");crtTests++;
 }
 return {N,oddChecks:checks,triples,oddOther,maxOdd,maxGapError,shortChecks,gateResiduals,synthetic,highGate,crtTests,nonunit,rows};
}
console.log(JSON.stringify(audit(),null,2));
// Observed: {"N":320002,"oddChecks":97238,"triples":65296,"oddOther":4334,"maxOdd":0.8886634706200748,"maxGapError":0.17023933985908274,"shortChecks":194548,"gateResiduals":0,"synthetic":350,"highGate":100,"crtTests":18,"nonunit":1263,"rows":[{"X":10000,"T":137,"V15Pair":140.53448268019892,"V15Error":3.53448268019892,"shortGatePair":137,"shortGateAbsoluteError":0},{"X":50000,"T":519,"V15Pair":534.3704963896135,"V15Error":15.37049638961355,"shortGatePair":519,"shortGateAbsoluteError":0},{"X":150000,"T":1293,"V15Pair":1331.075676525786,"V15Error":38.07567652578609,"shortGatePair":1293,"shortGateAbsoluteError":0}]}
