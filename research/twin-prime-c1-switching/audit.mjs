function audit(){
  const alpha=3/11,beta=5/11, lo=.29,hi=.32;
  function midpoint(f,a,b,n=20000){let s=0;for(let i=0;i<n;i++)s+=f(a+(b-a)*(i+.5)/n);return s*(b-a)/n}
  function J(a,b,top){return midpoint(t=>{const c=1-t,u=top(t);return (Math.log(u/(c-u))-Math.log(t/(c-t)))/(t*c)},a,b)}
  function K(a,b,top){return midpoint(t=>{const c=1-t,u=top(t);const F=v=>Math.log(v/(c-v))/(c*c)+1/(c*(c-v));return 8*(F(u)-F(t))/t},a,b)}
  const j2=Math.log(8/3), j2y=Math.log(20/9), j3=J(alpha,1/3,t=>(1-t)/2), jbox=J(lo,hi,t=>hi), a0=3.5*Math.log(23/21);
  // Rigorous rational left-Riemann upper for J3. For 0<=w<1,
  // log((1+w)/(1-w)) <= 2(w+w^3/(3(1-w^2))).
  const N=100n,b=33n*N,scale=1000000000000n;let bound=0n;
  for(let i=0n;i<N;i++){const a=9n*N+2n*i,c=b-3n*a,d=b-a;
    const num=4n*c*(3n*d*d-2n*c*c)*b;
    const den=3n*d*(d*d-c*c)*a*(b-a);
    bound+=(num*scale+den-1n)/den;
  }
  if(!(4n*bound*22n<7n*scale))throw Error("positive margin certification failed");
  function finite(X){
    const max=2*X+2,spf=new Int32Array(max+1),ps=[];
    for(let n=2;n<=max;n++){if(!spf[n]){spf[n]=n;ps.push(n)}for(const p of ps){if(p>spf[n]||p*n>max)break;spf[p*n]=p}}
    const isprime=n=>n>=2&&spf[n]===n;
    const factors=n=>{let f=[];while(n>1){let p=spf[n];f.push(p);n/=p}return f};
    const z=X**alpha,Y=(2*X+2)/z**2;
    // Compare cutoffs by integer powers; z not a prime at these X.
    const zOK=p=>BigInt(p)**11n>BigInt(X)**3n;
    const yOK=p=>BigInt(p)**11n*BigInt(X)**6n<=BigInt(2*X+2)**11n;
    const boxOK=p=>BigInt(p)**100n>=BigInt(X)**29n&&BigInt(p)**100n<=BigInt(X)**32n;
    let A=0,M1=0,M2=0,T=0,B2=0,B3=0,MY=0,S=0,box=0;
    for(const p of ps){if(p<=X||p>2*X)continue;const n=p+2,f=factors(n);
      if(!zOK(f[0])||new Set(f).size!==f.length)continue;
      if(f.length>3)throw Error("unexpected fourth factor");
      A++;if(f.length===1)T++;if(f.length===2)B2++;if(f.length===3){B3++;if(boxOK(f[0])&&boxOK(f[1]))box++}
      const marks=f.filter(q=>q*q<n);M1+=marks.length;M2+=marks.length*(marks.length-1)/2;
      const k=marks.filter(yOK).length;MY+=k;S+=k*((f.length-1)%2?-1:1);
    }
    let mark=0,sign=0;
    for(const q of ps){if(q>Y+1)break;if(!zOK(q)||!yOK(q))continue;
      for(let a=Math.max(q+1,Math.floor((X+2)/q)+1);a<=Math.floor((2*X+2)/q);a++){
        if(!isprime(q*a-2)||a%q===0)continue;const f=factors(a);
        if(!zOK(f[0])||new Set(f).size!==f.length)continue;
        mark++;sign+=f.length%2?-1:1;
      }
    }
    let sw=0,swbox=0;
    const rough=ps.filter(p=>p<=Y+1&&zOK(p));
    for(const s of rough){
      if(s**3<=X+2)continue;
      for(const q of rough){if(q>=s||q*q*s>max)break;
        for(const r of rough){if(r<=q)continue;if(r>=s||q*r*s>max)break;
          const p=q*r*s-2;if(p>X&&p<=2*X&&isprime(p)){sw++;if(boxOK(q)&&boxOK(r))swbox++}
        }
      }
    }
    if(T!==A-M1+2*M2/3||M2!==3*B3||T!==A-M1+(MY+S)/3||mark!==MY||sign!==S||sw!==B3||swbox!==box)throw Error("finite identity mismatch "+X);
    return {X,A,M1,M2,T,B2,B3,MY,S,box,sw,swbox,mark,sign};
  }
  return {coefficients:{a0,j2,j2y,j3,jbox,B2hi:4*j2,B3hi:4*j3,boxHi:4*jbox,M1hi:4*(j2+3*j3),independentBudget:a0-4*(j2+3*j3),coupledBudget:a0-4*(j2+j3),ChenMargin:a0-4*j3,Smodel:3*j3-j2y,Slo:-4*j2y,Shi:12*j3,directBoxK:K(lo,hi,t=>hi),directGlobalK:K(alpha,1/3,t=>(1-t)/2)},rationalCertificate:{J3UpperNumerator:bound.toString(),denominator:scale.toString(),a0Lower:"7/22",strict:true},finite:[65536,262144,1048576].map(finite)};
}
console.log(JSON.stringify(audit(),null,2));
