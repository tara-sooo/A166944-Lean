# R43: R26's relative omission bound with the full parity-selecting predecessor weight

This supplies a missing upper-error estimate when the external predecessor marker is the **whole** actual #011 candidate, including its growing ordinary slots, group damping and parity. It does not prove the positive model prime atom on that whole support. The latter would require a genuine shifted variant of #011 (or other input). This note makes that remaining distinction precise.

Use the cyclic-class data of R26, [small-level-signed-transfer.md](../round-26/small-level-signed-transfer.md), but choose a primitive residue a modulo the sufficiently large fixed prime M with a neither 2 nor 3. Such residues exist for all sufficiently large M since phi(M-1) tends to infinity. Put m_0=M-1, delta=1/m_0, Q=6M, C={q>3 prime:q≡a mod M}, and B=exp(sqrt(m_0)). Use the near-unit rough cutoff z=X^rho, rho=(1+B^-1)/(m_0+1), exact F_C support, sifting indicator I(n) and the original signed lower polynomial P_X(n), whose support and positive omission expansion have pin height X^{theta+o(1)} with theta=(1+O(B^-1))/(m_0+1). Work on X<p<=2X, n=p+2 in the prescribed unit class n≡1 mod6, n≡a mod M. Thus both p and n are units at Q. On this class F_C(n)I(n) is the true primality indicator of n, and the exact polynomial equals 1 on that atom.

Let u=(p-1)/2=(n-3)/2. Use the full actual nonnegative candidate A(u)Psi(u/x) of [#011 Section 04](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex), at x comparable to X (e.g. x=X/2). Write A_0=W_1 a_ord and A=A_0 (1-E)/2 with the ordinary r0 slots in every Q_j, the real W_1 and true group parity E. Denote the full source harmonic quantities H_Q,H_P exactly as in that paper. Its actual mass X_A is comparable to X H_Q H_P/log X. The highest ordinary band Q_0 contains primes in a fixed positive exponent interval [tau0,tau1], tau0>0 fixed by the source geometry, and V_{Q,0} is bounded above/below. All ordinary and group primes exceed (log X)^20 up to an immaterial fixed adjustment of scales. They all exceed M eventually, since M is fixed after the geometry. No group or ordinary slot is removed from the actual candidate.

Let W stand for either the model weight Lambda_w(p) with w a sufficiently large fixed log-power, or the genuine prime weight (log p)1_{p prime}. We prove
\[
 \boxed{\sum_{p\in(X,2X],\,\mathrm{class}}
 A((p-1)/2)\Psi((p-1)/(2x))\,W(p)\,
 F_C(p+2)(I(p+2)-P_X(p+2))
 \ll_{\mathrm{geometry},\Psi} m_0^{-1/2}\,
                   \frac{X H_QH_P}{\varphi(Q)(\log X)^2}.}                   \tag{1}
\]
The implied constant is independent of sufficiently large fixed M (X large threshold may depend on M, geometry and w exponent). Equivalently the weighted positive omission is O(m_0^-1/2 X_A/(phi(Q)log X)). An additional actual bounded nonnegative factor <=1, such as the fixed-power rough gate on n from R42, may be included with no enlargement of this error. The proof uses only elementary upper sieve, not any new prime-pair lower.

## 1. Pin one term of the positive cyclic omission and all but one ordinary slot

In the R26 positive gap-set upper expansion fix the actual pin product D (denoted e in R26) of distinct C-primes. Let r be the lower endpoint of the last nonempty gap block. Then all primes of D exceed r; D<=X^{theta+o(1)}; we must count actual rows with D|n, F_C(n)=1 and no C-prime <=r in n/D. All these are true predicates. The gap coefficient multiplicities are as in R26.

Drop only the **nonnegative** parity multiplier in A, and bound Psi by its fixed supremum. Expand ordinary a_ord(u_*) as its exact positive factorial-normalized ordered slot sum. Choose one designated slot in Q_0 and leave its actual prime q free. Fix every other true ordinary slot and the full group-supported integer R with its exact positive harmonic weight W_1(R); repetitions need not be excluded. Their product V gives u=Vq exactly. No independent replacement of an already chosen row is used. If q is to be in its actual Q_0 and u=(p-1)/2 in the given interval, its range has length at most C X/V and X/V is comparable to some height in [X^{tau0+o(1)},X^{tau1+o(1)}]. We may replace a short intersection by a containing interval of that order for this upper bound.

For every contributing row gcd(D,V)=1: any common prime would divide n=2Vq+3 and V, hence 3, impossible for C-primes. The group/ordinary palettes are coprime to Q for X large. The condition D|n is the reduced root q≡-3/(2V) mod D. The fixed class of n modulo Q also fixes a **unit** class of q mod M (a not 3), and fixes its residue mod 3; q is odd. Thus there is one reduced class mod QD for q. With n=D b, the three true affine values in its free progression parameter are
\[
                   q,\qquad p=2Vq+1,\qquad b=(2Vq+3)/D .
\]
The parameter interval has containing length Y=O(X/(V QD)), power-large because theta is chosen sufficiently small relative to tau0. This order is valid: fix the source geometry first, then choose M large to make theta small. Choose a sufficiently small fixed positive-power upper-sieve cutoff y of the containing interval, with y<q and y< p. Since rho tends to zero as M grows, we may and do take M large so that z<y uniformly over actual pins and V, as well as w<y for large X. Log y is between fixed positive multiples of L=log X (constants depending only on geometry).

## 2. Uniform true upper sieve on that one free progression

Sieve the true prime q at all primes <=y. For the model p impose only the existing w-roughness; for true prime p impose primality by sieving all primes <=y. The condition F_C(n)=1 implies that b has no prime outside C; impose these only up to y, together with its exact absence of C-primes <=r. These relaxations are for a nonnegative upper bound. For an ordinary prime ell outside 2·3·M·D·V the forbidden residues of q=0, p=0 and b=0 (when imposed) are pairwise distinct: their pairwise affine determinants differ only by the nonzero offsets 1,2,3 and the unit coefficients. Thus an upper sieve of dimension at most three applies on the actual long free progression. A convenient proof of its uniform constant uses the elementary Selberg denominator estimate with half the Euler mass below a sufficiently small fixed-power level: for root counts <=3, expected log modulus is O(log y), coefficients admit fixed divisor-moment bounds, and the rounding is power-small compared with the free interval times any fixed inverse log power. This is the same upper-sieve calculation already used in R26 and R36.

Omit primes dividing V in the local conditions, paying at most prod_{ell|V}(1+C_1/ell)=1+o(1) uniformly: V's primes all exceed a fixed large log-power, and V has polynomial height. The finitely many primes of Q are incorporated in the progression (and harmless finite local factors). Primes dividing D may remove one or more conditions, paid by F(D)=prod_{ell|D}(1+C_1/ell), with fixed C_1; use the baseline divided by phi(Q) after the finite-class normalization. The Euler factor for true prime q is O(1/L), for the C-restricted b it is
\[
 O(1/L)\prod_{r<\ell\le y,\,\ell\in C}(1-1/\ell)^{-1}
       \ll L^{-1}(L/\log r)^\delta ,
\]
uniformly in M as in R26 by cancellation of the fixed-class Mertens constant in an endpoint ratio (small initial wheel threshold may depend on M). For model p the w-product is cancelled by its normalizer up to absolute local constants. For actual prime p the extra factor O(1/L) is cancelled by its log weight. The exceptional V,D factors already account for any missing roots. Because roots are distinct when multiple exclusions are imposed, their local product is bounded above by the product of the separate one-root factors.

Consequently the actual upper estimate, uniformly for the fixed real V,D,r, is
\[
 \sum_{q\ \mathrm{actual\ prime,\ compatible}}
  W(2Vq+1) F_C(2Vq+3)\,1_{D\mid 2Vq+3}
                1_{\mathrm{no\ C\ prime}\le r\ \mathrm{in}\ (2Vq+3)/D}
 \ll_{\rm geometry} \frac{X}{V D\varphi(Q)L^2}
                      (L/\log r)^\delta F(D).                               \tag{2}
\]
All q range restrictions used in the count are those of the chosen slot and original physical u window. To be explicit about Q: its progression contributes 1/Q, the finite-prime factors removed from the one-root products and the Cramér normalization each cost absolute constants because Q=6M, Q/phi(Q) bounded. Replacing 1/Q by 1/phi(Q) in this upper bound is harmless. No claim of an exact local main independent of the actual candidate is made.

## 3. The real harmonic factors and the omission sum

Sum the remaining actual fixed slots with their original factorial normalization and R with W_1(R), via the factor 1/V in (2). This gives exactly H_Q H_P/V_{Q,0} by the labelled harmonic product and the removal of **one** ordered slot (with its original factorial denominator kept). Since V_{Q,0} is bounded below, the resulting count on the full A(u) support, with that gap pin D, is at most
\[
 \ll_{\rm geometry,\Psi}
            \frac{X H_QH_P}{D\varphi(Q)L^2}(L/\log r)^\delta F(D).              \tag{3}
\]
The actual complete group integer has been retained, so this argument does not pay an independent sup bound for its W_1 weight or discard a fraction of the H_P harmonic mass. Nor does it replace A by a fixed finite-slot event. The sum over V may extend genuinely impossible pins to all positive slot products, which is allowed only for the nonnegative upper.

Finally (3) is exactly the R26 gap estimate with its unweighted baseline X/(phi(Q)L) multiplied by H_QH_P/L. Use the identical positive gap-set expansion, maximal gap block index and ordered harmonic factorial estimates: each block gap degree 2j+1 has harmonic pin sum at most (C/sqrt(m_0))^{2j+1}/(2j+1)!, and the r-factor costs at most a constant times exp((j+1)/sqrt(m_0)). The weighted sum over all nonempty gap sets is O(m_0^-1/2). This proves (1). Its constants have the required order: source geometry and function Psi fixed first, M sufficiently large next, then X→∞, and the class-specific start threshold is fixed before X.

## 4. Exact missing prime model input on the whole carrier

Let
\[
 T_{\rm model,A}
 =\sum_{X<p\le2X,\,\mathrm{class},\,n=p+2\ \mathrm{prime}}
       \Lambda_w(p)\,A((p-1)/2)\Psi((p-1)/(2x)).
\]
A lower bound T_model,A >= c_A X_A/(phi(Q)L) with c_A>0 uniform for sufficiently large fixed M would, with (1), keep the real R26 signed near-unit polynomial's model positivity on the **whole** parity-selecting carrier. Then the remaining actual-vs-model masked comparison would still have to be proved.

The original #011 Theorem 1.1 and its extraction concern 2u+1 prime, not the requested 2u+3 prime with 2u+1 log-rough and the fixed cyclic class. Replacing the shift changes the exact determinant displacement (m'n=2eh'+3 gives m h'-m' h=3k), local congruence classes and the extraction's candidate/second-neighbor tests. This note has not verified a complete transfer of those analytic results to the new shift. R42/R43 external-marker theorems prove the desired prime atom for specified finite markers and even exact group conditions/rarity, but not the whole prescribed ordinary-factorization and parity weight. Equation (1) removes the separate *relative omission upper* issue at that whole weighted precision. It does not establish the missing positive model atom, the full masked Type II signed comparison, or twin-prime infinitude.
