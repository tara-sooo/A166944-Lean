// Deterministic audit; run node audit.mjs. Finite tests only.
function audit(X,w,K,M) {
  X-=X%6;
  const N=X/6+1;
  const spf=new Int32Array(X+2);
  for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=X+1)for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i;}
  const label=new Int32Array(N), jump=new Int32Array(N);
  const buckets=new Map();
  for(let i=1;i<N;i++){
    const p=Math.min(spf[6*i-1],spf[6*i+1]);
    label[i]=p;jump[i]=(p+(p%6===5?1:-1))/6;
    if(p<=w){if(!buckets.has(p))buckets.set(p,[]);buckets.get(p).push(i);}
  }
  const check=(a,msg)=>{if(!a)throw Error(msg);};
  const mass=new Float64Array(N);mass.fill(1);
  let D=0,L=0,E=0,S=0,clip=0,base=0,phaseLong=0,phaseBase=0,events=0,repeats=0,long=0,maxMass=0,phaseShort=0,local=0,smallConductors=0,phaseRepeatLong=0, finalShortMass=0;
  const minPhase=(v,p)=>((v%(6*p))+(6*p))%(6*p);
  for(const p of [...buckets.keys()].sort((a,b)=>a-b)){
    const group=buckets.get(p),d=p+(p%6===5?1:-1),H=6*p-3*d;
    let A=0;for(const i of group)A+=mass[i];
    let dP=0,lP=0,sP=0,rP=0,fP=0;
    for(let k=group.length-1;k>=0;k--){
      const i=group[k],m=mass[i]; if(!m)continue;
      let y=i-jump[i],prod=6;const support=new Set();
      check(y>=0,"nonnegative");
      while(y>0&&label[y]<p){
        const q=label[y];
        if(!support.has(q)){support.add(q);if(prod<=X)prod*=q;}
        const prev=y;y-=jump[y];check(y>=0&&y<prev,"descent");local++;
      }
      const low=6*(i-jump[i]-y),delta=6*(i-y),r=(y>0&&label[y]===p);
      check(delta===d+low&&low>=0,"ledger");
      check(low<=prod-6,"local conductor");
      if(prod<=X)check(Math.floor((6*i-d)/prod)===Math.floor(6*y/prod),"conductor barrier");
      if(prod<=H)smallConductors++;
      if(r){
        repeats++;
        check(p*p<=6*i+1,"repeat source non-twin");
        const a=minPhase(6*i,p),b=minPhase(6*y,p);
        check([d,6*p-d].includes(a)&&[d,6*p-d].includes(b),"two phase classes");
        if(low<H){check(delta===2*d&&a===d&&b===6*p-d,"short repeat phase");sP+=m;phaseShort++;}
        else {rP+=m;phaseRepeatLong++;}
      } else {fP+=m;}
      if(low>=H){lP+=m*low;phaseLong+=m*low;}
      if(low>K*p){L+=m*low;long++;}
      else if(r){S+=delta;clip+=Math.min(M,m)*delta;E+=Math.max(0,m-M)*delta;}
      else {finalShortMass+=m;base+=m*delta;}
      D+=m*delta;dP+=m*delta;events++;maxMass=Math.max(maxMass,m);
      mass[y]+=m;mass[i]=0;
    }
    check(fP===A,"stage final mass");
    check(sP<=rP+A,"alternating repeat budget");
    check(H*dP<=H*6*p*A+(H+3*d)*lP,"phase transport inequality");
    phaseBase+=6*p*A;
  }
  let remaining=0,endMoment=0;
  for(let i=0;i<N;i++){remaining+=mass[i];endMoment+=6*i*mass[i];}
  check(remaining===N,"mass conservation");
  check(D===N*X/2-endMoment,"moment telescope");
  check(clip<=M*S,"clipped pair transport");
  check(5*K*D<=5*K*(base+clip+E)+(5*K+6)*L,"long transport inequality");
  const direct=new Int32Array(N),hist=new Float64Array(N);hist[0]=1;
  for(let i=1;i<N;i++){direct[i]=label[i]<=w?direct[i-jump[i]]:i;hist[direct[i]]++;}
  for(let i=0;i<N;i++)check(hist[i]===mass[i],"independent endpoint recurrence");
  return {X,w,K,M,N,events,repeats,long,local,smallConductors,phaseShort,phaseRepeatLong,maxMass,zeroMass:mass[0],D,L,E,S,clip,base,phaseLong,phaseBase,finalShortMass,endMoment,normalized:D/(N*X)};
}
const args = [[60000,87,4,12],[240000,173,4,20],[960000,346,4,50],[960000,346,8,50],[960000,29,1,5],[3000,200,1,4],[60000,693,4,12],[240000,1386,4,20],[960000,2772,4,50],[960000,2772,8,50],[960000,2772,2,100]];
console.log(JSON.stringify(args.map(a=>audit(...a)),null,2));
