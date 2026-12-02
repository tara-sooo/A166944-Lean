import {readFileSync} from 'node:fs';
function materialize(fixtures){
 const A=(b,m)=>{if(!b)throw Error(m)},mod=(a,p)=>(a%p+p)%p;
 function primes(n){let a=new Uint8Array(n+1),s=[];for(let i=2;i<=n;i++)if(!a[i]){s.push(i);for(let j=i*i;j<=n;j+=i)a[j]=1;}return s;}
 function inv(a,p){let x=0,y=1,b=p;while(a){let q=Math.floor(b/a);[b,a]=[a,b-q*a];[x,y]=[y,x-q*y];}A(b===1,"inverse");return mod(x,p);}
 return fixtures.map(f=>{
  let {k,h,H,B,labels,offsets,leafOffsets,marks}=f,D=[0,...offsets],pins=new Map(),roots=leafOffsets.flatMap(a=>[a-1,a+1,a+5,a+7,a+11,a+13]),small=primes(2*h);
  for(let i=2;i<2*k;i++){let q=labels[i-2];pins.set(q,mod(D[i>>1]+1,q));}
  let M=1n,s=0n;
  function add(p,a){let P=BigInt(p),c=mod((a-Number(s%P))*inv(Number(M%P),p),p);s+=M*BigInt(c);M*=P;}
  for(let p of small){
   let a;
   if(p===2||p===3)a=0;
   else if(p===5||p===11)a=mod(leafOffsets[0]-1,p);
   else if(pins.has(p))a=pins.get(p);
   else{let forbidden=new Set(roots.map(t=>mod(t,p)));for(a=0;forbidden.has(a);a++);A(a<p,"CRT admissible");}
   add(p,a);
  }
  let all=primes(4*h);A(marks.every(q=>q>2*h&&q<=4*h&&all.includes(q))&&new Set(marks).size===2*k,"marked primes");
  for(let i=0;i<2*k;i++)add(marks[i],mod(leafOffsets[i>>1]+(i%2===0?7:11),marks[i]));
  const bits=M.toString(2).length,w=1n<<BigInt(bits),X=6n*(w*w/48n),base=X/4n+BigInt(2*h),u=s+(base-s+M-1n)/M*M,J=u-BigInt(6*Math.floor(3*h/24));
  A(J>=X/4n&&J<=X/3n&&u<=X&&u%6n===0n&&J%6n===0n,"macroscopic cut");
  let checks=0;
  for(let i=2;i<2*k;i++){let q=labels[i-2],x=u-BigInt(D[i>>1]),y=u-BigInt(D[i]);A((x-1n)%BigInt(q)===0n&&x-y===BigInt(q-1)&&q<=B&&y>J+BigInt(H)&&x-J>BigInt(q+1),"actual edge");}
  for(let i=0;i<k;i++){
   let v=u-BigInt(leafOffsets[i]),x=v-6n,y=v-12n;
   A(x>J+BigInt(H)&&y>J+BigInt(H)&&v<=J+BigInt(h),"geometry");
   for(let p of small){let P=BigInt(p),div=z=>(z-1n)%P===0n||(z+1n)%P===0n;A(div(v)===(p===5||p===11)&&!div(x)&&!div(y),"actual small factors");checks++;}
   A((x-1n)%BigInt(marks[2*i])===0n&&(y+1n)%BigInt(marks[2*i+1])===0n&&BigInt(marks[2*i+1])<w,"seed composite");
  }
  return {k,modulusBits:bits,sourceBits:u.toString(2).length,cutHeight:Number(u-J),smallPrimeLeafChecks:checks,leafOffsets,actualIntegerConstruction:true,sourceResidueHex:s.toString(16),modulusHex:M.toString(16)};
 });
}
console.log(JSON.stringify(materialize(JSON.parse(readFileSync(new URL('./crt-tree-results.json',import.meta.url),'utf8')).slice(0,2)),null,2));
