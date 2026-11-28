// Exact rational coefficient bounds for fixed-progression bilateral exchange and an independent finite three-HIGH clock audit. Asymptotic distribution input is not tested by this script.
function audit(){
 const S=10n**25n,E=1000000n,N=100000n,ce=(x,y)=>(x+y-1n)/y;
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const dec=x=>Number(x)/Number(S);
 function log(a,b){a=BigInt(a);b=BigInt(b);assert(a>=b&&b>0n,"log");let p=a-b,q=a+b,x=p,y=q,lo=0n;for(let j=0n;j<64n;j++){lo+=2n*S*x/(y*(2n*j+1n));x*=p*p;y*=q*q;}return [lo,lo+64n+ce(2n*S*x*q*q,y*129n*(q*q-p*p))]}
 let L=[0n],U=[0n];for(let i=1;i<=600000;i++){if(i<Number(N)){L[i]=U[i]=0n;}else if(i<=2*Number(N)){L[i]=U[i]=S;}else {let n=Number(N);L[i]=L[i-1]+L[i-1-n]/BigInt(i-n);U[i]=U[i-1]+ce(U[i-n],BigInt(i-1-n));}assert(L[i]<=U[i],"Buchstab enclosure")}
 function m(a){return [L[Number(N*E/a)],U[Number(ce(N*E,a))]]}
 const d=499900n,a=180800n;
 assert(2n*a<d&&d<3n*a,"plateau");
 function net(v){let base=(S+log(d-a,a)[0])*v/S-m(a)[1];assert(base>=0n,"positive net");return 2n*E*base/d}
 const res=[];
 for(const [c,usable] of [[270000n,500000n],[280000n,140000n],[282000n,50000n],[283000n,8000n],[283100n,3000n],[283150n,1000n]]){
 const v=net(m(c)[0]);assert(v>usable*S/E,"static "+c);res.push({c:Number(c)/1e6,net:dec(v),usable:Number(usable)/1e6});}
 const phase=[];
 for(const [c,usable] of [[215000n,170000n],[218000n,60000n],[219000n,25000n],[219500n,7000n],[219600n,3000n]]){
 const v=net((m(c)[0]+m(400000n)[0])/2n);assert(v>usable*S/E,"phase "+c+" "+dec(v));phase.push({c:Number(c)/1e6,net:dec(v),usable:Number(usable)/1e6});}
 const direct=[];
 for(const [l,r,b,minScaled] of [[240000n,248000n,249000n,500000n],[249000n,249500n,249600n,10000n],[249700n,249800n,249900n,300n]]){
 assert(l<r&&r<b&&2n*b<d&&d<4n*b,"direct");const J=log(r*(E-l),l*(E-r))[0];
 const B=2n*E*log(d-b,b)[0]/d;
 const v=J*B/(2n*S);assert(v>minScaled*S/1000000000n,"direct "+dec(v));direct.push({l:Number(l)/1e6,r:Number(r)/1e6,b:Number(b)/1e6,net:dec(v),usable:Number(minScaled)/1e9});}
 assert(165000+2*40000<249700&&150000+2*30000<219600,"stopping margins");
 // Fixed-prefix / additional HIGH clock check, independent finite test.
 const prime=n=>{if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true};
 const ps=[];for(let p=2;p<=9000;p++)if(prime(p))ps.push(p);
 const mod=(x,p)=>((x%p)+p)%p;
 const gcd=(x,y)=>{x=Math.abs(x);y=Math.abs(y);while(y){let z=x%y;x=y;y=z;}return x};
 const labels=[61,181,1021];let M=60,A0=30,g=0;
 for(const p of labels){assert(prime(p)&&p%60===1,"fixed pin");while(mod(A0-g+1,p))A0+=M;M*=p;g+=p-1;}
 const rough=(x,z)=>x>1&&ps.every(p=>p>=z||x%p!==0);
 let accepted=0,ticks=0,example=null;
 for(let j=1;j<=150000&&accepted<25;j++){let A=A0+M*j;assert(Number.isSafeInteger(A),"safe arithmetic");let x=A,ok=true;
  for(let i=0;i<labels.length;i++){let p=labels[i],z=i===2?4084:724;assert((x+1)%p===0,"CRT");if(!rough((x+1)/p,z)||!rough(x-1,z)){ok=false;break;}x-=p-1;}
  if(!ok)continue;
  let n=3-A/2,h=3,x1=A,events=[],age=0;
  while(events.length<3&&age<2000){n++;let sign=n%2===0?1:-1,v=gcd(x1+sign,n-(sign===1?0:2));let p=v>1?ps.find(q=>v%q===0):0;if(v>1)assert(p!==undefined,"label bound");
    if(p){x1-=p-1;h+=1-(p-1)/2;events.push([p,h]);}else h++;
    age++;ticks++;assert(h===x1/2+n,"height");
  }
  assert(events.length===3&&events.every(([p,h],i)=>p===labels[i]&&h===p),"three HIGHs");
  assert(x1===A-g,"gain");accepted++;if(!example)example={A,x:x1,age,events,gain:g};
 }
 assert(accepted>0,"nonvacuous three HIGH finite check");
 return {res,phase,direct,M_aUpper:dec(m(a)[1]),entries:U.length,finite:{accepted,ticks,M,example}};
}
console.log(JSON.stringify(audit(),null,2));
