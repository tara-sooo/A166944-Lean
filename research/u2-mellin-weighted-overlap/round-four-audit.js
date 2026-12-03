"use strict";
function rationalAudit(){
 const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
 const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
 const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<0n?a:b,max=(a,b)=>cmp(a,b)>0n?a:b,pow=(a,k)=>F(a[0]**BigInt(k),a[1]**BigInt(k));
 const one=F(1),two=F(2),a=F(251,1000),b=F(69,200),tmax=sub(one,mul(two,a)),mid=F(3,8),n=512,G=10000000000n;
 const h=t=>min(sub(one,t),div(add(two,mul(F(3),t)),F(5)));
 function logBounds(z){if(cmp(z,F(0))<0n||cmp(z,one)>=0n)throw Error("z");let s=F(0);for(let k=0;k<5;k++)s=add(s,div(mul(two,pow(z,2*k+1)),F(2*k+1)));return [s,add(s,div(mul(two,pow(z,11)),mul(F(11),sub(one,mul(z,z)))))];}
 function cells(l,r,fn,up){let step=div(sub(r,l),F(n)),sum=0n;for(let j=0;j<n;j++){let x=add(l,mul(step,F(j))),y=add(x,step);let t=mul(step,fn(x,y));let z=t[0]*G/t[1];if(up&&t[0]*G%t[1])z++;sum+=z}return sum;}
 let low=0n;for(let [l,r] of [[b,mid],[mid,tmax]])low+=cells(l,r,(x,y)=>{let mn=min(h(x),h(y)),mx=max(h(x),h(y)),z=div(sub(mn,mul(two,a)),mn);return div(mul(two,logBounds(z)[0]),mul(mx,mul(y,sub(one,x))))},false);
 let up=cells(a,F(1,3),(x,y)=>{let z=div(sub(one,mul(F(3),x)),sub(one,x));return div(mul(two,logBounds(z)[1]),mul(h(x),mul(x,sub(one,y))))},true);
 if(low-up<=G/50n)throw Error("gap <= 1/50");
 return {a:"251/1000",b:"69/200",tmax:"249/500",cellsPerPiece:n,grid:G.toString(),lowerNumerator:low.toString(),upperNumerator:up.toString(),gapNumerator:(low-up).toString(),lower:Number(low)/Number(G),upper:Number(up)/Number(G),gap:Number(low-up)/Number(G)};
}
function finiteAudit(){
 const scales=[10000,100000,1000000],N=2*scales.at(-1)+2,sp=new Int32Array(N+1),omega=new Uint8Array(N+1),pr=[];
 for(let p=2;p<=N;p++)if(!sp[p]){pr.push(p);for(let n=p;n<=N;n+=p)if(!sp[n])sp[n]=p}
 for(let n=2;n<=N;n++)omega[n]=1+omega[n/sp[n]];
 const mod=(a,m)=>(a%m+m)%m;
 const inv=(a,m)=>{let b=m,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1)throw Error("inverse");return mod(u,m)};
 const check=(ok,s)=>{if(!ok)throw Error(s)};
 const ceilPow=(X,num,den)=>{let x=Math.floor(X**(num/den));const m=BigInt(X)**BigInt(num);while(BigInt(x)**BigInt(den)<m)x++;while(BigInt(x-1)**BigInt(den)>=m)x--;return x};
 const floorPow=(X,num,den)=>{let x=ceilPow(X,num,den);return BigInt(x)**BigInt(den)===BigInt(X)**BigInt(num)?x:x-1};
 const factor=n=>{let f=[];while(n>1){f.push(sp[n]);n/=sp[n]}return f};
 let out=[];
 for(const X of scales){
  const al=floorPow(X,251,1000),bl=floorPow(X,69,200),hi=floorPow(X,249,500),w=bl;
  const Q=pr.filter(p=>p>bl&&p<=hi),U=pr.filter(p=>p>al&&p<=w),pairMaps=[new Map(),new Map()],all=[],totals=[];
  const first=6*(Math.floor(X/6)+1),last=6*Math.floor(2*X/6);
  for(let i=0;i<2;i++){
   const e=i===0?1:-1,counts={supply:0,prime:0,semiprime:0,forced:0,bothRough:0,top:0},forced=[];
   for(let x=first;x<=last;x+=6){
    let n=x+e,m=x-e,q=sp[n],u=sp[m];if(omega[n]!==2||q<=bl||q>hi||n/q<=q||u<=al||omega[m]>2||omega[m]===2&&m/u===u)continue;
    counts.supply++;if(omega[m]===1)counts.prime++;else counts.semiprime++;
    if(u>w){counts.bothRough++;continue}
    const r=n/q,v=m/u;check(omega[m]===2&&u<q&&q<r&&r<v,"ordered real factors");
    check(q*r-u*v===2*e,"shift");
    const key=q+":"+u;pairMaps[i].set(key,(pairMaps[i].get(key)||0)+1);
    counts.forced++;if(u>w/Math.log(X))counts.top++;
    forced.push({x,e,q,r,u,v});all.push({x,e,q,r,u,v})
   }
   let crtCount=0,used=0,cellChecks=0,maxMultiplicity=0;
   for(const q of Q)for(const u of U){
    const s=mod(-e*inv(6,q),q),t=mod(e*inv(6,u),u),k0=s+q*mod((t-s)*inv(q,u),u),M=q*u;
    let k=k0+M*(Math.floor((X/6-k0)/M)+1),count=0;
    for(;k<=2*X/6;k+=M){const x=6*k,r=(x+e)/q,v=(x-e)/u;check(Number.isInteger(r)&&Number.isInteger(v),"CRT");if(r>q&&v>u&&sp[r]===r&&sp[v]===v)count++}
    check(count===(pairMaps[i].get(q+":"+u)||0),"pair count");
    const raw=Math.max(0,Math.floor((2*X/6-k0)/M)-Math.floor((X/6-k0)/M));
    check(count<=raw,"exact capacity");
    if(count){used++;crtCount+=count;maxMultiplicity=Math.max(maxMultiplicity,count)}
    cellChecks++;
   }
   check(crtCount===counts.forced&&counts.prime+counts.semiprime===counts.supply&&counts.forced+counts.bothRough===counts.supply,"totals");
   totals.push({e,...counts,used,cellChecks,maxMultiplicity,distinctU:new Set(forced.map(x=>x.u)).size,distinctQ:new Set(forced.map(x=>x.q)).size})
  }
  // Seek a locally fully covered interval with real required pairs in BOTH orientations.
  let control=null;
  const byX=new Map();for(const r of all){if(!byX.has(r.x))byX.set(r.x,[]);byX.get(r.x).push(r)}
  outer:for(const H of [120,60,30,18,12])for(let J=first-6;J+H<=last;J+=6){
   let rows=[],ok=true,rough=0;
   for(let x=J+6;x<=J+H;x+=6){const p=sp[x-1],q=sp[x+1];if(Math.min(p,q)>w){ok=false;break}if(Math.min(p,q)>al)rough++;if(byX.has(x))rows.push(...byX.get(x))}
   if(ok&&rows.some(r=>r.e===1)&&rows.some(r=>r.e===-1)){control={J,H,rough,rows,allWitnesses:[]};for(let x=J+6;x<=J+H;x+=6){let f=factor(x-1),g=factor(x+1);control.allWitnesses.push({x,minus:f,plus:g,witness:Math.min(f[0],g[0])})}break outer}
  }
  // For each common pair in the two orientations, verify congruence of every reflected center sum.
  let reflectionChecks=0;
  const plus=new Map();for(const r of all.filter(r=>r.e===1)){let key=r.q+":"+r.u;if(!plus.has(key))plus.set(key,[]);plus.get(key).push(r.x)}
  for(const r of all.filter(r=>r.e===-1))for(const x of plus.get(r.q+":"+r.u)||[]){check((x+r.x)%(6*r.q*r.u)===0,"reflection");reflectionChecks++}
  out.push({X,al,bl,hi,w,totals,reflectionChecks,control})
 }
 return out;
}
console.log(JSON.stringify({rational:rationalAudit(),finite:finiteAudit()},null,2));
