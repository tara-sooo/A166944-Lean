# R46: exact full-model factor-count law on the original parity carrier

This is a model-side refinement of R44 and R45. The word *model* here means the preceding neighbor is logarithmically rough, not prime; the tested integer and its prime factors are all actual integers/primes. The result retains the entire original parity-selected weight of OpenAI #011. It uses the R44 +3 Type II and unit-congruence results (and their stated source inputs), and Dirichlet GRH for the elementary fixed-factor-count prime-product cell estimate. It does not assert the comparison with the true preceding-prime cohort.

Write \(a_x(u)=A(u)\Psi(u/x)\ge0\), \(X_A=\sum a_x(u)\gg xL^{-C_A}\), \(L=\log x\), \(W=\exp(\sqrt L)\), \(w=L^{c_w}\), with the fixed original band geometry, all ordinary prime slots, all group marks and parity. In particular \(A(u)\ll L^{C_A'}\) on the contributing range by the original weight bounds. Set
\[
 N=2u+3,\quad p=N-2,\quad Q=6M,\quad Q'=3M,
\]
where \(M>3\) is a fixed prime, \(N\equiv1\pmod6\), \(N\equiv a\pmod M\), \(a\not\equiv0,2,3\pmod M\). We denote this fixed class by C. On the actual odd support of u it specifies the reduced u-class modulo Q', with \(\varphi(Q')=\varphi(Q)\). No class is imposed on unpinned high prime factors of N individually. Use the R44 Euler factors
\[
 S_Q=\frac Q{\varphi(Q)}\prod_{\ell\nmid Q}\left(1-\frac1{(\ell-1)^2}\right),\quad
 K_Q(w)=\prod_{5\le\ell\le w,\ \ell\nmid M}\left(1-\frac1{\ell-2}\right),\quad
 T_x=\frac{S_QX_A K_Q(w)}{\varphi(Q)L}.
\]
Primes are intended in every Euler product. In particular \(T_x\asymp_M X_A/(L\log w)\); the normalization by \(\Lambda_w(p)=\mathbf1_{P^-(p)>w}/V(w)\) replaces \(T_x\) throughout by \(T_x/V(w)\asymp_M X_A/L\). These are the actual class and neighbor local products, not independent random-factor assumptions.

For fixed \(\rho>0\) and integer \(k\ge1\), define the ordered-simplex density
\[
 D_{\rho,k}(v)=\frac1{k!}\left(\frac{\mathbf1_{t\ge\rho}}{t}\right)^{*k}(v),\qquad D_\rho(v)=\sum_{k\ge1}D_{\rho,k}(v).
\]
The convolution is on the positive real line. For k=1 its value is \(1/v\) if \(v>\rho\); for k≥2 the expression is the usual integral over \(k-1\) coordinates at least \(\rho\), with the last coordinate \(v-\sum t_i\ge\rho\), divided by k!. In particular it is zero when \(v\le k\rho\) for k≥2, with value at equality by continuity. The sum is locally finite. In the sequel fix \(0<\rho<1\).

**Theorem.** On the same full A, conditioned on C and the actual logarithmic rough gate of p,
\[
 \boxed{\sum_{u\in C}a_x(u)\mathbf1_{P^-(p)>w}\mathbf1_{P^-(N)>x^\rho}\mathbf1_{\Omega(N)=k}
             =T_x\{D_{\rho,k}(1)+o(1)\}.}                    \tag{1}
\]
This holds for each fixed k including k=1, with the analytic inputs specified below. Constants and convergence thresholds may depend on the fixed geometry, M, w exponent, rho and k. The p gate is exactly the stated actual indicator. The case k=1, with a prime tested N, has main coefficient 1 (R44 previously established a positive absolute coefficient only). The formula says nothing about making p prime. The optional original squarefree condition on 2u loses only \(O(X_A(\log L)L^{-19})=o(T_x)\) by the R44 use of the source weight lemma.

## 1. Precisely imported inputs and fixed-Ω cell proxy

Use the +3 Type II estimate in R44 `shift-three-type-ii-and-logrough-gate.md`, i.e. arbitrary fixed log precision for the sum on \(mn=2u+3\), with compatible fixed-power dyadic factor scales, bounded coefficients and one actual interval-restricted W-rough discrepancy sequence. Its proof uses the source shifted-correlation theorem with shift 3k, rather than the printed +1 Type II without modification. The R44 unit mask N=c mod Qd, where d is a fixed-log-power odd modulus and c a unit, is permitted by a separate multiplicative character twist of the two factors. The unit congruence law is the weighted maximum-class estimate of R44 `PARITY_PLUS3_FIXED_CLASS_CONGRUENCE_MODEL.md` (arbitrary fixed log saving, plus the source \(X_A L^{-17}\) exception; with the multiplicity weight recruiting at most \(\tau(d)\) unit classes). We use the same R44 positive balanced box bound and its two successive Type II replacements.

A crucial parameter point for the final prime term is that the source [#011 §05 Type II distribution](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex) allows each fixed \(b_*>0\) with the weight and its band geometry fixed; the designated band index j** is chosen later with its upper endpoint \(<b_*/4\). It names an existing ordinary slot and does not change the weight. The adaptation to +3 has the same property. The [source §07 extraction](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/07-extraction.tex) likewise leaves the geometry fixed and takes an arbitrary fixed small b. No uniform Type II estimate as b_* tends to zero with x is needed here.

For fixed b>0 and j≥1 let \(I(m)=\mathbf1_{P^-(m)>x^b,\ \Omega(m)=j}\). Work on dyadic intervals \(m\asymp U\) at positive fixed-power height, with a compact height range separated from b for j=1. Under Dirichlet GRH the R31 exact prime-product proof applies to each individual homogeneous term, not just their sum: uniformly over subintervals J,
\[
 \sum_{m\in J}I(m)=L^{-1}\int_J D_{b,j}(\log t/L)\,dt+O_{b,j}(U x^{-b/2}L^{C_{b,j}}),                \tag{2}
\]
\[
 \left|\sum_{m\in J}I(m)\chi(m)m^{it}\right|\ll_{b,j}\sqrt U L^{C_{b,j}}\quad(\chi\ne1)           \tag{3}
\]
for polynomial modulus and Mellin height. Recall briefly the two proofs. In (2) a repeated prime costs \(O(U/x^b)\) after a bounded multiplicity. For ordered distinct prime tuples replace one prime counting measure at a time by dt/log t, using the GRH square-root error. With the other product s fixed, the error is bounded by \(\sqrt{U/s} L^C\ll U x^{-b/2}L^C/s\) since \(s\le2U/x^b\); bounded harmonic sums over the fixed prime bands pay the rest. Divide by j!, yielding the simplex. In (3), use the homogeneous degree-j term of the finite cycle-index prime Dirichlet polynomial in R31 `fixed-power-proxy-and-switched-allocation.md`, which includes repeated powers exactly. The prime linear term has log-power bounds on \(\Re s\ge1/2\) by GRH with its time twist already inserted; higher powers have absolute harmonic bounds there. The finite polynomial is log-bounded and the same truncated Perron step gives (3). For fixed b and j the density is continuous at its count threshold j b (j≥2) and Lipschitz on the compact ranges used below. For j=1 we will keep the margin \(\log m/L-b\gg\kappa\).

Partition log cells of width \(\Delta=L^{-S_1}\) and set the exact ordinary full-cell ratio
\[
 B_I(m)=\frac{\#\{n\text{ in full cell}:I(n)=1\}}{\#\{n\text{ in full cell}:P^-(n)>W\}}\,\mathbf1_{P^-(m)>W}.
\]
For these heights the denominator equals cell length times \(V(W)(1+O_A(L^{-A}))\), by ordinary integer block sieve with growing even depth \(h\asymp(\log L)^2\), support products \(W^{4h+2}=x^{o(1)}\), and ordinary lattice remainder. The same positive upper/lower block polynomials show that on any subinterval J, the nonprincipal character sum of the W-rough indicator has arbitrary inverse-log discrepancy at these heights. Indeed the exact indicator differs from the upper polynomial by a nonnegative gap whose total mass is \(\ll |J|V(W)e^{-h}+x^{o(1)}\). Each upper-polynomial character-pin sum is either zero on the nonunit prime pins or bounded by the character modulus from cancellation over periods; the sum of the remainder over support divisors is \(x^{o(1)}\) for polylogarithmic modulus. Partial summation inserts any fixed-log-power Mellin twist, and summing the \(O(L^{S_1})\) intersecting cells still gives an arbitrary fixed-log saving. The factor \(c_I\le1\), so no coefficient growth arises. Using (3) too, this proves the nonprincipal discrepancy of \(I-B_I\). The principal character is one on all these supports, as W exceeds the modulus. On whole cells the difference has mean zero, and variation of \(m^{-1+it}\) pays \(O((1+|t|)\Delta)\) in the reciprocal sum over dyadic scale; the two endpoint cells cost \(O(\Delta+U^{-1})\). Taking \(S_1>2B+3\) gives the required principal discrepancy. Hence the actual restricted sequence \(I-B_I\) satisfies precisely the R44 Type II hypotheses, also after a fixed-log-power unit class twist by increasing B before choosing the cell precision. Finally (2) yields the uniform formula
\[
 B_I(m)=\frac{D_{b,j}(\log m/L)+o(1)}{L V(W)}\mathbf1_{P^-(m)>W},                              \tag{4}
\]
with fixed cell choices followed by x tending to infinity. This uses the ordinary W baseline; it does not posit any fixed-Ω distribution in the carrier itself.

## 2. Two-sided low-gate law with an actual pinned high prime

Fix \(0<\rho\le\gamma<\gamma'\le1/2-\kappa\), with fixed \(\kappa>0\). For true primes r in \((x^\gamma,x^{\gamma'}]\) put
\[
  C_r=\sum_{u\in C,\ r\mid N}a_x(u)\mathbf1_{P^-(N)>W}\mathbf1_{P^-(p)>w}.
\]
The R44 upper pin estimate has the following matching lower in this range:
\[
  \sum_{x^\gamma<r\le x^{\gamma'}} C_r
   =\frac{X_A}{\varphi(Q)}V_{1,Q}(W)K_Q(w)
      \{\log(\gamma'/\gamma)+o(1)\},                         \tag{5}
\]
where \(V_{1,Q}(z)=\prod_{5\le\ell\le z,\ell\nmid M}(1-1/(\ell-1))\sim S_Q V(z)\). The proof is a single two-sided block sieve on the actual simultaneous forbidden conditions on u, not an inference of independence between N and p. At \(\ell\le w\) outside Q there are exactly two distinct reduced forbidden classes \(-3/2,-1/2\), and at \(w<\ell\le W\) one. Condition r|N is the reduced class \(-3/2\pmod r\) with r>W, and does not collide with Q' or any small sieve prime. Use the imported block sieve with increasing even h of size \((\log L)^2\); its products d satisfy \(d\le W^{4h+2}=x^{o(1)}\). Every modulus \(Q'rd\) is at most \(x^{1/2-\kappa/2}\) for large x. The high variable prime r is unique in this modulus (outside the fixed Q'); the choice of forbidden class types has multiplicity at most \(\tau(d)\). Thus the summed remainder is covered exactly by the R44 maximum-class weighted congruence law, and is \(o(X_A V(W)K_Q(w)/\varphi(Q))\). The relative block error tends to zero. The main at each pin is \(X_A/(\varphi(Q)(r-1))\) times the joint product \(V_{1,Q}(W)K_Q(w)\). Summing r by the prime reciprocal-sum asymptotic proves (5).

For the Type II replacement through the *exact* p log-rough gate it is essential not to treat that hard gate as a separable coefficient. Instead use an upper and lower sandwich throughout. Let \(P^+,P^-\) be the fixed-log-power-degree block polynomials of R44 §5 (`shift-three-type-ii-and-logrough-gate.md`), so \(P^-\le\mathbf1_{P^-(p)>w}\le P^+\). In its notation write \(P^+=\prod U_j\), \(P^-=P^+-\sum_j G_j\prod_{i\ne j}U_i\), and \(E_p=P^++\sum_j G_j\prod_{i\ne j}U_i\) (nonnegative). Each of these three polynomials has coefficient magnitude at most one, because the higher gap degree can occur in at most the uniquely distinguished block. Also \(|P^-|,P^+\le E_p\ll L^{C(K)}\), with fixed K. Their p-pins d|p are genuine unit product classes of mn=N≡2 mod d. Multiplying the pointwise sandwich by the true nonnegative r-prime, I(m), class and carrier factors, replace I(m) by B_I(m) separately in the two polynomial bounds using R44 Type II. This costs an arbitrary log saving times the fixed-log-power number of pins and dyads. It does **not** require a Type II estimate with the literal hard p gate, or a positive omission estimate for a proxy at only W-rough support.

To evaluate the proxy sandwich, let U_W,L_W be the growing-depth N W-rough upper/lower polynomials used in (5), with coefficient magnitudes of their gap at most one as in source §07. For either p polynomial, insertion of U_W instead of the hard W condition incurs a signed error bounded by \((U_W-L_W)E_p\). Expand each product of two polynomials in the nonnegative or signed sum over true r pins. Each active modulus is Q'rd where d is squarefree, and any overlapping N and p pins are incompatible (outside Q); thus each allocation of bad root types has coefficient at most one, and the multiplicity is **at most \(\tau(d)\)**, not an additional uncontrolled log-power factor on the \(X_A L^{-17}\) remainder of the unit law. The fixed r is the only variable prime larger than W. As in (5), the unit law evaluates these products at the joint finite CRT expectation with error \(o(X_A V(W)K_Q(w)/\varphi(Q))\). Because \(E_p\ll L^{C(K)}\), the ordinary W-gap expectation pays at most this fixed log power times \(V_{1,Q}(W)e^{-h}\), negligible at the joint scale with \(h\asymp(\log L)^2\). In the remaining exact finite CRT W-rough model, the conditional p bad density is precisely 1/(ell−2) outside Q. The fixed-degree p polynomials have expectations \(K_Q(w)(1+O(\eta))\), where eta can be made arbitrarily small by increasing K (uniform bounded harmonic mass per log-half block and summable factorial gaps). This evaluates the proxy sandwich with relative error O(eta). The bounded nonnegative cell coefficient from (4) can be frozen in a fine fixed exponent mesh, or approximated uniformly by step values of its continuous log-height density, before this evaluation. Because the lower p polynomial can be negative, errors of that approximation are bounded using E_p, whose same conditional expectation is \(O(K_Q(w))\); one cannot simply replace the cell multiplier in a pointwise lower bound without allowing for its negative part. All p-polynomial parameters are fixed before x tends to infinity. Sending eta to zero proves the needed two-sided proxy main on the same A, with no assumed comparison for arbitrary signed hard gates.
## 3. Composite strata by their least prime

Fix k≥2. Repeated primes of N greater than \(x^\rho\) can be omitted at negligible cost: there are \(O(x\sum_{r>x^\rho}r^{-2})\ll x^{1-\rho}\) such integers and the original weight is at most a fixed log power. On the remaining rows the least prime is unique. No factor is sampled independently of u.

First retain actual least primes r≤\(x^{1/2-\kappa}\). If \(r\in(x^\gamma,x^{\gamma'}]\) with \(\rho\le\gamma<\gamma'\le1/2-\kappa\), then the required test on \(m=N/r\) is \(\Omega(m)=k-1\), \(P^-(m)>r\). Its lower bound is the exact test with \(P^-(m)>x^{\gamma'}\); its upper bound is the test with \(P^-(m)>x^\gamma\). The **lower** counts each row at most once and forces that pinned r is its actual least prime. The upper may count extra pins in the same bin and is used only in that direction. Fix the mesh. All dyadic factor scales satisfy a common positive fixed Type II margin, and the lower test's rough threshold is separated from the height of m by \(2\kappa+O(1/L)\) (needed when k−1=1). Apply §1's replacement to either test with the fixed class and the upper/lower p polynomials. The number of dyadic rectangles is O(L²), and the number of p polynomial pins is a fixed log power; choose the arbitrary Type II saving after these fixed data. Section 2 then evaluates the two proxy bounds and sandwiches the exact p gate. Since r>W, m W-rough is exactly the N W-rough condition. Formula (4) and (5) now show that the normalized bin contribution is squeezed between
\[
   \inf_{\gamma\le v\le\gamma'}D_{\gamma',k-1}(1-v)\log(\gamma'/\gamma)-o(1),\qquad
   \sup_{\gamma\le v\le\gamma'}D_{\gamma,k-1}(1-v)\log(\gamma'/\gamma)+o(1).
\]
The little-oh at this stage means the iterated approximation just explained (or equivalently the corresponding liminf and limsup bounds after sending the p-polynomial error to zero). The density functions are jointly continuous on these compact sets, including k−1≥2 count thresholds. Send the fixed mesh to zero after taking x to infinity. This gives the actual least-prime contribution below the cutoff exactly as
\[
       T_x\left\{\int_\rho^{1/2-\kappa}D_{t,k-1}(1-t)\frac{dt}{t}+o(1)\right\}.                 \tag{6}
\]
We interpret an empty interval as zero. No separate assumption of an equidistributed marked factor's residue class has entered.

For k≥3 and \(\kappa<1/12\), all least primes are covered by this cutoff for large x, since \(r\le N^{1/k}\). For k=2 the remaining factors both lie in \(x^{1/2\pm2\kappa}\). The R44 balanced positive box estimate, with the genuine p log-rough gate and fixed class, bounds this entire remaining stratum by \(O((\kappa+1/L)T_x)+o(T_x)\). This estimate uses actual ordered prime pairs and two successive Type II replacements by ordinary prime proxies, so has no least-factor boundary assumption. Its normalized constant is independent of \(\kappa\) as in R44. It also covers rho=1/2, in which case the limiting composite main is zero. For rho>1/2 the composite strata are empty eventually. Let \(\kappa\downarrow0\) with all other limiting operations performed for each fixed kappa first. The symmetric simplex identity
\[
         \int_\rho^{1/2} D_{t,k-1}(1-t)\frac{dt}{t}=D_{\rho,k}(1)          \tag{7}
\]
for \(\rho<1/2\) is just the partition according to which one of the k coordinates is the minimum, with ties of measure zero. The integrand vanishes off the allowable simplex, including t>1/k. For k=2 the right density is interpreted by its continuous left endpoint; the integral has no atom at 1/2. Equations (6),(7) prove (1) for every fixed k≥2, including the zero-density thresholds. For fixed rho only finitely many k are possible, since \(N\ll x\).

## 4. The prime atom with its exact coefficient, by the same geometry

We cannot apply Type II to the prime atom directly (the complementary factor would be 1). Instead choose an *auxiliary*, arbitrarily small fixed b>0 unrelated to rho. The same actual simultaneous C, p w-rough and N x^b-rough presieve of R44 has both upper and lower bounds. Take even depth \(h\asymp b^{-1}\) with \(b(4h+2)<1/3\), making the fixed class harmless in the congruence law. The relative block error is \(O(e^{-c/b})\), with absolute c and constant, and the summed congruence error is \(o_b(T_x)\). Mertens gives
\[
  \sum_{u\in C}a_x(u)\mathbf1_{P^-(p)>w}\mathbf1_{P^-(N)>x^b}
       =T_x\left\{\frac{e^{-\gamma_E}}b(1+O(e^{-c/b}))+o_b(1)\right\}.       \tag{8}
\]
Here and below subscript b indicates the threshold for x may depend on b. The same ordinary-integer argument (R29 `PARITY_POWER_ROUGH_SMALL_LEAST_BUCHSTAB.md`) identifies
\[
               D_b(1)=\frac{e^{-\gamma_E}}b(1+O(e^{-c'/b})).        \tag{9}
\]
For completeness, apply the same fixed-depth sieve to ordinary unweighted integers in (x,2x], with density 1/ell and plain lattice errors \(O(x^{1/3})\). Compare its two sides with the finite true prime-product count (2) summed over all possible fixed factor numbers. This proves both directions of (9), not just the imported upper bound. Neither step uses a model of primes in the carrier.

For this auxiliary b, the just-proved (1) for k≥2 sums to \(T_x\{D_b(1)-1+o_b(1)\}\), since the number of strata is finite for each b. Every tested N prime actually passes all auxiliary b cuts for large x. Subtract the exact composite partition from (8) and use (9). The prime mass divided by \(T_x\) has limsup and liminf within \(O(b^{-1} e^{-c''/b})\) of 1. It is the **same prime mass with the same fixed A, class and p gate for every b**: source Type II chooses its designated ordinary band after b, not a new candidate distribution. Sending the fixed b to zero after the limsup/liminf proves its limit is 1. This is a two-limit exact asymptotic, not an asserted rate uniform in shrinking b. All actual prime N also pass the original fixed rho<1 for large x, proving (1) for k=1. This use of all composite strata is the new extraction refinement; the previous positive residual did not require it.

## 5. Exact finite Fourier laws and comparison scale

For every fixed unit complex z, the literal phase of the true factor count in the model satisfies
\[
 \sum_{u\in C} a_x(u)\mathbf1_{P^-(p)>w}\mathbf1_{P^-(N)>x^\rho} z^{\Omega(N)}
     =T_x\left\{\sum_{k\ge1} z^k D_{\rho,k}(1)+o(1)\right\}.      \tag{10}
\]
In particular, with fixed integer d and rho=(1+eta)/(d+1)<1 for fixed eta>0, only the prime stratum can satisfy the literal mask \(\Omega(N)\equiv1\pmod d\). Its model main is exactly \(T_x\). The discrete Fourier average \(d^{-1}\sum_{j=0}^{d-1}\zeta_d^{-j}\zeta_d^{j\Omega(N)}\) selects this stratum. Formula (10) specifies each of the d model main coefficients, not only a positive Fourier lower. The total fixed-power rough model mass is \(T_xD_\rho(1)\). For small fixed rho, (9) shows \(D_\rho(1)\asymp1/\rho\).

Consequently, in any future signed comparison to the true p-prime cohort with matching normalization, the required absolute precision for the *single wanted Fourier component* is strictly below \(T_x\) (or below \(T_x/V(w)\) with the normalized gate). One sufficient stronger condition is that the average of the d absolute phase errors is at most \((1-\epsilon)T_x\), for fixed epsilon>0. In units of the total rough-model mass the required precision is order \(1/D_\rho(1)\asymp\rho\), hence order 1/d at the R45 cutoff, not arbitrary relative precision on each vanishing complex phase. This is a precision target for the missing comparison, not an estimate for that comparison. Likewise R45's signed small-support rough lower polynomial has its own controlled but possibly nonzero omission; (10) is a hard-gate law and is not a claim that the signed polynomial itself has exactly the same main without its separately paid omission.

**Scope.** All statements concern the actual full parity carrier with one neighbor genuine log-rough, one tested true integer N and its actual factors. The hard-gate law is a consequence of the stated external GRH and R44 analytic inputs, not a Lean theorem. No new transfer to a true p-prime weight, no high-power neighbor mask in the adapted Type II, and no twin-prime infinitude is obtained.
