// Exact lower/upper coefficient certificate; ordinary independently split linear weights and a variable pinned upper on product rows. No asymptotic simulation.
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
 function wuf(t){if(t<=E/15)return Math.floor((6*E-5*t)/10);if(t<=E/10)return Math.floor(E/2+t);if(t<=3*E/14)return Math.floor((5*E-2*t)/8);if(t<=E/4)return Number(fl(B(3*E+2*t),6n));if(t<=2*E/7)return Number(fl(B(2*E-t),3n));if(t<=2*E/5)return Number(fl(B(2*E+t),4n));return E-t;}
 function wul(l,r){let d=Math.min(wuf(l),wuf(r));for(const t of [E/15,E/10,3*E/14,E/4,2*E/7,2*E/5])if(l<t&&t<r)d=Math.min(d,wuf(t));return d-slack;}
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
 const z=300300,sw=588000;
 function primeLower(a){
  let p=lower(D0,z),cells=0;
  const ts=cuts(z,Math.min(a,sw),105);
  for(let i=1;i<ts.length;i++){const l=ts[i-1],r=ts[i];
   const lev=Math.min(Math.floor((E+l)/2),Math.floor((2*E-3*r)/2))-slack;
   const d=lev-r;
   assert(2*r<lev&&d>0&&d<=3*l,"special-factor support and upper plateau "+l);
   p-=ce(2n*B(E)*log(r,l)[1],B(d));cells++;
  }
  if(a>sw){assert(a<E/3,"switched row minimum");p-=ce(2n*B(E)*(maUpper(sw)-maLower(a)),B(DU));p+=triSaving(sw,a).s;}
  return {p,cells};
 }
 function semipos(c,a){return c===E/2?0n:semilower(c,E/2,a,false);}

 let pinChecks=0,rowWins=0,rowCalls=0;
 const cacheRow=new Map();
 function pinCap(l,r,q){
  const x=l-slack;let best=0;
  const y=Math.min(E-2*r,Math.floor((2*E-2*r)/5))-slack;
  if(y>=0&&Math.max(x,y)>=q+slack){assert(x>0&&2*r+y<E&&2*r+5*y<2*E,"ordinary");best=x+y;pinChecks++;}
  const z3=Math.min(Math.floor((E-2*r-q)/2),Math.floor((2*E-2*r-5*q)/2))-slack;
  if(z3>0){assert(x>0&&2*r+q+2*z3<E&&2*r+5*q+2*z3<2*E,"Q2 pin");best=Math.max(best,x+q+z3);pinChecks++;}
  const y2=Math.min(E-2*r-2*q,Math.floor((2*E-2*r-2*q)/5))-slack;
  if(y2>0){assert(x>0&&2*r+y2+2*q<E&&2*r+5*y2+2*q<E*2,"Q3 pin");best=Math.max(best,x+q+y2);pinChecks++;}
  return best-q;
 }
 function improved(l,r,a,phase){
  const key=[l,r,a,phase].join("/");if(cacheRow.has(key))return cacheRow.get(key);
  rowCalls++;
  const d=level(l,r,phase),old=d<=2*a?0n:lower(d,a);let best=old;
  const starts=[304500,315000,325500,336000,357000,378000,399000,420000,441000,Math.max(304500,2*d-E+2*slack)];
  const zs=[...new Set(starts.filter(z=>z<a&&d>2*z&&d<4*z))].sort((x,y)=>x-y);
  if(zs.length){
    const qs=[...new Set([...cuts(zs[0],a,525),...zs])].sort((x,y)=>x-y);
    let penalty=0n;
    for(let i=qs.length-1;i>0;i--){
      const lq=qs[i-1],rq=qs[i],res=Math.min(pinCap(l,r,rq),3*lq-slack);
      if(res<=0)break;
      assert(res<3*lq,"upper plateau");
      penalty+=ce(2n*B(E)*log(rq,lq)[1],B(res));
      if(zs.includes(lq)){const cand=lower(d,lq)-penalty;if(cand>best)best=cand;}
    }
  }
  if(best>old)rowWins++;
  cacheRow.set(key,best);return best;
 }
 function semiImp(l,r,a,phase){
  if(l>=r)return 0n;
  let s=0n;const v=cuts(l,r,525);for(let i=1;i<v.length;i++)s+=fl(mass(v[i-1],v[i])[0]*improved(v[i-1],v[i],a,phase),S);return s;
 }
 function triImp(l,a,phase){
  let s=0n;const v=cuts(l,E/3,525);for(let i=1;i<v.length;i++)s+=fl(m3cell(v[i-1],v[i])*improved(v[i-1],v[i],a,phase),S);return s;
 }
 function stat(a,c){
  const p=primeLower(a).p+semiImp(c,E/2,a,false)+(c<E/3?triImp(c,a,false):0n);
  const cap=3*a-slack;
  return p-upperBaseline(a,c<E/3?m3(c):m2(c))+triSaving(a,c,cap).s+semiSaving(E/3,c,cap);
 }
 function phase(a,c,b){
  const p=primeLower(a).p+semiImp(b,E/2,a,false)+fl(semiImp(c,b,a,true)+triImp(c,a,true),2n);
  const m=fl(m3(c)+m2(b),2n);
  return p-upperBaseline(a,m)+triSaving(a,c).s+fl(semiSaving(E/3,b),2n);
 }
 const statRows=[];
 for(const [a,c,min] of [[451500,709590,1500],[451500,709695,500],[432600,630000,1050000],[432600,680400,340000],[451500,701400,90000]]){
  const net=stat(a,c);assert(net>B(min)*S/1000000n,"static "+dec(net));statRows.push({a:a/E,c:c/E,net:dec(net),usable:min/1000000});
 }
 const ph=[];
 for(const [c,min] of [[588000,150000],[602700,28000],[604800,11000],[605850,3000],[606060,1500],[606270,100]]){
  const a=451500,net=phase(a,c,840000);assert(net>B(min)*S/1000000n,"phase "+dec(net));ph.push({a:a/E,c:c/E,b:.4,net:dec(net),usable:min/1000000});
 }
 const gap=[];
 for(const [a,max] of [[436800,1460000],[451500,1410000],[462000,1385000],[472500,1365000],[483000,1350000]]){
  const b=840000,cap=3*a-slack;
  const p=primeLower(a).p+semiImp(b,E/2,a,false);
  const net=upperBaseline(a,m2(b))-triSaving(a,b,cap).s-semiSaving(E/3,b,cap)-p;
  assert(net<B(max)*S/1000000n,"gap "+dec(net));gap.push({a:a/E,upper:dec(net),sufficient:max/1000000});
 }
 const a=614250;
 const p2=primeLower(a).p-ce(2n*B(E)*(maUpper(a)-m2(a)),B(DU))+triSaving(a,E/3).s;
 assert(p2>2n*S/1000n&&primeLower(624750).p>7n*S/1000n,"prime improvement");
 const direct=[];
 for(const [l,r,b,min] of [[420000,441000,625800,700],[462000,483000,624750,500],[567000,577500,608475,2000],[594300,595350,601650,280],[586950,588000,603750,250]]){
  const v=cuts(l,r,525);let coeff=0n,minimum=10n*S,maxD=0;
  for(let i=1;i<v.length;i++){const d=level(v[i-1],v[i],true);maxD=Math.max(maxD,d);const p=improved(v[i-1],v[i],b,true);minimum=minimum<p?minimum:p;coeff+=fl(mass(v[i-1],v[i])[0]*p,2n*S);}
  assert(maxD<2*b&&r<b,"beyond direct half-level, first pin isolated");
  assert(coeff>B(min)*S/1000000n,"direct phase "+dec(coeff));
  if(l===567000)assert(coeff>48n*40n*S/1000000n,"fixed AP .27 supply");
  if(l===594300)assert(coeff>48n*5n*S/1000000n,"fixed AP .283 supply");
  direct.push({l:l/E,r:r/E,b:b/E,coeff:dec(coeff),min:dec(minimum),maxBase:maxD/E,usable:min/1000000,mod420Lower:dec(coeff/48n)});
 }
 // Actual canonical HIGH supply with opposite rough .28975 and known phase.
 assert(190000+2*35000<270000 && 200000+2*40000<283000,"stopped HIGH hypotheses");
 const twin=[];
 for(const [theta,seed] of [[997710,1050000],[1034250,340000],[1046850,90000]]){
   const u=ce(4n*B(E)*log(E-theta,theta)[1],B(D0));
   assert(3n*u<2n*B(seed)*S/1000000n,"two thirds sufficient");
   twin.push({theta:theta/E,seed:seed/1000000,nonTwin:dec(u),requiredFraction:dec(ce(u*1000000n,B(seed)))});
 }
 return {statRows,ph,gap,prime2975:dec(primeLower(624750).p),primeP2_2925:dec(p2),direct,twin,pinChecks,rowWins,rowCalls,logCache:cache.size};
}

console.log(JSON.stringify(audit(),null,2));
