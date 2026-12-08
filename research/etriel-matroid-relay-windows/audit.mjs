// Independent exact finite diagnostics; Node.js, no dependencies.
function audit(){
  const check=(p,msg)=>{if(!p)throw Error(msg)};
  function graph(w){
    const X=6*Math.floor(w*w/48), N=X/6, sp=new Int32Array(X+2);
    for(let i=0;i<sp.length;i++)sp[i]=i;
    for(let i=2;i*i<=X+1;i++)if(sp[i]===i)for(let j=i*i;j<=X+1;j+=i)if(sp[j]===j)sp[j]=i;
    const p=x=>Math.min(sp[x-1],sp[x+1]);
    function labels(x){
      if(x===0)return [];
      const m=p(x), out=[];
      for(let n of [x-1,x+1])while(n>1){
        const q=sp[n];if(q>=5&&q<=w&&q<=m*m)out.push([q,x-q+(q%6===1?1:-1)]);
        while(n%q===0)n/=q;
      }
      return out.sort((a,b)=>a[0]-b[0]);
    }
    return {w,X,N,p,labels};
  }
  function arithmeticPairCounterexample(){
    const g=graph(1009),J=31812;
    const out=x=>{let a=g.labels(x).map(t=>t[1]);return a.some(y=>y<=J)?[]:[...new Set(a)].sort((a,b)=>a-b)};
    const memo=new Map();
    function stops(x){if(memo.has(x))return memo.get(x);let a=out(x);let s=a.length?new Set(a.flatMap(y=>[...stops(y)])):new Set([x]);memo.set(x,s);return s}
    function flow(starts){
      const seen=new Set(starts),q=[...starts];for(let k=0;k<q.length;k++)for(let y of out(q[k]))if(!seen.has(y)){seen.add(y);q.push(y)}
      const src=-1,sink=-2,adj=new Map(),cap=new Map();
      const key=(a,b)=>`${a},${b}`;
      function edge(a,b,c){if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a);cap.set(key(a,b),c);cap.set(key(b,a),0)}
      for(let x of seen){edge(2*x,2*x+1,1);for(let y of out(x))edge(2*x+1,2*y,starts.length);if(!out(x).length)edge(2*x+1,sink,1)}
      for(let x of starts)edge(src,2*x,1);
      let f=0;
      while(true){const pa=new Map([[src,null]]),queue=[src];for(let i=0;i<queue.length&&!pa.has(sink);i++)for(let b of adj.get(queue[i])||[])if(!pa.has(b)&&cap.get(key(queue[i],b))>0){pa.set(b,queue[i]);queue.push(b)}
        if(!pa.has(sink))return f;
        for(let b=sink;b!==src;){let a=pa.get(b);cap.set(key(a,b),cap.get(key(a,b))-1);cap.set(key(b,a),cap.get(key(b,a))+1);b=a}f++;
      }
    }
    const origins=[31914,31854,31932],pairs=origins.map(out);
    check(pairs.every(a=>a.length===2)&&new Set(pairs.flat()).size===6,"disjoint child pairs");
    const rankSingles=pairs.map(flow),rankPairs=[[0,1],[0,2],[1,2]].map(([a,b])=>flow([...pairs[a],...pairs[b]]));
    check(rankSingles.every(x=>x===2)&&rankPairs.join(",")==="3,3,4","exchange counterexample");
    return {w:g.w,X:g.X,J,origins:origins.map((x,i)=>({x,labels:g.labels(x),children:pairs[i].map(y=>({y,stops:[...stops(y)].sort((a,b)=>a-b)}))})),rankSingles,rankPairs};
  }
  function windows(w,Q=121,Z=127,A=[127,251],B=[257,509]){
    const g=graph(w),owner=new Int32Array(g.N+1);
    let lowChecks=0;
    for(let x=6;x<=g.X;x+=6)for(const [q,y] of g.labels(x)){
      check(y>=0&&y<x&&y%6===0,"edge validity");
      if(q<=5){check(Math.floor(x/30)===Math.floor(y/30),"low barrier");lowChecks++}
      if(q>=Q){let a=owner[y/6];owner[y/6]=a===0||a===x?x:-1}
    }
    let candidates=[];
    for(let x=6*Math.ceil(g.X/24);x<=3*g.X/4;x+=6){
      if(g.p(x)<Z)continue;
      let L=g.labels(x),a=L.find(([q])=>A[0]<=q&&q<=A[1]&&(x-1)%q===0),b=L.find(([q])=>B[0]<=q&&q<=B[1]&&(x+1)%q===0);
      if(a&&b&&a[1]!==b[1])candidates.push({x,L,a,b});
    }
    let controls=[];
    for(let R of [6,12,30]){
      let forwardGood=0,privateGood=0,checkedVertices=0,windowList=[],example=null;
      for(let {x,L,a,b} of candidates){
        if(!L.every(([q,y])=>{for(let v=y-R;v<=y;v+=6)if(v<=0||g.p(v)**2>=Q)return false;return true}))continue;
        forwardGood++;
        if(![a,b].every(([q,y])=>{for(let v=y-2*R;v<=y+2*R;v+=6){if(v<=0||v>g.X)return false;let o=owner[v/6];if(o!==0&&o!==x)return false}return true}))continue;
        if(Math.abs(a[1]-b[1])<=2*R)continue;
        privateGood++;
        for(let [q,y] of [a,b]){
          windowList.push([y-R,y,x]);
          for(let v=y-R;v<=y;v+=6){let l=g.labels(v);check(l.length>0&&l.every(([r])=>r<Q),"no terminal or high source");checkedVertices++}
          // Any route made only of q<=5 must stop in the same 30-block.
          if(R>=30)check(Math.floor(y/30)*30>=y-R,"growing-window low obstruction");
        }
        if(!example)example={x,labels:L,marks:[a,b]};
      }
      windowList.sort((a,b)=>a[0]-b[0]);
      for(let i=1;i<windowList.length;i++)check(windowList[i-1][1]<windowList[i][0],"private windows disjoint");
      controls.push({R,candidates:candidates.length,forwardGood,privateGood,checkedVertices,example});
    }
    return {w,X:g.X,Q,Z,A,B,lowChecks,controls};
  }
  function compression(){
    let seed=83123;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
    const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s};
    function rank(mask,vs){let a=[0,0,0,0,0],r=0;for(let i=0;i<vs.length;i++)if(mask&(1<<i)){let v=vs[i];for(let j=4;j>=0;j--)if(v&(1<<j)){if(a[j])v^=a[j];else{a[j]=v;r++;break}}}return r}
    let maxChecks=0,transversals=0,keptOld=0,maxDefPositive=0;
    for(let trial=0;trial<300;trial++){
      let vs=Array.from({length:9},()=>1+rand(31)),old=[],basis=0;
      for(let i=0;i<9;i++)if(rank(basis|(1<<i),vs)>rank(basis,vs))basis|=1<<i;
      let avail=[...Array(9).keys()].filter(i=>basis&(1<<i));
      if(avail.length>=2){let n=2+rand(Math.min(2,avail.length-1));let b=0;for(let j=0;j<n;j++)b|=1<<avail.shift();old.push(b)}
      if(avail.length>=2&&rand(2)){old.push((1<<avail.shift())|(1<<avail.shift()))}
      const demands=Array.from({length:1+rand(3)},()=>({mask:rand(1<<9),k:1+rand(3)}));
      let items=[];for(let i=0;i<demands.length;i++)for(let j=0;j<demands[i].k;j++)items.push({mask:demands[i].mask,new:i});
      let D=items.length;for(let i=0;i<old.length;i++)items.push({mask:old[i],old:i});
      let def=-1,J=0;
      const union=S=>items.reduce((m,a,i)=>S&(1<<i)?m|a.mask:m,0);
      for(let S=0;S<1<<items.length;S++){let d=pop(S)-rank(union(S),vs);if(d>def){def=d;J=S}else if(d===def)J|=S;maxChecks++}
      if(def>0)maxDefPositive++;
      let X=union(J),rx=rank(X,vs);
      check(pop(J)-rx===def,"maximizer union");
      let K=0,O=0,oldMask=0,wide=[];
      for(let i=0;i<demands.length;i++){let c=items.filter((a,j)=>a.new===i&&(J&(1<<j))).length;check(c===0||c===demands[i].k,"whole copy group");K+=c}
      for(let i=0;i<items.length;i++)if(J&(1<<i)){if(items[i].old!==undefined){O++;oldMask|=items[i].mask}}else wide.push(items[i]);
      check(rx<=K+O&&pop(oldMask)-O<=K,"defect budget");
      function dfs(i,chosen){if(i===wide.length)return chosen;for(let j=0;j<9;j++)if((wide[i].mask&(1<<j))&&!(chosen&(1<<j))&&rank(X|chosen|(1<<j),vs)===rx+i+1){let r=dfs(i+1,chosen|(1<<j));if(r!==null)return r}return null}
      let sol=dfs(0,0);check(sol!==null,"Rado transversal");
      check(rank(oldMask|sol,vs)===pop(oldMask|sol),"independence of retained old and chosen reps");
      check(rx+D-K<=2*D,"compressed rank bound");
      transversals++;keptOld+=O;
    }
    return {trials:300,maximizerSubsets:maxChecks,transversals,keptOld,maxDefPositive};
  }
  function batchAudit(graph,check){
  const g=graph(1009),P=30030,a=66;
  function roots(x){
    const memo=new Map();
    function visit(y){if(memo.has(y))return memo.get(y);let d=g.labels(y).filter(([q])=>q<=13).map(t=>t[1]);let s=d.length?new Set(d.flatMap(t=>[...visit(t)])):new Set([y]);memo.set(y,s);return s}
    return [...visit(x)].sort((u,v)=>u-v);
  }
  const actualD=[...roots(a)].map(y=>a-y).sort((u,v)=>u-v);
  check(actualD.join(",")==="6,24","old roots");
  for(let k=0;k<=4;k++)check(roots(a+k*P).map(y=>y-k*P).join(",")==="42,60","old phase translation");
  const choose=(n,k)=>{let c=1;for(let j=0;j<k;j++)c=c*(n-j)/(j+1);return c};
  let rows=[];
  for(let [D,qs] of [[actualD,[23]],[actualD,[23,29]],[actualD,[23,29,31]],[[0,6,12,18],[23,29,31]]]){
    let n=D.length,m=qs.length,Q=qs.reduce((t,q)=>t*q,1),hist=Array(n+1).fill(0);
    const count=k=>D.filter(d=>qs.every(q=>{let v=(a+k*P-d)%q;return v!==1&&v!==q-1})).length;
    check(qs.every(q=>q>Math.max(...D)-Math.min(...D)+2&&P%q!==0),"separation");
    for(let k=0;k<Q;k++){let s=count(k);check(s>=n-m,"deterministic survival");hist[s]++}
    let moments=[];
    for(let j=0;j<=n;j++){
      let got=hist.reduce((t,c,i)=>t+(i>=j?c*choose(i,j):0),0),want=choose(n,j)*qs.reduce((t,q)=>t*(q-2*j),1);
      check(got===want,"factorial moment");moments.push(got);
      for(let start of [0,7,100]){let H=123,actual=0;for(let k=start;k<start+H;k++){let s=count(k);if(s>=j)actual+=choose(s,j)}
        let expected=H*want/Q;check(Math.abs(actual-expected)<=choose(n,j)*(1+2*j)**m+1e-9,"short interval error");
      }
    }
    rows.push({D,qs,Q,hist,moments,extinction:hist[0]});
  }
  return {P,a,actualD,translatedPhases:5,rows};
}
  return {batch:batchAudit(graph,check),pairExchange:arithmeticPairCounterexample(),windows:[windows(2003),windows(4001),windows(4001,401,409,[409,797],[809,1301])],compression:compression()};
}
console.log(JSON.stringify(audit(),null,2));
