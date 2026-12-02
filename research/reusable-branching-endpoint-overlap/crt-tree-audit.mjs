function finiteTree(){
 const A=(ok,msg)=>{if(!ok)throw Error(msg)},mod=(a,p)=>(a%p+p)%p;
 let state=1839201;const rnd=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 function primes(n){const a=new Uint8Array(n+1);let p=[];for(let i=2;i<=n;i++)if(!a[i]){p.push(i);for(let j=i*i;j<=n;j+=i)a[j]=1;}return p;}
 function run(k,lim,M0){
  let pp=primes(lim),pool=pp.filter(q=>q>=23&&q%6===1),classes=new Map();
  for(let q of pool){let b=q%M0;if(!classes.has(b))classes.set(b,[]);classes.get(b).push(q);}
  const get=(a,used)=>{if(!a||!a.length)return null;for(let j=0;j<15;j++){let q=a[Math.floor(rnd()*a.length)];if(!used.has(q))return q;}return a.find(q=>!used.has(q))||null};
  for(let attempt=1;attempt<=40000;attempt++){
   let D=Array(2*k).fill(0),Q=Array(2*k).fill(0),used=new Set(),pins=new Map(),ok=true;
   for(let i=2;i<k;i++){let q=get(pool,used);Q[i]=q;D[i]=D[i>>1]+q-1;used.add(q);pins.set(q,mod(D[i>>1]+1,q));}
   let target=6*Math.floor(rnd()*M0/6);
   for(let i=k;i<2*k;i++){let q=get(classes.get(mod(target-D[i>>1]+1,M0)),used);if(!q){ok=false;break;}Q[i]=q;D[i]=D[i>>1]+q-1;used.add(q);pins.set(q,mod(D[i>>1]+1,q));}
   if(!ok)continue;
   let leaves=D.slice(k),roots=leaves.flatMap(a=>[a-1,a+1,a+5,a+7,a+11,a+13]);
   if(new Set(D.slice(1)).size!==2*k-1||new Set(roots).size!==6*k)continue;
   function residue(p){
    if(p===2||p===3)return 0;
    if(p===5||p===11){let r=mod(leaves[0]-1,p);return leaves.every(a=>mod(r-a,p)===p-1&&[5,7,11,13].every(t=>mod(r-a-t,p)!==0))?r:null;}
    let forbidden=new Set(roots.map(a=>mod(a,p)));
    if(pins.has(p)){let r=pins.get(p);return forbidden.has(r)?null:r;}
    for(let r=0;r<=6*k&&r<p;r++)if(!forbidden.has(r))return r;return null;
   }
   if([...new Set([...pp.filter(p=>p<=6*k+17),...used])].some(p=>residue(p)===null))continue;
   let h=6*Math.ceil((4*Math.max(...D)+120)/6),H=Math.floor(h/3),B=Math.floor(h/4),height=6*Math.floor(3*h/24),all=primes(4*h+1000),small=all.filter(p=>p<=2*h),marks=all.filter(p=>p>2*h).slice(0,2*k);
   A(marks.length===2*k,"marks");
   let checks=0,logM=0,table=[];
   for(let p of small){
    let s=residue(p);A(s!==null,"all CRT residues");logM+=Math.log(p);
    for(let D0 of leaves){
     let div=t=>mod(s-D0-t-1,p)===0||mod(s-D0-t+1,p)===0;
     A(div(0)===(p===5||p===11)&&!div(6)&&!div(12),"exact small factor conditions");checks++;
    }
    if(pins.has(p))A(s===pins.get(p),"actual edge pin");
    if(p<100)table.push([p,s]);
   }
   for(let [j,p] of marks.entries())logM+=Math.log(p);
   for(let i=2;i<2*k;i++)A(Q[i]<=B&&height-D[i]>H&&height-D[i>>1]>Q[i]+1,"internal edge geometry");
   for(let a of leaves)A(height-a-12>H&&height-a<h,"leaf/seed geometry");
   // Actual positive integer exists by CRT, with X chosen larger than exp(2 logM).
   // The source is not numerically materialized: all residues and inequalities checked.
   return {k,depth:Math.log2(k),attempt,labels:Q.slice(2),offsets:D.slice(1),leafOffsets:leaves,h,H,B,marks,smallPrimes:small.length,checks,logM,smallResidues:table,certifiedFullArtificialStops:k};
  }
  return {k,failed:true,tries:40000};
 }
 return [run(2,1000,330),run(4,6000,330),run(8,24000,2310)];
}
console.log(JSON.stringify(finiteTree(),null,2));
