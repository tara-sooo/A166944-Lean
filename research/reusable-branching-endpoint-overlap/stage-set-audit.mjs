function stageAudit(){
 const A=(b,m)=>{if(!b)throw Error(m)},d=q=>q%6===1?q-1:q+1,pr=[5,7,11,13,17,19,23],bad=(s,q)=>s%q===1||s%q===q-1;
 function run(q){
  let low=pr.filter(p=>p<q),P=6*low.reduce((a,b)=>a*b,1),n=P/6,old=Array(n);
  for(let i=0;i<n;i++){
   let x=6*i,ds=low.filter(r=>bad(x,r)).map(r=>d(r)/6);
   A(ds.every(a=>a<=i),"block");
   old[i]=ds.length?new Set(ds.flatMap(a=>[...old[i-a]])):new Set([i*6]);
  }
  function roots(x){let b=Math.floor(x/P),a=(x-b*P)/6;return [...old[a]].map(y=>y+b*P);}
  let multi=[];for(let i=0;i<n;i++)if(old[i].size>1)multi.push(i);
  let sample=multi.length<=240?multi: Array.from({length:240},(_,j)=>multi[Math.floor(j*(multi.length-1)/239)]);
  // Also test singletons, independent from selected nontrivial sets.
  sample=[...new Set([...sample,...Array.from({length:40},(_,i)=>Math.floor(i*(n-1)/39))])];
  let fullMemo=new Map();
  function full(x){
   if(fullMemo.has(x))return fullMemo.get(x);
   let qs=[...low,q].filter(r=>bad(x,r)),s=new Set();
   if(!qs.length)s.add(x);else for(let r of qs)for(let y of full(x-d(r)))s.add(y);
   fullMemo.set(x,s);return s;
  }
  let total={lifts:0,multiPhases:multi.length,testedPhases:sample.length,narrowPhases:0,narrowLifts:0,narrowCollision:0,badRoots:0,replacements:0,collisionLoss:0,grew:0,shrunk:0,unchanged:0,emptyFirstRepair:0,fullGreater:0,fullShrunk:0},growEx=null,collisionEx=null,narrowGrow=null;
  for(let i of sample){
   let base=P*q+6*i,baseE=roots(base),span=Math.max(...baseE)-Math.min(...baseE),narrow=span<q-2;
   if(narrow)total.narrowPhases++;
   let actualSum=0,expectedSum=q*baseE.length;
   for(let k=0;k<q;k++){
    let x=base+k*P,E=roots(x),good=E.filter(s=>!bad(s,q)),B=E.filter(s=>bad(s,q)),U=new Set(),rep=0,details=[];
    for(let s of B){
     let rr=roots(s-d(q)).filter(y=>!bad(y,q));rep+=rr.length;for(let y of rr)U.add(y);details.push({s,repair:rr});
    }
    let newOnly=[...U].filter(y=>!good.includes(y)),F=new Set([...good,...U]),actual=full(x),loss=rep-newOnly.length;
    A(F.size===E.length-B.length+newOnly.length&&[...F].every(y=>actual.has(y)),"rank and actual subset");
    if(narrow){A(B.length<=1&&loss===0,"narrow no collision");if(B.length)expectedSum+=rep-1;total.narrowLifts++;total.narrowCollision+=loss;}
    actualSum+=F.size;
    total.lifts++;total.badRoots+=B.length;total.replacements+=rep;total.collisionLoss+=loss;
    if(F.size>E.length)total.grew++;else if(F.size<E.length)total.shrunk++;else total.unchanged++;
    if(!F.size)total.emptyFirstRepair++;
    if(actual.size>F.size)total.fullGreater++;
    if(actual.size<E.length)total.fullShrunk++;
    let ex={x,E,B,good,repairs:details,firstRepairSet:[...F],fullSet:[...actual],span,loss};
    if(!growEx&&F.size>E.length&&E.length>1)growEx=ex;
    if(!collisionEx&&loss)collisionEx=ex;
    if(!narrowGrow&&narrow&&F.size>E.length&&E.length>1)narrowGrow=ex;
   }
   if(narrow)A(actualSum===expectedSum,"exact lift total");
  }
  return {q,P,total,growEx,collisionEx,narrowGrow};
 }
 return [13,17,19].map(run);
}
console.log(JSON.stringify(stageAudit(),null,2));
