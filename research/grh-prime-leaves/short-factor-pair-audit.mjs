// Finite algebra audit for simultaneous short-factor patterns and composite sign sectors.
// Run: node research/grh-prime-leaves/short-factor-pair-audit.mjs
function audit(){
 const N=360002,spf=new Int32Array(N+1),mu=new Int8Array(N+1),omega=new Uint8Array(N+1);
 mu[1]=1;for(let p=2;p<=N;p++)if(!spf[p])for(let n=p;n<=N;n+=p)if(!spf[n])spf[n]=p;
 for(let n=2;n<=N;n++){let p=spf[n],m=n/p;omega[n]=omega[m]+1;mu[n]=m%p===0?0:-mu[m];}
 const isPrime=n=>n>1&&spf[n]===n, gcd=(a,b)=>{while(b){let r=a%b;a=b;b=r;}return a;};
 const key=(s,t)=>`${s},${t}`;
 const primes=[2,3,5,7],mod=primes.reduce((a,p)=>a*p*p,1),pair=new Map(),one=new Map(),mixed=new Map();
 let reduced=0;
 for(let n=0;n<mod;n++){
   let s=1,t=1,ok1=true,ok2=true;
   for(const p of primes){if(n%p===0)s*=p;if((n+2)%p===0)t*=p;if(n%(p*p)===0)ok1=false;if((n+2)%(p*p)===0)ok2=false;}
   if(ok1)one.set(s,(one.get(s)||0)+1);
   if(ok1&&ok2)pair.set(key(s,t),(pair.get(key(s,t))||0)+1);
   if(gcd(n,mod)===1){reduced++;if(ok2)mixed.set(t,(mixed.get(t)||0)+1);}
 }
 const subsets=Array.from({length:1<<primes.length},(_,b)=>primes.reduce((s,p,i)=>s*((b>>i)&1?p:1),1));
 let oneTests=0,pairTests=0,mixedTests=0,ratioTests=0;
 for(const s of subsets){
   let a=1;for(const p of primes)a*=s%p===0?p-1:p*p-p;
   if(a!==(one.get(s)||0))throw Error("one local product");oneTests++;
   let v=1;for(const p of primes){if(p===2){v*=s%2===0?0:2;continue;}v*=s%p===0?p-1:p*(p-2);}
   if(v!==(mixed.get(s)||0))throw Error("prime local product");mixedTests++;
   for(const t of subsets){
     let b=1;for(const p of primes){const l=s%p===0,r=t%p===0;
       b*=p===2?(!l&&!r?2:0):l&&r?0:l||r?p-1:p*(p-2);}
     if(b!==(pair.get(key(s,t))||0))throw Error("pair local product");
     pairTests++;
     if(b){
       // exact rho / (nu(s)*nu(t)) = S_z * prod_{p|st}(p-1)/(p-2)
       let num=2n,den=1n;for(const p of primes.slice(1)){num*=BigInt(p*(p-2));den*=BigInt((p-1)**2);if((s*t)%p===0){num*=BigInt(p-1);den*=BigInt(p-2);}}
       if(BigInt(b*mod)*den!==BigInt(one.get(s)*one.get(t))*num)throw Error("singular ratio");
       ratioTests++;
     }
   }
   if(v){
     let num=2n,den=1n;for(const p of primes.slice(1)){num*=BigInt(p*(p-2));den*=BigInt((p-1)**2);if(s%p===0){num*=BigInt(p-1);den*=BigInt(p-2);}}
     if(BigInt(v*mod)*den!==BigInt(reduced*one.get(s))*num)throw Error("mixed singular ratio");
     ratioTests++;
   }
 }
 let profileTests=0,supportTests=0,swapTests=0,slabs=[];
 for(const X of [10000,50000,150000]){
   const delta=.21,L=Math.log(X),z=Math.pow(X,delta),F=t=>t>delta?0:(1-t/delta)**11*(1+(11/delta-1)*t);
   const sm=new Int32Array(2*X+1),B=new Float64Array(2*X+1),direct=new Float64Array(2*X+1);
   for(let n=X;n<2*X;n++){
     let m=n,s=1,ps=[];while(m>1){let p=spf[m];if(p<=z&&s%p!==0){s*=p;ps.push(p);}m/=p;}sm[n]=s;
     if(!mu[n])continue;
     let a=0;for(let j=0;j<(1<<ps.length);j++){let d=1,r=0;for(let i=0;i<ps.length;i++)if(j>>i&1){d*=ps[i];r++;}a+=(r%2?-1:1)*F(Math.log(d)/L);}
     B[n]=a;
     // independent divisor enumeration
     let b=0;for(let d=1;d<=z;d++)if(n%d===0)b+=mu[d]*F(Math.log(d)/L);direct[n]=b;
     if(Math.abs(a-b)>1e-10)throw Error("frozen local equality");profileTests++;
     if(isPrime(n)&&a!==1)throw Error("prime normalization");
     if(a<0&&s===1)throw Error("negative cell");supportTests++;
   }
   let T=0,Ccorr=0,nonempty=0,roughBoth=0,roughPleft=0,roughPright=0,roughCC=0,roughPP=0,roughRows=[],ccRows=[],ppRows=[];
   let BB=0,PB=0,BP=0,mm=0,mp=0,pm=0,pp=0,bn=0;
   for(let n=X;n<2*X;n++)bn+=Math.max(-B[n],0);
   for(let n=X;n+2<2*X;n++){
     let m=n+2,p=isPrime(n)?1:0,q=isPrime(m)?1:0,c=B[n]-p,d=B[m]-q;
     T+=p*q;Ccorr+=c*d;BB+=B[n]*B[m];PB+=p*B[m];BP+=B[n]*q;
     mm+=Math.max(-c,0)*Math.max(-d,0);mp+=Math.max(-c,0)*Math.max(d,0);pm+=Math.max(c,0)*Math.max(-d,0);pp+=Math.max(c,0)*Math.max(d,0);
     if(sm[n]!==1||sm[m]!==1){nonempty+=c*d;if(p*q)throw Error("prime outside rough");}
     else if(mu[n]&&mu[m]){
       roughBoth++;roughPleft+=p;roughPright+=q;roughCC+=(1-p)*(1-q);roughPP+=p*q;roughRows.push([n,m]);
       if(!p&&!q)ccRows.push(roughRows.length-1);if(p&&q)ppRows.push(roughRows.length-1);
     }
   }
   if(Math.abs(Ccorr-(BB-PB-BP+T))>1e-8||Math.abs(Ccorr-(pp+mm-mp-pm))>1e-8||Math.abs(Ccorr-(nonempty+roughCC))>1e-8)throw Error("correlation decomposition");
   if(roughBoth-roughPleft-roughPright!==roughCC-roughPP||roughCC<roughPP)throw Error("rough capacity");
   let leftBefore=roughRows.map(r=>r[0]).sort((a,b)=>a-b).join(","),rightBefore=roughRows.map(r=>r[1]).sort((a,b)=>a-b).join(",");
   for(let i=0;i<ppRows.length;i++){let a=roughRows[ppRows[i]],b=roughRows[ccRows[i]];[a[1],b[1]]=[b[1],a[1]];swapTests++;}
   if(roughRows.some(([n,m])=>isPrime(n)&&isPrime(m)))throw Error("residual prime pair");
   if(leftBefore!==roughRows.map(r=>r[0]).sort((a,b)=>a-b).join(",")||rightBefore!==roughRows.map(r=>r[1]).sort((a,b)=>a-b).join(","))throw Error("marginal preservation");
   slabs.push({X,delta,z,twins:T,roughBoth,roughPleft,roughPright,roughCC,roughPP,negativeOnePoint:bn*L/X,compositeCorr:Ccorr,negativeSector:mm-mp-pm,positivePositive:pp,nonempty,swaps:ppRows.length});
 }
 return {N,CRTmodulus:mod,reduced,oneTests,pairTests,mixedTests,ratioTests,profileTests,supportTests,swapTests,slabs};
}
console.log(JSON.stringify(audit(),null,2));
// Observed: {"N":360002,"CRTmodulus":44100,"reduced":10080,"oneTests":16,"pairTests":256,"mixedTests":16,"ratioTests":35,"profileTests":127658,"supportTests":127658,"swapTests":1949,"slabs":[{"X":10000,"delta":0.21,"z":6.918309709189364,"twins":137,"roughBoth":899,"roughPleft":361,"roughPright":363,"roughCC":312,"roughPP":137,"negativeOnePoint":0,"compositeCorr":1828.14180240139,"negativeSector":0,"positivePositive":1828.14180240139,"nonempty":1516.141802401384,"swaps":137},{"X":50000,"delta":0.21,"z":9.700267279585498,"twins":519,"roughBoth":3359,"roughPleft":1345,"roughPright":1360,"roughCC":1173,"roughPP":519,"negativeOnePoint":0,"compositeCorr":9942.5762567352,"negativeSector":0,"positivePositive":9942.5762567352,"nonempty":8769.576256734956,"swaps":519},{"X":150000,"delta":0.21,"z":12.217410448304756,"twins":1293,"roughBoth":8372,"roughPleft":3344,"roughPright":3344,"roughCC":2977,"roughPP":1293,"negativeOnePoint":0,"compositeCorr":31313.123622379055,"negativeSector":0,"positivePositive":31313.123622379055,"nonempty":28336.12362237907,"swaps":1293}]}

// Synthetic exact normalized log partitions, including negative sign cases absent in the small slabs.
function synthetic(){
 const den=1000n**11n*10000n;
 const F=w=>w>=1000?0n:BigInt(1000-w)**11n*BigInt(10000+109*w);
 let negative=0,positive=0,zero=0,checks=0;
 for(const i of [1,2,5,10,20,50,100,200,400,800,1200])for(const j of [1,2,5,10,20,50,100,200,400,800,1200]){
    let x=[i,j,10000-i-j],a=0n;
    for(let b=0;b<8;b++){let w=0,r=0;for(let k=0;k<3;k++)if(b>>k&1){w+=x[k];r++;}a+=(r%2?-1n:1n)*F(w);}
    const simple=den-F(i)-F(j)+F(i+j);
    if(a!==simple)throw Error("synthetic factor split");
    if(i<=20&&j<=20&&a>=0n)throw Error("negative tiny-factor pair");
    if(i>=1000&&j>=1000&&a!==den)throw Error("rough weight one");
    if(a<0n)negative++;else if(a>0n)positive++;else zero++;
    checks++;
 }
 return {checks,negative,positive,zero};
}
console.log(JSON.stringify(synthetic(),null,2));
// Observed: {"checks":121,"negative":63,"positive":58,"zero":0}
