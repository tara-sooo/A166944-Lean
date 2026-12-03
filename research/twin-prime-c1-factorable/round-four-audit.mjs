function audit(){
 const N=400n,B=275n*N,S=10n**15n,ceil=(n,d)=>(n+d-1n)/d;let j=0n,z=0n;
 for(let i=0n;i<N;i++){let l=66n*N+9n*i,r=l+9n,c=B-3n*l,d=B-l;
 j+=ceil(18n*c*(3n*d*d-2n*c*c)*B*S,3n*d*(d*d-c*c)*l*(B-l));
 let w=4n*r<B?4n*r:B;z+=ceil(45n*w*B*S,2n*(2n*B+3n*l)*l*(B-r));}
 const s3=ceil(125n*j,136n),s4=ceil(25n*S,186624n),b3=252142114228588n,margin=S-z-s3-s4-b3;
 if(margin<=491n*S/1000n)throw Error("margin");
 const primeTrial=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
 function point(X,p,f){
  const D=Math.round(X**.25),xx=BigInt(X),Z=t=>BigInt(t)**25n<=xx**6n,high=t=>BigInt(t)**11n>xx**3n,m=p+2;
  if(f.reduce((a,b)=>a*b,1)!==m||new Set(f).size!==f.length)throw Error("factorization");
  let s=f.filter(Z).length,c=f.filter(t=>t<D).length,P=0;
  for(let i=0;i<f.length;i++)for(let k=i+1;k<f.length;k++)if(Z(f[i]*f[k]))P++;
  let a=1n,b=1n;for(let mask=0;mask<2**f.length;mask++){let d=1,sg=1;for(let i=0;i<f.length;i++)if(mask&(1<<i)){d*=f[i];sg=-sg}if(d>=D)continue;if(sg===1){a*=BigInt(D);b*=BigInt(d)}else{a*=BigInt(d);b*=BigInt(D)}}
  const sign=a>b?1:a<b?-1:0,A=Math.log(Number(a))-Math.log(Number(b)),old=(1-s)*A,now=(1-s+P)*A,sgOld=(1-s)*sign,sgNew=(1-s+P)*sign;
  const lo=f.slice(0,c).reduce((x,y)=>x*y,1),Jstar=s>=2&&(c>=4||c===3&&lo>D&&lo<D*D);
  if(P&&c<=2&&sign)throw Error("low c pair");
  if(P&&c===3&&sign>0)throw Error("triple pair sign");
  if(P&&sign&&!Jstar)throw Error("pair support");
  if(s>=2&&!Jstar&&sgOld>0)throw Error("old support");
  if(s>=2&&!Jstar&&sgNew>0)throw Error("new support");
  if(c===3&&s>=2&&P>=s-1&&sgNew>0)throw Error("triple elimination");
  let T=0,B2=0,B3=0,Zcost=0,J=0;
  if(high(f[0])){if(f.length===1)T=1;else if(f.length===2)B2=1;else if(f.length===3)B3=1;else throw Error("high count");if(a!==BigInt(D)*b||s)throw Error("high weight")}
  else if(f.length===2){if(s===0)Zcost=A;else if(s!==1)throw Error("semiprime marks")}
  else J=old;
  const M2=B2-3*(T+B3);
  if(Math.abs(old-(J+Zcost+Math.log(D)*M2+4*Math.log(D)*(T+B3)))>1e-9)throw Error("A identity");
  return {p,m,f,s,c,P,lo,sign,A,old,now,sgOld,sgNew,Jstar,ratio:`${a}/${b}`,T,B2,B3};
 }
 function finite(X){const top=2*X+2,spf=new Int32Array(top+1);for(let p=2;p<=top;p++)if(!spf[p])for(let k=p;k<=top;k+=p)if(!spf[k])spf[k]=p;let tested=0,stars=0,triples=0,eliminated=0,improved=0,negativeNew=0,fourPlus=0,pair3=0,pair4=0,old3=0,new3=0,old4=0,new4=0,witnesses={};
  for(let p=X+1;p<=2*X;p++){if(spf[p]!==p)continue;let n=p+2,f=[];while(n>1){f.push(spf[n]);n/=spf[n]}if(new Set(f).size!==f.length)continue;let a=point(X,p,f);tested++;
   if(!a.Jstar)continue;stars++;
   if(a.c===3){triples++;old3+=a.old;new3+=a.now;pair3+=a.P*a.A;if(a.sgOld>0&&a.sgNew<=0){eliminated++;if(!witnesses.eliminated)witnesses.eliminated=a}if(a.sgOld>0&&a.now<a.old-1e-10){improved++;if(!witnesses.improved)witnesses.improved=a}if(a.sgNew<0)negativeNew++;}
   else{fourPlus++;old4+=a.old;new4+=a.now;pair4+=a.P*a.A;if(a.P&&a.sign>0&&!witnesses.positiveTransfer)witnesses.positiveTransfer=a}
  }
  if(Math.abs((new3+new4)-(old3+old4+pair3+pair4))>1e-7)throw Error("pair total");
  return {X,tested,stars,triples,eliminated,improved,negativeNew,fourPlus,pair3,pair4,old3,new3,old4,new4,witnesses};
 }
 const X=2**24,witness={};for(let r=Math.ceil(X/105);r<=2*X/105;r++){const p=105*r-2;if(primeTrial(r)&&primeTrial(p)){const a=point(X,p,[3,5,7,r]);if(a.P===3&&a.sgOld>0&&a.sgNew<0){witness.allThreePairs=a;break}}}
 if(!witness.allThreePairs)throw Error("no witness");
 const data={rational:{scale:String(S),stripJ3:String(j),Z:String(z),stripCost:String(s3),fourCost:String(s4),highB3:String(b3),margin:String(margin)},finite:[2**16,2**20].map(finite),witnessX:X,witness};
 return data;
}
console.log(JSON.stringify(audit(),null,2));
