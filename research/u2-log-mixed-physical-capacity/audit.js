"use strict";
function audit(){
 const N=1009**2+2,sp=new Int32Array(N+1),mu=new Int8Array(N+1);sp[1]=1;mu[1]=1;
 for(let p=2;p<=N;p++)if(!sp[p]){for(let k=p;k<=N;k+=p)if(!sp[k])sp[k]=p}
 for(let n=2;n<=N;n++){let p=sp[n],m=n/p;mu[n]=m%p===0?0:-mu[m]}
 function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
 function check(x,msg){if(!x)throw Error(msg)}
 let fixed=0;
 for(const v of [2,5,17,64,127])for(let n=2;n<=5000;n++){
  let a=0,b=0;
  for(let e=1;e<=v;e++)if((n+2)%e===0){a+=mu[e];let m=(n+2)/e;if(mu[e]!==0&&gcd(m,e)===1)b+=mu[m]}
  check(mu[n+2]*a===b,"factorized divisor sum");fixed++;
 }
 const mass=[];
 for(const V of [10,100,1000,10000,100000,1000000]){
  let a=0;for(let e=1;e<=V;e++)if(mu[e]!==0)a+=Math.log(V/Math.max(2,e))/e;
  const m=Math.log(2)*a,c=3*Math.log(2)/Math.PI**2;mass.push({V,mass:m,leading_ratio:m/(c*Math.log(V)**2)})
 }
 const capacity=[];
 for(const q of [101,251,503,1009]){
  check(sp[q]===q,"q prime");let w=q-1;while(sp[w]!==w)w--;
  let X=q*q-7,z=7,y=Math.floor(w/2),R=0,Sminus=0,Splus=0,O=0,Oy=0,T=0,Ry=0,top=0,topPrime=0,topSemi=0,first=0,global=0;
  const direct=new Uint8Array(X/6+1);
  for(let p=5;p<=w;p++)if(sp[p]===p)for(let k=1;k<=X/6;k++)if((6*k-1)%p===0||(6*k+1)%p===0)direct[k]=1;
  for(let x=6;x<=X;x+=6){
   let a=sp[x-1],b=sp[x+1],m=Math.min(a,b);
   check((!direct[x/6])===(m>w),"direct sieve");
   if(m<=z)continue; R++;
   if(a<=w)Sminus++;if(b<=w)Splus++;
   if(a<=w&&b<=w)O++;if(a<=y&&b<=y)Oy++;
   if(m<=w)global++;
   else{T++;if(!first)first=x;check(a===x-1&&b===x+1,"twin survivor")}
   if(m>y){Ry++;for(const [p,n] of [[a,x-1],[b,x+1]])if(p<=w){top++;if(p===n)topPrime++;else{check(n%p===0&&sp[n/p]===n/p,"top semiprime");topSemi++}}}
  }
  check(global===Sminus+Splus-O&&R===global+T,"union");
  check(R-(Sminus+Splus-Oy)===T-(O-Oy),"partial overlap");
  check(top===topPrime+topSemi&&Ry-top<=T,"top capacity");
  capacity.push({q,w,X,z,y,R,Sminus,Splus,O,Oy,partialCapacity:Sminus+Splus-Oy,certificate:R-(Sminus+Splus-Oy),T,first,Ry,top,topPrime,topSemi,topCertificate:Ry-top})
 }
 return {fixed,mass,capacity}
}
console.log(JSON.stringify(audit(),null,2));
