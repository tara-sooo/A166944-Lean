// Dependency-free Node.js: node round-four-audit.mjs
function audit(){
const log=Math.log,assert=(b,s)=>{if(!b)throw Error(s)},S=1.320323631693739;
function sieve(N){let sp=new Int32Array(N+1),mu=new Int8Array(N+1),om=new Uint8Array(N+1),lam=new Float64Array(N+1);mu[1]=1;for(let p=2;p<=N;p++)if(!sp[p])for(let n=p;n<=N;n+=p)if(!sp[n])sp[n]=p;for(let n=2;n<=N;n++){let p=sp[n],k=n/p;mu[n]=k%p?-mu[k]:0;om[n]=om[k]+1;if(k===1||sp[k]===p&&lam[k])lam[n]=log(p)}return {sp,mu,om,lam}}
function fac(n,sp){let a=[];while(n>1){let p=sp[n],e=0;while(n%p===0){n/=p;e++}a.push([p,e])}return a}
function divs(f){let ds=[1];for(let [p,e] of f){let l=ds.length,c=1;for(let j=1;j<=e;j++){c*=p;for(let i=0;i<l;i++)ds.push(ds[i]*c)}}return ds}
function root(X,a,b){let l=0,r=X+1,A=BigInt(X)**BigInt(a);while(r-l>1){let m=Math.floor((r+l)/2);if(BigInt(m)**BigInt(b)<=A)l=m;else r=m}return l}
let rows=[],idChecks=0,splitChecks=0,radChecks=0;
for(let X of [2**14,2**16,2**18]){
let {sp,mu,om,lam}=sieve(2*X+2),L=log(X),D=root(X,1,4),z=root(X,6,25),a=root(X,3,11),Y=root(X,1,5),V=root(X,1,10),Q=root(X,1,2),U=S*X/L**2;
let row={X,D,z,a,Y,V,Q,primes:0,twins:0,B2:0,B3:0,F:0,J:0,Z:0,M:0,W:0,unF:0,unZ:0,unH:0,unW:0,TypeI:0,IIlo:0,IIhi:0,IIhiPrime:0,IIhiPower:0,primePower:0,markCount:0,lowMarked:[3,5,7].filter(y=>y<z).map(y=>({y,F:0,J:0}))};
for(let n=X+1;n<=2*X;n++){
let m=n+2;if(!(m%2))continue;let mf=fac(m,sp),s=mf.filter(([p])=>p<=z).length,ad=0;if(mu[m])for(let d of divs(mf))if(d<=D)ad+=mu[d]*log(D/d);
let f=(1-s)*ad,z2=mu[m]&&om[m]===2&&sp[m]>z&&sp[m]<=a?log(Math.min(sp[m],D)):0,h=mu[m]&&sp[m]>a&&(om[m]===1||om[m]===3)?1:0,j=mu[m]&&om[m]>=3&&sp[m]<=a?f:0,wm=mu[m]&&sp[m]>a?(om[m]===2?.5:om[m]===1||om[m]===3?-1.5:0):0;
let w=f/L-z2/L-h;
// Exact coefficient identity uses theta L, not log floor(D), so correct rounding by using exact real D in A and Z below.
let Dr=Math.pow(X,.25),adR=0;if(mu[m])for(let d of divs(mf))if(d<=D)adR+=mu[d]*log(Dr/d);
f=(1-s)*adR;z2=mu[m]&&om[m]===2&&sp[m]>z&&sp[m]<=a?log(Math.min(sp[m],Dr)):0;j=mu[m]&&om[m]>=3&&sp[m]<=a?f:0;w=f/L-z2/L-h;
assert(Math.abs(w-(j/L+wm/2))<1e-11,"pointwise W");idChecks++;
row.unF+=f;row.unZ+=z2;row.unH+=h;row.unW+=w;
if(sp[n]===n){row.primes++;if(sp[m]===m)row.twins++;if(mu[m]&&sp[m]>a){if(om[m]===2)row.B2++;if(om[m]===3)row.B3++}row.F+=f;row.J+=j;row.Z+=z2;row.M+=wm;row.W+=w;for(let o of row.lowMarked)if(sp[m]<=o.y){o.F+=f;o.J+=j;assert(Math.abs(f-j)<1e-10,"low J=F")}}
if(Math.abs(w)<1e-14)continue;
let nf=fac(n,sp),ds=divs(nf),I1=0,I2=0,lo=0,hi=0,hip=0,hipow=0;
for(let d of ds){if(!mu[d])continue;if(d<=Y)I1+=mu[d]*log(n/d);for(let [c0] of nf){let c=c0;while(c<=n/d&&(n/d)%c===0){let val=mu[d]*log(c0);if(d<=Y&&c<=V)I2-=val;if(d>Y&&c>V){if(d*c<=Q)lo+=val;else{hi+=val;if(c===c0)hip+=val;else hipow+=val;assert(n/(d*c)<2*X/Q+1,"high complementary variable");if(c===c0&&gcd(c,n/c)===1){let b=n/c,rad=fac(b,sp).reduce((p,[q])=>p*q,1),B=Math.max(Y,Q/c),t1=0,t2=0;for(let k of divs(fac(rad,sp))){if(k>B)t1+=mu[k];if(k<rad/B)t2+=mu[rad]*mu[k]}assert(t1===t2,"rad complement");radChecks++;}}}c*=c0;}}}
assert(Math.abs(I1+I2+lo+hi-lam[n])<1e-9,"Vaughan split");splitChecks++;
row.TypeI+=w*(I1+I2)/log(n);row.IIlo+=w*lo/log(n);row.IIhi+=w*hi/log(n);row.IIhiPrime+=w*hip/log(n);row.IIhiPower+=w*hipow/log(n);if(sp[n]!==n)row.primePower+=w*lam[n]/log(n);
}
assert(Math.abs(row.W-row.J/L-row.M/2)<1e-7*X,"W real");
assert(Math.abs(row.F/L-row.W-row.Z/L-row.B3-row.twins)<1e-7*X,"B identity");
assert(Math.abs(row.TypeI+row.IIlo+row.IIhi-row.W-row.primePower)<1e-7*X,"normalized Vaughan");
assert(Math.abs(row.IIhi-row.IIhiPrime-row.IIhiPower)<1e-7*X,"prime power split");
row.norm={W:row.W/U,F:row.F/(L*U),TypeI:row.TypeI/U,IIlo:row.IIlo/U,IIhi:row.IIhi/U,primePower:row.primePower/U,unW:row.unW*L/X,unF:row.unF/X,unZ:row.unZ/X,unH:row.unH*L/X};rows.push(row);
}
function gcd(a,b){while(b){let c=a%b;a=b;b=c}return a}
// exact rational normalized LP using denominator 1600
let lp={den:1600,T:0,B2:132,B3:380,A:512,M:-504,Z:160,W:1060,J:1312,F:1600};
assert(2*lp.M===lp.B2-3*(lp.T+lp.B3),"M");assert(2*lp.W===2*lp.J+lp.M,"W");assert(lp.F===lp.T+lp.W+lp.Z+lp.B3,"budget");assert(50*lp.W>29*lp.den,"T0 outside success");
const t=3/11,beta=6/25,theta=.25,jZ=log((1-beta)/(1-theta))+theta*log((t/(1-t))/(theta/(1-theta))),j3=.07620144665024227;
return {idChecks,splitChecks,radChecks,rows,lp,jZ,j3,typeIConstant:-jZ-j3,threshold:.58+jZ+j3,scalarMinConservative:1-45/272-.252142114228588};
}
console.log(JSON.stringify(audit(),null,2));
