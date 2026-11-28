// Finite audit of fixed-modulus positive fourth-event phases, distinct-prime word weights, and actual calendar prefixes.
function audit(){
 const check=(b,m)=>{if(!b)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 const isPrime=n=>{if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true};
 const primes=Array.from({length:250},(_,i)=>i+3).filter(isPrime);
 let phaseChecks=0,positive=0,absent=0,clockChecks=0;
 for(const ell of primes){
   const y0=ell%4===3?0:ell-2;
   check(mod(y0-1,ell)!==0&&mod(y0+1,ell)!==0,"source units");
   for(let pr=1;pr<ell;pr++)for(const b of [0,3]){
     let p=pr;while(p%4!==1)p+=ell;p+=4*ell*100;
     let y=y0;while(y%4!==2)y+=ell;y+=4*ell*10000;
     const x=y-p+1,h=p+b,n=h-x/2;
     const plus=mod(x+1,ell)===0,minus=mod(x-1,ell)===0;
     check(!(plus&&minus),"unique spatial sign");
     const expected=ell%4===3?pr===2:pr===ell-2;
     check((plus||minus)===expected,"exact candidate class");
     phaseChecks++;
     if(!expected){absent++;continue;}
     const e=plus?1:-1,clock=plus?0:ell+2,w=mod(clock-n,2*ell)||2*ell;
     const inc=w-(ell-1)/2;
     let formula=ell%4===3?mod((3*ell-5)/2-b,2*ell):(ell+9)/2-b;
     if(formula===0)formula=2*ell;
     check(w===formula&&inc>0&&w>=1&&w<=2*ell,"positive actual calendar");
     check(mod(2*(h+w-1)+3*e,ell)===0,"preheight pin");
     check(mod(x-ell+1-(1-e),ell)===0,"reverse landing pin");
     positive++;clockChecks+=3;
   }
 }
 // Exact signed-word weight: repeated labels cost 1, first appearances cost 1/p.
 const small=[3,5,7,11],P=small.reduce((a,b)=>a*b,1);
 let exact=[],recurrenceChecks=0,compatibleWords=0,incompatibleWords=0;
 let curr=[{used:0,weight:P,shift:0,res:Array(small.length).fill(null)}];
 // Enumerate length <=4. Integer scale for weight is P; one 1/p per distinct label.
 for(let k=0;k<=4;k++){
   const sum=curr.reduce((a,b)=>a+b.weight,0);
   exact.push({k,words:curr.length,weightNumerator:sum,denominator:P});
   if(k===4)break;
   const next=[];
   for(const row of curr){
     let childMass=0;
     for(let i=0;i<small.length;i++)for(let e of [-1,1]){
       const p=small[i],fresh=(row.used&(1<<i))===0;
       const weight=fresh?row.weight/p:row.weight;
       check(Number.isInteger(weight),"exact rational weight");
       childMass+=weight;
       const rr=mod(row.shift-e,p),res=row.res.slice();
       if(res[i]!==null&&res[i]!==rr)incompatibleWords++;else compatibleWords++;
       res[i]=rr;
       next.push({used:row.used|(1<<i),weight,shift:row.shift+p-1,res});
     }
     check(childMass<=2*row.weight*(k+small.reduce((a,p)=>a+1/p,0))+1e-8,"extension bound");recurrenceChecks++;
   }
   curr=next;
 }
 // Check actual tick/calendar agreement, and that a word of true events has a single
 // spatial pin per used prime. Finite proxy starts; no claim about asymptotic source.
 const lim=100000,spf=new Int32Array(lim+1);
 for(let i=2;i<=lim;i++)if(!spf[i])for(let j=i;j<=lim;j+=i)if(!spf[j])spf[j]=i;
 const factors=n=>{let a=[];while(n>1){let p=spf[n];check(p>0,"sieve range");a.push(p);while(n%p===0)n/=p;}return a};
 let roots=0,events=0,repeatPins=0,literalTicks=0;
 for(let A=6006;A<60000;A+=60){
  let x=A,h=3,g=0,u=0;const pins=new Map();
  for(let k=0;k<16&&x>100;k++){
   const n=h-x/2,cs=[];
   for(const e of [-1,1])for(const p of factors(x+e)){
     const c=e===1?0:p+2,w=mod(c-n,2*p)||2*p;cs.push({p,e,w,c});
   }
   if(!cs.length)break;
   cs.sort((a,b)=>a.w-b.w||a.p-b.p);
   const a=cs[0];
   // literal tick winner independent of taking the calendar minimum
   let hit=null;
   for(let t=1;t<=a.w;t++){
     const avail=cs.filter(c=>mod(n+t-c.c,2*c.p)===0).sort((a,b)=>a.p-b.p);
     literalTicks++;
     if(avail.length){hit={...avail[0],w:t};break;}
   }
   check(hit&&hit.p===a.p&&hit.e===a.e&&hit.w===a.w,"literal/calendar");
   const res=mod(g-a.e,a.p);
   check(mod(A,a.p)===res,"prefix pin");
   if(pins.has(a.p)){check(pins.get(a.p)===res,"repeated pin");repeatPins++}else pins.set(a.p,res);
   check(mod(2*(h+a.w-1)+3*a.e,a.p)===0,"height pin");
   x-=a.p-1;h+=a.w-(a.p-1)/2;g+=a.p-1;u+=a.w;
   check(h===3+u-g/2&&x===A-g,"clock displacement");events++;
  }
  roots++;
 }
 return {phaseChecks,positive,absent,clockChecks,exact,recurrenceChecks,compatibleWords,incompatibleWords,roots,events,repeatPins,literalTicks};
}
console.log(JSON.stringify(audit(),null,2));
