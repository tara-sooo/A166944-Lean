// Finite checks for compact translated HIGH words. Run: node this-file.mjs
// r is a synthetic CRT representative; this is not an asymptotic sieve check.
import assert from 'node:assert/strict';
const mod=(x,m)=>((x%m)+m)%m;
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const eg=(a,b)=>b===0n?[a,1n,0n]:(()=>{let [g,x,y]=eg(b,a%b);return [g,y,x-(a/b)*y]})();
const crt=(a,m,b,n)=>{let [d,u]=eg(m,n);assert.equal(d,1n);return mod(a+m*mod((b-a)*u,n),m*n)};
function select(B,Q,k){
 const pool=[];for(let p=B;p<2*B;p++)if(p%Q===1&&prime(p))pool.push(BigInt(p));
 const P=[],G=[0n];let rejects=0;
 for(const p of pool){
  let i=P.length, g=G[i];
  if(mod(g+12n,p)===0n||mod(g+10n,p)===0n||
    G.slice(0,i).some(z=>mod(g-z,p)===0n||mod(g-z-2n,p)===0n)||
    P.some((q,j)=>{let a=G[j]-1n-(g+p-1n);return mod(a-1n,q)===0n||mod(a+1n,q)===0n})){rejects++;continue}
  P.push(p);G.push(g+p-1n);if(P.length===k)break;
 }
 assert.equal(P.length,k);return {P,G,rejects,pool:pool.length};
}
function audit(B,Q,k){
 const {P,G,rejects,pool}=select(B,Q,k);let N=BigInt(Q),X=N/2n,r=1n;
 // Q contains 3, 5, 7; choose r=13 modulo Q except 11,13 if present.
 // For these tests Q=60 or 420, 13 is a unit.
 r=13n%N;
 for(let j=0;j<k;j++){X=crt(X,N,mod(G[j]-1n,P[j]),P[j]);r=crt(r,N,13n%P[j],P[j]);N*=P[j]}
 r+=2n*N;X+=100n*N;
 let clockChecks=0,localChecks=0;
 for(let i=0;i<k;i++){
  let p=P[i],h=i===0?r:r-13n+P[i-1],x=X-G[i];
  assert.equal(mod(x+1n,p),0n);
  assert.equal(mod(x,4n),2n);
  let n=h-x/2n,wait=mod(-n,2n*p);if(wait===0n)wait=2n*p;
  let pre=h+wait-1n,post=h+wait-(p-1n)/2n;
  assert.equal(pre,r-13n+(3n*p-3n)/2n);
  assert.equal(post,r-13n+p);clockChecks++;
  for(let j=0;j<k;j++){
    const z=X-G[j];if(j!==i)assert.notEqual(mod(z+1n,p),0n);
    assert.notEqual(mod(z-1n,p),0n);localChecks+=2;
  }
  for(const a of [X+r,X+r-2n,X-G[k]-1n,X-G[k]+1n]){assert.notEqual(mod(a,p),0n);localChecks++}
 }
 const q=4n*(r+G[k])+1n,Y=crt(2n,4n,mod(-1n,q),q);
 let h=r-13n+P[k-1],n=h-Y/2n,wait=mod(-n,2n*q);if(wait===0n)wait=2n*q;
 assert.equal((Y+1n)/q%4n,3n);assert.equal(h+wait-1n,(3n*q-3n)/2n);assert.equal(h+wait-(q-1n)/2n,q);
 return {k,pool,rejects,clockChecks,localChecks,highChecks:1,gain:String(G[k]),modulusDigits:String(N).length};
}
const out=[audit(50000,60,12),audit(200000,420,10),audit(50000,420,6)];
// Deliberate synthetic forbidden-residue controls, not full trajectories.
assert.equal(mod(190n+12n,101n),0n);
assert.equal(mod(11n-37n+1n-1n,13n),0n);
console.log(JSON.stringify({out,syntheticRejectionChecks:2},null,2));
