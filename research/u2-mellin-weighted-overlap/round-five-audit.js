"use strict";
function audit(){
 const N=2000003,sp=new Int32Array(N+1),om=new Uint8Array(N+1);
 for(let p=2;p<=N;p++)if(!sp[p])for(let n=p;n<=N;n+=p)if(!sp[n])sp[n]=p;
 for(let n=2;n<=N;n++)om[n]=1+om[n/sp[n]];
 const ck=(v,m)=>{if(!v)throw Error(m)},mod=(x,m)=>(x%m+m)%m,lp=n=>n===1?Infinity:sp[n];
 function fp(X,n,d){let k=Math.floor(X**(n/d)),m=BigInt(X)**BigInt(n);while(BigInt(k+1)**BigInt(d)<=m)k++;while(BigInt(k)**BigInt(d)>m)k--;return k}
 function labels(A,w){let a=[];for(let s of [-1,1]){let n=A+s;while(n>1){let l=sp[n];if(l>w)break;a.push({l,s});while(n%l===0)n/=l}}return a}
 function event(A,t,w){let win=null;for(let {l,s} of labels(A,w)){let at=t+1+mod((s===1?0:l+2)-t-1,2*l);if(!win||at<win.at||at===win.at&&l<win.l)win={A,t,l,s,at,B:A-l+1,slow:4*(at-t)>l-1}}return win}
 function tick(A,t,w){let a=labels(A,w);if(!a.length)return null;for(let at=t+1;;at++){let win=null;for(let {l,s} of a)if(mod(at-(s===1?0:l+2),2*l)===0&&(!win||l<win.l))win={l,s,at};if(win)return win}}
 const rows=[];
 for(let X of [10000,100000,1000000])for(let mode of ["semiprime","prime"]){
  let a=fp(X,251,1000),b=fp(X,69,200),c=fp(X,249,500),w=mode==="semiprime"?b:fp(X,2,5),low=mode==="semiprime"?a:Math.max(3,fp(X,1,8)),cut=Math.max(7,fp(X,17,100));
  let stat={X,mode,w,low,cut,starts:0,nonempty:0,zero:0,events:0,ticks:0,visits:0,multiVisit:0,skips:0,aligned:0,nextU:0,small:0,large:0,slow:0,keys:0,rawOffsets:0,examples:{}},all=new Set();
  function point(x){if(x<=X||x>2*X||x%6)return null;let n=x+1,m=x-1,u=sp[m];if(u<=low||u>w)return null;if(mode==="prime")return sp[n]===n&&n>w?{x,u,v:m/u}:null;
   let q=sp[n],r=n/q,v=m/u;if(om[n]!==2||q<=b||q>c||r<=q||om[m]!==2||v<=u)return null;ck(u<q&&q<r&&r<v,"order");return {x,q,r,u,v}
  }
  for(let M=6*(Math.floor(X/6)+1);M<=2*X;M+=6){
   let p=Math.min(lp(M-1),lp(M+1));if(p<=w||p*p>M+1)continue;
   let f=event(M,3-M/2,p);ck(f&&f.l===p,"first");stat.starts++;let path=[],A=f.B,t=f.at,start=A;
   while(A>0){let e=event(A,t,w);if(!e)break;if(stat.ticks<3000){let v=tick(A,t,w);ck(v.l===e.l&&v.s===e.s&&v.at===e.at,"tick");stat.ticks++}path.push(e);A=e.B;t=e.at}
   if(!path.length)continue;stat.nonempty++;stat.events+=path.length;if(!A)stat.zero++;
   let terminal=A,seen=new Set(),keys=new Map(),offsets=new Set(),vg=0,nv=0,na=0,ab=0;
   for(let j=0;j<path.length;j++){let e=path[j],{A,B,l,s}=e;if(A<=X||B>=2*X)continue;
    let el=labels(A,w);if(l>=2*(low+1)+1)ab+=el.filter(v=>v.l>low).length*(Math.floor((l-1)/(low+1))+1);
    for(let x=6*Math.floor(A/6);x>B;x-=6){let f=point(x);if(!f)continue;ck(!seen.has(x),"disjoint");seen.add(x);all.add(x);let d=A-x,u=f.u;
     let example=()=>({M,p,w,terminal,event:e,point:f,d,eligible:el});
     if(!d){ck(l>=u&&s===-1&&(mode==="prime"||l===u&&el.length===1),"visit");stat.visits++;nv++;vg+=l-1;if(el.length>1){stat.multiVisit++;stat.examples.multiVisit??=example()}continue}
     stat.skips++;ck(d>=2&&d%2===0&&d<=l-3&&l!==u&&d+s!==1,"skip geometry");
     let res=mod(-d-s,l);ck(res>=2&&res<=l-3&&res%2===0&&x%l===res&&(x-1)%u===0,"residue");
     if(mode==="semiprime")ck(l!==f.q&&(x+1)%f.q===0,"q");
     let aligned=el.some(v=>v.l===u);ck(aligned===(d%u===0||(d+2)%u===0),"alignment");
     if(aligned){na++;stat.aligned++;ck(d>=2*u-2&&l>=2*u+1&&(!e.slow||l-1<8*u),"aligned bound");stat.examples.aligned??=example()}
     if(j+1<path.length&&path[j+1].l===u&&B===x-2)stat.nextU++;
     if(e.slow)stat.slow++;let type=l<=cut?"small":"large";stat[type]++;stat.examples[type]??=example();
     let key=[f.q||1,u,l,res].join(":"),sites=keys.get(key)||[];sites.push(x);keys.set(key,sites);offsets.add([f.q||1,u,l,s,d].join(":"))
    }
   }
   let direct=[];for(let x=6*(Math.floor(Math.max(X,terminal)/6)+1);x<=Math.min(2*X,start);x+=6)if(point(x))direct.push(x);ck(direct.length===seen.size&&direct.every(x=>seen.has(x)),"same path coverage");
   ck(nv*low<=vg&&na<=ab,"visit/alignment packing");
   for(let [key,xs] of keys){let [q,u,l,res]=key.split(":").map(Number),m=6*q*u*l;ck(xs.every(x=>(x-xs[0])%m===0&&x%l===res),"CRT spacing");ck(xs.length<=1+Math.floor((Math.max(...xs)-Math.min(...xs))/m),"exact capacity")}
   stat.keys+=keys.size;stat.rawOffsets+=offsets.size;ck(keys.size<=offsets.size,"dedup")
  }
  ck(stat.skips===stat.small+stat.large,"split");stat.distinctCenters=all.size;rows.push(stat)
 }
 let R=3,records=0,nonTwinRecords=0,maxRecord=0;
 for(let M=6;M<=N-3;M+=6){let p=Math.min(lp(M-1),lp(M+1));if(p<=R)continue;let e=event(M,3-M/2,p);ck(e&&e.l===p,"record first");let A=e.B,t=e.at;while(A>0){let v=event(A,t,R);if(!v)break;A=v.B;t=v.at}ck(A===0,"record zero");records++;if(p*p<=M+1)nonTwinRecords++;maxRecord=M;R=p}
 return {rows,recordControl:{records,zero:records,nonTwinRecords,maxRecord}}
}
console.log(JSON.stringify(audit(),null,2));
