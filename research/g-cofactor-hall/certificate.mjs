function certificate(){
 const A=(c,m)=>{if(!c)throw Error(m)},mod=(a,b)=>(a%b+b)%b,d=q=>q%6===1?q-1:q+1;
 const J=518910,h=300,b=h+1,V=Array.from({length:h/6},(_,i)=>J+6*(i+1)),S=new Set(V.filter((x,i)=>i>=Math.floor(3*V.length/4)&&i%2===0));S.add(V.at(-1));
 function prime(n){if(n<2)return false;for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true}
 const primes=Array.from({length:Math.ceil(Math.sqrt(J+h+1))+1},(_,i)=>i).filter(prime);
 const reach=new Set(S),capt=new Map(),rough=new Set(V);
 for(let q of primes.filter(p=>p>=5&&p<=b)){
  for(let x of V)if(x%q===1||x%q===q-1)rough.delete(x);
  const old=new Set(reach);
  // Fixed-point closure at every cutoff independently of previous DAG scan.
  let change=true;while(change){change=false;for(let x of [...reach])for(let r of primes){if(r<5)continue;if(r>q)break;let y=x-d(r);if(y>J&&y<=J+h&&(x%r===1||x%r===r-1)&&!reach.has(y)){reach.add(y);change=true}}}
  for(let x of reach)if(!old.has(x)&&rough.has(x)){A(!capt.has(x),"unique first capture");capt.set(x,q)}
 }
 const A0=V.filter(x=>rough.has(x)&&reach.has(x)&&!S.has(x)),W=[5,7,11,13,17,19,23],M=210,width=12;
 function F(n){let s=Math.ceil(Math.sqrt(n));while(s%2!==(n+1)/2%2||(s%3===0)!==(n%3===2)||W.some(p=>!Array.from({length:p},(_,j)=>j*j%p).includes(mod(s*s-n,p))))s++;return {center:s,cutoff:s-Math.ceil(Math.sqrt(s*s-n))}}
 function inv(a){for(let i=1;i<M;i++)if(a*i%M===1)return i;throw Error("nonunit")}
 const items=A0.map(x=>{
  const sides=[x-1,x+1].map(n=>({n,...F(n)})),deadline=Math.max(...sides.map(s=>s.cutoff)),Q=[],witnesses=[],Qstrong=[];
  for(let q of primes){if(q<=b||q>deadline)continue;let u=b+1+width*Math.floor((q-b-1)/width),v=u+width-1,iq=inv(q%M),w=[];
   for(let s of sides){if(q>s.cutoff)continue;let lo=Math.max(u,Math.ceil(s.n/v)),hi=Math.floor(s.n/u),a=mod(s.n*iq,M),r=lo+mod(a-lo,M);
    if(r<=hi){w.push({n:s.n,lo,hi,residue:a,r,productSlack:q*r-s.n});A(mod(q*r-s.n,M)===0,"cofactor congruence")}
   }
   if(w.length){Q.push(q);witnesses.push({q,u,v,sides:w})}
   // Independent optional stronger filter: actual cofactor must be q-rough;
   // if n<q^3 it must be prime. No division of target by q.
   if(w.some(s=>{for(let r=s.r;r<=s.hi;r+=M){if(r<q)continue;if(s.n<q**3?prime(r):primes.filter(p=>p<q).every(p=>r%p!==0))return true}return false}))Qstrong.push(q);
  }
  return {x,firstCapture:capt.get(x),sides,deadline,Q,witnesses,Qstrong}
 });
 A(JSON.stringify(items.map(a=>[a.x,a.Q]))===JSON.stringify([[518982,[331]],[519090,[307]],[519120,[307]]]),"known certificate");
 const pair=items.filter(a=>a.x!==518982);A(pair.length===2&&pair.every(a=>a.Q.length===1&&a.Q[0]===307),"Hall pair");
 A(items.every(a=>a.witnesses.every(w=>w.sides.every(s=>s.productSlack!==0))),"all exhibited cofactor witnesses are not actual products");
 const old=[...items].sort((a,b)=>a.deadline-b.deadline).map((a,i)=>({deadline:a.deadline,prefix:i+1,capacity:primes.filter(p=>p>b&&p<=a.deadline).length}));A(old.every(a=>a.prefix<=a.capacity),"old criterion zero");
 return {J,h,b,starts:[...S],items,old,HallPair:pair.map(a=>a.x),union:[307],certifiedTwinsAtLeast:1,selectionUsesTargetTrialDivisionOnlyThrough:b}
}
console.log(JSON.stringify(certificate(),null,2));
