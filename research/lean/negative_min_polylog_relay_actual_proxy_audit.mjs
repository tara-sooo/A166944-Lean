// Actual finite canonical plus-3 and positive relay examples with relaxed finite cutoffs; not an asymptotic test.
function audit(){
 const ck=(v,m)=>{if(!v)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 const cap=400000,spf=new Uint32Array(cap+1),primes=[];
 for(let i=2;i<=cap;i++){if(!spf[i]){spf[i]=i;primes.push(i)}for(const p of primes){if(p>spf[i]||i*p>cap)break;spf[i*p]=p}}
 function factors(n){
  ck(Number.isSafeInteger(n)&&n>0,"integer factor domain");const out=[];
  for(const p of primes){if(p*p>n)break;if(n%p===0){out.push(p);while(n%p===0)n/=p;}}
  if(n>1){ck(n<=cap*cap,"factor coverage");out.push(n);}return out;
 }
 const prime=n=>n>1&&factors(n)[0]===n;
 function inv(a,p){let b=1;while(mod(a*b,p)!==1)b++;return b;}
 function crt(a,m,b,p){for(let j=0;j<p;j++)if(mod(a+j*m,p)===b)return a+j*m;throw Error("CRT");}
 function next(x,h){let n=h-x/2,best=null;for(const s of [1,-1])for(const p of factors(x+s)){const w=mod((s===1?0:p+2)-n,2*p)||2*p;if(!best||w<best.w||w===best.w&&p<best.p)best={p,s,w};}return best;}
 function step(x,h,e){return [x-e.p+1,h+e.w-(e.p-1)/2]}
 let candidates=0,rough=0,gate=0,relay1=0,relay2=0,quiet=0,nextChecks=0,shifts=0,collisionChecks=0,examples=[];
 const labels=[13,61],g=[0,12,72],M=12*13*61;
 for(const r of primes.filter(p=>p>=2003&&p<5000&&p%3===2)){
  let D=0,v=11,m=12,ok=true,waits=[];
  for(let i=0;i<2;i++){
   const t=labels[i],b=mod(1+(1+g[i])*inv(r,t),t),w=mod((t-1)/2-r-1-D,2*t)||2*t;
   if(!b||mod(r*b-2,t)===0||mod(2*r-3,t)===0||w<t||10*w>14*t){ok=false;break;}
   v=crt(v,m,b,t);m*=t;waits.push(w);D+=w-(t-1)/2;
  }
  if(!ok)continue;ck(m===M,"modulus");
  for(let j=5;j<=1200;j++){
   const vv=v+j*M,n=r*vv,A=n-1;if(vv<=4*r||!prime(vv))continue;candidates++;
   if(factors(n-2)[0]<=4*r)continue;rough++;
   let x=A,h=3,e=next(x,h);
   ck(e.p===r&&e.s===1&&e.w===(3*r-7)/2,"isolated birth");
   [x,h]=step(x,h,e);ck(h===r&&x===r*(vv-1),"first high");
   e=next(x,h);if(e.p!==3||e.s!==1||e.w!==2)continue;gate++;
   [x,h]=step(x,h,e);ck(h===r+1&&x%12===0,"three gateway");
   const y=x;let passed=0;
   for(let i=0;i<2;i++){e=next(x,h);if(e.p!==labels[i]||e.s!==1||e.w!==waits[i])break;const hh=h;[x,h]=step(x,h,e);ck(x===y-g[i+1]&&2*(h-hh)>=labels[i],"actual positive relay");passed++;}
   if(passed>=1)relay1++;
   if(passed<2)continue;relay2++;
   e=next(x,h);ck(e.w>0,"actual next wait");
   const nf=next(x,h+e.w-1);ck(nf.p===e.p&&nf.s===e.s&&nf.w===1,"last idle and next winner");nextChecks++;
   if(e.w>=10){quiet++;if(examples.length<6)examples.push({r,v:vv,A,y,z:x,waits,next:e});}
   const f=[0,-2,...g.flatMap(d=>[-r-d-3,-r-d-1])];
   ck(new Set(f).size===f.length,"distinct mixed shifts");shifts++;
   for(const p of primes.filter(p=>p<150&&p!==r)){
    const vals=f.map(c=>mod(c*inv(r,p),p));
    for(let i=0;i<f.length;i++)for(let k=i+1;k<f.length;k++){ck((vals[i]===vals[k])=== (mod(f[i]-f[k],p)===0),"determinant collision");collisionChecks++;}
   }
   if(quiet>=12)break;
  }
  if(quiet>=12)break;
 }
 ck(rough>0&&gate>0&&relay2>0&&quiet>0,"nonvacuous actual proxies");
 return{labels,candidates,rough,gate,relay1,relay2,quiet,nextChecks,shifts,collisionChecks,examples};
}
console.log(JSON.stringify(audit(),null,2));
