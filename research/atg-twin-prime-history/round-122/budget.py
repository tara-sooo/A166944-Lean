"""Rational upper bounds for the Round 122 comparison. Uses R121's arithmetic."""
from fractions import Fraction as Q
from math import factorial
from pathlib import Path
import json
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "round-121"))
from certify import (D, delta, bands, analytic_constants, require, up, decimal_up,
                     log_upper, exp_upper)
from fourier import checks as previous_checks, pi_low

u = Q(12, 25)
h = Q(6018, 1000)
eta = Q(1, 110_000_000)
vmin = Q(14, 100)
tilt = 149


def log_lower(t):
    # Lower by retaining 24 positive terms of 2 atanh((t-1)/(t+1)).
    t = Q(t)
    require(t >= 1, "lower log range")
    k = 0
    while t > 2:
        t /= 2
        k += 1

    def partial(s):
        z = (s-1)/(s+1)
        return 2*sum(z**j/j for j in range(1,49,2))
    return k*partial(Q(2))+partial(t)


def small():
    # Use distinct truncation ranks on the original sum and on the correction.
    analytic_constants()
    require(u+72*delta < Q(1,2) and Q(1,3)+72*delta < u, "joint levels")
    require(Q(2,5)+72*delta < u, "extra prime in d")
    require(Q(1,2)+72*delta < Q(92,100), "sieve level")
    require(47*Q(3,2)+2*Q(3,4) == 72, "band budget")
    old = bands()[0]
    first = D*4*Q(3,5)*200*9*D**2*Q(22,10)**47/factorial(47)
    ratio = 81*Q(22,10)**2/(48*49)
    new = first/(1-ratio)
    require(ratio < 1 and new < Q(1,10**22), "marked presieve")
    return old, new


def mass_checks():
    prev = previous_checks()
    require(Q(prev['integral_upper']) < h, "Laplace mass")
    require(exp_upper(Q(5)) < tilt and u-Q(1,3) >= vmin, "tilt and strip")
    # sum_{l>5} 1/(l(4l^2-1)) <= integral_5^infty 1/(3t^3) dt
    c = 8/pi_low*(sum(Q(1,l*(4*l*l-1)) for l in range(1,6))+Q(1,150))
    require(c < 1, "oscillatory tail")
    return dict(mass_upper=prev['integral_upper'], inverse_frequency=decimal_up(c))


def bins():
    # z = delta * |xi|. Each pair is an upper on log length and phase mass.
    edges = [Q(k,100) for k in (1,5,10,15,20,25,30,40,50,60,70,80,100,
                                   150,200,250,300,350,400,500,600,800,1000,
                                   1500,2000,3000,5000,7500,10000,20000,50000,100000)]
    out = []
    mean = 4/pi_low
    for a,b in zip(edges,edges[1:]):
        bound = min(mean*(h+Q(1,2)),mean*h+1/a)
        if b <= 1:
            removed = log_lower(1/b)-5*delta*(1/a-1)
            bound = min(bound,1-a+mean*(h+Q(1,2)-removed))
        require(bound > 0, "positive envelope")
        out.append((up(log_upper(b/a),10**6), up(bound,10**6)))
    end = edges[-1]
    require(end < 2*delta/eta, "kernel split")
    out.append((up(1+log_upper(2*delta/eta/end),10**6),up(mean*h+1/end,10**6)))
    require(max(b for _,b in out) < 2*h, "series ratio")
    return out


def cost(n, boxes):
    low = Q(D,500)**n/n
    middle_high = sum(width*bound**n for width,bound in boxes)
    strip = eta*n/vmin*(2*h)**(n-1)
    return 12*tilt*((low+middle_high)/pi_low + strip)/factorial(n)


def original(omitted):
    # The unchanged R120/R121 sums, using the symmetric weighted upper.
    b = Q(43,200)
    v = Q(1,100)
    s = 1/b+4*log_upper((Q(1,2)-v)/(Q(1,2)-b))
    g = (log_upper((1-v)/(1-b))/2
         + log_upper((1-b)/u)-(u-b))
    aa = 2*s*g
    bare = 2*(1-log_lower(Q(33,16)))
    require(aa < Q(4677,1000) and bare+aa+omitted < Q(523,100),
            "old signed estimate")
    return dict(shifted_upper=decimal_up(s), ordinary_upper=decimal_up(g),
                AA_upper=decimal_up(aa), raw_upper=decimal_up(bare+aa),
                original_34_upper=decimal_up(bare+aa+omitted))


def main():
    old, new = small()
    inputs = mass_checks()
    boxes = bins()
    table = {n:cost(n,boxes) for n in range(29,51)}
    require(2*h < 49, "last ratio")

    def tail(n):
        return sum(table[i] for i in range(n,50))+table[50]/(1-2*h/50)

    mainterm = 2*(1-log_upper(Q(33,16)))
    rows = []
    for j in range(30,39):
        single = tail(j)
        marked = single+2*h*tail(j-1)
        joint = old+new+single+marked
        margin = (mainterm-joint-Q(54,100))/2
        if j == 34:
            require(joint < Q(7,1000) and margin > Q(25,10000), "34 factors")
        if j == 35:
            require(joint < Q(21,10000) and margin > Q(5,1000), "35 factors")
        rows.append(dict(last_degree=j, original_high=decimal_up(single),
                         correction_high=decimal_up(marked),
                         comparison_upper=decimal_up(marked+new), joint=decimal_up(joint),
                         margin_at_054_lower=str(-up(-margin))))
    print(json.dumps(dict(inputs=inputs, original_bounds=original(old+tail(34)),
                          original_small=decimal_up(old),
                          correction_small=decimal_up(new,30),
                          main_lower=str(-up(-mainterm)), budgets=rows), indent=2))


if __name__ == "__main__":
    main()
