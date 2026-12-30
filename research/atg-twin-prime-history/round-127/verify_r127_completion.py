from fractions import Fraction as Q
v,b,B=Q(1,100),Q(7,100),Q(5709,10000)
c,d=Q(13,100),Q(8,100)
k=4*(1-c)+c/d
s0=4+c*c*(1/d-4)
r=(B-v)/(B-b)
q=(r-1)/(r+1)
lo=2*sum((q**(2*j+1)/(2*j+1) for j in range(50)),Q(0))
Iupper=(b-v)-(B-b)*lo
sup=s0+2*k*k*Iupper
g=Q(325499496680,10**12)
Qup=2*sup*g
assert sup<Q(4317222,10**6)
assert Qup<Q(2810508,10**6)
old=Q(2827955432497,10**12)
assert old-Qup>Q(17447,10**6)
print("s upper",float(sup))
print("whole response upper",float(Qup))
print("saving vs previous certified upper",float(old-Qup))
