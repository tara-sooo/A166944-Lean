// Exact Bernstein and second-derivative interval certificate for optimized mixed-cutoff Selberg weights.
function audit(){
 const S=10n**30n,E=100000n,check=(x,m)=>{if(!x)throw Error(m)};
 const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
 const abs=a=>a<0n?-a:a,mx=(a,b)=>a>b?a:b;
 const choose=(n,k)=>{if(k<0||k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x};
 const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
 function logSmall(p,q){
  check(p>=q&&p<=2n*q,"log range");let a=p-q,b=p+q,x=a,y=b,lo=0n;
  for(let j=0;j<18;j++){lo+=2n*S*x/(y*BigInt(2*j+1));x*=a*a;y*=b*b;}
  return[lo,lo+18n+ce(2n*S*x*b*b,y*37n*(b*b-a*a))];
 }
 const lg2=logSmall(2n,1n);
 function log(p,q){let k=0n;while(p>2n*q){q*=2n;k++;}let[a,b]=logSmall(p,q);return[a+k*lg2[0],b+k*lg2[1]]}
 function bern(A){
  let n=A.length-1,N=32n,fac=1n;for(let i=0;i<=n;i++)fac=lcm(fac,choose(n,i));
  let lo=null,hi=null,den=1000n*N**BigInt(n)*fac;
  for(let j=0;j<32;j++){
   const B=Array.from({length:n+1},(_,k)=>A.reduce((z,a,i)=>i<k?z:z+a*choose(i,k)*BigInt(j)**BigInt(i-k)*N**BigInt(n-i),0n));
   for(let k=0;k<=n;k++){
    let v=0n;for(let i=0;i<=k;i++)v+=B[i]*choose(k,i)*(fac/choose(n,i));
    if(lo===null||v<lo)lo=v;if(hi===null||v>hi)hi=v;
   }
  }
  return{lo,hi,den,bound:ce(mx(abs(lo),abs(hi)),den)};
 }
 function row(kind,labels,c0,W,u0,coeff,minMicro){
  const C=c0.map(BigInt),U=BigInt(u0),A=C[0],k=W.reduce((a,b)=>a+b,0),K=BigInt(k),aPow=A**K;
  check(c0.every((v,i)=>!i||v>c0[i-1]),"ordered cutoffs");
  check(2*u0+c0.at(-1)+labels.reduce((a,b)=>a+b,0)<100000,"modulus slack");
  check(k===4&&U>0n&&U<=100000n,"four main forms");
  const P=[0n,...coeff.map(BigInt)],n=P.length-1,deriv=P.slice(1).map((a,i)=>a*BigInt(i+1)),d2=deriv.slice(1).map((a,i)=>a*BigInt(i+1));
  const pq=bern(P.slice(1)),pb=bern(P),pd=bern(deriv),pdd=bern(d2);
  check(pq.lo>0n,"Q(x)>0 for x>0");
  const M=pb.bound,D1=pd.bound,D2=pdd.bound,base=2n*D1*D1+2n*M*D2;
  check(C.at(-1)<100000n&&lg2[1]*17n<20n*S,"log bound");
  const B2=base+K*(D2*D2+4n*D1*D2+20n*base+2n*D1*D1),near=2n*D1*D1*(1n+21n*K);
  const kernelErr=ce(S*B2,8n*U*U)+ce(S*near,U*U);
  const den=1000n*U**BigInt(n),den2=den*den,up=Array.from({length:n+1},(_,j)=>U**BigInt(j));
  let common=1n;for(let j=2;j<=2*n;j++)common=lcm(common,BigInt(j));
  function kernel(i){
   if(!i)return[0n,0n];
   const ip=Array.from({length:n+1},(_,j)=>i**BigInt(j));
   let v=0n;for(let j=1;j<=n;j++)v+=P[j]*ip[j]*up[n-j];
   let b=Array(n+1).fill(0n);
   for(let j=1;j<=n;j++){for(let z=j;z<=n;z++)b[j]+=P[z]*choose(z,j)*ip[z-j]*up[n-z];if(j%2===0)b[j]=-b[j]}
   let bb=Array(2*n+1).fill(0n);
   for(let j=1;j<=n;j++)for(let l=1;l<=n;l++)bb[j+l]+=b[j]*b[l];
   let pol=common*v*v,ll=0n,hh=0n;
   for(let j=0;j<C.length;j++){
    const c=C[j],h=i<c?i:c,m=BigInt(W[j]);let val=0n,power=h*h;
    for(let e=2;e<=2*n;e++){val+=bb[e]*power*(common/BigInt(e));power*=h;}
    check(val>=0n,"nonnegative polynomial integral");pol-=m*val;
    if(i<c){const [l,r]=log(c,i);ll+=m*l;hh+=m*r}
   }
   return[fl(S*pol,common*den2)-ce(v*v*hh,den2),ce(S*pol,common*den2)-fl(v*v*ll,den2)];
  }
  const L=new Array(u0+1),H=new Array(u0+1),DD=new Array(u0);
  for(let i=0;i<=Number(A)&&i<=u0;i++){const n=S*BigInt(i)**K;L[i]=fl(n,aPow);H[i]=ce(n,aPow);}
  function firstBound(i){if(i<0)return 0n;if(i===0)return K*H[1];return ce(K*H[i+1],BigInt(i))}
  function secondBound(i){
   if(i<0)return 0n;if(DD[i]!==undefined)return DD[i];let b;
   if(i<Number(A))b=ce(K*(K-1n)*H[i+1],BigInt(i+1)**2n);
   else{let z=(K-1n)*firstBound(i);for(let j=0;j<C.length;j++)z+=BigInt(W[j])*firstBound(i-c0[j]);b=ce(z,BigInt(i));}
   DD[i]=b;return b;
  }
  let gl=S,gh=S,ip=aPow;
  for(let i=Number(A);i<u0;i++){
   let x=BigInt(i),y=x+1n,jp=y**K,den0=(K-1n)*K*ip*jp;
   const n0=(K-1n)*(jp-ip),n1=K*x*y*(y**(K-1n)-x**(K-1n))-x*n0;
   check(n1>=0n&&n1<=n0,"exact positive interpolation weights");
   let al=0n,ah=0n;
   for(let j=0;j<C.length;j++){
    const z=i-c0[j],m=BigInt(W[j]);if(z<0)continue;let err=ce(secondBound(z),8n);
    al+=m*((n0-n1)*L[z]+n1*L[z+1]-n0*err);
    ah+=m*((n0-n1)*H[z]+n1*H[z+1]+n0*err);
   }
   gl-=ce(aPow*ah,den0);gh-=fl(aPow*al,den0);
   L[i+1]=mx(L[i],fl(gl*jp,aPow));H[i+1]=mx(H[i],ce(gh*jp,aPow));
   check(L[i+1]<=H[i+1]&&H[i+1]>=0n,"CDF enclosure");ip=jp;
  }
  let prev=kernel(U),raw=0n;
  for(let i=0;i<u0;i++){
   let now=kernel(U-BigInt(i+1)),dlo=prev[0]-now[1],err=ce(secondBound(i),8n);
   let flo=mx(0n,fl(L[i]+L[i+1],2n)-err),fhi=ce(H[i]+H[i+1],2n)+err;
   raw+=fl(dlo*(dlo>=0n?flo:fhi),S);prev=now;
  }
  const margin=raw-ce(kernelErr*H[u0],S);
  const relativeLower=Number(margin)/Number(H[u0]);
  check(margin*1000000n>BigInt(minMicro)*H[u0],"strict positive "+kind+" "+labels.join(",")+" relative="+relativeLower);
  return{kind,labels:labels.map(x=>x/1e5),cuts:c0.map(x=>x/1e5),weights:W,u:u0/1e5,coeff,grid:u0+1,slack:(100000-2*u0-c0.at(-1)-labels.reduce((a,b)=>a+b,0))/1e5,bernsteinBounds:[Number(M),Number(D1),Number(D2)],kernelError:Number(kernelErr)/Number(S),relativeLower,certifiedMillionths:minMicro};
 }
 const rows=[
 ["quiet",[10000],[10010,10500],[2,2],39650,[1000,-6763,29411,-61789,61757,-23517],300],
 ["quiet",[10200],[10210,10300],[2,2],39650,[1000,-6764,29419,-61812,61785,-23529],300],
 ["quiet",[10300],[10310,10350],[2,2],39550,[1000,-6789,29593,-62228,62237,-23713],100],
 ["quiet",[9500],[9510,11000],[2,2],39600,[1000,-6761,29370,-61650,61577,-23436],300],
 ["pin",[9000,9200],[9010,9210],[2,2],36200,[1000,-6694,28916,-60598,60462,-22992],1000],
 ["pin",[2000,15500],[2010,15510],[2,2],33300,[1000,-4762,12999,-15537,6729],1000],
 ["pin",[3000,14600],[3010,14610],[2,2],33750,[1000,-4673,13008,-15870,7011],1000],
 ["phase",[1000],[1010,1100,35000],[2,1,1],31900,[1000,-4710,11162,-11877,4657],500],
 ["phase",[9500],[9510,9600,11000],[2,1,1],39650,[1000,-4317,12898,-16807,7862],1500],
 ["phase",[9000],[9010,9200,12500],[2,1,1],39150,[1000,-4346,12999,-16913,7900],1000]
 ];
 return rows.map(x=>row(...x));
}
console.log(JSON.stringify(audit(),null,2));
