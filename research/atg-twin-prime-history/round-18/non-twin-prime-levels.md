# Exact subcritical level counts on primes with a provably composite neighbour

Every row counted here has a prime input but is **not** a twin-prime row. This gives a way to state the still-missing positive lower bound without counting true twin pairs as the successful rows. It does not supply that lower bound independently.

## 1. Object and theorem

Throughout, n=5 mod 6, B/2<n<=B, L=log B. The complete terminal set S is the set of individual prime endpoints of actual gap-two pairs (in the unit-six history). The two-row integer matrix and placement of [Round 16](../round-16/README.md) give, at temperature 1/L, the exact total finite-place deficit and its restriction to a finite palette:
```
D_B(n) = Σ_{q∈S} f(y_q/L),   D_P(n) = Σ_{q∈P} f(y_q/L),
y_q = v_q(n(n+2)) log q,    f(t)=log 2−log(1+exp(−t)).
```
Each is evaluated on the very same row. A finite P below is a supplied subset of S. Write r=|P| and s=s_r(d)=−r log(2 exp(−d/r)−1), so r f(s/r)=d. Put
```
P_B = {p : B/2<p<=B, p prime, p=23 mod 30}.
```
For all sufficiently large B the only possible twin partner of such a prime is p+2, a multiple of 5 larger than 5. Thus p is not in S and every y_q on this cohort is simply v_q(p+2) log q. Membership in the sampling progression does not involve testing an unknown twin pair.

**Theorem.** Fix a finite genuine palette P containing 5, and d>0 with 0<s_r(d)<1/2. On every sufficiently large dyad,
```
#{p∈P_B : D_P(p)>=d}  ≍_{P,d}  B^(1−s_r(d)) (log B)^((r−3)/2).    (1)
```
For s_r(d)<5/12 one may use only the earlier [fixed-support progression estimate](../round-08/progressions.md). For the full stated range we use the Dirichlet GRH theorem in [OpenAI family 384, frozen scope](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/docs/384.md), composed with [Grenié, Molteni & Perelli, Theorem 1](https://doi.org/10.1112/S0025579316000310). The former is a published external repository theorem with a Lean implementation; the latter is an existing analytic implication. We inspected the theorem statements, not an independent full rebuild of the external formalization. Primitivity is sufficient: induction of a Dirichlet character just introduces factors nonvanishing in the open critical strip. The modulus-one case uses RH.

## 2. Proof

Let a=Σ_{q∈P}y_q, W=∏_{q∈P}q. On this prime cohort a<=log(p+2)<=L+o(1); on the larger integer cohort one only has a<=2L+o(1). The concavity estimate and balanced lattice construction of [the integer theorem](thermal-lattice-saddle.md) apply on either interval. Jensen forces a>=sL. In sL+j<=a<sL+j+1, the sum of squared deviations from a/r is O(L(j+1)), since f'' is bounded away from zero in absolute value on [0,3] and f'<=1/2. The number of possible tuples in that shell is O_P((1+sqrt(L(j+1)))^(r−1)); after the first r−1 exponents, the last is in a fixed-width interval. All possible tuples together number O_P(L^r).

Choose s<t<1/2. For a<=tL, p≡−2 mod A, A=exp(a), is one reduced class; the prime upper bound of Brun–Titchmarsh is O_{P,t}(B/(A L)), since A<=B^t and φ(A)≫_P A. Summing over shells gives the upper half of (1). For a>tL the crude integer upper bound (B/A+1) per tuple totals O_P((B^(1−t)+1)L^r), which is negligible even when r=1. This part needs no GRH.

For the lower bound choose r−1 exponents independently with y_q within a small fixed multiple of sqrt(L) of sL/r. Set the last exponent by a ceiling so a lies in [sL+C,sL+C+log q_r], with C a sufficiently large constant depending on P,d. There are ≫_P L^((r−1)/2) tuples. All exponents tend to infinity. Taylor's theorem gives D_P>=d: the excess C/L in total mass pays for the O(1/L) variance term. Impose
```
p≡5 (mod 6),    p≡−2+q^e_q (mod q^(e_q+1))   for each q∈P.
```
This yields exactly one reduced class modulo Q=6WA≍_{P,d} B^s. It ensures p=23 mod 30 and the desired **exact** valuations of p+2; distinct tuples give disjoint sets of physical primes. In the cited short-interval theorem take x=h=B/2. The condition c φ(Q)sqrt(x)log x<=h holds uniformly, by s<1/2. Each tuple therefore has ≫_{P,d} B^(1−s)/L genuine primes on this dyad. This proves (1). In the GRH-free smaller range, Q has fixed prime support and Q<=B^t for some s<t<5/12; any exceptional prime of Round 08 eventually lies outside this fixed support. The same pointwise lower estimate follows.

## 3. Two quantitative residual tests, and the gain already proved

For fixed d>0 in the relevant domain, s_r(d)>2d for finite r, and s_r(d) decreases to 2d. This follows from f(t)<t/2 for t>0 and strict concavity, or the explicit inverse. Define N_d(B)=#{p∈P_B : D_B(p)>=d}, with the complete, non-prespecified terminal content of the actual matrix. Since 2f(1/4)>2/9, every r>=2 satisfies s_r(2/9)<1/2. For example use log cosh(t)<=t²/2. The following is an equivalence, not an unconditional supply at the displayed exponent:
```
Infinitely many twin primes
   ⇔ limsup_{B→∞} log(max(1,N_{2/9}(B)))/log B >= 5/9.                  (2)
```
In fact under infinitude the liminf is >=5/9. To prove this take an arbitrarily large *fixed* genuine palette containing 5, apply (1), then take the supremum over its size. Under finiteness take the entire true set in (1); its limiting exponent is strictly smaller than 5/9. The argument never asserts any lower bound uniform in a simultaneously growing r, or equality of the full exponent in the infinite case.

As a separate version **without using family 384**, d=1/5 and r>=3 give s_r(1/5)<5/12: r f((5/12)/r)>=5/24−(5/12)^2/(8r)>1/5. Thus (2) with d=1/5 has right hand side 3/5 by precisely the fixed-support result of Round 08. Conversely the d=2/9 version genuinely uses an extended modulus range: 2d=4/9>5/12.

The 204 previously certified endpoints, including 5, give at d=2/9 an unconditional-on-infinitude lower bound (using the published family 384)
```
≳_P B^0.55531321941134… (log B)^100.5,
1−s_204(2/9) = 0.55531321941134…  <  5/9.
```
Here the expression in the exponent is the **exact** 1−s_204, not a rounded lower-bound exponent. The unrounded gap is about 0.0002423361442. The fixed-palette bound is also a matching upper for those same places. No log factor, improved rounding of the same tuples, or assertion about finitely many more endpoints closes a fixed positive power gap.
