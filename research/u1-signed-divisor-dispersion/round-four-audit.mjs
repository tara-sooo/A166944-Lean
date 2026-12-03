// Run: node round-four-audit.mjs
// Finite D,z,y are integer controls. Exact rational exp(log weight) arithmetic, not an asymptotic test.
function audit(X){
 const limit=2*X+2,spf=new Int32Array(limit+1);
 for(let q=2;q<=limit;q++)if(!spf[q])for(let m=q;m<=limit;m+=q)if(!spf[m])spf[m]=q;
 const prime=p=>p>=2&&spf[p]===p;
 function gcd(a,b){while(b){[a,b]=[b,a%b]}return a;}
 function rat(a,b=1n){a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return [a/g,b/g]}
 const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]), inv=x=>rat(x[1],x[0]), cmp=(x,y)=>x[0]*y[1]>x[1]*y[0]?1:x[0]*y[1]<x[1]*y[0]?-1:0,eq=(x,y)=>cmp(x,y)===0;
 const one=rat(1),pow=(x,k)=>k<0?pow(inv(x),-k):rat(x[0]**BigInt(k),x[1]**BigInt(k)),repr=x=>x.map(String).join("/");
 const f=(q,d)=>d>=D?one:q*d<=D?rat(q):rat(D,d);
 function divs(ps){let a=[[1,1]];for(const q of ps)a=a.concat(a.map(([d,s])=>[d*q,-s]));return a;}
 function prod(ts){return ts.reduce((v,[u,k])=>mul(v,pow(u,k)),one);}
 const D=Math.floor(X**.25+1e-9),z=Math.floor(X**.24),y=Math.floor(X**.08);
 let checked=0,marked=0,three=0,first=0,firstCentral=0,high=0,highest=0,pairsCured=0,examples={},parts={},low=0,mid=0;
 for(let p=X+1;p<=2*X;p++)if(prime(p)){
  const m=p+2;let v=m,ps=[];while(v>1){const q=spf[v];v/=q;if(v%q===0){ps=[];break;}ps.push(q);}
  if(!ps.length)continue;
  checked++;
  const q=ps[0],r=ps[1],small=ps.filter(q=>q<D),l=small.length,j=ps.length-l,s=ps.filter(q=>q<=z).length;
  const ds=divs(ps);
  const A=prod(ds.map(([d,k])=>[d<D?rat(D,d):one,k]));
  const F=pow(A,1-s);
  if(q<=y)low++;
  else if(BigInt(q)**8n<=BigInt(X))mid++;
  else high++;
  if(s>=2)marked++;
  if(ps.length>=2){const B=prod(divs(ps.slice(1)).map(([d,k])=>[f(q,d),k]));if(!eq(A,B))throw Error("first factor");}
  if(ps.length>=3){const C=prod(divs(ps.slice(2)).map(([e,k])=>[mul(f(q,e),inv(f(q,r*e))),k]));if(!eq(A,C))throw Error("second factor");}
  const smallprod=small.reduce((v,q)=>v*q,1);
  const isFirst=l===3&&smallprod>D&&smallprod<D*D;
  if(l===3)three++;
  if(isFirst){
    first++;
    const [a,b,c]=small;
    const K=[rat(a),rat(D,c),rat(smallprod,D),rat(D*D,smallprod)].reduce((a,b)=>cmp(a,b)<=0?a:b);
    if(!eq(A,inv(K)))throw Error("triple min formula");
    const central=prod(ds.map(([d,k])=>[d*d<m?rat(m,d*d):one,k]));
    if(j<=2){firstCentral++;if(!eq(central,one))throw Error("old central first class");}
    if(s>=2&&!examples.first)examples.first={p,m,ps,D,z,s,expA:repr(A),expF:repr(F),exp2Central:repr(central)};
  }
  if(BigInt(q)**8n>BigInt(X)){
    if(q*q<=D)throw Error("pair cutoff");
    const expect=l===0?rat(D):rat(BigInt(smallprod),BigInt(D)**BigInt(l-1));
    if(!eq(A,expect))throw Error("linear high cutoff");
    if(s>=2&&cmp(F,one)>0){const key=l+","+j;parts[key]=(parts[key]||0)+1;}
    if(BigInt(q)**16n>=BigInt(X)**3n){highest++;if(s>=2&&cmp(F,one)>0)throw Error("highest band positive");}
  }
  let h=0;
  for(let i=0;i<ps.length;i++)for(let k=i+1;k<ps.length;k++)if(ps[i]*ps[k]<=z)h++;
  const newF=pow(A,1-s+2*h);
  if(!eq(newF,mul(F,pow(A,2*h))))throw Error("marked identity");
  if(isFirst&&s>=2&&h>0){pairsCured++;if(cmp(newF,one)>0)throw Error("pair cure");}
  if(s>=2&&l>=4&&cmp(F,one)<0&&cmp(newF,one)>0&&!examples.newPositive)
    examples.newPositive={p,m,ps,D,z,s,h,expA:repr(A),expF:repr(F),expNewF:repr(newF)};
  if(isFirst&&s>=2&&h===0&&!examples.uncured)examples.uncured={p,m,ps,D,z,s,h,expA:repr(A),expF:repr(F)};
  if(s===1&&!eq(F,one))throw Error("s=1");
  if(s>=2&&!isFirst&&l<4&&cmp(F,one)>0)throw Error("discarded row positive");
 }
 if(low+mid+high!==checked)throw Error("partition");
 return {X,D,z,y,checked,marked,three,first,firstCentral,high,highest,low,mid,pairsCured,positiveHighTypes:parts,examples};
}
function constants(){
 const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
 const f=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>f(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>f(a[0]**BigInt(k),a[1]**BigInt(k)),cmp=(a,b)=>a[0]*b[1]>b[0]*a[1]?1:a[0]*b[1]<b[0]*a[1]?-1:0;
 const fact=n=>{let x=1n;for(let k=2;k<=n;k++)x*=BigInt(k);return x},comb=(n,k)=>fact(n)/(fact(k)*fact(n-k));
 const rep=a=>a.map(String).join("/"),a=f(1,8),t=f(1,4),one=f(1),zero=f(0);
 let rows=[],sum=zero;
 for(let l=3;l<=7;l++)for(let j=0;j<=3;j++){
   let v;
   if(j===0){
     if(l<=5||cmp(mul(f(l),a),one)>=0||cmp(mul(f(l),t),one)<0)continue;
     const vol=div(pow(sub(one,mul(f(l),a)),l-1),f(fact(l-1)*fact(l)));
     const w=mul(f(l-1),sub(mul(f(l-1),t),one)),den=mul(pow(a,l-1),sub(one,mul(f(l-1),a)));
     v=div(mul(f(4),mul(w,vol)),den);
   }else{
     const A=sub(mul(f(l-1),t),mul(f(l),a)),C=sub(sub(one,mul(f(j),t)),mul(f(l),a)),h=cmp(A,C)<0?A:C;
     if(cmp(h,zero)<=0)continue;
     let integral=zero;
     for(let i=0;i<j;i++){
       const coef=mul(f(comb(j-1,i)*BigInt((-1)**i)),pow(C,j-1-i));
       const q=sub(div(mul(A,pow(h,l+i)),f(l+i)),div(pow(h,l+i+1),f(l+i+1)));
       integral=add(integral,mul(coef,q));
     }
     integral=div(integral,f(fact(l-1)*fact(l)*fact(j-1)*fact(j)));
     const b=add(h,mul(f(l),a)),den=mul(mul(pow(a,l),pow(t,j-1)),sub(sub(one,b),mul(f(j-1),t)));
     v=div(mul(f(4*(l-1)),integral),den);
   }
   rows.push({l,j,bound:rep(v)});sum=add(sum,v);
 }
 if(rep(sum)!=="2537/28350")throw Error("rational sum");
 const b3=f(252142114228588n,1000000000000000n),alpha=f(3,11);
 const thresholds=[f(6,25),f(249,1000)].map(beta=>{
  const h=div(add(f(2),mul(f(3),beta)),f(5));
  const Z=div(mul(f(2),sub(alpha,beta)),mul(h,sub(one,alpha)));
  const strip=add(div(mul(sub(alpha,beta),sub(one,mul(f(3),beta))),mul(mul(f(2),pow(beta,2)),sub(one,mul(f(2),alpha)))),div(pow(sub(one,mul(f(4),beta)),3),mul(f(144),pow(beta,4))));
  const threshold=sub(sub(sub(sub(one,Z),strip),b3),sum);
  return{beta:rep(beta),Z:rep(Z),strip:rep(strip),threshold:rep(threshold),decimal:Number(threshold[0])/Number(threshold[1]),target:rep(beta[0]===6n?f(317,1000):f(433,1000)),targetStrict:cmp(threshold,beta[0]===6n?f(317,1000):f(433,1000))>0};
 });
 if(thresholds.some(x=>!x.targetStrict))throw Error("threshold");
 return{rows,sum:rep(sum),thresholds};
}
console.log(JSON.stringify({results:[65536,262144,1048576].map(audit),constants:constants()},null,2));
