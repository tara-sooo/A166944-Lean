// Finite arithmetic checks for the unconditional protection lemma, not an asymptotic test.
function assert(x,s){if(!x)throw Error(s)}
function run(w){
 const X=6*Math.floor(w*w/48),n=X/6,lp=new Int32Array(X+2);
 for(let i=2;i<lp.length;i++)if(!lp[i]){lp[i]=i;if(i*i<lp.length)for(let j=i*i;j<lp.length;j+=i)if(!lp[j])lp[j]=i;}
 const p=new Int32Array(n+1),dest=new Int32Array(n+1);dest.fill(-1);
 let byQ=new Map(),reverseChecks=0,sameQChecks=0,phaseChecks=0,blockChecks=0,relayChecks=0,windowChecks=0;
 for(let i=1;i<=n;i++){let q=p[i]=Math.min(lp[6*i-1],lp[6*i+1]);if(q>w)continue;
  let d=(q%6===1?q-1:q+1)/6,y=dest[i]=i-d;
  assert(y>=0,"nonnegative");
  assert(6*y%q===0||(6*y+(q%6===1?-2:2))%q===0,"reverse gate");
  assert(lp[6*i-1]>=q&&lp[6*i+1]>=q,"least source");
  let a=byQ.get(q)||[];a.push(y);byQ.set(q,a);reverseChecks++;
 }
 for(let [q,a] of byQ){a.sort((x,y)=>x-y);for(let k=1;k<a.length;k++){
  assert(6*(a[k]-a[k-1])>=q-2,"same-q landing gap");
  sameQChecks++;
 }}
 const U=7,P=210,B=P/6,T=Math.max(11,Math.floor(Math.sqrt(w)));
 const root=new Int32Array(n+1);
 for(let i=0;i<=n;i++){root[i]=(i>0&&p[i]<=U)?root[dest[i]]:i;assert(Math.floor(root[i]/B)===Math.floor(i/B),"low barrier block");blockChecks++;}
 const hit=new Uint8Array(n+1),relay=new Uint8Array(n+1),badBlock=new Uint8Array(Math.floor(n/B)+1);
 for(let i=1;i<=n;i++)if(dest[i]>=0&&p[i]>=T){let y=dest[i];hit[y]=1;relay[root[y]]=1;badBlock[Math.floor(y/B)]=1;}
 for(let i=1;i<=n;i++){
  let y=root[i];if(!badBlock[Math.floor(y/B)])assert(!relay[y],"whole-block relay exclusion");
  if(relay[y])assert(badBlock[Math.floor(y/B)],"relay stays in block");
  relayChecks++;
 }
 for(let y=1;y<=n-10;y++){
  let any=false;for(let j=y;j<=y+10;j++)if(hit[j])any=true;
  if(!any)for(let i=y;i<=y+10;i++)if(root[i]===y)assert(!hit[i],"window relay exclusion");
  windowChecks++;
 }
 const lo=Math.floor(n/4),hi=Math.floor(n/2);
 for(let q of [...byQ.keys()].filter(q=>q>U&&q>=T).slice(0,60)){
  for(let b=0;b<B;b++){
   let count=0,gates=0,actual=0;
   const d=(q%6===1?q-1:q+1)/6;
   let y=lo+((b-lo)%B+B)%B;
   for(;y<=hi;y+=B){count++;if(6*y%q===0||(6*y+(q%6===1?-2:2))%q===0)gates++;
    if(y+d<=n&&p[y+d]===q&&dest[y+d]===y)actual++;
   }
   assert(actual<=gates&&gates<=2*(Math.floor(count/q)+1),"phase CRT count");
   phaseChecks++;
  }
 }
 return {w,X,U,T,reverseChecks,sameQChecks,phaseChecks,blockChecks,relayChecks,windowChecks};
}
console.log(JSON.stringify([101,401,1009,2003].map(run),null,2));