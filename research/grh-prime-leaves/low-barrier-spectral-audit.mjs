// Exact CRT low-edge barriers and spectral window-count audit. Node >=18.
function gcd(a,b){while(b){[a,b]=[b,a%b]}return Math.abs(a)}
function primes(n){let a=[];for(let p=2;p<=n;p++)if(!a.some(q=>q*q<=p&&p%q===0))a.push(p);return a}
function inv(a,p){for(let x=1;x<p;x++)if(a*x%p===1)return x;throw Error('inverse')}
const step=q=>q%6===1?q-1:q+1;
const mod=(a,p)=>(a%p+p)%p;
function audit(U,Y,M){
 const ps=primes(U), A=ps.filter(p=>p<=Y).reduce((a,b)=>a*b,1), qs=ps.filter(p=>p>Y), T=qs.reduce((a,b)=>a*b,1);
 const good=qs.map(q=>{const g=Array(q).fill(1);for(let s=0;s<step(q);s+=6)if(gcd(s-1,A)===1&&gcd(s+1,A)===1){g[mod((1-s)*inv(A%q,q),q)]=0;g[mod((-1-s)*inv(A%q,q),q)]=0;}return g;});
 const G=new Uint8Array(T);let num=0,checks=0;
 for(let n=0;n<T;n++){G[n]=qs.every((q,i)=>good[i][n%q]);num+=G[n];if(!G[n])continue;
  const t=A*n;
  // Check each potentially crossing low-label edge by its exact pin and necessary roughness.
  for(const q of ps.filter(q=>q>=5))for(let s=0;s<step(q);s+=6)if(mod(t+s-1,q)===0||mod(t+s+1,q)===0){
   checks++;
   if(ps.filter(r=>r<q).every(r=>mod(t+s-1,r)!==0&&mod(t+s+1,r)!==0))throw Error('barrier admits low label');
  }
 }
 const density=num/T, product=good.reduce((a,g)=>a*g.reduce((s,v)=>s+v,0)/g.length,1);
 if(Math.abs(density-product)>1e-12)throw Error('CRT density');
 const norm=good.map(g=>{const m=g.reduce((s,v)=>s+v,0)/g.length;return Array.from({length:g.length},(_,k)=>{
 let re=0,im=0;for(let j=0;j<g.length;j++){let ph=2*Math.PI*k*j/g.length;re+=g[j]*Math.cos(ph);im-=g[j]*Math.sin(ph)}
 return (re*re+im*im)/(g.length*m)**2;
 })});
 let variance=0,empty=0,count=0;
 for(let i=0;i<M;i++)count+=G[i%T];
 for(let n=0;n<T;n++){variance+=(count/(M*density)-1)**2;empty+=count===0;count+=G[(n+M)%T]-G[n]}
 variance/=T;
 let spectral=0,energy=0;const energies={};
 const inverses=qs.map(q=>inv((T/q)%q,q));
 for(let k=0;k<T;k++){
  let v=1,d=1;
  for(let i=0;i<qs.length;i++){let q=qs[i],j=k*inverses[i]%q;v*=norm[i][j];if(j)d*=q;}
  energy+=v;energies[d]=(energies[d]||0)+v;
  if(k!==0){const a=Math.PI*k/T;const w=Math.sin(M*a)/(M*Math.sin(a));spectral+=v*w*w;}
 }
 if(Math.abs(variance-spectral)>1e-8*Math.max(1,variance)||Math.abs(energy-1/density)>1e-8*Math.max(1,energy))throw Error('spectral identity');
 let supportChecks=0;
 for(const [ds,value] of Object.entries(energies)){let d=Number(ds),expected=1;
 for(let i=0;i<qs.length;i++)if(d%qs[i]===0){const m=good[i].reduce((s,v)=>s+v,0)/qs[i];expected*=(1-m)/m}
 if(Math.abs(value-expected)>1e-8*Math.max(1,expected))throw Error('conductor factorization');supportChecks++}
 // Independent actual SPF forest test on a fixed finite slab.
 const X=1000000, sp=new Int32Array(X+U+3);
 for(let p=2;p<sp.length;p++)if(!sp[p]){sp[p]=p;if(p*p<sp.length)for(let j=p*p;j<sp.length;j+=p)if(!sp[j])sp[j]=p;}
 let actualCuts=0,actualEdges=0,rootRuns=0,maxLow=0;const end=new Int32Array(Math.floor(X/6)+1);
 for(let i=1;i<end.length;i++){const b=6*i,q=Math.min(sp[b-1],sp[b+1]),s=b-step(q);
  end[i]=q<=U?end[s/6]:b;
  maxLow=Math.max(maxLow,b-end[i]);rootRuns+=end[i]===0;
  if(q<=U){actualEdges++;for(let n=Math.floor(s/A)+1;n<=Math.floor(b/A);n++)if(G[n%T])throw Error('actual low edge crosses certified barrier');}
 }
 for(let t=A;t<=X;t+=A)actualCuts+=G[(t/A)%T];
 return {U,Y,A,T,barriers:num,density,M,emptyFraction:empty/T,variance,spectral,supportChecks,pinChecks:checks,actualCuts,actualEdges,rootRuns,maxLow};
}
const configs=[[13,5,20],[17,7,50],[19,7,100],[23,11,150],[29,13,300]];
console.log(JSON.stringify(configs.map(c=>audit(...c)),null,2));

// Observed in chat ECMAScript runtime (not Node or Lean):
/*
[
  {
    "U": 13,
    "Y": 5,
    "A": 30,
    "T": 1001,
    "barriers": 495,
    "density": 0.4945054945054945,
    "M": 20,
    "emptyFraction": 0,
    "variance": 0.016871380471380634,
    "spectral": 0.01687138047138046,
    "supportChecks": 8,
    "pinChecks": 200,
    "actualCuts": 16484,
    "actualEdges": 117219,
    "rootRuns": 2,
    "maxLow": 90
  },
  {
    "U": 17,
    "Y": 7,
    "A": 210,
    "T": 2431,
    "barriers": 1287,
    "density": 0.5294117647058824,
    "M": 50,
    "emptyFraction": 0,
    "variance": 0.0026850384183717364,
    "spectral": 0.002685038418371731,
    "supportChecks": 8,
    "pinChecks": 718,
    "actualCuts": 2520,
    "actualEdges": 123039,
    "rootRuns": 4,
    "maxLow": 162
  },
  {
    "U": 19,
    "Y": 7,
    "A": 210,
    "T": 46189,
    "barriers": 19305,
    "density": 0.4179566563467492,
    "M": 100,
    "emptyFraction": 0,
    "variance": 0.004240998858480631,
    "spectral": 0.004240998858480277,
    "supportChecks": 16,
    "pinChecks": 13344,
    "actualCuts": 1990,
    "actualEdges": 127636,
    "rootRuns": 4,
    "maxLow": 198
  },
  {
    "U": 23,
    "Y": 11,
    "A": 2310,
    "T": 96577,
    "barriers": 53295,
    "density": 0.5518394648829431,
    "M": 150,
    "emptyFraction": 0,
    "variance": 0.0005315988947857234,
    "spectral": 0.000531598894786415,
    "supportChecks": 16,
    "pinChecks": 47662,
    "actualCuts": 239,
    "actualEdges": 131030,
    "rootRuns": 4,
    "maxLow": 258
  },
  {
    "U": 29,
    "Y": 13,
    "A": 30030,
    "T": 215441,
    "barriers": 121125,
    "density": 0.5622188905547226,
    "M": 300,
    "emptyFraction": 0,
    "variance": 0.00020574126991530347,
    "spectral": 0.00020574126991552202,
    "supportChecks": 16,
    "pinChecks": 115370,
    "actualCuts": 18,
    "actualEdges": 133481,
    "rootRuns": 6,
    "maxLow": 324
  }
]
*/
