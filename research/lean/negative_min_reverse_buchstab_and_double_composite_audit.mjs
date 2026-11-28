// Exact coefficient audit for reverse Buchstab upper, P4 savings and near-square double-composite mixed-sieve capacity. Inherited analytic estimates not independently proved here.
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

 const upCache=new Map(),fuCache=new Map();
 let upWins=0,upCalls=0,lowPinCells=0,upGridCells=0,quadCells=0;
 const baseU=fl(2n*B(E)*S,B(DU));
 function U(d,z){
   const key=d+"/"+z;if(fuCache.has(key))return fuCache.get(key);
   assert(d>z&&d<5*z,"upper range");let a=S;
   if(d>3*z){const v=cuts(3*z,d,525);for(let i=1;i<v.length;i++){const l=v[i-1],r=v[i];a+=ce(B(r-l)*log(r-2*z,z)[1],B(l-z));upGridCells++;}}
   const ans=ce(2n*B(E)*a,B(d));fuCache.set(key,ans);return ans;
 }
 function rowU(l,r,cap){
   const key=[l,r,cap].join("/");if(upCache.has(key))return upCache.get(key);
   // No saving: baseline available via least source prime or direct .333..4 slice.
   const fallback=ce(2n*B(E)*S,B(DU));
   if(r>E/2){upCache.set(key,fallback);return fallback;}
   const d=Math.min(cap,Math.max(r<=E/3?DU:D0,min2(l,r)));
   if(d<DU){upCache.set(key,fallback);return fallback;}
   const old=ce(2n*B(E)*S,B(d));let best=old;upCalls++;
   const end=436800;
   const starts=[262500,273000,283500,294000,304500,315000,325500,336000,346500,357000,367500,378000,388500,399000,409500,420000,430500].filter(z=>z<end&&d<5*z);
   if(starts.length){const vs=[...new Set([...cuts(starts[0],end,525),...starts])].sort((a,b)=>a-b);let low=0n;
    for(let i=vs.length-1;i>0;i--){const u=vs[i-1],v=vs[i],e=Math.min(pinCap(l,r,v),4*v-slack);
      if(e>2*v){low+=fl(log(v,u)[0]*lower(e,v),S);lowPinCells++;}
      if(starts.includes(u)){const cand=U(d,u)-low;if(cand<best)best=cand;}
    }}
   assert(best>0n,"positive upper");if(best<old)upWins++;upCache.set(key,best);return best;
 }
 function semiNew(a,b,cap){if(a>=b)return 0n;assert(b<=2*E/5,"baseline semis");let s=0n;
  const vs=[...new Set([...cuts(a,b,525),...(a<E/3&&E/3<b?[E/3]:[])])].sort((a,b)=>a-b);
  for(let i=1;i<vs.length;i++){const l=vs[i-1],r=vs[i];assert(r<=E/3||min2(l,r)>=DU,"baseline semis");
    const sv=baseU-rowU(l,r,cap);if(sv>0n)s+=fl(mass(l,r)[0]*sv,S);}return s;
 }
 function triNew(a,b,cap){let s=0n,ns=0;const ts=cuts(a,Math.min(b,E/3),525);
  for(let i=1;i<ts.length;i++){const l=ts[i-1],r=ts[i],end=Math.floor((E-r)/2);if(end<=r)continue;
   const us=cuts(r,end,525);for(let j=1;j<us.length;j++){const u=us[j-1],v=us[j],lo=E-r-v,hi=E-l-u;assert(l>=a&&u>=r&&v<=lo,"ordered triple");
    const upper=[rowU(l,r,cap),rowU(u,v,cap),rowU(lo,hi,cap)].reduce((a,b)=>a<b?a:b),sv=baseU-upper;
    if(sv>0n){s+=fl(sv*B(E)*B(r-l)*B(v-u),B(r)*B(v)*B(hi));ns++;}}}return {s,ns};
 }
 function quadNew(a,cap){if(a>=E/4)return 0n;let s=0n;const ts=cuts(a,E/4,2100);
   for(let i=1;i<ts.length;i++){const l=ts[i-1],r=ts[i],end=Math.floor((E-r)/3),sv=baseU-rowU(l,r,cap);
    if(end<=r||sv<=0n)continue;const us=cuts(r,end,2100);
    for(let j=1;j<us.length;j++){const u=us[j-1],v=us[j],end2=Math.floor((E-r-v)/2);if(end2<=v)continue;
      const ws=cuts(v,end2,2100);for(let k=1;k<ws.length;k++){const w=ws[k-1],x=ws[k],hi=E-l-u-w;
        assert(u>=r&&w>=v&&x<=E-r-v-x,"ordered quad");s+=fl(sv*B(E)*B(r-l)*B(v-u)*B(x-w),B(r)*B(v)*B(x)*B(hi));quadCells++;}}}return s;
 }
 const a=451500,cap=3*a-slack,st=[];
 const t=triNew(a,E/3,cap).s,old=triSaving(a,E/3,cap).s,quad=quadNew(a,cap);
 for(const [c,min] of [[709800,2000],[709905,1000],[710010,200]]){
  const pos=primeLower(a).p+semiImp(c,E/2,a,false),sm=semiNew(a,c,cap),net=pos-upperBaseline(a,m2(c))+t+sm+quad;
  assert(net>B(min)*S/1000000n,"static "+dec(net));
  st.push({c:c/E,net:dec(net),usable:min/1000000,triSaving:dec(t),oldTri:dec(old),semiSaving:dec(sm),oldSemi:dec(semiSaving(E/3,c,cap)),quad:dec(quad)});
 }
 const gaps=[];
 for(const [a,max] of [[436800,1455000],[451500,1405000],[483000,1350000]]){
   const c=840000,cap=3*a-slack,g=upperBaseline(a,m2(c))-triNew(a,E/3,cap).s-semiNew(a,c,cap)-quadNew(a,cap)-(primeLower(a).p+semiImp(c,E/2,a,false));
   assert(g<B(max)*S/1000000n,"correction gap "+dec(g));gaps.push({a:a/E,gap:dec(g),sufficient:max/1000000});
 }
 const phase=[],b=840000;
 for(const [c,min] of [[606270,3000],[606480,1400],[606585,600]]){
   const p=primeLower(a).p+semiImp(b,E/2,a,false)+fl(semiImp(c,b,a,true)+triImp(c,a,true),2n),m=fl(m3(c)+m2(b),2n);
   const n=p-upperBaseline(a,m)+triNew(a,c,cap).s+semiNew(a,c,cap)+fl(semiNew(c,b,cap),2n)+quad;
   assert(n>B(min)*S/1000000n,"phase "+dec(n));phase.push({c:c/E,net:dec(n),usable:min/1000000});
 }
 const rows=[];for(const t of [420000,451500,483000,525000,630000,735000,787500]){
  const l=t,r=t+525,d=Math.max(r<=E/3?DU:D0,min2(l,r)),u=rowU(l,r,E);rows.push({t:t/E,upper:dec(u),old:dec(ce(2n*B(E)*S,B(d)))});
 }
 assert(rowU(420000,420525,E)<328n*S/100n,"row .2 improved");
 const db=31290,zb=10500;
 assert(E/2+db<E*515/1000&&2*zb<db&&db<3*zb,"mixed modulus slack and plateau");
 const pp=[];
 for(const [theta,limit] of [[1049790,7300],[1049979,73]]){
  const L=log(E/2,theta)[1],coef=ce(4n*B(E)**2n*L*L,B(db)**2n*S),nt=ce(4n*B(E)*log(E-theta,theta)[1],B(D0));
  assert(coef<B(limit)*S/10000000n,"quadratic cap");
  pp.push({theta:theta/E,doubleComposite:dec(coef),usableUpper:limit/10000000,oldAllNonTwin:dec(nt),fractionOf334Seed:dec(ce(B(limit)*S,900000n))});
 }
 // At H=R^.4999, exclude fixed-multiple least-prime strip to H'=R^.499902.
 // Use a finer rational grid for this separate log ratio.
 const T=1000000n,th=499900n,th2=499902n;
 const strip=ce(4n*B(E)*log(th2*(T-th),th*(T-th2))[1],B(D0));
 assert(strip<6n*S/100000n,"terminal strip <.00006");
 assert(S/1000n-7300n*S/10000000n-6n*S/100000n>2n*S/10000n,"prime-containing continuation");
 assert(625000<230000+4*100000,"three pins and least .1 exceed ideal cap");
 return {st,gaps,phase,rows,pp,strip:dec(strip),upCalls,upWins,lowPinCells,upGridCells,quadCells,pinChecks,logCache:cache.size};
}

console.log(JSON.stringify(audit(),null,2));
