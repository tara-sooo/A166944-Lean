from math import isqrt
def prime(n):
    if n<2:return False
    if n%2==0:return n==2
    return all(n%d for d in range(3,isqrt(n)+1,2))
def T(n): return n//2 if n%2==0 else (3*n+1)//2
def prefix(n,k):
    z=[n]
    for _ in range(k): z.append(T(z[-1]))
    return z
def orbit_to_1(n):
    out=[n]
    for _ in range(10000):
        if out[-1]==1:return out
        out.append(T(out[-1]))
    raise AssertionError("unexpected nonentry")
def deadline(n):
    a,b=orbit_to_1(n),orbit_to_1(6*n+1)
    j={z:i for i,z in enumerate(b)}
    return min(max(i,j[z]) for i,z in enumerate(a) if z in j)
x=2**40
p,q=549756575297,652835790401
r,s=1129,578242507
assert x//2<=p<=x-2 and x//2<=q<=x-2
assert all(map(prime,[p,p+2,q,r,s]))
assert q+2==r*s and r<s and r**8>x
assert p%2**32==q%2**32==761409
assert p%4096==q%4096==3649
sig=lambda n:tuple(''.join(str(v%2) for v in prefix(z,20)[:-1])
                   for z in (n,n+2,6*n+1,6*(n+2)+1))
assert sig(p)==sig(q)==('10101000101000100110','11000110001000100110',
                       '11101000000011101110','11001100001001101110')
for n,dd in [(p,213),(q,185)]:
    for m in (n,n+2):
        assert set(prefix(m,20)).isdisjoint(prefix(6*m+1,20))
        assert deadline(m)==dd
        assert prefix(m,12)[-1]==prefix(n,12)[-1]
        assert prefix(6*m+1,13)[-1]==prefix(6*n+1,13)[-1]
    print(n,"neighbor",n+2,"repair deadline",dd)
print("all exact genuine Chen and repair checks passed")
