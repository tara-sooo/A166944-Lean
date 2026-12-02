function patternAudit(){
 const A=(b,m)=>{if(!b)throw Error(m)},d=q=>q%6===1?q-1:q+1;
 const w=8009,X=6*Math.floor(w*w/48),spf=new Int32Array(X+2);
 for(let i=2;i<spf.length;i++)if(!spf[i]){spf[i]=i;for(let j=i*i;j<spf.length;j+=i)if(!spf[j])spf[j]=i;}
 const p=x=>Math.min(spf[x-1],spf[x+1]);
 function lab(x){let a=[];for(let z of [x-1,x+1])while(z>1){let q=spf[z];if(q<=w)a.push(q);while(z%q===0)z/=q;}return a.sort((a,b)=>a-b);}
 let counts=[];
 for(let [h,H,B,t,offset,strict] of [[72,24,19,17,42,false],[96,24,19,17,54,false],[120,24,19,17,72,true],[120,24,19,19,72,false],[90,18,13,17,48,false]]){
  let count=0,ex=null,phaseCount=0;
  for(let v=6*Math.ceil(X/4/6)+h;v<=X/3-h;v+=6){
   if(v%5!==4||v%11!==1||v%t!==0)continue;phaseCount++;
   let J=v-offset,u=v+d(t),x=v-6,y=v-12;
   if(u>J+h||y<=J+H)continue;
   let av=lab(v),au=lab(u);
   if(!av.includes(5)||!av.includes(11)||!au.includes(t))continue;
   let internal=av.filter(q=>d(q)<v-J);
   if(internal.join(",")!=="5,11")continue;
   if(p(x)>w||p(y)>w||d(p(x))<x-J||d(p(y))<y-J)continue;
   if(strict&&(p(x)<=2*h||p(y)<=2*h||av.some(q=>q!==5&&q!==11&&q<=2*h)))continue;
   let trap=z=>z<=J+H||p(z)<=w&&d(p(z))>=z-J;
   function old(z){if(trap(z)||p(z)>w)return false;let y=z-d(p(z));return trap(y)&&!lab(z).some(q=>q<=B&&!trap(z-d(q)));}
   function degree(z){return new Set(lab(z).filter(q=>q<=B).map(d)).size;}
   const removed=z=>old(z)&&degree(z)<=1;
   A(trap(x)&&trap(y)&&!trap(v)&&old(v)&&degree(v)===2&&!removed(v),"gate pattern");
   if(trap(u)||removed(u))continue;
   A(!trap(v)&&!removed(v),"safe one-step");
   count++;if(!ex)ex={J,h,H,B,u,v,x,y,pX:p(x),pY:p(y),uLabels:au,vLabels:av,degreeV:degree(v)};
  }
  counts.push({h,H,B,t,offset,strict,phaseCount,count,example:ex});
 }
 // Construct exact simultaneous local admissibility of finite branch tuples.
 const tupleTests=[];
 for(let qs of [[17,347],[17,347,2657]]){
  const offsets=qs.map(d),roots=offsets.flatMap(a=>[0,6,12].flatMap(t=>[a+t-1,a+t+1]));
  A(new Set(roots).size===6*qs.length,"distinct forms");
  let primes=[];for(let i=5;i<=6*qs.length+17;i++)if(spf[i]===i)primes.push(i);for(let q of qs)if(!primes.includes(q))primes.push(q);
  let checks=[];
  for(let q of primes){
   let choices=[];
   for(let s=0;s<q;s++){
    if(q===5&&!offsets.every(a=>(s-a)%q===-1||(s-a)%q===4))continue;
    if(q===11&&!offsets.every(a=>(s-a-1)%q===0))continue;
    if(qs.includes(q)&&s!==1&&s!==q-1)continue;
    if(q===5||q===11){
     if(!offsets.every(a=>[6,12].every(t=>(s-a-t-1)%q!==0&&(s-a-t+1)%q!==0)))continue;
    }else if(roots.some(a=>(s-a)%q===0))continue;
    choices.push(s);
   }
   A(choices.length>0,"local admissibility "+q);
   checks.push({q,count:choices.length,one:choices[0]});
  }
  tupleTests.push({qs,offsets,checks});
 }
 return {w,X,counts,tupleTests};
}
console.log(JSON.stringify(patternAudit(),null,2));
