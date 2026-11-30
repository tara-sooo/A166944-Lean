// Run: node formation-audit.mjs. Finite integer and ideal-phase tests only.
function phaseGrid() {
  const n=24,L=4,shift=16; let minGap=n,triples=0,exact=0;
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){
    let mask=0;for(const t of [a,b,c])for(const v of [t,t+shift])for(let j=0;j<L;j++)mask|=1<<((v+j)%n);
    let hole=0;for(let j=0;j<n;j++)if(!(mask&(1<<j)))hole++;
    if(hole<4)throw Error("ideal triple gap");minGap=Math.min(minGap,hole);triples++;if(hole===4)exact++;
  }
  let four=0;for(const t of [0,4,8,12])for(const v of [t,t+shift])for(let j=0;j<L;j++)four|=1<<((v+j)%n);
  if(four!==((1<<n)-1))throw Error("four ideal coverage");
  return {triples,minUncovered:minGap/4,exact,idealFourCover:true};
}

function restrictedMap(S,X) {
  const N=Math.floor(X/6)+1, dest=new Int32Array(N),mass=new Int32Array(N);let D=0,B=0;
  mass[0]=1;B=1;
  for(let i=1;i<N;i++){const x=6*i;let q=0;for(const p of S)if(x%p===1||x%p===p-1){q=p;break;}
    const j=q?i-(q+(q%6===5?1:-1))/6:i;if(j<0||j>i)throw Error("bad restricted edge");
    dest[i]=j===i?i:dest[j];mass[dest[i]]++;D=Math.max(D,6*(i-dest[i]));B=Math.max(B,mass[dest[i]]);
  }return {dest,D,B};
}

function closeAudit(base,high,X) {
  let P=6;for(const p of base)P*=p;const old=restrictedMap(base,P-6), now=restrictedMap([...base,...high],X);
  const Y=high[0];if(Y<1000||high[high.length-1]>1.001*Y||old.D>Y/100)throw Error("close hypotheses");
  if(now.D>6*Y+old.D||now.B>7*old.B)throw Error("close mass/diameter");
  let minGap=Infinity, windows=0;
  for(let j=0;j<1600;j++){const B=j*123456789+((j*j*97)%100000),T=B+6*Y,intervals=[];
    for(const p of high){const d=p+(p%6===5?1:-1),period=6*p;
      for(const off of [0,period-2*d]){const k0=Math.floor((B-off-d)/period)-1,k1=Math.ceil((T+old.D-off)/period)+1;
        for(let k=k0;k<=k1;k++){const a=off+k*period-old.D,b=off+k*period+d;
          if(b>B&&a<T)intervals.push([Math.max(a,B),Math.min(b,T)]);
        }
      }
    }
    intervals.sort((a,b)=>a[0]-b[0]);let end=B,gap=0;
    for(const [a,b] of intervals){if(a>end)gap=Math.max(gap,a-end);end=Math.max(end,b);}
    gap=Math.max(gap,T-end);if(gap<=0)throw Error("no barrier");minGap=Math.min(minGap,gap);windows++;
  }
  return {base,high,X,P,baseD:old.D,baseB:old.B,D:now.D,B:now.B,windows,minGap};
}

function getLabels(X) {
  const spf=new Int32Array(X+2);for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=X+1)for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i;}
  const N=Math.floor(X/6)+1,label=new Int32Array(N),jump=new Int32Array(N);
  for(let i=1;i<N;i++){const p=Math.min(spf[6*i-1],spf[6*i+1]);label[i]=p;jump[i]=(p+(p%6===5?1:-1))/6;}return {label,jump,N};
}

function birthAudit(X,w,M,Y) {
  X-=X%6;const {label,jump,N}=getLabels(X),mass=new Float64Array(N),sum=new Float64Array(N),llLoad=new Float64Array(N),allLoad=new Float64Array(N),active=new Uint8Array(N),ports=new Int32Array(N),lastPort=new Int32Array(N),buckets=new Map();
  let elem=0;for(let i=0;i<N;i++){mass[i]=1;sum[i]=6*i;if(i&&label[i]<=w){elem+=6*jump[i];if(!buckets.has(label[i]))buckets.set(label[i],[]);buckets.get(label[i]).push(i);}}
  let D=0,Dll=0,births=0,birthMass=0,birthDrift=0,captureMass=0,captureDrift=0,captureLongMass=0,heavyMove=0,lightCaptureMove=0,lower=0,maxPorts=0,portChecks=0,events=0,shortRepeatLL=0,shortRepeatCap=0,longLL=0,maxLLLoad=0,maxBirthSpan=0;
  const chk=(x,m)=>{if(!x)throw Error(m);};
  for(const p of [...buckets.keys()].sort((a,b)=>a-b)){const src=buckets.get(p);for(let j=src.length-1;j>=0;j--){const s=src[j],a=mass[s],d=6*jump[s];chk(a>0,"source mass");
    const z=s-jump[s];let y=z,path=[s];while(y>0&&label[y]<p){chk(active[y]===1,"previous lower edge");path.push(y);y-=jump[y];}
    const b=mass[y],delta=6*(s-y),L=delta-d;chk(b>0&&y<s,"receiver");
    if(p>=Y&&z>0){const v=6*z;chk(v%p===0||(v-2)%p===0||(v+2)%p===0,"port divisor");chk(lastPort[z]<p,"port reuse");lastPort[z]=p;ports[z]++;maxPorts=Math.max(maxPorts,ports[z]);chk(ports[z]*Math.log(Y)<=Math.log(v)+Math.log(v-2)+Math.log(v+2)+1e-8,"port factor budget");portChecks++;}
    if(z===0)chk(L===0,"central port");
    D+=a*delta;lower+=a*L;events++;
    const ll=a<M&&b<M;
    for(const v of path){allLoad[v]+=a;if(ll){llLoad[v]+=a;chk(llLoad[v]<=2*(M-1),"LL capacity");maxLLLoad=Math.max(maxLLLoad,llLoad[v]);}}
    if(ll){Dll+=a*delta;if(y>0&&label[y]===p&&L<=4*p){shortRepeatLL+=a*delta;shortRepeatCap+=(M-1)*delta;}if(L>4*p)longLL+=a*L;
      if(a+b>=M){births++;birthMass+=a+b;const bd=sum[s]+sum[y]-(a+b)*6*y;chk(bd>=3*(a+b)*(a+b-1),"packing");birthDrift+=bd;}
    }else if(a<M){captureMass+=a;captureDrift+=sum[s]-a*6*s;lightCaptureMove+=a*delta;if(L>X/100)captureLongMass+=a;}
    else {heavyMove+=a*delta;if(b<M){captureMass+=b;captureDrift+=sum[y]-b*6*y;}}
    mass[y]+=a;sum[y]+=sum[s];mass[s]=0;sum[s]=0;active[s]=1;
  }}
  let finalLightMass=0,finalLightDrift=0,finalHeavyMass=0,edgeD=0,edgeLL=0,endpointDrift=0;
  for(let i=0;i<N;i++){if(mass[i]){const dr=sum[i]-mass[i]*6*i;endpointDrift+=dr;if(mass[i]<M){finalLightMass+=mass[i];finalLightDrift+=dr;}else finalHeavyMass+=mass[i];}
    edgeD+=6*jump[i]*allLoad[i];edgeLL+=6*jump[i]*llLoad[i];
  }
  chk(D===endpointDrift&&D===edgeD&&Dll===edgeLL,"edge moment");
  chk(Dll===birthDrift+captureDrift+finalLightDrift,"birth drift exact");
  chk(birthMass+captureMass===finalHeavyMass&&finalHeavyMass+finalLightMass===N,"first exposure partition");
  chk(D===Dll+lightCaptureMove+heavyMove,"class drift exact");chk(Dll<=2*(M-1)*elem&&shortRepeatLL<=shortRepeatCap,"clipped bounds");
  const oracle=new Float64Array(N);oracle.fill(1);for(let i=N-1;i>0;i--)if(label[i]<=w){chk(oracle[i]===allLoad[i],"independent reverse edge load");oracle[i-jump[i]]+=oracle[i];oracle[i]=0;}
  for(let i=0;i<N;i++)chk(oracle[i]===mass[i],"independent endpoint mass");
  return {X,w,M,Y,N,events,elem,D,Dll,lower,births,birthMass,birthDrift,captureMass,captureDrift,finalLightMass,finalLightDrift,finalHeavyMass,lightCaptureMove,heavyMove,captureLongMass,maxLLLoad,shortRepeatLL,shortRepeatCap,longLL,portChecks,maxPorts,zeroMass:mass[0]};
}

function bandAudit(X,base,Y,Z) {
  X-=X%6;const {label,jump,N}=getLabels(X),low=restrictedMap(base,X).dest;let four=0,three=0,events=0,checks=0,maxPrefix=0,maxWord=0,example=null;
  const baseSet=new Set(base);
  for(let i=1;i<N;i++){let y=i,word=[],sites=[],seen=new Set();while(y>0){const q=label[y];if(baseSet.has(q)){y-=jump[y];continue;}if(q<Y||q>Z)break;
      word.push(q);sites.push(y);seen.add(q);events++;if(seen.size===4)break;y-=jump[y];
    }
    if(seen.size===3)three++;
    if(seen.size===4){four++;maxWord=Math.max(maxWord,word.length);maxPrefix=Math.max(maxPrefix,6*(i-sites[sites.length-1]));let s=low[i];for(let j=0;j<word.length;j++){const p=word[j];if(s!==sites[j]||label[s]!==p)throw Error("compressed word");if((6*s-1)%p!==0&&(6*s+1)%p!==0)throw Error("pin");checks++;if(j+1<word.length)s=low[s-jump[s]];}
      if(!example)example={a:6*i,word,sites:sites.map(s=>6*s)};
    }
  }
  return {X,base,Y,Z,N,three,four,events,checks,maxPrefix,maxWord,example};
}
const args={"close":[[[5,7,11],[20011,20021,20023],3000000],[[5,7,11,13,17],[20047,20051,20063],3000000],[[5,7],[20089,20101,20107],1800000]],"birth":[[60000,693,12,31],[240000,1386,30,101],[960000,2772,100,251],[960000,2772,400,251],[960000,346,50,101]],"band":[[240000,[5,7,11,13,17],19,101],[960000,[5,7,11,13,17],19,151],[960000,[5,7,11,13,17,19,23,29],31,173]]};
const results={phase:phaseGrid(),close:args.close.map(a=>closeAudit(...a)),birth:args.birth.map(a=>birthAudit(...a)),band:args.band.map(a=>bandAudit(...a))};
console.log(JSON.stringify(results,null,2));
