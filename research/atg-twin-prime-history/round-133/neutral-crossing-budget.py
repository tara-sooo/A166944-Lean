"""R133: outward finite budgets, using only integer and rational operations."""
from fractions import Fraction as Q
from math import factorial
def gap(s): return 4/s/factorial((s-1).__floor__())
h=Q('.001'); lam=Q('2.303'); s1=Q('19.9'); s2=Q('14.9')
# exp(2.303)>10 and exp(2.996)>20, for harmonic and E1 bounds.
def exp_lower(z): return sum((z**i/factorial(i) for i in range(32)),Q())
assert exp_lower(lam)>10 and exp_lower(Q('2.996'))>20
assert Q('2.996')-Q('.576')+Q('.05')<=Q('2.470')
c=4*Q(7**2,2)+30*Q(7**3,6)
yx=4/h*c*(480*gap(s1)+Q(1,factorial(20)))
z=4/h*lam*(480*gap(s1)+Q(2,factorial(46)))
hr=4/h*lam**2/2*(Q('.52')*(480*gap(s1)+Q(1,factorial(45)))+Q('.005')*(485*gap(s2)+Q(1,factorial(45))))
assert yx<Q('1.10e-7') and z<Q('1.4e-10') and hr<Q('1.11e-6')
assert yx+z+hr<Q('1.23e-6')
b=Q('7.243'); mass=Q('4.728')
ztail=2*Q('4.11')*149*(b**37/factorial(37)/(1-b/38)+2*lam*b**36/factorial(36)/(1-b/37))
htail=2*Q('4.11')*149*Q('.525')*2*(2*mass)**37/factorial(37)/(1-2*mass/38)
assert ztail<Q('1.79e-7') and htail<Q('.000158')
total=Q('.001725')+Q('.000468082405')+Q('2e-17')+yx+z+hr+ztail+htail
assert total<Q('.002352') and Q('.552162')+Q('3.78485')-total-Q('4.33')>Q('.0046')
def up12(z):return Q((z.numerator*10**12+z.denominator-1)//z.denominator,10**12)
for name,value in [('old_pair_triples',yx),('singleton_divisor_restriction',z),('new_divisor_score',hr),('singleton_absolute_tail',ztail),('new_score_absolute_tail',htail),('global_total',total)]:
 print(name,float(up12(value)))
