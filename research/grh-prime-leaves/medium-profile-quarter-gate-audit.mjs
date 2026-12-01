// Finite checks of exact medium-prime profiles and near-quarter Fourier gate.
// Node >=18. No test of GRH, sieve asymptotics, or Elliott.
const ok=(x,m)=>{if(!x)throw Error(m)};
const mod=(a,p)=>(a%p+p)%p;
function inv(a,p){let r=p,s=mod(a,p),u=0,v=1;while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}ok(r===1,"inverse");return mod(u,p)}
function run(X){
 const lim=2*X+2,sp=new Int32Array(lim+1),om=new Uint8Array(lim+1),ps=[];
 for(let p=2;p<=lim;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=lim)for(let j=p*p;j<=lim;j+=p)sp[j]||=p}
 for(let n=2;n<=lim;n++)om[n]=om[n/sp[n]]+1;
 const prime=n=>sp[n]===n,rough=(n,z)=>sp[n]>z;
 const delta=.08,gamma=.20,z=X**delta,w=X**gamma,med=ps.filter(p=>p>Math.max(z,3)&&p<=w);
 const profiles=new Map(),primeCounts=[0,0];
 let R=0,T=0,visits=0,productChecks=0,weightedMoments=0;
 for(let b=Math.ceil(X/6)*6;b<=2*X;b+=6){
  if(!rough(b-1,z)||!rough(b+1,z))continue;
  R++;let key="",d=1,s=0,vals=[];
  for(let p of med){let a=(b-1)%p===0?1:(b+1)%p===0?2:0;key+=a;if(a){d*=p;let v=Math.log(p)/Math.log(X);s+=v;vals.push(v)}}
  let st=profiles.get(key)||{n:0,p:[0,0],t:0,d};ok(st.d===d,"profile product");st.n++;
  for(let j=0;j<2;j++)if(prime(b+2*j-1)){st.p[j]++;primeCounts[j]++;ok(!key.includes(String(j+1)),"prime has empty profile")}
  if(prime(b-1)&&prime(b+1)){st.t++;T++}
  profiles.set(key,st);
  ok((b*b-1)%d===0,"profile divisibility");productChecks++;
  // Expand first and second log-product moments by individual and pair pins.
  let sq=0;for(let i=0;i<vals.length;i++){sq+=vals[i]**2;for(let j=0;j<i;j++)sq+=2*vals[i]*vals[j]}
  ok(Math.abs(sq-s*s)<1e-12,"log product moment");weightedMoments++;
 }
 let cells=0,crtVisits=0,ratioChecks=0,modelMass=0,primeModelMass=[0,0],profileChecks=0,light=0,lightN=0;
 // Reconstruct every possible profile, including zero-count cells.
 for(let num=0;num<3**med.length;num++){
  let n=num,key="",a=0,D=6,prob=1,pp=[1,1];
  for(let p of med){let h=n%3;n=Math.floor(n/3);key+=h;
   prob*=h===0?1-2/p:1/p;
   for(let j=0;j<2;j++)pp[j]*=h===j+1?0:h===0?1-1/(p-1):1/(p-1);
   if(h){let r=h===1?1:-1;a+=D*mod((r-a)*inv(D,p),p);D*=p}
  }
  modelMass+=prob;for(let j=0;j<2;j++)primeModelMass[j]+=pp[j];
  const kappa=med.reduce((s,p)=>s*p/(p-1),1);
  for(let j=0;j<2;j++)if(!key.includes(String(j+1))){ok(Math.abs(pp[j]-kappa*prob)<1e-12,"exact local model ratio");ratioChecks++}
  let cnt=0,pr=[0,0],tw=0;
  for(let b=a+Math.ceil((X-a)/D)*D;b<=2*X;b+=D){
   if(!rough(b-1,z)||!rough(b+1,z))continue;
   if(!med.every((p,j)=>key[j]!=="0"||((b-1)%p!==0&&(b+1)%p!==0)))continue;
   cnt++;crtVisits++;if(prime(b-1))pr[0]++;if(prime(b+1))pr[1]++;if(prime(b-1)&&prime(b+1))tw++;
  }
  const st=profiles.get(key)||{n:0,p:[0,0],t:0};
  ok(st.n===cnt&&st.p[0]===pr[0]&&st.p[1]===pr[1]&&st.t===tw,"CRT exact profile and prime-row reconstruction");profileChecks++;
  if(D/6<=X**.12){light++;lightN+=cnt}
 }
 ok(Math.abs(modelMass-1)<1e-9&&primeModelMass.every(p=>Math.abs(p-1)<1e-9),"model probabilities sum to one");
 ok(crtVisits===R,"profile partition");
 const empty=profiles.get("0".repeat(med.length))||{n:0,p:[0,0],t:0};
 ok(empty.t===T,"all twins in empty profile");
 // In every cell the smallest possible overlap of two flags is max(0,n1+n2-n).
 const lower=[...profiles.values()].reduce((s,c)=>s+Math.max(0,c.p[0]+c.p[1]-c.n),0);
 ok(lower===Math.max(0,empty.p[0]+empty.p[1]-empty.n)&&lower<=T,"profile marginal overlap capacity");
 // Separate near-quarter slab with Omega<=4. h has no constant Fourier mode.
 const eps=.02,Z=X**(.25-eps),scale=20,c=1/scale;
 const h=[3-scale,-1+scale,-1,-1];
 ok(h.reduce((a,b)=>a+b,0)===0,"mean zero");
 let R4=0,P=[0,0],T4=0,B4=0,H=0,H0=0,rare4Checks=0,omegaChecks=0,FourierChecks=0;
 for(let b=Math.ceil(X/6)*6;b<=2*X;b+=6)if(rough(b-1,Z)&&rough(b+1,Z)){
  R4++;let aa=[];
  for(let j=0;j<2;j++){let n=b+2*j-1,r=om[n];ok(r>=1&&r<=4,"four factor bound");omegaChecks++;
   if(prime(n))P[j]++;
   if(r===4){B4++;let fs=[],m=n;while(m>1){fs.push(sp[m]);m/=sp[m]}
    ok(fs.length===4&&fs.every(p=>p>Z&&p<=lim/Z**3),"rare fourth-factor band");
    let a=fs[0]*fs[1]*fs[2],Q=fs[3];ok(a*Q===n&&prime(Q)&&a<=lim/Z,"largest prime row");rare4Checks++}
   aa.push([h[r%4],scale*Number(prime(n))-1]);
   if(FourierChecks<30000){let a=2*c-.5,B=.5,C=c-.5,phase=Math.PI*r/2;let f=a*Math.cos(phase)+B*Math.sin(phase)+C*Math.cos(2*phase);ok(Math.abs(f-h[r%4]/scale)<1e-10,"three nontrivial Fourier modes");FourierChecks++}
  }
  if(prime(b-1)&&prime(b+1))T4++;
  H+=aa[0][0]*aa[1][0];H0+=aa[0][1]*aa[1][1];
 }
 ok(H0+scale*(P[0]+P[1])-R4===scale**2*T4,"calibrated gate identity");
 ok(Math.abs(H-H0)<=scale**2*B4,"rare four-factor error");
 return {X,z,w,mediumPrimes:med.length,R,T,primeCounts,nonemptyProfiles:profiles.size,profileChecks,crtVisits,ratioChecks,productChecks,weightedMoments,light,lightN,empty,lower,Z,R4,P,T4,B4,H,H0,rare4Checks,omegaChecks,FourierChecks};
}
console.log(JSON.stringify([run(300000),run(1000000),run(3000000)],null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
[
  {
    "X": 300000,
    "z": 2.7426456501545693,
    "w": 12.457309396155175,
    "mediumPrimes": 3,
    "R": 50001,
    "T": 2337,
    "primeCounts": [
      11547,
      11554
    ],
    "nonemptyProfiles": 27,
    "profileChecks": 27,
    "crtVisits": 50001,
    "ratioChecks": 16,
    "productChecks": 50001,
    "weightedMoments": 50001,
    "light": 1,
    "lightN": 17533,
    "empty": {
      "n": 17533,
      "p": [
        6472,
        6485
      ],
      "t": 2337,
      "d": 1
    },
    "lower": 0,
    "Z": 18.186029389201646,
    "R4": 13094,
    "P": [
      5563,
      5574
    ],
    "T4": 2337,
    "B4": 36,
    "H": 719330,
    "H0": 725154,
    "rare4Checks": 36,
    "omegaChecks": 26188,
    "FourierChecks": 26188
  },
  {
    "X": 1000000,
    "z": 3.019951720402016,
    "w": 15.848931924611136,
    "mediumPrimes": 4,
    "R": 166667,
    "T": 6702,
    "primeCounts": [
      35254,
      35181
    ],
    "nonemptyProfiles": 81,
    "profileChecks": 81,
    "crtVisits": 166667,
    "ratioChecks": 32,
    "productChecks": 166667,
    "weightedMoments": 166667,
    "light": 3,
    "lightN": 82418,
    "empty": {
      "n": 49452,
      "p": [
        18230,
        18151
      ],
      "t": 6702,
      "d": 1
    },
    "lower": 0,
    "Z": 23.988329190194907,
    "R4": 35646,
    "P": [
      15392,
      15339
    ],
    "T4": 6702,
    "B4": 31,
    "H": 2096242,
    "H0": 2101826,
    "rare4Checks": 31,
    "omegaChecks": 71292,
    "FourierChecks": 30000
  },
  {
    "X": 3000000,
    "z": 3.29738532193899,
    "w": 19.743504858348203,
    "mediumPrimes": 6,
    "R": 500001,
    "T": 16984,
    "primeCounts": [
      98028,
      98006
    ],
    "nonemptyProfiles": 679,
    "profileChecks": 729,
    "crtVisits": 500001,
    "ratioChecks": 128,
    "productChecks": 500001,
    "weightedMoments": 500001,
    "light": 3,
    "lightN": 195190,
    "empty": {
      "n": 117123,
      "p": [
        44854,
        44771
      ],
      "t": 16984,
      "d": 1
    },
    "lower": 0,
    "Z": 30.884308973694427,
    "R4": 99564,
    "P": [
      41270,
      41222
    ],
    "T4": 16984,
    "B4": 238,
    "H": 5214492,
    "H0": 5243324,
    "rare4Checks": 238,
    "omegaChecks": 199128,
    "FourierChecks": 30000
  }
]
*/
