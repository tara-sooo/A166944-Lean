"""Exact rational upper/lower certificates for S0 simplex integrals.
Run python3 verify_s0_sign_integrals.py. No numerical quadrature or floating
point arithmetic is used for the comparisons; floats printed only as previews.
"""
from fractions import Fraction as F
from math import comb, factorial

B = 1 << 40
z = F(1, 8)
y = F(1, 3)

def convolution(a, b, M):
    c = [0] * (M + 1)
    for i, v in enumerate(a):
        if v:
            for j in range(min(M - i + 1, len(b))):
                if b[j]:
                    c[i+j] += v * b[j]
    return c

def integral_bound(k, M, upper):
    # All t_i=a_i-z>=0, sum t_i=(8-k)/8. Partition all k coordinates
    # by t_i/delta = integer u_i + fraction v_i.
    delta = F(8-k, 8*M)
    f, h = [], []
    for j in range(M+1):
        pos = z + delta*(j if upper else j+1)
        num, den = B*pos.denominator, pos.numerator
        w = (num+den-1)//den if upper else num//den
        f.append(w)
        # For an upper on g=(k-2-#large)/2 count only guaranteed large
        # factors; for lower count all possibly large factors. Reciprocal
        # weights are rounded up/down in the respective direction.
        h.append(w if pos > y else 0)
    power = [1]
    for _ in range(k-1):
        power = convolution(power, f, M)
    total = convolution(power, f, M)
    large = convolution(power, h, M)
    weighted = F(0)
    for d in range(1,k):
        # exact chart-volume fraction for sum of k residual fractions=d
        v = F(sum((-1)**j*comb(k,j)*(d-j)**(k-1)
                  for j in range(d+1)), factorial(k-1))
        assert v >= 0
        weighted += v*F((k-2)*total[M-d]-k*large[M-d], 2)
    return delta**(k-1)*weighted/(factorial(k)*B**k)

def log_bound(r, n=140):
    u = (r-1)/(r+1)
    assert 0 < u < 1
    low = 2*sum(u**(2*j+1)/F(2*j+1) for j in range(n))
    return low, low+2*u**(2*n+1)/((2*n+1)*(1-u*u))

lower, upper = {}, {}
for k in (4,5,6,7):
    lower[k] = integral_bound(k, 1024, False)
    upper[k] = integral_bound(k, 2048 if k in (5,7) else 1024, True)
    assert 0 < lower[k] <= upper[k]
    print('J_', k, float(lower[k]), float(upper[k]), flush=True)

odd_tail_upper = 4*(upper[5]+upper[7])
assert odd_tail_upper < F(148277, 10**6)

log14l, log14u = log_bound(F(14))
model_lo = -1 + log14l/2 - upper[4] + lower[5] - upper[6] + lower[7]
model_hi = -1 + log14u/2 - lower[4] + upper[5] - lower[6] + upper[7]
assert F(180,1000) < model_lo <= model_hi < F(183,1000)

# Explicit nonempty physical product-box sector: m in [.438,.444],
# l in [.354,.358], a_1 in [.166,.174], a_4 in [.216,.218]. All five
# exponents less than 1/4; chart Jacobian one; weight g_5=3/2.
vol = F(6,1000)*F(4,1000)*F(8,1000)*F(2,1000)
j_box_lower = F(3,2)*4**5*vol
saving_lower = (4-F(2)/F(55,100))*j_box_lower
assert saving_lower > F(21,10**8)  # 2.1e-7
print('ordinary D5+D7 coefficient upper', float(odd_tail_upper))
print('model D coefficient interval', float(model_lo), float(model_hi))
print('sector strict saving lower', float(saving_lower))
