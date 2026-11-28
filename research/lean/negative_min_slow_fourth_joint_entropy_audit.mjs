// Exact ten-form, five-pin and product-budget audit; synthetic tuples, no asymptotic lower.
function audit(){
 const chk=(b,m)=>{if(!b)throw Error(m)};
 const mod=(x,m)=>(x%m+m)%m;
 function eg(a,b){if(!b)return[a,1n,0n];let[d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
 function crt(x,m,y,n){let[d,u]=eg(m,n);chk(d===1n,"distinct CRT pin");return mod(x+m*mod((y-x)*u,n),m*n)}
 const F=(r,q,p,t,g,d,a)=>[p-2n,p,p+q-3n,p+q-1n,p+q+g+r-4n,p+q+g+r-2n,-d-1n,-d+1n,-d-t+1n-a-1n,-d-t+1n-a+1n];
 let tuples=0,pinChecks=0,roots=0,divisions=0,collisions=0,reverseChecks=0;
 // Synthetic distinct label tuples and exact arithmetic, not prime populations.
 for(const r of [11n,13n])for(const q of [41n,43n])for(const p of [1009n,1013n])
 for(const t of [101n,103n])for(const l of [2003n,2011n])for(const s of [-1n,1n])for(const e of [-1n,1n])for(const ee of [-1n,1n])for(const d of [0n,2n,18n])for(const a of [0n,2n,36n]){
  const g=60n,sh=F(r,q,p,t,g,d,a);
  chk(new Set(sh.map(String)).size===10,"ten distinct shifts");
  const pins=[[r,2n-p-q-g],[q,1n-p],[p,1n-s],[t,d-e],[l,d+t-1n+a-ee]];
  let M=2n,x=0n;for(const [label,c] of pins){x=crt(x,M,mod(c,label),label);M*=label}
  x+=100n*M;const y=x+p-1n,Y=y+q-1n,A=Y+g+r-1n,v=x-d,z=v-t+1n,u=z-a;
  chk(sh.map(c=>String(x+c)).join()===[y-1n,y+1n,Y-1n,Y+1n,A-1n,A+1n,v-1n,v+1n,u-1n,u+1n].map(String).join(),"ten source/terminal forms");
  chk((A+1n)%r===0n&&(Y+1n)%q===0n&&(y+s)%p===0n&&(v+e)%t===0n&&(u+ee)%l===0n,"five pins");pinChecks+=5;
  chk(mod(z-(1n-e),t)===0n&&z+t-1n===v,"reverse landing");reverseChecks++;
  const nums=sh.map(c=>x+c);
  const pinAt=new Map([[r,5],[q,3],[p,s===1n?1:0],[t,e===1n?7:6],[l,ee===1n?9:8]]);
  const divided=nums.slice();for(const [label,j] of pinAt){chk(divided[j]%label===0n,"exact division");divided[j]/=label;divisions++}
  for(const ell of [17n,19n,23n,29n,31n,37n,47n]){
   const expected=new Set(sh.map(c=>String(mod(-c,ell)))).size;
   let raw=0,cofactor=0;
   for(let i=0n;i<ell;i++){
    const xx=x+M*i;const vals=sh.map(c=>xx+c);const dv=vals.slice();for(const [label,j] of pinAt)dv[j]/=label;
    if(vals.some(vv=>vv%ell===0n))raw++;if(dv.some(vv=>vv%ell===0n))cofactor++;
   }
   chk(raw===expected&&cofactor===raw,"root invariance under divided pins");roots++;if(raw<10)collisions++;
  }
  tuples++;
 }
 // Exact representative strict exponent budgets, all in units 1/100000.
 const E=100000,rows=[];
 for(const [rho,ar,aq,pt,tt,k0,xi] of [[1000,20,30,49000,500,300,100],[500,8,12,49500,200,200,80],[2000,40,80,48000,900,800,300]]){
  chk(10*(ar+aq)<rho,"tiny source margin");
  chk(pt===E/2-rho&&tt<=rho/2,"example label bound");
  chk(ar+aq+pt+tt<=E/2-k0,"four-pin product budget");
  chk(ar+aq+pt+tt+E/2+xi<E,"five-pin sieve margin");
  rows.push({rho,ar,aq,pt,tt,k0,xi});
 }
 chk(tuples>0&&collisions>0&&reverseChecks===tuples,"nonvacuity");
 return{tuples,pinChecks,roots,divisions,collisions,reverseChecks,exponentRows:rows};
}
console.log(JSON.stringify(audit(),null,2));
