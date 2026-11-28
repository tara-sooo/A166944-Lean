// Exact exponent budgets, padded sparse relations, AP Gauss/Bessel identities and relay phase geometry. Finite checks do not establish BV or asymptotic counts.
function audit(){
 const chk=(b,m)=>{if(!b)throw Error(m)},E=1000000000n,mod=(a,m)=>(a%m+m)%m;
 const rows=[
 // p lower, p upper, high cutoff, high level, small cutoff, Selberg root level, relation level, conductor threshold, later upper exponents, optional final pair, sparse-column version
 [189700000,189800000,189900000,400900000,5600000,43000000,97000000,5000000,[4500000],false,true],
 [219900000,220000000,220100000,453000000,2300000,20500000,46000000,5000000,[1800000],false,true],
 [239900000,240000000,240100000,485000000,520000,6700000,14500000,5000000,[400000],false,true],
 [249850000,249900000,249910000,499900000,500,45000,96000,1000000,[400],false,true],
 [189700000,189800000,189900000,400000000,2100000,29500000,64000000,40000000,[400000,1600000],true,false],
 [239900000,240000000,240100000,485000000,200000,4600000,9800000,6000000,[40000,160000],true,false],
 [249750000,249800000,249810000,499800000,700,60000,130000,1000000,[150,500],true,false]
 ];
 const margins=rows.map(([a0,p0,b0,d0,c0,u0,mu0,sigma0,t0,opt,both])=>{
  const [a,p,b,d,c,u,mu,sigma]=[a0,p0,b0,d0,c0,u0,mu0,sigma0].map(BigInt),t=t0.map(BigInt),ts=t.reduce((x,y)=>x+y,0n),k=BigInt(1+2*t.length+2*Number(opt)),eps=E/2n-d;
  chk(a>0n&&a<p&&p<b&&b<E/4n,"high source band");
  chk(2n*b<d&&d<3n*b&&eps>0n,"linear sieve 2<s<3");
  chk(t.every((x,i)=>x>0n&&x<c&&(!i||x>2n*t[i-1])),"separated positive relay bands");
  chk(2n*ts<a,"phase BV margin");
  chk(ts+2n*u+c<mu,"small square weight plus extra prime and pins");
  chk(mu+sigma<(E-p)/2n&&sigma<a,"small conductor prime BV");
  if(both)chk(mu<eps&&mu<a,"two-sided sparse large conductor margins");
  else chk(3n*mu<2n*eps&&2n*mu<a&&mu<2n*sigma,"row-only large conductor margins");
  chk(u>k*c,"positive clipped mean");
  const n=4n*(d-2n*b)*(u-k*c)**2n-d*k*c*c,den=2n*d*u*u;
  chk(n>0n,"positive exact combined small/high lower");
  chk(p+ts+t.at(-1)<E&&p+ts+c<E,"first discrepancy remainder");
  chk(p+ts+E/2n<E,"near-square terminal pin slack");
  return {p:[Number(a)/1e9,Number(p)/1e9],tUpper:t0.map(x=>x/1e9),c:Number(c)/1e9,highLevel:Number(d)/1e9,u:Number(u)/1e9,mu:Number(mu)/1e9,sigma:Number(sigma)/1e9,k:Number(k),optionalFinal:opt,bothSparse:both,strictNumerator:String(n),strictDenominator:String(den),relativeMargin:Number(n)/Number(den),supportSlack:Number(mu-ts-2n*u-c)/1e9,terminalSlack:Number(E/2n-p-ts)/1e9};
 });
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function eg(a,b){if(!b)return[a,1n,0n];let[d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
 function inv(a,m){let[d,x]=eg(mod(a,m),m);chk(d===1n,"inverse");return mod(x,m)}
 function crt(a,m,b,n){chk(gcd(m,n)===1n,"distinct CRT");return mod(a+m*mod((b-a)*inv(m,n),n),m*n)}
 const smallPrimes=[];for(let i=2;i<=257;i++){let ok=true;for(let j=2;j*j<=i;j++)if(i%j===0)ok=false;if(ok)smallPrimes.push(BigInt(i))}
 let paddedRows=0,actualRootChecks=0,maxCol=0,exceptionRows=0,matrixChecks=0;
 for(const ell of smallPrimes.filter(x=>x>=7n)){
  const col=new Map(),mat=[];
  for(let p=1n;p<ell;p++){
   let ip=inv(p,ell),actual=[mod(2n*ip,ell),mod(1n-ip,ell),mod(1n+ip,ell)].filter(x=>x!==0n),set=new Set(actual.map(String));
   if(set.size<3)exceptionRows++;
   for(let v=1n;set.size<3;v++)set.add(String(v));
   chk(set.size===3,"constant padded local density");
   for(let v=1n;v<ell;v++){
    const bad=mod(p*v-2n,ell)===0n||mod(p*(v-1n)-1n,ell)===0n||mod(p*(v-1n)+1n,ell)===0n;
    if(bad)chk(set.has(String(v)),"padding contains real violations");actualRootChecks++;
   }
   for(const v of set)col.set(v,(col.get(v)||0)+1);
   mat.push([...set].map(Number));paddedRows++;
  }
  const colmax=Math.max(...col.values());chk(colmax<=6,"uniform column degree for one relay");maxCol=Math.max(maxCol,colmax);
  for(let sample=0;sample<6;sample++){
   const A=mat.map((_,i)=>BigInt((i*17+sample*7)%19-9)),B=Array.from({length:Number(ell)},(_,i)=>BigInt((i*11+sample*13)%23-11));
   let val=0n;for(let i=0;i<mat.length;i++)for(const b of mat[i])val+=A[i]*B[b];
   let a2=A.reduce((z,x)=>z+x*x,0n),b2=B.slice(1).reduce((z,x)=>z+x*x,0n);
   chk(val*val<=3n*BigInt(colmax)*a2*b2,"sparse matrix bilinear norm");matrixChecks++;
  }
 }
 // Verify the Gauss/Bessel class-length reduction using exact prime-modulus
 // orthogonality. Additive energies are integers by Ramanujan sums.
 let apChecks=0,besselChecks=0;
 for(const f of smallPrimes.filter(x=>x<60n))for(let m=2n;m<=24n;m++)if(gcd(f,m)===1n)for(let u=0n;u<m;u++){
  const b0=Array(Number(f)).fill(0n),b1=Array(Number(f)).fill(0n);
  for(let i=0n;i<19n;i++){const z=(i*17n+m*3n+u*5n)%13n-6n;b0[Number(i%f)]+=z;b1[Number(mod(u+m*i,f))]+=z;}
  const total=b0.reduce((a,b)=>a+b,0n);
  const additive=b=>f*b.reduce((a,z)=>a+z*z,0n)-total*total;
  chk(additive(b0)===additive(b1),"AP additive frequency permutation");apChecks++;
  const unit=b1.slice(1),us=unit.reduce((a,b)=>a+b,0n),primitive=(f-1n)*unit.reduce((a,z)=>a+z*z,0n)-us*us;
  chk(f*primitive<=(f-1n)*additive(b1),"primitive Gauss/Bessel upper");besselChecks++;
 }
 // Phase density and exact absorption through several separated finite labels.
 const T=[101n,409n,1601n],G=[0n];
 for(const t of T){chk(smallPrimes.every(l=>l>=t||t%l!==0n),"finite label prime");chk(t%4n===1n,"phase parity");G.push(G.at(-1)+t-1n)}
 let states=[{p:1n,M:4n,hShift:0n}],phaseParents=0,phaseChecks=0,reverseChecks=0,calendarChecks=0,pinChecks=0;
 for(let j=0;j<T.length;j++){
  const t=T[j],next=[];
  for(const st of states){
   let good=0;
   for(let a=1n;a<t;a++){
    // Exclude v=0 and the original opposite form; earlier relay-source
    // pin conflicts are checked via separated positive even shifts.
    if(mod(a+G[j]-1n,t)===0n||mod(a+G[j]-3n,t)===0n)continue;
    const p=crt(st.p,st.M,a,t),w=mod((3n*t-1n)/2n-p-st.hShift,2n*t)||2n*t;
    if(10n*w<11n*t||10n*w>14n*t)continue;
    const v=mod(1n+(G[j]-1n)*inv(a,t),t);
    chk(v!==0n&&mod(a*v-2n,t)!==0n,"reduced source at relay pin");
    chk(mod(a*(v-1n)-G[j]+1n,t)===0n,"intended spatial pin");pinChecks+=3;
    for(let i=0;i<j;i++)chk(mod(a*(v-1n)-G[i]+1n,t)!==0n&&mod(a*(v-1n)-G[i]-1n,t)!==0n,"future pin absent earlier");
    next.push({p,M:st.M*t,hShift:st.hShift+w-(t-1n)/2n});good++;phaseChecks++;
   }
   chk(BigInt(good)*10n>=t-1n,"conditional phase supply");phaseParents++;
  }
  const stride=Math.max(1,Math.floor(next.length/80));states=next.filter((_,i)=>i%stride===0).slice(0,80);
 }
 // Old-pin unit exclusions need to hold for this fixed finite tuple too.
 for(let i=0;i<T.length;i++)for(let j=i+1;j<=T.length;j++)chk(mod(G[j]-G[i+1]-1n,T[i])!==0n&&mod(G[j]-G[i+1]+1n,T[i])!==0n,"old pin units");
 for(const st of states){
  const p=st.p+st.M*10000n;
  let h=p,rs=4n,x=2n;
  for(let j=0;j<T.length;j++){x=crt(x,rs,mod(G[j]-1n,T[j]),T[j]);rs*=T[j];}
  x+=rs*100000n;const original=x;
  for(let j=0;j<T.length;j++){
   const t=T[j],n=h-x/2n,w=mod(-n,2n*t)||2n*t;
   chk(mod(x+1n,t)===0n&&10n*w>=11n*t&&10n*w<=14n*t,"actual intended calendar");
   const h1=h+w-(t-1n)/2n;chk(2n*(h1-h)>=t,"strict positive net height");h=h1;x-=t-1n;calendarChecks++;
  }
  chk(h===p+st.hShift,"phase transcript");
  for(let j=T.length-1;j>=0;j--){chk(x%T[j]===0n,"reverse landing pin");x+=T[j]-1n;reverseChecks++}
  chk(x===original,"reverse center");
 }
 return {margins,paddedRows,actualRootChecks,maxCol,exceptionRows,matrixChecks,apChecks,besselChecks,phaseParents,phaseChecks,pinChecks,calendarChecks,reverseChecks};
}
console.log(JSON.stringify(audit(),null,2));
