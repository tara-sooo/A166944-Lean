// Finite CRT leave-one-out and stopped support checks. Not an analytic distribution or asymptotic trajectory proof.
function audit(){
 const ck=(x,m)=>{if(!x)throw Error(m)},mod=(a,p)=>(a%p+p)%p;
 const ps=[3,5,7,11],T=24;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function crt(a,m,b,p){for(let i=0;i<p;i++)if((a+i*m)%p===b)return a+i*m;throw Error("crt")}
 const rows=ps.map(p=>{const a=[];for(let r=1;r<p;r++)for(let v=1;v<p;v++)if(r*v%p!==2%p)a.push([r,v]);ck(a.length===(p-1)*(p-2),"old source mass");return a});
 const M=4*ps.reduce((x,p)=>x*p,1);
 // A finite product space, with the same high-relative clock. r is an
 // abstract residue, NOT a prime label in this restricted alphabet.
 function path(r,v,alphabet,stop=T,cap=Infinity){
  let g=0,P=1,events=[],seen=new Set();
  const x=r*(v-1);
  for(let w=1;w<=stop;w++){
   const n=r-x/2+w;let win=0,sgn=0;
   for(const p of alphabet){
    if(mod(x-g+1,p)===0&&mod(n,2*p)===0){win=p;sgn=1;break;}
    if(mod(x-g-1,p)===0&&mod(n-p-2,2*p)===0){win=p;sgn=-1;break;}
   }
   if(win){const fresh=!seen.has(win);events.push([w,g,win,sgn,fresh]);g+=win-1;if(fresh){P*=win;seen.add(win);}if(P>cap)return{events,g,P,w,seen};}
  }return{events,g,P,w:stop,seen};
 }
 let roots=0,events=0,leaveOut=0,clock=0,stopChecks=0,wallChecks=0;
 const joint=Array(1<<ps.length).fill(0),codes=new Map(),caps=[20,80];
 for(const r4 of [1,3])for(const v4 of [3])for(const [r3,v3] of rows[0])for(const [r5,v5] of rows[1])for(const [r7,v7] of rows[2])for(const [r11,v11] of rows[3]){
  let r=r4,v=v4,m=4;
  for(const [p,a,b] of [[3,r3,v3],[5,r5,v5],[7,r7,v7],[11,r11,v11]]){r=crt(r,m,a,p);v=crt(v,m,b,p);m*=p;}
  ck(m===M&&r%2===1&&v%4===3,"base");
  const full=path(r,v,ps);roots++;events+=full.events.length;
  for(const [w,g,p,s,fresh] of full.events){
   ck(mod(2*r+2*w-g+(s===1?1:-5),p)===0,"clock divisor");
   ck(mod(r*(v-1)-g+s,p)===0,"spatial pin");clock+=2;
   if(fresh){const without=path(r,v,ps.filter(q=>q!==p),w-1);ck(without.g===g,"leave one out before first hit");leaveOut++}
  }
  let mask=0;for(let i=0;i<ps.length;i++)if(full.seen.has(ps[i]))mask|=1<<i;
  for(let s=0;s<joint.length;s++)if((s&mask)===s)joint[s]++;
  for(const cap of caps){
   const s=path(r,v,ps,T,cap),support=[...s.seen].sort((a,b)=>a-b),p=s.P,k=4*p;
   const rep=path(r%k,v%k,support,T,cap);
   ck(JSON.stringify(rep.events)===JSON.stringify(s.events)&&rep.w===s.w,"stopped replay");
   ck(s.g<2*p,"floor wall from complete support");wallChecks++;
   const key=cap+":"+p+":"+r%k+":"+v%k;
   const value=JSON.stringify([s.events,s.w]);
   if(codes.has(key))ck(codes.get(key)===value,"unique code");
   else codes.set(key,value);
   stopChecks++;
  }
 }
 let jointChecks=0;
 for(let s=0;s<joint.length;s++){let num=1n,den=1n;for(let i=0;i<ps.length;i++)if(s>>i&1){num*=BigInt(2*T);den*=BigInt((ps[i]-1)*(ps[i]-2));}
  ck(BigInt(joint[s])*den<=BigInt(roots)*num,"joint first-use bound");jointChecks++}
 // Direct CRT error bound for bivariate bad pairs, exhaustive local density.
 let densities=0;
 for(const p of [3,5,7,11,13,17,19,23,29,31]){
  let n=0;for(let r=0;r<p;r++)for(let v=0;v<p;v++)if(!r||!v||r*v%p===2%p)n++;
  ck(n===3*p-2,"three-form density");densities++;
 }
 // Exact rational exponent margins. a=.2855, c=.2856, root level .02,
 // outsider cutoff .02. Remainder R^(1-a+4d+delta).
 const a=2855,c=2856,d=200,delta=200,E=10000;
 ck(E-a+4*d+delta<E&&2*c<E&&delta<a,"strict error margins");
 const budgets=[[4000,4500,8000],[4900,4950,9800],[3000,4000,6000]].map(([b,z,t])=>{ck(z>b&&2*z<E&&t===2*b,"moment/transfer margins");return{beta:b/E,alpha:z/E,timeExponent:t/E}});
 return{roots,events,leaveOut,clock,stopChecks,wallChecks,codes:codes.size,jointChecks,densities,budgets,joint};
}
console.log(JSON.stringify(audit(),null,2));
