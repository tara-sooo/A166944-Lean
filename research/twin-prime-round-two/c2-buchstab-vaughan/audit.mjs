// Node.js, no dependencies. Run node audit.mjs
function audit(){
 const log=Math.log,assert=(x,m)=>{if(!x)throw Error(m)};
 function sieve(N){const sp=new Int32Array(N+1),mu=new Int8Array(N+1),om=new Uint8Array(N+1),lam=new Float64Array(N+1);mu[1]=1;for(let p=2;p<=N;p++)if(!sp[p])for(let k=p;k<=N;k+=p)if(!sp[k])sp[k]=p;for(let n=2;n<=N;n++){let p=sp[n],k=n/p;om[n]=om[k]+1;mu[n]=k%p===0?0:-mu[k];if(k===1||lam[k]&&sp[k]===p)lam[n]=log(p)}return {sp,mu,om,lam}}
 function divisors(n,sp){let ds=[1];while(n>1){let p=sp[n],e=0;while(n%p===0){e++;n/=p}let l=ds.length,k=1;for(let j=1;j<=e;j++){k*=p;for(let i=0;i<l;i++)ds.push(ds[i]*k)}}return ds}
 function root(X,a,b){let l=0,r=X+1;const pow=BigInt(X)**BigInt(a);while(r-l>1){let m=Math.floor((l+r)/2);if(BigInt(m)**BigInt(b)<=pow)l=m;else r=m}return l}
 function terms(n,U,V,sp,mu,lam){let I1=0,I2=0,II=0;for(let d of divisors(n,sp)){if(!mu[d])continue;if(d<=U)I1+=mu[d]*log(n/d);for(let c of divisors(n/d,sp)){if(!lam[c])continue;if(d<=U&&c<=V)I2-=mu[d]*lam[c];if(d>U&&c>V)II+=mu[d]*lam[c]}}return [I1,I2,II]}
 function integ(f,a,b,N=10000){if(b<=a)return 0;let d=(b-a)/N,s=f(a)+f(b);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+i*d);return s*d/3}
 function j2(a,b){return log(b/(1-b))-log(a/(1-a))}
 function j3(a,b){return integ(t=>log((1-2*t)/t)/(t*(1-t)),a,Math.min(b,1/3))}
 const S=1.320323631693739, bands=[[29,100,32,100],[32,100,1,3],[1,3,1,2],[3,11,1,2]];
 let rows=[],wheels=[],checks=0;
 for(let X of [2**16,2**18,2**20]){
  const {sp,mu,om,lam}=sieve(2*X+2),L=log(X),U=root(X,1,5),V=root(X,1,10),scale=S*X/L, z=root(X,3,11),cuts=bands.map(([a,b,c,d])=>[root(X,a,b),root(X,c,d),a/b,c/d]), sums=cuts.map(([lo,hi,a,b])=>({a,b,J2:j2(a,b),J3:j3(a,b),B2:0,B3:0,Tw2:0,Tw3:0,I1:0,I2:0,II:0,weighted:0,pp:0})),odd={alpha:.32,prime:0,three:0,I1:0,I2:0,II:0,weighted:0,pp:0,H:0},z32=root(X,8,25);let F=0,Ep=0,Er=0,H=0;
  for(let n=X+1;n<=2*X;n++){
   let m=n+2,q=sp[m],g=om[m]%3===1?2:-1,P=sp[n]===n?log(n):0;
   if(q>7){let A=0;if(mu[n])for(let d of divisors(n,sp))if(d<=30)A+=mu[d]*log(30/d);F+=A*g;Ep+=(A-P)*g;if(q<=z)Er+=P*g;else H+=P*g}
   if(!mu[m])continue;
   const which=cuts.map(([lo,hi])=>q>lo&&q<=hi&&om[m]>=2&&om[m]<=3),isOdd=q>z32&&(om[m]===1||om[m]===3);
   if(!which.some(Boolean)&&!isOdd)continue;
   const [I1,I2,II]=terms(n,U,V,sp,mu,lam);
   assert(Math.abs(I1+I2+II-lam[n])<1e-9,"Vaughan pointwise");checks++;
   for(let i=0;i<sums.length;i++)if(which[i]){let s=sums[i],sg=om[m]===2?-1:1;s[om[m]===2?"B2":"B3"]++;if(P)s[om[m]===2?"Tw2":"Tw3"]++;s.I1+=sg*I1;s.I2+=sg*I2;s.II+=sg*II;s.weighted+=sg*P;s.pp+=sg*(lam[n]-P)}
   if(isOdd){odd[om[m]===1?"prime":"three"]++;odd.I1+=I1;odd.I2+=I2;odd.II+=II;odd.weighted+=P;odd.pp+=lam[n]-P;if(P)odd.H++}
  }
  assert(Math.abs(F-Ep-Er-H)<1e-6*X,"wheel identity");wheels.push({X,F_over_X:F/X,Ep_over_X:Ep/X,Er_over_X:Er/X,H_over_X:H/X});
  for(let s of [...sums,odd]){assert(Math.abs(s.I1+s.I2+s.II-s.weighted-s.pp)<1e-6*X,"aggregate identity");s.TypeI_over_LU=(s.I1+s.I2)/scale;s.TypeII_over_LU=s.II/scale;s.weighted_over_LU=s.weighted/scale;if("J2"in s){s.TypeI_limit=s.J3-s.J2;s.anti_TypeII_limit=-s.J2-s.J3}else{s.J3=j3(.32,1/3);s.TypeI_limit=1+s.J3;s.TypeII_threshold=-1+3*s.J3;s.anti_TypeII_limit=-1-s.J3}}
  rows.push({X,U,V,sums,odd});
 }
 const X=512,H=128,v=5,den=16*H,num=45,{sp,mu,om}=sieve(2*X+2),gcd=(a,b)=>b?gcd(b,a%b):a,sg=n=>om[n]%2?-1:1;let removed=0,added=0,twins=0,remainingTwin=0,oldZ=0,newZ=0,actualLow=0,newLow=0,modelMarks=0;const rough=n=>mu[n]&&sp[n]>v;
 for(let lo=X;lo<2*X;lo+=H){
  for(let n=lo+1;n<=lo+H;n++){let m=n+2,low=sp[n]>3&&sp[m]>3;if(low){actualLow+=den;oldZ+=den*sg(n)*sg(m)}if(sp[n]===n&&sp[m]===m)twins++;if(rough(n)&&rough(m)){removed++;continue}if(low){newLow+=den;newZ+=den*sg(n)*sg(m)}if(sp[n]===n&&sp[m]===m)remainingTwin++}
  for(let n=lo+1;n<=lo+H;n++)if(rough(n))for(let m=lo+3;m<=lo+H+2;m++)if(rough(m)&&gcd(n,m)===1&&sg(n)!==sg(m)){added+=num;newLow+=num;newZ-=num;if(sp[n]===n&&sp[m]===m)remainingTwin++;modelMarks++}
 }
 assert(remainingTwin===0&&twins>0,"hybrid twin zero");assert(Math.abs(newZ-oldZ)<=removed*den+added,"TV signed");assert(Math.abs(newLow-actualLow)<=removed*den+added,"TV total");const controls=[[0,4,0],[2,1,1]].map(([t,b,c])=>({t,b,c,A:t+b+c,M1:b+3*c,M2:3*c,Chen:t+b}));assert(controls.every(x=>x.A===4&&x.M1===4&&x.Chen>=3),"small LP");
 return {checks,wheels,rows,hybrid:{X,H,v,den,num,removed,addedNumerator:added,modelMarks,twins,remainingTwin,actualLowNumerator:actualLow,newLowNumerator:newLow,oldZNumerator:oldZ,newZNumerator:newZ,totalVariationUpperNumerator:removed*den+added},controls};
}
console.log(JSON.stringify(audit(),null,2));
