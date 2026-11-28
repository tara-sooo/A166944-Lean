// Exact rational coefficient/support checks and finite squarefree prefix audit. Published preprint distribution inputs are not proved by this code.
function audit(){
 const E=1000000n,S=10n**25n,N=100000n;
 const assert=(x,m)=>{if(!x)throw Error(m)},ce=(x,y)=>(x+y-1n)/y;
 const dec=x=>Number(x)/Number(S),B=BigInt;
 const cache=new Map();
 function log(a,b){assert(a>=b&&b>0n,"log domain");const k=a+"/"+b;if(cache.has(k))return cache.get(k);let p=a-b,q=a+b,x=p,y=q,lo=0n;for(let j=0n;j<64n;j++){lo+=2n*S*x/(y*(2n*j+1n));x*=p*p;y*=q*q;}let ans=[lo,lo+64n+ce(2n*S*x*q*q,y*129n*(q*q-p*p))];cache.set(k,ans);return ans;}
 let GL=[],GU=[];for(let i=0;i<=700000;i++){if(i<100000){GL[i]=GU[i]=0n;continue;}if(i<=200000){GL[i]=GU[i]=S;continue;}GL[i]=GL[i-1]+GL[i-1-100000]/B(i-100000);GU[i]=GU[i-1]+ce(GU[i-1-100000],B(i-100001));assert(GL[i]<=GU[i],"Buchstab enclosure");}
 function M(t,hi=false){return hi?GU[Number(ce(N*E,t))]:GL[Number(N*E/t)]}
 const d0=499900n,dp=538200n,sl=300n;
 assert(13n*(dp+100n)<7n*E,"prime level");
 let capChecks=0;
 function level(l,r,mode){
   let d=d0;
   if(mode!==2&&l>=100200n&&r<=266400n){const b1=(E+l)/2n,b2=(2n*E-r)/3n,dd=(b1<b2?b1:b2)-sl;if(dd>d)d=dd;}
   if(mode!==2&&90n*l>31n*E&&220n*r<83n*E){const dd=(3n*E+6n*l)/10n-sl;if(dd>d)d=dd;}
   if(mode!==0&&r<=499000n){
     const s=l-200n,a=(2n*E-3n*r-s)/2n,b=(3n*E/2n-r-s)/5n,c=(3n*E-3n*r-2n*s)/7n;
     const q=[a,b,c].reduce((x,y)=>x<y?x:y)-200n;
     if(q>0n&&s>0n&&q+s-100n>d){
       assert(s<l&&2n*q+s+3n*r<2n*E&&5n*q+s+r<3n*E/2n&&7n*q+2n*s+3n*r<3n*E&&2n*r<E,"Theorem3.1 caps");
       assert(q<d0&&s<d0,"constant block fallback");
       d=q+s-100n;capChecks++;
     }
   }
   if(mode===2&&r<499000n){
    const s=l-200n,q=[(E-r)/2n,(E+2n*d0-3n*r)/4n,(2n*E+2n*d0-7n*r)/4n,(2n*E+2n*d0-6n*r)/5n].reduce((a,b)=>a<b?a:b)-200n;
    if(q>0n&&s>0n&&q+s-100n>d){assert(r+2n*q<E&&3n*r+4n*q<E+2n*d0&&7n*r+4n*q<2n*E+2n*d0&&6n*r+5n*q<2n*E+2n*d0&&q<d0&&s<l,"Theorem3.2 all dyadic blocks");d=q+s-100n;capChecks++}
   }
   return d;
 }
 function lower(d,a){assert(2n*a<d&&d<4n*a,"linear lower range");return 2n*E*log(d-a,a)[0]/d;}
 function mass(l,r){assert(l<r&&r<=E/2n,"least mass");const z=GL[Number(N*(E-r)/r)];return z*(r-l)*E/(r*(E-r));}
 function cuts(l,r){const out=[l];while(out.at(-1)<r){let v=out.at(-1)+50n;out.push(v<r?v:r);}return out;}
 function pos(l,r,a,mode){if(l>=r)return 0n;let z=0n;const cs=cuts(l,r);for(let i=1;i<cs.length;i++){const u=cs[i-1],v=cs[i],d=level(u,v,mode);z+=mass(u,v)*lower(d,a)/S;}return z;}
 function save(l,r,a,mode){if(l>=r)return 0n;let z=0n;const cs=cuts(l,r);const b=2n*E*S/d0,cap=3n*a-100n;assert(cap>=d0,"upper baseline");for(let i=1;i<cs.length;i++){const u=cs[i-1],v=cs[i];let d=level(u,v,mode);if(d>cap)d=cap;const sv=b-ce(2n*E*S,d);if(sv>0n)z+=mass(u,v)*sv/S;}return z;}
 function baseline(a,m){return ce(2n*E*(M(a,true)-m),d0);}
 function net(a,c,mode){return lower(dp,a)+pos(c,E/2n,a,mode)-baseline(a,M(c))+save(a,c,a,mode);}
 const stat=[];for(const [c,mode,min] of [[300000n,0,80000n],[302300n,0,3000n],[305000n,1,50000n],[306000n,1,20000n],[306400n,1,9000n],[306500n,1,6000n],[306600n,1,3000n]]){
 const a=195000n,z=net(a,c,mode);assert(z>min*S/E,"static "+c);stat.push({c:Number(c)/1e6,mode,net:dec(z),usable:Number(min)/1e6});
 }
 const fallback=[];for(const c of [290000n,295000n,300000n,302000n])fallback.push({c:Number(c)/1e6,net:dec(net(195000n,c,2))});
 const phase=[];for(const [c,min] of [[225000n,690000n],[240000n,240000n],[245000n,100000n],[248000n,24000n]]){
 const a=195000n,b=400000n,m=(M(c)+M(b))/2n;
 const z=lower(dp,a)+pos(b,E/2n,a,1)+pos(c,b,a,1)/2n-baseline(a,m)+save(a,c,a,1)+save(c,b,a,1)/2n;
 assert(z>min*S/E,"phase");phase.push({c:Number(c)/1e6,net:dec(z),usable:Number(min)/1e6});
 }
 const direct=[];for(const [l,r,b,min] of [[195000n,205000n,295000n,2900000n],[260000n,266000n,288000n,450000n],[265900n,266300n,288500n,7000n]]){
  const cs=cuts(l,r);let z=0n,md=E;for(let i=1;i<cs.length;i++){let u=cs[i-1],v=cs[i],d=level(u,v,0);if(d<md)md=d;assert(2n*b<d&&r<b,"direct high");z+=log(v*(E-u),u*(E-v))[0]*lower(d,b)/(2n*S);}
  assert(z>min*S/1000000000n,"direct lower");direct.push({l:Number(l)/1e6,r:Number(r)/1e6,b:Number(b)/1e6,lower:dec(z),usable:Number(min)/1e9,minLevel:Number(md)/1e6});
 }
 assert(180000n+2n*40000n<265900n&&160000n+2n*40000n<248000n,"stopped margins");
 const gap=-net(208000n,400000n,1);assert(gap<238n*S/100n,"gap");
 // Integer-exponent model of the ordinary support greedy grouping.
 let grouping=0;
 function walk(v,sum,last){if(v.length){for(let a=0;a<=40;a++){let x=a,y=40-a;for(let p of v){if(p<=x)x-=p;else if(p<=y)y-=p;else throw Error("greedy failed");}grouping++;}}if(v.length===5)return;for(let p=1;p<=last&&sum+2*p<=40;p++)walk([...v,p],sum+p,p);}
 walk([],0,20);
 // Squarefree prefix witness: two parity classes, one consecutive-HIGH block guaranteed.
 const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
 let ps=[],G=[0],Q0=105;
 for(const phase of [1,3,1]){let p=Math.max(13,3*(G.at(-1)+ps.length)+1);for(;;p++){if(p%Q0!==1||p%4!==phase||!prime(p))continue;let g=G.at(-1)+p-1;if(ps.some((q,j)=>[1,q-1].includes(((G[j]-1-g)%q+q)%q)))continue;break;}ps.push(p);G.push(G.at(-1)+p-1);}
 const Z=4*ps.at(-1)+1,pr=[];for(let p=2;p<=Z;p++)if(prime(p))pr.push(p);
 const residues=new Map(),mod=(a,p)=>((a%p)+p)%p;
 for(let q of pr){let f=Array.from({length:G.length},(_,j)=>[G[j]-1,G[j]+1]).flat();let j=ps.indexOf(q);if(q===2){residues.set(q,0);continue;}if(j>=0){let a=mod(G[j]-1,q);assert(f.every((v,i)=>i===2*j||mod(v,q)!==a),"pin unique");residues.set(q,a);}else{let a=0;while(f.some(v=>mod(v,q)===a))a++;assert(a<q,"local admissibility");residues.set(q,a);}}
 const words=[];let ticks=0;
 for(let A4 of [0,2]){let h=3,g=0,word=[];while(word.length<ps.length){let x4=mod(A4-g,4),s=mod(h+1-x4/2,2)===0?1:-1;let v=Math.abs(2*h+3*s);let p=pr.find(q=>q>2&&v%q===0&&mod(residues.get(q)-g+s,q)===0);if(p){g+=p-1;h+=1-(p-1)/2;assert(p===ps[word.length]&&[0,p].includes(h),"exact word");word.push({p,h});}else h++;ticks++;assert(h>=0&&h<2*ps.at(-1),"height");}assert(word.some(e=>e.h===e.p),"HIGH");words.push({A4,word});}
 return {stat,fallback,phase,direct,gap:dec(gap),capChecks,logCache:cache.size,grouping,prefix:{ps,Z,primeClasses:pr.length,words,ticks}};
}
console.log(JSON.stringify(audit(),null,2));
