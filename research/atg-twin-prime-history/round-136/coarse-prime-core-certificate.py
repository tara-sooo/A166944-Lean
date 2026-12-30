from fractions import Fraction as F

def loglower(a, N=20):
    u=(a-1)/(a+1)
    assert 0<u<1
    return 2*sum((u**(2*j+1)/F(2*j+1) for j in range(N)), F(0))

delta=F(1,3650)
a0=F('.002')+delta*(F(26)*16/15+F(64,225))
nu=F('.49')+a0
assert a0<36*delta
assert F('.0003')<F(1,2)-nu
c0=F(25,7)*loglower(F(9,7))
loss=F('4.094')*F('.022')/(F('.458')*F('.518'))
assert c0>loss
lb=(c0-loss)*loglower(F('3.65'))**2
assert lb>F('.868')
assert lb-F('.000097')>F('.8679')
print('nu and lower bound:', float(nu), float(lb))
