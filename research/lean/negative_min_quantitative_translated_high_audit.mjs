// Quantitative translated HIGH and two-polynomial-pin audit. Finite arithmetic only; asymptotic proof is in companion note.
function audit(){
const assert=(v,m)=>{if(!v)throw Error(m)}, B=BigInt, mod=(x,m)=>(x%m+m)%m;
function eg(a,b){if(!b)return[a,1n,0n];let [d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
function crt(x,m,y,n){let [d,u]=eg(m,n);assert(d===1n,"coprime CRT");return mod(x+m*mod((y-x)*u,n),m*n)}
function pow(a,n,m){let v=1n;for(a=mod(a,m);n;n>>=1n,a=a*a%m)if(n&1n)v=v*a%m;return v}
function prime(n){if(n<2n)return false;for(const p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n]){if(n===p)return true;if(n%p===0n)return false}assert(n<2n**64n,"deterministic MR range");let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++}for(let a of [2n,325n,9375n,28178n,450775n,9780504n,1795265022n]){a%=n;if(!a)continue;let x=pow(a,d,n);if(x===1n||x===n-1n)continue;let ok=false;for(let j=1;j<s;j++){x=x*x%n;if(x===n-1n){ok=true;break}}if(!ok)return false}return true}
function firstPrime(M){for(let p=M+1n;;p+=M)if(prime(p))return p}
function coefficient(){
const S=10n**30n,E=10000000n,N=500000,ce=(a,b)=>(a+b-1n)/b;
function log(p,q){if(p<q){const [a,b]=log(q,p);return[-b,-a]}let a=p-q,b=p+q,x=a,y=b,lo=0n;for(let j=0;j<80;j++){lo+=2n*S*x/(y*B(2*j+1));x*=a*a;y*=b*b}return[lo,lo+160n+ce(2n*S*x*b*b,y*161n*(b*b-a*a))]}
const a=1809500n,d=4999900n,c=2832500n,imax=Number(ce(B(N)*E,a)),j=Number(B(N)*E/c),lo=new Array(N+1),hi=new Array(N+1);let l=0n,u=0n,mc=0n;
for(let i=0;i<=imax;i++){let idx=i%(N+1);if(i<N){l=u=0n}else if(i<=2*N){l=u=S}else{l+=lo[(i-1-N)%(N+1)]/B(i-N);u+=ce(hi[(i-N)%(N+1)],B(i-1-N));}lo[idx]=l;hi[idx]=u;assert(l<=u,"Buchstab enclosure");if(i===j)mc=l}
const b=log(d-a,a)[0],margin=(S+b)*mc/S-u;assert(margin>0n,"positive exchange");
const net=2n*E*margin/d;assert(net>2n*S/10000n,".28325 coefficient > .0002");
return{grid:N,entries:imax+1,lower:Number(net)/Number(S),a:Number(a)/Number(E),d:Number(d)/Number(E),height:Number(c)/Number(E)}
}
let patterns=[],pinChecks=0,clockChecks=0,localChecks=0,bonfChecks=0;
for(const [K,small] of [[1,[3n,5n,7n,11n,13n]],[2,[3n,5n,7n,11n,13n]],[3,[3n,5n,7n]]]){
let Q=4n;for(const p of small)Q*=p;let M=Q,labels=[],G=[0n];
for(let j=0;j<K;j++){let p=firstPrime(M);assert(p>10n*(13n+G.at(-1)+(labels.at(-1)||0n)),"separated");labels.push(p);G.push(G.at(-1)+p-1n);M*=p}
let X=Q/2n,rho=13n%4n,rmod=4n;for(const p of small){rho=crt(rho,rmod,(p===11n||p===13n)?1n:13n%p,p);rmod*=p}
let xmod=Q;assert(X%4n===2n,"initial phase");
for(let i=0;i<K;i++){let p=labels[i];X=crt(X,xmod,mod(G[i]-1n,p),p);xmod*=p;rho=crt(rho,rmod,13n%p,p);rmod*=p}
assert(xmod===M&&rmod===M,"full pin modulus");
// r is a synthetic residue representative, not asserted prime.
let r=rho+1000n*M;assert(r>G.at(-1)+100n&&r%4n===1n,"translated high");
for(const p of [...small,...labels]){
assert(mod(X+r,p)!==0n&&mod(X+r-2n,p)!==0n,"birth units");
for(let i=0;i<=K;i++){const y=X-G[i];const intended=labels[i]===p;assert((mod(y+1n,p)===0n)===intended,"plus spatial mask");assert(mod(y-1n,p)!==0n,"minus spatial mask");localChecks+=2}
pinChecks+=2
}
let h=r,x=X;
for(let i=0;i<K;i++){const p=labels[i],n=h-x/2n;
const wait=mod(-n,2n*p)||2n*p;
const pre=h+wait-1n,land=pre+1n-(p-1n)/2n;
assert(pre===r-13n+(3n*p-3n)/2n&&land===r-13n+p,"translated calendar");
for(const q of [...small,...labels])if(q!==p)assert(mod(x-1n,q)!==0n&&mod(x+1n,q)!==0n,"no pinned competitor");
x-=p-1n;h=land;clockChecks++;
}
assert(x===X-G.at(-1)&&h===r-13n+labels.at(-1),"terminal");
const T=h-r+G.at(-1)/2n;
assert(T>=0n&&T<=3n*labels.at(-1),"duration");
// Exact local independent-model Bonferroni bounds on an explicit finite prime list.
let es=[1n],den=1n,V=1n,npr=0;
for(let p=BigInt(2*K+9);p<180n;p++)if(prime(p)&&M%p!==0n){
let bad=new Set();for(const g of G){bad.add(String(mod(g-1n,p)));bad.add(String(mod(g+1n,p)))}
bad.add(String(mod(-r,p)));bad.add(String(mod(2n-r,p)));
assert(bad.size<p,"admissible tiny block");let m=p-1n,v=B(bad.size-1);assert(v<m&&v>=0n,"reduced forbidden residues");let e=Array(es.length+1).fill(0n);for(let j=0;j<es.length;j++){e[j]+=es[j]*m;e[j+1]+=es[j]*v}es=e;den*=m;V*=m-v;npr++;
}
let part=0n;for(let j=0;j<es.length;j++){part+=j%2?-es[j]:es[j];assert(j%2?part<=V:part>=V,"Bonferroni");bonfChecks++}assert(part===V&&V>0n&&den>=V,"exact product");
patterns.push({K,labels:labels.map(String),modulus:String(M),gain:String(G.at(-1)),duration:String(T),tinyPrimes:npr})
}
// Two polynomial-label geometry with a translated small prefix and arbitrary even suffix.
// All tests are residue arithmetic, not claims of actual hits at these proxy sizes.
let tuples=0,residueChecks=0,cofactorChecks=0,collisionResidues=0;
for(let r of [109n,157n,181n,193n])for(let q of [1009n,1201n,1297n,1429n])for(let g of [0n,12n,60n])for(let d of [0n,2n,8n,84n,500n]) {
if(!prime(q)||g+3n>=r||q<=r+g)continue;
let y0=crt(mod(-d,q),q,mod(1n-q-g-d,r),r),M=r*q;
if(mod(y0+d-1n,r)===0n||mod(y0+d+1n,r)===0n)continue;
let shifts=[-1n,1n,d+q-2n,d+q,d+q+g+r-3n,d+q+g+r-1n];
assert(new Set(shifts.map(String)).size===6,"six distinct shifts");
for(const e of [-1n,1n]){
let t=2003n;assert(prime(t)&&t!==q&&t!==r,"terminal pin prime");
let y=crt(y0,M,mod(-e,t),t),P=M*t;
for(let ell of [11n,13n,17n,19n,23n,29n,31n,37n]){
let raw=0,div=0;for(let i=0n;i<ell;i++){
let x=y+P*i,Y=x+d+q-1n,X=Y+g,A=X+r-1n;
assert(X%r===0n&&(Y+1n)%q===0n&&(x+e)%t===0n,"three pins");
let v=[A+1n,A-1n,Y+1n,Y-1n,x+e,x-e],u=[(A+1n)/r,A-1n,(Y+1n)/q,Y-1n,(x+e)/t,x-e];
assert(u.every((z,j)=>j===0?z*r===v[j]:j===2?z*q===v[j]:j===4?z*t===v[j]:z===v[j]),"exact division");
if(v.some(z=>mod(z,ell)===0n))raw++;if(u.some(z=>mod(z,ell)===0n))div++;cofactorChecks++;
}
assert(raw===div,"root equivalence");
const det=new Set(shifts.map(z=>String(mod(z,ell))));assert(raw===det.size,"root determinant");if(raw<6)collisionResidues++;residueChecks++;
}tuples++;
}}
assert(tuples>0&&collisionResidues>0&&clockChecks===6&&bonfChecks>0,"nonvacuity");
return {coefficient:coefficient(),patterns,pinChecks,clockChecks,localChecks,bonfChecks,tuples,residueChecks,cofactorChecks,collisionResidues}
}
console.log(JSON.stringify(audit(),null,2));
