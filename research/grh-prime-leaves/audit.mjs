// Finite diagnostic only; no GRH or asymptotic test.
function audit() {
  function check(x, msg) { if (!x) throw new Error(msg); }
  const cases = [[100000,7,13],[300000,11,23],[1000000,13,47],[3000000,19,97]];
  return cases.map(([X,Y,z])=>{
    const N=2*X+Math.ceil(4*Math.sqrt(X))+12;
    const spf=new Uint32Array(N+2);
    for(let p=2;p<=N+1;p++) if(!spf[p]){
      spf[p]=p;
      if(p*p<=N+1) for(let j=p*p;j<=N+1;j+=p) if(!spf[j]) spf[j]=p;
    }
    const primes=[]; for(let p=7;p<=Y;p++) if(spf[p]===p) primes.push(p);
    function phase(b){return b%5===2 && primes.every(r=>![0,1,2,r-1,r-2].includes(b%r));}
    function label(b){return Math.min(spf[b-1],spf[b+1]);}
    function step(q){return q%6===1?q-1:q+1;}
    function factors(n){const out=[];while(n>1){const p=spf[n];out.push(p);while(n%p===0)n/=p;}return out;}
    const incoming=new Uint8Array(Math.floor(2*X/6)+1);
    const incomingLow=new Uint8Array(incoming.length);
    for(let b=6;b<=N;b+=6){
      const q=label(b),t=b-step(q);
      if(t>=X&&t<=2*X){incoming[t/6]++; if(q<=Y)incomingLow[t/6]++;}
    }
    let phases=0,seeds=0,twins=0,bad=0,good=0,goodTwin=0,low=0,reverseChecks=0,compositeLeaf=null;
    for(let b=Math.ceil(X/6)*6;b<=2*X;b+=6)if(phase(b)){
      phases++;check(!incomingLow[b/6],"low predecessor");
      if(spf[b-1]!==b-1 || spf[b+1]<=z)continue;
      seeds++;
      let isTwin=spf[b+1]===b+1; if(isTwin)twins++;
      let ps=new Set([...factors(b),...factors(b-2),...factors(b+2)]);
      let exact=0;
      for(const q of ps){
        if(q<5)continue;
        if(q%6===1 && b%q!==0 && (b-2)%q!==0)continue;
        if(q%6===5 && b%q!==0 && (b+2)%q!==0)continue;
        let src=b+step(q);
        if(src>N) {check(q*q-q-2>b,"outside bound");continue;}
        if(label(src)!==q)continue;
        exact++;check(q>Y,"low exact child");
        check(q*q-q-2<=b,"height");
        for(const r of primes){check(q%r!==0,"q composite");check((src-1)%r!==0 && (src+1)%r!==0,"label veto");}
      }
      check(exact===incoming[b/6],"reverse mismatch");reverseChecks++;
      if(exact) bad++;else{good++;if(isTwin)goodTwin++;else if(!compositeLeaf)compositeLeaf={b,q:label(b),next:b-step(label(b)),partnerFactors:factors(b+1)};}
    }
    let residueChecks=0;
    for(const r of primes)for(let a=0;a<r;a++)if(![0,1,2,r-1,r-2].includes(a)){
      const mod=n=>(n%r+r)%r;
      check(new Set([0,mod(-a),mod(2-a)]).size===3,"plus roots");
      check(new Set([0,mod(-a),mod(-2-a)]).size===3,"minus roots");
      residueChecks+=2;
    }
    return {X,Y,z,N,phases,seeds,twins,bad,good,goodTwin,low,reverseChecks,residueChecks,compositeLeaf};
  });
}
const expected = [
  {
    "X": 100000,
    "Y": 7,
    "z": 13,
    "N": 201277,
    "phases": 952,
    "seeds": 296,
    "twins": 122,
    "bad": 57,
    "good": 239,
    "goodTwin": 101,
    "low": 0,
    "reverseChecks": 296,
    "residueChecks": 4,
    "compositeLeaf": {
      "b": 100272,
      "q": 197,
      "next": 100074,
      "partnerFactors": [
        197,
        509
      ]
    }
  },
  {
    "X": 300000,
    "Y": 11,
    "z": 23,
    "N": 602203,
    "phases": 1560,
    "seeds": 436,
    "twins": 204,
    "bad": 88,
    "good": 348,
    "goodTwin": 163,
    "low": 0,
    "reverseChecks": 436,
    "residueChecks": 16,
    "compositeLeaf": {
      "b": 302712,
      "q": 263,
      "next": 302448,
      "partnerFactors": [
        263,
        1151
      ]
    }
  },
  {
    "X": 1000000,
    "Y": 13,
    "z": 47,
    "N": 2004012,
    "phases": 3199,
    "seeds": 837,
    "twins": 408,
    "bad": 182,
    "good": 655,
    "goodTwin": 324,
    "low": 0,
    "reverseChecks": 837,
    "residueChecks": 32,
    "compositeLeaf": {
      "b": 1000542,
      "q": 463,
      "next": 1000080,
      "partnerFactors": [
        463,
        2161
      ]
    }
  },
  {
    "X": 3000000,
    "Y": 19,
    "z": 97,
    "N": 6006941,
    "phases": 4992,
    "seeds": 1310,
    "twins": 703,
    "bad": 220,
    "good": 1090,
    "goodTwin": 585,
    "low": 0,
    "reverseChecks": 1310,
    "residueChecks": 84,
    "compositeLeaf": {
      "b": 3003192,
      "q": 1439,
      "next": 3001752,
      "partnerFactors": [
        1439,
        2087
      ]
    }
  }
];
const actual = audit();
if(JSON.stringify(actual)!==JSON.stringify(expected))throw new Error('output mismatch');
console.log(JSON.stringify(actual,null,2));
