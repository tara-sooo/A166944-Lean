function audit(){
 const a=3/11, th=t=>Math.min(1-t,(2+3*t)/5),th3=(t,u)=>Math.max(th(t),th(u),th(1-t-u));
 function integ(f,l,h,n=100000){let s=0;for(let i=0;i<n;i++)s+=f(l+(h-l)*(i+.5)/n);return s*(h-l)/n}
 function dbl(l,h,top,f,n=1500){let s=0;for(let i=0;i<n;i++){let t=l+(h-l)*(i+.5)/n,w=(top(t)-t)/n;for(let j=0;j<n;j++){let u=t+w*(j+.5);s+=w*f(t,u)/(t*u*(1-t-u))}}return s*(h-l)/n}
 const g=t=>2/(th(t)*t*(1-t)),b2=integ(g,a,3/8)+integ(g,3/8,.5),b2y=integ(g,a,3/8)+integ(g,3/8,5/11);
 const regions=[[a,1/3,t=>(1-t)/2],[.29,.32,t=>.32]],low=(t,u)=>{let d=th3(t,u);return 2/d*Math.log(d/a-1)};
 const [full,box]=regions.map(([l,h,top])=>({J:dbl(l,h,top,()=>1),upper:dbl(l,h,top,(t,u)=>2/th3(t,u)),roughLower:dbl(l,h,top,low)}));
 const a0=3.5*Math.log(23/21),ahi=10/3;
 // Rational upper for J3 via decreasing integrand and left endpoints:
 // log((1+w)/(1-w)) <= 2(w+w^3/(3*(1-w^2))).
 const N=100n, b=33n*N, scale=1000000000000n;let bound=0n;
 for(let i=0n;i<N;i++){const t=9n*N+2n*i,c=b-3n*t,d=b-t;const num=4n*c*(3n*d*d-2n*c*c)*b,den=3n*d*(d*d-c*c)*t*(b-t);bound+=(num*scale+den-1n)/den}
 if(!(7n*31n*scale>22n*110n*bound))throw Error("Chen sign fails");
 function finite(X){
  const max=2*X+2,spf=new Int32Array(max+1),ps=[];for(let n=2;n<=max;n++){if(!spf[n]){spf[n]=n;ps.push(n)}for(const p of ps){if(p>spf[n]||p*n>max)break;spf[p*n]=p}}
  const prime=n=>n>=2&&spf[n]===n, fac=n=>{const f=[];while(n>1){let p=spf[n];f.push(p);n/=p}return f};
  const rough=p=>BigInt(p)**11n>BigInt(X)**3n, Y=p=>BigInt(p)**11n*BigInt(X)**6n<=BigInt(max)**11n,
  inBox=p=>BigInt(p)**100n>=BigInt(X)**29n&&BigInt(p)**100n<=BigInt(X)**32n;
  let A=0,M1=0,M2=0,MY=0,S=0,T=0,B2=0,B3=0,R=0,D=0,Rbox=0,Dbox=0,Bbox=0,sign=0,mark=0;
  for(let p=X+1;p<=2*X;p++){
   const f=fac(p+2);if(!rough(f[0])||new Set(f).size!==f.length)continue;
   if(f.length>3)throw Error("too many factors");
   const is3=f.length===3,bx=is3&&inBox(f[0])&&inBox(f[1]),pf=fac(p);
   if(is3&&rough(pf[0])&&new Set(pf).size===pf.length){R++;if(bx)Rbox++;if(!prime(p)){D++;if(bx)Dbox++}}
   if(!prime(p))continue;
   A++;if(f.length===1)T++;if(f.length===2)B2++;if(is3){B3++;if(bx)Bbox++}
   const k=f.filter(q=>q*q<p+2),y=k.filter(Y);M1+=k.length;M2+=k.length*(k.length-1)/2;MY+=y.length;S+=y.length*(f.length===2?-1:1);
  }
  for(const q of ps){if(!rough(q)||!Y(q))continue;for(let a=Math.max(q+1,Math.floor((X+2)/q)+1);q*a<=max;a++){if(!prime(q*a-2)||a%q===0)continue;const f=fac(a);if(!rough(f[0])||new Set(f).size!==f.length)continue;mark++;sign+=f.length%2?-1:1}}
  if(T!==A-M1+2*B3||M2!==3*B3||3*T!==3*(A-M1)+MY+S||R-D!==B3||Rbox-Dbox!==Bbox||mark!==MY||sign!==S)throw Error("finite identity "+X);
  return {X,A,M1,M2,MY,S,T,B2,B3,R,D,Rbox,Dbox,Bbox,mark,sign};
 }
 return {a0,ahi,b2,b2y,full,box,independent:a0-b2-3*full.upper,coupled:a0-b2-full.upper,jointM1:ahi+2*full.upper,jointBudget:a0-ahi-2*full.upper,jointCoupled:a0-ahi,chenMargin:a0-full.upper,oddThreshold:a0-2*full.upper,signedLower:-b2y,signedUpper:3*full.upper,boxCovUpper:box.upper-box.J,fullCovUpper:full.upper-full.J,rational:{J3UpperNumerator:bound.toString(),denominator:scale.toString(),thetaFloor:"31/55",a0Lower:"7/22"},finite:[65536,262144,1048576].map(finite)}
}
console.log(JSON.stringify(audit(),null,2));
