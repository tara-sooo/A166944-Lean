// Node.js, no dependencies
function congruenceAudit(){
 const X=4096,H=512,z=9,y=5,b=19,N=2*X+2,den=16*H,num=45,sp=new Int32Array(N+1),mu=new Int8Array(N+1),om=new Uint8Array(N+1),gcd=(a,b)=>b?gcd(b,a%b):a;mu[1]=1;for(let p=2;p<=N;p++)if(!sp[p])for(let k=p;k<=N;k+=p)if(!sp[k])sp[k]=p;for(let n=2;n<=N;n++){let k=n/sp[n];om[n]=om[k]+1;mu[n]=k%sp[n]?-mu[k]:0}
 const w=n=>mu[n]&&sp[n]>z?(om[n]===2?1:om[n]===1||om[n]===3?-3:0):0;
 let actual=0,actualCong=0,model=0,modelCong=0,actualCount=0,modelCount=0,modelCongCount=0,modelAbsCong=0,actualTwin=0,modelTwin=0,patchedTwin=0;
 for(let lo=X;lo<2*X;lo+=H){
  let aa=[],bb=[];for(let n=lo+1;n<=lo+H;n++){let m=n+2;if(sp[n]===n&&sp[m]===m)actualTwin++;if(mu[n]&&sp[n]>y&&sp[n]<=b){aa.push(n);if(w(m)){actual+=den*w(m);actualCount++;if((m-2)%sp[n]===0)actualCong+=den*w(m)}}if(w(m))bb.push(m)}
  for(let n of aa)for(let m of bb){if((om[n]+om[m])%2===0||gcd(n,m)!==1)continue;const v=num*w(m);model+=v;modelCount++;if((m-2)%sp[n]===0){modelCong+=v;modelCongCount++;modelAbsCong+=Math.abs(v)}if(sp[n]===n&&sp[m]===m)modelTwin++}
  // Restoring just these true left-composite band atoms creates no twins.
  for(let n of aa)if(sp[n]===n&&sp[n+2]===n+2)patchedTwin++;
 }
 if(actual!==actualCong||modelTwin||patchedTwin||Math.abs(modelCong)>modelAbsCong)throw Error("audit");
 return {X,H,y,b,z,den,num,actualTwin,actualCount,modelCount,modelCongCount,actualSigned2Numerator:actual,actualCongSigned2Numerator:actualCong,modelSigned2Numerator:model,modelCongSigned2Numerator:modelCong,modelAbsCongNumerator:modelAbsCong,restoredBandTwinCount:patchedTwin};
}
console.log(JSON.stringify(congruenceAudit(),null,2));
