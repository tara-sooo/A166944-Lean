// Finite actual-integer prefix audit, independent SPF winners vs adaptive low queries.
function auditPairs(X,V,Y,limit,slack) {
 X-=X%6;let ps=[];for(let p=5;p<=V;p++){let ok=true;for(let j=2;j*j<=p;j++)if(p%j===0){ok=false;break;}if(ok)ps.push(p);}
 const spf=new Int32Array(X+2);for(let i=2;i<=X+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=X+1)for(let j=i*i;j<=X+1;j+=i)if(!spf[j])spf[j]=i;}
 const lp=x=>x===0?Infinity:Math.min(spf[x-1],spf[x+1]);const d=p=>p-(p%6===1?1:-1);const mod=(a,p)=>(a%p+p)%p;
 const cnt={smallStop:0,medium:0,conductor:0,veto:0,firstHigh:0,secondHigh:0,regularPair:0,regularSingle:0};let maxProduct=0,maxLowDrift=0,example=null,nontrivial=0;
 for(let a=6;a<=X;a+=6){
  let x=a,known=new Map(),miss=new Map(ps.map(p=>[p,new Set()])),P=6,W=0,st="",high=[],lowD=0;
  while(true){
   const p=lp(x);
   if(p>V){
    // Terminal scan still queries every unknown small prime at x.
   }
   let win=0;
   outer:for(const r of ps){for(const c of [mod(a-x+1,r),mod(a-x-1,r)]){
    if(known.has(r)){if(known.get(r)===c){win=r;break outer;}continue;}
    const m=miss.get(r);if(m.has(c))continue;const h=1/(r-m.size);
    if(a%r===c){known.set(r,c);P*=r;if(P/6>limit){st="conductor";break outer;}win=r;break outer;}
    m.add(c);W-=Math.log(r)*Math.log1p(-h);if(W>2*Math.log(limit)+slack*Math.log(V)){st="veto";break outer;}
   }}
   if(st){cnt[st]++;break;}
   if(win){if(win!==p)throw Error("oracle low winner");x-=d(win);lowD+=d(win);continue;}
   if(x===0){cnt[high.length?"regularSingle":"smallStop"]++;break;}
   if(p<=V)throw Error("missed low winner");
   if(p<Y){cnt.medium++;break;}
   if(p>Math.sqrt(8*X)+10){cnt[high.length?"regularSingle":"smallStop"]++;break;}
   if(high.length===0){cnt.firstHigh++;high.push([x,p,lowD]);x-=d(p);continue;}
   cnt.secondHigh++;const [s,r,before]=high[0],L=lowD-before;if(r===p&&L<d(r))throw Error("same p");
   if(6*limit<Y/2&&r===p)throw Error("small conductor repeat");
   cnt.regularPair++;maxProduct=Math.max(maxProduct,P);maxLowDrift=Math.max(maxLowDrift,lowD);
   if(known.size>=2)nontrivial++;
   if(!example)example={a,s,p:r,y:x,q:p,P,L,lowD,W,discoveries:[...known.keys()]};break;
  }
  if(cnt.regularPair>0&&P<=6*limit&&lowD>2*(P-6))throw Error("low drift");
 }
 return {X,V,Y,limit,slack,cnt,maxProduct,maxLowDrift,nontrivial,example};
}
const args=[[60000,11,67,20,1],[240000,17,101,100,1],[960000,17,251,500,1],[240000,13,101,1,0.01],[960000,13,251,10000,1]];
console.log(JSON.stringify(args.map(a=>auditPairs(...a)),null,2));
