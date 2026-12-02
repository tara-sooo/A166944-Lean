const audit = function audit(){
 const factors=n=>{let a=[];for(let q=2;q*q<=n;q++)if(n%q===0){a.push(q);while(n%q===0)n/=q;}if(n>1)a.push(n);return a;};
 const p=x=>Math.min(factors(x-1)[0],factors(x+1)[0]);
 const d=q=>q%6===1?q-1:q+1;
 const edges=(x,w,r)=>[...new Set([...factors(x-1),...factors(x+1)])].filter(q=>q>=5&&q<=w&&q<=p(x)**r).sort((a,b)=>a-b).map(q=>({q,y:x-d(q)}));
 const assert=(v,m)=>{if(!v)throw Error(m);};
 const w=31,X=120,J=30,S=[108,114,120];
 const paths=[[108],[114,90,78,72],[120,102]];
 const crossings=[];for(let x=J+6;x<=X;x+=6)for(const e of edges(x,w,2))if(e.y<=J)crossings.push({x,...e});
 const greedy=S.map(x=>{while(x>J&&p(x)<=w)x-=d(p(x));return x;});
 assert(crossings.length===2&&new Set(crossings.map(e=>e.x)).size===1,"capacity");
 assert(new Set(greedy).size===1,"greedy");
 const vertices=paths.flat();assert(new Set(vertices).size===vertices.length,"disjoint");
 paths.forEach((path,i)=>{assert(path[0]===S[i],"start");for(let j=0;j+1<path.length;j++)assert(edges(path[j],w,2).some(e=>e.y===path[j+1]),"valid edge");assert(p(path.at(-1))>w,"terminal");});
 let sweeps=[];
 for(const w of [31,61,101,211])for(const r of [1,2,3]){
  const X=6*Math.floor(w*w/48);let cuts=0,edgeCount=0,W=0,total=0,clipped=0,good=0;
  const E=new Map();for(let x=6;x<=X;x+=6){const e=edges(x,w,r);E.set(x,e);edgeCount+=e.length;for(const a of e){assert(a.y>=0&&a.y<x&&a.y%6===0,"descent");W+=x-a.y;}}
  const lo=6*Math.ceil(X/24),hi=6*Math.floor(X/18);
  for(let J=lo;J<=hi;J+=6){cuts++;const B=new Set();let K=0;
   for(let x=J+6;x<=X;x+=6)for(const e of E.get(x))if(e.y<=J){K++;B.add(x);}
   total+=K;const B0=new Set(B);
   for(let x=J+6;x<=X;x+=6)if(!B.has(x)&&E.get(x).length&&E.get(x).every(e=>B.has(e.y)))B.add(x);
   const memo=new Map();function can(x){if(B0.has(x))return false;if(memo.has(x))return memo.get(x);const e=E.get(x);const v=!e.length||e.some(a=>a.y>J&&can(a.y));memo.set(x,v);return v;}
   for(let x=J+6;x<=X;x+=6){assert(can(x)===!B.has(x),"AND closure");if(can(x))good++;}
  }
  for(const [x,es] of E)for(const {y} of es)clipped+=Math.max(0,Math.floor((Math.min(hi,x-6)-Math.max(lo,y))/6)+1);
  assert(total===clipped,"cut incidence");
  sweeps.push({w,X,r,cuts,edgeCount,W,crossingIncidences:total,unblockedVertexCutPairs:good});
 }
 return {example:{w,X,J,S,crossings,greedy,paths,terminalPairs:paths.map(a=>[a.at(-1)-1,a.at(-1)+1]),maxFlow:3},sweeps};
};
console.log(JSON.stringify(audit(),null,2));
