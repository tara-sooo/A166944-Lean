from fractions import Fraction as Q
a0=Q('.72391');a1=Q('.724');u=Q('.19')
s0=Q('.583974674154');K=Q('1.137348756557')
# the C_FF intercept can be written as 2s0/a+u(K-s0)/a^2
Clo=2*s0/a1+u*(K-s0)/a1**2
Ct=2-Q(2,3)*(2/a0-u/a0**2)
assert Clo>Q('1.813') and Ct>Q('.399')
Dhi=a1/2*((1-a0)*Q('2.5')+(1+a1)*Q('.01'))
assert Dhi<Q('.2562')
Khi=-a0*a0*Q('1.813')/4+a1*(2-a0)*Q('1.6')/4+a1*Q('.01')/2
assert Khi<Q('.136')
loss=16*(Q('.01')-Q('.003'))/(Q('.5709')-Q('.01'))
assert loss<Q('.20')
qlo=(Q('.23')-Q('.20')-4*a1*a1*Q('.01'))/(1+4*a1*a1)
assert qlo/2>Q('.00145')
assert 8*Q('.003')**2==Q('.000072')
print('C_FF lower, T debit',float(Clo),float(Ct))
print('conditional D upper',float(Dhi),'conditional D-QAA upper',float(Khi))
print('same-parity small-factor loss',float(loss),'conditional T>.00145',float(qlo/2))
