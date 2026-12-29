"""Exact bounds for the Fourier integral, the partner sieve and the R120 budget."""
from math import factorial
from fractions import Fraction as F
from certify import (D, delta, bands, analytic_constants, require,
                     log_upper, exp_upper, decimal_up, up)
import json

v = F(1, 100)
u = F(12, 25)
eta = F(1, 5_000_000)
pi_low = F(314, 100)
h = F(603, 100)
b = F(832, 100)


def checks():
    # pi/4 = 4 arctan(1/5) - arctan(1/239), alternating Taylor.
    require(4*(4*(F(1, 5)-F(1, 375))-F(1, 239)) > pi_low, "pi")
    # Integral from delta to 1 by Taylor, plus e^-5/5 for the tail.
    integral = (log_upper(D) + sum(F((-5)**i, factorial(i)*i)*(1-delta**i)
                                   for i in range(1, 29))
                + F(1, 5)/sum(F(5**i, factorial(i)) for i in range(16)))
    require(integral < h, "Laplace mass")
    n = 32
    r = 1/(1+pi_low/(2*n))
    cosine = (sum(r**i/(n*(1+F(i,n)**2)) for i in range(6*n))
              + r**(6*n)/(n*(1-r)))
    require(cosine < F(1, 2), "cosine")
    require(4*(h+F(1, 2))/pi_low < b, "sine mass")
    require(1+log_upper(2/eta) < 18, "frequency integral")
    require(exp_upper(5*(1-v)) < 142, "Laplace factor")
    a, c = F(235, 1000), F(13, 100)
    require(2*a < F(1,2) and a+2*c < F(1,2), "BV")
    partner = 1/a + (a-v)/c
    require(partner < 6, "partner")
    return dict(integral_upper=decimal_up(integral), cosine_upper=decimal_up(cosine),
                sieve_multiplier_upper=decimal_up(partner))


def estimate(k):
    # k is degree minus one, not the number of factors of the partner.
    main = (F(1,k)+18*b**k)/pi_low
    strip = eta*k/u * (2*h)**(k-1)
    return 12*142*(main+strip)/factorial(k)


def main():
    analytic_constants()
    source = checks()
    presieve = bands()[0]
    mainterm = 2*(1-log_upper(F(33,16)))
    rows = []
    # Two large factors, one small marked prime and a true prime partner.
    # Sieve at exponents tending to 1/4 from below after taking limsup.
    triangle = 2*4*F(1,2)*F(1,2)*(1-v-2*u)**2/u**2
    require(1-v-2*u > 0 and triangle == F(1,128), "triple triangle")
    for k, allowed in [(30,290),(31,475),(32,524),(33,537),(34,540)]:
        ratio = 2*h/k
        require(max(b/(k+1),F(1,k+1)) <= ratio < 1, "geometric tail")
        tail = estimate(k)/(1-ratio)
        margin = (mainterm-presieve-tail-F(allowed,1000))/2
        require(margin > F(5,1000), "conditional margin")
        if k == 34:
            require(tail < F(11,10_000), "primary tail")
            def lower(target):
                return (mainterm-presieve-tail-triangle-target)/2
            narrow = lower(F(540,1000))
            wide = lower(F(532,1000))
            require(narrow > F(14,10000) and wide > F(54,10000), "one-sided deletion")
            triples = dict(two_large_upper=str(triangle),
                           joint_upper=decimal_up(presieve+tail+triangle),
                           margin_at_540_lower=str(-up(-narrow)),
                           margin_at_532_lower=str(-up(-wide)))
        rows.append(dict(max_retained_degree=k, high_degree_upper=decimal_up(tail),
                         joint_upper=decimal_up(tail+presieve), target=str(F(allowed,1000)),
                         margin_lower=str(-up(-margin))))
    # For small k use the independent central binomial bound, with no Laplace tilt.
    from math import comb
    H0 = log_upper(F(13*D,25))
    absolute = sum(min(estimate(k), 12*comb(k-1,(k-1)//2)*H0**k/factorial(k))
                   for k in range(2,34))
    require(absolute < 3_400_000, "absolute bound")
    print(json.dumps(dict(inputs=source, tail_table=rows, triple_test=triples,
                          absolute_core_upper=decimal_up(absolute,3)), indent=2))


if __name__ == "__main__":
    main()
