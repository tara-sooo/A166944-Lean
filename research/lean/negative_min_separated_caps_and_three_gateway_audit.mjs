// Exact separated-cap budgets and finite p=3 gateway proxies; no asymptotic sieve assertion.
function audit(){
 const ck=(b,m)=>{if(!b)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 const E=10000,rows=[[4000,4000],[7000,2500],[9000,500]];
 const budgets=rows.map(([b,z])=>{ck(b+z<E&&2*z<E,"separated support budget");return {beta:b/E,alpha:z/E,time:2*b/E,all:(4*E-2*z)/E,nonTwin:(46*E/10-2*z)/E}});
 ck(2856+200+5000+400<E,"full logarithmic modulus sieve remainder");
 ck(200<2855&&E-2855+800+200<E,"wall and bivariate sieve margin");
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function inv(a,p){for(let u=1;u<p;u++)if(mod(a*u,p)===1)return u;throw Error("inverse")}
 let local=0,forced=0,clocks=0,roots=0,mirror=0,early=0,post=0;
 for(const p of [3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61]){
  const v=p===3?2:1;
  for(let r=1;r<p;r++){
   if(mod(r*v-2,p)===0)continue;
   const x=mod(r*(v-1),p),land=mod(x-2,p);
   if(p===3){ck(r===2&&x===2&&land===0,"forced three gateway");forced++;}
   else ck(x===0&&land===p-2,"v-one shifted units");
   ck(mod(land-1,p)!==0&&mod(land+1,p)!==0,"post-three units");local++;
  }
 }
 const ps=[];for(let n=2;n<=200000;n++)if(ps.every(p=>p*p>n||n%p!==0))ps.push(n);
 function eg(a,b){if(!b)return[a,1n,0n];const[d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
 function crt(a,m,b,p){const[d,x]=eg(m,p);ck(d===1n,"crt");return a+m*((((b-a)*x)%p+p)%p)}
 let v0=3n,M=4n,Z=23;
 for(const p of ps.filter(p=>p>=3&&p<=Z)){v0=crt(v0,M,p===3?2n:1n,BigInt(p));M*=BigInt(p)}
 const next=(x,h,limit)=>{for(let w=1;w<=limit;w++){const n=h-x/2n+BigInt(w),sign=n%2n===0n?1n:-1n;const d=gcd(x+sign,sign===1n?n:n-2n);const a=d<0n?-d:d;if(a<=1n)continue;for(const p of ps){if(a%BigInt(p)===0n)return{p,w,sign};if(BigInt(p)*BigInt(p)>a)break;}ck(a<=200000n,"factor range");return{p:Number(a),w,sign};}return null};
 for(const r0 of ps.filter(p=>p>Z&&p%3===2&&p<2000)){
  const r=BigInt(r0);
  for(let j=1;j<=60;j++){
   const v=v0+BigInt(j)*M,A=r*v-1n,X=r*(v-1n);
   if(ps.some(q=>q<=4*r0&&(v%BigInt(q)===0n||(r*v-2n)%BigInt(q)===0n)))continue;
   const e=next(A,3n,(3*r0-7)/2);ck(e&&e.p===r0&&e.sign===1n,"actual isolated birth");
   ck(A%6n===0n&&X%4n===2n,"canonical parity");roots++;
   const f=next(X,r,2);ck(f,"three opportunity");
   if(f.p!==3){ck(f.p>Z,"outside preemption");early++;continue;}
   ck(f.w===2&&f.sign===1n,"three first");clocks++;
   const x=X-2n,h=r+1n;
   ck(x%6n===0n,"canonical-center landing");
   for(const p of ps.filter(p=>p<=Z))ck((x-1n)%BigInt(p)!==0n&&(x+1n)%BigInt(p)!==0n,"all prescribed primes absent");
   const g=next(x,h,8);
   if(g){ck(g.p>Z,"post outsider");post++;}else mirror++;
   break;
  }
 }
 ck(roots>0&&mirror>0,"nonvacuous finite gateways");
 return{budgets,local,forced,clocks,roots,early,post,quietAfterThree:mirror};
}
console.log(JSON.stringify(audit(),null,2));
