// Finite relaxed proxies for first-HIGH macro-word transport; not an asymptotic proof.
function audit(){
 const assert=(v,m)=>{if(!v)throw Error(m)},mod=(a,m)=>((a%m)+m)%m;
 const max=400010,spf=new Int32Array(max+1),pr=[];
 for(let i=2;i<=max;i++){if(!spf[i]){spf[i]=i;pr.push(i)}for(const p of pr){if(p>spf[i]||p*i>max)break;spf[p*i]=p}}
 function factors(a){assert(a>=1&&a<=max,"factor range");let v=[];while(a>1){let p=spf[a];v.push(p);while(a%p===0)a/=p}return v}
 function next(x,n){let best=null;for(const s of [1,-1])for(const p of factors(x+s)){if(p===2)continue;let w=mod((s===1?0:p+2)-n,2*p)||2*p;if(!best||w<best.w||w===best.w&&p<best.p)best={p,w,s}}return best}
 const Q=30,J=3,D=12;
 let roots=0,sourcePlus=0,sourceMinus=0,success=0,events=0,macro=0,small=0,repeats=0,firstPins=0,ticks=0,clockChecks=0,words=0,wallChecks=0,endpointChecks=0,pairChecks=0,contacts=0,asyncContacts=0,branchCounts=[0,0],packingChecks=0;
 for(const R of [6000,24000,96000,192000]){
 const anchors=[];
 for(let A=Math.ceil(R/6)*6;A<=2*R;A+=6){
  let n=3-A/2,e=next(A,n);if(!e||e.p<13||e.p>R**.45)continue;
  const r=e.p,s=e.s,c=s===1?0:2,b=s===1?0:3,v=(A+s)/r,x0=A-r+1,n0=n+e.w,h0=x0/2+n0;
  if(h0!==r+b||!Number.isInteger(v)||v<3||factors(v)[0]<3||factors(A-s)[0]<3)continue;
  assert(x0===r*(v-1)+c&&A===r*v-s,"anchor");roots++;if(s===1)sourcePlus++;else sourceMinus++;
  let x=x0; n=n0; let G=0,W=0,j=0,block=x,blockGain=0,priorGain=0,seen=new Set,word=[],blocks=[],stateList=[],stop=false;
  for(let k=0;k<80&&x>R/2;k++){
   const ev=next(x,n);if(!ev||x-ev.p+1<=R/2)break;
   const {p,w,s:sign}=ev, h=x/2+n,bs=sign===1?0:3;
   assert((x+sign)%p===0&&(2*h0+2*(W+w)-G+1-2*bs)%p===0,"exact eligibility");
   assert(w>=1&&w<=2*p,"wait");clockChecks++;
   if(p>5){
    blocks.push(blockGain);word.push([p,sign]);j++;macro++;
    if(p===r||seen.has(p))repeats++;else{seen.add(p);firstPins++;assert(mod(r*(v-1)+c-priorGain+sign,p)===0,"first pin");}
    block=x-p+1;blockGain=0;
   }else{small++;blockGain+=p-1;assert(Math.floor(x/Q)===Math.floor((x-p+1)/Q)&&Math.floor(block/Q)===Math.floor((x-p+1)/Q)&&blockGain<Q,"small wall");wallChecks++;}
   for(let t=0;t<w;t++)if(stateList.length<300)stateList.push([x,n+t]);
   x-=p-1;n+=w;G+=p-1;W+=w;priorGain=G;events++;ticks+=w;
   assert(x===x0-G&&x/2+n===h0+W-G/2,"signed height");
   assert(24*W<=51*G+790,"completed wait");
   assert(G===word.reduce((z,w)=>z+w[0]-1,0)+blocks.reduce((z,d)=>z+d,0)+blockGain,"word displacement");words++;
   if(j>=J&&G>D){stop=true;break}
  }
  if(!stop)continue;success++;
  assert(j>=J&&G>D,"combined stop");endpointChecks++;
  if(anchors.length<100)anchors.push({x0,n0,r,s,G,W,states:stateList.concat([[x,n]])});
  // Separate finite stopped relay with smaller proxy thresholds, not asymptotic.
  x=x0;n=n0;let gg=0,ww=0;
  while(gg<40&&ww<80&&x>R/2){let ev=next(x,n);if(!ev||x-ev.p+1<=R/2)break;
   if(ww+ev.w>80){ww=80;break}gg+=ev.p-1;ww+=ev.w;x-=ev.p-1;n+=ev.w;
  }
  if(ww>=80||gg>=40){branchCounts[gg>=40?1:0]++;assert(gg>=40||ww===80,"stopped relay");}
 }
 // Compare actual contacts with the necessary exact near-anchor conditions.
 const E=Math.max(0,...anchors.map(a=>a.G)),T=Math.max(0,...anchors.map(a=>a.W));
 for(let i=0;i<anchors.length;i++)for(let j=i+1;j<anchors.length;j++){
  let a=anchors[i],b=anchors[j];if(a.s!==b.s)continue;
  const d=b.x0-a.x0;assert(b.n0-a.n0===b.r-a.r-d/2,"clock difference");pairChecks++;
  let keys=new Map(a.states.map(([x,n],i)=>[`${x},${n}`,i]));
  let hits=b.states.filter(([x,n])=>keys.has(`${x},${n}`));
  if(hits.length){contacts++;assert(Math.abs(d)<=E&&Math.abs(b.r-a.r-d/2)<=T,"contact envelope");if(hits.some(([x,n])=>n-a.n0!==n-b.n0))asyncContacts++;}
  if(a.r===b.r&&Math.abs(d)<a.r){assert(d===0,"same prime separation");packingChecks++;}
 }
 }
 assert(roots>0&&sourcePlus>0&&sourceMinus>0&&success>0&&macro>0&&small>0&&repeats>0&&pairChecks>0&&branchCounts[0]+branchCounts[1]>0,"nonvacuity");
 return {roots,sourcePlus,sourceMinus,success,events,macro,small,repeats,firstPins,ticks,clockChecks,words,wallChecks,endpointChecks,pairChecks,contacts,asyncContacts,branchCounts,packingChecks};
}
console.log(JSON.stringify(audit(),null,2));
