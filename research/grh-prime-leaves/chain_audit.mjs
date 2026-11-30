// Finite prescribed-chain diagnostics. All reverse children factored/enumerated, no GRH test.
function chainAudit(){
 function check(c,m){if(!c)throw Error(m);}
 const mod=(n,p)=>(n%p+p)%p;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function inv(a,p){let b=p,x=1,y=0;while(b){let t=Math.floor(a/b);[a,b]=[b,a-t*b];[x,y]=[y,x-t*y];}check(a===1,"inverse");return mod(x,p);}
 const maxT=12000,configs=[{P:30,Y:5,a:12,qs:[211],z:101},{P:30,Y:5,a:12,qs:[211,241],z:101},{P:30,Y:5,a:12,qs:[211,241,271],z:101}];
 for(const c of configs){
  let R=c.a,M=c.P,D=0;const offsets=[0];
  for(const q of c.qs){check(gcd(M,q)===1&&q%c.P===1,"phase");let k=mod(mod(D-1-R,q)*inv(M%q,q),q);R+=M*k;M*=q;D+=q-1;offsets.push(D);}
  c.R=R;c.M=M;c.offsets=offsets;
 }
 const N=Math.ceil(Math.sqrt(Math.max(...configs.map(c=>c.R+c.M*maxT))+100000))+10;
 const mark=new Uint8Array(N+1),primes=[];
 for(let p=2;p<=N;p++)if(!mark[p]){primes.push(p);if(p*p<=N)for(let i=p*p;i<=N;i+=p)mark[i]=1;}
 function lpf(n){for(const p of primes){if(p*p>n)break;if(n%p===0)return p;}return n;}
 function factors(n){const out=[];for(const p of primes){if(p*p>n)break;if(n%p===0){out.push(p);do{n/=p;}while(n%p===0);}}if(n>1)out.push(n);return out;}
 const label=n=>Math.min(lpf(n-1),lpf(n+1)),d=q=>q%6===1?q-1:q+1;
 function reverse(v){
  const out=[];
  for(const p of new Set([...factors(v),...factors(v-2),...factors(v+2)])){
   if(p<5||p>Math.sqrt(v)+2)continue;
   if(p%6===1&&v%p!==0&&(v-2)%p!==0)continue;
   if(p%6===5&&v%p!==0&&(v+2)%p!==0)continue;
   const s=v+d(p);if(label(s)===p)out.push(s);
  }
  return out.sort((a,b)=>a-b);
 }
 const result=[];
 for(const c of configs){
  let pins=0;
  for(let j=0;j<c.qs.length;j++)for(let i=0;i<c.offsets.length;i++){
   const q=c.qs[j],v=mod(c.R-c.offsets[i],q);check(v===mod(-1+c.offsets[j]-c.offsets[i],q),"pin identity");
   check((v===1||v===q-1)===(i===j),"source unique");check((v===0||v===2)===(i===j+1),"inverse unique");pins+=2;
  }
  let tested=0,rough=0,primeSeeds=0,isolated=0,examples=[];
  for(let t=1;t<=maxT;t++){
   const B=c.R+c.M*t,vs=c.offsets.map(D=>B-D);tested++;
   let ok=true;
   for(let i=0;i<c.qs.length&&ok;i++){
    let q=c.qs[i];
    for(const p of primes){if(p>=q)break;if((vs[i]-1)%p===0||(vs[i]+1)%p===0){ok=false;break;}}
    if(ok)check((vs[i]+1)%q===0,"pinned neighbor");
   }
   if(!ok)continue;
   for(const p of primes){if(p>c.z)break;if((vs.at(-1)-1)%p===0||(vs.at(-1)+1)%p===0){ok=false;break;}}
   if(!ok)continue;rough++;
   if(lpf(B-1)!==B-1)continue;primeSeeds++;
   for(let i=0;i<c.qs.length;i++)check(label(vs[i])===c.qs[i]&&vs[i]-d(c.qs[i])===vs[i+1],"actual edge");
   const children=vs.map(reverse);
   if(children.every((arr,i)=>i===0?arr.length===0:arr.length===1&&arr[0]===vs[i-1])){
    isolated++;if(examples.length<3)examples.push({B,vertices:vs,labels:vs.map(label),children,t});
   }
  }
  result.push({...c,pins,tested,rough,primeSeeds,isolated,examples});
 }
 return {N,result};
}
const expected={
  "N": 2227375,
  "result": [
    {
      "P": 30,
      "Y": 5,
      "a": 12,
      "qs": [
        211
      ],
      "z": 101,
      "R": 2742,
      "M": 6330,
      "offsets": [
        0,
        210
      ],
      "pins": 4,
      "tested": 12000,
      "rough": 461,
      "primeSeeds": 257,
      "isolated": 92,
      "examples": [
        {
          "B": 135672,
          "vertices": [
            135672,
            135462
          ],
          "labels": [
            211,
            135461
          ],
          "children": [
            [],
            [
              135672
            ]
          ],
          "t": 21
        },
        {
          "B": 420522,
          "vertices": [
            420522,
            420312
          ],
          "labels": [
            211,
            379
          ],
          "children": [
            [],
            [
              420522
            ]
          ],
          "t": 66
        },
        {
          "B": 1040862,
          "vertices": [
            1040862,
            1040652
          ],
          "labels": [
            211,
            347
          ],
          "children": [
            [],
            [
              1040862
            ]
          ],
          "t": 164
        }
      ]
    },
    {
      "P": 30,
      "Y": 5,
      "a": 12,
      "qs": [
        211,
        241
      ],
      "z": 101,
      "R": 1015542,
      "M": 1525530,
      "offsets": [
        0,
        210,
        450
      ],
      "pins": 12,
      "tested": 12000,
      "rough": 67,
      "primeSeeds": 29,
      "isolated": 1,
      "examples": [
        {
          "B": 3372436842,
          "vertices": [
            3372436842,
            3372436632,
            3372436392
          ],
          "labels": [
            211,
            241,
            281
          ],
          "children": [
            [],
            [
              3372436842
            ],
            [
              3372436632
            ]
          ],
          "t": 2210
        }
      ]
    },
    {
      "P": 30,
      "Y": 5,
      "a": 12,
      "qs": [
        211,
        241,
        271
      ],
      "z": 101,
      "R": 130685592,
      "M": 413418630,
      "offsets": [
        0,
        210,
        450,
        720
      ],
      "pins": 24,
      "tested": 12000,
      "rough": 3,
      "primeSeeds": 0,
      "isolated": 0,
      "examples": []
    }
  ]
};
const actual=chainAudit();
if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error('reproduction mismatch');
console.log(JSON.stringify(actual,null,2));
