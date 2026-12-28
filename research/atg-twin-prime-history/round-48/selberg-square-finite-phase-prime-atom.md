# R48 supplement: finite-phase prime isolation on the existing log-conditioned Selberg square

Here the actual Selberg square of sieve's R46 `PARITY_COMPACT_LOG_TAG_QUADRATIC_COMPARISON.md` is kept unchanged. We prove a new quantitative bridge between that square and the R47 high-factor-count tail: **one may discard the entire small-prime-hit portion of the square energy at cost O(delta), and then pay the high-count square-weighted tail.** Thus the logarithmic number of unit phases from R47 suffices on the original log-rough, rather than hard-power-rough, square measurement. The model phase-square main can moreover be evaluated using the full product-pin law of the companion R48 `half-divisor-parity-and-full-model-tag-law.md`. This does not supply the signed true-vs-model phase comparison.

## 1. Same physical square and exact weights

We use the orientation of the sieve R46 note, so \(N=2u+3\), \(P=N-2\), and test the prime atom of P on the N-prime cohort. Keep the original full carrier \(a_x(u)=A(u)\Psi(u/x)\), admissible fixed class C of N modulo Q=6M, \(a\not\equiv0,2,3\pmod M\), \(w=L^{A_w}\), \(L=\log x\). The two measures are exactly those of that note:
\[
 \begin{split}
 dT(u)&=a_x(u)\mathbf1_C\mathbf1_{N\ \mathrm{prime}}\mathbf1_{P^-(P)>w},\\
 dM(u)&=a_x(u)\mathbf1_C\frac{\mathbf1_{P^-(N)>w}}{L V(w)}\mathbf1_{P^-(P)>w}.
 \end{split}
\]
Put \(\mathcal S_x=X_A/(\varphi(Q)L^2)\), so the original square energy scale \(B_*K_\mathrm{hi}\asymp_b\mathcal S_x\) with the fixed small radius exponent b. Let R=x^b and \(U(P)=|S_R(P)|^2\) be the unchanged ordinary Selberg square with the high-only square-root polynomial
\[
 S_R(P)=\sum_{e\le R,\ P^-(e)>w,\ e\mid P}\rho_e,\qquad
       |\rho_e|\le1,\quad \rho_1=1 .
\]
Squarefree indices avoid Q and the coefficients are exactly the ones of R30/R45 (no optimization after selecting factor labels). Write the signed lcm expansion \(U(P)=\sum_{D\le R^2,\ P^-(D)>w}\ell_D\mathbf1_{D\mid P}\), with squarefree D outside Q and \(|\ell_D|\le3^{\omega(D)}\). In particular U≥0 and U=1 on a prime P in the physical support. Denote \(\Pi_T,\Pi_M\) the true-P-prime atom in the two measures. The R46 extraction law, with the original +1 orientation for P and fixed unit N class, gives
\[
 \Pi_M=(S_Q K_Q(w)/V(w)+o(1))\mathcal S_x\ge c_0\mathcal S_x
\]
for large x, on the same full A and fixed M. This is only one true prime (P) in the model. Under finite twins \(\Pi_T=0\) eventually. We use the positive actual pin-square estimates of sieve R46 below; no hard-power primality comparison enters their proofs.

## 2. Small prime hits have only O(delta) square energy, without a log-tag multiplier

Fix sufficiently small \(0<\delta<b\), also within the fixed positive slot pin budget of R45. Sieve R46 equation (1) bounds the square energy at an actual prime q pinned to divide P, on both measures, by
\[
           \sum_u d i(u)U(P)\mathbf1_{q\mid P}
              \ll_b \mathcal S_x\frac{1+\log q}{q\log R},\quad
                      w<q\le x^\delta,\quad i=T,M.                   \tag{1}
\]
Recall that this bound was proved by forcing q's genuine bad indicator in one actual progression and keeping the signs of the original square. In the independent conditional diagonal expectation the forced q cancels all terms with qr≤R, leaving a harmonic interval of width log q; the actual upper-slot proof pays that energy with its real pin. It is not the weaker absolute-coefficient pin bound. We need only the j=1 pin, so no repeated-power issue arises in the following union.

Put \(J_\delta(P)=\mathbf1_{P^-(P)>x^\delta}\). Since the true and model measures already have the actual P w-rough gate, sum (1) over all true q in this range. Nonnegativity and the ordinary prime-log harmonic bound give
\[
 \begin{split}
 \sum_u d i(u) U(P)(1-J_\delta(P))
    &\le \sum_{w<q\le x^\delta}\sum_u d i(u)U(P)\mathbf1_{q\mid P}\\
    &\ll_b \mathcal S_x\frac{\delta L+O(\log L)}{\log R}
      \ll_b (\delta+o(1))\mathcal S_x.                            \tag{2}
 \end{split}
\]
This is stronger in scope than the earlier O(delta²) estimate for the **log-weighted small tag contribution**: (2) discards the full *row energy* on every actual P having even one small prime factor, with no log-tag multiplier. It costs a larger O(delta) error but can be arbitrarily small at the genuine prime-atom scale while holding b fixed. It proves neither that the unweighted hard-gate population is large nor a near-exact estimate of the actual total square energy. Because the square is nonnegative, the same absolute omission bound works with any added bounded multiplier |f(P)|≤1, in particular every finite unit phase. This is the key connection to the hard-gate analysis of R47 without imposing that extra gate in the ultimate signed comparison.

## 3. The high-count tail remains negligible after the square factor

On J_delta, the R47 multiple-pin proof applies with the tested P in place of the tested N. To see the normalization and orientation precisely, multiply dT by L, replacing the original log N weight in R47 by L (their ratio is 1+O(1/L)); multiply dM by L, recovering the log-rough normalizer of R47 on N. On J_delta the existing P w-rough mask is redundant. The fixed class of N also fixes P to a unit at the class primes. Pinning D|P on the genuine carrier progression now uses \(u=-1/2\pmod D\) instead of \(-3/2\); the other prime root and the ordinary slot root remain distinct outside the fixed primes. Thus the same actual R47 proof gives, for each fixed integer k big enough, with some fixed small pin budget a_0>0,
\[
  \limsup_{x\to\infty}\frac{1}{\mathcal S_x}\sum_u d i(u)J_\delta(P)\mathbf1_{\Omega(P)\ge k}
      \ll \delta^{-1}\left(\frac{2\log(a_0/\delta)}{k}\right)^{\lfloor a_0 k/4\rfloor},\quad i=T,M.    \tag{3}
\]
Its proof is the real factor-subset logarithmic mean and small-product pin upper, not a model assumption. The possible repeated large prime values on this hard gate are already negligible in that proof. This is a statement for fixed delta, k with x threshold depending on them. On J_delta the entire count is at most 2/delta for large x, so there are only finitely many k to consider for each delta.

The new point is that the square multiplier obeys \(0\le U(P)\le4^{\Omega(P)}\) pointwise by its unchanged coefficient bound. We must not merely apply an unweighted O(delta^A) cutoff and multiply by the worst-case \(4^{2/\delta}\). Instead apply (3) **at each count k**. Choose any A_1>0 and fix K=ceil(C_1 log(1/delta)) with C_1 sufficiently large depending on a_0,A_1, then fix delta sufficiently small. For k≥K,
\[
 4^k \left(\frac{2\log(a_0/\delta)}{k}\right)^{\lfloor a_0 k/4\rfloor}
             \le e^{-2k}
\]
by making C_1 large enough (use \(\lfloor a_0 k/4\rfloor\ge a_0 k/8\) for these k). Thus summing the finite count strata with their own factor 4^k and bounding that series by the infinite convergent exponential tail gives
\[
 \boxed{\sum_u d i(u) U(P)J_\delta(P)\mathbf1_{\Omega(P)\ge K}
              \ll (\delta^{A_1}+o_{\delta}(1))\mathcal S_x,\quad i=T,M.}          \tag{4}
\]
The repeated factors discarded in (3) still cost o_delta after the hard-gate fixed upper \(4^{2/\delta}\). This weighted-tail argument also pays the high-k growth of fixed count factorial transforms bounded by 2^k on the entire tested low-count polynomial range. It differs from assuming that post-tilt factor labels are independent.

## 4. A single finite-phase square comparison with no explicit hard rough gate

Fix d=K−1 (so d=O(log(1/delta))) and let \(G_d(P)=\mathbf1_{\Omega(P)\equiv1\pmod d}\), its exact nonnegative unit-phase average as in R47. Use the original two log-conditioned square sums with this bounded multiplier, **without** an extra hard gate or a second signed lower sieve polynomial:
\[
       Z_i=\sum_u d i(u) U(P)G_d(P),\quad i=T,M.
\]
Every true prime P passes and has U=1. Each contributing composite either has a prime ≤x^delta (paid by (2)) or has \(\Omega(P)\ge d+1=K\) (paid by (4)). Hence both true and model measures satisfy
\[
         \boxed{0\le Z_i-\Pi_i\ll_b(\delta+\delta^{A_1}+o_{\delta}(1))\mathcal S_x.}        \tag{5}
\]
This requires exactly O(log(1/delta)) unit phases at the existing square radius R and its original log-rough carrier. The constant b is fixed first, delta then made as small as needed. Thus the maximum lcm-product exponent 2b can be any sufficiently small fixed positive budget in advance. No hard rough mask of radius x^delta is part of Z_i, and no additional R45 lower polynomial needs to be transferred. Under finite twins \(Z_T\) is small by (5), while \(Z_M\ge\Pi_M\ge c_0\mathcal S_x\). Therefore a single one-sided finite-phase comparison
\[
            Z_T\ge Z_M-\eta\mathcal S_x,
\]
for arbitrarily large x and fixed eta<c_0/2, would suffice once delta is chosen so that (5)'s constant error is <c_0/4. This is not proved. Its novelty is the removal of the explicit hard gate using the actual square cancellation, with a fixed small original signed support and a logarithmic number of phases. Boundedness of the phase multiplier does not by itself imply the needed high-conductor signed comparison.

## 5. Exact hard-gate model phase-square main through the full product law

The companion R48 all-product law (1) and R46 exact fixed-count model law apply with the original +1 Type II for the tested P and the other actual log-rough form N=P+2. The verification is the same as in the sieve R46 model prime extraction: the fixed N class is a fixed reduced P product class; the low neighbor pins on N specify P≡−2 mod their polylogarithmic product, a unit condition; the actual high product pins on P are \(u=-1/2\), all distinct from the low N root. The original full weight geometry and unit-congruence theorem are unchanged. Thus for all D>1 in the hard-delta rough set up to R², which is below the fixed BV margin once b is chosen small, and each fixed complement count j≥1, their summed L1 main in the dM measure is
\[
       \frac{H'_x}{\varphi(D)}D_{\delta,j}(1-\log D/L),\qquad
                H'_x=S_Q K_Q(w)\mathcal S_x/V(w),                 \tag{6}
\]
with total error o_delta(\(\mathcal S_x\)). Here the existing P w-rough gate is redundant on these hard-delta rows. The D=1 count main has the same expression by R46 (now all factors are in the complement). The factor L in the dM normalizer is exactly included in H'_x; this is not the larger unnormalized log-rough population.

For any fixed unit complex z, expand the original square lcm coefficients and sum the exact complement count j. On hard-delta rows any active D has all prime factors >x^delta, and \(|\ell_D|\le3^{2b/\delta}\) is a fixed bound. Also \(\Omega(P)=\Omega(D)+\Omega(P/D)\) exactly, with or without repeated P factors. Therefore (6)'s summed L1 error legitimately gives
\[
 \begin{split}
 &\sum_u dM(u) U(P)J_\delta(P) z^{\Omega(P)}\\
 &\quad= H'_x\sum_{\substack{D\le R^2,\ \mu^2(D)=1\\P^-(D)>x^\delta,\ (D,Q)=1}}
      \frac{\ell_D z^{\Omega(D)}}{\varphi(D)}
          \sum_{j\ge1}z^j D_{\delta,j}(1-\log D/L)
                   +o_{\delta}(\mathcal S_x).                    \tag{7}
 \end{split}
\]
Include D=1 with its empty-product convention. The inner sum is finite for each delta; for D=1 it contains the genuine prime atom. The lcm coefficient \(\ell_D\) is still its original x-dependent signed value; (7) specifies an explicit ordinary-model expression for it, not an approximation by absolute coefficients. Since the outer expression's magnitude is a priori bounded by the actual model square upper, it also remains at the correct scale. By (2) removing J_delta from the left costs at most O_b(delta)\(\mathcal S_x\), uniformly in any of the fixed d phases. Thus the hard-gate expression (7) approximates the **log-conditioned full model square phases** with arbitrary fixed small absolute error at the same prime scale. It is stronger than an unweighted factor-count model, and in particular does not misidentify the neighboring true prime cohort with a power-rough random model. If delta is later made smaller for greater accuracy, the fixed finite number of phases and all coefficient bounds are reset first; no uniform theorem in delta(x) is claimed.

**Status.** Actual square small-hit deletion (2), weighted high-count tail (4), and the log-conditioned finite-phase prime isolation (5) are proved by positive existing true-population upper estimates and deterministic high-factor combinatorics. The model evaluation (7) additionally uses the stated R46/R48 analytic inputs, including the ordinary exact-Ω proxy GRH input. The missing true-phase signed comparison is not proved, and no new twin primes are obtained.
