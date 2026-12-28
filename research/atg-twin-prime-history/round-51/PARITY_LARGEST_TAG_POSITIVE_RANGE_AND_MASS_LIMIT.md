# R51: actual positive log-radius energy, a stronger power-radius largest-tag trim, and a mass-to-energy obstruction

Use the same full #011 shifted-prime carrier and R50 largest-prime decomposition. We establish two positive **actual** results and one ordinary-integer countercontrol identifying a limitation of the available numerical inputs. The countercontrol is explicitly not the true N-prime full-A population.

## 1. Actual positive weighted compact mass at a fixed log radius

Keep \(P=2u+1,N=P+2,L=\log x\), the original fixed class C modulo \(Q=6M\), \(a_x=A\Psi\), \(X_A=\sum a_x\), \(w=L^{A_w}\) and the true R46 measure
\[
 dT=a_x1_C1_{N\,\mathrm{prime}}1_{P^-(P)>w}.
\]
Write \(B_*=X_A S_Q K_Q(w)/(\varphi(Q)L)\), \(\mathcal S=X_A/(\varphi(Q)L^2)\). Fix \(C>A_w\), and in this section use the original optimal high-only Selberg coefficients at the **logarithmic** radius \(r=L^C\), not R50's fixed-power R. Write \(U_r=S_r^2\).

By R45 true summed log-pin law, for \(D\le r^2\) supported on distinct primes >w,
\[
 \sum_D\left|\sum_{D\mid P}dT-B_*g(D)\right|=o(B_*),\qquad g(p)=1/(p-2).
\]
Since \(\omega(D)\le2C/A_w\), the lcm coefficients of \(U_r\) obey a fixed bound \(|\ell_D^{(r)}|\le3^{2C/A_w}\). Thus the actual square mean is its independent g mean on high bad indicators, times \(B_*\), plus \(o(B_*)\). This independent mean is bounded below by the probability that every prime \(w<p\le r\) misses: on that pattern \(S_r=1\), and the probability is \(\asymp_{A_w,C}\log w/\log r>0\). Hence
\[
                       \sum dT\,U_r\gg_{A_w,C} B_* .
\]
There is also the genuine actual bound
\[
                       \sum dT\,U_r^2\ll_{A_w,C} B_* .
\]
Expand four divisor factors and take absolute values: each lcm \(D\le r^4\) has multiplicity at most \(15^{\omega(D)}\); the true R45 positive pin upper is \(O(B_*g(D))\) and the total harmonic coefficient sum is bounded by the fixed-range Euler product \(\prod_{w<p\le r^4}(1+15g(p))=O_{A_w,C}(1)\). Both claims are on the same full actual N-prime population.

R45's unweighted largest-prime proof bounds the union of \(P^+(P)\le x^\alpha\) and \(P^+(P)>x^{1-\epsilon}\) by \(O((\alpha+\epsilon+o(1))B_*)\) for small fixed \(\alpha,\epsilon\); the near-size sector includes prime P. By Cauchy, the omitted square mass at radius r is \(O_{A_w,C}(\sqrt{\alpha+\epsilon+o(1)}B_*)\). Taking the compact cutoffs sufficiently small after C proves
\[
 \boxed{\sum dT\,U_r(P)1_{x^\alpha<P^+(P)\le x^{1-\epsilon}}
                         \gg_{A_w,C} B_* .}                      \tag{1}
\]
This is an actual positive weighted compact-largest-tag mass, not merely an unweighted positive label distribution. But its radius is \(r=L^C\). Here \(B_*K_{\rm hi}(r)\asymp_{A_w,C}B_*\gg\mathcal S\), and the true log-pin L1 error is only \(o(B_*)\). It is not a lower at the fixed-power Selberg square in R50, nor a prime-scale comparison.

## 2. Power-radius strengthening: raise the smallest surviving largest tag well above R

Return to the original fixed-power radius \(R=x^b\), with b sufficiently small, and both true and model measures \(dT,dM\) as in R50. Fix an integer j≥2. For \(b\le\beta\) both sufficiently small and fixed, put
\[
 Z_\beta(P)=\#\{p:w<p\le x^\beta,\ p\mid P,\ p\ \mathrm{prime}\}.
\]
The same conditional-square proof that gave R50 (1) now gives the mixed pin bound
\[
 \boxed{\limsup_{x\to\infty}\frac1{\mathcal S}
     \sum d i\,U_R(P){Z_\beta(P)\choose j}
             \ll_j \frac{(1+\log(\beta/b))^j}{b},\quad i=T,M.}              \tag{2}
\]
The implicit constant is uniform with \(0<b\le\beta\le\beta_0(j)\), after the original geometry/class/cutoffs are fixed. To check this, let \(D\) be an actual j-pin product, and split its primes into those ≤R and those >R. The latter are absent from the square, so forcing them does not change the ordinary diagonal calculation; their actual progression pins must still be paid. If a smallest forced prime \(q_1\le R\) exists, R48's forced-hit energy is \(O_j((1+\log q_1)/(\log R)^2)\) (R48 eq. (1) with the forced primes ≤R). If none exists the ordinary energy remains exactly \(1/G(R)\ll1/\log R\). Divide the corresponding upper by \(K_Q(w)\) for the low conditioning and multiply by the actual base pin factor \(B_*/D\). This is legitimate under the R48 positive conditional-slot upper: high old-test roots remain disjoint at all the forced primes, including those above R, and their reduced actual progression is fixed. The total raw level is at most \(x^{j\beta+2b}\) times the fixed old block-polynomial level. Fix \(\beta_0(j)\) small enough to pay also the count of all D and the strict original rounding margin; all smaller b,β then use the same old polynomials, local domination constants and harmonic slot bounds. No power-level actual equality is used.

For the first case the summed prime reciprocal-log weight is
\[
 \sum_{\substack{w<q_1<\cdots<q_j\le x^\beta\\q_1\le R}}
                  \frac{1+\log q_1}{q_1\cdots q_j}
 \ll_j bL(1+\log(\beta/b))^{j-1}.
\]
This follows by splitting \(\log q_1\) into dyadic-log intervals relative to \(bL\); the other primes have harmonic sum \(O(1+v+\log(\beta/b))\) on block v. The geometric decay in v is summable as in R50. For the second case the harmonic j-prime sum is \(O_j((1+\log(\beta/b))^j)\) by Mertens. The two factors preceding these sums are respectively \(O_j(\mathcal S/(b^2L))\) and \(O(\mathcal S/b)\), because \(B_*/K_Q(w)=S_Q L\mathcal S\). This proves (2) with the dependence on b retained.

Insert \(J_\delta(P)=1_{P^-(P)>x^\delta}\) for fixed \(0<\delta<b\); its omission costs \(O_b(\delta+o(1))\mathcal S\) by R48. Repeated factors on the gate cost \(o_\delta(\mathcal S)\) as in R50. On a remaining squarefree P with \(P^+(P)\le x^\beta\), \(Z_\beta(P)\ge1/(2\beta)\) for large x. For \(\beta\le1/(4j)\) its binomial factor is \(\gg_j\beta^{-j}\). Consequently
\[
 \boxed{\limsup_{x\to\infty}\frac1{\mathcal S}
    \sum d i\,J_\delta U_R(P)1_{P^+(P)\le x^\beta}
       \ll_j \frac{\beta^j}{b}(1+\log(\beta/b))^j.}                         \tag{3}
\]
Taking \(\beta=b^\gamma\), \(1/j<\gamma<1\), sends the bound to zero as the subsequently chosen fixed b decreases, since it is \(O_j(b^{\gamma j-1}(1+|\log b|)^j)\). In particular j=3 permits \(\beta=\sqrt b\). The other omissions in R50 (small J-hit and near-size composite) are still made after b is fixed. Therefore the R50 maximal tag comparison can be restricted to
\[
                            x^{b^\gamma}<q\le x^{1-\epsilon}.
\]
The square is the unchanged radius \(x^b\), so \(U_R(P)=U_R(P/q)\) remains exact, and the R50 model law restricts to this subband without change. This is a genuine additional actual upper deletion, not a lower bound for the remaining true signed comparator. Its positive exponent ratio \(\beta/b=b^{\gamma-1}\) can be as large as desired in the fixed parameter choices.

## 3. An ordinary-integer control: even hard compact mass at \(\mathcal S\) need not force power-square energy

Here we show why neither (1) nor an improved *unweighted* hard compact lower alone suffices under the available numerical upper and log-marginal information. The control consists of actual integers \(P\asymp x\), their literal true prime factors, and explicit positive weights of total mass \(B_*\). It has the fixed class, both P and P+2 logrough, ordinary pointwise pin and hard-companion estimates at the stated scales, all fixed-polylog joint marginals, and positive hard compact mass of order \(\mathcal S\). Its power-radius square energy is nevertheless \(o(\mathcal S)\). Crucially it is **not** the true N-prime carrier: we may even require P+2 composite throughout. This is a counterexample only to a deduction from these numerical statistics, not to any true-prime theorem.

Fix sufficiently small b>0, \(A_w>6\), \(w=L^{A_w}\); let \(Y=e^{\sqrt L}\) and \(Z=e^{L^{3/5}}\). Define two branches of a probability distribution on actual P as follows. All primes in the construction avoid Q.

* In the first branch independently choose each prime \(w<p\le Y\) with probability \(g(p)\), forming its squarefree product d. Condition on \(d\le x^{b/20}\). Independently select one prime \(p_0\in[Z,Z^2]\) with reciprocal-prime probability (each probability proportional to \(1/p_0\)).
* In the second branch set \(d=p_0=1\). It has probability \(\pi=\mathcal S/B_*\asymp\log w/L\), so the first branch has probability \(1-\pi\) for large x.
* In both branches independently select one actual prime in each of the following distinct bands, with probabilities proportional to reciprocals:
\[
   p_1\in[x^{b/10},x^{b/8}],\quad
   p_2\in[x^{b/5},x^{b/4}],\quad
   t\in[x^{1/5},x^{1/4}].
\]
The reciprocal mass of each band tends to a positive constant by Mertens, independent of x and (for the first two bands) of b. For sufficiently large x all these primes and bands are disjoint from the d,p0 bands, with t>R.
* Set \(a=d p_0p_1p_2 t\). Choose a true prime q uniformly from \([x/a,2x/a]\) subject to \(aq\) being in the fixed P class \(C-2\) mod Q, \(P^-(aq+2)>w\), and \(aq+2\) composite. Set \(P=aq\). Here \(x^{1/5}\le a\le x^{1/4+b/2}\) for large x. Thus q is in a fixed compact exponent band, e.g. \([x^{0.7},x^{0.81}]\), and is the unique largest prime.

The last choice is well-defined uniformly in the other true integer labels. Indeed \(q\) lies in a reduced class modulo fixed Q and has interval length \(\asymp x/a\ge x^{0.7}\). At each free prime ≤w the test \(aq+2\ne0\) excludes one reduced residue, since all factors of a exceed w. Ordinary PNT in polylogarithmic progressions with a dimension-one fundamental-lemma polynomial of support \(w^{O(1)}\) gives at least \(c_Q x/(a L\log w)\) q satisfying the first two requirements. The prime-power moduli here have fixed log exponent, so arbitrary fixed-log Siegel–Walfisz errors summed over the polynomial support are negligible relative to the lower; the reduced residues may vary with a. The two-dimensional upper sieve for both q and \(aq+2\) prime gives \(O_Q(x/(aL^2))\): use a sufficiently small fixed power of the true q interval as sieve cutoff, with distinct roots outside 2 and the divisors of aQ. The local correction \(\prod_{p\mid a}(1+C/p)\) is bounded uniformly, since \(P^-(a)>w\), \(\log a\ll L\) and \(\sum_{p\mid a}1/p\ll L/(w\log w)=o(1)\). Thus excluding true prime \(aq+2\) costs only \(O(\log w/L)\) of the first lower bound. This uses no unknown prime-pair lower theorem.

Assign weight \(B_*\) times each resulting probability to P. Every P is squarefree and has a unique decomposition into the disjoint bands (including its largest prime q); P and P+2 are logrough, in the stated class. The pointwise weights are bounded by a fixed power of L. To see this, the probability of the selected low d is \(O(1/d)\) after the truncation: the Bernoulli density is bounded by \(g(d)\) and \(\prod_{p\mid d}(1+O(1/p))=O(1)\) in the given size range. The conditional truncation probability tends to one as verified below. Each one-prime band gives \(O(1/p)\). The final prime q has conditional probability \(O(a L\log w/x)\) by the uniform lower just proved. Hence the probability of any P is \(O(L\log w/x)\). Multiplication by \(B_*\), with the original \(X_A\) of at most \(x\) times a fixed log power, gives the desired weight bound.

**Fixed-log marginals and positive pin bounds.** Set \(\sigma=1/\log Y\). For the untruncated Bernoulli d,
\[
  {\mathbb E}d^\sigma
       =\prod_{w<p\le Y}(1+g(p)(p^\sigma-1))\ll1 .
\]
Indeed \(p^\sigma-1\ll \sigma\log p\) on the range and \(\sum_{p\le Y}\log p/p\ll\log Y\). Rankin gives \({\mathbb P}(d>x^{b/20})\ll e^{-c_b\sqrt L}\). For any squarefree \(D\le L^C\) supported above w with C fixed, conditioning on \(D\mid d\) introduces only the factor \(D^\sigma=1+o(1)\) in the same bound. Thus its conditioned marginal after truncation is \(g(D)(1+O(e^{-c_b\sqrt L}))\), uniformly in that logarithmic family. All its primes are ≤Y and none in the other bands for large x. The second branch contributes zero for D>1 and has probability \(\pi=o(1)\). Since \(\sum_{D\le L^C,P^-(D)>w}g(D)=O_C(1)\), the control's summed absolute deviations from \(B_*g(D)\) are \(o_C(B_*)\), exactly the R45 type of log-pin law.

For every squarefree \(D\le x^{a_0}\) with fixed \(a_0<0.7\), no such divisor contains the largest q. Its low-d part has marginal at most \(2g(D_{\rm low})\) by the conditioning bound; each of the other independent one-prime band factors has probability at most \(C/p\), and a request for two factors from the same one-prime band is impossible. A factor from none of the bands is also impossible. This proves the uniform \(O(B_*g(D))\) pin upper. Prime power pins of higher exponent have zero mass. All rows have the compact largest q band above, so the R45 positive unweighted compact label mass is present, and neither the near-size nor small-largest-factor sectors occurs for sufficiently small fixed thresholds.

**Hard compact mass and true-scale positive envelopes.** For any fixed \(0<\delta<b/10\), the first branch fails \(J_\delta\) because \(p_0<x^\delta\) for large x; the second branch passes it. Hence the control has exactly \(\pi B_*=\mathcal S\) hard compact unweighted mass at the desired scale, and every hard row has precisely four distinct prime factors. Its hard small-product pin bound is \(O(\mathcal S/D)\) by the preceding independent band estimates. The fixed hard q-label bound \(O(\mathcal S/q)\) also holds for the largest q, not just for p1,p2,t: fix p1,p2 and a possible largest q. Then the actual admissible t must belong to the constant-ratio interval \([x/(p_1p_2q),2x/(p_1p_2q)]\) intersected with its true band, and pass the true logrough test on \(p_1p_2qt+2\). In that free t interval an elementary upper sieve for t prime and this actual affine form w-rough bounds the t reciprocal sum by \(O(1/(L\log w))\). The two free roots are distinct at each p≤w outside Q because \(p_1p_2q\) has no factor ≤w. The cutoff for t primality is a small fixed power less than its minimum height, and rounding is power-small. The q-probability conditional on a is \(O(L\log w/q)\) by the earlier selection bound and the physical interval. Multiplying cancels both log factors. Average over the genuine p1,p2 selections to obtain a probability \(O(1/q)\) on the hard branch, hence its weighted bound \(O(\mathcal S/q)\). For smaller tags p1,p2,t this follows directly from their reciprocal selection laws. For each physical row P the reversed cofactor below half-height is the one left by its unique largest prime q; a fixed cofactor can of course support many such q. Summing its conditional q probabilities to one, the hard cofactor \(a=p_1p_2t\) has probability \(O(1/a)\), giving \(O(\mathcal S/a)\). The other hard positive upper estimates used for small-hit and forced square moments are also consistent with the construction, since its square is uniformly tiny as shown next. For the R47 high-count upper, no hard row has count ≥5.

**Vanishing power-radius square.** Every row has low prime product \(d p_0p_1p_2\) (with the specified 1 conventions) of height at most \(x^{0.48b}\) for sufficiently large x at each fixed b. All these primes are ≤R. Its other prime factors t,q exceed R and do not enter the square. The low product has at least two distinct prime factors in both branches. By the uniform ordinary coefficient expansion R46 (3), valid for products below \(x^{\epsilon_0}\) for any fixed \(\epsilon_0<b/2\) (take \(0.49b\)), and R46's exact Möbius cancellation (4),
\[
     S_R(P)= S_R(d p_0p_1p_2)=O(x^{-c_b+o(1)})
\]
uniformly. This is a deterministic cancellation of the constant and additive-prime terms in the optimal coefficients, not a statistical approximation. Thus for this positive weighted all-integer cohort
\[
                     \sum_P \mathrm{weight}(P) U_R(P)=o(\mathcal S).
\]
In particular its hard compact largest-q square energy vanishes at prime scale despite the positive unweighted hard mass of exactly \(\mathcal S\), the entire fixed-log joint law and the natural hard q/cofactor envelopes. Its log-radius lower of the type (1) is also consistent with its true fixed-log pin law. A pointwise or integrated comparison between the logarithmic and fixed-power Selberg energies cannot follow from those statistics alone.

This control does not reproduce the decisive N-prime condition or the actual A(u); it uses composite N by design and is no objection to a possible theorem exploiting their joint structure. It clarifies one precise missing analytic input: it must distinguish the actual relative square energy under N primality from arithmetic populations with the same log marginals, positive fixed-scale hard compact counts and upper envelopes. Merely transferring (1), or even proving a hard unweighted compact lower of order \(\mathcal S\), is insufficient to infer the desired fixed-power positive square mass.

**Status.** (1) is a true full-A positive weighted result at logarithmic radius. (2),(3) enlarge the R50 genuine fixed-power trim. The final control is a rigorous ordinary-integer limitation on deductions from numerical upper/marginal/positive-count inputs, not any statement of failure on the actual prime population. The fixed-power true full-square lower and compact signed comparison, and therefore twin infinitude, remain unproved.
