function audit(){
 const a=3/11,g=9/20,h=t=>Math.min(1-t,(2+3*t)/5),h3=(t,u)=>Math.max(h(t),h(u),h(1-t-u));
 const H=t=>t>=3/8?4-2/(1-t):.8+2*Math.log(5*(1-t)/(2+3*t));
 const R=t=>2*(1-2*t+t*Math.log(t/(1-t)));
 let j3=0,b3=0;const n=1000;
 for(let i=0;i<n;i++){const t=a+(1/3-a)*(i+.5)/n,w=(1-3*t)/2/n;for(let j=0;j<n;j++){const u=t+(j+.5)*w,f=w/(t*u*(1-t-u))*(1/3-a)/n;j3+=f;b3+=2*f/h3(t,u)}}
 // Certified upper integral by rational rectangles; u=t+y(1-3t)/2.
 const N=600n,B=33n*N,Q=2n*B*N,S=1000000000000000n;
 const min=(...xs)=>xs.reduce((a,b)=>a<b?a:b),max=(...xs)=>xs.reduce((a,b)=>a>b?a:b),hnum=x=>min(5n*(Q-x),2n*Q+3n*x);
 let upper=0n;
 for(let i=0n;i<N;i++){const ti=9n*N+2n*i,tj=ti+2n,tl=2n*N*ti,th=2n*N*tj,wn=N*(B-3n*ti);
  for(let j=0n;j<N;j++){const us=[tl+j*(B-3n*ti),tl+(j+1n)*(B-3n*ti),th+j*(B-3n*tj),th+(j+1n)*(B-3n*tj)],vs=[Q-tl-us[0],Q-tl-us[1],Q-th-us[2],Q-th-us[3]];
   const ul=min(...us),uh=max(...us),vl=min(...vs),vh=max(...vs),hl=max(min(hnum(tl),hnum(th)),min(hnum(ul),hnum(uh)),min(hnum(vl),hnum(vh)));
   const num=40n*wn*Q*Q*S,den=hl*tl*ul*vl;upper+=(num+den-1n)/den;
  }
 }
 // C=4/5+9/10 log(11/9)-27/20 b3, log(11/9)>301/1500.
 const cn=(12000n+2709n)*S*20n-27n*upper*15000n,cd=15000n*S*20n;
 if(!(100n*cn>64n*cd))throw Error("C>0.64 failed");
 function finite(X){
  const top=2*X+2,spf=new Int32Array(top+1);for(let p=2;p<=top;p++)if(!spf[p])for(let k=p;k<=top;k+=p)if(!spf[k])spf[k]=p;
  const prime=p=>p>=2&&spf[p]===p,fac=n=>{let f=[];while(n>1){f.push(spf[n]);n/=spf[n]}return f},D=Math.floor(Math.sqrt(X)),L=Math.log(X);
  const add=(m,k,v)=>{m[k]=(m[k]||0)+v;if(!m[k])delete m[k]},merge=(m,n,c=1)=>{for(const k in n)add(m,k,n[k]*c)},cmp=(m,n)=>{for(const k of new Set([...Object.keys(m),...Object.keys(n)]))if((m[k]||0)!==(n[k]||0))throw Error("formal mismatch "+JSON.stringify([m,n]))},val=m=>Object.entries(m).reduce((s,[k,c])=>s+c*Math.log(k==="D"?D:k==="X"?X:Number(k)),0);
  const rough=(q,num,den)=>BigInt(q)**BigInt(den)>BigInt(X)**BigInt(num);
  function AD(f){let m={};for(let mask=0;mask<2**f.length;mask++){let d=1,sign=1;for(let j=0;j<f.length;j++)if(mask&(1<<j)){d*=f[j];sign=-sign}if(d>=D)continue;add(m,"D",sign);for(let j=0;j<f.length;j++)if(mask&(1<<j))add(m,String(f[j]),-sign)}return m}
  function orient(plus){let T=0,B2=0,B3=0,sf=0,small=0,simple=0,F=0,E=0,W=0,V=0,E34=0,E37=0,Z34=0,Z37=0,tri34=0,tri37=0,negative=null,M=0,negTail=0,posTail=0;
   for(let n=plus?X+1:X+3;n<=(plus?2*X:2*X+2);n++){if(!prime(n+(plus?2:-2)))continue;const f=fac(n);if(new Set(f).size!==f.length)continue;sf++;const q=f[0],ad=AD(f),av=val(ad);F+=av;
    if(av< -1e-10&&!negative){let num=1n,den=1n;for(const [k,c] of Object.entries(ad)){let p=BigInt(k==="D"?D:Number(k));if(c>0)num*=p**BigInt(c);else den*=p**BigInt(-c)}if(num>=den)throw Error("negative check");negative={n,prime:n+(plus?2:-2),f,D,ratio:num+"/"+den}}
    const sm=f.filter(p=>p<=31);let incl=0;for(let mask=1;mask<2**sm.length;mask++){let bits=0;for(let j=0;j<sm.length;j++)if(mask&(1<<j))bits++;incl+=bits%2?1:-1}if(incl!==Number(sm.length>0))throw Error("small min");small+=incl;
    const t=f.length===1?1:0,b2=f.length===2&&rough(q,3,11)?1:0,b3=f.length===3&&rough(q,3,11)?1:0,low=!rough(q,3,11);if(!low&&f.length>3)throw Error("rough classification");
    T+=t;B2+=b2;B3+=b3;const m2=b2-3*t-3*b3;M+=m2/2;
    let lhs={},rhs={};if(low){merge(lhs,ad,20);E+=av}add(lhs,"X",9*m2);merge(rhs,ad,20);
    if(t){add(rhs,"D",-20);add(rhs,"X",-27);cmp(ad,{D:1})}
    if(b2){let qkey=q<D?String(q):"D",w={};w[qkey]=1;cmp(ad,w);add(rhs,qkey,-20);add(rhs,"X",9);const cost=Math.log(Math.min(q,D));W+=cost;let delta=cost-9*L/20;negTail+=Math.max(delta,0);posTail+=Math.max(-delta,0)}
    if(b3){merge(rhs,ad,-20);add(rhs,"X",-27);V+=av;if(f[2]<D&&f[0]*f[1]>=D){let v={D:-2};for(const p of f)add(v,String(p),1);cmp(ad,v);simple++}}
    cmp(lhs,rhs);
    for(const [num,den] of [[17,50],[3,7]]){let big=rough(q,num,den);if(!big){if(num===17)E34+=av;else E37+=av}else if(f.length===2){if(num===17)Z34+=av;else Z37+=av}else if(f.length===3){if(num===17)tri34+=av;else tri37+=av}else if(f.length!==1)throw Error("high factor type")}
   }
   const check=(a,b)=>{if(Math.abs(a-b)>1e-7*(1+Math.abs(a)+Math.abs(b)))throw Error("sum mismatch")};check(F,E+W+V+T*Math.log(D));check(F,E34+Z34+tri34+T*Math.log(D));check(F,E37+Z37+tri37+T*Math.log(D));check(E37-E34,Z34-Z37+tri34-tri37);check(E+.9*L*M,F-(Math.log(D)+1.35*L)*T+posTail-negTail-1.35*L*B3-V);
   return {D,T,B2,B3,sf,small,simple,F,E,W,V,M,negTail,posTail,E34,E37,Z34,Z37,tri34,tri37,negative};
  }return {X,plus:orient(true),minus:orient(false)};
 }
 const C=1-3*g*b3-R(g),JM=.5*Math.log(8/3)-1.5*(1+j3);
 return {J3:j3,b3,C,R:R(g),JM,CTypeII:C-.9*JM,oldSeparate:1-H(a)+.9*(.5*3.5*Math.log(23/21)-2*b3),hRows:[1/3,.34,.35,3/8,.4,3/7,.45].map(t=>({t,old:4*Math.log(2*(1-t)),new:H(t),threshold:1-H(t)})),lowerCutoff:(5-2*Math.exp(.1))/(5+3*Math.exp(.1)),rational:{mesh:N.toString(),upperB3Numerator:upper.toString(),upperB3Denominator:S.toString(),lowerCNumerator:cn.toString(),lowerCDenominator:cd.toString(),lowerC:Number(cn)/Number(cd)},finite:[65536,262144].map(finite)};
}
console.log(JSON.stringify(audit(),null,2));
