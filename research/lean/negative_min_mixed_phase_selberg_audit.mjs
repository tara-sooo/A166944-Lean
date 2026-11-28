// Exact interval signs for a phase-selective terminal pair (intensities 2,1,1).
function audit(){
 const S=10n**28n,E=400000n,check=(x,m)=>{if(!x)throw Error(m)};
 const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
 function logSmall(p,q){
  check(p>=q&&p<=2n*q,"reduction");
  let a=p-q,b=p+q,x=a,y=b,lo=0n;
  for(let j=0;j<32;j++){lo+=2n*S*x/(y*BigInt(2*j+1));x*=a*a;y*=b*b;}
  return[lo,lo+32n+ceil(2n*S*x*b*b,y*65n*(b*b-a*a))];
 }
 const l2=logSmall(2n,1n);
 function log(p,q){let k=0n;while(p>2n*q){q*=2n;k++;}let[a,b]=logSmall(p,q);return[a+k*l2[0],b+k*l2[1]]}
 const E6=E**6n,D=60n*E6;
 function row(a0,b0,c0,u0,p0,B0,C0,min){
  // Inputs in units 1/100000, grid is 1/400000.
  const cuts=[a0,b0,c0].map(x=>4*x),weights=[2,1,1],U=u0*4,A=BigInt(cuts[0]),A4=A**4n;
  const B=BigInt(B0),C=BigInt(C0);
  check(p0+2*u0+c0<100000&&u0<=41000,"budget");
  check(B<0n&&C>0n&&B*B<3n*C,"positive derivative");
  // P(w)<=w and P'<=2 on the chosen domain, by convexity of the derivative.
  const ur=BigInt(U);
  check(B*E+C*ur<=0n&&E*E+2n*B*ur*E+3n*C*ur*ur<=2n*E*E,"P bounds");
  check(8*(2*a0+b0+c0)+164000<=800000,"kernel Lipschitz<=8");
  function kernel(i){
   if(!i)return[0n,0n];
   let P=i*E*E+B*i*i*E+C*i**3n,P2=P*P;
   let v1=E*E+2n*B*i*E+3n*C*i*i,v2=-B*E-3n*C*i;
   let num=60n*P2,lglo=0n,lghi=0n;
   for(let j=0;j<3;j++){
    let c=BigInt(cuts[j]),m=BigInt(weights[j]),h=i<c?i:c;
    let pol=30n*v1*v1*h*h+40n*v1*v2*h**3n+15n*(v2*v2+2n*v1*C)*h**4n+24n*v2*C*h**5n+10n*C*C*h**6n;
    num-=m*pol;
    if(i<c){let [l,r]=log(c,i);lglo+=m*l;lghi+=m*r;}
   }
   return[floor(S*num,D)-ceil(P2*lghi,E6),ceil(S*num,D)-floor(P2*lglo,E6)];
  }
  let L=new Array(U+1),H=new Array(U+1),gl=S,gh=S,ip=A4;
  for(let i=0;i<=Number(A);i++){let v=S*BigInt(i)**4n;L[i]=floor(v,A4);H[i]=ceil(v,A4)}
  for(let i=Number(A);i<U;i++){
   let jp=BigInt(i+1)**4n,al=0n,ah=0n;
   for(let j=0;j<3;j++){let c=cuts[j],m=BigInt(weights[j]);if(i>=c)al+=m*L[i-c];if(i+1>=c)ah+=m*H[i+1-c];}
   let n=A4*(jp-ip),d=4n*ip*jp;
   gl-=ceil(n*ah,d);gh-=floor(n*al,d);
   L[i+1]=floor(gl*jp,A4);H[i+1]=ceil(gh*jp,A4);
   if(L[i+1]<L[i])L[i+1]=L[i];if(H[i+1]<H[i])H[i+1]=H[i];
   check(L[i+1]<=H[i+1]&&H[i+1]>=0n,"CDF enclosure");ip=jp;
  }
  let prev=kernel(BigInt(U)),raw=0n;
  for(let i=1;i<=U;i++){let now=kernel(BigInt(U-i)),d=prev[0]-now[1];raw+=floor(d*(d>=0n?L[i]:H[i]),S);prev=now;}
  let margin=raw-ceil(8n*H[U],E);
  check(margin*1000000n>BigInt(min)*H[U],"strict phase sign");
  return{p:p0/1e5,ordinary:b0/1e5,phase:c0/1e5,u:u0/1e5,polynomial:[1,B0,C0],grid:U+1,lower:Number(margin)/Number(H[U]),minimum:min/1e6};
 }
 const results=[
  row(2010,11000,25000,36350,2000,-4,8,90),
  row(2010,5000,30000,33850,2000,-5,10,60),
  row(2010,4000,31000,33350,2000,-5,10,35),
  row(2010,3000,32000,32850,2000,-5,10,10),
  row(3010,4000,28000,34350,3000,-5,10,250)
 ];
 // Both signs, both residues mod 4, low/high calendar from a tiny height.
 let phaseChecks=0;
 const mod=(a,m)=>(a%m+m)%m,prime=n=>{if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true};
 for(let p=11;p<=2000;p++)if(prime(p))for(let e of [-1,1]){
   let x=2;while(mod(x+e,p)!==0)x+=4;x+=4*p*100;
   let h=3,n=h-x/2,w=mod((e===1?0:p+2)-n,2*p)||2*p,pre=h+w-1,post=h+w-(p-1)/2;
   if(p%4===1){check(post===p+(e===1?0:3),"selected high");check(pre===(3*p+(e===1?-3:3))/2,"selected lift");}
   else check(post===(e===1?0:3),"rejected reset");
   phaseChecks++;
 }
 return{results,phaseChecks};
}
console.log(JSON.stringify(audit(),null,2));
