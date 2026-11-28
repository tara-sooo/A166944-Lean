// Exact finite exceptional-character reference cancellation, positive measure, and support-budget audit; not an analytic prime-distribution test.
function audit(){
 const chk=(b,m)=>{if(!b)throw Error(m)},mod=(x,m)=>(x%m+m)%m;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function inv(a,m){for(let i=1;i<m;i++)if(mod(a*i,m)===1)return i;throw Error("inverse");}
 function crt(a,m,b,n){return a+m*mod((b-a)*inv(m%n,n),n);}
 const units=m=>Array.from({length:m},(_,i)=>i).filter(i=>gcd(i,m)===1);
 const leg=(a,p)=>{a=mod(a,p);if(!a)return 0;for(let i=1;i<p;i++)if(i*i%p===a)return 1;return -1;};
 const divisors=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);
 const mu=n=>{let s=1;for(let p=2;p<=n;p++)if(n%p===0){n/=p;s=-s;if(n%p===0)return 0;}return s;};
 let cancellation=0,marginal=0,upper=0,goodLower=0,nontrivial=0;
 // Artificial real primitive characters on squarefree odd conductors. The
 // exceptional density is scaled by 10 to keep all calculations integral.
 for(const [a,B] of [[3,11],[5,13],[7,17]]){
   const cond=a*B;
   for(const m of [a,B,cond,2*cond,4*a]){
     for(const f of [19,23,19*23]){
       if(gcd(m,f)!==1)continue;
       for(const b of units(m)){
         const chi=m%cond===0?leg(b,a)*leg(b,B):0;
         for(const q of [29,31]){
           const c=2;
           // For each j|f the reference mass times phi(j) is the
           // same adjusted mass of the b class. No exceptional character
           // on a high divisor can introduce a new dependence on j.
           let z=0;
           for(const j of divisors(f)){
             const r=j===1?b:crt(b,m,mod(c*inv(q%j,j),j),j);
             const weight=(m*j)%cond===0?10-7*leg(r,a)*leg(r,B):10;
             chk(weight===10-7*chi,"exceptional character fixed by m");
             z+=mu(f/j)*weight;
           }
           chk(z===0,"primitive conductor cancellation");cancellation++;
         }
       }
     }
   }
   for(const b of units(a))for(const nbad of [0,1,2,3]){
     const U=units(B),bad=U.slice(0,nbad),good=U.slice(nbad);
     for(const kap of [0,1,7,10]){
       let sum=0,bs=0,gs=0;
       for(const v of U){const rho=10-kap*leg(b,a)*leg(v,B);chk(rho>=0&&rho<=20,"nonnegative tilt");sum+=rho;if(bad.includes(v))bs+=rho;else gs+=rho;upper++;}
       chk(sum===10*(B-1),"marginal when B omitted");marginal++;
       chk(bs<=20*nbad&&gs>=10*(B-1)-20*nbad,"bad-set deletion");
       chk(Math.abs(gs-10*good.length)<=10*nbad,"good-set almost neutral");goodLower++;
       if(gs!==10*good.length)nontrivial++;
     }
   }
 }
 // Exact exponent budgets in units 1/10^7.
 const E=10000000n,pLo=2499000n,pHi=2499200n,c=2499400n,D=4999500n,mu0=50n,sigma=1000n,eps=500n,middle=20n,tiny=5n,pins=10n,theta=2500200n,terminalRoot=100n;
 chk(D===E/2n-eps&&D>2n*c,"positive high linear sieve");
 chk(3n*mu0<sigma&&3n*mu0<eps&&6n*mu0<pLo,"large conductor margin");
 chk(2n*(mu0+sigma)<E-pHi,"long-prime BV margin");
 chk(mu0<pLo&&sigma<pLo&&D<E-pHi,"prime sizes");
 chk(middle+2n*tiny+pins<mu0,"small support");
 chk(pHi+theta+pins+E/2n+2n*terminalRoot<E,"terminal medium margin");
 // k=floor(L^1/5): exponent inequalities for error/density domination.
 const growth={k:20,N:40,density:21,euler:31,error:50};
 chk(growth.N<growth.error&&growth.euler<growth.error&&growth.density<growth.error,"exponential saving");
 // Same center geometry in long prime v; pin classes all reduced.
 const r=61,q=181,p=1009,t=421,g=0;
 let M=4,v=3;
 for(const [l,xres] of [[r,2-p-q],[q,1-p],[t,g-1]]){v=crt(v,M,mod(1+xres*inv(p%l,l),l),l);M*=l;}
 v+=100*M;const x=p*(v-1),Y=x+p-1,X1=Y+q-1,A=X1+r-1,Z=x-g;
 chk((A+1)%r===0&&(X1+1)%q===0&&(Y+1)%p===0&&(Z+1)%t===0,"long-variable spatial pins");
 for(const l of [r,q,t])chk(gcd(v,l)===1,"long cofactor unit");
 return{cancellation,marginal,upper,goodLower,nontrivial,exponents:{pLo:Number(pLo)/Number(E),pHi:Number(pHi)/Number(E),c:Number(c)/Number(E),D:Number(D)/Number(E),smallSupport:Number(middle+2n*tiny+pins)/Number(E),theta:Number(theta)/Number(E),mediumTerminalSlack:Number(E-pHi-theta-pins-E/2n-2n*terminalRoot)/Number(E)},growth};
}
console.log(JSON.stringify(audit(),null,2));
