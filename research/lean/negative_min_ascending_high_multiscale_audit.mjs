// Finite actual recurrence check of ascending HIGH word; exact support exponent checks. This does not verify asymptotic sieve lower bounds.
function audit(){
 const assert=(b,m)=>{if(!b)throw Error(m)},mod=(a,m)=>((a%m)+m)%m;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a};
 const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
 const primes=[];for(let p=2;p<=2000;p++)if(prime(p))primes.push(p);
 const rough=(n,z)=>n>1&&primes.every(p=>p>=z||n%p!==0);
 const ps=[61,181],Q=60,H=400,z0=724,Z=1600;
 let G=[0];for(const p of ps)G.push(G.at(-1)+p-1);
 let a=30,M=Q; // x=30 mod60 -> 2 mod4, 0 mod3,5
 for(let i=0;i<ps.length;i++){let p=ps[i];assert(prime(p)&&p%Q===1,"pin prime");while(mod(a-G[i]+1,p)!==0)a+=M;M*=p;}
 assert(a%6===0&&a%4===2,"birth class");
 const forms=A=>[ (A+1)/ps[0],A-1,(A-G[1]+1)/ps[1],A-G[1]-1,A-G[2]-1,A-G[2]+1 ];
 let local=0;for(const p of primes.filter(p=>p<100)){let num=0;for(let j=0;j<p;j++){const f=forms(a+M*j);assert(f.every(Number.isInteger),"integral forms");if(f.some(v=>v%p===0))num++}assert(num<p,"admissible "+p);assert(num<=6,"degree6 "+p);local++;}
 let accepted=0,ticks=0,examples=[],scanned=200000;
 for(let j=1000;j<1000+scanned;j++){const A=a+M*j,fs=forms(A);
   if(!fs.slice(0,4).every(v=>rough(v,z0))||!fs.slice(4).every(v=>rough(v,Z)))continue;
   let x=A,h=3,n=3-A/2,events=[],max=3,age=0;
   while(h<H){n++;let s=n%2===0?1:-1,g=gcd(x+s,n-(s===1?0:2)),p=0;
      if(g>1){p=primes.find(q=>g%q===0)||0;assert(p>0,"bounded candidate");x-=p-1;h+=1-(p-1)/2;events.push([p,h]);}else h++;
      age++;ticks++;assert(h===x/2+n,"height");assert(age<=H+G[2],"termination");max=Math.max(max,h);
   }
   assert(events.length===2&&events[0][0]===61&&events[0][1]===61&&events[1][0]===181&&events[1][1]===181,"actual HIGH word");
   assert(x===A-G[2]&&age===H-3+G[2]/2&&max===H,"actual first H");accepted++;if(examples.length<3)examples.push({A,x,age,events,forms:fs});
 }
 assert(accepted>0,"nonvacuous");
 // DHR residual level .99 / .23 > 4.2665, and support budget.
 assert(990000n*10000n>230000n*42665n,"DHR threshold");
 assert(990000+5000+2000<1000000,"total exponent budget");
 return {scanned,accepted,ticks,local,examples,M,age:H-3+G[2]/2,gain:G[2]};
}
console.log(JSON.stringify(audit(),null,2));
