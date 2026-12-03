// Run: node round-four-pair-control.mjs
function control(){
 const X=268435456,D=128,z=105,p=268460113,m=p+2,ps=[3,5,7,11,232433];
 function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
 if(!prime(p)||!ps.every(prime)||ps.reduce((a,b)=>a*b,1)!==m||p<=X||p>2*X)throw Error("real prime control");
 function gcd(a,b){return b?gcd(b,a%b):a;}
 const rat=(a,b)=>{const g=gcd(a,b);return[a/g,b/g]};
 const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]); const one=[1n,1n];
 let A=one;for(let mask=0;mask<1<<ps.length;mask++){let d=1,k=0;for(let j=0;j<ps.length;j++)if(mask>>j&1){d*=ps[j];k++;}if(d<D)A=mul(A,k%2?[BigInt(d),BigInt(D)]:[BigInt(D),BigInt(d)]);}
 let h=0;for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)if(ps[i]*ps[j]<=z)h++;
 const s=ps.filter(q=>q<=z).length;
 if(A[0]!==16384n||A[1]!==12705n||s!==4||h!==6)throw Error("control coefficient");
 const power=k=>k<0?[A[1]**BigInt(-k),A[0]**BigInt(-k)]:[A[0]**BigInt(k),A[1]**BigInt(k)];
 const F=power(1-s),G=power(1-s+2*h);if(!(F[0]<F[1]&&G[0]>G[1]))throw Error("control sign");
 return{X,D,z,p,m,ps,s,h,expA:A.map(String).join("/"),oldMultiplier:1-s,newMultiplier:1-s+2*h,oldSign:-1,newSign:1};
}
console.log(JSON.stringify(control(),null,2));
