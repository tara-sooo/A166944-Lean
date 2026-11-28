// Finite actual three-HIGH proxy and synthetic far-pair checks; no asymptotic density assertion.
function audit(){
 const chk=(b,m)=>{if(!b)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 const max=1200000,spf=new Int32Array(max+1);
 for(let i=2;i<=max;i++)if(!spf[i])for(let j=i;j<=max;j+=i)if(!spf[j])spf[j]=i;
 function factors(n){let z=[];while(n>1){const p=spf[n];chk(p>0,"factor range");z.push(p);while(n%p===0)n/=p;}return z}
 function event(x,h){let n=h-x/2,ans=null;for(const e of [-1,1])for(const p of factors(x+e)){const w=mod((e===1?0:p+2)-n,2*p)||2*p;if(!ans||w<ans.w||(w===ans.w&&p<ans.p))ans={p,e,w}}return ans&&{...ans,x:x-ans.p+1,h:h+ans.w-(ans.p-1)/2}}
 const F=(r,q,p,d=0)=>[p-2+d,p+d,p+q-3+d,p+q-1+d,p+q+r-4+d,p+q+r-2+d];
 const rows=[],seen=new Set();let births=0,events=0;
 for(let A=6006;A<max-2;A+=6){
   births++;const a=event(A,3);if(!a||a.e!==1||a.h!==a.p||a.x<100)continue;
   const b=event(a.x,a.h);if(!b||b.e!==1||b.h!==b.p||b.p<=a.p||b.x<100)continue;
   const c=event(b.x,b.h);if(!c||c.h!==c.p+(c.e===1?0:3)||c.p<=b.p||c.x<100)continue;
   const key=c.x+":"+c.h;if(seen.has(key))continue;seen.add(key);events+=3;
   const r=a.p,q=b.p,p=c.p,x=c.x,s=c.e,bs=s===1?0:3,forms=F(r,q,p);
   chk(mod(x-(1-s),p)===0&&mod(x+p-1,q)===0&&mod(x+p+q-2,r)===0,"three pins");
   chk(forms.map(t=>x+t).join() === [b.x-1,b.x+1,a.x-1,a.x+1,A-1,A+1].join(),"six shifts");
   rows.push({A,r,q,p,x,s,bs,forms,h:c.h});
 }
 rows.sort((a,b)=>a.x-b.x);
 let pairs=0,sameLabel=0,sharedPins=0,rootChecks=0;
 // Wide finite buffer so the sparse three-HIGH proxy has nonvacuous pair checks.
 const J=100000;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length&&rows[j].x-rows[i].x<=J;j++){
   const a=rows[i],b=rows[j];if(a.s!==b.s)continue;pairs++;
   const d=b.x-a.x,sh=[...a.forms,...b.forms.map(v=>v+d)];
   if(a.p===b.p){chk(d%a.p===0&&d>=a.p,"same label spacing");sameLabel++;}
   const pins=[[a.r,2-a.p-a.q],[a.q,1-a.p],[a.p,1-a.s],
     [b.r,2-b.p-b.q-d],[b.q,1-b.p-d],[b.p,1-b.s-d]];
   const M=new Map();for(const [p,c] of pins){const v=mod(c,p);chk(mod(a.x,p)===v,"joint pin");if(M.has(p)){chk(M.get(p)===v,"shared prime consistency");sharedPins++;}else M.set(p,v);}
   for(const l of [5,7,11,13,17,19,23,29,31])if(!M.has(l)){
     const roots=new Set(sh.map(c=>mod(-c,l)));let brute=0;for(let u=0;u<l;u++)if(sh.some(c=>mod(u+c,l)===0))brute++;
     chk(roots.size===brute,"local root count");rootChecks++;
   }
 }
 let crossings=0,ticks=0,clockChecks=0,roughChecks=0,firstHeightChecks=0,largeRecords=0,resetCrossings=0;
 for(const a of rows){
   let x=a.x,h=a.h,G=0,W=0,highest=Math.max(h,(3*a.p+(a.s===1?-3:3))/2);
   for(let j=0;j<1000&&x>100&&G<=120;j++){
     const v=event(x,h);if(!v)break;const u=W+v.w;
     chk(mod(2*(a.p+a.bs)+2*u-G-2+3*v.e,v.p)===0&&mod(x+v.e,v.p)===0,"clock and spatial factor");clockChecks+=2;
     for(const e of [-1,1])for(const l of factors(x+e)){chk(v.w<=2*l,"full wait roughness");roughChecks++;}
     const target=2*highest+10;
     if(h<target&&h+v.w-1>=target){chk(v.w>=target-h+1,"first height during idle");firstHeightChecks++;}
     if(v.p>4*(a.p+160)){chk(h+v.w-1>highest,"record before large jump");largeRecords++;if(v.h<=3)resetCrossings++;}
     highest=Math.max(highest,h+v.w-1,v.h);G+=v.p-1;W=u;x=v.x;h=v.h;ticks+=v.w;
     chk(h===a.h+W-G/2&&x===a.x-G,"exact displacement");if(G>120){crossings++;break;}
   }
 }
 let synthetic=0,syntheticShared=0,syntheticRootChecks=0;
 for(const r of [11,13])for(const q of [41,43])for(const p of [1009,1013])
 for(const rr of [11,17])for(const qq of [41,47])for(const pp of [5003,5009])for(let d=-8;d<=8;d+=2){
   const sh=[...F(r,q,p),...F(rr,qq,pp,d)];chk(new Set(sh).size===12,"synthetic far shifts");
   synthetic++;if(r===rr||q===qq)syntheticShared++;
   for(const l of [13,17,19,23,29,31]){const roots=new Set(sh.map(c=>mod(-c,l)));let brute=0;for(let u=0;u<l;u++)if(sh.some(c=>mod(u+c,l)===0))brute++;chk(roots.size===brute,"synthetic local count");syntheticRootChecks++;}
 }
 chk(rows.length>0&&pairs>0&&crossings>0&&syntheticShared>0,"nonvacuity");
 return {births,anchors:rows.length,events,pairs,sameLabel,sharedPins,rootChecks,crossings,ticks,clockChecks,roughChecks,firstHeightChecks,largeRecords,resetCrossings,synthetic,syntheticShared,syntheticRootChecks};
}
console.log(JSON.stringify(audit(),null,2));
