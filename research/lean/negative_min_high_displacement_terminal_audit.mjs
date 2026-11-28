// Finite algebra and trajectory controls; not an asymptotic test.
function audit(){
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
  const mod=(a,m)=>((a%m)+m)%m;
  const max=1600000, spf=new Int32Array(max+1),pr=[];
  for(let i=2;i<=max;i++){if(!spf[i]){spf[i]=i;pr.push(i)}for(const p of pr){if(p>spf[i]||p*i>max)break;spf[p*i]=p}}
  function factors(a){assert(a>=1&&a<=max,"factor range");let v=[];while(a>1){let p=spf[a];v.push(p);while(a%p===0)a/=p}return v}
  function next(x,n){let best=null;for(const s of [1,-1])for(const p of factors(x+s)){if(p===2)continue;let w=mod((s===1?0:p+2)-n,2*p)||2*p;if(!best||w<best.w||w===best.w&&p<best.p)best={p,w,s}}return best}
  let crtCases=0,residueChecks=0,rawCollisions=0,paths=0,highSources=0,firstHits=0,nonTwinHits=0,actualPins=0,ticks=0,complete=0,positiveIdle=0,transportSmall=0;
  for(const r of pr.filter(p=>p>=13&&p<=97))for(let g=0;g<=100;g+=2)for(const s of [1,-1]){
    const c=s===1?0:2, opp=-2*s;
    const P=(r+g-3)*(r+g-1)*(r+g+1);
    for(const ell of pr.filter(p=>p>=7&&p<=43&&p!==r)){
      let count=0;for(let u=0;u<ell;u++)if([u,r*u+opp,r*u-r+c-g-1,r*u-r+c-g+1].some(v=>mod(v,ell)===0))count++;
      assert(count<=4,"four roots");if(P%ell!==0)assert(count===4,"no collision");else {assert(count<4,"collision");rawCollisions++}residueChecks++;
    }
    for(const q of [101,103,107])for(const e of [-1,1]){
      let u0=0;while(mod(r*u0-r+c-g+e,q)!==0)u0++;
      assert(u0<q,"unique q pin");const a=(r*u0-r+c-g+e)/q;
      for(const ell of [7,11,13,17,19,23,29,31,37,41,43])if(ell!==r){
        let c1=0,c2=0;for(let t=0;t<ell;t++){let u=u0+q*t;const raw=[u,r*u+opp,r*u-r+c-g+e,r*u-r+c-g-e],div=[u,r*u+opp,a+r*t,r*u-r+c-g-e];if(raw.some(v=>mod(v,ell)===0))c1++;if(div.some(v=>mod(v,ell)===0))c2++}
        assert(c1===c2,"division preserves small-prime roots");if(P%ell!==0)assert(c2===4,"CRT four roots");crtCases++;
      }
    }
  }
  for(const R of [12000,48000,192000,768000]){
    const H=Math.floor(Math.sqrt(R)*0.7),Q=Math.max(3,Math.floor(Math.sqrt(R)/8)),z=Math.max(3,Math.floor(R**0.10));
    for(let A=Math.ceil(R/6)*6;A<=2*R;A+=6){
      let n=3-A/2, e=next(A,n);if(!e||e.p<13||e.p>R**0.35)continue;
      const r=e.p,s=e.s,c=s===1?0:2,b=s===1?0:3,x0=A-r+1,n0=n+e.w,h0=x0/2+n0;
      if(h0!==r+b||h0>=H||3+e.w-1>=H)continue;
      let u=(A+s)/r;if(!Number.isInteger(u)||u<=1||factors(u)[0]<z||factors(A-s)[0]<z)continue;
      highSources++;assert(x0===r*(u-1)+c,"anchor");
      let x=x0; n=n0;let W=0,G=0,limit=4*H,hit=false,I=0;
      while(G<=limit&&x>R/2){
        let h=x/2+n,ev=next(x,n);
        if(h>=H)throw Error("jump to first H");
        if(!ev||h+ev.w-1>=H){I=H-h;n+=I;hit=true;break}
        assert(ev.w<=2*ev.p,"calendar wait");W+=ev.w;G+=ev.p-1;x-=ev.p-1;n+=ev.w;complete++;
        assert(x===x0-G&&n===n0+W,"event identity");
        assert(24*W<=51*G+790,"suffix potential bound");
      }
      paths++;if(!hit)continue;firstHits++;ticks+=W+I;assert(x/2+n===H&&n-n0===H-h0+G/2,"height identity");
      assert(24*I>=24*(H-h0)-39*G-790,"idle lower");
      if(I>0){positiveIdle++;for(const p of [...factors(x-1),...factors(x+1)])assert(2*p>I,"last idle roughness")}
      if(G<=0.6*(H-h0))transportSmall++;
      assert(x===r*u-r+c-G,"endpoint formula");
      if(factors(x-1)[0]<Q||factors(x+1)[0]<Q)continue;
      for(const e of [-1,1]){
        const v=x+e,q=spf[v];if(q===v)continue;
        nonTwinHits++;assert(q>=Q&&q*q<=v,"semiprime pin range");if(q===r)continue;
        assert(mod(r*u-r+c-G+e,q)===0,"actual pin");actualPins++;
      }
    }
  }
  assert(paths>0&&firstHits>0&&actualPins>0&&rawCollisions>0&&transportSmall>0,"nonvacuous controls");
  return {crtCases,residueChecks,rawCollisions,paths,highSources,firstHits,nonTwinHits,actualPins,ticks,complete,positiveIdle,transportSmall};
}
console.log(JSON.stringify(audit(),null,2));
