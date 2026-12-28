# A small-power weighted comparison that would force actual twin primes

The two independent block constructions in [small-density-coset-block-sieve.md](small-density-coset-block-sieve.md) and [cyclic-class-model-lower-polynomial.md](cyclic-class-model-lower-polynomial.md) avoid the nonmultiplicative divisor-main-term obstruction in [negative-class-weighted-profile.md](negative-class-weighted-profile.md). We record explicitly the two-sided omission control for the near-unit-level version. This is a theorem about the model and an upper error estimate on the true population. Its one outstanding comparison is not supplied by the classical Bombieri–Vinogradov theorem, and it does not prove twin prime infinitude.

## 1. Actual and model approximants with the same polynomial

Take any sufficiently large fixed prime \(M\), \(m=M-1\), and a primitive residue \(a\ne2\bmod M\). Put \(Q=6M\), \(C=\{q>3:q\equiv a\bmod M,\ q\text{ prime}\}\), and let \(F_C(n)\) be the indicator that all prime factors of n are in C. Always restrict \(n=p+2\) to \(1\bmod6,\ a\bmod M\). Its other integer \(p=n-2\) lies in a fixed unit residue class. Both in the actual and model population,
\[
 F_C(n)>0\ \Longrightarrow\ \Omega(n)\equiv1\bmod m .
\]
With \(B=\exp(\sqrt m)\), set \(\rho=(1+B^{-1})/(m+1),\ z=X^\rho\). After \(M\) has been fixed, \(z^{m+1}>2X+2\) for all sufficiently large X. Hence \(F_C(n)1_{P^-(n)>z}\) is precisely the true-prime indicator of n in the specified residue class.

Use the near-unit version of the C-block polynomial from the cyclic note. For clarity: an exact fixed small wheel \(I_0\) is followed by the blocks with upper logarithmic endpoints \(B^{-j}\log z\), until a fixed threshold depending on M. Let \(N_j(n)\) count the distinct C-prime hits in block j, \(I_j=1_{N_j=0}\), \(U_j=\sum_{i=0}^{2j}(-1)^i\binom{N_j}{i}\), and \(\Delta_j=\binom{N_j}{2j+1}\). The lower polynomial is
\[
 P_X=I_0\left(\prod_j U_j-\sum_j\Delta_j\prod_{i\ne j}U_i\right)
 \le I_0\prod_j I_j=I .
\]
Its coefficients in the squarefree divisor expansion have absolute value at most one (the blocks are disjoint; a term with an extra hit count can arise from at most one displayed gap term). Its own support and the pin support in the nonnegative error decomposition both have log-height at most
\[
 (1+O(B^{-1}))\log z+O_M(1).
\]
In particular all the moduli are in \(X^{\theta_m+o(1)}\), where
\(\theta_m=(1+O(e^{-\sqrt m}))/(m+1)\). Given **any** target positive fixed power level, one can choose M sufficiently large and then hold it fixed, so this support lies inside that level.

Write \(\mathcal A_p=(\log p)1_{p\ {\rm prime}}\), \(\mathcal B_p=\Lambda_w(p)\), \(w=(\log X)^c\), and let \(N_A,N_B\) denote \(\sum_{X<p\le2X} \mathcal A_p F_C(p+2)P_X(p+2)\), respectively with \(\mathcal B_p\), with the fixed residue restriction understood. The cyclic model proof yields \(N_B\gg X/(\varphi(Q)\log X)\) with an absolute positive constant once \(M\) is sufficiently large. It also bounds the model omission by \(O(m^{-1/2} X/(\varphi(Q)\log X))\).

The same omission estimate holds for the real prime weights:
\[
 0\le T_{Q,X}-N_A \ll m^{-1/2}X/(\varphi(Q)\log X),                \tag{1}
\]
where \(T_{Q,X}=\sum_{X<p\le2X,\ p,p+2\ {\rm prime},\ \mathrm{class}} \log p\).
In fact the pointwise error is bounded by the positive gap-set expansion
\[
 I-P_X\le I_0 \sum_{\emptyset\ne J}|J|
           \prod_{j\in J}\Delta_j\prod_{i\notin J}I_i .
\]
For a fixed term with pin product \(e\) and \(j=\max J\), write \(n=e b\). All primes in \(e\) exceed the lower endpoint \(r_j\) of block j, and \(b\) has no C-prime factor at most \(r_j\). The fixed class modulo Q makes both \(n\) and \(n-2\) units. In the upper-sieve proof of formula (2) in the cyclic note, now impose genuine primality of \(e b-2\) by sieving this affine form up to the same fixed-power cutoff \(y\) of \(X/(eQ)\) used to sieve \(b\). The two roots at a prime not dividing \(2eQ\), when both are imposed, are distinct. The additional upper product is \(O(1/\log X)\), which the weight \(\log p\) cancels. The exceptional costs at primes dividing e are the same convergent local-factor product. Everything else in (2) is unchanged, including the class factor, the uniform Mertens ratio bound, and the resulting factorial sums over gaps. Thus the proof of (6) and its large-B improvement gives (1) on the actual prime population with absolute constants. We have not used an asymptotic for pairs of primes in this estimate.

Consequently the **single one-sided weighted comparison**
\[
 N_A \ge N_B-o_M(X/\log X)                                      \tag{2}
\]
on arbitrarily large dyads would suffice, since \(Q\) is fixed. Even a difference smaller than a fixed fraction of the proven positive model main would suffice. Unlike a hypothesized multiplicative local-main level of distribution on the entire \(F_C\)-weighted sequence, (2) does not impose a false stationary density profile. With fixed M it is enough to compare one explicit signed divisor polynomial. If twins are finite, \(N_A\le0\) on all sufficiently large dyads and the discrepancy in (2) is necessarily positive in the other direction at scale \(X/(\varphi(Q)\log X)\). The new result is the positive signed comparator with arbitrarily small exponent level and controlled errors on both sides, not (2).

## 2. Audit of the official parity-sensitive shifted-prime method

The [official family 011 paper *Prime Predecessors with an Even Number of Prime Factors*, September 17, 2026](https://github.com/openai/math/tree/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026) supplies an important parity-sensitive construction. It is relevant because the ordinary prime-class support in §1 already supplies congruence-controlled odd or higher-order parity. It does **not** give (2).

In [§04](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex) the candidate weight \(A(u)\) requires a fixed positive number of prime slots in every ordinary logarithmic band, and a mark in each of its subpower groups. The odd-parity projection is on the group part. The measure furnished by the theorem is on \(2u+1\) prime where u has those many prime factors, not on u prime.

In the [§05 Type II theorem and proof](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex), the relation is \(mn=2u+1\); the factors \(m,n\) are both in fixed positive-power ranges and the specified sequence in m must be rough and have small character–Mellin discrepancy. Although these coefficients vary, the candidate weight \(A(u)\) is fixed to the band-supported construction. The allocation in that proof chooses a divisor of u within a fixed log-power factor of a specified intermediate scale, using the repeated slots and retaining the marked part in the other factor. On the surviving true primes in our coset test, such a nontrivial divisor does not exist. Discarding these rows would discard precisely the model main established in §1.

The ordinary integer-cell proxy estimates in [§07](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/07-extraction.tex) remain applicable under their own hypotheses, but the weighted pairing step there uses the above Type II theorem. The block sieve there assumes a congruence distribution table before producing its lower estimate; it does not supply a new table for the present coset weight. Thus this external parity result has genuine mathematical input, without directly covering the unmarked prime rows needed in (2). This audit concerns its applicability here, not an independent reproof of its external analytic lemmas.
