// Exact integer checks of exponent slack and modular calendar.
// This is not a test of the analytic distribution theorem.
import assert from 'node:assert/strict';
const mod=(a,b)=>((a%b)+b)%b;
const E=100000;
const l=27200,r=27205,s=27180,rho=27330,d=54500,b=27230,d0=49970;
const margins={
 short:l-s, enlarged:s+rho-d, lower:d-2*b, isolation:b-r,
 first:E-r-2*rho,
 second:E+2*d0-3*r-4*rho,
 third:2*E+2*d0-7*r-4*rho,
 fourth:2*E+2*d0-6*r-5*rho
};
for(const v of Object.values(margins)) assert(v>0);
let phaseChecks=0, bothParities=0, classCounts=0;
for(const ell of [101,109,113,137,149,157,173,181,193,197,229,241,257]) {
  for(let delta=-25;delta<=25;delta++) {
    let good=0;
    for(let P=1;P<ell;P++){
      const p=100000*ell+P+((P%2===0)?ell:0);
      const h=p+delta;
      const w=mod((3*ell-1)/2-h-1,2*ell)+1;
      assert.equal(mod(h+w-(3*ell-1)/2,2*ell),0);
      if(w>=ell&&2*w<=3*ell) {
        assert(2*(w-(ell-1)/2)>=ell);
        good++;
      }
      phaseChecks++;
    }
    assert(good>=Math.floor(ell/4)-2);
    classCounts++;
  }
}
for(const p of [101,103,107,109,113,127,131,137]) {
  for(let v=3;v<300;v+=4) {
    const y=p*v-1;
    const x=y-p+1;
    assert.equal(mod(x,4),2);
    const hpre=(3*p-3)/2;
    assert.equal(mod(y/2+hpre-y/2+1-y/2,2*p),0);
    assert.equal(hpre+1-(p-1)/2,p);
    bothParities++;
  }
}
console.log(JSON.stringify({margins,phaseChecks,classCounts,bothParities}));
