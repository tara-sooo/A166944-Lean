// Exact simultaneous-progression levels, gateway and positive relay congruences. Finite algebra only.
function audit(){
 const ck=(b,m)=>{if(!b)throw Error(m)},mod=(a,p)=>(a%p+p)%p,E=1000000n;
 const rows=[
 [272550n,272600n,272540n,272820n,545330n,499950n,272650n],
 [272685n,272700n,272680n,272730n,545405n,499990n,272702n]
 ].map(([a,A,s,rho,d,d0,b])=>{
  const margins=[a-s,s+rho-d,d-2n*b,b-A,E-A-2n*rho,E+2n*d0-3n*A-4n*rho,2n*E+2n*d0-7n*A-4n*rho,2n*E+2n*d0-6n*A-5n*rho];
  ck(margins.every(x=>x>0n),"strict simultaneous-dispersion margins");
  ck(s<d0&&rho<d0&&d<3n*b&&A*2n<E,"fallback and high linear range");
  return{a:Number(a)/1e6,A:Number(A)/1e6,s:Number(s)/1e6,rho:Number(rho)/1e6,d:Number(d)/1e6,d0:Number(d0)/1e6,b:Number(b)/1e6,margins:margins.map(Number)};
 });
 const ps=[];for(let n=2;n<1000;n++)if(ps.every(p=>p*p>n||n%p!==0))ps.push(n);
 let phaseChecks=0,rootChecks=0,rankChecks=0,oldChecks=0,local=0,gateChecks=0;
 for(const t of ps.filter(p=>p>31&&p%4===1)){
  for(const g of [0,12,24,60,120].filter(g=>g<t-2)){
   const good=[];
   for(let r=1;r<t;r++){
    let inv=1;while(r*inv%t!==1)inv++;
    const v=mod(1+(1+g)*inv,t);
    if(!v||mod(r*v-2,t)===0||mod(2*r-3,t)===0)continue;
    // y = r(v-1)-2, intended plus at y-g
    const y=mod(r*(v-1)-2,t);
    ck(mod(y-g+1,t)===0,"plus pin");ck(mod(y-g-1,t)!==0,"opposite unit");
    ck(mod(y-g-(t-1),t)===0,"new landing");rootChecks+=3;
    for(let i=0;i<4;i++){
     const delta=[0,6,18,30][i];
     // Represent short r by an odd residue modulo 2t; y-g=0 mod4.
     const rr=r%2===1?r:r+t,h=rr+1+delta;
     const w=mod((t-1)/2-h,2*t)||2*t;
     const post=h+w-(t-1)/2;
     ck(mod(post,t)===0,"calendar landing");
     if(w>=t&&10*w<=14*t){ck(2*(post-h)>=t,"positive increment");good.push(i);}
     phaseChecks++;
    }
   }
   // Bound per prior phase, excluding at most four residues.
   for(let i=0;i<4;i++){ck(good.filter(j=>i===j).length>=Math.floor(t/5)-5,"positive phase class supply");rankChecks++}
  }
 }
 for(const q of ps.filter(p=>p>13&&p<110))for(let r=1;r<q;r++)for(let v=1;v<q;v++){
  const x=mod(r*(v-1),q),y=x-2;
  for(const g of [0,12,48]){
   const fs=[mod(r*v-2,q),mod(y-g+1,q),mod(y-g-1,q)];
   ck((fs[0]===0)===(mod(r*v,q)===2),"old root");
   ck((fs[1]===0)===(mod(r*(v-1),q)===mod(1+g,q)),"positive root");
   ck((fs[2]===0)===(mod(r*(v-1),q)===mod(3+g,q)),"negative root");local+=3;
  }
 }
 for(const r of ps.filter(p=>p>7&&p%3===2))for(let v=11;v<300;v+=12){
  const x=r*(v-1),n=r-x/2,y=x-2;
  ck(x%4===2&&y%12===0&&mod(n+2,6)===0,"canonical gateway");
  ck(mod(2*r-3,2)===1,"tick one odd clock");
  gateChecks++;
 }
 for(const p of [17,29,41,73])for(const y of [0,2,4,6,12,18])for(let t=1;t<p;t++){
  const z=mod(y-(t-1),p);
  ck((z===1||z===p-1)===(mod(t-y,p)===0||mod(t-y-2,p)===0),"old-pin conflict classes");
  oldChecks++;
 }
 return{rows,phaseChecks,rootChecks,rankChecks,oldChecks,local,gateChecks};
}
console.log(JSON.stringify(audit(),null,2));
