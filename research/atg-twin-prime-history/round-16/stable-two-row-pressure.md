# The stable genuine-neighbour 2 by 4 matrix and its exact thermal prices

Pure arithmetic and paper ATG calculation on the fixed true neighbour map. For a prime q>3 set D(q)=q-2e(q) as usual, extend it completely multiplicatively to F on the positive integers coprime to 6. Let S denote the set of actual twin-prime endpoints (>3), with no assumption of finiteness unless stated. For actual n=5 mod 6, n>=5, take any integer k>=ceil(log_2(n+2)), and put
```
U(x)=F^(2k)(x)   (x=n or n+2),
C(x)=gcd(x,U(x)),
M(n) = [ n     U(n)       0        0         ]
       [ 0      0        n+2       U(n+2)    ].
```
This is one fixed two-site placement with integer coefficients. No new square classifier is used.

## 1. Stabilization and a depth-independent height bound

If q is nonterminal, D(q) is composite and all its prime factors are at least 5. Each actual child r satisfies r<q/2: indeed r<=(q+2)/5<q/2. After at most ceil(log_2 x) child steps from any prime factor of x, only terminal primes remain. There the action F swaps the two endpoints of a true twin pair; two iterations are identity on each such prime. Thus U(x) is supported on true terminals, and each terminal exponent already present in x is retained at least in its original amount in U(x), because 2k is even and all factor contributions are nonnegative. It follows exactly that
```
C(x) = [x]_S = prod_{q in S} q^(v_q(x)).
```
This definition of S-part makes sense even for infinite S, since each x has finite support.

Define b on the prime vertices by b(q)=q-1 at nonterminals and b(q)=l-1 on both endpoints (l,l+2) of a twin pair. Extend b completely multiplicatively. Then b(F(q))<=b(q). For terminal q it is equality. If D(q) is composite, choose any actual prime child r with multiplicity, so D(q)/r>=5. As b(s)<=s-1 for every prime s>3, the product of the child b values is at most
```
(r-1)*D(q)/r <= D(q)-5 <= q-3 < q-1.
```
All multiplicities are retained in this bound. Set alpha=log(7)/log(4)=1.403677...<1.405. Since for t>=4, t^alpha>=7t/4>=t+3, one has q<=b(q)^alpha on all vertices, including the upper endpoint at q=7 (the extremal case). Therefore for every depth h>=0
```
F^h(x) <= b(F^h(x))^alpha <= b(x)^alpha <= x^alpha.
```
In particular log ||M(n)||_F <= alpha log(n+2)+O(1), with a uniform constant, independent of k and of any endpoint palette.

## 2. Common local Smith form and exact derivative

Since gcd(n,n+2)=1, gcd(C(n),C(n+2))=1. The gcd of all entries of M is 1. The only nonzero 2 by 2 minors are the four products obtained by taking one choice from each nonzero row block. Their gcd is C(n) C(n+2). Thus the two nonzero global Smith factors are exactly
```
(1, C(n) C(n+2)).
```
The corresponding integral unimodular maps are legitimate at every finite place; the fixed two-site geometry has distance 1. Write
```
a_l(n)= v_l(C(n) C(n+2))*log l,
f(u)=log(2)-log(1+exp(-u)),    u>=0.
```
The common generic price is H(M)=log 2. The exact local price at every rational place l and lambda>0 is
```
P_{l,lambda}(M(n))=log(1+exp(-lambda*a_l(n))).
```
These facts are the ordinary two-site diagonal case of the scalar/direct-sum and integral-point-map axioms of Eto, arXiv:2612.39031v1, Def.5.12. No input is replaced at another place. Put D_lambda(n)=sum_l f(lambda*a_l(n)); the sum is finite. Its right derivative at lambda=0 is exactly
```
D'_0(n)= (1/2) sum_l a_l(n) = (1/2)log(C(n) C(n+2)).
```

For finite S, use [Bugeaud--Evertse--Gyory, *S-parts of values of univariate polynomials, binary forms and decomposable forms at integral points*](https://arxiv.org/abs/1708.08290), Theorem 2.1(i) of the [authors' journal PDF](https://irma.math.unistra.fr/~bugeaud/travaux/BuEvGy-AAdef.pdf). For a degree d>=2 integer polynomial without multiple roots and a fixed nonempty finite S, the S-part is O_{S,f,epsilon}(|f(x)|^(1/d+epsilon)). The constants are ineffective; no bound uniform in S is asserted. Apply it to f_polynomial(X)=X(X+2), degree 2, distinct roots, nonzero at n>=5. Under finite S we obtain
```
log(C(n) C(n+2)) <= (1+o(1)) log n.
```
The lower bound for this normalized limsup is attained already by n=5^m with m odd (5 is a genuine endpoint); C(n)=n. Thus finite twins imply limsup D'_0(n)/log n=1/2. Under infinite twins there are arbitrarily large true lower n with C(n)=n and C(n+2)=n+2, giving limsup 1; the reverse bound follows from C(x)<=x. These are sharp different values but not by themselves a lower bound above the finite-twin value.

## 3. Exact fixed-lambda conclusion and its normalized limitation

For every fixed lambda>0, f is increasing, nonnegative, bounded above by log 2. If S is finite, let R=|S| (R>=2). Then D_lambda(n)<=R log 2. Choose n supported on all S, with every exponent tending to infinity, and adjust the exponent of 5 by at most one to have n=5 mod 6. Since all primes in S are >=5 and divide n, none divides n+2. Therefore C(n)=n, C(n+2)=1, and each terminal contribution tends to log 2. Consequently
```
limsup_{n=5 mod 6} D_lambda(n) = R log 2       (finite S).
```
If S is infinite, choose products of any increasing finite collection of actual terminals (adjust 5 as before). Each selected terminal contributes at least f(lambda log 5)>0; thus the same limsup is infinite. This fixed-lambda statement is an exact criterion on this one placement, but its increasing products are not a supply of independently proved new terminals.

In contrast, normalizing this fixed-lambda deficit by log n always tends to zero, even under infinite twins. Indeed it is at most log(2)*omega(n(n+2))=O(log n/log log n), by the product bound on distinct primes and Stirling. The fixed normalized temperature, rather than fixed lambda normalized afterward, is important.

## 4. One fixed rescaled temperature, with a strict gap and an exact finite value

Fix once and for all a real t>0. For each n take the prescribed lambda_n=t/log n, the same rule for all places. Equivalently on a dyadic window B/2<n<=B use the single common temperature t/log B; the limsup statements below are unchanged. Write L=log n. The function f is concave on [0,infinity), with f(0)=0 and f'(0)=1/2. If S is finite, all nonzero a_l belong to its R places, and the S-part theorem in section 2 gives
```
D_{t/L}(n) = sum_{l in S} f(t*a_l/L)
         <= R f((t/R)*(1+o(1))).
```
The bound is actually attained in the limsup. For a large parameter T take the exponent of each q in S to be floor(T/log q), and change the exponent of 5 by at most one to enforce the odd sign mod 6. This gives log n=R T+O_S(1). All q in S divide n and none divides n+2, so each a_q(n)/log n tends to 1/R. Thus
```
limsup_{n=5 mod 6} D_{t/log n}(n) = R f(t/R)       (finite S).  (1)
```
This is strictly below t/2 for t>0.

Under infinite twins, using only the true twin inputs n gives
```
limsup D_{t/log n}(n) >= 2 f(t).                             (2)
```
For the entirely fixed choice t=1, one has 2 f(1)>1/2: since exp(-1)<1/2, f(1)>log(4/3)>1/4 (for example log(1+x)>x/(1+x) at x=1/3). Thus the normalized micro-temperature test has a strict gap without a further lambda-to-zero limit:
```
finite twins: limsup = R f(1/R) < 1/2;
infinite twins: limsup >= 2 f(1) > 1/2.
```
The gap follows on the very same physical matrix; its archimedean Frobenius cost remains O(log n) and so lambda_n log ||M||_F is O(1), independent of history depth. The generic local-vs-global upper comparison alone does not give a lower exceeding 1/2: this two-site price is exactly the ordinary determinantal content, and the cost bound above still permits the known true-twin value. No argument here constructs n with a strict excess without using actual terminal primes in the construction.

## 5. A concrete limitation on positive lower bounds on this same physical family

Even without assuming finite twins, the ordinary upper twin sieve gives #{q in S:q<=B}=O(B/(log B)^2), hence sum_{q in S}1/q<infinity. Within the actual progression n=5 mod 6, avoiding 0 and -2 at each member of a finite subset of S has relative asymptotic density prod_q(1-2/q) by CRT. The omitted terminal primes q>T can remove at most
```
O(B sum_{q in S, q>T} 1/q) + O(#{q in S:q<=B+2})
```
rows on a dyad. Let first B and then T tend to infinity. Thus the relative density of actual rows with neither n nor n+2 divisible by any terminal prime exists and equals the strictly positive product prod_{q in S}(1-2/q). All these rows have C(n)=C(n+2)=1 and all finite-price deficits identically zero, regardless of whether twins are finite or infinite.

Moreover there is a small unconditional mean for the rescaled-temperature readout. Summing the contribution of q^k to log C(n) on the dyad gives at most log q times O(B/q^k+1), and the same holds for n+2. The main sum is O(B sum_{q in S,q<=B+2} log q/(q-1))=O(B log log B), by partial summation of the upper twin sieve. The progression-rounding errors total O(log B * #{q in S:q<=B+2})=O(B/log B). Since f(u)<=u/2, the mean of D_{t/log B}(n) on the dyad is O_t(log log B/log B)=o(1), unconditionally. The t=1 strict gap in section 4 is therefore genuinely a **limsup** target on selected physical rows, not a uniform or full-population mean lower bound. This is a specific fact about the same actual matrix, not a claim about other geometries.

**Status.** The exact stable gcd and Smith form, derivative dichotomy, fixed positive lambda unnormalized criterion, and the exact finite-S rescaled-temperature price (1) are verified. The strict gap (1)--(2) gives a concrete one-matrix lower-bound target; that independent lower bound is unproved. No general computational or cryptographic problem is considered.
