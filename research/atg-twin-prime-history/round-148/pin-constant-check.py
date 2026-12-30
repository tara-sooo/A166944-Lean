from fractions import Fraction as Q
b=Q(1,500);a=Q(1,2000);d=Q(24,100)
assert d/58-2*b>0
assert (Q(3,100)-b)/2-2*b>0
assert (1-3*d)/2-2*b>0
assert b<Q(1,256)
f3=1830*Q(996,1000)-10605+10584*Q(988,1000)
c=f3-Q(240,7)
assert f3==Q(1674672,1000) and c>1640
print("DFI exponent margin ignoring sparse L2 gain:",d/58-2*b)
print("one-pin low coefficient <=",Q(240,7))
print("one-pin high lower coefficient >=",c)
print("conservative one-sided incidence lower:",1640*(b-a))
