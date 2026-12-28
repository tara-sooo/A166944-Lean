# R47: a logarithmic number of factor-count phases suffices, by an actual hard-rough tail bound

The exact factor-count gate of R45 used \(d\asymp1/\rho\) phases to force the tested integer to be prime on a fixed-power rough gate. Here we retain the same full actual source weight, but pay the entire false high-count stratum by a deterministic multiple-pin inequality. This reduces the number of unit phases to \(O(\log(1/\rho))\), with an arbitrarily small fixed error in units of the actual prime atom. No distribution of the individual high prime factors is assumed. In particular this is not a comparison of the true adjacent-prime population with the R46 model.

Use the notation of R45 `all-prime-factor-count-signed-comparator.md` and R46 `full-model-factor-count-law.md`: \(a_x(u)=A(u)\Psi(u/x)\ge0\), \(X_A=\sum a_x(u)\gg xL^{-C_A}\), \(L=\log x\), \(p=2u+1\), \(N=p+2\), fixed class C defined by \(N\equiv1\ (6)\), \(N\equiv a\ (M)\) with \(a\not\equiv0,2,3\ (M)\), fixed prime M>3, \(Q=6M\). Use the same nonnegative actual and model weights
\[
     W_A(p)=(\log p)\mathbf1_{p\ \mathrm{prime}},\qquad
     W_B(p)=\Lambda_w(p)=V(w)^{-1}\mathbf1_{P^-(p)>w},\quad w=L^{c_w}.
\]
The natural normalized prime-atom scale in BOTH populations is
\[
       T_0=X_A/(\varphi(Q)L),\qquad
       T_i=\sum_{u\in C} a_x(u) W_i(p)\mathbf1_{N\ \mathrm{prime}},\quad i=A,B.
\]
R46's exact model law (under the same stated analytic inputs) gives \(T_B=(S_Q K_Q(w)/V(w)+o(1))T_0\), and in particular \(T_B\ge c_A T_0\) for large x with a positive uniform constant after the geometry is fixed. Under finite twins, \(T_A=0\) for all sufficiently large x. All estimates below use these weights with no change to the original group integer, ordinary slot requirements or parity selection. We never divide by an unknown actual rough-sector mass.

## 1. A genuine pin upper with a constant uniform in small fixed rho

Fix a sufficiently small positive \(\delta_0<1/4\), depending only on the original geometry. There is a fixed \(\rho_0\in(0,\delta_0)\) and a constant C (depending on the fixed geometry and w exponent) such that for every fixed \(0<\rho<\rho_0\), every squarefree D with \(D\le x^{\delta_0}\) and every prime of D greater than \(x^\rho\),
\[
 \boxed{\sum_{u\in C}a_x(u)W_i(p)\mathbf1_{P^-(N)>x^\rho}\mathbf1_{D\mid N}
     \le (C/\rho) T_0 /D\qquad (i=A,B).}                          \tag{1}
\]
Here x must be sufficiently large for the fixed rho and M. The constant C does not increase as rho is subsequently chosen smaller, or for large fixed M. For D=1 this already bounds the entire hard-rough sector at \(T_0/\rho\), but cannot by itself distinguish primes from composites.

This is the R45 actual full-carrier upper in §3 of `all-prime-factor-count-signed-comparator.md`, applied at the arbitrary rough threshold \(x^\rho\), rather than at a special endpoint of a sieve block. Recall why its constant can be kept uniform in rho. Fix the entire actual group integer and all ordinary slots except one designated highest positive-power prime r; write \(u=V_0r\). Keep their nonnegative harmonic weights, dropping parity only in this positive upper bound. On nonempty rows the free interval for r has scale \(Y=x/V_0\ge x^{c_0}\) in a fixed positive-power band. A common prime of V_0 and D would divide 3 and is impossible. The fixed class and the condition D|N therefore impose one genuine reduced r progression, of modulus \(Q'D\), with \(Q'=3M\), up to the automatic oddness. Every pin prime exceeds the fixed class primes eventually, and at D the neighboring prime form p is nonzero. The free parameter has interval length \(O(Y/(Q'D))\), at a fixed positive-power height with margin if \(\delta_0<c_0/4\).

In its actual progression sieve the distinct roots of the three affine integer forms
\[
                  r,\qquad 2V_0r+1,\qquad 2V_0r+3,
\]
outside the fixed primes and primes dividing V_0D. The first is tested to a fixed cutoff \(y=x^\theta\) below its true prime size; the second to y for \(i=A\) or to w for \(i=B\); the last to \(x^\rho\), with \(\rho_0<\theta\). The three roots are distinct outside 2,3 by their offsets. The uniform density and harmonic block bounds for the elementary upper block sieve are unchanged by varying rho. Its depth and small positive theta are fixed first, so its divisor support and the number of true residues have a fixed power margin for lattice rounding on this free interval. Its product is at most a uniform constant times \(1/(L^2\rho L)\) for i=A and \(1/(L\log w\,\rho L)\) for i=B. The first or second factor is cancelled as appropriate by the actual W_A or W_B normalizer (\(\log p\asymp L\), \(V(w)^{-1}\asymp\log w\)). Removing tests at V_0 costs 1+o(1) from its large minimal prime. Removing D costs at most \(\prod_{q\mid D}(1+C'/q)=1+o_{\rho}(1)\), uniformly in D, as there are at most \(\delta_0/\rho\) pin primes and each exceeds \(x^\rho\). The fixed-class factors remain bounded absolutely. Thus the weighted upper for the free slot is \(O(Y/(\varphi(Q)D\rho L^2))\), including the power-small rounding. Summing the remaining actual harmonic slot weights with factor \(1/V_0\) gives \(O(H_Q H_P)\); the unchanged source mass formula \(X_A\asymp xH_QH_P/L\) proves (1). This is a positive upper sieve only, not an equality for the signed phases and not a prime-count lower.

## 2. The deterministic multiplicity that controls a high count

Fix such a rho and an integer K, large enough that \(\delta_0 K\ge8\). For large x omit every N satisfying \(P^-(N)>x^\rho\) and containing a repeated prime. This costs \(o_{\rho,M}(T_0)\) in BOTH weights: there are at most
\[
                O\left(x\sum_{q>x^\rho}q^{-2}\right)=O(x^{1-\rho})
\]
actual integer values, the original a_x is bounded by a fixed log power, and W_A,W_B are bounded by fixed log powers. (Here one could instead ignore all repeats when counting distinct pins and add this same positive exceptional bound.) Thus on the remaining tested row, \(k=\Omega(N)\) is its number of distinct actual true prime factors. Assume \(k\ge K\), and choose the fixed integer
\[
                          r=\lfloor\delta_0K/4\rfloor.
\]
There are \({k\choose r}\) r-subsets of these factors. For their true products D the arithmetic mean of \(\log D\) is
\[
                         \frac r k \log N\le (\delta_0/4)(L+O(1)).
\]
Every logarithm is nonnegative. By Markov, at least half of those subsets give \(D\le x^{\delta_0}\), for all sufficiently large x. All such products are distinct squarefree integers, all their primes exceed \(x^\rho\), and every product divides this *same actual N*. In particular the deterministic inequality on these rows is
\[
 \mathbf1_{\Omega(N)\ge K}\le
        \frac{2}{{K\choose r}}
        \sum_{\substack{D\mid N,\ D\le x^{\delta_0}\\ \mu^2(D)=1,\ \omega(D)=r,\ P^-(D)>x^\rho}}1.             \tag{2}
\]
This argument averages subsets of an existing actual factorization; no independently sampled prime factors, pairwise law, or uniformly distributed high labels are used. It is slightly stronger than first bounding the number of too-large individual factors and then choosing subsets of the remainder.

Multiply (2) by either of the original weights and the hard gate, sum, and apply (1). Put
\[
                H_\rho(x)=\sum_{x^\rho<q\le x^{\delta_0}}1/q
                          =\log(\delta_0/\rho)+o_{\rho}(1).
\]
We may extend the products D in the positive reciprocal sum to every unordered r-tuple of distinct primes in this interval; their harmonic mass is at most \(H_\rho(x)^r/r!\). Because \(r<K/2\), \(r!{K\choose r}\ge(K/2)^r\). We obtain the actual bound
\[
 \boxed{\limsup_{x\to\infty}\frac{1}{T_0}
   \sum_{u\in C}a_x(u)W_i(p)\mathbf1_{P^-(N)>x^\rho}\mathbf1_{\Omega(N)\ge K}
     \le \frac{2C}{\rho}\left(\frac{2\log(\delta_0/\rho)}{K}\right)^r,
              \quad i=A,B.}                                     \tag{3}
\]
This controls actual high-count rows even if the small-product pins have no near-exact main term. In particular, given any fixed exponent A_1>0, choose a constant \(C_1=C_1(A_1,\delta_0)\) sufficiently large and set
\[
                      K=\lceil C_1\log(1/\rho)\rceil.
\]
For small fixed rho, the right side of (3) is \(O(\rho^{A_1})\): choose C_1>4 for the bracket to be at most 1/2 and then increase it so that \((\log2)\delta_0 C_1/8>A_1+1\), using \(r\ge\delta_0K/8\). All constants are selected before rho, and rho is fixed before x tends to infinity. In particular the number K of potentially substantial factor-count strata on the true p-prime hard cohort is only logarithmic in 1/rho, not the trivial ~1/rho. We have not proved a matching distribution of the remaining low-count strata.

For comparison, the exact model coefficients of R46 satisfy the elementary bound
\[
         D_{\rho,k}(1)\le \frac{(\log(1/\rho))^{k-1}}{(k-1)!}.        \tag{4}
\]
Indeed multiply the k-fold simplex integral by the sum of its k coordinates, which is 1; by symmetry the factor becomes k times the integral with one coordinate numerator cancelling its reciprocal. The remaining k−1 harmonic integrals are at most \(\log(1/\rho)^{k-1}\). Thus the model also has the same logarithmic-order cutoff by a direct factorial tail. Formula (3) is stronger in the important sense that it holds also for the real p-prime population without assuming this model law there.

## 3. Reduced phase comparison, with the signed small-support rough polynomial

Replace R45's exact count modulus of size ~1/rho by the integer \(d=K-1\), so \(d=O(\log(1/\rho))\). The nonnegative literal test
\[
        G_d(N)=\mathbf1_{\Omega(N)\equiv1\pmod d}
               =d^{-1}\sum_{j=0}^{d-1}\zeta_d^{-j}\zeta_d^{j\Omega(N)}
\]
passes every prime. Every composite it passes has \(\Omega(N)\ge d+1=K\). Therefore with \(I(N)=\mathbf1_{P^-(N)>x^\rho}\), the **hard** comparator has error bounds on the two actual populations
\[
         0\le \sum_{u\in C}a_x(u)W_i(p)I(N)G_d(N)-T_i
               \le [C_2\rho^{A_1}+o_{\rho,M}(1)]T_0,\qquad i=A,B.    \tag{5}
\]
All prime atoms pass I. This is not the exact pointwise identity of R45; the nonnegative false mass is paid by (3), on either actual population. In particular the model main coefficient, by R46, is
\[
      [S_QK_Q(w)/V(w)]\sum_{k\equiv1(d)}D_{\rho,k}(1)
        =[S_QK_Q(w)/V(w)]\{1+O(\rho^{A_1})\}
\]
relative to T_0 (for fixed rho; the exact finite coefficient is known). As usual the model local factors stay bounded above and below uniformly for sufficiently large fixed M.

For the signed comparison, use the ordinary all-prime lower block polynomial P_X of R45, with log-half blocks up to \(x^\rho\), coefficient magnitudes at most one and starting depth s (different from the count depth K). Its genuine divisor support exponent is \(\rho(4s+6)+o(1)\), with \(P_X\le I\). The R45 positive pin-gap proof of §3 gives for both populations
\[
   0\le\sum_{u\in C}a_x(u)W_i(p)(I-P_X)(N)
                         \ll \rho^{-1}e^{-cs}T_0,                 \tag{6}
\]
provided the support exponent is within the fixed designated-slot budget. This proof requires the ordinary quotient roughness, not any all-factor cyclic class, and uses neither the old relation between d and rho nor the exact prime identity. Choose \(s=\lceil C_3\log(1/\rho)\rceil+s_0\), with fixed constants large enough that the right side of (6) is \(O(\rho^{A_1})T_0\). Then the support exponent \(\rho(4s+6)=O(\rho\log(1/\rho))\) tends to zero. This allows any prescribed fixed positive support budget by taking rho sufficiently small **after** selecting the constants C_1,C_3 and the geometry. Both d and s are fixed integers once rho is chosen. There is no x-dependent modulus or sieve level tending to zero.

If desired add the old genuine rough gate \(J_\tau(N)=\mathbf1_{P^-(N)>x^\tau}\) with any fixed \(0<\tau\le\rho\). In the comparison this also bounds \(|P_X(N)|\) by \(2^{2/\tau}\), using its squarefree coefficients. On I it is automatically one, and in particular passes every true prime. Define exactly the same original-carrier signed sums as R45, now with the smaller modulus d:
\[
               Y_i=\sum_{u\in C}a_x(u)W_i(p) J_\tau(N)G_d(N)P_X(N),
\]
with J omitted if not needed. From (5),(6), since \(0\le J_\tau G_d\le1\),
\[
        T_i-C_4\rho^{A_1}T_0\ \le\ Y_i\ \le\ T_i+[C_2\rho^{A_1}+o_{\rho,M}(1)]T_0.        \tag{7}
\]
The lower inequality uses the entire possible negative polynomial omission, not an assumption that P_X is nonnegative. Now choose rho small enough that both errors are, say, less than c_A/8 along with the chosen support budget. Under finite twins, (7) gives \(Y_A\le(c_A/4)T_0\) eventually, whereas \(Y_B\ge(7c_A/8)T_0\). Consequently a one-sided comparison \(Y_A\ge Y_B-\eta T_0\) with fixed \(\eta<c_A/2\), on arbitrarily large x, would suffice exactly as before. But only \(O(\log(1/\rho))\) finite unit-phase tests need be represented instead of ~1/rho. The total rough-tail charge is at the prime-atom scale; it is not a statement about relative error on the entire rough population of scale \(T_0/\rho\).

This is a sufficient target using strictly fewer unit phases and the same small-power signed support. Nothing has been shown yet about the actual-vs-model discrepancy for those remaining phases or for the more difficult low factor counts. In particular we do not claim that the old mixed-conductor error contracts automatically when the phase count is reduced.

## 4. Optional single damped multiplicative weight

Where a comparison method allows a non-unit modulus multiplicative phase, there is an even simpler alternative. For fixed \(0<z<1\), take \(G_z^*(N)=z^{\Omega(N)-1}\); it is one on prime N and at most z on composite N. Apart from the scalar \(z^{-1}\), this is a single nonnegative completely multiplicative weight, rather than a finite root-of-unity expansion. Bound (1) at D=1 gives for both populations
\[
       0\le\sum_{u\in C}a_x(u)W_i(p)I(N)G_z^*(N)-T_i\le Cz\rho^{-1}T_0.       \tag{8}
\]
Take z a sufficiently small fixed multiple of \(\rho^{1+A_1}\). The original signed lower polynomial can be inserted exactly as in (6),(7) because the damping multiplier stays in [0,1]. R46 even identifies the hard model coefficient as \((S_QK_Q(w)/V(w))\sum_{k\ge1}z^{k-1}D_{\rho,k}(1)\), whose false part is at most a constant times \(\exp(z\log(1/\rho))-1\) by (4). This optional variant trades the unit-modulus restriction for the scalar normalization \(1/z\): a comparison for the *unrescaled* completely multiplicative function must be accurate at the smaller absolute scale \(zT_0\). The older character/Mellin and mixed-term comparison hypotheses may prefer unit phases, in which case §3 is the appropriate alternative. Boundedness of this new mask is not asserted to imply any such analytic comparison.

**Status.** The new result is the true high-factor-count upper (3) on the original prime and model cohorts, and the resulting logarithmic finite-phase target (7) for arbitrarily small fixed support. It does not supply the missing signed arithmetic comparison, a positive hard-rough lower on true adjacent-prime rows, or additional twin primes. The model main in the precise coefficient uses R46's stated inputs; the positive pin/tail estimates themselves use only the full-source weight identities and actual elementary upper sieve of R45. All reductions with rho tending to zero are fixed-parameter choices followed by x tending to infinity.
