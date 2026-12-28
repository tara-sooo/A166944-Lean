# R48 supplement: actual fixed factorial moments of small tags in the same Selberg square

This strengthens the one-prime forced diagonal and the small-hit deletion in sieve R46 / `selberg-square-finite-phase-prime-atom.md` to simultaneous real prime pins. It gives a positive upper on the original true/model populations for every fixed factorial moment of the number of small tags after square weighting; unlike an unweighted roughness argument, the upper is O(delta) at the prime-atom scale with no growing harmonic-log factor. It is not a signed equality for these moments and does not prove a twin atom.

Use the exact R46 compact-log-tag notation: true dT on N=2u+3 prime and P=N−2 w-rough, model dM with N w-rough and its normalizer \(1/(L V(w))\), same original A, fixed class, unchanged Selberg square \(U_R(P)\) with R=x^b (fixed small b). The natural square scale is \(\mathcal S_x=X_A/(\varphi(Q)L^2)\asymp_b B_*K_\mathrm{hi}\). All pin primes below exceed w, and avoid Q. Write \(g(q)=1/(q-2)\), \(h(q)=g(q)/(1-g(q))=1/(q-3)\), \(G(R)=\sum_{r\le R}h(r)\) over squarefree allowed indices, and keep the original optimal full coefficients rho of R30 used before the low w condition. Thus their full ordinary independent Bernoulli diagonal coordinates are
\[
                      Y_r=\sum_{e:r\mid e}\rho_e g(e)=\mu(r)h(r)/G(R)\quad(r\le R),
\]
and zero otherwise. The independent energy is \(\sum_r |Y_r|^2/h(r)\).

## 1. Simultaneously forced bad prime labels

Let D be a squarefree product of j distinct actual primes w<q≤R, with j≥1 fixed. In the ordinary independent model force all its bad indicators to be one. In the remaining prime space the polynomial coefficients are \(\widetilde\rho_e=\sum_{f\mid D}\rho_{ef}\) for e coprime to D, where out-of-radius terms are zero. For r coprime to D the new diagonal is exactly
\[
      Y'_r=\sum_{f\mid D}\frac{Y_{rf}}{h(f)}
          =\frac{\mu(r)h(r)}{G(R)}\sum_{f\mid D,\ rf\le R}\mu(f).
\]
Indeed expand the first sum in original coefficients; the multiplier of a term on index e' is \(\sum_{f\mid(D,e')}1/h(f)=1/g((D,e'))\), precisely canceling its forced-prime g factors. The exact conditional energy is therefore
\[
 \mathbb E_g[U_\mathrm{full}\mid D\mathrm{\ bad}]
 =G(R)^{-2}\sum_{\substack{r\le R\\(r,D)=1}} h(r)
                    \left|\sum_{f\mid D,\ f\le R/r}\mu(f)\right|^2 .           \tag{1}
\]
For j=1 this is the previous single-prime cancellation. For general j choose the smallest forced prime q0=P^-(D), and pair the divisors f into pairs e,eq0, with e|D/q0. The inner sum becomes the signed sum of at most \(2^{j-1}\) interval indicators \(\mathbf1_{R/(eq_0)<r\le R/e}\). By Cauchy its square is at most \(2^{j-1}\) times their sum. In each interval the ordinary harmonic weight is \(O(1+\log q_0)\), uniformly in e,R, from \(G(v)=c_Q\log v+O(1)\) (including v<1 by zero convention). Note that this remains valid if D itself exceeds R; no all-subsets-in-radius assumption has been made. Hence
\[
         \mathbb E_g[U_\mathrm{full}\mid D\mathrm{\ bad}]
                   \ll \frac{4^{j-1}(1+\log q_0)}{(\log R)^2}.                   \tag{2}
\]
The suppression comes from the smallest forced actual prime, even in the presence of the other j−1 forced labels. We do not assert their suppressions multiply. Conditioning in addition on all bad indicators ≤w being zero divides the upper (2) by their independent probability K_Q(w); this is legitimate by positivity, and the conditioned square is exactly the original high-only U_R. This is different from treating the square's signed coefficient sum termwise.

## 2. Genuine positive simultaneous pin bound

Choose the same sufficiently small fixed D pin budget a_0>0 as R45 (decreasing it and b if necessary for the combined positive rounding budget). For each such real squarefree D≤x^a_0 the full carrier and its two existing measures satisfy
\[
 \boxed{\sum_u d i(u)U_R(P)\mathbf1_{D\mid P}\ll_b
       \frac{4^{j-1}}D\frac{1+\log q_0}{\log R}\mathcal S_x,\qquad i=T,M.}      \tag{3}
\]
This is proved in the actual progression, just as sieve R46 §1 with one pin. Fix every ordinary/group slot except the designated true highest-band prime r; P=2V_0r+1, N=P+2, and the complete D pin with class fixes one reduced r progression of modulus Q'D. Its length has the same fixed positive-power margin. At every pin prime both the old slot and N bad tests already pass. Otherwise the two old bad roots are disjoint from the new P-bad root; at primes dividing V_0 the latter is impossible. Conditional on every high-P-bad pattern the ordinary upper block majorant of the old tests has expectation at most fixed constant times exact old survival, with fixed block density and harmonic bounds. Thus, exactly as in R45/R46 conditional-square argument, the remaining independent high-P-bad measure under the old survival is dominated by a constant times the chosen g-model. In the true case the two old roots give g away from V_0; in the model N only has its w-rough condition and the high density is 1/(q−1), whose likelihood at a hit is ≤ that for g and at a miss differs by a factor 1+O(q^-2). The impossible hits at V_0 cost 1+o(1). Forced labels D within the square are fixed to be bad, not dropped from the square. The upper (2), additionally conditioned on the low w event as above, therefore controls the full conditional high square. The expansion of the old block majorant times the square costs only the same old positive lattice rounding with additional lcm support bounded by R², even with these real D pins: total modulus is at most Q'D times the old block level times R², within the fixed margin; overlapping pins merely prescribe their root, and the coefficient multiplicities are bounded by fixed divisor moments. The pin correction \(\prod_{q\mid D}(1+C/q)\) is uniformly bounded by the reciprocal estimate for P^-(D)>w and D≤x^a_0. Summing the exact remaining harmonic slot weights and their genuine class factor gives the R46 base B_*/D, times the independent energy (2) divided by K_Q(w). Converting \(B_* /(K_Q(w)\log R)\asymp_b\mathcal S_x\) proves (3). This extension uses no joint high-pin distribution of true primes.

## 3. Fixed factorial moments of the genuine small tags

Let \(Z_\delta(P)=\#\{q:w<q\le x^\delta,\ q\mid P,\ q\text{ prime}\}\), the number of distinct small tags. Fix j≥1 and choose any sufficiently small fixed \(0<\delta<\min(b,a_0/j)\). Each unordered j-subset of those actual primes is now an allowable squarefree D≤x^a_0 in (3). Summing (3) gives
\[
 \begin{split}
 \sum_u d i(u)U_R(P){Z_\delta(P)\choose j}
 &\ll_b \frac{4^{j-1}\mathcal S_x}{\log R}\sum_{w<q_1<\cdots<q_j\le x^\delta}
                        \frac{1+\log q_1}{q_1\cdots q_j} .
 \end{split}
\]
The harmonic sum is O_j(delta L), not O(delta L (log L)^{j−1}). To verify it, partition the log-height of the smallest q1 into blocks \(\delta L/2^{v+1}<\log q_1\le\delta L/2^v\), v≥0, stopping at the lower limit w. On that block ordinary primes satisfy \(\sum(1+\log q_1)/q_1\ll\delta L/2^v\) (the last block at w is still at diverging log-height). Given q1, the sum over the remaining j−1 distinct primes is at most \([C+(v+1)\log2]^{j-1}/(j-1)!\), by Mertens on the logarithmic ratio and the unordered tuple bound. Summing v gives a finite constant depending only on j times delta L. Thus
\[
           \boxed{\sum_u d i(u)U_R(P){Z_\delta(P)\choose j}
                        \ll_{b,j}\delta\mathcal S_x,\qquad i=T,M.}               \tag{4}
\]
The constants may be fixed before the subsequently chosen small delta; x goes to infinity for each fixed delta,j. The restriction j delta<a_0 is a genuine level restriction on the whole pin product. For j=1 this recovers the union small-hit deletion used in the other R48 supplement. For each fixed j it also controls the small-tag factorial multiplier without assuming that the square-weighted number of low tags is bounded; an unweighted total-row upper alone did not give this estimate. The result pays any fixed polynomial of this distinct-small-tag count with zero constant term at O_{b,degree}(delta) prime-atom scale, by the Newton finite expansion in binomial coefficients. It does not assert a uniform infinite-order exponential moment, or a result for j growing with x. Counting actual repeated powers is not needed for these distinct-tag moments; the bounded phase/rough comparisons elsewhere delete or charge repeated powers separately.

This conditional calculation and actual upper extension retain the physical signed square. They do not yield the missing RHS equality or near-exact coefficient on true prime rows. The bounded-phase comparator in the other R48 supplement requires only the j=1 deletion, but (4) is available for future fixed-order factorial/log-tag tests on the same energy scale.
