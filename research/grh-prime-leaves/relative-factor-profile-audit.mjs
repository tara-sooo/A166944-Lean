// Finite audit: principal factor-profile transfer, short selector, and exact one-sided obstruction.
// Run: node research/grh-prime-leaves/relative-factor-profile-audit.mjs
function audit(){
 const N=320002,spf=new Int32Array(N+1),mu=new Int8Array(N+1),omega=new Uint8Array(N+1),phi=new Int32Array(N+1);mu[1]=1;for(let i=0;i<=N;i++)phi[i]=i;
 for(let p=2;p<=N;p++)if(!spf[p])for(let n=p;n<=N;n+=p){if(!spf[n])spf[n]=p;phi[n]=phi[n]/p*(p-1);}
 for(let n=2;n<=N;n++){let p=spf[n],m=n/p;omega[n]=omega[m]+1;mu[n]=m%p===0?0:-mu[m];}
 const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t;}return a;},lcm=(a,b)=>a/gcd(a,b)*b;
 const gcdB=(a,b)=>{while(b){let t=a%b;a=b;b=t;}return a;};
 const prime=n=>n>1&&spf[n]===n;
 let local=0;
 for(const p of [3,5,7,11,13,17,19,23,29,31]){
   let c0=0,c1=0,R=p*(p-1);
   for(let a=0;a<p*p;a++)if(a%p!==0){c0+=(a+2)%(p*p)!==0?1:0;c1+=(a+2)%p===0&&(a+2)%(p*p)!==0?1:0;}
   if(c0!==R-1||c1!==p-1)throw Error("local prime-relative");
   if(-p+1!==-c1)throw Error("local Mobius sign");
   local+=2;
 }
 let reindex=0,crt=0,terms=0;
 for(const [D,E,Y] of [[5,7,5],[9,11,7],[15,13,9],[19,17,11]]){
   let L=1400,H=2100,qs=[],den=1n;
   for(let e=1;e<=E;e+=2)if(mu[e])for(let h=1;h<=Y;h+=2)if(mu[h]){
      let q=lcm(e,h*h),p=BigInt(phi[q]);den=den/gcdB(den,p)*p;qs.push({e,h,q});
   }
   for(const mode of [0,1,2,3]){
    const c=n=>{if(mode===0)return 1;if(mode===1)return omega[n]%2?-1:1;if(mode===2)return omega[n]%5===1?1:0;let s=1,m=n;while(m>1){let p=spf[m];if(p%4===3)s=-s;m/=p;}return s;};
    const F=(d,n)=>2*d+(n%7),G=(e,n)=>3*e-(n%5);
    let lhs=0n,rhs=0n;
    for(let d=1;d<=D;d+=2)if(mu[d])for(const {e,h,q} of qs){
      if(gcd(d,q)>1)continue;
      let a=0;while((d*a+2)%q!==0)a++;
      if(gcd(a,q)!==1&&q!==1)throw Error("reduced residue");
      const mul=den/BigInt(phi[q]);
      let inner=0n;
      for(let n=Math.ceil(L/d)*d;n<H-2;n+=d)if(n%2&&mu[n]&&gcd(n,q)===1)inner+=BigInt(c(n)*F(d,n)*G(e,n+2));
      lhs+=BigInt(mu[d]*mu[e]*mu[h])*mul*inner;terms++;
    }
    for(let n=L|1;n<H-2;n+=2)if(mu[n]){
       let A=0;for(let d=1;d<=D;d+=2)if(n%d===0)A+=mu[d]*F(d,n);
       let K=0n;for(const {e,h,q} of qs)if(gcd(n,q)===1)K+=BigInt(mu[e]*mu[h]*G(e,n+2))*(den/BigInt(phi[q]));
       rhs+=BigInt(c(n)*A)*K;
    }
    if(lhs!==rhs)throw Error("principal reindex");
    reindex++;
   }
   for(let d=1;d<=D;d+=2)for(const {e,h,q} of qs)for(let m=0;m<Math.min(q,100);m++){
      const ok=(d*m+2)%e===0&&(d*m+2)%(h*h)===0;
      if(ok!==((d*m+2)%q===0))throw Error("CRT");
      if(ok&&gcd(d,q)>1)throw Error("incompatible CRT");
      crt++;
   }
 }
 const B=new Float64Array(N+1),delta=.23,k=9,M=4;
 for(let n=2;n<=N;n++)if(mu[n])B[n]=1;
 for(let d=2;d<=Math.pow(N,delta);d++)if(mu[d])for(let n=d*Math.ceil(Math.pow(d,1/delta)/d);n<=N;n+=d)if(mu[n]){
   let t=Math.max(0,1-Math.log(d)/(delta*Math.log(n)));B[n]+=mu[d]*t**k;
 }
 let selector=0,residual=0;
 for(let n=2;n<=N;n++){
   let gate=omega[n]%M===1?1:0,err=Math.abs(gate*B[n]-(prime(n)?1:0));
   if(prime(n)&&B[n]!==1)throw Error("prime weight");
   if(err>1e-12&&omega[n]<M+1)throw Error("gate residual");
   if(err>1e-12)residual++;
   selector++;
 }
 let slabs=[];
 for(const X of [10000,50000,150000]){
   let err=0,tail=0,T=0,W=0,one=0,oneTail=0;
   const count=new Map(),joint=new Map();
   for(let n=X;n<2*X;n++){
      let P=prime(n)?1:0,G=omega[n]%M===1?1:0;
      one+=Math.abs(G*B[n]-P);if(omega[n]>=M+1)oneTail+=Math.abs(B[n]);
      count.set(omega[n],(count.get(omega[n])||0)+B[n]);
      if(n+2>=2*X)continue;
      let pp=P*(prime(n+2)?1:0),bb=B[n]*B[n+2],ww=G*(omega[n+2]%M===1?1:0)*bb;
      T+=pp;W+=ww;err+=Math.abs(ww-pp);
      if(omega[n]+omega[n+2]>=M+1)tail+=Math.abs(bb);
      const key=omega[n]+","+omega[n+2];joint.set(key,(joint.get(key)||0)+bb);
   }
   if(err>tail+1e-8||one>oneTail+1e-8)throw Error("selector tail");
   let exactGate=0;for(const [key,mass] of joint){let [r,s]=key.split(",").map(Number);if(r%M===1&&s%M===1)exactGate+=mass;}
   if(Math.abs(exactGate-W)>1e-8)throw Error("joint gate");
   slabs.push({X,T,weightedGate:W,absoluteError:err,tailBound:tail,onePointError:one,onePointTail:oneTail});
 }
 // Exact finite hard-core coupling, h scaled by R-P: h=P on primes, -P on composites
 // in numerator? actual numerator is R-P on primes and -P on R-composites.
 let X=30000,cap=13,lo=X,hi=2*X,rough=0,primes=0;
 for(let n=lo;n<hi;n++){if(prime(n))primes++;if(mu[n]&&spf[n]>cap)rough++;}
 if(rough<2*primes)throw Error("rough pool too small");
 const scale=BigInt(rough-primes),HH=n=>prime(n)?scale:mu[n]&&spf[n]>cap?-BigInt(primes):0n;
 let hsum=0n,orth=0;
 for(let n=lo;n<hi;n++)hsum+=HH(n);
 if(hsum!==0n)throw Error("center");
 for(let c=1;c<=cap;c++){
   let s=0n;for(let n=lo;n<hi;n++)if(mu[n]&&n%c===0)s+=HH(n);
   if(s!==0n)throw Error("short divisor orthogonality");orth++;
 }
 let cells=0;
 for(const h of [0n,scale,-BigInt(primes)])for(const j of [0n,scale,-BigInt(primes)]){let w=scale*scale-h*j;if(w<0n)throw Error("negative synthetic cell");if(h===scale&&j===scale&&w!==0n)throw Error("prime cell");cells++;}
 // Nontrivial product-test count extraction on a finite exact mass table.
 let extraction=0,order=11;const tau=2*Math.PI;
 let masses=new Map();
 for(let n=10000;n<20000;n++)if(mu[n]){
   let w=B[n],r=omega[n],m=n;while(m>1){let p=spf[m];w*=0.7+0.2*Math.sin(Math.log(p)/Math.log(n));m/=p;}
   masses.set(r,(masses.get(r)||0)+w);
 }
 for(let r=0;r<order;r++){
   let re=0,im=0;
   for(let j=0;j<order;j++)for(const [s,w] of masses){let t=tau*j*(s-r)/order;re+=w*Math.cos(t)/order;im+=w*Math.sin(t)/order;}
   if(Math.abs(re-(masses.get(r)||0))>1e-8||Math.abs(im)>1e-8)throw Error("count extraction");
   extraction++;
 }
 return {N,local,principalReindex:reindex,principalTerms:terms,crt,selector,residual,slabs,roughPool:{X,cap,rough,primes,orthogonalityChecks:orth,nonnegativeCells:cells},countExtraction:extraction};
}
console.log(JSON.stringify(audit(),null,2));
// Observed: {"N":320002,"local":20,"principalReindex":16,"principalTerms":1864,"crt":42680,"selector":320001,"residual":4334,"slabs":[{"X":10000,"T":137,"weightedGate":138.9958382846599,"absoluteError":1.9958382846599079,"tailBound":1228.0173825498841,"onePointError":51.17686106687222,"onePointTail":51.17686106687222},{"X":50000,"T":519,"weightedGate":571.6425472299928,"absoluteError":52.64254722999283,"tailBound":7714.390823715923,"onePointError":543.0418866937711,"onePointTail":557.9636304755365},{"X":150000,"T":1293,"weightedGate":1536.0772429406272,"absoluteError":243.077242940628,"tailBound":25568.17619442526,"onePointError":2205.862873417959,"onePointTail":2320.3779899713018}],"roughPool":{"X":30000,"cap":13,"rough":5655,"primes":2812,"orthogonalityChecks":13,"nonnegativeCells":9},"countExtraction":11}
