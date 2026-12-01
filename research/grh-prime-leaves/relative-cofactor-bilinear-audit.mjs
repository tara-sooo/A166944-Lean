// Exact finite audit of cofactor rows, coprime pins, and signed sieve reduction.
// Run node research/grh-prime-leaves/relative-cofactor-bilinear-audit.mjs.
// These are finite identities, not tests of GRH or asymptotic correlation estimates.
const ok=(a,m)=>{if(!a)throw Error(m)};
const mod=(a,b)=>(a%b+b)%b;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(a,b){if(b===1)return 0;let r=b,s=mod(a,b),x=0,y=1;while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}ok(r===1,"inverse");return mod(x,b)}
function crt6(a,c){ // x=0 mod6, x=1 mod a, x=-1 mod c
 let x=6*inv(6,a),D=6*a;
 return x+D*mod((-1-x)*inv(D,c),c)
}
function run(X){
 const top=2*X+2,sp=new Int32Array(top+1),om=new Uint8Array(top+1),lp=new Int32Array(top+1),ps=[];
 for(let p=2;p<=top;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=top)for(let j=p*p;j<=top;j+=p)sp[j]||=p}
 for(let n=2;n<=top;n++){let a=n/sp[n];om[n]=1+om[a];lp[n]=Math.max(sp[n],lp[a])}
 const delta=.2,z=X**delta,A=Math.floor(X**.3),m=5;
 const rough=n=>n===1||sp[n]>z,prime=n=>n>1&&sp[n]===n;
 const cof=[];for(let a=1;a<=A;a++)if(rough(a)&&gcd(a,6)===1)cof.push(a);
 const pmod=ps.filter(p=>p>=5&&p<=z);
 const inc=(map,key,n=1)=>map.set(key,(map.get(key)||0)+n);
 const row=[new Map(),new Map()],pins=[new Map(),new Map()],box=new Map();
 let R=0,Pm=0,Pp=0,T=0,centeredInt=0,gateTests=0,marked=0,pinChecks=0;
 for(let b=Math.ceil(X/6)*6;b<=2*X;b+=6){
  if(!rough(b-1)||!rough(b+1))continue;
  R++;let a=Number(prime(b-1)),c=Number(prime(b+1));Pm+=a;Pp+=c;T+=a*c;
  ok(Number(om[b-1]%m===1)===a&&Number(om[b+1]%m===1)===c,"rough gate");gateTests+=2;
  centeredInt+=(m*a-1)*(m*c-1);
  let u=(b-1)/lp[b-1],v=(b+1)/lp[b+1];
  for(let j=0;j<2;j++){
   let co=j?v:u,n=j?b-1:b+1;
   if(co<=A){
    inc(row[j],co);marked++;
    for(let d of cof)if(n%d===0){ok(gcd(co,d)===1,"coprime pin");inc(pins[j],co+":"+d);pinChecks++}
   }
  }
  if(u<=A&&v<=A)inc(box,u+":"+v);
 }
 ok(centeredInt+m*(Pm+Pp)-R===m*m*T,"exact centered identity");
 let rowChecks=0,indPins=0;
 for(let j=0;j<2;j++)for(let a of cof){
  let sign=j?1:-1,count=0,marg=new Map();
  for(let p of ps){
   if(p<=z)continue;let b=a*p-sign;if(b<X)continue;if(b>2*X)break;
   if(b%6||!rough(b-sign))continue;
   ok(lp[b+sign]===p,"unique maximum");count++;
   for(let d of cof)if((b-sign)%d===0)inc(marg,d);
  }
  ok(count===(row[j].get(a)||0),"row reconstruction");rowChecks++;
  for(let d of cof){ok((marg.get(d)||0)===(pins[j].get(a+":"+d)||0),"row divisor reconstruction");indPins++}
 }
 let boxChecks=0,detChecks=0,boxTotal=0,fakes=0;
 for(let a of cof)for(let c of cof){
  let count=0;
  if(gcd(a,c)===1){
   let D=6*a*c,b0=crt6(a,c);
   ok(b0%6===0&&mod(b0-1,a)===0&&mod(b0+1,c)===0,"CRT");
   ok(6*c*((b0+1)/c)-6*a*((b0-1)/a)===12,"det 12");detChecks++;
   for(let b=b0+Math.ceil((X-b0)/D)*D;b<=2*X;b+=D){
    let p=(b-1)/a,q=(b+1)/c;if(prime(p)&&prime(q)&&p>z&&q>z)count++;
   }
  }
  ok(count===(box.get(a+":"+c)||0),"two-prime cofactor box");boxChecks++;boxTotal+=count;
  if(a>1||c>1)fakes+=count;
 }
 ok(boxTotal-fakes===T,"false box correction");
 // Full finite Moebius expansion, using exact CRT assignments on both sides.
 // Also reconstruct the nontrivial Fourier modes via quotient phases.
 let expanded=0,affine=0,assignments=0,modeChecks=0;
 function recurse(i,a,c,sgn){
  if(i<pmod.length){let p=pmod[i];recurse(i+1,a,c,sgn);recurse(i+1,a*p,c,-sgn);recurse(i+1,a,c*p,-sgn);return}
  let D=6*a*c,b0=crt6(a,c),sum=0;
  ok(6*c*((b0+1)/c)-6*a*((b0-1)/a)===12,"affine determinant");assignments++;
  for(let b=b0+Math.ceil((X-b0)/D)*D;b<=2*X;b+=D){
   let x=(b-1)/a,y=(b+1)/c;
   let u=om[x]+om[a],v=om[y]+om[c];
   ok(u===om[b-1]&&v===om[b+1],"complete multiplicativity on quotient");
   sum+=(m*Number(u%m===1)-1)*(m*Number(v%m===1)-1);
   if(modeChecks<30000){
    let re=0,im=0;
    for(let j=1;j<m;j++)for(let k=1;k<m;k++){let t=2*Math.PI*(j*(u-1)+k*(v-1))/m;re+=Math.cos(t);im+=Math.sin(t)}
    ok(Math.abs(re-(m*Number(u%m===1)-1)*(m*Number(v%m===1)-1))<1e-8&&Math.abs(im)<1e-8,"Fourier pair");modeChecks++;
   }
   affine++;
  }
  expanded+=sgn*sum;
 }
 recurse(0,1,1,1);
 ok(expanded===centeredInt,"signed sieve exact expansion");
 return {X,z,A,m,cofactors:cof.length,R,Pm,Pp,T,centeredInt,gateTests,marked,pinChecks,rowChecks,indPins,boxChecks,detChecks,boxTotal,fakes,assignments,affine,modeChecks};
}
// Pointwise factorial-moment truncation identity used in the Poisson comparison.
function choose(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
let truncationChecks=0;
for(let n=0;n<=50;n++)for(let J=0;J<=20;J++)for(let t=0;t<=J;t++){
 let s=0n;for(let j=t;j<=J;j++)s+=(j-t)%2?-choose(j,t)*choose(n,j):choose(j,t)*choose(n,j);
 let e=s-BigInt(n===t);
 ok(e*((J-t)%2?-1n:1n)>=0n,"alternating bound");
 ok((e<0n?-e:e)<=choose(J+1,t)*choose(n,J+1),"factorial truncation error");truncationChecks++;
}
console.log(JSON.stringify({runs:[run(300000),run(1000000),run(3000000)],truncationChecks},null,2));

// Actual execution in chat ECMAScript runtime (not Node or Lean):
/*
{
  "runs": [
    {
      "X": 300000,
      "z": 12.457309396155175,
      "A": 43,
      "m": 5,
      "cofactors": 10,
      "R": 17533,
      "Pm": 6472,
      "Pp": 6485,
      "T": 2337,
      "centeredInt": 11173,
      "gateTests": 35066,
      "marked": 19324,
      "pinChecks": 26596,
      "rowChecks": 20,
      "indPins": 200,
      "boxChecks": 100,
      "detChecks": 91,
      "boxTotal": 5324,
      "fakes": 2987,
      "assignments": 27,
      "affine": 106365,
      "modeChecks": 30000
    },
    {
      "X": 1000000,
      "z": 15.848931924611136,
      "A": 63,
      "m": 5,
      "cofactors": 13,
      "R": 49452,
      "Pm": 18230,
      "Pp": 18151,
      "T": 6702,
      "centeredInt": 35097,
      "gateTests": 98904,
      "marked": 53953,
      "pinChecks": 73977,
      "rowChecks": 26,
      "indPins": 338,
      "boxChecks": 169,
      "detChecks": 157,
      "boxTotal": 14722,
      "fakes": 8020,
      "assignments": 81,
      "affine": 409090,
      "modeChecks": 30000
    },
    {
      "X": 3000000,
      "z": 19.743504858348203,
      "A": 87,
      "m": 5,
      "cofactors": 16,
      "R": 117123,
      "Pm": 44854,
      "Pp": 44771,
      "T": 16984,
      "centeredInt": 93598,
      "gateTests": 234246,
      "marked": 128179,
      "pinChecks": 169966,
      "rowChecks": 32,
      "indPins": 512,
      "boxChecks": 256,
      "detChecks": 241,
      "boxTotal": 35052,
      "fakes": 18068,
      "assignments": 729,
      "affine": 1516037,
      "modeChecks": 30000
    }
  ],
  "truncationChecks": 11781
}
*/
