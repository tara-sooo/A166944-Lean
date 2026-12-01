// Finite audit of dilation, local pin factors and averaged-shift Fourier identity.
// Run node research/grh-prime-leaves/prime-shift-dilation-audit.mjs.
// The finite checks do not test GRH or a limiting correlation formula.
const ok=(x,m)=>{if(!x)throw Error(m)};
const close=(x,y,m)=>ok(Math.abs(x-y)<=1e-7*(1+Math.abs(x)+Math.abs(y)),m);
const mod=(a,b)=>(a%b+b)%b;
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function sieve(N){
 const sp=new Int32Array(N+1),om=new Uint8Array(N+1),ps=[];
 for(let p=2;p<=N;p++)if(!sp[p]){sp[p]=p;ps.push(p);if(p*p<=N)for(let j=p*p;j<=N;j+=p)sp[j]||=p}
 for(let n=2;n<=N;n++)om[n]=om[n/sp[n]]+1;
 return {sp,om,ps,prime:n=>n>=2&&sp[n]===n};
}
function small(X,H){
 const Y=X*H,z=2*H+1,m=6,{sp,om,ps,prime}=sieve(2*Y+2),P=ps.filter(p=>p>H&&p<=2*H);
 const rough=n=>sp[n]>z;
 let pins=0,off=0,quotientChecks=0,gateChecks=0,phaseChecks=0,localChecks=0,identityChecks=0;
 let Tw1=0,Tw0=0,weightedOff=0,weightedResidual=0,weightedMain=0,quarterChecks=0,fourFactorSides=0,quarterIdentityChecks=0;
 const records=[];
 for(let p of P){
  let R=[0,0],A=[[0,0],[0,0]],T=[0,0],C=[0,0],C4=[0,0],C4true=[0,0],B4=[0,0],raw=0;
  for(let n=Y;n+2*p<=2*Y;n++)if(prime(n)&&prime(n+2*p))raw++;
  let residue=mod(-p,6);
  for(let n=Y+mod(residue-Y,6);n+2*p<=2*Y;n+=6){
   let j=Number(n%p===0),a=j?n/p:n,b=j?(n+2*p)/p:n+2*p;
   if(!rough(a)||!rough(b))continue;
   R[j]++;if(j){pins++;ok(n===p*a&&n+2*p===p*b&&b-a===2,"exact dilation");ok(a%6===5&&b%6===1,"pin phase");quotientChecks++}else off++;
   let u=Number(prime(a)),v=Number(prime(b));A[j][0]+=u;A[j][1]+=v;T[j]+=u*v;
   ok(Number(om[a]%m===1)===u&&Number(om[b]%m===1)===v,"rough gate");gateChecks+=2;
   if(j&&phaseChecks<30000){
    for(let k=1;k<m;k++){let th=2*Math.PI*k/m;
     close(Math.cos(th*om[n/p]),Math.cos(th*(om[n]-1)),"rotated real");
     close(Math.sin(th*om[n/p]),Math.sin(th*(om[n]-1)),"rotated imag");
     phaseChecks++;
    }
   }
   C[j]+=(m*u-1)*(m*v-1);
   const h4=[-17,19,-1,-1],scale=20;
   ok(om[a]>=1&&om[a]<=4&&om[b]>=1&&om[b]<=4,"four-factor regime");
   C4[j]+=h4[om[a]%4]*h4[om[b]%4];
   C4true[j]+=(scale*u-1)*(scale*v-1);
   B4[j]+=Number(om[a]===4)+Number(om[b]===4);
   quarterChecks+=2;
  }
  let rr=0,tt=0,ap=[0,0];
  let a0=Math.ceil(Y/p);for(let a=a0+mod(5-a0,6);p*(a+2)<=2*Y;a+=6)if(rough(a)&&rough(a+2)){
   rr++;ap[0]+=Number(prime(a));ap[1]+=Number(prime(a+2));tt+=Number(prime(a)&&prime(a+2));
  }
  ok(rr===R[1]&&tt===T[1]&&ap[0]===A[1][0]&&ap[1]===A[1][1],"independent pin reconstruction");
  ok(raw===T[0],"all free prime pairs included");
  let offLocal=0,pinLocal=0;
  for(let n=0;n<p*p;n++){if(n%p)offLocal++;else if(n!==0&&mod(n+2*p,p*p)!==0)pinLocal++}
  ok(offLocal===p*(p-1)&&pinLocal===p-2,"local pin densities");localChecks++;
  ok(m*m*(p*T[1]-T[0])===p*C[1]-C[0]+m*(p*(A[1][0]+A[1][1])-(A[0][0]+A[0][1]))-(p*R[1]-R[0]),"signed transfer identity");identityChecks++;
  for(let j=0;j<=1;j++){
   ok(C4true[j]+20*(A[j][0]+A[j][1])-R[j]===400*T[j],"quarter centered prime identity");
   ok(Math.abs(C4[j]-C4true[j])<=400*B4[j],"quarter exceptional product bound");
   quarterIdentityChecks++;fourFactorSides+=B4[j];
  }
  Tw1+=T[1];Tw0+=T[0];weightedOff+=T[0]/p;
  weightedResidual+=(C[1]-C[0]/p)/(m*m);
  weightedMain+=(A[1][0]+A[1][1]-(A[0][0]+A[0][1])/p)/m-(R[1]-R[0]/p)/(m*m);
  records.push({p,R,A,T,C,C4,C4true,B4});
 }
 close(Tw1,weightedOff+weightedResidual+weightedMain,"summed centered identity");
 return {X,H,Y,z,m,multipliers:P.length,pins,off,quotientChecks,gateChecks,phaseChecks,localChecks,identityChecks,Tw1,Tw0,weightedOff,weightedResidual,weightedMain,quarterChecks,fourFactorSides,quarterIdentityChecks,records};
}
// Discrete orthogonality with zero padding: no wraparound in the desired shifts.
function fourier(N,H){
 const {prime,ps}=sieve(2*N+2),P=ps.filter(p=>p>H&&p<=2*H),M=8*N;
 let A=Array.from({length:M},()=>0);for(let n=N;n<=2*N;n++)if(prime(n))A[n]=1+(n%7);
 let direct=0;for(let p of P)for(let n=N;n+2*p<=2*N;n++)direct+=(1+p%5)*A[n]*A[n+2*p];
 let re=0,im=0;
 for(let k=0;k<M;k++){
  let r=0,s=0,u=0,v=0;
  for(let n=N;n<=2*N;n++)if(A[n]){let t=2*Math.PI*k*n/M;r+=A[n]*Math.cos(t);s+=A[n]*Math.sin(t)}
  for(let p of P){let t=2*Math.PI*k*2*p/M;u+=(1+p%5)*Math.cos(t);v+=(1+p%5)*Math.sin(t)}
  re+=(r*r+s*s)*u/M;im+=(r*r+s*s)*v/M;
 }
 close(re,direct,"prime-shift Fourier orthogonality");close(im,0,"imaginary zero");
 return {N,H,M,shifts:P.length,direct,Fourier:re};
}
// Exact local densities of the auxiliary three-linear-form lattice.
function lattice(){
 let checks=0,phase=0;
 for(let p of [5,7,11,13,17,19,23])for(let a=0;a<p;a++)for(let c=0;c<p;c++){
  let cnt=0;for(let q=0;q<p;q++)for(let r=0;r<p;r++)if(q&&r&&mod(c*r-a*q,p))cnt++;
  let expect=!a&&!c?0:!a||!c?(p-1)**2:(p-1)*(p-2);
  ok(cnt===expect,"three-form local density");checks++;
 }
 for(let a of [5,11])for(let c of [1,7]){
  let cnt=0;for(let q of [1,7])for(let r of [1,7])if(mod(c*r-a*q,12)===2)cnt++;
  ok(cnt===2,"two compatible mod12 pairs");phase++;
 }
 const X=100,H=5000,z=5,hi=120,{sp,prime}=sieve(2*H+2),D=[];
 for(let d=H+mod(1-H,6);d<=2*H;d+=6)if(sp[d]>2*X)D.push(d);
 const A=[],C=[];
 const {sp:small}=sieve(hi+2);
 for(let a=X;a<=hi;a++)if(small[a]>z){if(a%6===5)A.push(a);if(a%6===1)C.push(a)}
 const left=new Map(),right=new Map();
 for(let a of A)for(let q of D){ok(!left.has(a*q),"unique left split");left.set(a*q,{a,q})}
 for(let c of C)for(let r of D){ok(!right.has(c*r),"unique right split");right.set(c*r,{c,r})}
 let free=0,pin=0,w=0,diag=0;
 const set=new Set(D);
 for(let [n,{a,q}] of left)for(let d of D){let m=n+2*d,b=right.get(m);if(!b)continue;
  free++;w+=1/d;
  if(n%d===0){pin++;ok(q===d&&b.r===d&&b.c===a+2,"shared factor iff original pair");if(prime(a)&&prime(b.c))diag++}
 }
 let independently=0,indW=0;
 for(let a of A)for(let c of C)for(let q of D)for(let r of D){
  let d=(c*r-a*q)/2;if(!set.has(d))continue;independently++;indW+=1/d
 }
 ok(free===independently,"lattice reconstruction");close(w,indW,"weighted lattice reconstruction");
 const pair=A.filter(a=>C.includes(a+2));ok(pin===D.length*pair.length,"pin count");
 ok(diag===D.length*pair.filter(a=>prime(a)&&prime(a+2)).length,"pin twin count");
 return {checks,phase,X,H,A,C,multipliers:D.length,free,pin,diag,w};
}
console.log(JSON.stringify({small:[small(10000,11),small(30000,17),small(60000,23),small(60000,7)],Fourier:[fourier(128,11),fourier(256,17),fourier(512,23)],lattice:lattice()},null,2));

// Actual execution in chat ECMAScript runtime (not Node/Lean):
/*
{
  "small": [
    {
      "X": 10000,
      "H": 11,
      "Y": 110000,
      "z": 23,
      "m": 6,
      "multipliers": 3,
      "pins": 741,
      "off": 12588,
      "quotientChecks": 741,
      "gateChecks": 26658,
      "phaseChecks": 3705,
      "localChecks": 3,
      "identityChecks": 3,
      "Tw1": 299,
      "Tw0": 3274,
      "weightedOff": 206.16908787806622,
      "weightedResidual": 66.6329615516922,
      "weightedMain": 26.19795057024159,
      "quarterChecks": 26658,
      "fourFactorSides": 0,
      "quarterIdentityChecks": 6,
      "records": [
        {
          "p": 13,
          "R": [
            4272,
            306
          ],
          "A": [
            [
              2185,
              2196
            ],
            [
              193,
              194
            ]
          ],
          "T": [
            1114,
            114
          ],
          "C": [
            18090,
            2088
          ],
          "C4": [
            362252,
            38166
          ],
          "C4true": [
            362252,
            38166
          ],
          "B4": [
            0,
            0
          ]
        },
        {
          "p": 17,
          "R": [
            4172,
            232
          ],
          "A": [
            [
              2126,
              2127
            ],
            [
              151,
              151
            ]
          ],
          "T": [
            1097,
            96
          ],
          "C": [
            18146,
            1876
          ],
          "C4": [
            357912,
            32592
          ],
          "C4true": [
            357912,
            32592
          ],
          "B4": [
            0,
            0
          ]
        },
        {
          "p": 19,
          "R": [
            4144,
            203
          ],
          "A": [
            [
              2120,
              2101
            ],
            [
              136,
              133
            ]
          ],
          "T": [
            1063,
            89
          ],
          "C": [
            17086,
            1793
          ],
          "C4": [
            344924,
            30423
          ],
          "C4true": [
            344924,
            30423
          ],
          "B4": [
            0,
            0
          ]
        }
      ]
    },
    {
      "X": 30000,
      "H": 17,
      "Y": 510000,
      "z": 35,
      "m": 6,
      "multipliers": 4,
      "pins": 2602,
      "off": 66154,
      "quotientChecks": 2602,
      "gateChecks": 137512,
      "phaseChecks": 13010,
      "localChecks": 4,
      "identityChecks": 4,
      "Tw1": 1034,
      "Tw0": 15463,
      "weightedOff": 630.4899086959067,
      "weightedResidual": 284.78770461967656,
      "weightedMain": 118.7223866844167,
      "quarterChecks": 137512,
      "fourFactorSides": 0,
      "quarterIdentityChecks": 8,
      "records": [
        {
          "p": 19,
          "R": [
            16770,
            839
          ],
          "A": [
            [
              8116,
              8094
            ],
            [
              519,
              517
            ]
          ],
          "T": [
            3921,
            318
          ],
          "C": [
            60666,
            6071
          ],
          "C4": [
            1260970,
            107319
          ],
          "C4true": [
            1260970,
            107319
          ],
          "B4": [
            0,
            0
          ]
        },
        {
          "p": 23,
          "R": [
            16596,
            697
          ],
          "A": [
            [
              8001,
              8026
            ],
            [
              428,
              442
            ]
          ],
          "T": [
            3855,
            264
          ],
          "C": [
            59214,
            4981
          ],
          "C4": [
            1238056,
            88897
          ],
          "C4true": [
            1238056,
            88897
          ],
          "B4": [
            0,
            0
          ]
        },
        {
          "p": 29,
          "R": [
            16401,
            551
          ],
          "A": [
            [
              7899,
              7935
            ],
            [
              370,
              356
            ]
          ],
          "T": [
            3841,
            236
          ],
          "C": [
            59673,
            4691
          ],
          "C4": [
            1236121,
            80431
          ],
          "C4true": [
            1236121,
            80431
          ],
          "B4": [
            0,
            0
          ]
        },
        {
          "p": 31,
          "R": [
            16387,
            515
          ],
          "A": [
            [
              7910,
              7954
            ],
            [
              341,
              331
            ]
          ],
          "T": [
            3846,
            216
          ],
          "C": [
            59659,
            4259
          ],
          "C4": [
            1237507,
            73475
          ],
          "C4true": [
            1237507,
            73475
          ],
          "B4": [
            0,
            0
          ]
        }
      ]
    },
    {
      "X": 60000,
      "H": 23,
      "Y": 1380000,
      "z": 47,
      "m": 6,
      "multipliers": 5,
      "pins": 5021,
      "off": 181108,
      "quotientChecks": 5021,
      "gateChecks": 372258,
      "phaseChecks": 25105,
      "localChecks": 5,
      "identityChecks": 5,
      "Tw1": 2078,
      "Tw0": 44568,
      "weightedOff": 1260.9086655997871,
      "weightedResidual": 577.6308617531072,
      "weightedMain": 239.4604726471058,
      "quarterChecks": 372258,
      "fourFactorSides": 0,
      "quarterIdentityChecks": 10,
      "records": [
        {
          "p": 29,
          "R": [
            36451,
            1239
          ],
          "A": [
            [
              18141,
              18093
            ],
            [
              804,
              784
            ]
          ],
          "T": [
            8938,
            505
          ],
          "C": [
            140815,
            9891
          ],
          "C4": [
            2886971,
            171479
          ],
          "C4true": [
            2886971,
            171479
          ],
          "B4": [
            0,
            0
          ]
        },
        {
          "p": 31,
          "R": [
            36334,
            1153
          ],
          "A": [
            [
              18038,
              18011
            ],
            [
              752,
              722
            ]
          ],
          "T": [
            8955,
            467
          ],
          "C": [
            142420,
            9121
          ],
          "C4": [
            2897354,
            158473
          ],
          "C4true": [
            2897354,
            158473
          ],
          "B4": [
            0,
            0
          ]
        },
        {
          "p": 37,
          "R": [
            36165,
            955
          ],
          "A": [
            [
              17869,
              17972
            ],
            [
              626,
              621
            ]
          ],
          "T": [
            8841,
            393
          ],
          "C": [
            139395,
            7621
          ],
          "C4": [
            2855745,
            133215
          ],
          "C4true": [
            2855745,
            133215
          ],
          "B4": [
            0,
            0
          ]
        },
        {
          "p": 41,
          "R": [
            36121,
            853
          ],
          "A": [
            [
              17921,
              17981
            ],
            [
              560,
              558
            ]
          ],
          "T": [
            8939,
            360
          ],
          "C": [
            142513,
            7105
          ],
          "C4": [
            2893681,
            122493
          ],
          "C4true": [
            2893681,
            122493
          ],
          "B4": [
            0,
            0
          ]
        },
        {
          "p": 43,
          "R": [
            36037,
            821
          ],
          "A": [
            [
              17919,
              17943
            ],
            [
              542,
              541
            ]
          ],
          "T": [
            8895,
            353
          ],
          "C": [
            141085,
            7031
          ],
          "C4": [
            2876797,
            120361
          ],
          "C4true": [
            2876797,
            120361
          ],
          "B4": [
            0,
            0
          ]
        }
      ]
    },
    {
      "X": 60000,
      "H": 7,
      "Y": 420000,
      "z": 15,
      "m": 6,
      "multipliers": 2,
      "pins": 3488,
      "off": 45732,
      "quotientChecks": 3488,
      "gateChecks": 98440,
      "phaseChecks": 17440,
      "localChecks": 2,
      "identityChecks": 2,
      "Tw1": 753,
      "Tw0": 6899,
      "weightedOff": 579.7132867132867,
      "weightedResidual": 109.4965034965035,
      "weightedMain": 63.79020979020976,
      "quarterChecks": 98440,
      "fourFactorSides": 412,
      "quarterIdentityChecks": 4,
      "records": [
        {
          "p": 11,
          "R": [
            23075,
            1889
          ],
          "A": [
            [
              9032,
              9037
            ],
            [
              898,
              898
            ]
          ],
          "T": [
            3505,
            400
          ],
          "C": [
            40841,
            5513
          ],
          "C4": [
            1035071,
            125969
          ],
          "C4true": [
            1063695,
            125969
          ],
          "B4": [
            211,
            0
          ]
        },
        {
          "p": 13,
          "R": [
            22657,
            1599
          ],
          "A": [
            [
              8889,
              8874
            ],
            [
              769,
              768
            ]
          ],
          "T": [
            3394,
            353
          ],
          "C": [
            38263,
            5085
          ],
          "C4": [
            1000053,
            112059
          ],
          "C4true": [
            1024997,
            112059
          ],
          "B4": [
            201,
            0
          ]
        }
      ]
    }
  ],
  "Fourier": [
    {
      "N": 128,
      "H": 11,
      "M": 1024,
      "shifts": 3,
      "direct": 874,
      "Fourier": 873.9999999999956
    },
    {
      "N": 256,
      "H": 17,
      "M": 2048,
      "shifts": 4,
      "direct": 2141,
      "Fourier": 2140.9999999999327
    },
    {
      "N": 512,
      "H": 23,
      "M": 4096,
      "shifts": 5,
      "direct": 3815,
      "Fourier": 3814.99999999988
    }
  ],
  "lattice": {
    "checks": 1543,
    "phase": 4,
    "X": 100,
    "H": 5000,
    "A": [
      101,
      107,
      113,
      119
    ],
    "C": [
      103,
      109
    ],
    "multipliers": 281,
    "free": 2100,
    "pin": 562,
    "diag": 562,
    "w": 0.28844855963095456
  }
}
*/
