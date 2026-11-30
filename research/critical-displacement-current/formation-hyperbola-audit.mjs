// Run node formation-hyperbola-audit.mjs. Finite diagnostics only.
function getLabels(X) {
 const spf=new Int32Array(X+2);
 for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=X+1)for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i;}
 const N=Math.floor(X/6)+1,label=new Int32Array(N),jump=new Int32Array(N);
 for(let i=1;i<N;i++){const p=Math.min(spf[6*i-1],spf[6*i+1]);label[i]=p;jump[i]=(p+(p%6===5?1:-1))/6;}return {label,jump,N,spf};
}

function pairAudit(X,Y,Z,R) {
 X-=X%6;const {label,jump,N,spf}=getLabels(X);let tags=0,first=0,repeat=0,roughChecks=0,maxMultiplicity=0,example=null;const sources=new Map();
 const chk=(v,m)=>{if(!v)throw Error(m);};chk(R<Y-1,"gap small");
 for(let i=1;i<N;i++){let x=i;while(x>0&&label[x]<Y&&6*(i-x)<=R)x-=jump[x];if(!x||6*(i-x)>R||label[x]>Z||label[x]<Y)continue;first++;
  const p=label[x],d=6*jump[x],z=x-jump[x];let y=z;while(y>0&&label[y]<Y&&6*(z-y)<=R)y-=jump[y];if(!y||6*(z-y)>R||label[y]>Z||label[y]<Y)continue;
  const q=label[y],L=6*(z-y);if(p===q)repeat++;chk(p!==q,"repeat impossible");
  const sx=6*x,sy=6*y,sigma=(sx-1)%p===0?1:-1,tau=(sy-1)%q===0?1:-1,ep=p%6===1?1:-1;
  const v=(sx-sigma)/p,u=(sy-tau)/q,h=sigma+ep-tau-L;
  chk(Number.isInteger(u)&&Number.isInteger(v)&&u>1&&v>1&&q*u===p*(v-1)+h&&h%2!==0&&Math.abs(h)<p,"hyperbola identity");
  chk(spf[u]>=q&&spf[v]>=p&&spf[sx+sigma]>=p&&spf[sy+tau]>=q,"rough cofactors");
  for(let ell=5;ell<Math.min(p,q);ell++)if(spf[ell]===ell){const rr=(a)=>((a%ell)+ell)%ell;
    chk(rr(q)!==0&&rr(u)!==0&&rr(q*u)!==rr(h-p)&&rr(q*u)!==rr(h-p-2*sigma)&&rr(q*u)!==rr(-2*tau),"five exclusions");roughChecks++;
  }
  tags++;const k=sources.get(x)||0;sources.set(x,k+1);maxMultiplicity=Math.max(maxMultiplicity,k+1);
  chk(k+1<=Math.floor(R/6)+1,"initial ancestry cap");
  if(!example)example={a:6*i,x:sx,y:sy,p,q,u,v,L,h,sigma,tau};
 }
 return {X,Y,Z,R,N,first,tags,distinctSources:sources.size,maxMultiplicity,repeat,roughChecks,example};
}

function localAudit(){
 const primes=[7,11,13,17,19,23,29,31,37,41,43,47,53],ps=[101,103,107,109,113];let good=0,bad=0,total=0;
 for(const p of ps)for(const sigma of [-1,1])for(const tau of [-1,1])for(let L=0;L<=60;L+=6){const h=sigma+(p%6===1?1:-1)-tau-L;
  for(const r of primes){const rr=a=>((a%r)+r)%r,res=[rr(h-p),rr(h-p-2*sigma),rr(-2*tau)],S=new Set(res.filter(a=>a!==0));let n=0;
    for(let x=0;x<r;x++)for(let y=0;y<r;y++)if(x===0||y===0||S.has(x*y%r))n++;
    const expect=2*r-1+S.size*(r-1);if(n!==expect)throw Error("local density");
    if(S.size===3){if(n!==5*r-4)throw Error("dimension five");good++;}else bad++;total++;
  }
 }return {total,good,bad};
}

function hyperbolaAudit(){
 const ps=[31,61,101,257,503],mods=[1,2,3,5,7,11];let tests=0,maxNormalizedError=0,maxKRatio=0,kChecks=0;
 for(const p of ps){const inv=new Int32Array(p);for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(x*y%p===1){inv[x]=y;break;}
  for(const a of [1,2,p-1,Math.floor(p/2)])for(const m of mods){if(m===p)continue;
   for(const scale of [1,4,17]){const A=3,B=2*p+7,C=5,D=scale*p+13,counts=new Int32Array(m*m);
     for(let x=A;x<=B;x++){const z=x%p;if(!z)continue;const r=a*inv[z]%p;if(!r)continue;let y=C+((r-C)%p+p)%p;for(;y<=D;y+=p)counts[(x%m)*m+y%m]++;}
     const main=(p-1)*(B-A+1)*(D-C+1)/(p*p*m*m);
     for(let i=0;i<counts.length;i++){const err=Math.abs(counts[i]-main),norm=err/(p**0.75*scale*(1+Math.log(p))**2);maxNormalizedError=Math.max(maxNormalizedError,norm);tests++;}
   }
  }
  for(const A of [0,1,2,7,p-1])for(const B of [1,2,3,7,p-1]){
   let re=0,im=0;for(let x=1;x<p;x++){const t=2*Math.PI*((A*x+B*inv[x])%p)/p;re+=Math.cos(t);im+=Math.sin(t);}
   const k2=re*re+im*im,ub=p-1+Math.sqrt(2*p*p*(p-1));if(k2>ub+1e-6)throw Error("Kloosterman finite bound");maxKRatio=Math.max(maxKRatio,k2/ub);kChecks++;
  }
 }return {tests,maxNormalizedError,kChecks,maxKRatio};
}
const args=[[60000,71,350,24],[240000,151,700,48],[960000,307,1400,60],[960000,61,181,24],[960000,101,307,48],[6000000,701,5000,90]];
const results={pairs:args.map(x=>pairAudit(...x)),local:localAudit(),hyperbola:hyperbolaAudit()};
console.log(JSON.stringify(results,null,2));
