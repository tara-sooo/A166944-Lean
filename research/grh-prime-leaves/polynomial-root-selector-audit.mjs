// Finite audit for the fixed root-of-unity polynomial prime selectors.
// Run: node research/grh-prime-leaves/polynomial-root-selector-audit.mjs
function audit(){
 const N=600000,spf=new Int32Array(N+3),om=new Uint8Array(N+3),mu=new Int8Array(N+3);mu[1]=1;
 for(let p=2;p<=N+2;p++)if(!spf[p]){for(let n=p;n<=N+2;n+=p)if(!spf[n])spf[n]=p;}
 const prime=n=>n>=2&&spf[n]===n;
 const log=new Float64Array(N+3),S3=new Float64Array(N+3),S5=new Float64Array(N+3);
 for(let n=2;n<=N+2;n++){let p=spf[n],a=n/p;om[n]=om[a]+1;mu[n]=a%p===0?0:-mu[a];log[n]=Math.log(n);S3[n]=S5[n]=1;}
 for(let d=2;d*d<=N+2;d++)if(mu[d])for(let n=d*d;n<=N+2;n+=d){let t=Math.max(0,1-2*log[d]/log[n]),c=t*t*t;S3[n]+=mu[d]*c;S5[n]+=mu[d]*c*t*t;}
 let checks=0,oddHigh=0,maxErr=0,maxHigh=0;
 const A=new Float64Array(N+3),U=new Float64Array(N+3);
 for(let n=2;n<=N+2;n++){const P=prime(n)?1:0;A[n]=mu[n]!==0?S5[n]:0;U[n]=6*P-A[n];const sel=om[n]%6===1?A[n]:0;const sel3=mu[n]!==0&&om[n]%4===1?S3[n]:0;maxErr=Math.max(maxErr,Math.abs(sel-P),Math.abs(sel3-P));if(Math.abs(sel-P)>1e-10||Math.abs(sel3-P)>1e-10)throw Error("selector "+n);checks+=2;if(mu[n]&&om[n]%2&&om[n]>=7){oddHigh++;maxHigh=Math.max(maxHigh,Math.abs(S5[n]));}}
 let state=20261202;const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return 1+(state%1000)};
 let synth=0,zeroHigh=0,nearBalanced=[];
 for(let r=1;r<=13;r++)for(let j=0;j<50;j++){
   const w=Array.from({length:r},rand),T=w.reduce((a,b)=>a+b,0);
   let half=0n,full=0n;
   for(let b=0;b<(1<<r);b++){let s=0,k=0;for(let i=0;i<r;i++)if(b>>i&1){s+=w[i];k++;}const t=BigInt(T-2*s),a=(k%2?-1n:1n)*t**5n;full+=a;if(t>0n)half+=a;}
   if(r%2&&2n*half!==full)throw Error("odd complement");
   if(r>5&&full!==0n)throw Error("finite difference");
   if(r%6===1&&half!==(r===1?BigInt(T)**5n:0n))throw Error("root filter");
   if(r%2&&r>5)zeroHigh++;
   synth++;
 }
 const loc=[];
 for(const p of [2,3,5,7,11,13,17,19,23,29,31]){
   const k=[0,0,0,0];for(let n=0;n<p*p;n++)if(n%(p*p)!==0&&(n+2)%(p*p)!==0){for(let i=0;i<2;i++)for(let j=0;j<2;j++)if((!i||n%p===0)&&(!j||(n+2)%p===0))k[2*i+j]++;}
   const want=p===2?[2,0,0,0]:[p*p-2,p-1,p-1,0];
   if(k.some((x,i)=>x!==want[i]))throw Error("local "+p);
   loc.push({p,counts:k});
 }
 const rows=[];
 for(const X of [10000,50000,100000,300000]){
   let aa=0,pa=0,ap=0,uu=0,twins=0;
   for(let n=X;n+2<2*X;n++){let p=prime(n)?1:0,q=prime(n+2)?1:0;aa+=A[n]*A[n+2];pa+=p*A[n+2];ap+=A[n]*q;uu+=U[n]*U[n+2];twins+=p*q;}
   const err=uu+6*(pa+ap)-aa-36*twins;if(Math.abs(err)>1e-6)throw Error("pair identity");
   rows.push({X,twins,aa,pa,ap,uu,identityError:err});
 }
 return {N,checks,oddHigh,maxErr,maxHigh,synth,zeroHigh,localChecks:loc,rows};
}
console.log(JSON.stringify(audit(),null,2));
// Observed: {"N":600000,"checks":1200002,"oddHigh":2,"maxErr":7.155734338404329e-16,"maxHigh":2.619361247320062e-16,"synth":650,"zeroHigh":200,"localChecks":[{"p":2,"counts":[2,0,0,0]},{"p":3,"counts":[7,2,2,0]},{"p":5,"counts":[23,4,4,0]},{"p":7,"counts":[47,6,6,0]},{"p":11,"counts":[119,10,10,0]},{"p":13,"counts":[167,12,12,0]},{"p":17,"counts":[287,16,16,0]},{"p":19,"counts":[359,18,18,0]},{"p":23,"counts":[527,22,22,0]},{"p":29,"counts":[839,28,28,0]},{"p":31,"counts":[959,30,30,0]}],"rows":[{"X":10000,"twins":137,"aa":2504.341240630335,"pa":648.219109479119,"ap":649.9936682613343,"uu":-352.9354258123815,"identityError":3.637978807091713e-12},{"X":50000,"twins":519,"aa":11403.539074578017,"pa":2669.52561936964,"ap":2667.5518935446194,"uu":-1934.926002907598,"identityError":-6.184563972055912e-11},{"X":100000,"twins":936,"aa":21885.29317224374,"pa":4891.001411921229,"ap":4896.8260153061265,"uu":-3145.6713911204342,"identityError":-4.3655745685100555e-11},{"X":300000,"twins":2337,"aa":61433.99509131733,"pa":12942.692126082056,"ap":12935.074242462066,"uu":-9700.603119947576,"identityError":-1.7462298274040222e-10}]}

function concentrationAudit(){
 let st=19781; const draw=()=>{st=(Math.imul(st,1103515245)+12345)>>>0;return 1+st%100;};
 const half=(w,k)=>{const T=w.reduce((a,b)=>a+b,0);let s=0n;for(let b=0;b<1<<w.length;b++){let t=T,r=0;for(let i=0;i<w.length;i++)if(b>>i&1){t-=2*w[i];r++;}if(t>0)s+=(r%2?-1n:1n)*BigInt(t)**BigInt(k);}return s<0n?-s:s;};
 const fact=(k,j)=>{let a=1n;for(let i=0;i<j;i++)a*=BigInt(k-i);return a;};
 let derivative=0,combined=0,strictBand=0;
 for(let r=1;r<=12;r++)for(let a=0;a<40;a++){
  const w=Array.from({length:r},draw).sort((a,b)=>a-b),T=BigInt(w.reduce((a,b)=>a+b,0)),S=half(w,5);let prod=1n;
  for(let j=0;j<=Math.min(5,r);j++){if(j)prod*=BigInt(w[j-1]);let cap=(1n<<BigInt(r))*fact(5,j)*prod*T**BigInt(5-j);if(S>cap)throw Error("derivative inequality");derivative++;}
 }
 for(let i=0;i<500;i++){
   const r=1+draw()%7,s=1+draw()%7,w=Array.from({length:r},draw).sort((a,b)=>a-b),v=Array.from({length:s},draw).sort((a,b)=>a-b);
   const T=w.reduce((a,b)=>a+b,0),V=v.reduce((a,b)=>a+b,0);
   const all=w.map(p=>({p,side:0,scale:T})).concat(v.map(p=>({p,side:1,scale:V}))).sort((a,b)=>a.p/a.scale-b.p/b.scale);
   if(all.length<5)continue;
   const five=all.slice(0,5),j=five.filter(a=>a.side===0).length,l=5-j;
   const num=five.reduce((a,b)=>a*BigInt(b.p),1n);
   const cap=(1n<<BigInt(r+s))*fact(5,j)*fact(5,l)*num*BigInt(T)**BigInt(5-j)*BigInt(V)**BigInt(5-l);
   if(half(w,5)*half(v,5)>cap)throw Error("combined derivative inequality");
   const q=five[4].p/five[4].scale;
   let hi=1;while(q<=hi/2)hi/=2;
   const below=all.filter(a=>a.p/a.scale<=hi/2);
   if(below.length>=5||below.some(a=>!five.includes(a)))throw Error("lower band selection");
   const lhs=five.reduce((a,b)=>a*b.p/b.scale,1),rhs=hi**5*below.reduce((a,b)=>a*b.p/b.scale/hi,1);
   if(lhs>rhs+1e-13)throw Error("band weight");
   combined++;strictBand++;
 }
 return {derivative,combined,strictBand};
}
console.log(JSON.stringify(concentrationAudit(),null,2));
// Observed concentration identities: {"derivative":2480,"combined":443,"strictBand":443}
