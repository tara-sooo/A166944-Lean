// Finite audit for polylogarithmic-shift blocks, smooth prime lifts and CRT calibration.
// Run: node research/grh-prime-leaves/prime-lift-entropy-audit.mjs
// No finite test of GRH, limiting prime correlations, or infinitude is claimed.
const ok=(v,m)=>{if(!v)throw Error(m)};
const near=(a,b,m)=>ok(Math.abs(a-b)<=1e-8*(1+Math.abs(a)+Math.abs(b)),m);
const mod=(a,p)=>(a%p+p)%p;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(a,p){if(p===1)return 0;let r=p,s=mod(a,p),u=0,v=1;while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}ok(r===1,"inverse");return mod(u,p)}
function sieve(N){
 const sp=new Int32Array(N+1),ps=[];
 for(let p=2;p<=N;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=N)for(let n=p*p;n<=N;n+=p)sp[n]||=p}
 return {ps,prime:n=>n>=2&&sp[n]===n};
}
function subset(P,m){return P.filter((p,i)=>m>>i&1)}
function prod(P){return P.reduce((a,b)=>a*b,1)}
function run(X,H,Hmax,D){
 const B=6*H,limit=2*X+B+1,{ps,prime}=sieve(limit),P=ps.filter(p=>p>H&&p<=Hmax),band=P.filter(p=>p<=2*H),dList=[];
 function smooth(i,d){
  if(i===P.length){dList.push(d);return}
  while(d<=D){smooth(i+1,d);d*=P[i]}
 }
 smooth(0,1);dList.sort((a,b)=>a-b);
 const ds=new Int32Array(limit-X+1),rec=new Int32Array(ds.length);
 const weight=new Float64Array(ds.length);
 const L=Math.log(3*X);
 let stripped=0,reconstructed=0,actualProducts=0,multipleProducts=0,weights=0;
 for(let n=X;n<=limit;n++){
  let q=n;for(let p of P)while(q%p===0)q/=p;
  let d=n/q;
  if(d<=D&&q>Hmax&&prime(q)){
   ds[n-X]=d;weight[n-X]=Math.log(q)/L;ok(weight[n-X]<=1,"bounded weight");stripped++;
   if(d>1)actualProducts++;
   if(d>1&&!P.includes(d))multipleProducts++;
   weights+=weight[n-X];
  }
 }
 for(let d of dList)for(let q of ps){
  if(q<=Hmax||q*d<X)continue;
  if(q*d>limit)break;
  let j=q*d-X;ok(rec[j]===0,"unique lift");rec[j]=d;reconstructed++;
 }
 for(let i=0;i<ds.length;i++)ok(ds[i]===rec[i],"independent lift reconstruction");
 let profileChecks=0,rankinChecks=0,crtChecks=0,calibrated=0,profileMaxErr=0;
 const Euler=P.reduce((s,p)=>s/(1-1/p),1),theta=1/Math.log(Hmax);
 for(let mask=0;mask<2**P.length;mask++){
  let S=subset(P,mask),M=prod(S),outs=P.filter(p=>!S.includes(p));
  for(let gm=0;gm<2**S.length;gm++){
   let zeros=subset(S,gm),g=prod(zeros),nonzeros=S.filter(p=>!zeros.includes(p));
   let phi=prod(nonzeros.map(p=>p-1));
   let harm=zeros.reduce((s,p)=>s/(p-1),1)*outs.reduce((s,p)=>s/(1-1/p),1);
   near(M*harm/phi,Euler,"infinite harmonic CRT main");profileChecks++;
   let trunc=0;
   for(let d of dList)if(d%g===0&&gcd(d,M/g)===1)trunc+=1/d;
   ok(trunc<=harm+1e-10,"truncation monotonic");
   let tail= Math.pow(D/g,-theta)*P.filter(p=>!nonzeros.includes(p)).reduce((s,p)=>s*(1-1/p)/(1-Math.pow(p,-1+theta)),1);
   ok((harm-trunc)/harm<=tail+1e-8,"Rankin tail");rankinChecks++;
  }
 }
 let S=band.slice(0,2),M=prod(S),phiRow=new Float64Array(M),countRow=new Int32Array(M),row2=new Float64Array(M);
 for(let n=X;n<2*X;n++){
  let r=n%M;countRow[r]++;
  let d=ds[n-X];if(!d)continue;
  let g=gcd(r,M),q=n/d;
  ok(d%g===0&&gcd(d,M/g)===1,"exact zero-set constraint");
  let m=M/g;
  ok(m===1||mod(q,m)===mod((r/g)*inv(d/g,m),m),"quotient CRT");crtChecks++;
  phiRow[r]+=weight[n-X];
 }
 for(let d of dList)for(let q of ps){
  if(q<=Hmax||d*q<X)continue;
  if(d*q>=2*X)break;
  row2[d*q%M]+=Math.log(q)/L;
 }
 for(let r=0;r<M;r++){near(row2[r],phiRow[r],"CRT weighted row");calibrated++;profileMaxErr=Math.max(profileMaxErr,Math.abs(phiRow[r]/countRow[r]-Euler/L))}
 let free=0,pinned=0,matchedFree=0,matchedPin=0,falsePins=0,pairs=0,diagTests=0,transferChecks=0;
 let weightedFree=0,weightedPin=0,weightedFalse=0,weightedDelta=0,weightedMain=0;
 let colorPairs=0,randomSignChecks=0;
 for(let p of band){
  let qFree=0,qPin=0,qDelta=0,uf=0,up=0,ufalse=0,pc=0;
  const colorD=dList.slice(0,7),Mcol=2**colorD.length;
  let C=Array.from({length:colorD.length},()=>new Float64Array(colorD.length));
  for(let n=X;n+2*p<2*X;n++){
   let d=ds[n-X],e=ds[n+2*p-X];if(!d||!e)continue;
   let a=weight[n-X]*weight[n+2*p-X],pin=n%p===0;
   pairs++;ok((d===e)===((d===1&&e===1)||(d===p&&e===p)),"matching factor divides 2p");
   if(pin){
    pinned++;ok(d%p===0&&e%p===0,"pin strips multiplier");
    if(d===e){ok(d===p&&prime(n/p)&&prime(n/p+2),"exact twin diagonal");matchedPin++;qPin+=a;up++}
    else{falsePins++;ufalse+=a}
   }else{free++;if(d===e){ok(d===1&&prime(n)&&prime(n+2*p),"exact free prime diagonal");matchedFree++;qFree+=a;uf++}}
   diagTests++;
   if(d===e)qDelta+=(Number(pin)-1/p)*a;
   let i=colorD.indexOf(d),j=colorD.indexOf(e);if(i>=0&&j>=0){C[i][j]+=a;colorPairs++}
  }
  let directPin=0,directFree=0;
  for(let n=X;n+2*p<2*X;n++){
   if(prime(n)&&prime(n+2*p))directFree++;
   if(n%p===0&&prime(n/p)&&prime(n/p+2))directPin++;
  }
  ok(up===directPin&&uf===directFree,"independent prime pair counts");
  near(qDelta,(1-1/p)*qPin-qFree/p,"signed diagonal transfer");transferChecks++;
  weightedFree+=qFree/p;weightedPin+=qPin;weightedFalse+=ufalse;weightedDelta+=qDelta;weightedMain+=qPin/p;
  let sum=0,tr=0;
  for(let i=0;i<C.length;i++)tr+=C[i][i];
  for(let s=0;s<Mcol;s++){let v=0;for(let i=0;i<C.length;i++)for(let j=0;j<C.length;j++)v+=((s>>i&1)?1:-1)*((s>>j&1)?1:-1)*C[i][j];sum+=v/Mcol;randomSignChecks++}
  near(sum,tr,"random color diagonal");
 }
 near(weightedPin,weightedDelta+weightedFree+weightedMain,"aggregate transfer");
 // Single-lift binary patterns: avoidance iff there is no exact lifted-twin pin.
 const single=n=>prime(n)||P.some(p=>n%p===0&&prime(n/p)&&n/p>Hmax);
 let blocks=0,absenceChecks=0,zeroBlocks=0,largeSievePolyChecks=0,repeat=0,states=new Map(),rankinSum=0;
 for(let t=X;t<X+Math.min(1200,X/10);t++){
  let x=Array.from({length:B},(_,j)=>Number(single(t+j+1))),key=x.join(""),bad=false,s=0,rr=[];
  if(states.has(key))repeat++;states.set(key,(states.get(key)||0)+1);
  for(let p of band){
   let residues=new Set(),pin=false;
   for(let j=1;j+2*p<=B;j++)if(x[j-1]&&x[j+2*p-1]){residues.add(mod(-j,p));if((t+j)%p===0){pin=true;ok(prime((t+j)/p)&&prime((t+j)/p+2),"single lift pin is twin")}}
   ok(residues.has(t%p)===pin,"avoidance equivalence");absenceChecks++;
   bad||=pin;rr.push(residues.size/p);s+=residues.size/p;
  }
  if(!bad)zeroBlocks++;
  for(let k=1;k<=Math.min(3,rr.length);k++){
   let e=0;for(let mask=0;mask<2**rr.length;mask++){let v=subset(rr,mask);if(v.length===k)e+=prod(v)}
   let lo=Math.pow(Math.max(0,s-k+1),k)/[1,1,2,6][k];
   ok(e+1e-10>=lo,"elementary symmetric bound");largeSievePolyChecks++;
  }
  rankinSum+=s;blocks++;
 }
 return {X,H,Hmax,D,P,band,B,dCount:dList.length,stripped,reconstructed,actualProducts,multipleProducts,weights,profileChecks,rankinChecks,crtChecks,calibrated,profileMaxErr,free,pinned,matchedFree,matchedPin,falsePins,pairs,diagTests,transferChecks,weightedFree,weightedPin,weightedFalse,weightedDelta,weightedMain,colorPairs,randomSignChecks,blocks,absenceChecks,zeroBlocks,largeSievePolyChecks,repeat,meanForbidden:rankinSum/blocks};
}
function entropyTest(){
 // Exact empirical information identity, not an asymptotic arithmetic model.
 const P=[3,5,7],M=prod(P),N=1234,rows=new Map(),rs=new Map(),joint=new Map();
 const counts=P.map(()=>new Map());
 function inc(m,k){m.set(k,(m.get(k)||0)+1)}
 for(let n=0;n<N;n++){
  let a=Array.from({length:5},(_,i)=>Number(mod(n*n+17*n+3*i*i+11*i,37)<8)).join(""),r=n%M;
  inc(rows,a);inc(rs,r);inc(joint,a+":"+r);
  P.forEach((p,i)=>inc(counts[i],a+":"+r%p));
 }
 let I=0,D=0,Dr=0,lower=0;
 for(let [k,v] of joint){let [a,r]=k.split(":"),p=v/N;I+=p*Math.log(v*N/(rows.get(a)*rs.get(+r)));D+=p*Math.log(v*M/rows.get(a))}
 for(let v of rs.values())Dr+=v/N*Math.log(v*M/N);
 P.forEach((p,i)=>{for(let [k,v] of counts[i]){let [a]=k.split(":");lower+=v/N*Math.log(v*p/rows.get(a))}});
 near(D,I+Dr,"KL chain rule");ok(D+1e-12>=lower,"product-reference entropy subadditivity");
 return {N,M,patterns:rows.size,I,D,Dr,lower};
}
function localFourier(){
 const {ps,prime}=sieve(5000);
 let tests=0;
 for(let t of [1000,2000,3000])for(let B of [64,96,128]){
  let H=11,P=ps.filter(p=>p>H&&p<=2*H),M=4*B;
  let a=Array.from({length:B},(_,i)=>prime(t+i+1)?Math.log(t+i+1):0),direct=0,ret=0,imag=0;
  for(let p of P)for(let i=0;i+2*p<B;i++)direct+=a[i]*a[i+2*p]*Math.log(p);
  for(let k=0;k<M;k++){
   let x=0,y=0,u=0,v=0;
   for(let i=0;i<B;i++)if(a[i]){let r=2*Math.PI*i*k/M;x+=a[i]*Math.cos(r);y+=a[i]*Math.sin(r)}
   for(let p of P){let r=2*Math.PI*2*p*k/M;u+=Math.log(p)*Math.cos(r);v+=Math.log(p)*Math.sin(r)}
   ret+=(x*x+y*y)*u/M;imag+=(x*x+y*y)*v/M;
  }
  near(ret,direct,"localized Fourier identity");near(imag,0,"imaginary cancellation");tests++;
 }
 return tests;
}
console.log(JSON.stringify({runs:[run(200000,11,23,5000),run(600000,17,41,8000),run(1200000,23,47,12000)],entropy:entropyTest(),localFourier:localFourier()},null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
{
  "runs": [
    {
      "X": 200000,
      "H": 11,
      "Hmax": 23,
      "D": 5000,
      "P": [
        13,
        17,
        19,
        23
      ],
      "band": [
        13,
        17,
        19
      ],
      "B": 66,
      "dCount": 23,
      "stripped": 21666,
      "reconstructed": 21666,
      "actualProducts": 5785,
      "multipleProducts": 1060,
      "weights": 19027.243286514513,
      "profileChecks": 81,
      "rankinChecks": 81,
      "crtChecks": 21658,
      "calibrated": 221,
      "profileMaxErr": 0.016108394117132344,
      "free": 8558,
      "pinned": 947,
      "matchedFree": 5349,
      "matchedPin": 504,
      "falsePins": 443,
      "pairs": 9505,
      "diagTests": 9505,
      "transferChecks": 3,
      "weightedFree": 301.7295194436698,
      "weightedPin": 275.48730984987003,
      "weightedFalse": 159.8422192079562,
      "weightedDelta": -44.00864185067023,
      "weightedMain": 17.766432256870537,
      "colorPairs": 8799,
      "randomSignChecks": 384,
      "blocks": 1200,
      "absenceChecks": 3600,
      "zeroBlocks": 1108,
      "largeSievePolyChecks": 3600,
      "repeat": 0,
      "meanForbidden": 0.08570711280463719
    },
    {
      "X": 600000,
      "H": 17,
      "Hmax": 41,
      "D": 8000,
      "P": [
        19,
        23,
        29,
        31,
        37,
        41
      ],
      "band": [
        19,
        23,
        29,
        31
      ],
      "B": 102,
      "dCount": 29,
      "stripped": 58456,
      "reconstructed": 58456,
      "actualProducts": 14612,
      "multipleProducts": 2257,
      "weights": 51683.38709587122,
      "profileChecks": 729,
      "rankinChecks": 729,
      "crtChecks": 58447,
      "calibrated": 437,
      "profileMaxErr": 0.016755663410499264,
      "free": 28445,
      "pinned": 1992,
      "matchedFree": 17742,
      "matchedPin": 1158,
      "falsePins": 834,
      "pairs": 30437,
      "diagTests": 30437,
      "transferChecks": 4,
      "weightedFree": 653.2060718053012,
      "weightedPin": 614.0112248781913,
      "weightedFalse": 289.9290860882421,
      "weightedDelta": -65.0939350747571,
      "weightedMain": 25.899088147647106,
      "colorPairs": 28064,
      "randomSignChecks": 512,
      "blocks": 1200,
      "absenceChecks": 4800,
      "zeroBlocks": 1060,
      "largeSievePolyChecks": 3600,
      "repeat": 0,
      "meanForbidden": 0.11240734047237891
    },
    {
      "X": 1200000,
      "H": 23,
      "Hmax": 47,
      "D": 12000,
      "P": [
        29,
        31,
        37,
        41,
        43,
        47
      ],
      "band": [
        29,
        31,
        37,
        41,
        43
      ],
      "B": 138,
      "dCount": 28,
      "stripped": 103988,
      "reconstructed": 103988,
      "actualProducts": 20615,
      "multipleProducts": 2546,
      "weights": 93547.25807367222,
      "profileChecks": 729,
      "rankinChecks": 729,
      "crtChecks": 103975,
      "calibrated": 899,
      "profileMaxErr": 0.01662456120336326,
      "free": 57198,
      "pinned": 2910,
      "matchedFree": 39404,
      "matchedPin": 1849,
      "falsePins": 1061,
      "pairs": 60108,
      "diagTests": 60108,
      "transferChecks": 5,
      "weightedFree": 1011.7090152400258,
      "weightedPin": 949.5416130345924,
      "weightedFalse": 353.7650511665921,
      "weightedDelta": -89.6442810058068,
      "weightedMain": 27.476878800374116,
      "colorPairs": 56974,
      "randomSignChecks": 640,
      "blocks": 1200,
      "absenceChecks": 6000,
      "zeroBlocks": 807,
      "largeSievePolyChecks": 3600,
      "repeat": 0,
      "meanForbidden": 0.10604957818057952
    }
  ],
  "entropy": {
    "N": 1234,
    "M": 105,
    "patterns": 9,
    "I": 0.3274122134620512,
    "D": 0.3280966768360553,
    "Dr": 0.0006844633740040782,
    "lower": 0.0014312419498212756
  },
  "localFourier": 9
}
*/
