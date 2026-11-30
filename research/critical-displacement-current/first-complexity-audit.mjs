// Run node first-complexity-audit.mjs. Finite diagnostics; no asymptotic claim.
function setup(X,base) {
 X-=X%6;let P=6;for(const p of base)P*=p;const n=X/6+1,spf=new Int32Array(X+2);
 for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=X+1)for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i;}
 const q=new Int32Array(n),jump=new Int32Array(n);
 for(let i=1;i<n;i++){q[i]=Math.min(spf[6*i-1],spf[6*i+1]);jump[i]=(q[i]+(q[i]%6===5?1:-1))/6;}
 const C=P/6,T=new Int32Array(C),b=new Int32Array(C);let D0=0,B0=0,ss=0;
 for(let i=0;i<C;i++){let p=0;if(i)for(const r of base)if((6*i-1)%r===0||(6*i+1)%r===0){p=r;break;}
 const j=p?i-(p+(p%6===5?1:-1))/6:i;if(j<0)throw Error("base descent");
 T[i]=j===i?i:T[j];b[T[i]]++;D0=Math.max(D0,6*(i-T[i]));}
 for(const v of b){B0=Math.max(B0,v);ss+=v*v;}
 const low=i=>Math.floor(i/C)*C+T[i%C];
 return {X,n,P,C,q,jump,b,T,D0,B0,beta2:ss/C,low};
}

function audit(X,w,Y,base,M) {
 const A=setup(X,base),{n,P,C,q,jump,b,D0,B0,beta2,low}=A;X=A.X;
 const ok=(a,m)=>{if(!a)throw Error(m);};ok(D0+4<Y/3,"short base assumption");ok(base.every(p=>p<Y),"base low");
 const B=new Set(base),buckets=new Map(),mass=new Float64Array(n),c0=new Float64Array(n),c1=new Float64Array(n),oneQ=new Int32Array(n),first=new Int32Array(n),ports=new Int32Array(n),lp=new Int32Array(n);
 let initialMarked=0,initialSeq=0,seqPairs=0,seqTags=0,forks=0,resonant=0,nonres=0,forbidden=0,central=0,examples={},marked2=0,markedOmit=0,markedFork=0,markedZero=0,D=0,cleanHighD=0,cleanLongD=0,witnessRareD=0,witnessRarePorts=0,cleanOmitD=0,maxClean=0,events=0,portMax=0;
 const tagSeq=new Uint8Array(n);
 // Independent elementary path census: stop at second high or first omitted low.
 for(let i=0;i<n;i++){let t=i,seen=0;while(t&&q[t]<=w){if(q[t]>=Y){seen++;if(seen===2){tagSeq[i]=1;initialSeq++;break;}}else if(!B.has(q[t]))break;t-=jump[t];}}
 for(let i=0;i<n;i++){mass[i]=1;if(b[low(i)%C]>M)initialMarked++;else c0[i]=1;if(i&&q[i]<=w){if(!buckets.has(q[i]))buckets.set(q[i],[]);buckets.get(q[i]).push(i);}}
 // Independent unweighted sequential source-pair envelope.
 for(let i=1;i<n;i++)if(q[i]>=Y&&q[i]<=w){
  const j=low(i-jump[i]);if(j&&q[j]>=Y&&q[j]<=w){ok(q[i]!==q[j],"same sequential high");seqPairs++;}
 }
 // All base-arrival pairs at a positive Y-rough endpoint, not only births.
 const arrivals=new Map();
 for(let i=1;i<n;i++)if(q[i]>=Y&&q[i]<=w){
  const j=low(i-jump[i]);if(j===0){central++;ok(6*i===q[i]+1,"central twin");continue;}if(q[j]<Y)continue;
  const a=arrivals.get(j)||[];a.push(i);arrivals.set(j,a);
 }
 const mod=(a,r)=>((a%r)+r)%r;
 for(const [y,a] of arrivals)for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
  let s=a[i],t=a[j];if(q[s]<q[t])[s,t]=[t,s];
  const p=q[s],r=q[t],sx=6*s,tx=6*t,yy=6*y;
  ok(p!==r,"same fork high");const sig=mod(sx-1,p)===0?1:-1,tau=mod(tx-1,r)===0?1:-1;
  const ep=p%6===1?1:-1,er=r%6===1?1:-1,Ls=sx-6*jump[s]-yy,Lt=tx-6*jump[t]-yy;
  const J=sig+ep-Ls,K=tau+er-Lt,h=J-K,v=(sx-sig)/p,u=(tx-tau)/r,bb=u-1;
  ok(Number.isInteger(v)&&Number.isInteger(u)&&u>1&&v>1&&r*bb===p*(v-1)+h&&h%2===0&&Math.abs(h)<p,"fork relation");
  ok(Ls<=D0&&Lt<=D0&&Ls>=0&&Lt>=0,"tail size");forks++;
  if(h===0){resonant++;ok(bb%p===0&&(v-1)%r===0&&bb/p===(v-1)/r,"resonance");if(!examples.resonance)examples.resonance={p,q:r,s:sx,t:tx,y:yy,Ls,Lt,J,K,n:bb/p};}
  else {nonres++;if(!examples.nonres)examples.nonres={p,q:r,s:sx,t:tx,y:yy,Ls,Lt,h};}
  for(let ell=5;ell<Y&&ell<40;ell++){let prime=true;for(let d=2;d*d<=ell;d++)if(ell%d===0){prime=false;break;}if(!prime)continue;
    ok(mod(r,ell)!==0&&mod(bb+1,ell)!==0&&[h-p,h-p-2*sig,-K-1,-K+1].every(c=>mod(r*bb-c,ell)!==0)&&mod(r*(bb+1)+2*tau,ell)!==0,"seven exclusions");forbidden++;
  }
 }
 for(const p of [...buckets.keys()].sort((a,b)=>a-b)){const list=buckets.get(p);for(let k=list.length-1;k>=0;k--){
  const s=list[k],z=s-jump[s],a=mass[s],old0=c0[s],old1=c1[s];let y=z,firstBad=0;
  while(y&&q[y]<p){if(!firstBad&&!B.has(q[y]))firstBad=q[y];y-=jump[y];}
  const delta=6*(s-y),L=6*(z-y);D+=a*delta;events++;
  if(p>=Y){
    maxClean=Math.max(maxClean,old0+old1);ok(old0<=M&&old1<=M,"source cap");cleanHighD+=(old0+old1)*delta;
    if(L>4*p)cleanLongD+=(old0+old1)*L;
    if(z){ok(lp[z]<p,"port reuse");lp[z]=p;ports[z]++;portMax=Math.max(portMax,ports[z]);ok(6*z%p===0||(6*z-2)%p===0||(6*z+2)%p===0,"port");}
    if(z&&tagSeq[z]){witnessRareD+=(old0+old1)*L;witnessRarePorts++;}
    if(firstBad&&firstBad<Y)cleanOmitD+=(old0+old1)*L;
    if(old1){ok(oneQ[s]!==p,"clean repeat");marked2+=old1;}
    if(firstBad){if(firstBad>=Y)marked2+=old0;else markedOmit+=old0;}
    else if(y===0)markedZero+=old0;
    else {
      ok(low(z)===y&&q[y]>=Y,"base arrival");
      if(first[y]){ok(q[first[y]]!==p,"same high arrival");markedFork+=old0;}
      else {first[y]=s;c1[y]+=old0;oneQ[y]=p;}
    }
    ok(c0[y]<=M&&c1[y]<=M,"receiver cap");
  }else {
    ok(!old1,"no high yet");if(!B.has(p)||firstBad)markedOmit+=old0;else c0[y]+=old0;
  }
  mass[y]+=a;mass[s]=0;c0[s]=0;c1[s]=0;oneQ[s]=0;
 }}
 let clean=0,total=0;for(let i=0;i<n;i++){clean+=c0[i]+c1[i];total+=mass[i];}
 ok(total===n&&clean+initialMarked+marked2+markedOmit+markedFork+markedZero===n,"mark partition");
 ok(marked2<=initialSeq,"first two injection");ok(markedFork<=M*forks,"secondary census");ok(markedZero<=M*central,"central census");
 ok(witnessRareD<=2*M*X*witnessRarePorts,"port-weight current");
 const reverse=new Float64Array(n);reverse.fill(1);for(let i=n-1;i>0;i--)if(q[i]<=w){reverse[i-jump[i]]+=reverse[i];reverse[i]=0;}
 for(let i=0;i<n;i++)ok(reverse[i]===mass[i],"independent final mass");
 return {X,w,Y,base,M,N:n,P,D0,B0,beta2,events,D,initialSeq,seqPairs,forks,resonant,nonres,forbidden,central,initialMarked,marked2,markedOmit,markedFork,markedZero,clean,maxClean,cleanHighD,cleanLongD,witnessRareD,witnessRarePorts,cleanOmitD,portMax,examples};
}

function localAudit(){
 let good=0,bad=0,maxErr=0,checks=0;for(const p of [101,103,107,109])for(const sig of [-1,1])for(const tau of [-1,1])for(const Ls of [0,6,12])for(const Lt of [0,6,12]){
 const J=sig+(p%6===1?1:-1)-Ls,K=tau+1-Lt,h=J-K; // q=1 mod 6 for ideal local test
 for(const r of [11,13,17,19,23,29,31,37,41]){
 const md=a=>((a%r)+r)%r,c=[h-p,h-p-2*sig,-K-1,-K+1].map(md);
 const isGood=new Set(c).size===4&&c.every(x=>x!==0);
 let nu=0;for(let a=0;a<r;a++)for(let b=0;b<r;b++)if(a===0||md(b+1)===0||c.includes(a*b%r)||md(a*(b+1)+2*tau)===0)nu++;
 if(isGood){good++;if(nu>7*r||nu<7*r-30)throw Error("seven density");maxErr=Math.max(maxErr,Math.abs(nu-7*r));}else bad++;checks++;
 }}
 return {checks,good,bad,maxErr};
}
const args=[[240000,1386,67,[5],3],[960000,2772,101,[5],4],[960000,2772,251,[5,7],5],[6000000,6929,251,[5,7],4],[6000000,6929,607,[5,7,11],10],[6000000,6929,607,[5,7,11],5]];
console.log(JSON.stringify({cases:args.map(a=>audit(...a)),local:localAudit()},null,2));
