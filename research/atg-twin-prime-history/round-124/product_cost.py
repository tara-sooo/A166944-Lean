"""Bounds for the error of the product cut, for both orientations."""
from fractions import Fraction as Q
from math import comb, factorial
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "round-123"))
from pair_budget import old, delta, D, require, dec


def negexp(a):
    require(a > 0, "positive Taylor argument")
    return 1/sum(a**k/factorial(k) for k in range(241))


def certify():
    from certify import analytic_constants
    analytic_constants()
    ratio = Q(16)
    start, step = 33, 4
    ceiling = start*ratio/(ratio-1) + step*ratio/(ratio-1)**2
    require(ceiling < 36 and start/(ratio-1) > 1, "prefix and crossing")
    level = 36*delta
    require(Q(".49")+level < Q(1,2) and Q(".49")-Q(".48") > level, "moduli")
    length, coeff, partner = Q(".07"), Q(".38"), Q(".01")
    require(Q(".5")+level < Q(".52") and Q(".52")+6*length < 1, "rounding")
    require(Q(".32")/(1-(delta+partner)/length)<coeff, "positive sieve")
    # Integral of exp(4u)/u on [1/16,1]. Bound the Taylor tail by a
    # geometric majorant after deleting (1-16^(-k)).
    n = 48
    def term(k):
        return Q(4**k, k*factorial(k))
    I = old.log_upper(ratio) + sum(term(k)*(1-ratio**(-k)) for k in range(1,n+1))
    I += term(n+1)/(1-Q(4,n+2))
    q = ratio**4*negexp(Q(4)*step)
    require(q < Q(".0074") and I < Q("20.174"), "geometric majorant")
    unit = 4*coeff/partner * (ratio*D)**2 * negexp(4*Q(start)-2*I)/(1-q)
    out = {"B": unit, "Z": D*unit, "Y": 4*comb(D,2)*unit, "X": 30*comb(D,3)*unit}
    require(unit < Q("8.20e-29") and sum(out.values()) < Q("2e-17"), "small factors")
    return out, dict(budget=str(ceiling), exponent=str(delta*ceiling),
                     integral_upper=dec(I), ratio_upper=dec(q),
                     upper={k:dec(v,33) for k,v in out.items()},
                     combined_upper=dec(sum(out.values()),33))


if __name__=="__main__":
    print(json.dumps(certify()[1],indent=2))
