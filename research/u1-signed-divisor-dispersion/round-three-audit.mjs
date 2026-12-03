// Run: node round-three-audit.mjs
// Exact rational products of exponentiated signed logarithms. D,Q are finite controls, not asymptotic cutoffs.
function audit(X){
 const M=2*X+2,spf=new Int32Array(M+1);
 for(let p=2;p<=M;p++)if(!spf[p])for(let j=p;j<=M;j+=p)if(!spf[j])spf[j]=p;
 const prime=n=>n>=2&&spf[n]===n;
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a};
 function rat(a,b){const g=gcd(a,b);return [a/g,b/g]}
 function mul(x,y){const a=gcd(x[0],y[1]),b=gcd(y[0],x[1]);return [x[0]/a*(y[0]/b),x[1]/b*(y[1]/a)]}
 const inv=x=>[x[1],x[0]],eq=(x,y)=>x[0]===y[0]&&x[1]===y[1],one=()=>[1n,1n],sign=x=>x[0]>x[1]?1:x[0]<x[1]?-1:0;
 const cap=(q,D,d)=>d>=D?one():D>=q*d?[BigInt(q),1n]:rat(BigInt(D),BigInt(d));
 function divisors(ps){let a=[[1,1]];for(const p of ps)a=a.concat(a.map(([d,s])=>[d*p,-s]));return a}
 const prod=(terms)=>terms.reduce((a,[r,s])=>mul(a,s===1?r:inv(r)),one());
 const D=Math.floor(Math.sqrt(X)/2),Q=Math.floor(Math.sqrt(X));
 let checked=0,band=0,odd=0,four=0,large=0,bandCross=0,bandByK={},examples={};
 for(let n=X+1;n<=2*X;n++){
   if(!prime(n+2))continue;
   let m=n,ps=[];while(m>1){const p=spf[m];m/=p;if(m%p===0){ps=[];break}ps.push(p)}
   if(ps.length<2)continue;
   checked++;const k=ps.length,q=ps[0],r=ps[1],last=ps[k-1],all=divisors(ps),tail=divisors(ps.slice(1)),rest=divisors(ps.slice(2));
   const A=prod(all.map(([d,s])=>[d<D?rat(BigInt(D),BigInt(d)):one(),s]));
   const B=prod(tail.map(([d,s])=>[cap(q,D,d),s]));
   const C=prod(rest.map(([e,s])=>[mul(cap(q,D,e),inv(cap(q,D,r*e))),s]));
   const low=prod(tail.filter(([d])=>q*d<=Q).map(([d,s])=>[cap(q,D,d),s]));
   const high=prod(tail.filter(([d])=>q*d>Q).map(([d,s])=>[cap(q,D,d),s]));
   if(!eq(A,B)||!eq(A,C)||!eq(A,mul(low,high)))throw Error("sharp identities");
   const center=prod(all.map(([d,s])=>[d*d<n?rat(BigInt(n),BigInt(d)*BigInt(d)):one(),s]));
   if(k%2){odd++;if(!eq(center,one()))throw Error("odd center")}
   if(k===4){
     four++;let expect=one();
     if(last*last<n){const x=rat(1n,BigInt(q)**4n),y=rat(BigInt(last)**4n,BigInt(n)**2n);expect=x[0]*y[1]>y[0]*x[1]?x:y;}
     if(!eq(center,expect)||sign(center)>0)throw Error("four formula");
   }
   if(k>=3&&last>D&&n/last<=D){large++;if(!eq(A,one()))throw Error("largest factor exact zero")}
   const inBand=q>X**.1&&q<=X**(1/7);
   if(inBand){band++;bandByK[k]=(bandByK[k]||0)+1;if(sign(low)&&sign(high)){bandCross++;if(!examples.bandCross)examples.bandCross={n,ps,D,Q,lowSign:sign(low),highSign:sign(high),totalSign:sign(A)};}}
   if(k>=6&&sign(center)!==0){const key=`k${k}_${sign(center)}`;if(!examples[key])examples[key]={n,ps,centerSign:sign(center),right:n+2};}
 }
 return {X,D,Q,checked,band,bandByK,odd,four,large,bandCross,examples}
}
function exponent(a){const total=a.reduce((s,x)=>s+x,0);let val=0;for(let i=0;i<1<<a.length;i++){let t=0,k=0;for(let j=0;j<a.length;j++)if(i>>j&1){t+=a[j];k++}val+=(k%2?-1:1)*Math.max(0,total-2*t);}return {a,twiceCentral:val}}
console.log(JSON.stringify({results:[65536,262144,1048576].map(audit),exponents:[[6,6,7,7,7,7],[5,5,5,5,5,15],[3,3,3,4,4,4,4,11],[4,4,4,4,5,5,5,5]].map(exponent)},null,2));
