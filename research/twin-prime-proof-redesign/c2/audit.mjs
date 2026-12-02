// Node.js, no dependencies. Run: node audit.mjs
function audit(){
 function table(N){const sp=new Int32Array(N+1),om=new Uint8Array(N+1),mu=new Int8Array(N+1);mu[1]=1;for(let p=2;p<=N;p++)if(!sp[p])for(let k=p;k<=N;k+=p)if(!sp[k])sp[k]=p;for(let n=2;n<=N;n++){let p=sp[n],k=n/p;om[n]=om[k]+1;mu[n]=k%p===0?0:-mu[k]}return {sp,om,mu}}
 function wheel(X,D,y){const {sp,om,mu}=table(2*X+2),L=Math.log(X),z=X**(3/11);let F=0,E=0,B=0,H=0,counts=[0,0,0],fixedPrimeCount=0,removedCount=0,absPrimeTransfer=0;for(let n=X+1;n<=2*X;n++){let m=n+2;if(sp[m]<=y)continue;let g=om[m]%3===1?2:-1,A=0;if(mu[n])for(let d=1;d<=D;d++)if(n%d===0&&mu[d])A+=mu[d]*Math.log(D/d);let P=sp[n]===n?Math.log(n):0;F+=A*g;E+=(A-P)*g;absPrimeTransfer+=Math.abs((A-P)*g);if(P){fixedPrimeCount++;if(sp[m]<=z){removedCount++;B+=P*g}else{H+=P*g;counts[om[m]-1]++}}}let A=counts.reduce((a,b)=>a+b,0),G=3*counts[0]-A;if(Math.abs(F-E-B-H)>1e-6*X||Math.abs(H/L-G)>2*A*Math.log(2)/L+1e-7)throw Error("identity");return {X,D,y,z,counts,fixedPrimeCount,removedCount,F_over_X:F/X,E_over_X:E/X,B_over_X:B/X,H_over_X:H/X,absolute_transfer_over_X:absPrimeTransfer/X,G}}
 const wheels=[4096,65536,1048576].map(X=>wheel(X,30,7));
 const X=512,y=3,{sp,om,mu}=table(2*X+2),R=[];for(let n=X+1;n<=2*X;n++)if(mu[n]&&sp[n]>y)R.push(n);
 const marks=[1,5,7,11,13,17,35],gcd=(a,b)=>b?gcd(b,a%b):a,sg=n=>om[n]%2?-1:1;let checked=0,nonzero=0,excluded=0,types={};
 for(let n of R)for(let m of R){if(sg(n)===sg(m))continue;if(gcd(n,m)>1){excluded++;continue}let key=om[n]+","+om[m];types[key]=(types[key]||0)+1;if(sp[n]===n&&sp[m]===m)throw Error("T");}
 for(let a of marks)for(let b of marks){if(gcd(a,b)>1)continue;let aa=R.filter(n=>n%a===0),bb=R.filter(m=>m%b===0),A=aa.length,B=bb.length,C=aa.reduce((s,n)=>s+sg(n),0),D=bb.reduce((s,n)=>s+sg(n),0),Q=bb.filter(m=>sp[m/b]===m/b&&m/b>y&&m/b>=Math.ceil((X+1)/b)&&m/b<=Math.floor(2*X/b)).length;
 let N=0,U=0,W=0,P=0,loss=[0,0,0,0];for(let n of aa)for(let m of bb){if(sg(n)===sg(m))continue;let v=[2,2*sg(n/a),2*sg(m/b),sp[m/b]===m/b&&m/b>y?2:0];if(gcd(n,m)>1){v.forEach((x,i)=>loss[i]+=x);continue}N+=v[0];U+=v[1];W+=v[2];P+=v[3]}
 let want=[A*B-C*D,sg(a)*(C*B-A*D),sg(b)*(A*D-C*B),(A+sg(b)*C)*Q],actual=[N,U,W,P];for(let i=0;i<4;i++){if(actual[i]+loss[i]!==want[i])throw Error("marked formula");checked++;if(actual[i])nonzero++}}
 const controls=[[0,4,0],[2,1,1]].map(([t,b,c])=>({t,b,c,A:t+b+c,M1:b+3*c,M2:3*c,chen:t+b,G:2*t-b-c}));return {wheels,model:{X,y,rough:R.length,types,excluded,checked,nonzero,weight:"2*S_y/X per admissible pair"},controls}
}
console.log(JSON.stringify(audit(),null,2));
