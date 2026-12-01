// Finite identities for marked Fourier filters and arbitrary factor color partitions.
// Run with Node >=18. No numerical claim about convergence of Elliott errors.
const ok=(x,m)=>{if(!x)throw Error(m)};
const near=(x,y,m)=>ok(Math.abs(x-y)<1e-7*(1+Math.abs(x)+Math.abs(y)),m);
const mod=(x,q)=>(x%q+q)%q;
const d=q=>q%6===1?q-1:q+1;
function run(X){
 const top=2*X+2,sp=new Int32Array(top+1),om=new Uint8Array(top+1),lp=new Int32Array(top+1);
 for(let p=2;p<=top;p++)if(!sp[p]){sp[p]=p;if(p*p<=top)for(let j=p*p;j<=top;j+=p)sp[j]||=p}
 for(let n=2;n<=top;n++){let a=n/sp[n];om[n]=1+om[a];lp[n]=Math.max(sp[n],lp[a])}
 const V=X**.51, M=4;
 const weight=p=>p%13/6-1, color=(p,i)=>mod(p+3*i,7);
 let marks=0,gateChecks=0,pairs=0,groupChecks=0,completed=0,rawSteps=0,roughChecks=0,roughTwins=0;
 let term=new Map(),matched=new Map(),direct=0,real=0,imag=0;
 const G=n=>Number(om[n]%M===1);
 function fourier(n){let re=0,im=0;for(let j=0;j<M;j++){let a=2*Math.PI*j*(om[n]-1)/M;re+=Math.cos(a)/M;im+=Math.sin(a)/M}near(re,G(n),"Fourier gate");near(im,0,"imag");gateChecks++;return re}
 // Verify large-prime multiplicative multiplier difference by direct factorization.
 for(let n=2;n<=X;n++){
  if(lp[n]<=V)continue;
  let a=n,w=1,z=1,k=0;while(a>1){let p=sp[a];a/=p;if(p>V){w*=weight(p);z=0;k++}}
  ok(k===1,"unique large factor");near(w-z,weight(lp[n]),"large-prime test");marks++;
 }
 for(let b=Math.ceil(X/2/6)*6;b<=X;b+=6){
  let q=Math.min(sp[b-1],sp[b+1]);
  if(q>X**.12){let m=8;if(om[b-1]%m===1&&om[b+1]%m===1){ok(q===b-1,"polynomial rough exact root");roughTwins++}roughChecks++}
  if(lp[b-1]>V&&lp[b+1]>V){
   let x=lp[b-1],y=lp[b+1],a=G(b-1)*G(b+1)-1/M**2,c=color(x,0),e=color(y,1);
   let rr=fourier(b-1)*fourier(b+1)-1/M**2;near(a,rr,"joint centered gate");
   if(c===e){direct+=a;matched.set(c,(matched.get(c)||0)+a)}
   let key=c+":"+e;term.set(key,(term.get(key)||0)+a);pairs++;
  }
  if(b%30!==12)continue;
  let s=b,vis=[];for(let j=0;j<5;j++){let q=Math.min(sp[s-1],sp[s+1]);if(q>97||q===s-1)break;
   for(let e of [-1,1]){let n=s+e;if(lp[n]>V)vis.push({p:lp[n],v:G(n)-1/M,i:2*j+Number(e===1)})}
   s-=d(q);rawSteps++;
  }
  if(vis.length===0)continue;
  let hist=new Map(),sum=0;for(let a of vis){let c=color(a.p,a.i);hist.set(c,(hist.get(c)||0)+a.v)}
  for(let a of vis)for(let e of vis)if(color(a.p,a.i)===color(e.p,e.i))sum+=a.v*e.v;
  near(sum,[...hist.values()].reduce((s,v)=>s+v*v,0),"colored square identity");groupChecks++;completed++;
 }
 // Exhaust all Rademacher signs, even for X-dependent sign of diagonal discrepancies.
 let mean=0,meanAbs=0,abs=[...matched.values()].reduce((s,v)=>s+Math.abs(v),0);
 for(let mask=0;mask<128;mask++){
  let r=0,t=0;for(let [key,v] of term){let [c,e]=key.split(":").map(Number),u=(mask>>c&1)?1:-1,w=(mask>>e&1)?1:-1;r+=u*w*v;t+=Math.sign(matched.get(c)||0)*u*w*v}mean+=r/128;meanAbs+=t/128
 }
 near(mean,direct,"diagonal sign averaging");near(meanAbs,abs,"diagonal absolute discrepancy");
 return {X,marks,gateChecks,pairs,groupChecks,rawSteps,roughChecks,roughTwins,signPatterns:128,matchedColors:matched.size};
}
// Hybrid avoidance: one residue for every q, additional residues at q>H only.
// Use actual maximum primary bad run in a finite small-prime pattern (not conjectural h(k)).
function hybrid(){
 const primes=[5,7,11,13,1009,1013,1019],small=5*7*11*13;
 let maxRun=0,run=0;
 for(let t=0;t<2*small;t++){if([5,7,11,13].some((q,i)=>mod(t-i,q)===0)){run++;maxRun=Math.max(maxRun,run)}else run=0}
 // adding 3 primes > 2*(maxRun+1)*4 removes at most 3 points from 4 small-good blocks.
 const h=4*(maxRun+1),extra=6,H=(extra+1)*h;
 ok(H<1009,"large extra classes");
 let windows=0,blocks=0,primary=0;
 const bad=(t,i)=>mod(t-i,primes[i])===0;
 for(let start=-3000;start<=3000;start+=37){
  let candidates=[];for(let j=0;j<=extra;j++){let a=start+j*h,t=a;while(t<a+h&&primes.some((q,i)=>bad(t,i)))t++;ok(t<a+h,"primary interval");candidates.push(t);blocks++}
  let good=candidates.filter(t=>![4,5,6].some(i=>mod(t-(i+21),primes[i])===0||mod(t-(i+49),primes[i])===0));
  ok(good.length>0,"extra avoidance");primary+=candidates.length;windows++;
 }
 return {small,maxRun,h,H,windows,blocks,primary};
}
console.log(JSON.stringify({runs:[run(300000),run(1000000),run(3000000)],hybrid:hybrid()},null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
{
  "runs": [
    {
      "X": 300000,
      "marks": 188696,
      "gateChecks": 30702,
      "pairs": 15351,
      "groupChecks": 4024,
      "rawSteps": 15476,
      "roughChecks": 25001,
      "roughTwins": 1293,
      "signPatterns": 128,
      "matchedColors": 5
    },
    {
      "X": 1000000,
      "marks": 636006,
      "gateChecks": 100436,
      "pairs": 50218,
      "groupChecks": 13368,
      "rawSteps": 51401,
      "roughChecks": 49999,
      "roughTwins": 3604,
      "signPatterns": 128,
      "matchedColors": 5
    },
    {
      "X": 3000000,
      "marks": 1920017,
      "gateChecks": 296208,
      "pairs": 148104,
      "groupChecks": 40186,
      "rawSteps": 155408,
      "roughChecks": 150001,
      "roughTwins": 9336,
      "signPatterns": 128,
      "matchedColors": 5
    }
  ],
  "hybrid": {
    "small": 5005,
    "maxRun": 4,
    "h": 20,
    "H": 140,
    "windows": 163,
    "blocks": 1141,
    "primary": 1141
  }
}
*/
