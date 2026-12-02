function stageAudit(){
 const A=(ok,msg)=>{if(!ok)throw Error(msg)},d=q=>q%6===1?q-1:q+1,pr=[5,7,11,13,17,19];
 let out=[];
 for(let q of pr.slice(1)){
  let low=pr.filter(r=>r<q),P=6*low.reduce((a,b)=>a*b,1),n=P/6,full=(1<<q)-1,mask=new Int32Array(n),g=new Int32Array(n),minD=new Int32Array(n*q);minD.fill(1e9);
  function labels(x){return low.filter(r=>x%r===1||x%r===r-1);}
  function rot(b,k){k%=q;return ((b<<k)|(b>>>(q-k)))&full;}
  let roots=[];
  for(let i=0;i<n;i++){
   let x=6*i,a=labels(x);
   if(!a.length){mask[i]=1;minD[i*q]=0;roots.push(i);}
   else{
    for(let r of a){let dd=d(r),j=i-dd/6;A(j>=0,"block");mask[i]|=rot(mask[j],dd%q);for(let k=0;k<q;k++){let t=minD[j*q+k];if(t<1e9){let k2=(k+dd)%q,idx=i*q+k2;minD[idx]=Math.min(minD[idx],t+dd);}}}
    g[i]=d(a[0])+g[i-d(a[0])/6];
   }
   for(let k=0;k<q;k++)A(!!(mask[i]&(1<<k))===(minD[i*q+k]<1e9),"mask");
  }
  let f=[0,0,0],greedyRepeat=0,choiceRepeat=0,shortBoth=0,greedyLong=0,safeLong=0,example=null,exact=0,maxSafeShift=0;
  // Independent actual low repair with full P*q period; no mask/translation used.
  let good=new Uint8Array(n*q),greedyGood=new Uint8Array(n*q);
  for(let i=0;i<n*q;i++){let x=6*i,a=labels(x);if(!a.length){let ok=x%q!==1&&x%q!==q-1;good[i]=greedyGood[i]=ok?1:0;}
   else{good[i]=a.some(r=>good[i-d(r)/6])?1:0;greedyGood[i]=greedyGood[i-d(a[0])/6];}}
  for(let s of roots){
   let dd=d(q),z=((s-dd/6)%n+n)%n,delta=rot(mask[z],dd%q),bothShort=true,forced=0;
   for(let sig of [1,-1]){
    let bad=(1<<0)|(1<<((2*sig+q)%q)),repeat=(delta&~bad)===0,gr=(bad&(1<<((dd+g[z])%q)))!==0;
    forced+=repeat?1:0;choiceRepeat+=repeat?1:0;greedyRepeat+=gr?1:0;
    let best=1e9;for(let k=0;k<q;k++)if(minD[z*q+k]<1e9&&!(bad&(1<<((dd+k)%q))))best=Math.min(best,dd+minD[z*q+k]);
    A(repeat===(best===1e9),"safe shift");
    if(best<1e9)maxSafeShift=Math.max(maxSafeShift,best);
    if(best>=2*q-2)bothShort=false;
    if(dd+g[z]>=2*q-2)greedyLong++;if(best>=2*q-2)safeLong++;
    if(gr&&!repeat&&!example)example={phase:6*s,sign:sig,greedyShift:dd+g[z],bestSafeShift:best,offsetResidues:Array.from({length:q},(_,k)=>k).filter(k=>delta&(1<<k))};
    let lift=-1;for(let k=0;k<q;k++){let si=s+k*n;if((6*si%q+q)%q===(sig+q)%q)lift=si;}
    A(lift>=0,"lift");let zi=((lift-dd/6)%(n*q)+n*q)%(n*q);
    A(!!good[zi]===!repeat&&!!greedyGood[zi]===!gr,"actual full-period crosscheck");exact++;
   }
   f[forced]++;if(bothShort)shortBoth++;
  }
  out.push({q,P,roots:roots.length,forcedSignsPerPhase:f,greedyRepeat,choiceRepeat,greedyLong,safeLong,shortBoth,maxSafeShift,exact,example});
 }
 return out;
}
console.log(JSON.stringify(stageAudit(),null,2));
