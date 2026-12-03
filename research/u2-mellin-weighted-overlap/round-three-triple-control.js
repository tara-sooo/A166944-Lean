"use strict";
function control(){
 const X=168690,w=43,T=5,Z=11,N=X+2;
 let sp=new Int32Array(N+1),big=new Int32Array(N+1),om=new Uint8Array(N+1),pr=[];
 for(let p=2;p<=N;p++)if(!sp[p]){pr.push(p);for(let k=p;k<=N;k+=p)if(!sp[k])sp[k]=p}
 for(let n=2;n<=N;n++){big[n]=Math.max(sp[n],big[n/sp[n]]);om[n]=1+om[n/sp[n]]}
 function factors(n){let a=[];while(n>1){a.push(sp[n]);n/=sp[n]}return a}
 function check(ok,s){if(!ok)throw Error(s)}
 const unshifted=[0,0],physical=[0,0],switched=[0,0],examples=[];
 for(let i=0;i<2;i++){const e=i===0?-1:1;
  for(let n=2;n<=X+e;n++)if(sp[n]>w&&om[n]===3){unshifted[i]++;let x=n-e;if(x>=6&&x<=X&&x%6===0&&sp[n-2*e]>T){physical[i]++;examples.push({x,side:e,n,factors:factors(n),other:factors(n-2*e)})}}
  for(let a=2;a<=Math.floor((X+e)/(w+1));a++)if(sp[a]>w&&om[a]===2)for(const h of pr){if(h>Math.floor((X+e)/a))break;if(h<big[a])continue;const n=a*h,x=n-e;if(x>=6&&x<=X&&x%6===0&&sp[n-2*e]>T)switched[i]++}
  check(switched[i]===physical[i],"triple switch");
 }
 let local=null;
 outer:for(let h of [60,30,18,12])for(let J=6*Math.ceil(X/12);J+h<=X;J+=6){
  let rows=[],rough=0,hh=0,hasSurvivor=false,hasTriple=false;
  for(let x=J+6;x<=J+h;x+=6){
   let a=x-1,b=x+1,pa=sp[a],pb=sp[b];if(Math.min(pa,pb)<=T)continue;
   rough++;if(pa>w&&pb>w)hasSurvivor=true;if(pa<=w&&pb<=w)hh++;
   if((pa>w&&om[a]===3)||(pb>w&&om[b]===3))hasTriple=true;
   rows.push({x,minus:factors(a),plus:factors(b),witness:pa<pb?["minus",pa]:["plus",pb]})
  }
  if(!hasSurvivor&&hasTriple&&hh){local={J,h,rough,hh,rows};break outer}
 }
 check(local!==null,"find actual covered window with triple");
 return {w,X,T,Z,unshifted,physical,switched,examples,local}
}
console.log(JSON.stringify(control(),null,2));
