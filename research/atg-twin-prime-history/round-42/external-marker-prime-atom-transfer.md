# External real marker slots preserving the cyclic-class prime atom

R42 supplement to [R26 small-level signed transfer](../round-26/small-level-signed-transfer.md) and the R41 actual rough-proxy diagonal estimate. We put marker factors on a *different, physically related integer*, not on the prime atom of the cyclic-class test. For fixed finite marker requirements we prove the same natural-size positive model main and retain the original arbitrarily small-level signed polynomial. A genuine extra rough gate then makes the polynomial a bounded **coupled** mask for the actual R41 character diagonal. None of this proves the required full actual-versus-model comparison, and we specify that residual.

## 1. Fixed actual markers on the external predecessor

Use R26's notation: \(p\in(X,2X]\), \(n=p+2\), \(L=\log X\), \(H=\log L\); M a sufficiently large fixed prime, \(m=M-1\), \(Q=6M\), primitive residue \(a\ne2\bmod M\). Always restrict the actual n to \(1\bmod6,a\bmod M\), so n and \(p=n-2\) are units at Q. Let C be the corresponding cyclic prime class, \(F_C(n)\) its complete multiplicative support, \(I(n)\) the exact prescribed C-prime roughness condition, and \(P_X(n)\le I(n)\) the signed R26 near-unit lower polynomial. In this class \(F_C I\) is exactly the prime atom of n. On that atom \(P_X=1\). Write \(\Lambda_w(p)=c_w{\bf1}_{P^-(p)>w}\), \(c_w=\prod_{\ell\le w}(1-1/\ell)^{-1}\), with \(w=L^{c_w'}\) any of the fixed log-power levels of R26.

Instead of requiring a nontrivial prime factor of n, take actual marks in
\[
                             u=(n-3)/2=(p-1)/2 .
\]
This is an actual positive integer on the required class. Fix finitely many disjoint ordinary prime bands
\[
 \mathcal P_i=\{q\text{ prime}:X^{a_i}<q\le X^{b_i}\},
                    \qquad 0<a_i<b_i<1 ,
\]
and fixed positive integers \(k_i\). Assume the fixed margin
\[
                  2\sum_i k_i b_i<1/2.                       \tag{1}
\]
All these primes exceed w and all prime divisors of Q for large X, and are odd. Let \(\omega_i(u)\) count the distinct actual prime divisors of u in band i, and define
\[
 R(n)=\prod_i{\omega_i((n-3)/2)\choose k_i},
                        \qquad A(n)={\bf1}_{R(n)>0}.
\]
Thus \(A\) is a bounded physical marker event on the external predecessor u. The marks are not assigned to a prime n or obtained by replacing its value by a product. We prove that this event leaves a fixed positive portion, at the natural scale, of the **actual n-prime atom in the model**:
\[
 \boxed{\quad
 \sum_{\substack{X<p\le2X,\ n=p+2\ {\rm prime}\\
                  n\equiv1(6),\ a(M)}}
       \Lambda_w(p) A(n)\gg_{\{\mathcal P_i,k_i\}}
                                     \frac{X}{\varphi(Q)L}.
 \quad}                                                        \tag{2}
\]
The constant can be chosen independently of sufficiently large M, which is fixed after the band geometry has been chosen.

### Actual prime model moment calculation

First work with \(\log n\) in the summand rather than 1, removing it at the end since \(\log n=L+O(1)\) here. Expand R as a sum over squarefree actual products b with exactly \(k_i\) distinct primes in each corresponding band. Each term is \(1_{b\mid n-3}\) with coefficient one. Expand \(R^2\) over the union of the two chosen lists. The resulting squarefree b has between \(k_i\) and \(2k_i\) primes from band i, and its coefficient, counting the two selections with the given union, is bounded by a constant depending only on the fixed counts. There is no large multiplicity associated with an unordered divisor. In both expansions
\[
                        b\le X^{2\sum_i k_i b_i}.
\]
Let \(S_j=\sum_b c^{(j)}_b/\varphi(b)\) denote the respective harmonic sums for \(R^j\), \(j=1,2\). By Mertens,
\[
 S_1\longrightarrow \prod_i\frac{(\log(b_i/a_i))^{k_i}}{k_i!}
              >0,\qquad S_2=O_{\{a_i,b_i,k_i\}}(1).
\]
In the first formula distinctness costs \(o(1)\) since the entire bands are above fixed positive powers of X. The second follows by the same bounded-degree harmonic expansion. Neither estimate involves M.

The remaining \(\Lambda_w(n-2)\) condition is a small-prime sieve. For \(\ell\le w,\ \ell\nmid Q\), its forbidden residue on the units of n is \(n\equiv2\bmod\ell\), of conditional density \(1/(\ell-1)\). The primes 2,3,M already pass by the fixed class. Use even/odd Bonferroni polynomials in the number of these bad hits, of degree \(O(H^2)\), with squarefree divisor pin d. The expected upper/lower gap on the independent unit-class model is at most
\[
  \frac{(\sum_{\ell\le w,\,\ell\nmid Q}1/(\ell-1))^{K}}{K!}
                       \ll_A L^{-A}
\]
for every fixed A by taking \(K\asymp H^2\) of the requisite parity. The model mean survival is
\(V_{Q,w}=\prod_{\ell\le w,\ell\nmid Q}(1-1/(\ell-1))\asymp1/\log w\),
so the same estimates give arbitrary inverse-log relative precision. The polynomial moduli satisfy \(d\le w^{O(H^2)}=X^{o(1)}\).

For each term b,d the three congruences on n are the fixed class modulo Q, \(n\equiv3\bmod b\), and \(n\equiv2\bmod d\). They form a single **reduced** class modulo Qbd, since b's prime factors are odd larger than 3 and disjoint from all small sieve primes and Q. The mark \(b\mid(n-3)/2\) is exactly this congruence on the required class. By (1) the real moduli Qbd all lie below some fixed \(X^\vartheta,\ \vartheta<1/2\). They are uniquely decomposed into the mark part b and the small prime part d, after deleting the fixed Q. Each coefficient in either moment expansion is bounded by a fixed constant. Thus BV's maximum reduced-class error, summed over these moduli, pays the entire sum with arbitrary fixed inverse-log precision. No simultaneous primality assumption enters: the one actual prime counted is n. The other integer \(p=n-2\) has only its model log-roughness multiplier.

It follows, using the positive upper and lower Bonferroni bounds, that
\[
 \sum_{\substack{n\ {\rm prime}\\
           X+2<n\le2X+2,\ {\rm class}}}
       \log n\,\Lambda_w(n-2) R(n)^j
       =\frac{X}{\varphi(Q)}\,c_w V_{Q,w} S_j
                    +o_{M,\mathrm{marks}}(X/\varphi(Q)),
                         \qquad j=1,2.
\]
One may absorb the \(O(1)\) difference of endpoint conventions by BV at \(2X+O(1)\), or simple integer rounding. The model normalization has an absolute positive lower and upper for all large fixed M:
\[
 c_w V_{Q,w}
 =\prod_{\ell\le w,\ell\mid Q}(1-1/\ell)^{-1}
   \prod_{\ell\le w,\ell\nmid Q}
                          (1-1/(\ell-1)^2)\asymp1 ,
\]
since 2,3 divide Q, and the added single large prime M changes this by bounded factors. The model error need only be uniform as X grows with M fixed; its main constants are uniformly bounded in M. Dividing by \(L+O(1)\) shows the first R moment is \(\gg_{\rm marks} X/(\varphi(Q)L)\), and the second is \(\ll_{\rm marks} X/(\varphi(Q)L)\). Cauchy in this actual nonnegative prime-n model measure bounds the measure of \(R>0\) from below by the square of the first moment divided by the second. This proves (2).

This works for arbitrary fixed finite lists of ordinary marker slots with a fixed sub-half moment margin. It does **not** say that every already prescribed growing group or complete factorial weight of family #011 has this property. In particular the event \(R>0\) requires at least the displayed numbers of distinct marks; it imposes no exact count of all other factors or prescribed parity of u.

## 2. Arithmetic prime-atom preservation with the original signed polynomial

Let \(J_\tau(n)={\bf1}_{P^-(n)>X^\tau}\) for any fixed \(0<\tau<1\) (one can take it below R26's own roughness exponent when desired). It is a genuine fixed-power roughness condition, not a proxy. Every true prime n in the atom passes this condition for large X. Put
\[
 \begin{split}
 N_A^\star&=\sum_{X<p\le2X,\ {\rm class}}
       (\log p){\bf1}_{p\ {\rm prime}}\,
                     A(p+2)J_\tau(p+2)F_C(p+2)P_X(p+2),\\
 N_B^\star&=\sum_{X<p\le2X,\ {\rm class}}
       \Lambda_w(p)A(p+2)J_\tau(p+2)F_C(p+2)P_X(p+2).
 \end{split}
\]
The actual small-level signed polynomial is unchanged. Since \(0\le A J_\tau\le1\), multiplying the pointwise nonnegative omission \(F_C(I-P_X)\) by these indicators cannot enlarge either of the two R26 omission bounds. On the exact atom \(F_C I\), the new roughness gate \(J_\tau\) is identically one. Thus
\[
 \begin{split}
 &0\le T^\star-N_A^\star
                  \ll m^{-1/2}X/(\varphi(Q)L),\\
 &N_B^\star\ge
   \sum_{\substack{X<p\le2X,\ n=p+2\ {\rm prime}\\{\rm class}}}
                \Lambda_w(p)A(n)
                  -O(m^{-1/2}X/(\varphi(Q)L)).
 \end{split}
\]
Here \(T^\star\) is the actual weighted twin count with the external marks. These bounds use exactly the R26 real/model omission inputs, with their constants absolute for sufficiently large M. Choose M sufficiently large, after the fixed marking geometry, so that the omission is smaller than half the main lower of (2). Then
\[
                   N_B^\star\gg_{\rm marks} X/(\varphi(Q)L).  \tag{3}
\]
If twins are finite, \(T^\star=0\) on all sufficiently large dyads and \(N_A^\star\le0\). Thus the marked comparison at this same positive model scale is still sufficient, and its **true prime atom has not been discarded** by placing markers on n. In addition, all n prime in (2) pass the true fixed-power rough gate, independent of the relative choice of its exponent and the marker bands.

The new useful feature of this extra gate is a fixed uniform bound on the original signed polynomial over its admitted physical rows. On \(n\le2X+2,\ J_\tau(n)=1\), its total number of prime factors with multiplicity is at most \(2/\tau\) for large X. The R26 squarefree expansion has coefficients of modulus at most one. Hence
\[
                  |P_X(n)|\le 2^{\omega(n)}
                                     \le2^{2/\tau}.           \tag{4}
\]
We do not need to clip or replace the polynomial (which would destroy its exact divisor expansion). This is a bound on the genuine positive-power rough rows, not a small sup bound on all original integers.

## 3. A stable actual R41 diagonal under this coupled mask

This section is a limited operator extension, not a proof that the required R26 comparison has the physical allocation of an available Type-II theorem.

Suppose an actual compatible R41 marked comparison is given in its stated physical geometry, with the original R37 \(k=3\) normalization: its endpoint \(N_2=mn+2\) has an actual fixed positive-power roughness gate. (The letters m,n in this paragraph are the two factor variables of the #011/R41 comparison, not the cyclic modulus parameter m or the prime-forcing integer n of §§1--2.) More explicitly write \(p=N_1=mn\) for its product in the **composite subtraction**; both m and n have positive-power factor ranges there, so this product is not itself a true prime. The actual p-prime term belongs to the original comparison in §2, not to these Type-II columns. The R26 prime-forcing integer is the different variable \(N_2=p+2=mn+2\), which can be prime even on a composite-factor subtraction row. The true prime factor label n imposed by the Type-II theorem is not the R26 candidate \(N_2\). The original right prime-factor labels, modulus \(q=2ed\), weighted column normalization \(c_{d,e}>0\), zero values, and actual AP grid all remain as prescribed in the R37/R41 work. The row variable proxy difference \(a(m)\) is the same real rough-count signed difference of R41, under its stated Dirichlet-GRH input.

One may now multiply the *actual physical column value* at a row by the coupled mask
\[
              B(m,n)=A(N_2)F_C(N_2)P_X(N_2).
\]
Include the required fixed residue-class indicator of \(N_2\) in B when it is not already in the physical weights. If the roughness gate is notationally part of B instead, include \(J_\tau(N_2)\), using the same compatible fixed positive-power rough support. Scales x and X can be comparable here. By (4) this is bounded by a fixed constant depending on that cutoff, even though it is not a separated product of functions of m and n. It uses the original polynomial and does not remove a true prime second atom. No character expansion of its complicated factor-class support is asserted.

Here are the precise stable estimates. All weighted absolute row and column sums of the physical masked \(W_c^B\) are bounded by a fixed multiple of their originals, so the R37 absolute Schur bound remains at its same scale \(T_*\), up to that fixed factor. On each true AP grid use its own **new exact DFT** for the masked values, with all original zero grid values retained. Its coefficient norm obeys
\[
     \sum_\ell|\widetilde b^B_{c,\ell}|^2
       \le (2^{2/\tau})^2
                       \sum_\ell|\widetilde b_{c,\ell}|^2
       \ll_\tau (U/S)L^C ,
\]
by the original exact grid Parseval and (4). We do not claim the old full-grid interpolant multiplied by B off the grid is its new interpolant; it is recomputed on its physical grid. The length, moduli, and number of columns do not change.

R41's complete-character diagonal proof uses the uniform additive cancellation and the averaged short-phase true pair-correlation of the *same* proxy \(a\), the displayed coefficient norm, the column count and the actual modulus divisor trim. These are all unchanged up to the fixed constants above. Its complete-character orthogonality and geometric Fourier expansion therefore apply literally to the masked columns. In the notation of R41 (7) we obtain
\[
 \boxed{\quad
  \mathcal D_{\rm all}^{B}(a)
     \ll_\tau U^2 V L^C
                      (S^{-1}+S^{3/2}x^{-c}),
 \quad}                                                        \tag{5}
\]
where c is its positive additive-uniformity exponent and \(S=x^\epsilon\) has the same strict slack choice. This is power-small at the original natural tested scale in the stated range. The replacement of its original fixed-log-cell proxy \(\alpha\) by a uses its original norm error and the masked absolute Schur bound, so it likewise remains arbitrarily inverse-log small. The selected small relative-character-ratio corollary of that proof uses only complete-character Cauchy and permutation, and thus remains valid as well.

This proves that **one existing tested diagonal estimate** admits the original R26 polynomial and factor-class mask on already compatible fixed-power rough columns, without a separated character representation of that mask. It does not control the full cross-character energy: the large relative-character-ratio terms of R41 still contain the actual masked, n-dependent coefficients, and may not be replaced by a complete-character average. In particular (5) is conditional on the stated R41 analytic input and on an already compatible marked allocation. It is not itself a construction of the full marked Type-II replacement for (3).

## 4. Why the other available marked transfers do not yet finish this reduction

The external marks of §1 are placed precisely on \(u=(p-1)/2\), where the ordinary candidate factorization of family #011 could potentially live, rather than on \(p+2\). The model-prime proof above establishes their compatibility at the finite-slot level without assuming a new twin. But the available #011 Type-II theorem with its fixed actual marked candidate and separate factor coefficients does not directly allow an arbitrary coupled multiplier \(F_C(mn+2)P_X(mn+2)\). The exact low-modulus orthogonality of its earlier second-neighbor log-rough mask permits individual divisibility pins in polylogarithmic moduli, not this full class product or its entire signed power-level sum. The fixed finite-band event in §1 does not verify the complete prescribed candidate of that theorem with all growing group marks, its required parity and remaining-factor geometry. A model estimate for that exact growing marker support, with a relative omission estimate matching its possible small mass, would be another real requirement. It has not been assumed here.

Likewise a first-mark Hughes transfer on the integer \(n=p+2\) itself would lose the entire true-prime atom: a prime n above every marker band has no marker divisor in those bands. Placing marks on u avoids this support loss, but does not convert the multiplicative function on n into a function of the same factored u. No two-shift transfer of that new coupled function has been supplied by the one-shift rare-tag theorem.

There is also a basic exact obstruction to a different external-marking attempt in the fixed-shift dilation graph of family #007/R41. Attach auxiliary actual products b,b' to the two unmarked integers p and \(p+2\), forming positions \(z=bp,\ z'=b'(p+2)\). For fixed b,b' their shift is
\[
                   z'-z=(b'-b)p+2b'.
\]
On an interval of varying p this is a fixed displacement independent of p **only if \(b'=b\)**. Then the entire two marker products are the same, by unique factorization, and the positions carry the common factor b. In particular they do not supply the freely different endpoint marker lists whose unshared probe changes drive the nontrivial ideal graph cancellation. If one cross-multiplies the two positions to get a fixed shift \(2bb'\), both endpoints again carry the common product \(bb'\). At \(b'\ne b\) keeping a single fixed shift restricts the relation to at most one value of p; letting the shift depend on p is no longer the fixed-label long-cylinder input of the stated R41 proof. This elementary obstruction is specific to literal external multiplication and fixed-displacement geometry; it is not an impossibility theorem for every distinct auxiliary-variable construction. In particular the additive predecessor marker in §1 is not of that form.

The established progress is thus a model-positive external marked prime atom, preservation of the R26 small-power signed polynomial together with a genuine rough gate, and stability of an actual compatible R41 diagonal under its bounded coupled mask. The full weighted actual-minus-model comparison in (3) remains unproved. No independent lower for twin primes has been obtained.
