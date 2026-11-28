// Exact coefficient certificates for variable special-factor upper Buchstab subtraction, switched prime-row supply and bilateral consequences. Not a numerical proof of distribution theorems.
function audit(){
 const E=2100000,S=10n**25n,slack=210,D0=1199790,DU=1259790;
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const B=BigInt,fl=(a,b)=>a/b,ce=(a,b)=>(a+b-1n)/b;
 const dec=(v)=>{const sign=v<0n?"-":"";v=v<0n?-v:v;return sign+(v/S).toString()+"."+((v%S)/(10n**15n)).toString().padStart(10,"0");};
 const cache=new Map();
 function log(p,q){
   p=B(p);q=B(q);assert(p>0n&&q>0n,"log domain");
   if(p<q){const [l,h]=log(q,p);return [-h,-l];}
   const key=p+"/"+q;if(cache.has(key))return cache.get(key);
   const a=p-q,b=p+q,a2=a*a,b2=b*b;
   let x=a,y=b,lo=0n;const N=64;
   for(let j=0;j<N;j++){lo+=2n*fl(S*x,y*B(2*j+1));x*=a2;y*=b2;}
   const tail=ce(2n*S*x*b2,y*B(2*N+1)*(b2-a2));
   const ans=[lo,lo+2n*B(N)+tail];cache.set(key,ans);return ans;
 }
 function cuts(a,b,step=105){assert(Number.isInteger(a)&&Number.isInteger(b)&&a<=b,"integer cuts");const v=[a];while(v.at(-1)<b)v.push(Math.min(b,v.at(-1)+step));return v;}
 function min2(l,r){return Math.min(Number(fl(B(2*E+3*l),5n)),E-r)-slack;}
 function wuf(t){if(t<=E/4)return Number(fl(B(3*E+2*t),6n));if(t<=2*E/7)return Number(fl(B(2*E-t),3n));if(t<=2*E/5)return Number(fl(B(2*E+t),4n));return E-t;}
 function wul(l,r){let d=Math.min(wuf(l),wuf(r));for(const t of [E/4,2*E/7,2*E/5])if(l<t&&t<r)d=Math.min(d,wuf(t));return d-slack;}
 function level(l,r,phase){return Math.max(min2(l,r),phase?wul(l,r):D0);}
 function lower(d,a,upper=false){assert(2*a<d&&d<4*a,"first lower formula");const [l,h]=log(d-a,a);return upper?ce(2n*B(E)*h,B(d)):fl(2n*B(E)*l,B(d));}
 function mass(l,r){return log(B(r)*B(E-l),B(l)*B(E-r));}
 function m2(z,upper=false){return S+log(E-z,z)[upper?1:0];}
 function m3cell(l,r){return fl(B(r-l)*B(E)*log(E-2*r,r)[0],B(r)*B(E-r));}
 function trMass(z){let s=0n;const a=cuts(z,E/3);for(let i=1;i<a.length;i++)s+=m3cell(a[i-1],a[i]);return s;}
 function m3(z){return m2(z)+trMass(z);}
 function semilower(l,r,a,phase){let s=0n;const v=cuts(l,r);for(let i=1;i<v.length;i++)s+=fl(mass(v[i-1],v[i])[0]*lower(level(v[i-1],v[i],phase),a),S);return s;}
 function trilower(l,a){let s=0n;const v=cuts(l,E/3);for(let i=1;i<v.length;i++)s+=fl(m3cell(v[i-1],v[i])*lower(level(v[i-1],v[i],true),a),S);return s;}
 function semiSaving(l,r,cap=E){if(l>=r)return 0n;let s=0n;const v=cuts(l,r);for(let i=1;i<v.length;i++){const d=Math.min(cap,min2(v[i-1],v[i]));if(d>DU)s+=fl(mass(v[i-1],v[i])[0]*2n*B(E)*B(d-DU),B(d)*B(DU));}return s;}
 function triSaving(a,lim,cap=E){let s=0n,cells=0;const step=525,ts=cuts(a,Math.min(lim,E/3),step);for(let i=1;i<ts.length;i++){const l=ts[i-1],r=ts[i];const end=Math.floor((E-r)/2);if(end<=r)continue;const us=cuts(r,end,step);for(let j=1;j<us.length;j++){const u=us[j-1],v=us[j],low=E-r-v,high=E-l-u;assert(l>=a&&u>=r&&v<=low,"ordered cell");const d=Math.min(cap,Math.max(DU,min2(l,r),min2(u,v),min2(low,high)));if(d<=DU)continue;
 s+=fl(S*2n*B(E)**2n*B(r-l)*B(v-u)*B(d-DU),B(DU)*B(d)*B(r)*B(v)*B(high));cells++;}}
 return {s,cells};}

 const om=561522n,N=100000,GL=[],GU=[];
 for(let i=0;i<=7*N;i++){if(i<N){GL[i]=GU[i]=0n;continue;}if(i<=2*N){GL[i]=GU[i]=S;continue;}GL[i]=GL[i-1]+GL[i-1-N]/B(i-N);GU[i]=GU[i-1]+ce(GU[i-N],B(i-1-N));assert(GL[i]<=GU[i],"Buchstab interval");}
 function maUpper(a){const j=Number(ce(B(N)*B(E),B(a)));assert(j<=7*N,"mass range");const m=GU[j];if(a<=2*E/7){const u=ce(S*om*B(E),1000000n*B(a));return m<u?m:u;}return m;}
 function maLower(a){return GL[Number(fl(B(N)*B(E),B(a)))];}
 function upperBaseline(a,m){return ce((maUpper(a)-m)*2n*B(E),B(DU));}
 const z=304500,sw=588000;
 function primeLower(a){
  let p=lower(D0,z),cells=0;
  const ts=cuts(z,Math.min(a,sw),105);
  for(let i=1;i<ts.length;i++){const l=ts[i-1],r=ts[i];
   const lev=Math.min(Math.floor((E+l)/2),Math.floor((2*E-3*r)/2))-slack;
   const d=lev-r;
   assert(2*r<lev&&d>0&&d<=3*l,"special-factor support and upper plateau "+l);
   p-=ce(2n*B(E)*log(r,l)[1],B(d));cells++;
  }
  if(a>sw){assert(a<E/3,"switched row minimum");p-=ce(2n*B(E)*(maUpper(sw)-maLower(a)),B(DU));}
  return {p,cells};
 }
 function semipos(c,a){return c===E/2?0n:semilower(c,E/2,a,false);}
 const A=432600;
 const stat=[];
 for(const [c,usable] of [[630000,1040000],[680400,335000],[701400,80000],[707700,13000],[708540,3000],[708750,1000]]){
  const p=primeLower(A).p+semipos(c,A)+(c<E/3?fl(trMass(c)*lower(D0,A),S):0n);
  const net=p-upperBaseline(A,c<E/3?m3(c):m2(c))+triSaving(A,c).s+semiSaving(E/3,c);
  assert(net>B(usable)*S/1000000n,"static "+c+" "+dec(net));stat.push({c:c/E,net:dec(net),usable:usable/1000000});
 }
 const pr=[];
 for(const [a,min] of [[432600,2070000],[483000,1500000],[567000,620000],[579600,480000],[609000,160000],[619500,50000],[623700,15000]]){
  const p=primeLower(a);assert(p.p>B(min)*S/1000000n,"prime "+a+" "+dec(p.p));pr.push({a:a/E,lower:dec(p.p),usable:min/1000000,cells:p.cells});
 }
 const asym=[];
 for(const [a,b,c,min] of [[483000,840000,642600,10000],[567000,945000,619500,20000],[571200,1050000,611100,10000]]){
  const p=primeLower(a).p+semipos(b,a),save=triSaving(a,E/3).s+semiSaving(E/3,c);
  const net=p-upperBaseline(a,m2(c))+save;
  assert(net>B(min)*S/1000000n,"asym "+a+" "+dec(net));asym.push({a:a/E,b:b/E,c:c/E,net:dec(net),usable:min/1000000});
 }
 const phase=[];
 for(const [a,b,c,min] of [[441000,840000,455700,1000],[443100,735000,651000,10000]]){
  assert(a<c,"phase cutoffs");
  const p=primeLower(a).p+semipos(b,a),m=fl(m2(c)+m2(b),2n);
  const net=p-upperBaseline(a,m)+triSaving(a,E/3).s+fl(semiSaving(E/3,b),2n);
  assert(net>B(min)*S/1000000n,"isolated phase "+dec(net));phase.push({a:a/E,b:b/E,c:c/E,net:dec(net),usable:min/1000000});
 }
 const general=[];
 for(const [a,b,c,min] of [[432600,840000,588000,130000],[432600,840000,600600,35000],[432600,840000,602700,17000],[432600,840000,604800,300],[432600,735000,672000,74000]]){
  const p=primeLower(a).p+semipos(b,a)+fl(semilower(c,b,a,true)+trilower(c,a),2n);
  const m=fl(m3(c)+m2(b),2n),net=p-upperBaseline(a,m)+triSaving(a,c).s+fl(semiSaving(E/3,b),2n);
  assert(net>B(min)*S/1000000n,"general phase "+dec(net));general.push({a:a/E,b:b/E,c:c/E,net:dec(net),usable:min/1000000});
 }
 const c=613200;
 const primeP2=primeLower(c).p-ce(2n*B(E)*(maUpper(c)-m2(c)),B(DU));
 assert(primeP2>6n*S/1000n,"prime/P2 direct "+dec(primeP2));
 const a=436800,b=840000,cap=3*a-slack;
 const gap=upperBaseline(a,m2(b))-triSaving(a,b,cap).s-semiSaving(E/3,b,cap)-(primeLower(a).p+semipos(b,a));
 assert(gap<146n*S/100n,"gap "+dec(gap));
 const twin=[];
 for(const [target,seed] of [[999600,1040000],[1034250,335000],[1046850,80000]]){
   const Knt=ce(4n*B(E)*log(E-target,target)[1],B(D0));
   assert(3n*Knt<2n*B(seed)*S/1000000n,"two thirds survival margin "+dec(Knt));
   twin.push({theta:target/E,seed:seed/1000000,nonTwin:dec(Knt)});
 }
 return {stat,pr,asym,phase,general,primeP2at292:dec(primeP2),gap208:dec(gap),M206upper:dec(maUpper(A)),twin,buchstabEntries:GU.length,logCache:cache.size};
}

console.log(JSON.stringify(audit(),null,2));
