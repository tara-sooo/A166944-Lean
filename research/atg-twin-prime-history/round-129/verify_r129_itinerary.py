want=[(0,55,{5,11}),(1,28,set()),(19,176,{11}),(26,335,{5}),(48,1155,{5,11})]
x=55
xs=[x]
for i in range(71):
    x=3*x//2 if x%2==0 else (x+1)//2
    xs.append(x)
assert xs[70]==3 and xs[71]==2 and 2 not in xs[:71]
for i,a,s in want:
    assert xs[i]==a and {p for p in (5,11) if a%p==0}==s
print("n=54; first shortcut arrival at 1 after",71,"steps")
for i,a,s in want: print(i,a,sorted(s))
