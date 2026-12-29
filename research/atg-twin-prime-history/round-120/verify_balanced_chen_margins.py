"""R120 finite rational checks for three balanced cutoffs and the symmetric margin."""
from fractions import Fraction as F

def log_bounds(v, m=40):
    assert v >= 1
    u = (v-1)/(v+1)
    lo = 2*sum((u**(2*j+1)/F(2*j+1) for j in range(m)), F(0))
    return lo, lo + 2*u**(2*m+1)/((2*m+1)*(1-u*u))

def up(v, m=10**12):
    return F(-((-v.numerator*m)//v.denominator), m)

def down(v, m=10**12):
    return F(v.numerator*m//v.denominator, m)

B = F('0.5709')
for a in [F(1,4), F(27,100), F(3,11)]:
    k = 4096
    step = (1-3*a)/k
    I = F(0)
    for i in range(k):
        t = a+i*step
        I += up(step*log_bounds((1-a-t)/a)[1]/(3*t*(1-t)))
    A1 = down(2/B*log_bounds(B/a-1)[0])
    T = up(2/B*I)
    C = A1-T
    D = log_bounds((1-a)/a)[1]-1
    gap = C-D
    print(a, 'I_upper',float(I),'C_lower',float(C),'Dmodel_upper',float(D),'gap_lower',float(gap))
    if a==F(1,4):
        assert C>F('.358') and D<F('.099') and gap>F('.259')
    elif a==F(27,100):
        assert C>F('.087') and D<F('-.005') and gap>F('.092')
    else:
        assert C>F('.045') and D<F('-.019') and gap>F('.064')
a=F(109,400)
D = log_bounds((1-a)/a)[1]-1
assert D < F('-.018')
assert (-2*D-F('.030'))/2 > F('.003')
print('balanced symmetric: bare signed main < -0.018; sufficient allowance 0.030')
