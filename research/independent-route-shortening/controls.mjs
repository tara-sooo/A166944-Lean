function controls(){
 const check=(b,s)=>{if(!b)throw Error(s);};
 const results=[];
 for(const w of [101,401,1009,2003]){
   const X=6*Math.floor(w*w/48),n=X/6,N=n+1,spf=new Int32Array(X+2);
   for(let p=2;p<=X+1;p++)if(!spf[p]){spf[p]=p;if(p*p<=X+1)for(let k=p*p;k<=X+1;k+=p)if(!spf[k])spf[k]=p;}
   const pa=new Int32Array(N).fill(-1),qv=new Int32Array(N),diff=new Int32Array(N+1),m=new Float64Array(N).fill(1);
   for(let i=1;i<=n;i++){const p=Math.min(spf[6*i-1],spf[6*i+1]);qv[i]=p;if(p<=w){const j=i-(p+(p%6===5?1:-1))/6;pa[i]=j;diff[j]++;diff[i]--;}}
   for(let i=n;i>0;i--)if(pa[i]>=0)m[pa[i]]+=m[i];
   let K=0,J=0,k=0;for(let j=0;j<n;j++){k+=diff[j];if(j>=Math.ceil(n/4)&&j<=Math.floor(n/3)&&k>K){K=k;J=j;}}
   check(K>0,"positive cut");let r=J+1,U=n-J,ends=new Map(),cross=0;
   const end=(i)=>{while(pa[i]>=0&&pa[i]>J)i=pa[i];return pa[i]>=0?i:-i;};
   for(let i=r;i<=n;i++){let e=end(i);if(e>0){cross++;if(!ends.has(e))ends.set(e,[]);ends.get(e).push(i);}}
   check(ends.size<=K,"crossing sources");const h=Math.floor(U/(8*K));let P=0,far=0;for(let a of ends.values()){P+=a.length*(a.length-1)/2;let l=0;for(let j=0;j<a.length;j++){while(l<j&&a[j]-a[l]>h)l++;far+=l;}}
   check(far+1e-7>=cross*cross/(2*K)-cross/2-U*h,"positive cut pair bound");
   let gap=Math.floor((U-1)/(2*K)),sample=2*K+1;check(gap>=1,"sample");const E=new Set();for(let j=0;j<sample;j++)E.add(end(r+j*gap));let rank=sample-E.size;if(rank<=K)check([...E].some(e=>e<0),"rank witness");
   let D=0,W0=0;for(let i=1;i<=n;i++)if(pa[i]>=0){D+=m[i]*6*(i-pa[i]);W0+=6*(i-pa[i]);}
   const ledgers=[];for(let M of [2,5,16]){let light=0,first=0,repeat=0,heavyEdges=0;for(let i=1;i<=n;i++)if(pa[i]>=0&&m[i]>=M)heavyEdges++;
     for(let i=1;i<=n;i++){let t=i,seen=new Set();while(pa[t]>=0){const d=6*(t-pa[t]),p=qv[t];if(m[t]<M)light+=d;else if(seen.has(p))repeat+=d;else first+=d;seen.add(p);t=pa[t];}}
     check(light+first+repeat===D&&light<=M*W0,"nonempty heavy ledger");ledgers.push({M,heavyEdges,light,first,repeat});}
   results.push({w,X,J:6*J,K,U,cross,far,rank,sample,ledgers});
 }
 let parity={squarefree:0,even:0,three:0,prime:0,positiveOddFivePlus:0,firstPositiveExample:null};
 const Bnd=300000,spf=new Int32Array(Bnd+1);
 for(let p=2;p<=Bnd;p++)if(!spf[p]){spf[p]=p;if(p*p<=Bnd)for(let k=p*p;k<=Bnd;k+=p)if(!spf[k])spf[k]=p;}
 for(let n=2;n<=Bnd;n++){let t=n,ps=[],sf=true;while(t>1){let p=spf[t];t/=p;if(t%p===0){sf=false;break;}ps.push(p);}if(!sf)continue;parity.squarefree++;let b=0;function go(i,d,s){if(i===ps.length){if(d*d<n)b+=s;return;}go(i+1,d,s);go(i+1,d*ps[i],-s);}go(0,1,1);
   if(ps.length%2===0){check(b===0,"even factor count");parity.even++;}
   if(ps.length===1){check(b===1,"prime");parity.prime++;}
   if(ps.length===3){check(b===(ps[2]*ps[2]>n?0:-2),"triple");parity.three++;}
   if(ps.length>=5&&ps.length%2===1&&b>0){parity.positiveOddFivePlus++;if(!parity.firstPositiveExample)parity.firstPositiveExample={n,ps,b,oppositePrime:n+2<=Bnd&&spf[n+2]===n+2};}
 }
 const ps=[101,103,107,109,113];let n=ps.reduce((a,b)=>a*b,1),B=0;for(let mask=0;mask<32;mask++){let d=1,s=1;for(let j=0;j<5;j++)if(mask>>j&1){d*=ps[j];s=-s;}if(d<Math.sqrt(n))B+=s;}check(B===6,"balanced five");
 return {positiveCuts:results,parity,balancedFive:{ps,n,B}};
}
console.log(JSON.stringify(controls(),null,2));
