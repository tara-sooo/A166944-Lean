// Exact CRT / clock audit for a short word, polynomial-scale relay, and a growing second word.
// Run node research/lean/negative_min_two_word_high_relay_audit.mjs.
// Large synthetic r,q obey prescribed classes; no primality or full-trajectory claim.
const check=(b,msg)=>{if(!b)throw Error(msg)};
const eq=(a,b)=>check(a===b,"equality "+a+" != "+b);
const ne=(a,b)=>check(a!==b,"inequality "+a+" == "+b);
const mod=(x,m)=>((x%m)+m)%m;
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const eg=(a,b)=>b===0n?[a,1n,0n]:(()=>{let [g,x,y]=eg(b,a%b);return [g,y,x-a/b*y]})();
const crt=(a,m,b,n)=>{let [g,u]=eg(m,n);eq(g,1n);return mod(a+m*mod((b-a)*u,n),m*n)};
function fire(x,h,p){let n=h-x/2n,w=mod(-n,2n*p)||2n*p;return {pre:h+w-1n,post:h+w-(p-1n)/2n}}
function audit(k,Q0,p1,B){
 const Q=BigInt(Q0),l=BigInt(p1),g=l-1n,N1=Q*l;
 check(prime(p1)&&l%Q===1n,"first label");
 const P=[],G=[0n];let reject=0;
 for(let n=Math.ceil(B/Number(N1))*Number(N1)+1;n<2*B;n+=Number(N1)){
  if(!prime(n))continue;
  const p=BigInt(n),i=P.length,b=G[i];
  if([b+12n,b+10n,b+g+12n,b+g+10n,b+g+24n,b+g+22n].some(z=>mod(z,p)===0n)||
     G.slice(0,i).some(z=>mod(b-z,p)===0n||mod(b-z-2n,p)===0n)||
     P.some((q,j)=>{let a=G[j]-1n-b-p+1n;return mod(a-1n,q)===0n||mod(a+1n,q)===0n})){reject++;continue}
  P.push(p);G.push(b+p-1n);if(P.length===k)break;
 }
 eq(P.length,k);
 let N=Q,X=Q/2n,r=13n%Q,q=1n;
 X=crt(X,N,l-1n,l);r=crt(r,N,13n%l,l);q=crt(q,N,1n,l);N*=l;
 for(let i=0;i<k;i++){
  X=crt(X,N,mod(G[i]+g+11n,P[i]),P[i]);
  r=crt(r,N,13n%P[i],P[i]);q=crt(q,N,13n%P[i],P[i]);N*=P[i];
 }
 r+=2n*N;q+=10n*r*N;
 X+=100n*q*N;
 const Y=X-g,z=Y-q+1n,terminal=z-G[k];
 let local=0;
 for(const p of [l,...P]){
  for(const a of [X+r,X+r-2n,Y-1n,Y+1n,terminal-1n,terminal+1n]){
   ne(mod(a,p),0n);local++;
  }
  if(p===l)eq(mod(X+1n,p),0n);else ne(mod(X+1n,p),0n);
  ne(mod(X-1n,p),0n);local+=2;
  for(let i=0;i<k;i++){
   const x=z-G[i];
   if(p===P[i])eq(mod(x+1n,p),0n);else ne(mod(x+1n,p),0n);
   ne(mod(x-1n,p),0n);local+=2;
  }
 }
 const a=fire(X,r,l);eq(a.pre,r-13n+(3n*l-3n)/2n);eq(a.post,r-13n+l);
 let Yq=crt(mod(Y,N),N,q-1n,q);let b=fire(Yq,a.post,q);
 eq(b.pre,(3n*q-3n)/2n);eq(b.post,q);
 let h=q;
 for(let i=0;i<k;i++){
  const f=fire(z-G[i],h,P[i]);eq(f.pre,q-13n+(3n*P[i]-3n)/2n);
  eq(f.post,q-13n+P[i]);h=f.post;
 }
 return {k,local,clock:k+2,reject,modulusDigits:String(N).length,g1:String(g),g2:String(G[k]),terminalHeightOffset:String(h-q)};
}
const out=[audit(3,60,61,500000),audit(5,60,61,1000000),audit(8,60,61,2000000)];
console.log(JSON.stringify(out,null,2));
