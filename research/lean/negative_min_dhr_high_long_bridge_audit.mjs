// Exact DHR exponent budgets, tiny-block diagonal bounds, and phase absorption audit; finite residue representatives are not prime-population evidence.
function audit(){
 const chk=(x,m)=>{if(!x)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 function eg(a,b){if(!b)return[a,1n,0n];let[d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
 function crt(a,m,b,n){let[d,u]=eg(m,n);chk(d===1n,"CRT");return mod(a+m*mod((b-a)*u,n),m*n)}
 // All budgets in units 1/100000.
 const E=100000n,p=18980n,c=18981n,Dh=80995n,Dm=10n,v=3n,smallPins=5n;
 chk(p+Dh+Dm+2n*v+smallPins<E,"strict combined level budget");
 chk(Dh*10000n>42670n*c,"DHR s>4.2670");
 // f_2(s)>=1-(beta/s)^2, beta<=4.2665. Use s=4.2670.
 chk((42670n**2n-42665n**2n)*10000n>42670n**2n,"f2>1e-4");
 const tauDen=10000000n,C2=20n;
 chk(8n*C2*(tauDen+1n)*10000n<tauDen*tauDen,"two small-block defects < half f margin");
 // Tiny block exact independent Bernoulli test of clipped linear diagonal parameter.
 const primes=[101n,103n,107n,109n,113n,127n,131n,137n],nu=[4n,6n,8n,4n,6n,8n,10n,4n];
 const ticks=[1n,2n,3n,2n,1n,3n,4n,1n],Z=100n,den=primes.reduce((a,b)=>a*b,1n);
 let mass=0n,A=0n,B=0n,S=0n,pen=0n,bound=0n,subsetChecks=0;
 for(let mask=0;mask<1<<primes.length;mask++){
  let m=1n,x=0n;
  for(let j=0;j<primes.length;j++){if(mask>>j&1){m*=nu[j];x+=ticks[j]}else m*=primes[j]-nu[j]}
  let z=x<Z?Z-x:0n;mass+=m;A+=m*z;B+=m*z*z;S+=m*x;subsetChecks++;
 }
 chk(mass===den&&A>=den*Z-S&&B*den>=A*A,"clipped mean and Jensen");
 for(let j=0;j<primes.length;j++){
  let sum=0n;
  for(let mask=0;mask<1<<primes.length;mask++){
   if(mask>>j&1)continue;
   let m=1n,x=0n;
   for(let i=0;i<primes.length;i++)if(i!==j){if(mask>>i&1){m*=nu[i];x+=ticks[i]}else m*=primes[i]-nu[i]}
   let z=x<Z?Z-x:0n,z1=x+ticks[j]<Z?Z-x-ticks[j]:0n;
   sum+=m*(z-z1)**2n;
  }
  pen+=nu[j]*sum;bound+=nu[j]*(den/primes[j])*ticks[j]**2n;
 }
 chk(pen<=bound,"tiny penalty Lipschitz");
 chk((B-pen)*den>=A*A-bound*den,"relative lower identity bound");
 // Successive p phases; first post-word event absorbs the unknown small height offset.
 const labels=[1009n,3001n,10009n],r=13n,q=37n;
 const isPrime=n=>{for(let i=2n;i*i<=n;i++)if(n%i===0n)return false;return n>=2n};
 chk(labels.every(t=>isPrime(t)&&t%4n===1n),"finite phase labels");
 let states=[{p:1n,M:4n,off:0n}],parents=0,phaseChecks=0,counts=[],G=[0n];
 for(let i=0;i<labels.length;i++){
  let t=labels[i],all=[],min=Infinity,max=0;
  for(const row of states){
   let cnt=0;
   for(let a=1n;a<t;a++){
    // finite proxy of O(Gmax) excluded spatial classes for previous sources
    if([0n,2n,4n].some(g=>[0n,q-1n,q+r-2n].some(s=>mod(a+g+G[i]+s-1n,t)===0n||mod(a+g+G[i]+s-3n,t)===0n)))continue;
    let p=crt(row.p,row.M,a,t),w=mod((3n*t-1n)/2n-p-row.off,2n*t)||2n*t;
    if(10n*w<11n*t||10n*w>14n*t)continue;
    let off=row.off+w-(t-1n)/2n;all.push({p,M:row.M*t,off});cnt++;phaseChecks++;
   }
   chk(BigInt(cnt)*10n>=t-1n,"uniform conditional phase fraction");
   min=Math.min(min,cnt);max=Math.max(max,cnt);parents++;
  }
  counts.push({label:String(t),parents:states.length,min,max,children:all.length});
  const stride=Math.max(1,Math.floor(all.length/100));states=all.filter((_,i)=>i%stride===0).slice(0,100);
  G.push(G.at(-1)+t-1n);
 }
 let replay=0,absorb=0,positive=0;
 for(const row of states){
  const p=row.p+row.M*1000000n;
  let ref=p;
  const waits=[];
  for(const t of labels){const w=mod((3n*t-1n)/2n-ref,2n*t)||2n*t;waits.push(w);ref+=w-(t-1n)/2n}
  chk(ref===p+row.off,"reference offset");
  for(const delta of [-80n,-20n,0n,20n,80n]){
   let h=p+delta,refh=p;
   for(let i=0;i<labels.length;i++){
    const t=labels[i],w=mod((3n*t-1n)/2n-h,2n*t)||2n*t;
    if(i===0){chk(w===waits[i]-delta,"no first phase wrap");absorb++}else chk(w===waits[i],"subsequent exact wait");
    const newh=h+w-(t-1n)/2n;refh+=waits[i]-(t-1n)/2n;
    chk(newh===refh&&newh-h>=t/2n,"positive increment and exact absorption");positive++;h=newh;replay++;
   }
   chk(h===ref&&h>p,"positive total after arbitrary compact offset");
  }
 }
 return{budgetUnits:String(E-p-Dh-Dm-2n*v-smallPins),DHRratio:Number(Dh)/Number(c),f2Lower:1-(42665/42670)**2,subsetChecks,tinyUpperRatio:Number(B*den)/Number(A*A),tinyLowerRatio:Number((B-pen)*den)/Number(A*A),phaseParents:parents,phaseChecks,counts,replay,absorb,positive};
}
console.log(JSON.stringify(audit(),null,2));
