# Two unqueried large prime places on the very same adaptive readout

**Paper theorem, not a twin-prime proof.** This supplies the missing *simultaneous* late-positive estimate for a fixed-width exponent band just above the square-root scale, rather than extrapolating the one-place CRT first moment of [adaptive-late-readout.md](adaptive-late-readout.md). The two primes are actually prime, not unrestricted residue variables or almost-primes. The proof uses a classical prime exponential-sum theorem and a short rectangular approximation. A subsequent parity consequence concerns the same adaptive leaf population. It does not give a lower roughness-and-parity mass in that population.

## 1. Statement and exact statistic

Use the entire common marked population, deterministic bounded-cost exploration, model leaf measure \(\pi(E)\), positive pins and compatible signed negative tests of [adaptive-late-readout.md](adaptive-late-readout.md). In particular all primes queried by birth/observation are below \(B=X^{o(1)}\). Retain the actual macro interval \(x\in[X,2X)\), of length \(X+O(1)\) for integer counting. At each retained leaf \(E\) the readout is \(n=x+d_E\), fixed offset on that leaf. Assume, as in the intended applications, that the readout intervals satisfy \(c_0X\le n\le C_0X\) for fixed constants \(c_0,C_0>0\); none of the new prime observations determines the readout location.

Fix a common absolute late band
\[
 {\cal P}=\{p\text{ prime}:Y<p\le U\},\qquad
 Y\ge c_1\sqrt X,\qquad U\le X^{1/2+\sigma},\qquad
 \sigma=1/10000
\]
with \(c_1>0\) fixed. The new proof does not need \(Y\ge\sqrt{\max n}\), so long as prime hit *multiplicities* are counted. Set
\[
 h_{\cal P}=\sum_{p\in{\cal P}}1/p,\qquad
 h_{2,{\cal P}}=h_{\cal P}^2-\sum_{p\in{\cal P}}1/p^2,\quad
 I_\pm(n)=\sum_{p\in{\cal P}}{\bf1}_{p\mid n\pm1}.
\]
For any collection of leaves \(E\), use its actual marked-origin measure (with all birth multiplicities), and its permitted leaf/readout weights, exactly as in the parent. Define the second statistic
\[
 Z_2(E)=\sum_{\text{actual marked roots in }E} I_-(n)I_+(n)
\]
including those weights if supplied. The prime pairs here are opposite-side hit pairs on the *same* readout. They are ordered by side, so no artificial factor two or unordered-pair discrepancy is intended.

For sufficiently small fixed \(\kappa,\lambda,c\) governing the parent record budgets, there is a fixed \(\eta_0>0\) such that
\[
 \boxed{Z_2(E)=X\,\pi(E)\,h_{2,{\cal P}}(1+O(H^{-2}))
                  +O(X^{1-\eta_0}).}
\]
It is uniform in the leaf collection and bounded readout weights, and even in the absolute band subject to the above constraints. The same proof applies to a fixed finite union of intervals inside this band, or a union of \(X^{o(1)}\) intervals if its additional subdivision count is absorbed in the power budget. An arbitrary fixed subset of primes is **not** asserted for the simultaneous statistic: the nonzero-frequency estimate requires interval partial sums in the prime variable. Even a fixed nonadaptive subset could be aligned with those exponential phases. The first-place CRT estimate alone can handle arbitrary fixed subsets.

In particular, in bands with \(h_{\cal P}\) of a negative logarithmic-power size or a fixed positive size, the full marked population \(X D_X=X^{1-o(1)}\) has a genuine asymptotic for two simultaneous unseen positive places. In abundant selected leaf events the same lower bound holds there. The usual first moment from the parent similarly gives each \(I_\pm\) mean \(h_{\cal P}(1+O(H^{-2}))+O(X^{1-\eta_0}/N)\). If \(Y>\sqrt{\max(n+1)}\), each count is an indicator, and the resulting two-bit law equals two independent Bernoulli-\(h_{\cal P}\) variables up to the stated errors and the negligible forbidden diagonal. For smaller \(Y\) only the multiplicity identity above is asserted.

## 2. The prime exponential-sum input

Let \(q\) be a prime modulus, \(A\ne0\bmod q\), \(b\in\mathbb F_q\), and \(V\le q\). We use
\[
 \sum_{\substack{r\le V\\r\ \mathrm{prime},\ r\ne q}}
 e_q(A\overline r+br)\ \ll q^{1-\theta},\qquad \theta=1/100 ,
 \tag{1}
\]
uniformly in \(A,b,V\). Here \(e_q(t)=\exp(2\pi it/q)\) and the bar denotes inverse modulo \(q\).

This is a direct special case of two published prime exponential-sum theorems:

* Fouvry–Michel, [*Sur certaines sommes d'exponentielles sur les nombres premiers*, Théorème 1.1, pp. 93–94](https://numdam.org/item/10.1016/s0012-9593%2898%2980019-0.pdf#page=3), for \(P/Q\) a ratio of coprime monic integral polynomials whose reduction is non-affine, uniformly over nontrivial additive characters. For \(b\ne0\) take \(P=X^2+d,\ Q=X\), \(d=A/b\bmod q\) represented by a nonzero integer, and additive character of frequency \(b\); for \(b=0\) take \(P=1,Q=X\) and frequency \(A\). These are coprime, of fixed degrees, and have a nonzero reciprocal pole. Their bound is restated in [FKM, Theorem 1.1](https://people.math.ethz.ch/~kowalski/weights-over-primes.pdf#page=2) as \(V(q/V)^{7/32}q^{-\eta}\) for every fixed \(\eta<1/32\), with implied constants depending only on the degrees and \(\eta\). This implies (1) since \(V\le q\).
* Alternatively Fouvry–Kowalski–Michel, [*Algebraic trace functions over the primes*, Theorem 1.5, equation (1.3)](https://people.math.ethz.ch/~kowalski/weights-over-primes.pdf#page=4). The trace function \(e_q(A/X+bX)\), extended by zero at zero, is a rank-one Artin-Schreier Fourier sheaf, pure of weight zero, of bounded conductor. Its nonzero simple pole at zero is wild, so it is not an exceptional tensor of a Kummer sheaf and a linear additive character (those are tame at zero). Thus their uniform estimate for nonexceptional trace weights applies; taking \(\eta=1/40<1/24\) yields a power saving stronger than (1) for every \(V\le q\).

In particular (1) is uniform in all frequencies, including zero for the linear term, and holds for arbitrary prime subintervals of \([1,q)\) by subtracting prefix sums. It is not a theorem on prime pairs in the progression being counted.

There is a useful way to impose a further arithmetic progression on the prime variable without any prime-progression theorem. For a residue \(a\bmod m\), insert its additive Fourier expansion. Each new factor \(e_m(jr)\) can be written \(e_q(b_jr)e(\delta_j r)\) by choosing \(b_j\) nearest to \(jq/m\); then \(|\delta_j|\le1/(2q)\). The smooth residual phase has total variation \(O(1)\) on \([1,q]\). Partial summation and (1) give
\[
 \left|\sum_{\substack{r\in J,\ r\ {\rm prime}\\r=a\bmod m}}
           e_q(A\overline r)\right|\ll q^{1-\theta}
 \tag{2}
\]
for every interval \(J\subset[1,q)\), every \(m\), every residue \(a\), and \(A\ne0\bmod q\). The \(1/m\)-normalized additive expansion is why no extra factor \(m\) is incurred here. We will pay a factor \(m\) later when adding the individual classes' errors. No claim is made that the count of primes in each such class has an individual PNT main term.

## 3. A progression-level two-hit asymptotic

Fix one arbitrary expanded progression \(n\equiv a_0\bmod m\) obtained from the cheap history (translate the actual root class by the fixed readout offset). Thus every prime divisor of \(m\) is below \(B<Y\). Take the **larger** of the two different late primes as the modulus \(q\), and call the smaller \(r<q\); the primes cannot coincide because they divide integers differing by 2. Depending on which side has \(q\), write \(n+1=rv\) or \(n-1=rv\). In either case there is a fixed \(C=\pm2\) and residue \(a_1=a_0\pm1\bmod m\) such that
\[
 rv\equiv C\bmod q,\qquad rv\equiv a_1\bmod m,\qquad
 rv\in[A,A+X)
\]
where \(A>0\), \(A=O(X)\). Here \(v\) is initially an unrestricted positive integer. The two occurrences counted are the primality of \(q\) and \(r\) themselves, not of \(v\).

For a rectangle \(r\in J\subset[Y,\min(U,q))\), \(v\in K\) of length \(N_K=O(X/Y)=O(\sqrt X)\), count this hyperbola with its progression restrictions except the product interval. Because \(r>Y>B\) is coprime to \(m\), each residue \(r=a\bmod m\) fixes a unique \(v_0\equiv a_1a^{-1}\bmod m\). This works even when \(a_1\) is not a unit; we put no coprimality restriction on the cofactor \(v\). Write \(v=v_0+mt\) with \(t\) in an interval \(K_a\) of length \(N_K/m+O(1)\). As \(q\nmid m\),
\[
 t\equiv m^{-1}(C\overline r-v_0)\pmod q.
\]
Use the finite Fourier expansion of the interval multiplicity modulo \(q\). For the zero coefficient the contribution of primes in this residue class is
\[
 \frac{|K_a|}{q}\,\#\{r\in J\text{ prime}:r=a\bmod m\}.
\]
When summing this over all reduced \(a\bmod m\) it is
\[
 \frac{N_K}{mq}\,\#\{r\in J\text{ prime}\}
       +O(\#\{r\in J\text{ prime}\}/q).
\]
This is the central reason an unknown prime distribution modulo \(m\) does not enter the main term. The interval's \(O(1)\) endpoint error is per class, multiplied by the class count of primes and then summed; their total is the unconditioned count.

For a nonzero Fourier frequency \(h\), the prime exponential factor is of the type (2), with \(A=h m^{-1}C\ne0\bmod q\), times a constant unit phase depending on \(v_0\). The normalized sum of absolute nonzero Fourier coefficients of an interval modulo \(q\) is \(O(\log q)\) (split into full periods and one residual interval, or use geometric sums). Thus after summing at most \(m\) reduced classes, the rectangle count is
\[
 \frac{N_K}{mq}\,\#\{r\in J\text{ prime}\}
              +O(m q^{1-\theta}\log q+1).
 \tag{3}
\]
In particular this is a genuine count of *two simultaneously prime labels*, after fixing \(q\).

### Keeping the product interval and signed-coefficient precision

Partition \(r\) into multiplicative intervals of ratio \(1+\rho\), with \(\rho=X^{-\tau}\), \(\tau=1/2000\), truncating at \(q\). For an interval starting at \(R\), the possible \(v\)'s can be enclosed between the rectangular ranges
\[
 [A/R,(A+X)/((1+\rho)R))
 \ \subseteq\ \{v: rv\in[A,A+X)\text{ for a given }r\}
 \ \subseteq\
 [A/((1+\rho)R),(A+X)/R).
\]
For large \(X\) the inner interval is nonempty, since \(A=O(X)\) and \(\rho\to0\). The two lengths are \(X/r+O(\rho X/r)\), uniformly in the chosen \(r\) in the box. There are \(O(X^\tau\log X)\) boxes. Applying (3) to these inner/outer rectangles brackets the desired **nonnegative** count for this fixed progression. It yields, for fixed larger \(q\), main term
\[
 \frac{X}{mq}\sum_{\substack{r\in{\cal P}\\r<q}}\frac1r
\]
with additional absolute error \(O(\rho\,X/(mq)\sum_{r\in{\cal P},r<q}1/r + m X^\tau q^{1-\theta}q^{o(1)})\).

Now sum \(q\in{\cal P}\) and both side orientations. The main term is exactly \(X h_{2,{\cal P}}/m\), since
\(2\sum_{q>r}1/(qr)=h_{\cal P}^2-\sum_p1/p^2\).
Since the harmonic sum of the band is \(O(1)\), the overall progression-level absolute error is
\[
 O\left(X^{1-\tau}/m + m X^\tau U^{2-\theta+o(1)}\right).
 \tag{4}
\]
The power-sized mesh was chosen deliberately: a merely logarithmic relative mesh error could not safely be summed over all the **absolute** coefficients in the parent’s signed lower/envelope expansion. The error (4) can.

## 4. Integrate the genuine progression counts with the adaptive record weights

As established in [the parent](adaptive-late-readout.md), each signed record has a nonnegative upper polynomial and a vector lower polynomial in its forbidden residue indicators. Their model main terms enclose the full indicator's exact nonnegative CRT mass to relative \(1+O(H^{-2})\). For this new statistic multiply those pointwise upper/lower inequalities by the actual nonnegative \(I_-(n)I_+(n)\). Expand the resulting integer counts and apply (4) separately to each actual arithmetic progression.

The leading factor \(X h_{2,{\cal P}}/m\) is exactly the original CRT density \(1/m\) times \(X h_{2,{\cal P}}\). Consequently in the summed leading terms the signed polynomial model comparisons are unchanged (with the new factor). No multiplication of a signed lower polynomial by an unrelated signed approximation occurs.

The parent's absolute number of expanded terms and **also the maximum expanded modulus** are \(\le X^{2\kappa+C\lambda+o(1)}\): the low exposure, positive support product, mark range, and per-bin maximum chosen prime products each satisfy the same active-cost log estimates used to count classes. Choose its fixed constants sufficiently small that both these powers are at most \(X^{1/10000}\) for all sufficiently large \(X\). This can be done by first selecting the fixed bin-accuracy constants, then \(\lambda,\kappa\), and any additional horizon constant as in the earlier adaptive conductor proof. These stricter constants are part of the assertion here, not inferred from merely any constants suitable for the first moment.

Even ignoring the \(1/m\) in the first error of (4), the total absolute mesh error is \(O(X^{1-\tau+1/10000})\). The remaining total error exponent is at most
\[
 \frac{2}{10000}+\tau+
     (1/2+\sigma)(2-\theta)
 =0.995899<1 .
\]
Logarithmic factors are absorbed by the fixed slack. This proves the boxed formula with some fixed \(\eta_0>0\). Convex readout weights at a leaf cost no extra expansion because their sum is at most one and the progression error is uniform in the offset. No late prime is copied into a fresh digit or answered from an independent residue field; actual prime exponential sums were needed only after the true two-place congruence was imposed.

The wider band \(U\asymp X^{2/3}\) of the parent's *one-place* theorem is not covered: the \(U^{2-\theta}\) contribution in (4) would already be too large. It would require a genuinely stronger summation over the late moduli or a different switching argument. The present fixed exponent width is small but positive, and in particular contains all the balanced bands \(U=C\sqrt X L^A\) with fixed \(A\).

## 5. Same-parity false endpoints on the very same population

Take any fixed \(A>0\), and suppose the archived/readout center \(n\) satisfies the arithmetic condition
\[
 p(n)\ge \sqrt X/L^A,\qquad
 \lambda(n-1)\lambda(n+1)=+1 ,
\]
where \(p(n)\) is the least prime factor of \((n-1)(n+1)\) and \(\lambda\) counts parity with multiplicity. Each neighbor then has at most two prime factors, because \((\sqrt X/L^A)^3>C_0X+1\) for large \(X\). If this is not a true twin, equal signs imply **both** neighbors are semiprimes, allowing squares. Each semiprime has a largest prime factor between \(c_2\sqrt X\) and \(C_2\sqrt X L^A\) for some fixed constants depending on the readout interval. Choose \(Y\) slightly below the former and \(U\) slightly above the latter. Then this false readout contributes at least one to the genuine \(I_- I_+\) statistic, even if a side happens to carry two primes in the band.

The reciprocal mass of this band is \(h_{\cal P}\sim 2A H/L\) by the prime number theorem with its usual error, and the diagonal is negligible compared to \(h_{\cal P}^2\). Consequently on the **same cheap selected population** the total weight of same-parity false near-square readouts is at most
\[
  X\pi(E)\,(4A^2+o(1))\,H^2/L^2+O(X^{1-\eta_0}).
\]
A lower bound for the total above roughness-and-sign condition exceeding this explicit threshold would force true twin mass. This is a strict second-moment improvement over using only the first late incidence count of order \(H/L\). In the converse direction, the theorem gives a genuine unconditional lower bound of order \(X D_X H^2/L^2\) for the weighted *two* opposite-side late-prime arrivals themselves on an abundant cheap population (in this band \(D_X=X^{-o(1)}\)). When \(Y>\sqrt{\max(n+1)}\) these are literal simultaneous-hit probabilities, not just factorial moments.

The roughness-and-sign event itself is not assumed cheap, and no lower bound for it at the near-square threshold is asserted. The large-prime pair event just proved cannot replace it: the remaining cofactors may have many smaller primes, and two large positive places are compatible with two composite neighbors. In particular the opposite parity sign cannot be inferred from this joint incidence distribution.

## 6. Recent parity literature and why it does not fill the remaining lower bound

The [joint Dickman law for consecutive integers, theorem 1.1](https://mathcommunity.github.io/oai-math-revised/papers/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf#page=2) is a claim about ordinary unweighted fixed-exponent largest-factor densities for neighbors \(n,n+1\). It does not state the growing history weights, the shift-two lattice event, or conditional roughness near an exponent shrinking to one half used here. The independent result in §§2–4 avoids appealing to that extension.

[Hughes, *Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1, Theorem 3, Proposition 4 and Corollaries 10–11](https://arxiv.org/pdf/2612.15815) states a uniform comparison for a bounded multiplicative function at a fixed shift of actual primes versus a presieved Cramér model, with absolute logarithmically weighted error \(O(XL^{-1/2+\eta})\). Its Corollary 10 makes this useful for parity among squarefree rough shifts at a sub-half-power exponential sifting threshold (one may keep a fixed positive margin in the exponent). Its additive-function corollary also gives comparisons of local factor-count probabilities at that error scale. These are substantive results in their *own* populations, but the mass of a prime with a fixed-power rough neighbor is at most \(O(X/L)\) with one logarithmic weight. The displayed error is larger; in fact the paper's Proposition 4 supplies crossover examples showing that a uniform-in-all-multiplicative-functions prime comparison cannot simply be strengthened beyond the leading twin-scale error (it exhibits a lower error of order \(X\log L/L\) for the Cramér comparison). Moreover the arbitrary adaptive multi-center history mask here is not a fixed multiplicative function of the other neighbor. We do not use these preprints as a new parity-sensitive sieve input. Their Lean verification is stated under literature hypotheses, not as an independent check of the transcript extension.

The actual shifted-prime parity cancellation claimed by [Lü–Wang–Wu, arXiv:2610.20242v2](https://arxiv.org/abs/2610.20242v2) is likewise an unconditioned prime-density statement. Even if fully accepted, it supplies neither the near-square rough support lower bound nor the required two-form, adaptively normalized parity bias. Chen's prime-plus-almost-prime lower bound lands on a different support; the non-twin prime–semiprime members have opposite signs, not the same-sign class of §5. Thus none of these stated known inputs closes the explicit remaining inequality.

All new arguments in this note are paper deductions. The only prime-correlation input used to prove the paired late-moment statement is the classical published prime exponential-sum estimate (1), not a twin-prime conjecture, an unproved factorization-distribution heuristic, or an arithmetic-simulation estimate.
