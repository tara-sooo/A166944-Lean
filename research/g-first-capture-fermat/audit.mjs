function audit(){
 const A=(b,m)=>{if(!b)throw Error(m)},mod=(a,p)=>(a%p+p)%p,d=q=>q%6===1?q-1:q+1;
 const N=3220000,spf=new Int32Array(N+2),pr=[];
 for(let i=2;i<spf.length;i++)if(!spf[i]){spf[i]=i;pr.push(i);for(let j=i*i;j<spf.length;j+=i)if(!spf[j])spf[j]=i}
 const factors=n=>{let r=[];while(n>1){let p=spf[n];r.push(p);while(n%p===0)n/=p}return r};
 const labels=x=>[...new Set([...factors(x-1),...factors(x+1)])].sort((a,b)=>a-b),m=x=>Math.min(spf[x-1],spf[x+1]), twin=x=>spf[x-1]===x-1&&spf[x+1]===x+1;
 const wheel=[5,7,11,13,17,19,23], qr=new Map(wheel.map(p=>[p,new Set(Array.from({length:p},(_,a)=>a*a%p))]));
 const F=(n,useWheel)=>{let M=Math.ceil(Math.sqrt(n));while(M%2!==((n+1)/2)%2 || (M%3===0)!==(n%3===2) || (useWheel&&wheel.some(p=>!qr.get(p).has(mod(M*M-n,p)))))M++;
 return M-Math.ceil(Math.sqrt(M*M-n))};
 // Test one fixed old replay in a physical window, no changing traps.
 function ledger(J,h,S){
  let V=Array.from({length:h/6},(_,i)=>J+6*(i+1)),L=V.map(labels),R=V.map(()=>true),E=V.map(x=>S.has(x)),U=V.map((_,i)=>!E[i]),capt=new Map(),dead=new Set(),rows=[];
  let reachable=E.slice(), initial=U.filter(Boolean).length,high=0,low=0,loss=0;
  let Q=Math.ceil(Math.sqrt(J+h+1));
  for(let q of pr){if(q<5)continue;if(q>Q)break;
   let reach=V.map(x=>S.has(x));
   for(let i=V.length-1;i>=0;i--)if(reach[i])for(let r of L[i]){if(r>q)break;let j=i-d(r)/6;if(j>=0)reach[j]=true;}
   let R1=V.map(x=>m(x)>q),E1=V.map((_,i)=>R1[i]&&reach[i]),U1=V.map((_,i)=>R1[i]&&!reach[i]),C=[],D=[];
   for(let i=0;i<V.length;i++){
    A(!R1[i]||R[i],"rough nested");A(!(E[i]&&R1[i])||E1[i],"replay nested");
    if(E1[i]&&!(E[i]&&R1[i])){A(U[i]&&!capt.has(V[i])&&!dead.has(V[i]),"first capture");C.push(V[i]);capt.set(V[i],q)}
    if(U[i]&&!R1[i]){A(!capt.has(V[i])&&!dead.has(V[i]),"first loss");D.push(V[i]);dead.add(V[i])}
    A(Number(U[i])===Number(U1[i])+Number(C.includes(V[i]))+Number(D.includes(V[i])),"conservation");
   }
   if(q>h+1){high+=C.length;A(C.length===0,"large stage control");A(reach.every((v,i)=>v===reachable[i]),"late reach unchanged")}
   else low+=C.length;
   loss+=D.length;
   if(C.length||D.length)rows.push([q,C.length,D.length,U1.filter(Boolean).length]);
   R=R1;E=E1;U=U1;reachable=reach;
  }
  A(initial===capt.size+dead.size+U.filter(Boolean).length,"telescoped");
  let ct=[...capt.keys()].filter(x=>twin(x)),fin=V.filter((x,i)=>E[i]);A(fin.every(twin),"last rough true");
  const surviving=ct.length,lateKilled=[...capt.keys()].filter(x=>!twin(x)&&m(x)>h+1).length,earlyKilled=[...capt.keys()].filter(x=>!twin(x)&&m(x)<=h+1).length;
  A(capt.size===surviving+lateKilled+earlyKilled,"capture outcomes");
  return {J,h,starts:S.size,initial,low,high,loss,remaining:U.filter(Boolean).length,surviving,lateKilled,earlyKilled,capturedTwins:ct,fin:fin.length,captured:[...capt],rows};
 }
 let sums=[],example=null,wheelEx=null;
 for(let [base,h] of [[100002,60],[500004,120],[1200000,240],[2400000,480]]){
  let t={base,h,windows:0,captures:0,unreachedLoss:0,finalUnreached:0,earlyKilled:0,lateKilled:0,surviving:0,highCaptures:0,allStartCaptures:0,allStartLoss:0,wheelEarlier:0,wheelChecks:0};
  for(let k=0;k<36;k++){
   let J=base+6*137*k, V=Array.from({length:h/6},(_,i)=>J+6*(i+1)), S=new Set([V[V.length-1]]);
   let a=ledger(J,h,S),b=ledger(J,h,new Set(V));t.windows++;t.captures+=a.low;t.unreachedLoss+=a.loss;t.finalUnreached+=a.remaining;t.earlyKilled+=a.earlyKilled;t.lateKilled+=a.lateKilled;t.surviving+=a.surviving;t.highCaptures+=a.high;t.allStartCaptures+=b.low+b.high;t.allStartLoss+=b.loss;
   if(!example&&a.surviving)example=a;
   for(let [x] of a.captured){
    let f0=Math.max(F(x-1,false),F(x+1,false)),f1=Math.max(F(x-1,true),F(x+1,true));A(f1<=f0,"wheel monotone");A((m(x)>f1)===twin(x),"wheel iff");t.wheelChecks++;
    let v=Math.max(h+1,f1);if(twin(x)&&v<f0){t.wheelEarlier++;if(!wheelEx)wheelEx={x,J,h,v,f0,f1,m:m(x)}}
   }
  }sums.push(t)
 }
 A(example,"positive example");
 // Exact 172-stop example, independent recursion on fixed peeled graph.
 const w=8009,J=2122908,h=6*Math.floor(4*w/6),H=24,B=17,n=h/6;
 const E=Array(n+1),trap=new Uint8Array(n+1),removed=new Uint8Array(n+1),Y=Array(n+1),T=Array(n+1),isTrue=new Uint8Array(n+1),x=i=>J+6*i;
 for(let i=1;i<=n;i++){E[i]=labels(x(i)).filter(q=>q<=w).map(q=>[q,i-d(q)/6]);if(6*i<=H||(E[i].length&&E[i][0][1]<=0))trap[i]=1}
 for(let i=1;i<=n;i++)if(!trap[i]&&E[i].length&&trap[E[i][0][1]]&&!E[i].some(([q,j])=>q<=B&&j>0&&!trap[j])&&new Set(E[i].filter(e=>e[0]<=B).map(e=>e[1])).size<=1)removed[i]=1;
 const bad=i=>i<=0||trap[i]||removed[i];
 for(let i=1;i<=n;i++){Y[i]=bad(i)?[]:[...new Set(E[i].map(e=>e[1]).filter(j=>!bad(j)))];T[i]=new Set();if(bad(i))continue;if(!Y[i].length){T[i].add(i);isTrue[i]=Number(!E[i].length)}else for(let j of Y[i])for(let t of T[j])T[i].add(t)}
 let a=(2149668-J)/6,b=(2149662-J)/6,ss=(2150328-J)/6,vv=(2149674-J)/6;
 A(E[ss].some(([q,j])=>q===653&&j===vv)&&Y[vv].includes(a)&&Y[vv].includes(b),"macro");
 A(!Y[a].some(j=>Y[b].includes(j))&&T[a].size===172&&T[b].size===172&&[...T[a]].every(j=>T[b].has(j)),"complete overlap");
 let overlap={firstA:Y[a].map(x),firstB:Y[b].map(x),stops:[...T[a]].sort((a,b)=>a-b).map(i=>[x(i),!!isTrue[i]]),true:[...T[a]].filter(i=>isTrue[i]).length};A(overlap.true===169,"stop classification");
 // Independent congruence certificate for depth 3; any depth-1/2 subtree inherits it.
 const k=8,qs=[21991,157,22447,17383,9901,15331,12757,5827,22441,6271,10177,7867,127,23227],D=Array(2*k).fill(0),pins=new Map();
 for(let i=2;i<2*k;i++){let q=qs[i-2];A(spf[q]===q&&q%6===1&&!pins.has(q),"edge prime");D[i]=D[i>>1]+d(q);pins.set(q,mod(D[i>>1]+1,q))}
 const leaves=D.slice(k),hh=247368,HH=hh/3,BB=hh/4,height=6*Math.floor(3*hh/24);
 A(new Set([...D.slice(1),...leaves.flatMap(a=>[a+6,a+12])]).size===2*k-1+2*k,"tree distinct");
 let checks=0, residues=[];
 for(let p of pr){if(p>2*hh)break;
  const roots=new Set(leaves.flatMap(a=>[-1,1,5,7,11,13].map(t=>mod(a+t,p))));
  let r;if(p===2||p===3)r=0;else if(p===5||p===11)r=mod(leaves[0]-1,p);else if(pins.has(p))r=pins.get(p);else{r=0;while(roots.has(r)&&r<p)r++}
  A(r<p,"admissibility");residues.push([p,r]);
  for(let a of leaves){let div=t=>mod(r-a-t-1,p)===0||mod(r-a-t+1,p)===0;A(div(0)===(p===5||p===11)&&!div(6)&&!div(12),"leaf exact");checks++}
  if(pins.has(p))A(r===pins.get(p),"pin");
 }
 const marks=pr.filter(p=>p>2*hh&&p<=4*hh).slice(0,2*k);A(marks.length===2*k,"marks");
 for(let i=0;i<k;i++){residues.push([marks[2*i],mod(leaves[i]+7,marks[2*i])]);residues.push([marks[2*i+1],mod(leaves[i]+11,marks[2*i+1])]);A(height-leaves[i]-12>HH&&height-leaves[i]<hh,"geometry")}
 for(let i=2;i<2*k;i++)A(qs[i-2]<=BB&&height-D[i]>HH&&height-D[i>>1]>qs[i-2]+1,"tree edge");
 A(new Set(residues.map(r=>r[0])).size===residues.length,"CRT coprime");
 // Full low-phase pattern cloned and all low-rough points killed at a late stage.
 let e=example, offsets=Array.from({length:e.h/6},(_,i)=>6*(i+1)),P=pr.filter(p=>p<=e.h+1),lowrough=offsets.filter(a=>m(e.J+a)>e.h+1),mp=pr.filter(p=>p>2*e.h).slice(0,lowrough.length);
 let Rb=0n,Mb=1n;
 function crt(p,r){let P=BigInt(p),rr=BigInt(r),t=0n;while((Rb+Mb*t-rr)%P!==0n)t++;Rb+=Mb*t;Mb*=P;A(Rb>=0n&&Rb<Mb,"CRT")}
 for(let p of P)crt(p,mod(e.J,p));
 for(let [i,a] of lowrough.entries())crt(mp[i],mod(1-a,mp[i]));
 let JJ=Rb+Mb*1000000n;
 for(let a of offsets){let z=JJ+BigInt(a);for(let p of P)A(((z*z-1n)%BigInt(p)===0n)===(((e.J+a)**2-1)%p===0),"same early graph");if(lowrough.includes(a)){let p=mp[lowrough.indexOf(a)];A((z-1n)%BigInt(p)===0n&&z-1n>BigInt(p),"late proper factor")}else A(P.some(p=>(z*z-1n)%BigInt(p)===0n&&z-1n>BigInt(p)),"low proper factor")}
 return {sums,example,wheelEx,overlap,tree:{k,depth:3,labels:qs,offsets:leaves,h:hh,H:HH,B:BB,smallPrimes:residues.length-2*k,checks,marks,certifiedArtificialLeaves:8,subtrees:[2,4]},cloned:{originalJ:e.J,h:e.h,translatedJ:JJ.toString(),modulus:Mb.toString(),lowrough,marks:mp,allVerticesNonTwin:true}};
}
console.log(JSON.stringify(audit(),null,2));
