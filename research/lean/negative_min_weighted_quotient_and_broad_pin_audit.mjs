// Exact rational coefficients for weighted P2/P<=4 pairs, the low-branch conditional target and adaptive nonleast pins. No asymptotic simulation or unproved Greaves remainder is used.
function audit(){
 const E=1000000n,S=10n**25n,assert=(x,m)=>{if(!x)throw Error(m)},ce=(a,b)=>(a+b-1n)/b;
 const cache=new Map();
 function log(a,b){a=BigInt(a);b=BigInt(b);assert(a>=b&&b>0n,"log");const k=a+"/"+b;if(cache.has(k))return cache.get(k);const p=a-b,q=a+b,p2=p*p,q2=q*q;let x=p,y=q,l=0n;for(let j=0;j<64;j++){l+=2n*S*x/(y*BigInt(2*j+1));x*=p2;y*=q2;}const ans=[l,l+64n+ce(2n*S*x*q2,y*129n*(q2-p2))];cache.set(k,ans);return ans}
 const dec=x=>Number(x)/Number(S);
 const z=100000n,Y=245000n,eta=850000n,eps=10n,c0=230000n;
 function cap(l,r){const x=l-eps,y1=E-2n*r,y2=(2n*E-2n*r)/5n,y=(y1<y2?y1:y2)-eps;assert(x<l&&2n*r+y<E&&2n*r+5n*y<2n*E,"caps");return [x,y]}
 function lower(d,z){assert(2n*z<d&&d<4n*z,"lower first");return 2n*E*log(d-z,z)[0]/d}
 function mass(l,r,a,b,upper=false){const i=upper?1:0;const p=log(r*(E-l),l*(E-r))[i]*log(b,a)[i];return upper?ce(p,S):p/S}
 function weightNet(d){
  assert(d>Y&&d-z<3n*z&&d<4n*z,"plateau");
  const lo=lower(d,z);
  const pen=ce(2n*E*log(Y,z)[1],d)-2n*E*(d-Y)*log(d-z,d-Y)[0]/(d*Y);
  return lo-ce(pen*E,eta);
 }
 function lowUpper(d){
  assert(d>c0&&d-z<3n*z,"upper range");
  return ce(2n*E*E*log(d-z,d-c0)[1],eta*Y)
   -2n*E*(E-eta)*log(c0*(d-z),z*(d-c0))[0]/(eta*d);
 }
 let K=0n,KU=0n,weighted=0n,actualUpper=0n,minimum=10n*S,cells=0;
 for(let l=350000n;l<380000n;l+=500n)for(let a=230000n;a<239000n;a+=500n){
  const r=l+500n,b=a+500n,[x,y]=cap(l,r);
  assert(Y<x&&b<y&&x+b<E,"independent two pins");const d=x+y-b;
  const m=mass(l,r,a,b),mu=mass(l,r,a,b,true),net=weightNet(d);
  if(net<minimum)minimum=net;assert(net>0n,"weighted net");K+=m;KU+=mu;weighted+=m*net/S;actualUpper+=ce(mu*lowUpper(d),S);cells++;
 }
 assert(eta*Y < 4n*E*Y-(770001n)*E,"pointwise four quotient factors");
 assert(weighted>240n*KU/100n,"weighted lower >2.4K");
 assert(weighted/4n>29n*S/10000n,"distinct weighted");
 assert(actualUpper<48n*K/10n,"actual low upper <4.8K "+dec(actualUpper*S/K));
 assert(K>496n*S/100000n,"K positive");
 // Product-anatomy upper: conditional q removed, remaining 2 or 3 factors,
 // smallest r<.23; V=1-u in [.761,.77]. Over-cover ordered simplex.
 const vlo=761000n,vhi=770000n,cut=230000n,h=250n;
 function W(t){return t>=Y?0n: (Y-t)*S/Y}
 function positiveW(arr){let sum=arr.reduce((a,x)=>a+W(x),0n);let p=S-sum*E/eta;return p>0n?p:0n}
 let p3=0n,p4=0n,box=0;
 for(let a=z;a<cut;a+=h){
  const b=a+h<cut?a+h:cut;
  const v0=vlo-b,v1=vhi-a;
  assert(v0>Y,"P3 other factor");
  p3+=ce(positiveW([b,v1])*E*(b-a),a*v0);
  for(let c=a;c<(vhi-a+1n)/2n;c+=h){
   const d=c+h,v0=vlo-b-d>c?vlo-b-d:c,v1=vhi-a-c;
   if(v1<c)continue;
   p4+=ce(positiveW([b,d,v1])*E*(b-a)*(d-c),a*c*v0);
   box++;
  }
 }
 const ref=p3+p4;
 assert(ref<136n*S/100n,"reference upper "+dec(ref));
 assert(230000n+239000n<E,"P2 impossible in low");
 // Adaptive roughness chosen from pin exponent; excludes P5 with no weights.
 let aK=0n,aL=0n,acells=0,minZ=E;
 for(let l=350000n;l<385000n;l+=250n)for(let a=230000n;a<249000n;a+=250n){
  const r=l+250n,b=a+250n,[x,y]=cap(l,r);if(x<=b)continue;
  const d=x+y-b,z0=(E-a+3n)/4n+100n;
  if(d<=2n*z0)continue;
  assert(a+4n*z0>E&&z0<a,"factor count");
  const m=mass(l,r,a,b);aK+=m;aL+=m*lower(d,z0)/S;acells++;if(z0<minZ)minZ=z0;
 }
 assert(aL/4n>85n*S/1000000n,"adaptive count");
 let fL=0n,fcells=0;
 for(let l=370000n;l<380000n;l+=50n)for(let a=230000n;a<231000n;a+=50n){
  const r=l+50n,b=a+50n,[x,y]=cap(l,r),d=x+y-b;
  if(d<=394000n)continue;assert(x>b&&a>197000n&&a+4n*197000n>E,"fixed cutoff");
  fL+=mass(l,r,a,b)*lower(d,197000n)/S;fcells++;
 }
 assert(fL/4n>39n*S/1000000000n,"fixed high roughness "+dec(fL/4n));
 // Finite exponent checks, independent of the analytic pointwise inequality.
 let checks=0;
 function rec(arr,start,left){if(arr.length>=4){const sum=arr.reduce((a,b)=>a+(b<Y?Y-b:0n),0n);assert(sum*E>=eta*Y,"weight excludes 4+");checks++;}
  if(arr.length===7)return;for(let p=start;p<=left;p+=50000n)rec([...arr,p],p,left-p);
 }
 rec([],z,770001n);
 // Greaves degree check ONLY, not the unavailable weighted remainder.
 assert(770001n*1000000n<394640n*1955440n,"Greaves degree");
 return {weighted:{KLower:dec(K),KUpper:dec(KU),lower:dec(weighted),meanLower:dec(weighted*S/KU),min:dec(minimum),distinct:dec(weighted/4n),cells,actualLowUpper:dec(actualUpper),actualLowUpperPerK:dec(ce(actualUpper*S,K))},reference:{P3:dec(p3),P4:dec(p4),upper:dec(ref),boxes:box},adaptive:{K:dec(aK),incidence:dec(aL),distinct:dec(aL/4n),minZ:Number(minZ)/1e6,cells:acells},fixed197:{incidence:dec(fL),distinct:dec(fL/4n),cells:fcells},pointwiseChecks:checks,logCache:cache.size};
}
console.log(JSON.stringify(audit(),null,2));
