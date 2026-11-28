// Finite synthetic congruence and clock checks for an ascending polynomial chain with compact word between third and fourth HIGHs.
function audit(){
 const chk=(b,m)=>{if(!b)throw Error(m)},mod=(x,m)=>(x%m+m)%m;
 function eg(a,b){if(!b)return[a,1n,0n];let[d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
 function crt(a,m,b,n){let[d,u]=eg(m,n);chk(d===1n,"CRT");return mod(a+m*mod((b-a)*u,n),m*n)}
 const prime=n=>{if(n<2n)return false;for(let j=2n;j*j<=n;j++)if(n%j===0n)return false;return true};
 const Q=60n,compact=[],G=[0n];
 for(let p=Q+1n;compact.length<4;p+=Q){
  if(!prime(p))continue;let i=compact.length,g=G[i];
  if(mod(g+12n,p)===0n||mod(g+10n,p)===0n||
     G.slice(0,i).some(z=>mod(g-z,p)===0n||mod(g-z-2n,p)===0n)||
     compact.some((l,j)=>{let a=G[j]-1n-g-p+1n;return mod(a-1n,l)===0n||mod(a+1n,l)===0n}))continue;
  compact.push(p);G.push(g+p-1n);
 }
 let trials=0,clockChecks=0,spatialChecks=0,reverseChecks=0,unitChecks=0,rows=[];
 for(let k=2;k<=4;k++){
  const P=compact.slice(0,k),g=G[k];let N=Q,X0=Q/2n,rho=13n%Q;
  for(let i=0;i<k;i++){X0=crt(X0,N,mod(G[i]-1n,P[i]),P[i]);rho=crt(rho,N,13n%P[i],P[i]);N*=P[i]}
  // r,q,p,t are synthetic coprime modulus representatives, not claimed prime.
  let r=1n+100n*N,q=1n+2000n*N;
  const gcd=(a,b)=>eg(a,b)[0];
  while(gcd(q,r)!==1n||mod(q,r)===2n){q+=N;trials++}
  let p=rho+40000n*N;
  while(gcd(p,r*q)!==1n||G.slice(0,k+1).some(d=>[1n,-1n].some(e=>mod(2n-q-p-d+e,r)===0n||mod(1n-p-d+e,q)===0n))){p+=N;trials++}
  let t=1n+1000000n*N;
  while(gcd(t,r*q*p)!==1n||t<=10n*(p+g)){t+=N;trials++}
  chk(r*10n<q&&q*10n<p&&p*10n<t,"separated proxy labels");
  let M=N,x=X0;
  for(const [l,c] of [[r,2n-p-q],[q,1n-p],[p,0n],[t,g-1n]]){x=crt(x,M,mod(c,l),l);M*=l}
  x+=10n*M;
  const A=x+p+q+r-3n,first=A-r+1n,Y=first-q+1n,Z=x-g,land=Z-t+1n;
  const large=[r,q,p,t],sources=[A,first,Y,Z];
  const centers=[...sources.slice(0,3),...G.slice(0,k+1).map(d=>x-d)];
  for(let i=0;i<large.length;i++){
   let l=large[i];chk(mod(sources[i]+1n,l)===0n,"large pin");spatialChecks++;
   for(const C of centers){chk(mod(C-1n,l)!==0n,"large minus unit");if(C!==sources[i])chk(mod(C+1n,l)!==0n,"large unintended plus unit");unitChecks++}
  }
  for(let i=0;i<k;i++){
   let l=P[i];for(const C of centers){
    chk(mod(C-1n,l)!==0n,"compact minus unit");
    chk((mod(C+1n,l)===0n)===(C===x-G[i]),"compact plus mask");unitChecks+=2;
   }
  }
  let h=3n,C=A;
  const fire=(l,pre,post)=>{const n=h-C/2n,w=mod(-n,2n*l)||2n*l;chk(h+w-1n===pre&&h+w-(l-1n)/2n===post,"exact translated clock");h=post;C-=l-1n;clockChecks++};
  for(const l of [r,q,p])fire(l,(3n*l-3n)/2n,l);
  chk(C===x&&h===p,"third anchor");
  for(const l of P)fire(l,p-13n+(3n*l-3n)/2n,p-13n+l);
  chk(C===Z,"compact end");
  fire(t,(3n*t-3n)/2n,t);chk(C===land&&h===t,"fourth HIGH landing");
  for(const l of [t,...P.slice().reverse(),p,q,r]){chk(mod(C,l)===0n||P.includes(l),"reverse large pin");C+=l-1n;reverseChecks++}
  chk(C===A,"reverse original center");
  rows.push({k,compact:P.map(String),modulusDigits:String(M).length,gain:String(g)});
 }
 return {rows,trials,clockChecks,spatialChecks,unitChecks,reverseChecks};
}
console.log(JSON.stringify(audit(),null,2));
