from math import isqrt
def trueprime(n):
    return n >= 2 and all(n % d for d in range(2, isqrt(n)+1))
def shortcut(n):
    return (3*n+1)//2 if n % 2 else n//2
q=5*11*17*29
assert q==27115 and all(trueprime(t) and trueprime(t+2) for t in (5,11,17,29,41))
n=81
path=[n]
while len(path)<=16:
    path.append(shortcut(path[-1]))
assert path[-1]==1 and 1 not in path[:-1]
assert (n+1)%41==0
m=n+q
assert m==27196 and trueprime(m+1) and m+3==59*461 and m-n==q
print("q, positive, negative:",q,n,m)
print("shortcut path:",path)
print("41|82; 41 and 43 prime; 27197 prime; 27199=59*461")
