function globalAudit(){
 const A=(b,m)=>{if(!b)throw Error(m)},d=q=>q%6===1?q-1:q+1;
 function run(w){
  const X=6*Math.floor(w*w/48),N=X/6,L=Math.log(X),s0=Math.pow(L,3/5),Q=w*Math.exp(-s0),spf=new Int32Array(X+2);
  for(let i=2;i<spf.length;i++)if(!spf[i]){spf[i]=i;for(let j=i*i;j<spf.length;j+=i)if(!spf[j])spf[j]=i;}
  const H=24,B=17,h=6*Math.floor(4*w/6),n=h/6;
  function labs(x){let a=[];for(let z of [x-1,x+1])while(z>1){let q=spf[z];if(q<=w)a.push(q);while(z%q===0)z/=q;}return a.sort((a,b)=>a-b);}
  let total={cuts:0,old:0,removed:0,oldMulti:0,new:0,near:0,chain:0,critical:0,noncritical:0,criticalBothLarge:0,multi:0,actualBefore:0,actualAfter:0,starts:0,beforeReachTrue:0,afterReachTrue:0},maxProd=0,criticalExample=null,noncriticalExample=null,largestUnion=null,worse=null;
  const lo=Math.ceil(N/4),hi=Math.floor(N/3);
  for(let k=0;k<64;k++){
   let J=6*(lo+Math.floor((hi-lo)*k/63));if(J+h>X)continue;
   let trap=new Uint8Array(n+1),removed=new Uint8Array(n+1),old=new Uint8Array(n+1),gnew=new Uint8Array(n+1),E=Array(n+1),deg=new Int32Array(n+1);
   for(let i=1;i<=n;i++){let x=J+6*i;E[i]=labs(x).map(q=>[q,i-d(q)/6]);deg[i]=new Set(E[i].filter(a=>a[0]<=B).map(a=>a[1])).size;if(6*i<=H||E[i].length&&E[i][0][1]<=0)trap[i]=1;}
   for(let i=1;i<=n;i++)if(!trap[i]&&E[i].length&&trap[E[i][0][1]]&&!E[i].some(a=>a[0]<=B&&a[1]>0&&!trap[a[1]])){old[i]=1;total.old++;if(deg[i]<=1){removed[i]=1;total.removed++;}else total.oldMulti++;}
   const bad=i=>i<=0||trap[i]||removed[i];
   for(let i=1;i<=n;i++){
    if(bad(i)||!E[i].length||old[i])continue;
    let [q,y]=E[i][0];if(!bad(y)||E[i].some(a=>a[0]<=B&&!bad(a[1])))continue;
    gnew[i]=1;total.new++;A(6*i<=H+3*w+4,"global support");
    if(6*i<=H+B+2||6*y<=H||removed[y]&&6*E[y][0][1]<=H){total.near++;continue;}
    if(deg[i]<=1){
     A(removed[y],"single chain");let [r,z]=E[y][0];
     A(q!==r&&z>0&&z<y&&y<i&&trap[z]&&6*z>H,"distinct CRT chain");total.chain++;
     let s=Math.log(w/q)+Math.log(w/r),prod=q*r;maxProd=Math.max(maxProd,prod);
     let e={J,v:J+6*i,g:J+6*y,x:J+6*z,q,r,prod,s,s0,Q};
     if(s<=s0){total.critical++;A(q>=Q-1e-9&&r>=Q-1e-9,"critical band");if(q>B&&r>B)total.criticalBothLarge++;if(!criticalExample)criticalExample=e;}
     else{total.noncritical++;A(X/prod>=Math.exp(s)*X/(w*w)*(1-1e-12),"CRT room");if(!noncriticalExample)noncriticalExample=e;}
    }else{
     let ss=[...new Set(E[i].filter(a=>a[0]<=B).map(a=>a[1]))];
     A(ss.every(y=>bad(y)&&y>0&&6*y>H&&(trap[y]||removed[y]&&deg[y]<=1)),"rough target set");total.multi++;
    }
   }
   let stop=[[],[]],good=[new Uint8Array(n+1),new Uint8Array(n+1)],S=[];
   for(let i=Math.ceil(3*w/6);i<=n;i++)if((J+6*i)%30===0&&!bad(i))S.push(i);
   total.starts+=S.length;
   for(let k0=0;k0<2;k0++){
    let off=i=>i<=0||trap[i]||k0===1&&removed[i],nGate=0;
    for(let i=1;i<=n;i++){
     if(off(i))continue;
     const ys=E[i].filter(a=>!off(a[1]));
     if(!ys.length){if(E[i].length){nGate++;A(k0===0?old[i]:old[i]&&!removed[i]||gnew[i],"actual gate envelope");}else good[k0][i]=1;}
     else good[k0][i]=ys.some(a=>good[k0][a[1]])?1:0;
    }
    stop[k0]=nGate;
   }
   total.actualBefore+=stop[0];total.actualAfter+=stop[1];total.beforeReachTrue+=S.filter(i=>good[0][i]).length;total.afterReachTrue+=S.filter(i=>good[1][i]).length;
   if(!worse&&stop[1]>stop[0])worse={J,old:stop[0],new:stop[1]};
   if(S.length&&k%16===0){
    let x=S.at(-1),reach=new Uint8Array(n+1),ends=[],stack=[x];
    while(stack.length){let i=stack.pop();if(reach[i])continue;reach[i]=1;let ys=E[i].filter(a=>!bad(a[1]));if(!ys.length)ends.push({x:J+6*i,true:!E[i].length});else ys.forEach(a=>stack.push(a[1]));}
    let a={J,start:J+6*x,total:ends.length,gateCount:stop[1],true:ends.filter(e=>e.true).length};A((a.true>0)===!!good[1][x],"endpoint/Boolean");if(!largestUnion||a.total>largestUnion.total)largestUnion=a;
   }
   total.cuts++;
  }
  A(total.new===total.near+total.chain+total.multi&&total.chain===total.critical+total.noncritical,"global witness classes");
  return {w,X,H,B,h,s0,Q,total,maxProd,criticalExample,noncriticalExample,worse,largestUnion};
 }
 return [401,1009,2003,4001,8009].map(run);
}
console.log(JSON.stringify(globalAudit(),null,2));
