// Exact split-level margins and adaptive reverse-macro geometry; synthetic representatives are not fully sifted actual paths.
function audit(){
 const ck=(v,m)=>{if(!v)throw Error(m)},ceil=(a,b)=>(a+b-1n)/b,mod=(a,m)=>(a%m+m)%m;
 // Scale D0=4e10, then multiply by 64 to encode the split allocation exactly.
 const E=1000000n,U=40000n,D0=E*U,D=64n*D0;
 const rows=[
 [500,241000,510,241100,490300,4100],[1000,237000,1010,237100,482300,7600],
 [2000,229000,2020,229100,466300,14600],[3000,221000,3030,221100,452300,20600],
 [5000,205000,5050,205100,426300,31500],[8000,185000,8080,185100,390000,46500],
 [10000,175000,10100,175100,0,157200],[15000,164000,15100,164100,0,160200],
 [20000,153000,20100,153100,0,163300],[30000,132000,30100,132100,0,168800],
 [50000,92000,50100,92100,0,178800],[60000,72000,60100,72100,0,183800]
 ];
 const budgets=rows.map(row=>{
  const [a0,b0,c0,z0,d0,u0]=row.map(BigInt),A=a0*U,B=b0*U;
  const c=ceil(c0*U,u0)*u0,b=d0?z0*U:ceil(z0*U,u0)*u0;
  const h=2n*u0*U+(d0?c+d0*U:b),s=D0/2n-A-h;
  ck(s>0n,"base slack");
  const mu=64n*A+32n*s,eps=64n*A+48n*s,sigma=mu,root=4n*s,eta=s;
  const high=64n*h+16n*s,theta=D/2n-64n*(A+B)-D/1000n;
  ck(high+eps===D/2n,"exact D exponent");
  ck(mu<eps&&sigma*2n>mu&&mu+sigma<(D-64n*B)/2n,"dispersion margins");
  ck(100n*mu<99n*64n*B&&100n*sigma<99n*64n*B,"short exponent margins");
  ck(64n*A+2n*root+eta<mu&&eta<root,"tiny support");
  ck(theta>64n*B&&64n*(A+B)+theta+D/2n<D,"terminal threshold");
  return{A:Number(A)/Number(D0),B:Number(B)/Number(D0),mu:Number(mu)/Number(D),eps:Number(eps)/Number(D),root:Number(root)/Number(D),etaCeiling:Number(eta)/Number(D),theta:Number(theta)/Number(D),terminalSlack:Number(D-64n*(A+B)-theta-D/2n)/Number(D)};
 });
 function eg(a,b){if(!b)return[a,1n,0n];const[d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
 function crt(a,m,b,n){const[d,u]=eg(m,n);ck(d===1n,"CRT coprime");return mod(a+m*mod((b-a)*u,n),m*n)}
 function pow(a,b,m){let r=1n;a=mod(a,m);while(b){if(b&1n)r=r*a%m;a=a*a%m;b>>=1n}return r}
 function prime(n){
  if(n<2n)return false;ck(n<2n**64n,"deterministic MR range");
  for(const p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n]){if(n===p)return true;if(n%p===0n)return false;}
  let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++}
  for(const a of [2n,325n,9375n,28178n,450775n,9780504n,1795265022n]){if(a%n===0n)continue;let x=pow(a,d,n);if(x===1n||x===n-1n)continue;let ok=false;for(let j=1;j<s;j++){x=x*x%n;if(x===n-1n){ok=true;break}}if(!ok)return false;}return true;
 }
 function next(n,M,good=()=>true){let p=n+mod(1n-n,M);while(!prime(p)||!good(p))p+=M;return p}
 const N0=420n,Q0=N0*11n*13n;
 const pool=[];for(let p=Q0*100n+1n;p<Q0*200n;p+=Q0)if(prime(p))pool.push(p);
 ck(pool.length>=8,"nonempty prime pool");
 let pins=0,units=0,clocks=0,reversals=0,ratioChecks=0,distinctFormChecks=0,phaseChanged=0;
 const trials=[];
 for(let trial=0;trial<8;trial++){
  const k=2+trial%4,r=next(10n**10n+BigInt(trial)*10n**6n,N0),G=[0n],word=[];
  ck(r>100n*pool.at(-1),"separation");
  for(const ell of pool){
   if(word.length===k)break;
   const g=G.at(-1);
   if(mod(g+r-1n,ell)===0n||mod(g+r-3n,ell)===0n)continue;
   if(G.slice(0,-1).some(z=>mod(g-z,ell)===0n||mod(g-z-2n,ell)===0n))continue;
   const gn=g+ell-1n;
   if(word.some((l,j)=>mod(G[j]-1n-gn+1n,l)===0n||mod(G[j]-1n-gn-1n,l)===0n))continue;
   word.push(ell);G.push(gn);
  }
  ck(word.length===k,"compatible word");
  let x=2n,M=4n;
  for(const l of [3n,5n,7n,11n,13n]){
   let a=0n;while([a-1n,a+1n,a+r,a+r-2n].some(z=>mod(z,l)===0n))a++;
   ck(a<l,"base admissible");x=crt(x,M,a,l);M*=l;
  }
  ck(M===Q0,"base modulus");
  for(let j=0;j<k;j++){x=crt(x,M,mod(G[j]-1n,word[j]),word[j]);M*=word[j];pins++}
  x=crt(x,M,0n,r);M*=r;pins++;
  const g=G.at(-1);
  const primePins=[3n,5n,7n,11n,13n,...word,r];
  const q=next(10n**13n+BigInt(trial)*10n**8n,N0,p=>primePins.every(l=>mod(x-g-p,l)!==0n&&mod(x-g-p+2n,l)!==0n));
  ck(q>r*100n,"macro separation");
  if(word.some(l=>q%l!==1n))phaseChanged++;
  x=crt(x,M,mod(g-1n,q),q);M*=q;pins++;
  x+=100n*M;
  const n=x-g+1n,v=n/q,y=x-g-q+1n,A=x+r-1n;
  ck(n%q===0n&&v%4n===3n&&A%6n===0n&&A%4n===2n,"canonical phase");
  const centers=[A,...G.map(z=>x-z),y],labels=[r,...word,q];
  for(let i=0;i<centers.length;i++){
   const c=centers[i],l=labels[i];
   if(l!==undefined){ck((c+1n)%l===0n,"own pin");pins++;}
   for(const p of [...labels,3n,5n,7n,11n,13n]){
    ck(mod(c-1n,p)!==0n,"minus unit");
    ck((mod(c+1n,p)===0n)===(p===l),"plus unit pattern");units+=2;
   }
  }
  let h=3n,pos=A;
  for(let i=0;i<labels.length;i++){
   const l=labels[i],w=mod(pos/2n-h,2n*l)||2n*l;
   const pre=h+w-1n,post=h+w-(l-1n)/2n;
   ck(pos===centers[i]&&w>=1n&&w<=2n*l&&(h-pos/2n+w)%(2n*l)===0n,"calendar");
   if(i===0||i===labels.length-1)ck(pre===(3n*l-3n)/2n&&post===l,"macro HIGH");
   pos-=l-1n;h=post;clocks++;
  }
  ck(pos===y&&h===q,"second macro landing");
  for(let i=labels.length-1;i>=0;i--){const l=labels[i];ck(pos%l===0n,"reverse pin");pos+=l-1n;reversals++;}
  ck(pos===A,"recover birth");
  const old=centers.flatMap(c=>[c-1n,c+1n]);
  for(const extra of [0n,2n,4n,60n,10000n]){
   // An additional medium label is simulated only as a shift, not as an actual winner.
   const terminal=y-10008n-extra,newForms=[terminal-1n,terminal+1n];
   ck(newForms.every(t=>!old.includes(t)),"new terminal shifts");distinctFormChecks+=2;
   for(const l of [19n,23n,29n,31n,37n,41n,43n]){
    let m=BigInt(new Set(old.map(a=>String(mod(a,l)))).size);
    let m2=BigInt(new Set([...old,...newForms].map(a=>String(mod(a,l)))).size);
    if(m2===m+2n&&m<l)ck((l-m2)*l*l<=(l-m)*(l-1n)**2n,"relative local saving");
    else ck(m2>=m,"collision does not increase survival");ratioChecks++;
   }
  }
  trials.push({k,r:String(r),q:String(q),g:String(g),word:word.map(String),modulusDigits:String(M).length});
 }
 return{budgets,trials,pool:pool.length,pins,units,clocks,reversals,ratioChecks,distinctFormChecks,phaseChanged};
}
console.log(JSON.stringify(audit(),null,2));
