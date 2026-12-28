# R35: exact factor splitting of the retained Selberg lcm coefficients

Use the original #011 high-semiprime low-rough population and the R34 retained Selberg polynomial. This note is purely about its actual coefficients and the associated character estimates; it does not assume a distribution of actual primes beyond the explicitly stated prior inputs. Keep fixed `R=x^b`, `w=L^a`, `L=log x`, `Q=R^kappa` with fixed `0<delta<kappa<1/2`. For a squarefree divisor e, all of whose prime factors exceed w, let `e_M=prod_{p|e,p>Q}p`. The R34 retained indices satisfy

```
e<=R,   e_M<=R^{1-delta}.
```

Keep the original (not reoptimized) Selberg coefficients `rho_e`, and put them zero outside these retained indices. Write `g(p)=1/(p-2)`, `h(p)=g(p)/(1-g(p))`, `k_0(p)=h(p)/g(p)`, multiplicatively on squarefree integers, and `G_e(T)=sum_{j<=T,(j,e)=1}h(j)`. Our coefficient is

```
 lambda_d^< = sum_{[e,f]=d} rho_e rho_f,
 rho_e=mu(e) k_0(e) G_e(R/e)/G(R) on the retained indices.
```

The main purpose is to separate a small-prime fragment without pretending that mere support implies the standard well-factorability of these signed coefficients. The exact product decomposition below is an available tool; a fixed two-factor product of coefficients is disproved even in the retained near-top range. A precise conditional fragment-character large-sieve estimate is also obtained, but the actual relative physical residual pairing remains unproved.

## 1. Guaranteed small fragments and their canonical choice

Suppose d is squarefree and in the near-top range

```
R^{2-nu}<d<=R^2,   0<nu<2delta,
```

and has a nonzero retained coefficient. In each surviving term `d=[e,f]`, the macro part of d is at most `e_M f_M<=R^{2(1-delta)}`. Consequently the product of its primes <=Q is at least `R^{2delta-nu}`. Fix `0<xi<2delta-nu`. Sort the small primes of d increasingly, and take the shortest prefix whose product reaches R^xi. This gives a unique squarefree s with

```
R^xi<=s<=R^{xi+kappa},   s/P^+(s)<R^xi,   P^+(s)<=Q,
t=d/s,   P^-(t)>P^+(s).                                             (1)
```

The final inequality includes all macro primes because they exceed Q. Conversely these size and ordering conditions characterize the same greedy split whenever d has sufficient small mass; there is no plurality of choices. In this near-top range t>1. Thus the fragment conductor s^2 is at most `R^{2(xi+kappa)}`, which can be useful relative to a separately fixed long-prime length.

There is also a representation-dependent stronger statement. Write c=(e,f), a=e/c, b=f/c, so that a,b,c form a pairwise-coprime squarefree partition of d. Since e,f<=R and d=[e,f]>R^{2-nu}, we have e,f>R^{1-nu}, c<R^nu. Each small-prime part of e,f has product at least `R^{delta-nu}`. Hence each exclusive part a,b has small-prime mass at least `R^{delta-2nu}`. If nu<delta/2, independent small fragments at any fixed exponent `<delta-2nu` can be selected in a and b, and are disjoint. This latter selection depends on the term of lambda_d, so it cannot be pulled out of the lcm sum without preserving that representation. The canonical split (1) depends only on d and will be used below.

## 2. Exact lcm coefficient expansion and a product separation with explicit cost

For squarefree d the original lcm coefficient has the exact triple-partition expression

```
lambda_d^< = 1/G(R)^2 sum_{a b c=d, pairwise coprime}
 mu(a)mu(b) k_0(a)k_0(b)k_0(c)^2
 G_{ac}(R/(ac)) G_{bc}(R/(bc))
 1_{ac,bc retained}.                                                 (2)
```

Indeed c is the shared part and `mu(ac)mu(bc)=mu(a)mu(b)`. The factor `k_0(c)^2` is essential. Expand the two G sums in (2) via independent auxiliary indices u,v. Their outer nonnegative normalized weights are `h(u)h(v)/G(R)^2`, for u,v<=R, and sum exactly one. The corresponding inner constraints are

```
(u,ac)=(v,bc)=1,    u ac<=R,    v bc<=R,
(ac)_M,(bc)_M<=R^{1-delta}.                                         (3)
```

The ordinary constraints ac,bc<=R are already implied by the two inequalities with u,v positive. All a,b,c are w-rough from the actual retained support. This expansion does not alter any sign in the lcm summation.

Use the canonical s,t split (1). Split the triple partition into independent triple partitions of s and t, say `a_s b_s c_s=s`, `a_t b_t c_t=t`, with `a=a_s a_t`, etc. Let `E_s=a_s c_s, F_s=b_s c_s`, and similarly E_t,F_t. The macro inequalities in (3) depend on t's partition alone because every prime of s is <=Q. The gcd conditions in (3) also split into a condition on s's partition and a condition on t's partition (u,v fixed for this purpose). Only the two size inequalities `u E_s E_t<=R`, `v F_s F_t<=R`, and the canonical ordering in (1), couple the two fragments.

These remaining comparisons can be separated **exactly**, at specified Mellin frequencies, rather than asserting they are independent. For an inequality `m<=R` with m an integer, choose a smooth function of log m equal to one for integer m<=floor(R), zero for integer m>=floor(R)+1, with transition interval between these two consecutive logarithms and with support starting just before zero. Its Fourier transform has L1 norm `O(1+log R)`: the function has L1 norm O(log R), total variation O(1), and second derivative L1 norm O(R), so its Fourier transform is bounded by the minimum of these three quantities with the respective `1, |t|^-1, |t|^-2` factors. The same construction with higher derivatives permits arbitrary fixed logarithmic tail savings beyond `R L^C`, by choosing C and/or differentiation order sufficiently large. Fourier inversion now separates the inequality `u E_s E_t<=R` as an integral in t_1 of `u^{it_1} E_s^{it_1} E_t^{it_1}`, and likewise the second inequality. The ordering `P^+(s)<P^-(t)` on two distinct positive integers at most R^2 can be treated by a third smooth log-ratio threshold, whose transition has width O(R^-2), yielding factors `P^+(s)^{it_3} P^-(t)^{-it_3}` at again O(log R) Fourier L1 cost. One may either retain the near-top cutoff externally or separate it by the same integer-threshold construction in log(st), costing one more O(log R). All these equalities are exact **before optional tail truncation**; we do not replace the sharp product comparisons by a heuristic smooth approximation to rho.

For each fixed auxiliary u,v and the retained Fourier variables, the surviving small-side partition sum is now a function of s alone: the greedy size constraint, its pairwise-coprime triple partitions, the two gcd conditions with u,v, the local signed factors `mu(a_s)mu(b_s)k_0(a_s)k_0(b_s)k_0(c_s)^2`, and the two Mellin powers. The large-side partition sum is a function of t alone, with the analogous factors and gcd conditions and the two macro inequalities. The separate ordering and (if used) near-top Mellin phases are also products of a small-side and a large-side factor. The coefficients on each side have fixed divisor-power bounds: there are at most `3^{omega(s)}` or `3^{omega(t)}` partitions, and the extra k_0 products are bounded uniformly on the w-rough product budget (or by fixed log powers without this refinement). The normalized auxiliary weights have total mass one, and the finitely many Fourier kernels have total integral variation `L^{O(1)}`. This gives a literal **sum/integral of products of separate functions of the two fragments**, evaluated on squarefree d with its unique factorization (1). It is possible to keep the fragment-dependent coefficients rather than replace them by pointwise majorants.

There are important limits to this separation. The exact cutoff Mellin variables can range to a fixed **power of x** (the ordering resolution is at scale R^-2), not merely a fixed logarithmic power; the original #011 low-time discrepancy/shift theorem does not directly allow these arbitrary phases. The two supports are the specifically chosen ranges for s and t, not arbitrary factorizations of the total sieve level. The signed coefficients are a family of separate products depending on the auxiliary indices, with fixed log variation and divisor-power bounds, not a single product of two coefficients of size at most one. The construction is an identity on squarefree d; allowing noncoprime s,t on nonsquarefree outputs would require the corresponding squarefree mask. Thus this is not a claim of standard well-factorability. In particular one cannot charge its cost or its new phases to an old arithmetic comparison without restating that comparison's uniformity.

## 3. A genuine coefficient-dependence example in the retained near-top range

Even with the small-prime mass guaranteed above, the exact coefficient is not generally a single independent product of a function of the small fragment and a function of the macro fragment. The following example shows this on actual prime divisors, not arbitrary invented coefficient tables. Choose the fixed delta sufficiently small compared with kappa so that `1.25 delta<kappa` and `1-1.25 delta>kappa`. Define exponent values

```
alpha_1=1.05 delta,   alpha_2=1.20 delta,
t_1=1.10 delta,       t_2=1.25 delta.
```

Take true primes `p_i~R^{alpha_i}`, and for each column j two distinct true primes `q_{j,1}, q_{j,2}~R^{1-t_j}`; PNT gives these primes in fixed multiplicative dyads, with distinct values when needed. The p_i are small primes relative to Q, but far above w. The q's are macro primes. Write `m_j=q_{j,1}q_{j,2}`, `d_ij=p_i m_j`. Each q alone respects the macro cap (t_j>delta), and two q's cannot fit together into an index e<=R. Every d_ij has macro part `R^{2-2t_j+o(1)}<=R^{2(1-delta)}`, and total exponent `2-(2t_j-alpha_i)+o(1)` strictly above `2-1.5 delta`; hence they are genuinely near the top and obey the necessary macro-product support bound.

In computing retained lambda for this squarefree three-prime d, one q must be in each of e and f. The small p can be in either or both, with no remaining possibilities. Taking rho_pq=0 if that two-prime index exceeds R, we obtain the exact formula

```
lambda_{p_i m_j}^< = 2( rho_{p_i q_{j,1}} rho_{q_{j,2}}
                      +rho_{q_{j,1}} rho_{p_i q_{j,2}}
                      +rho_{p_i q_{j,1}} rho_{p_i q_{j,2}} ).            (4)
```

For a fixed finite set of prime factors of positive exponent, the harmonic asymptotic `G(T)=C_0 log T+O(1)` and removal of these finitely many primes give `rho_e=mu(e)(1-log e/log R)+o(1)` when e stays a fixed exponent below R; indeed the removed Euler contribution is bounded by `sum_{p|e}h(p)G(T/p)`, negligible here. If the exponent is strictly above 1, rho_e=0 exactly. Thus when alpha_i<t_j, (4) tends to

```
2[ -2 t_j(t_j-alpha_i)+(t_j-alpha_i)^2 ] = 2(alpha_i^2-t_j^2),
```

which is a fixed nonzero negative quantity. When alpha_i>t_j it is exactly zero for all sufficiently large x because p_i fits with neither q. All retained-cap constraints on pq in the former case are automatic since p is small and the one macro q obeys the cap. With the chosen exponents the 2×2 coefficient matrix has its (2,1) entry zero and the other three entries nonzero. Its determinant is nonzero for all sufficiently large x.

Therefore there is no identity `lambda_{p_i m_j}^< = F(p_i) G(m_j)` for all these near-top coefficients. The example also uses the actual canonical fragment p_i if xi<alpha_1 is chosen (each d_ij has just this one small prime). This disproves a **single independent product per such split**, not a sum of products with extra parameters (Section 2 supplies one) and not, by itself, standard well-factorability or the desired arithmetic estimate. In particular treating the small mass as a freely independent factor of the coefficient loses exact lcm-size restrictions which can create structural zeros.

## 4. The precise fragment-character saving that is available in comparison prime polynomials

Here is one concrete analytic use of a separated fragment, limited to its legitimate range. Work in a dyad `S<s<=2S` of squarefree fragments of (1); suppose the designated long prime lies in `P<p<=2P`, with fixed positive exponent length P>=x^tau. Let a_p be arbitrary coefficients independent of s (they may include a fixed complementary character, a fixed interval and a fixed Mellin time). The classical multiplicative large sieve for primitive characters up to modulus 4 S^2 gives directly

```
sum_{S<s<=2S} 1/phi(s^2) sum_{chi_s mod s^2, primitive}
                  |sum_{P<p<=2P} a_p chi_s(p)|^2
 << S^(-2)(P+S^4) sum_p |a_p|^2.                                   (5)
```

There is no distribution assumption on smooth s in (5); extra restrictions may simply be dropped from this nonnegative upper bound. This is the same standard multiplicative large-sieve inequality used in original #011 Proposition 2.2 and Theorem 7.1. For reciprocal prime coefficients (and any fixed complementary unit-character twist), `sum |a_p|^2<<1/P`; thus if `S^4<=P` the right side is O(S^-2). The concrete exponent condition for every greedy fragment is `4 b (xi+kappa)<tau` with fixed slack. Divisor-power coefficients bounded by `S^epsilon` can be paid multiplying the estimate by that factor; one must choose the slack accordingly.

The cubed wild character in the actual coboundary may also be included in this **primitive-fragment** estimate: for all p|s>w>3, a primitive character modulo p^2 is nontrivial on the subgroup 1+pZ. The cube map preserves that property and has at most three preimages on the whole local character group. Multiplying by a character modulo s (or by any fixed tame twist depending on s but not on the summed character) preserves primitivity, and the total preimage multiplicity is at most `3^{omega(s)}`. Thus (5) with a harmless divisor-power loss still applies to the cubed-character twist under this tame-center condition. In the R31 major-arc notation this is in particular valid if the small approximation denominator is coprime to s, and the other d fragment is held fixed. If a rational center contributes a wild component on s, or if its character choice depends on the summed character so as to cancel it, this permutation argument is not valid and one must separate those modes explicitly.

For clarity, low Mellin times need not be identical across fragments. On a polynomial P_chi(v)=sum a_p chi(p) p^{iv}, the elementary Sobolev bound for a unit-length interval containing a maximizing time yields

```
sup_{|v|<=L^B}|P_chi(v)|^2
 <= C int_{|v|<=L^B+1} (|P_chi(v)|^2+|P'_chi(v)|^2) dv.
```

Apply (5) under the integral, with coefficients a_p p^{iv} and `i(log p)a_p p^{iv}` in the derivative. For reciprocal coefficients this costs only a fixed log power L^{B+O(1)}, so the S^-2 saving remains available for heterogeneous **low** times. A naive polylogarithmic net would not have given the required power-sized accuracy. This maximal estimate does not give the same conclusion across the full power-sized Mellin range arising from the sharp-coefficient separation; using a range of length x^C instead has that extra power cost. Additional prime polynomial input (for example conditional Dirichlet GRH for nonprincipal twists) and a separate frequency argument would be required there.

For completeness, there is an imprimitive version of the same calculation. Assume as above the prime-slot exponents make p larger than every prime factor of s, so inducing from a primitive conductor f|s^2 does not delete any prime in the polynomial. On a conductor dyad F, the total normalization from those s~S admitting a fixed f is at most

```
L^C/(S rad(f)) <= L^C/(S sqrt F),
```

since rad(f)|s, rad(f)<=2S, and each local conductor exponent is at most two. Summing over f and applying the primitive multiplicative large sieve on this dyad bounds the corresponding mean square by `L^C/(S sqrt F) * (P+F^2) sum_p |a_p|^2`. Thus with `S^4<=P`, reciprocal coefficients and a threshold F>=F0, this part is bounded by `L^C/(S sqrt F0)` after dyadic summation. This is S^-2 up to a small power when F0 is close to S^2, but not the same gain for all bounded/small-conductor cases. It is a conditional fragment-averaging estimate, not an estimate for the actual raw masked correlation.

## 5. What remains

The guaranteed small-prime mass of near-top retained indices really permits the precise structural factorization (1)–(3). It also creates a specific fragment regime in which standard character large-sieve bounds would give the indicated savings in the comparison prime polynomials, if the separated coefficients and twists satisfy the stated common-coefficient and tame-center conditions (or their explicit low-frequency maximal variant). The actual signed switched test, however, also contains the physical residual pairing at large d, and the generic graph norm there does not acquire this needed reciprocal modulus density merely by separating coefficient supports. The exact sharp coefficient splitting introduces power-sized frequencies; the comparison cost and the physical relative residual must still be handled. No fixed-power signed upper comparison of the actual high-semiprime cohort is claimed, and no proof of twin-prime infinitude is obtained.
