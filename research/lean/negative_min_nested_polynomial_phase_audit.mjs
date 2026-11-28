// Finite phase and spatial-pin audit for descending polynomial labels; analytic lower is in companion note.
function audit(){
 const check=(b,m)=>{if(!b)throw Error(m)},mod=(x,m)=>(x%m+m)%m;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const inv=(a,m)=>{for(let i=1;i<m;i++)if(mod(a*i,m)===1)return i;throw Error("inverse")};
 const crt=(a,m,b,n)=>a+m*mod((b-a)*inv(m%n,n),n);
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 // Decreasing polynomial bands are represented by separated fixed primes.
 // No claim about size of the finite source population or about primality of q representatives.
 const ps=[1009,101,17],K=ps.length,Q0=4,base=408;
 let G=[0];for(const p of ps){check(prime(p)&&p%4===1,"prime phase");G.push(G.at(-1)+p-1)}
 // Pick spatial pins x0=G_(i-1)-1 mod p_i so each p_i can fire at its source.
 // The decreasing labels chosen here need not pass every spatial exclusion;
 // choose a nearby admissible tuple if necessary.
 function admissible(P){
  let B=[0];for(const p of P)B.push(B.at(-1)+p-1);
  return P.every((p,i)=>B.every((g,j)=>j===i?true:
    mod(B[i]-1-g,p)!==1&&mod(B[i]-1-g,p)!==p-1));
 }
 let P;
 for(let a of [1009,1021,1033,1069,1093,1201,1213,1237])
 for(let b of [101,109,113,137,149,157,173,181])
 for(let c of [17,29,37]){
  if([a,b,c].every(prime)&&admissible([a,b,c])&&!P)P=[a,b,c];
 }
 check(!!P,"admissible tuple");G=[0];for(const p of P)G.push(G.at(-1)+p-1);
 let X=2,N=4;for(let j=0;j<K;j++){X=crt(X,N,mod(G[j]-1,P[j]),P[j]);N*=P[j]}
 let localChecks=0;for(let i=0;i<K;i++)for(let j=0;j<=K;j++){
  const p=P[i],x=X-G[j],plus=mod(x+1,p)===0,minus=mod(x-1,p)===0;
  check(plus===(i===j)&&!minus,"isolated intended pin");localChecks+=2;
 }
 function wait(h,x,p){return mod(x/2-h,2*p)||2*p}
 // q congruence classes chosen one label at a time. Each old wait is fixed by the earlier residues.
 // Test conditional branching for all classes at the first two labels, and sample the third.
 let phases=[{a:1,m:4,hOffset:base}],prefixCounts=[],branches=0,checks=0;
 for(let i=0;i<K;i++){
  const p=P[i],x=X-G[i],next=[];
  let min=Infinity,max=0,total=0;
  for(const row of phases){
   let n=0;
   for(let a=1;a<p;a++){
    const q=crt(row.a,row.m,a,p),h=q+row.hOffset,w=wait(h,x,p);
    if(w>=p&&w<=Math.floor(3*p/2)){
     const off=row.hOffset+w-(p-1)/2;
     check(off-row.hOffset>=p/2,"positive postheight increment");
     check(off-row.hOffset<=p+1,"upper increment");
     next.push({a:q,m:row.m*p,hOffset:off});n++;checks+=2;
    }
   }
   check(n>=p/4-2&&n<=p/4+2,"conditional phase density");min=Math.min(min,n);max=Math.max(max,n);total+=n;branches++;
  }
  prefixCounts.push({p,parents:phases.length,min,max,children:total});
  // bounded audit of next conditional level, deterministic evenly spaced samples
  const stride=Math.max(1,Math.floor(next.length/1000));
  phases=next.filter((_,i)=>i%stride===0).slice(0,1000);
 }
 let replay=0;for(const row of phases){
  let q=row.a+row.m*100,h=q+base,x=X;
  for(const p of P){
   const w=wait(h,x,p);check(w>=p&&w<=Math.floor(3*p/2),"replay phase");
   const H=h+w-(p-1)/2;x-=p-1;check(mod(x,p)===0&&H>h,"landing geometry");h=H;replay++;
  }
  check(h-q===row.hOffset,"offset consistency");
  // Undo the prime-labelled landings and recover the original center.
  for(let i=K-1;i>=0;i--){check(mod(x,P[i])===0,"reverse landing divisor");x+=P[i]-1}
  check(x===X,"recover center");
 }
 // Dyadic allocation of polynomial exponent levels, tested on exact integer grid.
 let mu=1000000n,sum=0n,previous=mu,levels=[];
 for(let i=0;i<12;i++){let lev=mu/2n**BigInt(i+3);sum+=lev;check(lev<previous,"strict level decay");levels.push(String(lev));previous=lev}
 check(sum<mu/4n,"nested support budget");
 return {P,localChecks,prefixCounts,conditionalParents:branches,phaseChecks:checks,replayLandings:replay,sampledFinalClasses:phases.length,levels};
}
console.log(JSON.stringify(audit(),null,2));
