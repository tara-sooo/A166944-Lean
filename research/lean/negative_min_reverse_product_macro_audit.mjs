// Exact rational interval certificates for reverse-oriented product-row macro transport. Run with Node.
function audit(){
 const S=10n**30n,E=1000000n,U=40000n;
 const chk=(v,m)=>{if(!v)throw Error(m)}, fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b),abs=a=>a<0n?-a:a,mx=(a,b)=>a>b?a:b;
 const choose=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v};
 const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
 function logSmall(p,q){
  chk(p>=q&&p<=2n*q,"log range");
  let a=p-q,b=p+q,x=a,y=b,lo=0n;
  for(let j=0;j<20;j++){lo+=2n*S*x/(y*BigInt(2*j+1));x*=a*a;y*=b*b;}
  return[lo,lo+20n+ce(2n*S*x*b*b,y*41n*(b*b-a*a))];
 }
 const lg2=logSmall(2n,1n);
 function log(p,q){let k=0n;while(p>2n*q){q*=2n;k++;}const [a,b]=logSmall(p,q);return[a+k*lg2[0],b+k*lg2[1]]}
 function bern(A){
  let n=A.length-1,N=32n,fac=1n;for(let i=0;i<=n;i++)fac=lcm(fac,choose(n,i));
  let lo=null,hi=null,den=1000n*N**BigInt(n)*fac;
  for(let j=0;j<32;j++){
   const B=Array.from({length:n+1},(_,k)=>A.reduce((z,a,i)=>i<k?z:z+a*choose(i,k)*BigInt(j)**BigInt(i-k)*N**BigInt(n-i),0n));
   for(let k=0;k<=n;k++){let v=0n;for(let i=0;i<=k;i++)v+=B[i]*choose(k,i)*(fac/choose(n,i));if(lo===null||v<lo)lo=v;if(hi===null||v>hi)hi=v;}
  }
  return{lo,hi,den,bound:ce(mx(abs(lo),abs(hi)),den)};
 }
 function row(r0,q0,c0,b0,d0,u0,coeff,minMicro){
  const [r,q,c,b,d,u]=[r0,q0,c0,b0,d0,u0].map(BigInt);
  const C=[ce(c*U,u)]; if(!d)C.push(ce(b*U,u)); const W=d?[3n]:[2n,1n],K=3n,A=C[0],ap=A**K;
  // All actual cutoffs are rational C_j*u/(U E), not the rounded inputs.
  const high=d?b*U:C.at(-1)*u,low=C[0]*u;
  const slack=E*U/2n-(r+2n*u+d)*U-(d?low:high);
  chk(slack>0n&&low>r*U&&high>q*U&&r<q&&(!d||2n*b<d&&d<3n*b),"strict exponents");
  const ln=d?2n*(d-2n*b):1n,ld=d||1n;chk(ln>0n&&ln<=ld,"linear ratio");
  const P=[0n,...coeff.map(BigInt)],n=P.length-1,der=P.slice(1).map((a,i)=>a*BigInt(i+1)),d2=der.slice(1).map((a,i)=>a*BigInt(i+1));
  const pq=bern(P.slice(1)),pb=bern(P),pd=bern(der),pdd=bern(d2);chk(pq.lo>0n,"positive diagonal");
  const M=pb.bound,D1=pd.bound,D2=pdd.bound,base=2n*D1*D1+2n*M*D2;
  chk(C.at(-1)<1000000n&&20n*S>20n*lg2[1],"log bound");
  // log(max grid cutoff) < 20; near-zero error includes the first cell.
  const B2=base+K*(D2*D2+4n*D1*D2+20n*base+2n*D1*D1),near=2n*D1*D1*(1n+21n*K);
  const kernelErr=ce(S*B2,8n*U*U)+ce(S*near,U*U);
  const den=1000n*U**BigInt(n),den2=den*den,up=Array.from({length:n+1},(_,j)=>U**BigInt(j));
  let common=1n;for(let j=2;j<=2*n;j++)common=lcm(common,BigInt(j));
  function kernel(i){
   if(!i)return[0n,0n];
   const ip=Array.from({length:n+1},(_,j)=>i**BigInt(j));let v=0n;
   for(let j=1;j<=n;j++)v+=P[j]*ip[j]*up[n-j];
   let bb=Array(2*n+1).fill(0n),a=Array(n+1).fill(0n);
   for(let j=1;j<=n;j++){for(let z=j;z<=n;z++)a[j]+=P[z]*choose(z,j)*ip[z-j]*up[n-z];if(j%2===0)a[j]=-a[j];}
   for(let j=1;j<=n;j++)for(let l=1;l<=n;l++)bb[j+l]+=a[j]*a[l];
   let pol=common*v*v*ln,ll=0n,hh=0n;
   for(let j=0;j<C.length;j++){
    const c=C[j],h=i<c?i:c,m=W[j];let z=0n,power=h*h;
    for(let e=2;e<=2*n;e++){z+=bb[e]*power*(common/BigInt(e));power*=h;}
    chk(z>=0n,"square integral");pol-=ld*m*z;
    if(i<c){const [l,r]=log(c,i);ll+=m*l;hh+=m*r;}
   }
   return[fl(S*pol,ld*common*den2)-ce(v*v*hh,den2),ce(S*pol,ld*common*den2)-fl(v*v*ll,den2)];
  }
  const NN=Number(U),L=new Array(NN+1),H=new Array(NN+1),DD=new Array(NN);
  for(let i=0;i<=Number(A)&&i<=NN;i++){let z=S*BigInt(i)**K;L[i]=fl(z,ap);H[i]=ce(z,ap);}
  function first(i){if(i<0)return 0n;if(i===0)return K*H[1];return ce(K*H[i+1],BigInt(i))}
  function second(i){if(i<0)return 0n;if(DD[i]!==undefined)return DD[i];let b;if(i<Number(A))b=ce(K*(K-1n)*H[i+1],BigInt(i+1)**2n);else{let z=(K-1n)*first(i);for(let j=0;j<C.length;j++)z+=W[j]*first(i-Number(C[j]));b=ce(z,BigInt(i));}return DD[i]=b;}
  let gl=S,gh=S,ip=ap;
  for(let i=Number(A);i<NN;i++){
   const x=BigInt(i),y=x+1n,jp=y**K,den0=(K-1n)*K*ip*jp,n0=(K-1n)*(jp-ip),n1=K*x*y*(y**(K-1n)-x**(K-1n))-x*n0;
   chk(n1>=0n&&n1<=n0,"integration weights");let al=0n,ah=0n;
   for(let j=0;j<C.length;j++){const z=i-Number(C[j]);if(z<0)continue;let err=ce(second(z),8n);al+=W[j]*((n0-n1)*L[z]+n1*L[z+1]-n0*err);ah+=W[j]*((n0-n1)*H[z]+n1*H[z+1]+n0*err);}
   gl-=ce(ap*ah,den0);gh-=fl(ap*al,den0);L[i+1]=mx(L[i],fl(gl*jp,ap));H[i+1]=mx(H[i],ce(gh*jp,ap));chk(L[i+1]<=H[i+1]&&H[i+1]>=0n,"CDF enclosure");ip=jp;
  }
  let prev=kernel(U),raw=0n;
  for(let i=0;i<NN;i++){
   const now=kernel(U-BigInt(i+1)),dlo=prev[0]-now[1],err=ce(second(i),8n),flo=mx(0n,fl(L[i]+L[i+1],2n)-err),fhi=ce(H[i]+H[i+1],2n)+err;
   raw+=fl(dlo*(dlo>=0n?flo:fhi),S);prev=now;
  }
  const margin=raw-ce(kernelErr*H[NN],S),rel=Number(margin)/Number(H[NN]);chk(margin*1000000n>BigInt(minMicro)*H[NN],"sign "+r0+" "+q0+" "+rel);
  return{r:r0/1e6,q:q0/1e6,method:d?"split":"mixed",u:u0/1e6,d:d0/1e6,cutNumerators:[String(low),String(high)],cutDenominator:String(U*E),grid:NN+1,slack:Number(slack)/Number(U*E),lambda:Number(ln)/Number(ld),coeff,derivativeBounds:[Number(M),Number(D1),Number(D2)],relativeLower:rel,certifiedMillionths:minMicro};
 }
 const rows=[
 [500,241000,510,241100,490300,4100,[1000,-3806,7016,-6226,2129],200],
 [1000,237000,1010,237100,482300,7600,[1000,-3831,7193,-6514,2272],200],
 [2000,229000,2020,229100,466300,14600,[1000,-3835,7278,-6674,2356],150],
 [3000,221000,3030,221100,452300,20600,[1000,-3829,7387,-6911,2487],150],
 [5000,205000,5050,205100,426300,31500,[1000,-3808,7545,-7280,2696],300],
 [8000,185000,8080,185100,390000,46500,[1000,-3791,7747,-7725,2944],200],
 [10000,175000,10100,175100,0,157200,[1000,-4581,10783,-11431,4473],50],
 [15000,164000,15100,164100,0,160200,[1000,-4472,10629,-11423,4539],50],
 [20000,153000,20100,153100,0,163300,[1000,-4376,10541,-11500,4640],100],
 [30000,132000,30100,132100,0,168800,[1000,-4289,10760,-12149,5048],50],
 [50000,92000,50100,92100,0,178800,[1000,-4460,12247,-14681,6360],80],
 [60000,72000,60100,72100,0,183800,[1000,-4509,12629,-15360,6724],300]
 ];
 return rows.map(x=>row(...x));
}
console.log(JSON.stringify(audit(),null,2));
