function strengthened(){
 const A=(b,m)=>{if(!b)throw Error(m)},mod=(a,p)=>(a%p+p)%p,d=q=>q%6===1?q-1:q+1;
 const h=247368,H=h/3,B=h/4,height=6*Math.floor(3*h/24),n=h/6;
 const lim=4*h,com=new Uint8Array(lim+1),pr=[];
 for(let i=2;i<=lim;i++)if(!com[i]){pr.push(i);if(i*i<=lim)for(let j=i*i;j<=lim;j+=i)com[j]=1}
 function inv(a,p){let u=1,v=0,b=p;while(b){let t=Math.floor(a/b);[a,b]=[b,a-t*b];[u,v]=[v,u-t*v]}A(a===1,"inverse");return mod(u,p)}
 const k=8,qs=[21991,157,22447,17383,9901,15331,12757,5827,22441,6271,10177,7867,127,23227],D=Array(2*k).fill(0),pins=new Map();
 for(let i=2;i<2*k;i++){let q=qs[i-2];A(!com[q]&&q%6===1&&!pins.has(q),"edge prime");D[i]=D[i>>1]+d(q);pins.set(q,mod(D[i>>1]+1,q))}
 const leaves=D.slice(k),res=[],lab=Array.from({length:n+1},()=>[]);
 for(let p of pr){if(p>2*h)break;
  const forbidden=new Set(leaves.flatMap(a=>[-1,1,5,7,11,13].map(t=>mod(a+t,p))));
  let r;if(p===2||p===3)r=0;else if(p===5||p===11)r=mod(leaves[0]-1,p);else if(pins.has(p))r=pins.get(p);else{r=0;while(forbidden.has(r)&&r<p)r++}
  A(r<p,"residue exists");res.push([p,r]);
  for(let a of leaves){let div=t=>mod(r-a-t-1,p)===0||mod(r-a-t+1,p)===0;A(div(0)===(p===5||p===11)&&!div(6)&&!div(12),"leaf exclusion")}
  if(p>=5){let v=inv(6,p);for(let sign of [-1,1]){let i=mod((sign-r+height)*v,p)||p;for(;i<=n;i+=p)lab[i].push(p)}}
 }
 const idx=a=>(height-a)/6,markPool=pr.filter(p=>p>2*h),marks=new Map();
 let mi=0;function mark(i,sign){A(Number.isInteger(i)&&i>0&&i<=n&&!lab[i].length&&!marks.has(i),"mark a rough center");let p=markPool[mi++];A(p>2*h&&p<=4*h,"fresh mark");marks.set(i,p);res.push([p,mod(height-6*i+sign,p)])}
 for(let a of leaves){mark(idx(a+6),1);mark(idx(a+12),-1)}
 for(let i=1;i<=n;i++)if(!lab[i].length&&!marks.has(i))mark(i,1);
 const E=lab.map((ps,i)=>ps.map(q=>[q,i-d(q)/6])),trap=new Uint8Array(n+1),removed=new Uint8Array(n+1);
 for(let i=1;i<=n;i++)if(6*i<=H||!lab[i].length||E[i][0][1]<=0)trap[i]=1;
 for(let i=1;i<=n;i++)if(!trap[i]&&trap[E[i][0][1]]&&!E[i].some(([q,j])=>q<=B&&j>0&&!trap[j])&&new Set(E[i].filter(e=>e[0]<=B).map(e=>e[1])).size<=1)removed[i]=1;
 const bad=i=>i<=0||trap[i]||removed[i],Y=E.map((edges,i)=>bad(i)?[]:[...new Set(edges.map(e=>e[1]).filter(j=>!bad(j)))]);
 for(let i=2;i<2*k;i++)A(!bad(idx(D[i]))&&!bad(idx(D[i>>1]))&&Y[idx(D[i>>1])].includes(idx(D[i])),"tree edges legal after all marks");
 for(let a of leaves)A(!bad(idx(a))&&Y[idx(a)].length===0&&trap[idx(a+6)]&&trap[idx(a+12)],"designated artificial stop");
 let stack=[idx(0)],seen=new Set(),stops=new Set();
 while(stack.length){let i=stack.pop();if(seen.has(i))continue;seen.add(i);A(!bad(i),"reachable safe");if(!Y[i].length)stops.add(i);else stack.push(...Y[i])}
 for(let a of leaves)A(stops.has(idx(a)),"complete stop membership");
 A(Array.from({length:n},(_,i)=>i+1).every(i=>lab[i].length||marks.has(i)),"every physical center has a factor");
 // Materialize the entire conductor, not just a satisfiability certificate.
 let R=0n,M=1n;
 for(let [p,r] of res){let P=BigInt(p),t=mod((r-Number(R%P))*inv(Number(M%P),p),p);R+=M*BigInt(t);M*=P}
 A(R>=0n&&R<M,"CRT range");
 let s=M*M+R,w=5n*M,X=6n*(w*w/48n),J=s-BigInt(height);
 A(4n*J>=X&&3n*J<=X&&J+BigInt(h)<X&&w>BigInt(4*h)&&J>BigInt(4*h),"macroscopic geometry");
 for(let [p,r] of res)A(Number(s%BigInt(p))===r,"actual materialized origin residue");
 // Every small factor is exact by the checked complete residue table; all other centers have explicit marks.
 for(let [i,p] of marks){let x=J+6n*BigInt(i);A((x*x-1n)%BigInt(p)===0n&&x-1n>BigInt(p),"actual proper late factor")}
 // Deadline pigeonhole certificate: use only primes <= h0+1 to establish two captured rough centers.
 const J0=46344,h0=108,centers=[46350,46440],starts=centers.map(x=>x+6),W=[5,7,11,13,17,19,23],qr=new Map(W.map(p=>[p,new Set(Array.from({length:p},(_,a)=>a*a%p))]));
 function F(n){let M=Math.ceil(Math.sqrt(n));while(M%2!==((n+1)/2)%2||(M%3===0)!==(n%3===2)||W.some(p=>!qr.get(p).has(mod(M*M-n,p))))M++;return {M,F:M-Math.ceil(Math.sqrt(M*M-n))}}
 let deadlines=centers.map(x=>{A(x>J0&&x+6<=J0+h0&&starts.includes(x+6)&&!starts.includes(x)&&((x+6)**2-1)%5===0,"actual first q5 capture");A(pr.filter(p=>p<=h0+1).every(p=>(x*x-1)%p!==0),"rough through h0+1");let a=F(x-1),b=F(x+1);return {x,minus:a,plus:b,deadline:Math.max(a.F,b.F)}});
 const v=Math.max(...deadlines.map(a=>a.deadline)),budget=pr.filter(p=>p>h0+1&&p<=v);
 A(deadlines.every(a=>a.deadline>h0+1)&&budget.length===1&&centers.length>budget.length,"strict pigeonhole");
 return {tree:{h,H,B,height,physicalCenters:n,lowRoughMarked:marks.size,allModuli:res.length,lastMark:markPool[mi-1],reachableVertices:seen.size,completeStops:stops.size,trueStops:0,designatedArtificialLeaves:leaves.map(a=>height-a),completeStopOffsetsFromCut:[...stops].sort((a,b)=>a-b).map(i=>6*i),modulusBits:M.toString(2).length,sourceBits:s.toString(2).length,sourceHexSuffix:s.toString(16).slice(-32),allActualResiduesVerified:true},deadline:{J:J0,h:h0,starts,deadlines,latePrimeBudget:budget,guaranteedTwinCount:centers.length-budget.length}};
}
console.log(JSON.stringify(strengthened(),null,2));
