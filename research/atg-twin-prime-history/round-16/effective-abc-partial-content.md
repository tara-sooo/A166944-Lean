# Official rational abc and an effective partial-terminal-content threshold

Independent source application, 2026-12-28, for Round 16. This note checks an external statement in the official public OpenAI mathematics repository and works out a direct quantitative consequence for *partial* terminal content. It does not certify the external proof, and does not prove twin-prime infinitude.

## 1. Primary source and version

The public repository openai/math main HEAD observed via its GitHub commit API was
```
0364b3e06d1c3b91010358658966a9ae79491f15
2026-12-27T07:10:00Z
Merge pull request #11 from openai/codex/update-12-25
```
At that fixed commit we directly read OpenAI, [*The abc conjecture*, December 11, 2026, source Theorem A (Effective abc), lines 128–138](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L128-L138), source blob c6e8f56d4b1fc5666b332365ca69c2824d4130ac. The stated theorem concerns positive relatively prime integers a,b,c with a+b=c and every real epsilon>0. Writing tow_0(t)=t and tow_(j+1)(t)=2^tow_j(t), the actual claimed bound is
```
c ≤ max{ C_epsilon, rad(abc)^(1+epsilon) },
C_epsilon=tow_6(10^15 (1+ceil(1/epsilon))).
```
This is the rational theorem in its own source, not merely the repository [overview item 383](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/overview.tex) or a statement over varying-degree number fields. For reference overview item 384 separately claims Dedekind ERH and Dirichlet/finite-order Hecke RH; neither is used in this application. Below, all consequences of the stated abc theorem are conditional on accepting that source as an available external result; we have not replayed or independently proved it.

## 2. An effective inequality on the very same partial content

Use precisely the integer n≡5 mod6 of Round 16 and its actual terminal set S, as defined there. Write A(n)=C(n)C(n+2)=[n(n+2)]_S, with C(m) the full S-supported part, and put R_A=rad(A(n)). This is the original two-entry partial-content test, not the stronger assumption that both entries are entirely terminal-supported. The odd numbers n,n+2 are coprime, so A is a divisor of their product, and their nonterminal part c'=n(n+2)/A has support disjoint from A. Hence
```
rad(2 n(n+2)) = 2 R_A rad(c') ≤ 2 R_A n(n+2)/A(n).         (1)
```
Apply the stated rational abc theorem at the one physical triple a=n, b=2, c=n+2. The triple is pairwise coprime and positive, for every integer n in this family. For n+2>C_epsilon the first branch of the max bound is impossible and (1) gives
```
A(n)/n ≤ 2 R_A (n+2)^[epsilon/(1+epsilon)].                 (2)
```
This is an effective inequality on the actual measured content, even if S is infinite or unknown. It uses no primality of either entry of the triple.

If S_0 is a specified finite known palette and P_0=prod_{q∈S0}q, then every n whose actual terminal support in A is contained in S_0 obeys (2) with R_A≤P_0. Thus either of the following conditions on a single actual n beyond C_epsilon forces a previously absent twin endpoint:
```
 A(n)/n > 2 P_0 (n+2)^[epsilon/(1+epsilon)];
 or A(n)≥n^(1+delta) and n^delta > 2 P_0 (n+2)^[epsilon/(1+epsilon)].
```
Take any fixed epsilon with epsilon/(1+epsilon)<delta. This gives an explicit height version of the [Round 16 terminal-content threshold](adjacent-terminal-content.md), whose finite-S proof from the Subspace Theorem and the S-part theorem did not supply an effective cutoff. It also extends the previous abc application to complete fixed/true swap pairs: (2) applies to every *partially* terminal-supported adjacent integer, with no requirement F²(n)=n or n prime.

For any unbounded sequence of actual n with A(n)≥n^(1+delta), fixed delta>0, (2) implies
```
liminf log R_A/log n ≥ delta
```
by first fixing epsilon and finally letting it decrease to zero. In particular this power surplus would force a large amount of **actual** terminal radical, not merely repeated powers of a few known primes. If Y is the largest terminal factor occurring in A, the twin-prime upper sieve gives log R_A≪Y/log Y. Thus Y≫_delta log n loglog n for the same actual sequence. This is a quantitative certificate on the terminal support of a partial-content surplus, not a supply of such roots.

## 3. An explicit sufficient subpower surplus

The exact threshold in the primary source also permits a slowly varying exponent; one must use its quantifiers rather than silently let epsilon(n) tend to zero in an unknown constant. Let J(n)=log_2 applied six times to n+2, for sufficiently large n that J≥8*10^15, and put
```
N=floor(J/(2*10^15)),  epsilon=1/(N−1).
```
Then 1+ceil(1/epsilon)=N, and C_epsilon=tow_6(10^15 N)≤tow_6(J/2)<n+2. Also epsilon/(1+epsilon)=1/N≤4*10^15/J. Equation (2) therefore gives explicitly
```
A(n)/n ≤ 2 R_A exp[(4*10^15/J(n)) log(n+2)].                (3)
```
Under finite S the radical R_A is bounded by the product of that entire finite S. It follows that, conditional on the quoted theorem, the existence of arbitrarily large actual n≡5(6) with
```
A(n)/n ≥ exp[(5*10^15/J(n)) log n]                          (4)
```
would imply infinitely many twin primes. This is a sufficient *subpower* surplus, strictly weaker than requiring any fixed power n^delta. The constants were chosen conservatively; J(n) grows extremely slowly.

The proof involves no assumption about how densely the upper colours would occur if they were infinite. In the other direction the bare infinitude of twins gives arbitrarily large true twin inputs and hence A(n)=n(n+2), which certainly pass (4). Thus conditional on the stated effective abc theorem the explicit test (4) is also a finite-vs-infinite separator, while its finite-S quantitative bound is the genuinely new information.

No positive lower producing (4) has been established. The Round 16 CRT supply below exponent 1, and its unbounded logarithmic overshoot A(n)/n≳log n from only two fixed terminal endpoints, lie strictly below the right side of (4). Indeed log n/J(n) still dominates loglog n. Neither those real positive examples nor the earlier analytic one-root moment automatically give this surplus on the same adjacent pair. The external theorem's direction is an upper constraint on excessive content; it does not create content on any input.

## 4. A limited additional source check: the new Artin positive-interpolation paper

The December 25 source [*Artin holomorphy and positive interpolation*](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Artin-holomorphy-and-positive-interpolation-December-25-2026/build/main.tex), read at the same fixed commit, blob 150187d2bddedcc400914f9dac387408685ea3b3, states its first theorem for a continuous finite-dimensional complex representation of a number-field absolute Galois group with **finite image**. It claims entireness and the critical-line zero location for the completed Artin L-function after removing the trivial factors. Its positive-interpolation theorem starts with one finite Galois extension K/Q, group G, and a real smooth compactly supported function on R×G; it constructs a nonnegative smooth function on a prescribed half-line with prescribed Artin-zero Fourier matrices and jets. This positivity is a property of that continuous interpolating function, not a lower bound for a discrete actual prime subset or for the Round 16 A(n).

There is a precise domain mismatch for trying to transfer this directly to the fixed-gate F_3 Euler product of Round 14. Let G_3 be its actual good prime set, known to have density zero by the upper bound #G_3 in a dyad ≪B/log²B. Suppose, outside finitely many primes, its indicator were a class function of Frobenius in one fixed finite Galois extension. Every conjugacy class of that fixed group has positive prime density by Chebotarev, so this class function, if nonzero on even one class, would give positive density for G_3. It must thus vanish on every class, leaving G_3 finite. The same argument applies to the indicator of the actual terminal set.

In particular an exact representation, outside finitely many local factors, of F_3 as a finite product of Artin L-functions to fixed powers (on fields of finite degree and finite-image representations) would impose this restriction: the prime coefficient in its logarithmic Euler expansion would be a fixed linear combination of the finite-image Frobenius traces. Passing to a common finite Galois compositum makes it a class function. If G_3 were infinite but of density zero, this cannot be such a representation. This is not a no-go theorem for infinite towers, varying finite groups, or different arithmetic inputs. It is a specific explanation why the new Artin holomorphy and continuous positive-interpolation results do not by themselves supply the missing positive mass of the terminal or fixed-gate set.

The concrete new usable consequence here is (3)–(4), from the official rational abc statement and the real partial-content input. Neither the claimed ERH nor the further Artin statement is needed to derive it or to control its direction. The genuine positive lower remains unresolved.

## 5. The direct one-band projective spectral comparison does not replace (2)

We also checked the specific first- and second-order formulas of OpenAI, [*Absolute spectral height inequalities on the projective line*, December 14, 2026](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex), source blob 35e2df39e877a246ec713b755ec3d49077cfd6c3. The opening two-layer theorem (source lines 270–308) explicitly requires a nonrational x; the actual Round 16 point x=n is rational. The general absolute spectral height theorem (source lines 844–855) does allow a rational mark, but has its specified stability condition. The later unrestricted-weight result is explicitly for nonrational marks and cannot remove that condition for n.

There is also a straightforward quantitative scale check for the natural single-band data. Use the identity determinant-one Archimedean metric and the actual rational mark [n:1]. At a terminal prime ell dividing n take flag alpha=(0,1), beta=(1,0); at a terminal ell dividing n+2 take alpha=(-2,1), beta=(1,0). They are unimodular flag bases. Their local coordinate t is respectively n or n+2, so their actual contact c_ell has sum log A(n) over these terminal places. Take weights zero elsewhere, and one fixed frequency interval I=[1,T) with 1<T<5, so no p-orbit of active frequencies overlaps itself at any of these places. The exact isolated integrands of the primary source (lines 365–381 and Lemma cited there), in its notation c=nu(t), d=min(c,nu(partial t)), x=u w_v, are
```
I_1(x)=min{x/2,c−x/2} ≤ c/2,
I_2(x)=min{x,d,2c−x} ≤ c.
```
With rational integral t, the zero-weight unused places add no positive amount. On this interval at order 1 the sum of terminal gains is ≤R(I) log A/2, and at order 2 it is ≤R(I) log A. These statements hold even if one can choose the weights to satisfy the theorem's stability test. The flag-height costs on the left have nonnegative height in this metric, and hence cannot increase that left side. The term on the right is respectively R(I) h([n:1]) or 2R(I) h([n:1]), where h([n:1])=log n+o(1); the fixed single-band quadratic correction is independent of n.

Accordingly for an input with log A=(1+delta)log n and fixed 0<delta<1, these specific one-band upper readings already have a linear-in-log-n slack below the height budget, even with optimally chosen local weights. This direct comparison on the actual rational mark cannot contradict such a surplus under finite terminals, much less produce a positive lower for it. This is a restricted issue of applicability and scale, not a no-go claim for arbitrary higher orders, varying frequency profiles, marks or optimized metrics. The effective rational abc application in §2–3 directly gives the upper bound at the required exponent one instead.
