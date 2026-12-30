from fractions import Fraction as Q
def logbounds(x):
    h=(x-1)/(x+1);N=64
    lo=2*sum((h**(2*j+1)/Q(2*j+1) for j in range(N)),Q(0))
    hi=lo+2*h**(2*N+1)/((2*N+1)*(1-h*h))
    return lo,hi
M=Q('1.25276296');m=Q('.69314719')
assert logbounds(Q('3.5'))[0]>M and logbounds(Q(2))[1]<m
bound=Q('8.188')*Q('.04')*(Q('92.48')*M**4/24+Q(30)*Q(6,24)*M*M*(M*M-m*m))
assert bound>Q('7.3065')
print('conservative ordinary envelope lower',float(bound))
