# Square-kernel characters and the sharp weighted physical Pell correlation

Paper argument, 2026-12-28, supplemental to Round 15. All statements concern the actual integer map on (n,6)=1, not a factor-recovery method. For prime q>3 write e(q)=1 for q≡1(6), −1 for q≡5(6), F(q)=D(q)=q−2e(q), extend F completely multiplicatively, and put Γ(n)=nF(n). Let S be the set of actual eligible twin endpoints (both signs, q>3), and sf(n) the squarefree kernel of n. We use the Round 15 identity that Γ²(n) is a square exactly when sf(n) is supported on S. The following refinements identify an exact character-law obstruction and a weighted two-point criterion that works even for a sparse infinite S on the same physical adjacent integers. They do not establish a lower bound forcing new twin primes.

## 1. Full random-character law, not just a square probability

Choose independent fair signs epsilon_q for **all prime labels** q>3 and extend to a completely multiplicative sign χ. Define g(n)=χ(Γ²(n)). For each actual terminal endpoint q, Γ²(q)=q² D(q)², so g(q)=1 deterministically.

For a nonterminal q, D(q) is composite and all its prime factors r satisfy r≤(q+2)/5. In particular r and D(r) are strictly below q. Exactly
```
Γ²(q) = q D(q)^2 prod_{r^k || D(q)} D(r)^k.
```
Consequently
```
g(q) = epsilon_q times a sign determined by epsilons of smaller primes.
```
For any finite range of prime labels, condition on all terminal epsilon values therein. In increasing order of nonterminal primes, the displayed rule is an invertible triangular map of independent fair signs to independent fair signs. Hence the entire finite collection of g(q) over nonterminal primes is jointly independent fair Rademachers, also independent of the conditioned terminal epsilon values. Since g is completely multiplicative, every finite joint distribution of its integer values is **exactly** that of the usual random completely multiplicative sign function with the primes of S deterministically set to +1.

For example E g(n)=1_{sf(n) supported on S}, and E g(n)g(m)=1_{sf(nm) supported on S}; these are equalities, not a heuristic independence of n and m. For a finite set S the count of square-accepted n≤X, (n,6)=1, is
```
A_S(X) = (sqrt X/3) prod_{q∈S}(1+q^(−1/2)) + O_S(1).
```
Indeed n=s a² with s a squarefree S-product and (a,6)=1. This also describes the character mean exactly.

There is a sharp second-moment positive baseline. Put c_S=(1/3)prod_{q∈S}(1+q^(−1/2)) and d_S=(6/pi²)prod_{q|6 prod_{r∈S}r}(1+q^(−1))^(−1). Then
```
E |sum_{n≤X,(n,6)=1} g(n)|² = c_S² d_S X log X + O_S(X).
```
To see this, condition on the squarefree kernel t outside S; its class is t s a² with s as before and has size c_S sqrt(X/t)+O_S(1), uniformly for squarefree t≤X coprime to 6 and S (terms with ts>X change the formula by at most O_S(1)). Two integers have identical random sign exactly on matching t in the mean square. Squaring and summing over t gives the claimed expression, since the squarefree integers coprime to 6 and S have harmonic sum d_S log X+O_S(1) by the usual square-divisor expansion. The total rounding error is O_S(sqrt X sum_{t≤X}t^(−1/2)+X)=O_S(X).

This exact law is a narrow obstruction to an inference from uniform random character moments, concentration or Gram positivity to a new terminal prime. For any particular finite actual S those abstract random-sign laws already hold, with S frozen. They do not supply a new frozen coordinate.

There is a different possible meaning of a leaf character: a completely multiplicative sign κ on the **upper terminal labels** composed with the genuine envelope M(n). That character is trivial on Γ(n) itself, because M(D(q))=M(q) (also at a terminal pair, whose upper label is shared). Thus κ(M(Γ(q)))=κ(M(q))²=1. All iterated Γ values are automatically +1 for this character family: it is not a square detector on the full integers. The two meanings of character must not be conflated.

## 2. An actual adjacent-square correlation, sharp for finite S

Restrict to n≤X with n≡5 mod6. Then both n,n+2 are coprime to 6 and to one another. The joint character law gives
```
E[g(n)g(n+2)]
 = 1_{Γ²(n) square and Γ²(n+2) square}.                     (1)
```
The equivalence with the two separate square tests uses coprimality: odd exponents at an outside-S prime cannot cancel between these two consecutive odd integers.

If S is finite, all accepted adjacent pairs take the form n=s a², n+2=t b² with s,t squarefree products from S and gcd(s,t)=1. For fixed s,t, we need
```
t b²−s a²=2.
```
When s=t=1 there are no such integer squares (their difference cannot be 2 mod4). Otherwise st is nonsquare and the equation becomes
```
(tb)²−st a²=2t.
```
It has O_{s,t}(log X) solutions at height n≤X. For completeness put D=st and use a fixed positive norm-one Pell unit epsilon>1 in Z[sqrt D]. Every positive solution x+y sqrt D of norm 2t can be multiplied by an integral power of epsilon to have real value in [1,epsilon). Its conjugate then also lies in a fixed bounded interval, since their product is 2t, leaving only finitely many integral representatives. Each representative has O(log X) powers in the given height range. Dropping the conditions x divisible by t and a,b coprime to 6 only enlarges this upper bound. Summing the finitely many s,t proves an O_S(log X) upper for the physical correlation (1).

This order already occurs with one known twin. More precisely let p be a true lower twin and t=p+2 its upper twin. Starting at a=b=1 in t b²−p a²=2, set epsilon=p+1+sqrt(pt), of norm one. Multiplication by epsilon sends the solution to
```
a'=(p+1)a+t b,     b'=p a+(p+1)b.
```
As p≡−1 and t≡1 mod6, this is (a',b')≡(b,−a) mod6. Therefore every forward iterate has a,b∈{±1} mod6 and n=p a²≡5 mod6. Both square tests are true because their squarefree kernels are the actual twin endpoints p,t. Along this orbit, a grows asymptotically by epsilon at each step, so the number of n≤X is
```
(log X)/(2 log epsilon)+O_p(1).
```
All these are actual integers passing both tests; no independently selected partner or arbitrary square is used. Thus even arbitrarily long positive unweighted adjacent-square persistence is compatible with a fixed finite palette.

## 3. A weighted count that does not lose sparse true twin pairs

On this same physical input define
```
W(X) =
 sum_{n≤X,n≡5(6)} 1_{Γ²(n) square} 1_{Γ²(n+2) square}
                    log(sf(n) sf(n+2)).
```
Equivalently use the character average in (1) in place of the two indicators. The weight is computed on the same original pair n,n+2, not on individually optimized members.

Then the following is an exact infinitude criterion:
```
S infinite    iff    W(X)/log X → infinity.                 (2)
```
If S is finite, the fixed s,t Pell count above proves W(X)=O_S(log X), since each weight log(st) is fixed on its corresponding finite family.

Conversely each true lower twin p supplies the orbit from §2 with **constant** weight log(pt), hence contributes
```
[log(pt)/(2 log(p+1+sqrt(pt)))] log X + O_p(1)
```
to W(X). The displayed coefficient exceeds 1/2 for every p≥5: p+1+sqrt(pt)<2p+2<pt. Orbits from distinct lower twins are disjoint because their n have different squarefree kernels p. Thus for any fixed k available true twin pairs one obtains liminf_{X→∞} W(X)/log X≥k/2. If there are infinitely many, take k arbitrarily large **before** X→∞; this proves divergence of the ratio, without any counting exponent or uniform supply hypothesis. It avoids the possible small 1/log epsilon coefficients of very sparse large twin endpoints.

This is a genuine positive supply for every supplied twin, accumulated in the same global test, and its finite-palette bound is sharp in order (the known pairs already give positive multiples of log X). It does not prove an independent lower with unbounded coefficient. In particular positivity, infinitude of accepted pairs, or a single finite coefficient above zero cannot establish the needed assertion. The unresolved issue is arithmetic growth beyond all finite-palette logarithmic coefficients.
