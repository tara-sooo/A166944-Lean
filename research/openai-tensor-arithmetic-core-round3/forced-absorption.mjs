const forcedAbsorption = function forcedAbsorption(){
 const ck=(x,m)=>{if(!x)throw Error(m)},mod=(a,p)=>(a%p+p)%p;
 let qs=[67,97],z=97*97,mark=new Uint8Array(z+1),ps=[];for(let p=2;p<=z;p++)if(!mark[p]){ps.push(p);if(p*p<=z)for(let j=p*p;j<=z;j+=p)mark[j]=1}
 let y=0n,M=1n;for(let p of ps){let a;if(p===2||p===3||qs.includes(p))a=0;else if(p===5)a=1;else{a=0;while(qs.some(q=>mod(a+q,p)===0||mod(a+q-2,p)===0))a++;ck(a<p,"residue");}
  let pp=BigInt(p),r=Number(mod(y,pp)),b=Number(M%pp),i=0;while((r+i*b)%p!==a)i++;ck(i<p,"CRT");y+=M*BigInt(i);M*=pp;
 }
 // Translate by full period to avoid small boundary issues.
 y+=M;function sqrt(n){let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let t=(x+n/x)/2n;if(t>=x)return x;x=t}}
 let w=sqrt(28n*y),X=6n*(w*w/48n),J=y-6n,starts=qs.map(q=>y+BigInt(q-1));ck(4n*J>=X&&3n*J<=X&&J%6n===0n,"valid cut");ck(w>BigInt(z),"w");
 let checks=0,legal=[];for(let i=0;i<qs.length;i++){let q=qs[i],x=starts[i],d=[];for(let p of ps){if(p>q*q)break;checks++;if((x-1n)%BigInt(p)===0n||(x+1n)%BigInt(p)===0n)d.push(p)}ck(d.length===1&&d[0]===q,"unique legal");ck(x-BigInt(q-1)===y,"landing");legal.push(d)}
 ck(y%6n===0n&&(y-1n)%5n===0n,"boundary");let external=[7,11].map(p=>({p,residues:starts.map(x=>Number(x%BigInt(p)))}));ck(external.every(a=>new Set(a.residues).size===qs.length),"no residue concentration");
 return {q:qs,checks,conductorDigits:String(M).length,yDigits:String(y).length,wDigits:String(w).length,cutVerified:true,uniqueLegal:legal,forcedBoundaryLabel:5,external,conductor:String(M),y:String(y),w:String(w),X:String(X),J:String(J),starts:starts.map(String),note:"Complete absorption of these two starts into the same actual crossing source y. Not the private-window cohort, not a claim that all boundary sources K=1."}
};
console.log(JSON.stringify(forcedAbsorption(),null,2));
