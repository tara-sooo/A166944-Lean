// Integer orthogonality and third-event phase audit; not an analytic BV verification.
function audit(){
 const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,m)=>(x%m+m)%m;
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const fac=n=>{let P=[];for(let p=2;p*p<=n;p++)if(n%p===0){P.push(p);n/=p;assert(n%p!==0,"squarefree");}if(n>1)P.push(n);return P};
 const divs=n=>fac(n).reduce((ds,p)=>[...ds,...ds.map(d=>d*p)],[1]);
 const phi=n=>fac(n).reduce((x,p)=>x*(p-1),1);
 const mu=n=>fac(n).length%2?-1:1;
 const ker=(f,q,v,c)=>gcd(q*v,f)!==1?0:divs(f).reduce((s,j)=>s+mu(f/j)*phi(j)*(mod(q*v-c,j)===0?1:0),0);
 let kernelChecks=0,nonunitChecks=0,modelChecks=0;
 for(const d of [1,5,7,15,21,35,105,385,1155])for(const q of [3,5,7,11,13,17,19,23])for(const v of [29,31,37,41,43,47,53,59])for(const c of [1,2,4,8,13]){
  if(gcd(c,d)!==1)continue;
  const total=divs(d).reduce((s,f)=>s+ker(f,q,v,c),0);
  const dd=gcd(q,d)===1?d:d/q;
  assert(total===phi(dd)*(mod(q*v-c,dd)===0?1:0),"artificial orthogonality");
  kernelChecks++;if(dd!==d)nonunitChecks++;
  for(const f of divs(d))if(f>1&&gcd(q,f)===1){
   assert(divs(f).reduce((s,j)=>s+mu(f/j),0)===0,"small conductor main cancellation");
   modelChecks++;
  }
 }
 const prime=n=>{if(n<2)return false;for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true};
 let phaseChecks=0,positive=0,pinnedChecks=0,nonunitRejected=0;
 const g1=60,g2=420,Hoff=408;
 for(const p of [1009,1021,1033,1069,1093,1201]){
  assert(prime(p)&&p%4===1&&g2+3<p,"third pin");
  const r=109;
  for(let a=1;a<p;a++){
   // choose a q residue representative with q=1 mod4; q itself not asserted prime.
   let q=a;while(q%4!==1)q+=p;q+=4000*p;
   let x=3*p-1+4*p*10000; // x=2 mod4, -1 mod p
   const h=q+Hoff,n=h-x/2;
   const w=mod(-n,2*p)||2*p;
   assert(w===((mod((3*p-1)/2-h,2*p))||2*p),"calendar");
   const X=x+g1+q-1+g2,Y=X-g1,z=Y-q+1;
   assert(x===z-g2&&(x+1)%p===0,"third center");
   const allowed=[Y+1,Y-1,X+r,X+r-2,X+1,X-1].every(t=>mod(t,p)!==0);
   if(!allowed)nonunitRejected++;
   if(w>=p&&w<=Math.floor(3*p/2)&&allowed){
    const post=h+w-(p-1)/2;
    assert(post-h>=p/2&&post-h<=p+1,"positive polynomial jump");
    assert(mod(x-p+1,p)===0,"landing pin");
    assert(mod(x-p,p)!==0&&mod(x-p+2,p)!==0,"terminal units");
    positive++;
   }
   phaseChecks++;pinnedChecks+=6;
  }
 }
 assert(positive>0&&nonunitRejected>0&&nonunitChecks>0,"nonvacuity");
 const E=1000000,mu0=10,sigma=1000,D=499900,ql=249500,qu=249600;
 assert(D>2*249800,"linear lower slack");
 assert(3*mu0<Math.min(sigma,ql/2,E/2-D),"large conductor power slack");
 assert(mu0+sigma<(E-qu)/2,"small conductor BV range");
 assert(D<E-qu,"long prime exceeds high modulus");
 assert(mu0<ql,"small modulus below q");
 return{kernelChecks,nonunitChecks,modelChecks,phaseChecks,positive,pinnedChecks,nonunitRejected,exponents:{mu:mu0/E,sigma:sigma/E,D:D/E,q:[ql/E,qu/E]}}
}
console.log(JSON.stringify(audit(),null,2));
