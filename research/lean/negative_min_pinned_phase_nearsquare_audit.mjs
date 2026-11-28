// Exact lower coefficients for phase-selected two-pin exchange.
// This verifies arithmetic of the main coefficients, not the sieve hypotheses.
const S=10n**24n,N=200000,E=1000000n,B=BigInt,ceil=(a,b)=>(a+b-1n)/b;
const check=(x,m)=>{if(!x)throw Error(m)};
const lo=new Array(6*N+1),hi=new Array(6*N+1);
for(let i=N;i<=6*N;i++){
 if(i<=2*N)lo[i]=hi[i]=S;
 else{lo[i]=lo[i-1]+lo[i-1-N]/B(i-N);hi[i]=hi[i-1]+ceil(hi[i-N],B(i-1-N));}
 check(lo[i]<=hi[i],"Buchstab enclosure");
}
// g(u)=u omega(u); g=1 on [1,2], g'(u)=g(u-1)/(u-1) for u>2.
function loglo(p,q){
 check(p>q&&q>0n,"positive log");
 let a=p-q,b=p+q,x=a,y=b,z=0n;
 for(let i=0;i<80;i++){z+=2n*S*x/(y*B(2*i+1));x*=a*a;y*=b*b}
 return z;
}
const a=180950n,d=499990n,Ua=hi[Number(ceil(B(N)*E,a))],ell=loglo(d-a,a);
const rows=[];
for(const [b,c,minimum] of [[300000n,268000n,1n],[320000n,254000n,1n],[350000n,239000n,1n],[380000n,227000n,1n],[400000n,219000n,1n],[450000n,203000n,1n],[490000n,192000n,1n],[500000n,189000n,30n]]){
 const mc=lo[Number(B(N)*E/c)],mb=lo[Number(B(N)*E/b)],m=(mc+mb)/2n;
 const margin=(S+ell)*m/S-Ua;
 const net=2n*E*margin/d;
 check(net>minimum*S/1000n,"strict coefficient at "+b);
 rows.push({target:Number(b)/Number(E),phaseFloor:Number(c)/Number(E),lower:Number(net)/Number(S)});
}
console.log(JSON.stringify({grid:N,intervalEntries:5*N+1,rows},null,2));
