"""Round 123. Outward rational bounds, including the changed strip width."""
import sys
import json
from fractions import Fraction as Q
from math import comb
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "round-122"))
import budget as old

require, up, dec = old.require, old.up, old.decimal_up
D, delta, h = old.D, old.delta, old.h
u, v, a, b = old.u, Q(1,100), Q(46,100), Q(49,100)


def presieve():
    old_band, old_mark = old.small()
    caps = []
    for top, cut, pins in [(a,u,72),(u,b,36)]:
        level = cut+pins*delta
        gap = cut-top-pins*delta
        require(level < Q(1,2) and gap > 0, "principal and discrepancy slack")
        caps.append(dict(modulus=str(level), endpoint_gap=str(gap)))
    # The improved two-residue upper used for all four terms.
    R, theta, C = Q(7,100), Q(52,100), Q(38,100)
    require(Q(1,2)+72*delta < theta and theta+6*R < 1, "rounding")
    sieve = Q(32,100)/(1-(delta+v)/R)
    require(sieve < C, "uniform fixed-band constant")
    scale = C/Q(3,5) * Q(1,200)/v
    p0 = Q(12,100)
    require(a+5*p0 > 1 and 3*(a-p0) > 1, "upper pair multiplicities")
    require((1+36*delta+p0)/2 < Q(57,100) and Q(57,100)+6*R < 1,
            "rounding with an extra prime")
    require(Q(comb(6,2),4)+old.log_upper(p0/delta)<10, "summed late cost")
    # The inherited 46-rank value already includes the factor D.
    original = scale*old_band
    single = scale*old_mark
    early = scale*old_mark*4*comb(D,2)/D
    late = scale*old_band*10
    masses = dict(original=original,single=single,early=early,late=late)
    return masses, dict(levels=caps, sieve=dec(sieve), scale=str(scale),
                        small={k:dec(m,30) for k,m in masses.items()})


def fourier():
    # Reuse the exact R122 kernels at the arguments in this paper.
    old.mass_checks()
    w = min(b-u,u-a)
    require(w == v and u-Q(1,3)>w and 1-b>w, "strip thresholds")
    saved = old.eta, old.vmin
    try:
        old.eta, old.vmin = Q(1,1540000000), w
        require(old.eta/old.vmin == saved[0]/saved[1], "scaled smoothing")
        boxes = old.bins()
        table = {i:old.cost(i,boxes) for i in range(30,51)}
    finally:
        old.eta, old.vmin = saved
    require(2*h < 50, "tail ratio")
    return {k:sum(table[n] for n in range(k,50))+table[50]/(1-2*h/50)
            for k in range(30,44)}


def main():
    small, inputs = presieve()
    t = fourier()
    rows = []
    beta = 2*(1-old.log_upper(Q(33,16)))
    t = {k:v*Q(411,600) for k,v in t.items()}
    for j in range(33,41):
        original = t[j]
        single = t[j]+2*h*t[j-1]
        # r in the pair, or a different slot and two complementary tests.
        pair = 5*(h*t[j-1]+h*h*t[j-2])
        joint = sum(small.values())+original+single+pair
        allowance = (beta-joint-Q(54,100))/2
        if j == 34:
            require(small["original"] < Q("0.000152781405") and
                    original < Q("0.000088208436"), "raw constants for credit.py")
        if j == 37:
            require(joint < Q("0.005665000088") and allowance>Q(31,10000), "J=37")
        if j == 38:
            require(joint < Q(27,10000) and allowance>Q(45,10000), "J=38")
        if j == 39:
            require(joint < Q(19,10000) and allowance>Q(5,1000), "J=39")
        rows.append(dict(J=j,original=dec(original),single=dec(single),pair=dec(pair),
                         comparison=dec(pair+small["early"]+small["late"]),
                         combined=dec(joint),margin_at_054_lower=str(-up(-allowance))))
    print(json.dumps(dict(inputs=inputs,small_total=dec(sum(small.values())),
                          budgets=rows),indent=2))


if __name__ == "__main__":
    main()
