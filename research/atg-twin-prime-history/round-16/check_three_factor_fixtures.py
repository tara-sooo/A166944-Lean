"""Small exact degree-three swaps on the 102-pair finite input of Round 07."""
from math import isqrt
import json

def prime_small(n):
    return n >= 2 and all(n % d for d in range(2, isqrt(n) + 1))

# Same finite cutoff/progression as Colours.lean. Trial primality only for
# the small candidate endpoints; no factorization routine is used.
lows = [6*i+5 for i in range(655) if prime_small(6*i+5) and prime_small(6*i+7)]
assert len(lows) == 102 and max(lows)+2 == 3931
known = set(lows)
swaps = []
for a in lows:
    for u in lows:
        # With one lower a and two uppers u+2,v+2,
        # the exact numerator identity is (u-a)(v-a)=(a+1)^2.
        if u <= a or (a+1)**2 % (u-a):
            continue
        v = a + (a+1)**2 // (u-a)
        if v < u or v not in known:
            continue
        n, other = a*(u+2)*(v+2), (a+2)*u*v
        assert n % 6 == 5 and other == n+2
        swaps.append({"lower_factors_index": [a,u,v], "n": n, "F(n)": other})
swaps.sort(key=lambda row: row["n"])
assert [r["n"] for r in swaps] == [845,107909,5248457,1149982019,2125761569]
print(json.dumps({"known_pairs": len(lows), "swaps_with_three_prime_factors": swaps}, indent=2))
