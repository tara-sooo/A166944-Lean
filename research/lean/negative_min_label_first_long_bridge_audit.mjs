// Finite label-first CRT, exact clocks, and relative local sieve ratio audit. No assertion that the unsifted synthetic centers are actual full paths.
function audit(){
 const chk=(b,m)=>{if(!b)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 function eg(a,b){if(!b)return[a,1n,0n];let[d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
 function crt(a,m,b,n){let[d,u]=eg(m,n);chk(d===1n,"coprime CRT");return mod(a+m*mod((b-a)*u,n),m*n)}
 function pow(a,n,m){let z=1n;a=mod(a,m);while(n){if(n&1n)z=z*a%m;a=a*a%m;n>>=1n}return z}
 // Deterministic Miller--Rabin bases valid below 2^64.
 function prime(n){
  if(n<2n)return false;chk(n<2n**64n,"finite prime range");
  for(let p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n]){if(n===p)return true;if(n%p===0n)return false}
  let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++}
  for(let a of [2n,325n,9375n,28178n,450775n,9780504n,1795265022n]){
   if(a%n===0n)continue;let x=pow(a,d,n);if(x===1n||x===n-1n)continue;
   let ok=false;for(let j=1;j<s;j++){x=x*x%n;if(x===n-1n){ok=true;break}}
   if(!ok)return false;
  }return true;
 }
 function next(n,M,pred=()=>true){
  let p=n+mod(1n-n,M);while(!prime(p)||!pred(p))p+=M;return p;
 }
 const N0=420n,Q0=4n*3n*5n*7n*11n*13n*17n;
 const B=Q0*300n,pool=[];
 for(let l=B+1n;l<2n*B;l+=Q0)if(prime(l))pool.push(l);
 chk(pool.length>12,"nonvacuous compact pool");
 let pinChecks=0,unitChecks=0,calendarChecks=0,reverseChecks=0,localRoots=0,overlapChecks=0,adaptiveChanges=0;
 const rows=[];
 for(let trial=0;trial<6;trial++){
  let k=2+trial%4,Gmax=2n*B*BigInt(k);
  let r=next(10n**12n+BigInt(trial)*10n**8n,N0);
  let q=next(10n**13n+BigInt(trial)*10n**9n,N0,x=>mod(x,r)!==2n);
  let p=next(10n**14n+BigInt(trial)*10n**10n,N0,x=>{
   if(x%11n===1n)return false; // explicitly no common large-label class at Q0
   return [[r,mod(2n-q-x,r)],[q,mod(1n-x,q)]].every(([l,z])=>z>Gmax+2n&&z<l-2n)
  });
  let t=next(10n**15n+BigInt(trial)*10n**11n,N0);
  chk(r>Gmax&&q>r*5n&&p>q*5n&&t>p*5n,"separated proxy scales");
  const shifts=[p-1n,p+q-2n,p+q+r-3n,0n];
  let x0=2n,M0=4n;
  for(const ell of [3n,5n,7n,11n,13n,17n]){
   let z=0n;
   while(z<ell&&!shifts.every(c=>mod(z+c+1n,ell)!==0n&&mod(z+c-1n,ell)!==0n))z++;
   chk(z<ell,"small base class");
   x0=crt(x0,M0,z,ell);M0*=ell;
  }
  chk(M0===Q0&&p%11n!==1n,"adaptive base");
  const word=[],G=[0n];
  for(const l of pool){
   if(word.length===k)break;
   let g=G.at(-1),ok=true;
   for(const c of shifts.slice(0,3))if(mod(g+c,l)===0n||mod(g+c-2n,l)===0n)ok=false;
   for(const d of G.slice(0,-1))if(mod(g-d,l)===0n||mod(g-d-2n,l)===0n)ok=false;
   let gn=g+l-1n;
   for(let j=0;j<word.length;j++){
    let xx=G[j]-1n-gn,ell=word[j];
    if(mod(xx-1n,ell)===0n||mod(xx+1n,ell)===0n)ok=false;
   }
   if(ok){word.push(l);G.push(gn)}
  }
  chk(word.length===k,"greedy compact word");
  if(rows.length&&word.join(",")!==rows.at(-1).word.join(","))adaptiveChanges++;
  let g=G.at(-1),x=x0,M=Q0;
  for(let j=0;j<k;j++){let l=word[j];x=crt(x,M,mod(G[j]-1n,l),l);M*=l}
  for(const [l,c] of [[r,2n-p-q],[q,1n-p],[p,0n],[t,g-1n]]){x=crt(x,M,mod(c,l),l);M*=l;pinChecks++}
  x+=30n*M;
  let A=x+p+q+r-3n,X1=x+p+q-2n,Y=x+p-1n,Z=x-g;
  chk(A%6n===0n&&A%4n===2n,"canonical birth");
  const centers=[A,X1,Y,...G.map(d=>x-d)],intended=[r,q,p,...word,t];
  chk(centers.length===intended.length,"exact source count");
  for(let i=0;i<centers.length;i++){
   let C=centers[i],l=intended[i];
   chk(mod(C+1n,l)===0n,"designated plus pin");pinChecks++;
   for(let ell of intended){
    chk(mod(C-1n,ell)!==0n,"minus unit");
    chk((mod(C+1n,ell)===0n)===(ell===l),"plus unit pattern");unitChecks+=2;
   }
   for(let ell of [3n,5n,7n,11n,13n,17n]){chk(mod(C-1n,ell)!==0n&&mod(C+1n,ell)!==0n,"small base units");unitChecks+=2}
  }
  let h=3n,C=A,delta=0n;
  for(let i=0;i<intended.length;i++){
   let l=intended[i],n=h-C/2n,w=mod(-n,2n*l)||2n*l,pre=h+w-1n,post=h+w-(l-1n)/2n;
   chk(C===centers[i]&&w>=1n&&w<=2n*l,"calendar source and wait");
   chk(mod(n+w,2n*l)===0n&&mod(2n*pre+3n,l)===0n,"calendar clock");
   if(i<3||i===intended.length-1)chk(pre===(3n*l-3n)/2n&&post===l,"large actual HIGH phase");
   else{delta+=w-(l-1n)/2n;chk(post===p+delta&&delta>=-Gmax&&delta<=4n*Gmax,"translated height bound")}
   h=post;C-=l-1n;calendarChecks++;
  }
  chk(C===Z-t+1n&&h===t,"fourth landing");
  for(let i=intended.length-1;i>=0;i--){let l=intended[i];chk(mod(C,l)===0n,"reverse pin");C+=l-1n;reverseChecks++}
  chk(C===A,"canonical recovery");
  const old=centers.flatMap(C=>[C-1n,C+1n]);
  for(let d of [0n,2n,4n,60n]){
   const U=Z-t+1n-d,term=[U-1n,U+1n];
   chk(term.every(x=>!old.includes(x)),"post-fourth distinct forms");
   for(let ell of [19n,23n,29n,31n,37n,41n,43n]){
    let base=new Set(old.map(x=>String(mod(x,ell)))),extra=new Set([...old,...term].map(x=>String(mod(x,ell))));
    let n0=BigInt(base.size),n1=BigInt(extra.size);
    chk(n1>=n0&&n1<=n0+2n,"root increase bound");
    if(n1===n0+2n&&n0<ell){
     // (ell-n0-2)/(ell-n0) <= ((ell-1)/ell)^2
     chk((ell-n1)*ell*ell<=(ell-n0)*(ell-1n)*(ell-1n),"relative local saving");
    }else overlapChecks++;
    localRoots++;
   }
  }
  rows.push({trial,k,r:String(r),q:String(q),p:String(p),t:String(t),pMod11:String(p%11n),word:word.map(String),g:String(g),netIntermediateHeight:String(delta),modulusDigits:String(M).length});
 }
 return{pool:pool.length,rows,pinChecks,unitChecks,calendarChecks,reverseChecks,localRoots,overlapChecks,adaptiveChanges};
}
console.log(JSON.stringify(audit(),null,2));
