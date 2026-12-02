// U1 finite identity audit. Run: node audit.mjs
// Integer proxy weights isolate exact identities, not analytic rates.
function audit(X) {
  const max=2*X+2, mu=new Int8Array(max+1).fill(1), prime=new Uint8Array(max+1).fill(1);
  mu[0]=0; prime[0]=prime[1]=0;
  for(let p=2;p<=max;p++) if(prime[p]) {
    for(let j=p;j<=max;j+=p) mu[j]*=-1;
    if(p*p<=max) {
      for(let j=p*p;j<=max;j+=p) prime[j]=0;
      for(let j=p*p;j<=max;j+=p*p) mu[j]=0;
    }
  }
  const J=[]; for(let d=2;d<=Math.floor(X**0.25);d++) if(d>X**0.2) J.push(d);
  const gcd=(x,y)=>{while(y){[x,y]=[y,x%y]}return x};
  const wa=a=>BigInt(1+a%17), wb=b=>BigInt(1+b%19);
  const check=(v,msg)=>{if(!v)throw Error(msg)};
  let direct=0n, directCount=0, residue=0n, residueCount=0;
  const byA=new Map(), directKeys=new Set();
  for(let n=X+1;n<=2*X;n++) if(mu[n]&&mu[n+2]){
    check(n%2===1,"odd");
    for(const d of J) if(n%d===0) for(const e of J) if((n+2)%e===0) {
      const a=n/d,b=(n+2)/e;
      direct+=BigInt(mu[a]*mu[b])*wa(a)*wb(b); directCount++;
      directKeys.add(`${a},${d},${e}`);
    }
  }
  for(const d of J) for(const e of J) if(d%2&&e%2&&mu[d]&&mu[e]&&gcd(d,e)===1){
    let inv=1;while((d*inv)%e!==1)inv++;
    const r=(((-2*inv)%e)+e)%e;
    let a=Math.floor(X/d)+1; a+=((r-a)%e+e)%e;
    for(;d*a<=2*X;a+=e) {
      const b=(d*a+2)/e;
      if(!(a%2&&mu[a]&&mu[b]&&gcd(d,a)===1&&gcd(e,b)===1))continue;
      check(directKeys.delete(`${a},${d},${e}`),"tuple set");
      const c=BigInt(mu[b])*wa(a)*wb(b);
      residue+=BigInt(mu[a])*c; residueCount++;
      if(!byA.has(a))byA.set(a,[]);
      byA.get(a).push({d,e,b,c});
    }
  }
  check(direct===residue&&directCount===residueCount&&directKeys.size===0,"Z");
  let V=0n, diag=0n, sameD=0n,sameE=0n, other=0n, otherAbs=0n, absV=0n, groupedAbs=0n, groupedOff=0n;
  let testedPairs=0;
  for(const [a,terms] of byA){
    const A=BigInt(a), sum=terms.reduce((s,t)=>s+t.c,0n), abs=terms.reduce((s,t)=>s+(t.c<0n?-t.c:t.c),0n);
    V+=A*sum*sum; absV+=A*abs*abs;
    const ds=new Map();
    for(const t of terms)ds.set(t.d,(ds.get(t.d)||0n)+t.c);
    let ad=0n, d2=0n;
    for(const [d,F] of ds){
      const n=d*a+2;
      const H=J.filter(e=>n%e===0).reduce((s,e)=>s+BigInt(mu[e])*wb(n/e),0n);
      check(F===wa(a)*BigInt(mu[n])*H,"e-group");
      ad+=F<0n?-F:F; d2+=F*F;
    }
    groupedAbs+=A*ad*ad; groupedOff+=A*(ad*ad-d2);
    for(const t of terms)for(const u of terms){
      const h=gcd(t.e,u.e);
      check((t.d-u.d)%h===0,"CRT");
      const s=t.d*u.e/h, sp=u.d*t.e/h;
      check(t.b*sp-u.b*s===2*(u.d-t.d)/h,"affine determinant");
      const v=A*t.c*u.c;
      if(t.d===u.d&&t.e===u.e)diag+=v;
      else if(t.d===u.d){check(mu[t.b]*mu[u.b]===mu[t.e]*mu[u.e],"same d signs");sameD+=v}
      else if(t.e===u.e)sameE+=v;
      else {other+=v;otherAbs+=v<0n?-v:v}
      testedPairs++;
    }
  }
  check(V===diag+sameD+sameE+other,"dispersion partition");
  check(absV>=groupedAbs&&groupedOff>=0n,"absolute regroup");
  return {X,J,directCount,aCount:byA.size,testedPairs,Z:String(direct),V:String(V),diag:String(diag),sameD:String(sameD),sameE:String(sameE),other:String(other),otherAbs:String(otherAbs),absV:String(absV),groupedAbs:String(groupedAbs),groupedOff:String(groupedOff)};
}
console.log(JSON.stringify([65536,262144,1048576].map(audit),null,2));
