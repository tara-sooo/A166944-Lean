"""Exact arithmetic for the fixed constants in Round 121. No curve fitting."""
from fractions import Fraction as F
from math import comb, factorial
import json


def require(ok, message):
    if not ok:
        raise ArithmeticError(message)


def up(x, scale=10**12):
    return F(-((-x.numerator * scale) // x.denominator), scale)


def decimal_up(x, digits=12):
    scale = 10**digits
    a = int(up(x, scale)*scale)
    return f"{a//scale}.{a%scale:0{digits}d}"


def log2range(t):
    # log t = 2 atanh(z). Bound omitted denominators by the first omitted one.
    require(1 <= t <= 2, "log argument")
    z = (t-1)/(t+1)
    n = 24
    return 2*(sum(z**i/i for i in range(1, 2*n, 2))
              + z**(2*n+1)/((2*n+1)*(1-z*z)))


def log_upper(t):
    t = F(t)
    count = 0
    while t > 2:
        t /= 2
        count += 1
    return count*log2range(F(2)) + log2range(t)


def exp_upper(t, n=42):
    require(0 <= t < n+2, "exponential tail")
    return (sum(t**i/factorial(i) for i in range(n+1))
            + t**(n+1)/factorial(n+1)/(1-t/(n+2)))


D = 3650
delta = F(1, D)
partner = F(1, 200)
limit = F(23, 25)
R = F(13, 1000)
C = F(3, 5)
H = F(11, 10)
K = 22
upper_integral = F(569, 100)
number_scale = 10**15


def analytic_constants():
    require(F(49, 100)+36*delta < F(1, 2), "Type I slack")
    require(36*delta+F(1, 2) < limit, "short divisor and cofactor")
    require(6*R+limit < 1, "sieve counting error")
    require(log_upper(3) < H, "band")
    gamma_low = sum(F(1, i) for i in range(1, 201)) - log_upper(201)
    require(gamma_low > F(57, 100), "gamma")
    require(sum((2*gamma_low)**i/factorial(i) for i in range(10)) > F(25, 8),
            "Mertens factor")
    sieve = F(8, 25)/(1-(delta+partner)/R)
    require(sieve < C, "sieve constant")
    integral = log_upper(D) + sum(F((-7)**i, i*factorial(i))*(1-delta**i)
                                   for i in range(1, 37))
    require(integral < upper_integral, "Laplace integral")
    require(exp_upper(7*limit) < 630, "Rankin")
    return dict(modulus_ceiling=str(F(49, 100)+36*delta),
                sieve_factor_upper=decimal_up(sieve),
                integral_upper=decimal_up(integral),
                exponential_upper=decimal_up(exp_upper(7*limit)))


def bands():
    # Two orientations, two divisor halves, theta_j^(-2) = D^2 * 9^(j+1).
    first = 4*C/partner * 9*D**2 * (2*H)**(K+1)/factorial(K+1)
    ratio = 81*(2*H)**2/((K+2)*(K+3))
    require(ratio < 1, "ratio")
    bound = first/(1-ratio)
    require(bound < F(5, 10000), "presieve charge")
    return bound, dict(ratio=str(ratio), total_upper=decimal_up(bound))


def tail():
    # Scale each positive term upwards independently. Combine k! and
    # binom(j,k) into one falling factorial. Iterate without large fractions.
    total, preview = 0, []
    prev, falling, central = 0, 1, 1
    pw_num, pw_den = 1, 1
    for j in range(1, D+1):
        k = (17*j+10)//20
        if k == prev+1:
            falling *= j
            pw_num *= upper_integral.numerator
            pw_den *= upper_integral.denominator
        else:
            require(k == prev, "tag count increment")
            falling = falling*j//(j-k)
        prev = k
        n = j-2
        if n >= 1:
            central = (central*n)//(n-n//2)
        if j < 47:
            continue
        require(0 < k and 25*k < 23*j, "strict short subset")
        if j < 75 or j % 200 == 0:
            require(falling == comb(j,k)*factorial(k), "falling factorial")
            require(central == comb(n,n//2), "Sperner coefficient")
        # 2 * C * D / partner * 630 * central * I^k / falling / (1-k/(.92*j))
        a = (2*C.numerator*D*partner.denominator*630*central*pw_num*23*j)
        b = (C.denominator*partner.numerator*pw_den*falling*(23*j-25*k))
        val = (a*number_scale + b-1)//b
        total += val
        if j <= 52:
            preview.append([j,k,val])
    bound = F(total, number_scale)
    require(bound < F(13, 10000), "high degree charge")
    return bound, dict(first_j_k_scaled_upper=preview, scale=number_scale,
                       last_degree=D, sum_scaled_upper=total, total_upper=decimal_up(bound))


def main():
    constants = analytic_constants()
    e1, low = bands()
    e2, high = tail()
    main_lower = 2*(1-log_upper(F(33, 16)))
    require(main_lower > F(552, 1000), "R120 coefficient")
    require(e1+e2 < F(18, 10000), "total charge")
    sufficient = F(54, 100)
    require((main_lower-e1-e2-sufficient)/2 > F(5, 1000), "surviving margin")
    print(json.dumps(dict(constants=constants, bands=low, high_degree=high,
                          sum_upper=decimal_up(e1+e2),
                          main_lower=str(-up(-main_lower)),
                          conditional_margin_lower=str(-up(-(main_lower-e1-e2-sufficient)/2))),
                     indent=2))


if __name__ == "__main__":
    main()
