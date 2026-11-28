// Exact integer interval audit of mixed-cutoff Selberg lower functional, not a proof of the asymptotic sieve by itself.
function audit(){
 const S=10n**28n,E=100000n,check=(b,m)=>{if(!b)throw Error(m)};
 const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
 const ceil=(a,b)=>-floor(-a,b);
 function logSmall(p,q){
  check(p>=q&&p<=2n*q,"log reduced");
  let a=p-q,b=p+q,x=a,y=b,lo=0n;
  for(let j=0;j<32;j++){lo+=2n*S*x/(y*BigInt(2*j+1));x*=a*a;y*=b*b;}
  let hi=lo+32n+ceil(2n*S*x*b*b,y*65n*(b*b-a*a));
  return[lo,hi];
 }
 const l2=logSmall(2n,1n);
 function log(p,q){
  check(p>=q&&q>0n,"log ratio");let k=0n;
  while(p>2n*q){q*=2n;k++;}
  let [a,b]=logSmall(p,q);return[a+k*l2[0],b+k*l2[1]];
 }
 // Kernel P(w)^2 - 2 sum int_0^c (P(w)-P((w-t)_+))^2 dt/t,
 // P(w)=w-3w^2+6w^3, with P=0 for nonpositive w.
 const E6=E**6n,D60=60n*E6;
 function kernel(i,C){
  if(i===0n)return[0n,0n];
  let P=i*E*E-3n*i*i*E+6n*i**3n,P2=P*P;
  let a=E*E-6n*i*E+18n*i*i,b=3n*E-18n*i;
  let num=60n*P2,lglo=0n,lghi=0n;
  for(const c of C){
   let j=i<c?i:c;
   let pol=30n*a*a*j*j+40n*a*b*j**3n+15n*(b*b+12n*a)*j**4n+144n*b*j**5n+360n*j**6n;
   num-=2n*pol;
   if(i<c){let [l,h]=log(c,i);lglo+=l;lghi+=h;}
  }
  return [floor(S*num,D60)-ceil(2n*P2*lghi,E6),ceil(S*num,D60)-floor(2n*P2*lglo,E6)];
 }
 function certify(C0,U0,labels0,minScaled){
  const C=C0.map(BigInt),A=C[0],U=BigInt(U0),k=BigInt(2*C.length),aPow=A**k;
  check(C.every((x,i)=>i===0||x>C[i-1]),"ordered cuts");
  check(U<=41000n&&C.reduce((a,b)=>a+b,0n)<=25000n,"Lipschitz conditions");
  let pin=labels0.reduce((a,b)=>a+b,0);
  check(2*U0+C0.at(-1)+pin<100000,"strict modulus exponent slack before tiny pins");
  const L=new Array(U0+1),H=new Array(U0+1);
  for(let i=0;i<=Number(A);i++){let n=S*BigInt(i)**k;L[i]=floor(n,aPow);H[i]=ceil(n,aPow);}
  let gl=S,gh=S,ip=aPow;
  for(let i=Number(A);i<U0;i++){
    let j=BigInt(i+1),jp=j**k;
    let al=0n,ah=0n;for(const c of C0){if(i>=c)al+=L[i-c];if(i+1>=c)ah+=H[i+1-c];}
    let n=2n*aPow*(jp-ip),d=k*ip*jp;
    gl-=ceil(n*ah,d);gh-=floor(n*al,d);
    L[i+1]=floor(gl*jp,aPow);H[i+1]=ceil(gh*jp,aPow);
    if(L[i+1]<L[i])L[i+1]=L[i];if(H[i+1]<H[i])H[i+1]=H[i];
    check(L[i+1]<=H[i+1]&&H[i+1]>=0n,"CDF enclosure");ip=jp;
  }
  // Summation by parts: approximate kernel by its left endpoint. Each coefficient
  // difference is enclosed, then multiplied by the correct CDF bound.
  let prev=kernel(U,C),raw=0n;
  for(let i=1;i<=U0;i++){
    let cur=kernel(U-BigInt(i),C),dlo=prev[0]-cur[1];
    raw+=floor(dlo*(dlo>=0n?L[i]:H[i]),S);prev=cur;
  }
  let err=ceil(8n*H[U0],E),margin=raw-err;
  check(margin>0n,"positive certified mixed-sieve main");
  check(margin*1000000n>BigInt(minScaled)*H[U0],"relative strict lower");
  return{cuts:C0.map(x=>x/100000),u:U0/100000,labels:labels0.map(x=>x/100000),pinSum:pin/100000,slack:(100000-2*U0-C0.at(-1)-pin)/100000,grid:U0+1,unnormalizedLower:Number(margin)/Number(S),cdfUpper:Number(H[U0])/Number(S),lowerOverCdfUpper:Number(margin)/Number(H[U0]),certifiedRelativeMillionths:minScaled};
 }
 const rows=[
 // actual third HIGH and first-height terminal after it (no fourth pin)
 [[8010,12400],39700,[8000],100],
 [[9010,11300],39700,[9000],100],
 [[4010,16500],39600,[4000],400],
 [[2010,19000],39400,[2000],100],
 // actual third and fourth HIGHs, both pinned
 [[8010,9510],36345,[8000,9500],500],
 [[4010,13010],34845,[4000,13000],500],
 [[3010,14010],34345,[3000,14000],500],
 // three explicit increasing polynomial HIGHs after the two tiny ones
 [[3010,6010,8010],37345,[3000,6000,8000],500],
 [[2010,5010,10010],36345,[2000,5000,10000],500],
 // two explicit large labels, then terminal first height
 [[3010,6010,11000],39850,[3000,6000],200],
 // three explicit labels, then terminal first height
 [[2010,4010,6010,8000],39850,[2000,4000,6000],50]
 ];
 return rows.map(([c,u,p,m])=>certify(c,u,p,m));
}
console.log(JSON.stringify(audit(),null,2));
