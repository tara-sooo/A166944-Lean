// Exact canonical Negative MIN coordinate/prime tile audit. Run: node research/time-reversal/aligned_prime_tiles_audit.mjs
function audit(){
 const ck=(b,s)=>{if(!b)throw Error(s)};
 const mod=(a,p)=>((a%p)+p)%p;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c}return a};
 const lpfOdd=(d)=>{while(d%2===0&&d>0)d/=2;if(d<=1)return 1;for(let p=3;p*p<=d;p+=2)if(d%p===0)return p;return d};
 const orig=(x,n)=>lpfOdd(gcd(n+1-(mod(n+1,2)?2:0),x+(mod(n+1,2)?-1:1)));
 const result=[];let total={roots:0,ticks:0,moves:0,aligned:0,cutRootIncidences:0,phaseChecks:0,partitionChecks:0,entropyChecks:0,primeSlotChecks:0,mergedPairs:0};
 for(const [base,num,width] of [[1200,40,1000],[12000,80,1500],[120000,120,2000],[1200000,160,3000]]){
  let roots=[],a0=base,u0=3-3*a0/2,Klo=u0,Khi=u0+width,B=0;
  for(let i=0;i<num;i++){
   let A=a0+6*i,x=A,n=3-A/2,u=n-x,tiles=[],start=u,ns=n,counts=new Map();
   while(u<=Khi){
    const p=orig(x,n),q=lpfOdd(gcd(u,n-(mod(n,2)?-1:1)));ck(p===q,"conjugacy");
    ck(mod(u,2)===mod(n,2),"parity");ck(3*n-u===2*n+x,"height");
    if(p>1){ck(u%p===0,"aligned prime start");ck(mod(n,2*p)===(mod(u,2)?2*p-1:p+1),"clock phase");total.moves++;total.aligned++}
    ck(3*n-u>=0,"source height");B=Math.max(B,3*n-u);
    tiles.push({u,n,p});counts.set(p,(counts.get(p)||0)+1);
    n++;x-=p-1;u+=p;ck(u===n-x,"end conjugacy");ck(3*n-u>=0,"landing height");B=Math.max(B,3*n-u);total.ticks++;
   }
   ck(u-start===tiles.reduce((s,z)=>s+z.p,0)&&n-ns===tiles.length,"tiling conservation");
   for(const q of [3,5,7,11,13,17,19,23,29]){
    let c=0;for(const z of tiles)c+=Math.floor((z.u+z.p)/q)-Math.floor(z.u/q);
    ck(c===Math.floor(u/q)-Math.floor(start/q)&&c>=(counts.get(q)||0),"slot conservation");total.primeSlotChecks++;
   }
   roots.push({A,tiles,i:0});total.roots++;
  }
  let prev=null,Hprev=null,Hfirst=null,mergerCuts=0,initialDistinct=null,lastDistinct=0,peakHigh=0,highPhaseMax=0;
  for(let K=Klo;K<=Khi;K++){
   let m=new Map(),perP=new Map(),now=[],h=0;
   for(const a of roots){
    while(a.tiles[a.i].u+a.tiles[a.i].p<=K)a.i++;
    let e=a.tiles[a.i];ck(e.u<=K&&K<e.u+e.p,"unique crossing");
    ck(e.u===e.p*Math.floor(K/e.p),"unique aligned start at cut");
    let key=e.u+":"+e.n+":"+e.p;now.push(key);m.set(key,(m.get(key)||0)+1);
    let s=perP.get(e.p)||new Set();s.add(e.n);perP.set(e.p,s);total.cutRootIncidences++;
   }
   let high=0;for(const [p,s] of perP){if(p>1){ck(s.size<=Math.floor(B/(6*p))+1,"phase capacity");total.phaseChecks++;if(p>=Math.sqrt(base)/4){high+=s.size;highPhaseMax=Math.max(highPhaseMax,s.size)}}}
   peakHigh=Math.max(peakHigh,high);
   for(const f of m.values())h-=f/num*Math.log(f/num);
   if(prev){let f=new Map();for(let i=0;i<num;i++){if(f.has(prev[i]))ck(f.get(prev[i])===now[i],"no split at cut");else f.set(prev[i],now[i]);total.partitionChecks++}
    ck(h<=Hprev+1e-10,"entropy monotone");total.entropyChecks++;if(h<Hprev-1e-10)mergerCuts++;
    // Exact entropy loss via parent masses, checked independently.
    let parents=new Map();for(let i=0;i<num;i++){let a=parents.get(now[i])||new Map();a.set(prev[i],(a.get(prev[i])||0)+1);parents.set(now[i],a)}
    let loss=0;for(const a of parents.values()){let sum=[...a.values()].reduce((x,y)=>x+y,0);for(const c of a.values())loss+=c/num*Math.log(sum/c)}
    ck(Math.abs(loss-(Hprev-h))<1e-9,"entropy merger identity");
   }else{Hfirst=h;initialDistinct=m.size}
   Hprev=h;prev=now;lastDistinct=m.size;
  }
  result.push({base,num,width,B,initialDistinct,lastDistinct,Hfirst,Hlast:Hprev,mergerCuts,peakHigh,highPhaseMax});
 }
 return {total,result}
}
console.log(JSON.stringify(audit(),null,2));
