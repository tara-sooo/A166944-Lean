function hybridAudit(){
 const A=(x,m)=>{if(!x)throw Error(m)},d=q=>q%6===1?q-1:q+1;
 function run(w,J,H,B,R){
  const X=6*Math.floor(w*w/48),N=X/6,spf=new Int32Array(X+2);
  for(let i=2;i<spf.length;i++)if(!spf[i]){spf[i]=i;for(let j=i*i;j<spf.length;j+=i)if(!spf[j])spf[j]=i;}
  const n=Math.floor((J+4*w)/6)-J/6,j0=J/6,E=Array.from({length:n+1},()=>[]),p=new Int32Array(n+1);
  let Wbase=0;
  for(let i=1;i<=n;i++){let x=J+6*i;p[i]=Math.min(spf[x-1],spf[x+1]);for(let a of [x-1,x+1])while(a>1){let q=spf[a];if(q<=w){E[i].push([q,i-d(q)/6]);if(q<=p[i]*p[i])Wbase+=d(q);}while(a%q===0)a/=q;}E[i].sort((a,b)=>a[0]-b[0]);}
  let trap=new Uint8Array(n+1),forced=0;
  for(let i=1;i<=n;i++)if(6*i<=H)trap[i]=1;
  for(let i=1;i<=n;i++)if(E[i].length&&E[i][0][1]<=0){forced++;if(6*i>H)for(let j=Math.max(1,i-Math.floor(R/6));j<=Math.min(n,i+Math.floor(R/6));j++)trap[j]=1;}
  let C=[],small=0,hybrid=0,free=0,extra=0,extraCount=0,entry=0,newOnly=0,ex=null;
  for(let i=1;i<=n;i++){
   if(trap[i]||!E[i].length){C[i]=[];continue;}
   A(E[i][0][1]>0,"fallback");let safe=E[i].filter(e=>e[1]>0&&!trap[e[1]]),base=safe.filter(e=>e[0]<=p[i]*p[i]),add=[];
   if(trap[E[i][0][1]]){entry++;add=safe.filter(e=>e[0]<=B);if(!add.length)small++;if(!base.length&&add.length){newOnly++;if(!ex)ex={x:J+6*i,q:p[i],target:J+6*E[i][0][1],added:add.map(e=>[e[0],J+6*e[1]])};}}
   for(let [q] of add)if(q>p[i]*p[i]){extra+=d(q);extraCount++;}
   C[i]=[...new Set([...base,...add].map(e=>e[1]))];
   if(!C[i].length)hybrid++;
   if(!safe.length)free++;
  }
  A(free<=hybrid&&hybrid<=small,"gate inclusions");
  let sumPrime=0;for(let q=5;q<=B;q++)if(spf[q]===q)sumPrime+=d(q);A(extra<=entry*sumPrime,"length");
  let good=new Uint8Array(n+1);for(let i=1;i<=n;i++)if(!trap[i])good[i]=!E[i].length||C[i].some(j=>good[j])?1:0;
  let S=[];for(let i=Math.ceil(3*w/6);i<=n;i++)if((i+j0)%5===0)S.push(i);
  return {w,J,H,B,R,forced,entry,smallGates:small,hybridGates:hybrid,freeGates:free,additionalLength:extra,additionalEdges:extraCount,baseLocalLength:Wbase,strictNewBypasses:newOnly,example:ex,sample:S.length,trueReachable:S.filter(i=>good[i]).length};
 }
 let result=[];
 for(let [w,J] of [[101,342],[401,5466],[1009,32772],[2003,144954],[4001,562572]]){
  let H=6*Math.max(2,Math.floor(Math.sqrt(w)/6)),B=Math.max(5,Math.floor(H/2));
  result.push(run(w,J,H,B,0),run(w,J,0,Math.floor(w/8),0),run(w,J,H,B,6));
 }
 return result;
}
console.log(JSON.stringify(hybridAudit(),null,2));
