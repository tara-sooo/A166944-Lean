// Node.js, no dependencies. node round-five-audit.mjs
function audit(){
 const assert=(b,s)=>{if(!b)throw Error(s)};
 const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
 function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
 const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),str=a=>a[0]+"/"+a[1],num=a=>Number(a[0])/Number(a[1]);
 function sieve(N){let sp=new Int32Array(N+1),mu=new Int8Array(N+1),phi=new Int32Array(N+1);mu[1]=1;phi[1]=1;for(let p=2;p<=N;p++)if(!sp[p])for(let n=p;n<=N;n+=p)if(!sp[n])sp[n]=p;for(let n=2;n<=N;n++){let p=sp[n],k=n/p;mu[n]=k%p?-mu[k]:0;phi[n]=k%p?phi[k]*(p-1):phi[k]*p}return {sp,mu,phi}}
 const R=51,{mu,phi}=sieve(R);
 let pts=[F(2,R),F(1)];for(let a=1;a<=R;a+=2)for(let t of [F(2,a),F(1,a),F(2,3*a)])if(cmp(t,F(2,R))>0&&cmp(t,F(1))<0)pts.push(t);
 pts.sort((a,b)=>Number(cmp(a,b)));pts=pts.filter((x,i)=>!i||cmp(x,pts[i-1])!==0n);
 let cells=[],posLo=F(0),pos=0,negMass=0;let selected=[];
 for(let i=1;i<pts.length;i++){let l=pts[i-1],r=pts[i],x=mul(add(l,r),F(1,2)),C=F(0),aa=[];for(let a=1;cmp(mul(x,F(a)),F(2))<=0;a+=2){let ax=mul(x,F(a));if(cmp(ax,F(2,3))<=0||cmp(ax,F(1))>0){C=add(C,F(mu[a],phi[a]));if(mu[a])aa.push(a)}}
 let lo=div(mul(F(2),sub(r,l)),add(r,l)),v=num(C)*Math.log(num(div(r,l)));if(C[0]>0){posLo=add(posLo,mul(C,lo));pos+=v;selected.push([l,r])}else negMass+=v;
 cells.push({l:str(l),r:str(r),C:str(C),a:aa,approx:v});
 }
 // log4 >= 112/81, S <= 3/2
 const gainLo=mul(posLo,F(224,243));assert(cmp(gainLo,F(17,25))>0,"gain > .68");
 const X=2**20,Y=64,V=53,ss=sieve(2*X+2),L=Math.log(X),S=1.320323631693739;
 function factors(n){let f=[];while(n>1){let p=ss.sp[n];f.push(p);while(n%p===0)n/=p}return f}
 function coefficient(k){let f=factors(k),out={};if(!ss.mu[k])return out;for(let p of f)if(p>V&&k/p>Y)out[p]=-ss.mu[k];return out}
 const inGap=k=>3*k>2*X&&k<=X;
 function Cexact(b){let C=F(0),aa=[];for(let a=1;a*b<=2*X;a+=2)if(!inGap(a*b)&&ss.mu[a]){aa.push(a);C=add(C,F(ss.mu[a],ss.phi[a]))}return {C,aa}}
 let stats={X,Y,V,R,bases:0,semiprimeBases:0,tripleOrMoreBases:0,selectedBases:0,actualRows:0,actualPrimeRows:0,coefficientChecks:0,allPointChecks:0,centerSelected:0,centerAll:0,actualAbsoluteBefore:0,actualSigned:0,maxAbsPoint:0,selectedModuli:0,gapSkipped:0};
 let seen=new Set(),P=0;for(let p=X+3;p<=2*X+2;p++)if(ss.sp[p]===p)P+=1/Math.log(p-2);
 for(let b=Math.floor(2*X/R)+1;b<=X;b++){if(!ss.mu[b]||ss.sp[b]<=Y||ss.sp[b]===b)continue;let f=factors(b);stats.bases++;if(f.length===2)stats.semiprimeBases++;else stats.tripleOrMoreBases++;
 const {C,aa}=Cexact(b),isSelected=f.length===2&&C[0]>0n;
 if(isSelected){stats.selectedBases++;stats.centerSelected+=P* Math.log(b)/ss.phi[b]*num(C)}
 stats.centerAll+=P*ss.mu[b]*Math.log(b)/ss.phi[b]*num(C);
 let mp=new Map();
 for(let a=1;a*b<=2*X;a+=2){if(!ss.mu[a])continue;let k=a*b;if(inGap(k)){stats.gapSkipped++;continue}assert(!seen.has(k),"unique k across cores");seen.add(k);const c=coefficient(k);assert(Object.keys(c).length===f.length&&f.every(p=>c[p]===-ss.mu[a]*ss.mu[b]),"coefficient");stats.coefficientChecks++;if(isSelected)stats.selectedModuli++;
 for(let r=1;r*k<=2*X;r+=2){let n=r*k;if(n<=X)continue;let sign=-ss.mu[a]*ss.mu[b];mp.set(n,(mp.get(n)||0)+sign);stats.actualRows++;if(ss.sp[n+2]===n+2){stats.actualPrimeRows++;stats.actualAbsoluteBefore+=Math.log(b)/Math.log(n);stats.actualSigned+=sign*Math.log(b)/Math.log(n);}}
 }
 for(let r=1;r*b<=2*X;r+=2){let n=r*b;if(n<=X)continue;const s=mp.get(n)||0;stats.allPointChecks++;stats.maxAbsPoint=Math.max(stats.maxAbsPoint,Math.abs(s));assert(s===0,"per-n integer cancellation")}
 }
 stats.P=P;stats.U=S*X/L**2;stats.centerSelectedOverU=stats.centerSelected/stats.U;
 return {R,cells,positiveCellCount:selected.length,positiveIntegralApprox:pos,negativeIntegralApprox:negMass,positiveIntegralLower:str(posLo),gainLower:str(gainLo),gainLowerApprox:num(gainLo),gainApprox:pos*Math.log(4)/S,thresholdConservative:-.83-.68,stats}
}
console.log(JSON.stringify(audit(),null,2));
