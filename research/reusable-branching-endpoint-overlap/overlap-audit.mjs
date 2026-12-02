function audit(){
 const A=(ok,msg)=>{if(!ok)throw Error(msg)},d=q=>q%6===1?q-1:q+1,mod=(a,b)=>(a%b+b)%b;
 function run(w){
  const X=6*Math.floor(w*w/48),N=X/6,spf=new Int32Array(X+2);
  for(let i=2;i<spf.length;i++)if(!spf[i]){spf[i]=i;for(let j=i*i;j<spf.length;j+=i)if(!spf[j])spf[j]=i;}
  const p=x=>Math.min(spf[x-1],spf[x+1]);
  function labels(x){let a=[];for(let z of [x-1,x+1])while(z>1){let q=spf[z];if(q<=w)a.push(q);while(z%q===0)z/=q;}return a.sort((a,b)=>a-b);}
  const H=24,B=17,z=11,h=6*Math.floor(4*w/6),n=h/6;
  const total={cuts:0,macroPairs:0,nonterminalPairs:0,immediateDisjoint:0,completeEqual:0,completeEqualDisjoint:0,disjointStopSets:0,oneSubsetOther:0,overlapPairs:0,unionStops:0,intersectionStops:0,trueBoth:0,onlyArtificialBoth:0,stage2Origins:0,stage2Paths:0,stage2Distinct:0,stage2Collision:0,sameOriginMany:0};
  let equalEx=null,equalArtificial=null,mergeEx=null,stageEx=null,maxPair=null;
  const lo=Math.ceil(N/4),hi=Math.floor(N/3);
  const cuts=80;
  for(let k=0;k<cuts;k++){
   let J=6*(lo+Math.floor((hi-lo)*k/(cuts-1)));if(J+h>X)continue;total.cuts++;
   const E=Array(n+1),trap=new Uint8Array(n+1),removed=new Uint8Array(n+1),old=new Uint8Array(n+1),ps=new Int32Array(n+1),idx=i=>J+6*i;
   for(let i=1;i<=n;i++){let x=idx(i);ps[i]=p(x);E[i]=labels(x).map(q=>[q,i-d(q)/6]);if(6*i<=H||E[i].length&&E[i][0][1]<=0)trap[i]=1;}
   for(let i=1;i<=n;i++)if(!trap[i]&&E[i].length&&trap[E[i][0][1]]&&!E[i].some(([q,j])=>q<=B&&j>0&&!trap[j])){old[i]=1;if(new Set(E[i].filter(e=>e[0]<=B).map(e=>e[1])).size<=1)removed[i]=1;}
   const bad=i=>i<=0||trap[i]||removed[i],Y=Array(n+1),T=Array(n+1),terminal=new Uint8Array(n+1),gate=new Uint8Array(n+1);
   for(let i=1;i<=n;i++){
    if(bad(i)){Y[i]=[];T[i]=new Set();continue;}
    Y[i]=[...new Set(E[i].map(a=>a[1]).filter(j=>!bad(j)))];
    if(!Y[i].length){T[i]=new Set([i]);if(!E[i].length)terminal[i]=1;else gate[i]=1;}
    else{T[i]=new Set();for(let j of Y[i])for(let t of T[j])T[i].add(t);}
   }
   function macro(i,min,max){
    let a=[];if(bad(i)||ps[i]<=z)return a;
    const x=idx(i);if(!((x%5===2&&x%11===9)||(x%5===3&&x%11===4)))return a;
    for(let [q,v] of E[i]){
     if(q<min||q>max||q%6!==5||bad(v)||bad(v-1)||bad(v-2))continue;
     if(idx(v)%5!==4||idx(v)%11!==10||ps[v-1]<=z||ps[v-2]<=z)continue;
     A(E[v].some(e=>e[0]===5&&e[1]===v-1)&&E[v].some(e=>e[0]===11&&e[1]===v-2),"gadget edges");
     A(idx(v-1)%5===3&&idx(v-1)%11===4&&idx(v-2)%5===2&&idx(v-2)%11===9,"return phases");
     a.push({q,v,a:v-1,b:v-2});
    }
    return a;
   }
   for(let i=1;i<=n;i++){
    let m=macro(i,13,w);
    if(m.length>1)total.sameOriginMany++;
    A(new Set(m.flatMap(e=>[e.a,e.b])).size===2*m.length,"same source distinct endpoints");
    for(let g of m){
     total.macroPairs++;let a=g.a,b=g.b,ta=T[a],tb=T[b],both=[...ta].filter(t=>tb.has(t)),union=new Set([...ta,...tb]),direct=Y[a].filter(j=>Y[b].includes(j));
     A(!E[a].some(([q])=>E[b].some(([r])=>r===q)),"adjacent rough prime sets disjoint");
     total.unionStops+=union.size;total.intersectionStops+=both.length;
     if(both.length)total.overlapPairs++;else total.disjointStopSets++;
     if(both.length===Math.min(ta.size,tb.size))total.oneSubsetOther++;
     if(Y[a].length&&Y[b].length){
      total.nonterminalPairs++;if(!direct.length)total.immediateDisjoint++;
      if(!direct.length&&both.length===ta.size&&both.length===tb.size)total.completeEqualDisjoint++;
     }
     if(both.length===ta.size&&both.length===tb.size)total.completeEqual++;
     const taTrue=[...ta].some(t=>terminal[t]),tbTrue=[...tb].some(t=>terminal[t]);
     if(taTrue&&tbTrue)total.trueBoth++;if(!taTrue&&!tbTrue)total.onlyArtificialBoth++;
     let ex={J,s:idx(i),q:g.q,v:idx(g.v),a:idx(a),b:idx(b),pa:ps[a],pb:ps[b],firstA:Y[a].map(idx),firstB:Y[b].map(idx),stopA:[...ta].map(t=>({x:idx(t),true:!!terminal[t]})),stopB:[...tb].map(t=>({x:idx(t),true:!!terminal[t]})),intersection:both.length,union:union.size};
     if(!equalEx&&Y[a].length&&Y[b].length&&!direct.length&&both.length===ta.size&&both.length===tb.size)equalEx=ex;
     if(!equalArtificial&&!taTrue&&!tbTrue&&both.length&&Y[a].length&&Y[b].length&&!direct.length)equalArtificial=ex;
     if(!mergeEx&&direct.length)mergeEx=ex;
     if(!maxPair||union.size>maxPair.union)maxPair={J,s:idx(i),q:g.q,a:idx(a),b:idx(b),aCount:ta.size,bCount:tb.size,intersection:both.length,union:union.size};
    }
    // Practical two-stage ascending band check. Same-stage word counts vs distinct endpoints.
    const leaves=[];for(let a of macro(i,13,97))for(let j of [a.a,a.b])for(let b of macro(j,101,w))for(let t of [b.a,b.b])leaves.push({q1:a.q,mid:j,q2:b.q,t});
    if(leaves.length){let distinct=new Set(leaves.map(x=>x.t));total.stage2Origins++;total.stage2Paths+=leaves.length;total.stage2Distinct+=distinct.size;total.stage2Collision+=leaves.length-distinct.size;
     if(!stageEx||distinct.size>stageEx.distinct)stageEx={J,s:idx(i),words:leaves.map(e=>({q1:e.q1,mid:idx(e.mid),q2:e.q2,end:idx(e.t)})),distinct:distinct.size};
    }
   }
  }
  return {w,X,z,H,B,h,total,equalEx,equalArtificial,mergeEx,stageEx,maxPair};
 }
 return [1009,2003,4001,8009].map(run);
}
console.log(JSON.stringify(audit(),null,2));
