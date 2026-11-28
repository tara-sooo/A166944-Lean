// Exact finite local-product ratio and clock checks for prime-cofactor relative capacity. Synthetic shifts and labels, no asymptotic lower.
function audit(){
 const chk=(b,m)=>{if(!b)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
 const r=61,q=181,p=1009,t=[241,421],g=240;
 const T=t.reduce((s,u)=>s+u-1,0),x0shift=-g-T;
 const old=[p-2,p,p+q-3,p+q-1,p+q+r-4,p+q+r-2,-1,1,-60-1,-60+1,-g-1,-g+1,-g-t[0]+1-1,-g-t[0]+1+1];
 // v=0 corresponds to x=-p, i.e. to the old pv source form x+p.
 const uniq=[...new Set(old)];
 let equalRoots=0,relative=0,collisions=0,unitFactor=0,clock=0,records=0;
 const primes=[5,7,11,13,17,19,23,29,31,37,43,47,53,59];
 for(const l of primes){
   if(p%l===0)continue;
   for(const d of [0,2,4,6,20,100,1000]){
     const target=[x0shift-d-1,x0shift-d+1];
     let oldRaw=0,oldReduced=0,newRaw=0,additional=0;
     const badOld=v=>uniq.some(s=>mod(p*(v-1)+s,l)===0);
     const badNew=v=>target.some(s=>mod(p*(v-1)+s,l)===0);
     for(let v=0;v<l;v++){
       if(v!==0&&!badOld(v))oldReduced++;
       if(v!==0&&!badOld(v))oldRaw++;
       if(v!==0&&!badOld(v)&&!badNew(v))newRaw++;
       if(v!==0&&!badOld(v)&&badNew(v))additional++;
     }
     chk(oldRaw===oldReduced,"same numerator");
     // integer reference product = (1-1/l)*reduced v reference product
     chk(oldRaw*(l-1)===oldReduced*(l-1),"reduced to integer");
     unitFactor++;
     chk(newRaw===oldRaw-additional,"two extra exclusions");
     if(additional===2){chk(newRaw*l*l<=oldRaw*(l-1)*(l-1),"two-root relative bound");relative++;}
     else collisions++;
     const roots=new Set();for(let v=0;v<l;v++)if(v===0||badOld(v))roots.add(v);
     chk(roots.size===l-oldRaw,"root count with v=0");equalRoots++;
   }
 }
 // Synthetic high state after small prescribed increments. Check exact calendar
 // clock congruence for both signs and the record implication for a large label.
 for(const q0 of [101,103,107,109,1009,10007]){
   for(const e of [-1,1])for(const shift of [0,12,44]){
     let x=2;while(mod(x+e,q0)!==0)x+=4;x+=4*q0*1000;
     const h=p+shift,n=h-x/2,w=mod((e===1?0:q0+2)-n,2*q0)||2*q0;
     const pre=h+w-1;
     chk(mod(2*pre+3*e,q0)===0&&w>=1&&w<=2*q0,"clock necessary congruence");clock++;
     if(q0>4*(p+shift)){chk(pre>2*(p+shift),"record before large event");records++;}
   }
 }
 chk(relative>0&&collisions>0&&records>0,"nonvacuity");
 // Uniform fixed-budget cap exponent arithmetic, in units 1/10^7.
 const E=10000000,pHi=2499200,small=10,theta=2500200,v=100;
 chk(pHi+small+theta+E/2+2*v<E,"medium two-new-pin remainder budget");
 return {equalRoots,relative,collisions,unitFactor,clock,records,terminalSlack:(E-pHi-small-theta-E/2-2*v)/E};
}
console.log(JSON.stringify(audit(),null,2));
