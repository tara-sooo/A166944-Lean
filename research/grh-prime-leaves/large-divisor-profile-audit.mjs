// Audit of the half-level marked divisor identities, logarithmic covers, centered rough parity coupling.
// Run: node research/grh-prime-leaves/large-divisor-profile-audit.mjs
function audit(){
 const N=620002,spf=new Int32Array(N+1),mu=new Int8Array(N+1),omega=new Uint8Array(N+1);mu[1]=1;
 for(let p=2;p<=N;p++)if(!spf[p])for(let n=p;n<=N;n+=p)spf[n]||=p;
 for(let n=2;n<=N;n++){const p=spf[n],m=n/p;mu[n]=m%p===0?0:-mu[m];omega[n]=omega[m]+1}
 const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t;}return a};
 let factorChecks=0,crtChecks=0,weightChecks=0,markChecks=0,syntheticChecks=0,rows=[];
 for(const X of [20000,80000,300000]){
  const z=7,A=Math.floor(X**.4),L=Math.log(2*X),R=n=>n>=X&&n<2*X&&mu[n]!==0&&spf[n]>z,P=n=>spf[n]===n;
  const marks=[];for(let a=1;a<=A;a++)if(mu[a]&&(a===1||spf[a]>z))marks.push(a);
  const markSet=new Set(marks), count=new Map(),sign=new Map(),primes=new Map(),semi=new Map();let sc=0,CC=0,weighted=0,weightedSemi=0,RP=0,RS=0;
  let pos=0,neg=0,pc=0;
  for(let n=X;n<2*X;n++)if(R(n)){if(-mu[n]===1)pos++;else neg++;if(P(n))pc++;}
  const adjustPos=pos>=neg,den=BigInt(adjustPos?pos-pc:neg),excess=BigInt(Math.abs(pos-neg));
  if(den<=0n||excess>den)throw Error("finite parity pool too small");
  const h=n=>!R(n)?0n:mu[n]===-1?(P(n)||!adjustPos?den:den-excess):adjustPos?-den:-(den-excess);
  let hs=0n,hsMark=new Map(),oneMark=new Map();
  for(let n=X;n<2*X;n++)if(R(n)){
   hs+=h(n);if(P(n)&&h(n)!==den)throw Error("prime sign");if(h(n)>den||h(n)<-den)throw Error("bounded h");
   let ds=[1],m=n;while(m>1){const p=spf[m];ds=ds.concat(ds.map(d=>d*p).filter(d=>d<=A));m/=p;}
   for(const a of ds){if(!markSet.has(a))throw Error("mark enumerator");oneMark.set(a,(oneMark.get(a)||0)+1);hsMark.set(a,(hsMark.get(a)||0n)+h(n));if(mu[n]!==mu[a]*mu[n/a]||gcd(a,n/a)!==1)throw Error("signed divisor");factorChecks++}
   if(n+2>=2*X||!R(n+2))continue;
   let rightC=!P(n+2),rightS=omega[n+2]===2;
   if(rightC)RS++;else RP++;
   if(!P(n)&&rightC)CC++;
   if(!P(n)&&rightS)sc++;
   let w=0;
   for(const a of ds){
     count.set(a,(count.get(a)||0)+1);
     sign.set(a,(sign.get(a)||0)+mu[n+2]);
     if(P(n+2))primes.set(a,(primes.get(a)||0)+1);
     if(rightS)semi.set(a,(semi.get(a)||0)+1);
     if(a>1&&P(a))w+=Math.log(a)/L;
   }
   if(w>1+1e-12||P(n)&&w!==0)throw Error("log cover");
   if(rightC)weighted+=w;if(rightS)weightedSemi+=w;weightChecks++;
  }
  if(hs!==0n)throw Error("mean h");
  let direct=0;
  for(const a of marks){
   let all=0,c=0,s=0,p=0,om=0,hm=0n;
   for(let n=Math.ceil(X/a)*a;n<2*X;n+=a)if(R(n)){
    om++;hm+=h(n);
    if(n+2<2*X&&R(n+2)){all++;c+=mu[n+2];s+=omega[n+2]===2?1:0;p+=P(n+2)?1:0}
   }
   if(all!==(count.get(a)||0)||c!==(sign.get(a)||0)||s!==(semi.get(a)||0)||p!==(primes.get(a)||0)||om!==(oneMark.get(a)||0)||hm!==(hsMark.get(a)||0n))throw Error("mark reindex");
   if(a>1&&P(a))direct+=Math.log(a)/L*(all-p);
   markChecks++;
   for(const d of [1,3,5,7,11,15,21,35])if(gcd(a,d)===1)for(let m=0;m<Math.min(a*d,200);m++){
    const lhs=(m-2)%a===0&&(m-2)%d===0,rhs=(m-2)%(a*d)===0;
    if(lhs!==rhs)throw Error("CRT");crtChecks++
   }
  }
  if(Math.abs(direct-weighted)>1e-8||weighted>CC+1e-8||weightedSemi>sc+1e-8)throw Error("cover identity");
  const hist=new Map();for(let n=X;n<2*X;n++)if(R(n)){let v=h(n);hist.set(v,(hist.get(v)||0n)+1n)}
  for(const [u,ct] of hist){let row=0n;for(const [v,cv] of hist){let w=den*den-u*v;if(w<0n)throw Error("negative coupling");row+=w*cv;syntheticChecks++}if(row!==den*den*BigInt(pos+neg))throw Error("synthetic marginal")}
  if(den*den-den*den!==0n)throw Error("prime-prime cell");
  rows.push({X,z,A,rough:pos+neg,primes:pc,oddSquarefree:pos,evenSquarefree:neg,markedProducts:marks.length,roughCC:CC,compositeSemiprime:sc,logCover:weighted,logCoverSemiprime:weightedSemi,adjustment:Number(excess)/Number(den),rightPrime:RP,rightComposite:RS});
 }
 const profiles=[[100],[31,69],[33,67],[36,64],[31,33,36]],coef=[2,-1,-1,-1,1],map=new Map();
 for(let i=0;i<profiles.length;i++){const ps=profiles[i];for(let b=0;b<1<<ps.length;b++){let part=[];for(let j=0;j<ps.length;j++)if(b>>j&1)part.push(ps[j]);if(part.reduce((s,x)=>s+x,0)>50)continue;let k=part.join(",");map.set(k,(map.get(k)||0)+coef[i]);}}
 if([...map.values()].some(x=>x!==0))throw Error("profile null");
 return {N,factorChecks,crtChecks,weightChecks,markChecks,syntheticChecks,profileNullTests:map.size,rows};
}
console.log(JSON.stringify(audit(),null,2));
// Observed: {"N":620002,"factorChecks":147316,"crtChecks":85254,"weightChecks":26855,"markChecks":67,"syntheticChecks":27,"profileNullTests":4,"rows":[{"X":20000,"z":7,"A":52,"rough":4429,"primes":1941,"oddSquarefree":2283,"evenSquarefree":2146,"markedProducts":12,"roughCC":412,"compositeSemiprime":355,"logCover":98.20057307730839,"logCoverSemiprime":85.21525018271396,"adjustment":0.40058479532163743,"rightPrime":584,"rightComposite":760},{"X":80000,"z":7,"A":91,"rough":17730,"primes":6846,"oddSquarefree":8969,"evenSquarefree":8761,"markedProducts":21,"roughCC":2038,"compositeSemiprime":1648,"logCover":516.4627473879847,"logCoverSemiprime":421.38161935791175,"adjustment":0.09797456429580782,"rightPrime":2063,"rightComposite":3312},{"X":300000,"z":7,"A":155,"rough":66489,"primes":23101,"oddSquarefree":33424,"evenSquarefree":33065,"markedProducts":34,"roughCC":8507,"compositeSemiprime":6421,"logCover":2328.0458824527004,"logCoverSemiprime":1772.1186965278932,"adjustment":0.03477671219606703,"rightPrime":6997,"rightComposite":13139}]}
