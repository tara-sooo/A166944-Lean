// Finite checks: double marks, one signed residual, prime-residual CRT, Richert cover.
// Run: node research/grh-prime-leaves/two-residual-sieve-audit.mjs
function audit(){
 const N=320002,spf=new Int32Array(N+1),mu=new Int8Array(N+1),om=new Uint8Array(N+1);mu[1]=1;
 for(let p=2;p<=N;p++)if(!spf[p])for(let n=p;n<=N;n+=p)spf[n]||=p;
 for(let n=2;n<=N;n++){let p=spf[n],k=n/p;mu[n]=k%p===0?0:-mu[k];om[n]=om[k]+1;}
 const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a}, prime=n=>n>=2&&spf[n]===n;
 const mod=(a,m)=>((a%m)+m)%m;
 function inv(a,m){if(m===1)return 0;let x=0,y=1,r=m,s=mod(a,m);while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}if(r!==1)throw Error("nonunit");return mod(x,m)}
 const ds=[1,3,5,7,15,21,35,105],marks=[1,11,13,17,19,23,143,187,221];
 let signed=0,split=0,primeCRT=0,roughMark=0,weighted=0,excluded=0;
 for(const X of [10000,40000,150000])for(const a of marks)for(const b of marks){
  if(gcd(a,b)!==1)continue;
  const lo=Math.ceil(X/a),hi=Math.ceil((2*X-2)/a);
  let raw=0,trans=0;
  for(let k=lo;k<hi;k++)if(k%2&&gcd(k,a)===1&&mu[k]&&(a*k+2)%b===0){
   let w=0;for(const d of ds)if((a*k*(a*k+2))%d===0)w+=mu[d];
   raw+=mu[k]*w;
  }
  for(const d of ds){
   for(let d1=1;d1<=d;d1++)if(d%d1===0){
    let d2=d/d1;if(gcd(d1,d2)!==1)throw Error("squarefree split");
    if(gcd(d1,a)!==1)continue;
    const q=2*b*d2, B=b*d2;let r=B===1?0:mod(-2*inv(a*d1,B),B);if(r%2===0)r+=B;
    let sum=0;
    for(let l=r+q*Math.ceil((Math.ceil(lo/d1)-r)/q);l<Math.ceil(hi/d1);l+=q){
      if(gcd(l,a*d1)===1)sum+=mu[l];
      if((a*d1*l+2)%B!==0||l%2===0)throw Error("CRT");
      split++;
    }
    trans+=mu[d]*mu[d1]*sum;
   }
  }
  if(raw!==trans)throw Error("signed expanded equality");signed++;
  let cnt=0,s=0,t=0;
  for(let k=lo;k<hi;k++)if(mu[a*k]&&spf[a*k]>7&&mu[a*k+2]&&spf[a*k+2]>7&&(a*k+2)%b===0){
   cnt++;s+=om[k]%2?-1:1;t+=om[(a*k+2)/b]%2?-1:1;
   if(mu[a*k]!==mu[a]*mu[k]||mu[a*k+2]!==mu[b]*mu[(a*k+2)/b])throw Error("residual parity");
   roughMark++;
  }
  // Mixed prime-residual counts with arbitrary interval endpoints.
  for(const d of ds){
   if(gcd(b,a*d)!==1)continue;
   const q0=Math.max(8,Math.ceil((X+2)/b)),q1=Math.ceil(2*X/b);
   let c1=0,c2=0;
   for(let k=lo;k<hi;k++)if(k%d===0&&(a*k+2)%b===0){let q=(a*k+2)/b;if(q>=q0&&q<q1&&prime(q))c1++;}
   let m=a*d,r=m===1?0:mod(2*inv(b,m),m);
   for(let q=r+m*Math.ceil((q0-r)/m);q<q1;q+=m)if(prime(q))c2++;
   if(c1!==c2)throw Error("prime residual CRT");primeCRT++;
  }
 }
 // Richert weight tests: log exponents in thousandths of L; k <= X^.995.
 let st=123456789;
 const rand=()=>{st=(Math.imul(st,1664525)+1013904223)>>>0;return st};
 for(let r=1;r<=7;r++)for(let j=0;j<500;j++){
   let xs=Array.from({length:r},()=>126+rand()%210),sum=xs.reduce((a,b)=>a+b,0);
   if(sum>995)continue;
   let w=1-xs.reduce((s,x)=>s+Math.max(0,1-3*x/1000),0);
   if(w>1+1e-12||r>=4&&w>1e-12)throw Error("Richert cover");
   if(r>=4)excluded++;weighted++;
 }
 let theta=.47,h=1/8,y=1/3,gamma=.5772156649015329;
 let f=2*Math.exp(gamma)*Math.log(theta/h-1)/(theta/h);
 let integral=(Math.log(y/h)/theta+(3-1/theta)*Math.log((theta-y)/(theta-h)));
 let upper=2*Math.exp(gamma)*h*integral,margin=f-upper;
 let quad=0,M=200000;for(let i=0;i<M;i++){let t=h+(y-h)*(i+.5)/M;quad+=(1-3*t)/(t*(theta-t))*(y-h)/M;}
 if(Math.abs(quad-integral)>1e-9||margin<=.35)throw Error("integral");
 let S=1.3203236316937391,J=Math.log(.02*(1-.015)/(.015*(1-.02)));
 let coefficient=8*S*Math.exp(-gamma)*margin*Math.log(2)*J;
 return {N,signed,split,primeCRT,roughMark,weighted,excluded,theta,h,y,f,upper,margin,integral,quad,coefficient};
}
console.log(JSON.stringify(audit(),null,2));
// Observed: {"N":320002,"signed":165,"split":530028,"primeCRT":1320,"roughMark":23019,"weighted":1960,"excluded":460,"theta":0.47,"h":0.125,"y":0.3333333333333333,"f":0.9618081710440779,"upper":0.5695352694739156,"margin":0.39227290157016226,"integral":1.2790839130878058,"quad":1.279083913084287,"coefficient":0.47209656554603857}
