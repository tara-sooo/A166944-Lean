# R91: a genuinely new moving-mark parity carrier, its harmonic and Type I law, and the graph precision budget

The fixed-mark ideal lower from R90's complement limits its present unlabelled contraction to log-log-square accuracy at polynomial physical height. We now examine a **separate** carrier with a slowly growing physical mark count ell. The original ell=1 carrier is not modified or replaced in earlier results. The new carrier has the same genuine ordinary prime bands and slots, but an increasingly strong group mark weight. Its pointwise weights can be very large subpowers; it is therefore essential to prove its actual harmonic normalization, parity supply and distribution rather than merely boosting the formal probe exponent.

Under the same external Dirichlet GRH and original source inputs used in R86--R90, we prove that its harmonic carrier remains comparable to the original scale, the actual Type I remainder survives, and the R90 moving-auxiliary argument remains valid with a further moving physical ell. With sufficiently small fixed positive exponents beta<omega, this gives a new actual full-profile shifted bound \(\exp(-b\ell H^2)\) and its Type II masked extension, with \(\ell=\lceil L^\beta\rceil\) and \(H=\log L=\log\log x\). The independent moving-carrier extraction check supplies the remaining sieve-polynomial error budgeting; the joint final positive claim is conditional on that check and the new moving-mark graph audit. No positive-power roughness, true opposite prime or twin infinitude is asserted.

Primary source: OpenAI/math fixed 0364b3e06d1c3b91010358658966a9ae79491f15, #011 Prime Predecessors with an Even Number of Prime Factors, build/sections/04-weights.tex, 05-type-ii.tex, 06-congruences.tex, 07-extraction.tex; companion 02-transference.tex and 03-ideal-kernels.tex. The exact old harmonic/slot and parity definitions are retained, changing only the prescribed group mark count. R86/R87 quantitative moving proof and R90 patternwise dirty bound are used with their variable dependences rechecked below. Independent GRH is an external analytic input, not a new proof thereof.

## 1. New actual carrier and its exact harmonic law

Put \(L=\log x,\ H=\log L\). Keep the original #011 group geometry
\[
 (a,b,c_g,d_g)=(1/10,1/5,3/10,2/5)
\]
(or the same separated fixed bounds), the same ordinary bands Q_j, the same fixed even r_0 ordered slots per band, and their original coefficient \(a(v)=\prod_{j,p}1/e_p!\), with each ordinary band exponent sum r_0. Let \(\ell=\lceil L^\beta\rceil\), for a sufficiently small fixed positive beta to be specified. Choose the same fixed q=q_0=1/2. Define the **new** weight
\[
 W_\ell(u)=\prod_g \frac{q^{\omega_g(u)-\ell}
                                  (\omega_g(u))_\ell}{V_g^\ell},
 \quad V_g=\sum_{p\in\mathcal P_g}1/p,
\]
with value zero if a group has fewer than ell distinct prime divisors. The new candidate is
\[
 A_\ell(u)=W_\ell(u)a(u_*)\frac{1-\mathcal E(u)}2,\qquad
 \mathcal E(u)=(-1)^{\sum_{p\in\mathcal P}v_p(u)},\qquad
 X_\ell=\sum_u A_\ell(u)\Psi(u/x).
\]
The ordinary and marked group primes are disjoint, all >=L^20. The ordinary slot multiplicity is even, so the original parity relation \(A_\ell(u)>0\Longrightarrow\Omega(2u)\) even is exact for every ell, as before. Nothing changes the causal actual prime-predecessor objective.

The original ordinary harmonic factor
\[
                   H_Q=\prod_j V_{Q,j}^{r_0}/r_0!
\]
is unchanged and \(L^{-C}\le H_Q\le L^C\). For the group factor set
\(Z_g(q)=\prod_{p\in\mathcal P_g}(1+q/(p-1))\). Direct differentiation gives the exact new harmonic mass
\[
 H_{\ell,g}=\sum_{r\text{ supported on }g}W_{\ell,g}(r)/r
       =Z_g^{(\ell)}(q)/V_g^\ell
       =Z_g(q)\frac{\ell! e_\ell((w_p)_p)}{V_g^\ell},
 \qquad w_p=(p-1+q)^{-1}.                                    \tag{1}
\]
This is a weighted sum over ordered **distinct** marked primes, not an independent choice with repeats. If \(S_g=\sum_p w_p\), then \(S_g/V_g=1+O(e^{-L^a})\) uniformly, since \(V_g\) is bounded away from zero. Also the largest normalized atom \(w_p/S_g\ll e^{-L^a}\). Therefore
\[
   \ell! e_\ell((w_p)_p)=S_g^\ell
                  \Pr(\ell \text{ independent } w_p/S_g
                               \text{ draws are distinct})
    =V_g^\ell(1+O(\ell^2 e^{-L^a})).
\]
The collision union bound is uniform for the moving polynomial ell. Multiply over \(O(H)\) groups:
\[
             H_{P,\ell}=\prod_gH_{\ell,g}
                     =(1+o(1))\prod_g Z_g(q)=L^{O(1)},\qquad
             H_{P,\ell}\ge (1-o(1))\prod_gZ_g(q).             \tag{2}
\]
The original marked harmonic factor is thus not exponentially diluted despite the moving marked count. This exact normalization, and not the pointwise maximum of W_\ell, is important for the positive extraction. The pointwise weight does grow: maximizing \(q^{z-\ell}(z)_\ell\) for z>=ell gives \((C\ell)^\ell\) per group, so for fixed original geometry
\[
               0\le A_\ell(u)\le
                \exp(O(\ell\log(\ell+1)H)).                  \tag{3}
\]
This is subpower in x although it need not be a fixed logarithmic power.

There is a precise harmonic probability law behind (1). In each group choose its ordered distinct mark tuple with reciprocal product weight \(\prod_{p\in M_g}w_p\) (normalized as above). Conditional on it, every other group prime occurs independently with probability \(q/(p-1+q)\). Each occurring prime, marked or unmarked, has the exact independent geometric exponent law proportional to \(p^{-e}\), \(e\ge1\). These assertions follow by expanding (1): marked primes carry harmonic mass \(1/(p-1)\), each unmarked prime has occurrence weight \(q/(p-1)\), and multiplication gives \(Z_g(q)\prod_{p\in M_g}w_p\); repeated prime exponents are integrated separately. This is the same original falling-factorial mark ensemble with ell moved, not a new Poisson assumption.

Conditional on any marked tuple, the number of expected unmarked occurrences is bounded below by a positive fixed constant, because
\(\sum_{p\notin M_g}q/(p-1+q)\gg1\) and \(\ell e^{-L^a}=o(1)\).
The parity expectation of an occurring prime's exponent is \(-(p-1)/(p+1)\). Thus the parity expectation of the whole group's multiplicity, after conditioning on the mark tuple, has absolute value at most the product over unmarked primes of
\[
                1-\frac{q}{p-1+q}\frac{2p}{p+1}
                    \le 1 ,
\]
which is \(\le1-c\) for a fixed c>0 by the preceding positive reciprocal mass. Both even and odd probabilities in each group are uniformly bounded below. In particular the whole R harmonic group product has \(\Pr(\mathcal E(R)=-1)\ge c'\) uniformly in ell. This is an exact actual parity calculation, not merely random independent signs on the row.

## 2. Genuine target-height mass and squarefreeness

For a fixed positive sigma, the old group-tail exponential is still available. Insert \(R^{L^{-d_g}}\) into its harmonic sum. The tilted group derivative (1) now uses
\(w_{p,\mathrm{tilt}}=(p^{1-L^{-d_g}}-1+q)^{-1}\).
Since \(p^{L^{-d_g}}\le e\), its sum is \(O(V_g)\) and the tilted Euler product is bounded above by a fixed constant. Use the upper \(\ell!e_\ell\le S^\ell\) without requiring distinct-probability asymptotics at the tilt. The product over the O(H) groups is \(\le\exp(O(\ell H))\). Consequently
\[
       \sum_{\substack{r>x^\sigma\\r_*=1}}W_\ell(r)/r
          \le \exp(-\sigma L^{1-d_g}+O(\ell H)).              \tag{4}
\]
Since beta is small, this is the same strong group-height exclusion needed in the original allocation (also after its exp(O(sqrt L)) rough-divisor count).

Under the actual independent harmonic draws of the ordinary Q slots and the above group law, the exact identity
\[
      X_\ell= H_Q H_{P,\ell}
          \mathbb E[V R\,\Psi(VR/x){\bf1}_{\mathcal E(R)=-1}]
\]
holds. Leave one original ordered prime in Q_0 free just as in #011. The upper bound is \(O(xH_QH_{P,\ell}/L)\) because a fixed-length log interval in that polynomial-height prime band has reciprocal mass \(O(1/L)\), whatever the other values. For the lower, restrict the same finitely many initial ordinary slots to fixed midpoint neighborhoods; their product probability is bounded below. The unconstrained remaining ordinary log mass is within the same fixed small fraction of the Q_0 free-slot width. Condition independently on the group parity odd and \(\log R\le\Delta/12\) where the original available width \(\Delta\asymp L\); this event has uniformly positive probability by parity and (4). The original free-slot interval for \(\Psi\) is then strictly inside Q_0 with length bounded below by a positive constant, so its actual prime harmonic contribution is \(\gg1/L\). No re-centering of the ordinary bands is needed: the moving group log mass remains \(o(L)\) with high probability. Consequently
\[
                         X_\ell\asymp xH_QH_{P,\ell}/L
                                       \gg xL^{-C_A},         \tag{5}
\]
with fixed implied constants for this moving schedule.

The squarefree loss is also harmless. The original ordinary slot-pair repeat probability is \(O(HL^{-20})\), unchanged. Conditional on the marked tuple and occurrences in a group, a present prime has probability \(1/p\le e^{-L^a}\) of exponent at least two. The expected number of present group primes is \(O((\ell+1)H)\): ell marks per group and bounded unmarked expectation. Thus the true harmonic probability of a group square is \(O((\ell+1)H e^{-L^a})\). Dropping parity and size localization and using (5) bounds the actual nonsquarefree mass by
\[
        O\bigl(X_\ell L( H L^{-20}
                       +(\ell+1)H e^{-L^a})\bigr).             \tag{6}
\]
This is negligible at the eventual rough-neighbor scale \(X_\ell/(L^{1+\beta}H^2)\) for small beta. The carrier ordinary support, parity, localization and squarefree law are actual statements for the moving ell weight.

## 3. Type I congruence distribution remains at the original level

Fix \(0<\vartheta<1/2\) and the original odd squarefree moduli d≤\(x^\vartheta\). We use the normalized exact unit-class character expansion of #011 §06, now with \(A_\ell\) in place of A, and require the same fixed divisor-power weighted remainder needed for the two-predicate sieve. The principal correction is exactly as before: all supported u are in [x,2x] and all their prime divisors are ≥L^20. Thus \(\sum_{p|u}1/(p-1)\ll L^{-19}/H\), and the harmonic totient sum with any prescribed fixed divisor-power multiplicity is a log power. For the specific tau multiplicity of R27 this gives \(O(X_\ell L^{-17})\), unchanged. We do not presume this bound with arbitrarily growing divisor multiplicity.

Deleting the same single actual ordered prime slot of Q_0 gives the genuine convolution
\[
       A_\ell(u)=\sum_{pr=u,\ p\in Q_0} b_\ell(r),\qquad
       b_\ell(r)=W_\ell(r)\frac{1-\mathcal E(r)}2 a^-(r_*),
\]
where \(a^-\le1/r_0\) as in the original. In each genuine factor dyad P,R, \(PR\asymp x,\ P,R\ge x^c\) for a fixed c>0. The pointwise bound is now \(|b_\ell(r)|\le B_\ell=\exp(O(\ell\log(\ell+1)H))=x^{o(1)}\), by (3). This does not permit use of an arbitrary **fixed-log** character estimate with this coefficient; the conductor threshold must move.

Use the original primitive induction \(d=fh\), and the same absolute totient sum in h. Fourier-separate the smooth \(\Psi(pr/x)\) with its fixed L1 Fourier norm, exactly as in the source. Cauchy and the primitive multiplicative large sieve on a conductor dyad F give
\[
  \ll x B_\ell\left(\frac1F+\frac1{\sqrt P}
                       +\frac1{\sqrt R}+\frac F{\sqrt x}\right).
\]
The extra fixed \(\tau(f)^C\) multiplicity can be paid by \(F^\epsilon\) for sufficiently small fixed epsilon relative to c and \(1/2-\vartheta\), as in R27. For high conductors take \(F>F_0=\exp(C_0\ell\log(\ell+1)H)\) with a sufficiently large fixed C_0, or take \(F_0=x^\nu\) with small fixed nu. Either cutoff is allowed: the first makes the first term smaller than any fixed inverse-log power; the other terms have fixed power margins since \(B_\ell=x^{o(1)}\) and epsilon is fixed small. Sum the dyads and fixed harmonic h cost normally.

For low conductors use Dirichlet GRH to estimate the **actual designated Q_0 prime slot** for each fixed r with the true smooth weight and the unit mask. The modulus \(f\le F_0\) is polynomial height at worst, and the prime interval has height P≥x^c. Thus its nonprincipal prime-character estimate with bounded-variation weight is \(O(\sqrt P L^C)\), by GRH and partial summation. Deleting p|h costs O(1) primes. Multiplying by \(R B_\ell\), and summing these low conductors and the fixed h factors, remains fixed-power-small: with subpower \(F_0\) this is immediate, or choose the fixed nu sufficiently smaller than c. Hence the original nonprincipal remainder is \(O_D(x L^{-D})\) for every fixed D. Together with the true principal correction this gives the same weighted Type I unit-class remainder as R27, now for the actual new carrier:
\[
    \sum_{\substack{d\le x^\vartheta,\ d\ {\rm sf\ odd}}}
       \tau(d)\max_{(u_0,d)=1}
       \left|\sum_{u=u_0\ (d)} A_\ell(u)\Psi(u/x)-X_\ell/\varphi(d)\right|
                       \ll_D x L^{-D}+X_\ell L^{-17}.        \tag{7}
\]
All prime-band arithmetic and factor supports are those of the genuine moving-mark weight. This does not assert cancellation in a two-prime Type II square; it is just the necessary separate true Type I law.

For use by the extraction argument, the actual positive balanced assignment can also use ell distinct prescribed group marks. Its group-product log height is \(O(\ell H L^{d_g})=o(L)\); multiplying by the original micro-band product keeps \(D_1\le x^{1/20}\) for large x. The sum of its reciprocal mark normalizers is the probability of no collision in the independent ordered draws, <=1; hence the old assignment bounds \(\sum_a\lambda_a/D_1\ll H_Q,\ \sum_a\lambda_a\ll x^{1/20}H_Q\) remain. For the mask randomization the exact unmarked survival factor is now \(q^{\omega_\mathcal P-\ell\,\#g}\); summing all distinct marked lists recovers \(W_\ell\) exactly. The old bound for the allowed-group Euler product is \(\prod Z_g(q)\le (1+o(1))H_{P,\ell}\) by (2), which is sufficient for the same uniform balanced coefficient constant. These are arithmetic normalization checks, not a proof of the final growing-cutoff extraction on their own.

## 4. Moving physical ell: the actual graph constants can be balanced

Let omega be a sufficiently small fixed positive number satisfying the R90 margins
\[
        3\omega+0.52+d_g<1,\qquad 3\omega<a,\qquad
        2\omega<c_g .
\]
Take \(m=\lceil L^\omega\rceil,\ J=\lceil m^3\rceil,\ P=(m+1)\log(m+2)\) as in R90. Choose \(0<\beta\ll\omega\) sufficiently small, also satisfying \(\beta+b<c_g\) and \(\beta<a\). Thus \(\ell=L^{\beta+o(1)}\ll m\); the definitions no longer have a fixed ell, and we check its additional costs below. All comparison/ideal precision parameters that were \(O(P)\) in R90 remain of that order, since the new desired exponent \(E_{\rm id}=O(\ell H)=o(P)\).

**Ideal contraction.** The exact source hypergeometric fraction for a symmetric group component of degree j is
\[
       \frac{(j)_m(M-j)_\ell}{(M)_{m+\ell}}
                   \le2(\ell/m)^\ell=\theta_m,
       \qquad M=J+\ell .
\]
It is uniform because \(M\ge(m+\ell)(m+\ell-1)\) eventually, with the same elementary product denominator bound. The tensor contraction across each block of at least \(c_0H/3\) groups gives
\[
       - (c_0/6)\log\theta_m
                 =(c_0/6)(\omega-\beta)\ell H+O(1+H/\ell).
\]
Take \(E_{\rm id}=(c_0/12)(\omega-\beta)\ell H\) (decreasing a fixed constant if taking floors has an effect). The ideal comparison kernel construction, its \(O(P)\) parameter exponents and moving GRH character-cell error are those of R90: the probe count is m, collapse multiplicities are \(m!\) per group, and the coefficient construction uses the first m probe slots, not the growing last-ell set. Its symmetric Hoeffding calculation is exactly the displayed formula and does not have an unstated fixed-ell loss. Ideal norm \(L^{-E_{\rm id}}\) follows by the same exact inclusion-exclusion and component proof with these explicit moving constants. Our new lower on the fixed-design ideal norm still holds for moving ell, with \(\binom{J+\ell}\ell^{-g}\); it is consistent with the now larger scale \(\exp(-O(\ell H^2))\).

**Absolute and clean costs.** For the full memory edges all \(t_g\le m+\ell=O(m)\), so the explicit source absolute Schur estimates still have exponent \(C_a,C_h,C_{\rm abs}=O(P)\). For the raw pattern alone the same proof instead uses at most ell promotions/stores per group, giving \(C_{a,\rm raw}\le C_r\ell\log(\ell+1)\) with fixed \(C_r\). The ghost constants \(C_v\) remain fixed: their row/column ratios use only q,V_g,\rho and v, not the active slot counts.

The small-group clean conditioning map now has exponent
\[
             C_s\le C_s^0\ell\log(\ell+1).                    \tag{8}
\]
Indeed its exact multiplier \(\sup_{z\ge M}q^{z-M}(z-M+\ell)_\ell/V_g^\ell\) is at most \((C\ell)^\ell\), by maximizing \(q^y(y+\ell)^\ell\) for y>=0; multiply over the O(H) small groups to get the exponent in L. Its Cauchy sum of maps still uses the genuine normalized small state weights; no hidden binomial factor is added. The Fourier decomposition of the unrestricted small and memory residue torus is exact and unchanged.

Choose \(E=E_{\rm id}/4\), \(G=E+C_v+4\). Since \(\ell\log\ell=(\beta+o(1))\ell H\), sufficiently small fixed beta relative to omega and \(C_s^0\) ensures \(E_{\rm id}>G+C_s+2\), with a positive proportional margin. The clean norm is therefore much smaller than \(L^{-G}\).

For the nonraw dirty terms use exactly R90 (7), since its proof requires only the real free auxiliary prime and an original old pending particle:
\[
                       L^{O(P)}e^{-L^{c_g}/2}.
\]
It dominates the new target \(L^{-G}\) by the same omega margins. The raw dirty term needs one new geometric check: its omitted-small product comprises ell small labels per group, hence log size \(O(\ell H L^b)=L^{\beta+b+o(1)}<L^{c_g}\). Its distinct omitted choices remain distinct modulo every eligible big pending prime. Thus the original omission argument and R90 raw split apply. Its omission number has logarithm in each small group
\[
                  \log\binom{J+\ell}\ell
                         \ge \ell\log(J/\ell)-O(\ell)
                         =(3\omega-\beta+o(1))\ell H .
\]
The raw dirty exponent is at most
\(C_r\ell\log(\ell+1)+1-(c_0/2)\log\binom{J+\ell}\ell\),
which is \(\le -G-O(\ell H)\) by choosing beta sufficiently small relative to omega and C_r. Consequently all dirty terms are paid and the true whole-edge contraction \(L^{-G}\) holds. No factorial estimate was silently declared uniform in a moving ell; the only changed clean/raw absolute constants were explicitly put in the parameter inequality.

**All other uniformities.** The proof of R90 §2a applies with \(O(J+\ell)=O(J)\) active slots and \(O(m+\ell)=O(m)\) overall transfer slots. In particular:
* active CRT log product \(O(J N H L^{d_g})=o(L)\), Bonferroni \(h_{\rm crt}=O(P N H)\) log level \(L^{\omega+0.52+d_g+o(1)}=o(L)\);
* initial tilted active measure \(1+O(JHN e^{-L^{c_g}})\), clean measure perturbation and free/active collision errors exp(-L^{c_g}+L^{o(1)}+O(PH)), still negligible; these exact bounds depend on total slot count, not on fixed ell;
* ghost cap \(L^2\), stores \(O((m+\ell)HN)\ll L^2\), rank threshold \(r_0=O(PNH/L^{c_g})\), low-rank error \(L^{2\omega-c_g+o(1)}=o(1)\); affected-edge costs are the explicit \(L^{O(P)}\), unaffected edges retain the contraction;
* endpoint pointwise envelope and harmonic squared norm are still the old fixed-log norm, independent not only of J but also of ell. Indeed the invariant ordinary core is unchanged, lift damping is <=1 on its true mark lists, and conditioning on a complete genuine list product \(P(S')\) uses \(n_*\mid n/P(S')\). The bound \(XL^{C}/P(S')\) of the fixed ordinary divisor moment sums with \(\sum_{S'}P(S')^{-1}\prod_g V_g^{-(J+\ell)}\le1\) **exactly**. This is the true reciprocal measure on all ordered distinct labels, no \((J+\ell)!\) pointwise mark-cost loss is substituted. The block length log \(O((J+\ell)H L^{d_g})\) divided by \(R=L^{0.52}\) remains o(1); the original PSD Holder envelope is unchanged.

Consequently the original unlabelled physical residual achieves harmonic bound \(\ll L^{-E+O(1)}=\exp(-b\ell H^2)\) for some fixed \(b>0\) bounded below by a positive fixed multiple of omega once beta is sufficiently small. No row-labelled positive root trace has been strengthened.

## 5. Full actual ordinary-profile comparison and Type II

The R86/R90 moving comparison proof survives the change in physical ell. All unshared mark counts \(t_g\le m+\ell=O(m)\) have sup \(L^{O(P)}\), so kernel/endpoint comparison factors have the same moving-log bounds. Shared-overlap damping loss q^{-O((J+\ell)H)} and the polynomial number of choices are still dominated by \(\exp(-L^a)\) using \(3\omega<a\). The free-prime ban and actual multiples errors remain negligible. In particular no q^-ell or factorial weight is omitted from these costs.

The original #011 four-factor major-arc proof removes one prescribed actual small-group marked prime. Its identity for falling factorials remains exact with moving ell (reduce that group's mark count by one); the reciprocal factor \(1/V_g\) is unchanged, so its small-prime coefficient remains bounded independently of ell. The same square-prime removal error \(Y L^{O(P)}\exp(-L^a)\) applies. The actual small-mark exceptional count now has log \(L^{1-a+\omega+o(1)}+O(L^b)=o(L)\), sparse Gram length remains \(>Y^{0.6}\), and nonraw comparison shifts have product scales exp(O(m H L^{d_g})) as before. Major-arc counts, long-prime GRH, low-time discrepancy and moving fixed-derivative Fourier tails are precisely those of R90 with exponent \(O(P)\); they produce \(L^{-A P}\) error for fixed A as needed. This is much stronger than \(L^{-E}\), since ell≪m. Thus the **full original ordinary** prime-slot endpoint raw correlation of the new carrier (with W_ell instead of W_1) satisfies
\[
                         \ll \exp(-b_{\rm corr}\ell H^2),     \tag{9}
\]
where the original actual ordinary slots, residual coefficients and parity remain in the correlation. One may take a uniform fixed lower \(b_{\rm corr}>c_*\omega>0\) for all sufficiently small beta (with fixed original group data). External GRH is as in R90, not a conjecture added to the comparison family. The same exact-cell moving Wrough proxy and numerator density proof of R86/R87 applies: its precision exponent is still \(O(P)\), cells have \(\Delta=\exp(-O(PH))=x^{-o(1)}\), \(\omega<1/2\) ensures its nonprincipal Wrough discrepancy cutoff error \(e^{-c\sqrt L}\) dominates that precision. The ordinary rough-density tests concern the same factor ranges as before, not the carrier's changed mark multiplicity.

**True outer Type II accounting.** In the original allocation pass put \(E_{\rm alloc}=U/L^{K_0}\), \(K_0=\kappa\ell H\), with \(\kappa>0\) fixed sufficiently small. (4) pays the old removal of the large group part even after the exp(O(sqrt L)) rough-divisor factor. The exact allocation branch invariant, residual \(e/E_{\rm alloc}\in[L^{-C_s'},1]\) with fixed \(C_s'\), and ordinary branch-count Fourier cost are unchanged because the ordinary slots and the exponent b_* margin are unchanged; only the scalar log target changes. Before Cauchy tails and full pointwise weight costs \(L^{O(\ell\log\ell)}\) are paid by moving fixed-derivative Fourier cutoffs \(L^{O(P)}\). The original e coefficient contains only ordinary allocated slots, so its squared-bound exponent is fixed. The actual h coefficient and the positive diagonal now carry the moving marked weight. Even the crude pointwise (3) suffices: its squared upper \(L^{C_d\ell\log(\ell+1)}\) times the fixed ordinary divisor-moment cost gives square-diagonal bound
\[
               x^2 L^{-K_0+C_d\ell\log(\ell+1)+O(1)}
        =x^2\exp((-\kappa+C_d\beta+o(1))\ell H^2).            \tag{10}
\]
This is where a moving ell factor may not be silently treated as a fixed log. The independent sharper harmonic diagonal analysis is compatible, but not needed for this upper.

In the off-diagonal the original pulled-back size cutoffs have derivative and Fourier L1 costs \(L^{O(K_0+1)}\), as in R87. Its actual log phase separation and tails with \(L^{O(P)}\) cutoffs remain valid since \(K_0=O(\ell H)=o(P)\). Shift count, Z-scale, normalized row-character congruence and external separation cost together give the original squared error bound
\[
                   x^2\exp((-b_{\rm corr}+C_{\rm off}\kappa
                                            +o(1))\ell H^2). \tag{11}
\]
Any moving marked costs within the raw comparison were already paid in (9); even a further fixed \(O(\ell\log\ell)\) factor here could be included in the beta margin. Choose \(\kappa<b_{\rm corr}/(4C_{\rm off})\) using a beta-uniform positive lower for b_corr, and then beta smaller still so that \(C_d\beta<\kappa/2\) (the earlier clean/raw margin also holds). This is a noncircular order since omega and the original fixed geometry are chosen first, with b_corr uniformly positive for all small beta. The actual Type II comparison then has bound \(x\exp(-b_{\rm II}\ell H^2)\) for some fixed \(b_{\rm II}>0\), uniformly in the true dyads, endpoints, and individual normalized second mask \(d\mid mn+2\) up to \(d\le\exp(\xi_0\ell H^2)\) for small fixed xi_0. The mask is inserted by (1) of R87 before Cauchy; its characters and all other row phases fit the moving \(L^{O(P)}\) bound. Summation with bounded actual mask coefficients up to that support costs at most \(\exp(\xi_0\ell H^2)\). This is a genuine new-carrier full-profile Type II input under the stated GRH/source identities, not an extension of the obsolete fixed-ell carrier's state count.

## 6. Remaining extraction interface and scope

The above proves the new-carrier weight/support/normalizer, parity, localization and squarefree control (1)--(6), true Type I (7), moving-ell graph/relative comparison (8)--(9), and a compatible moving outer Type II allocation (10)--(11). At the prospective cutoff
\[
                   y=\exp(\xi\ell H^2)
                     =\exp(\xi L^\beta(\log\log x)^2(1+o(1))),
\]
one must not use the old fixed \(H^2\)-depth model errors when multiplying a second upper polynomial of supremum \(\exp(O(\xi\ell H^2))\). The independent positive extraction check is to retain the same actual upper/lower block polynomials, with the auxiliary W/low exclusion depth raised to order \(C\ell H^2\). Their modulus log heights are respectively \(O(L^{1/2+\beta}H^2)\) for W and \(O(L^{2\beta}H^4)\) for y, both o(L); the original lattice/power margins can therefore remain. Their exact factorial gaps beat the moving supremum. The bounded group mark assignment masses and original true distribution remainder at the needed inverse-log precision were proved above; (6) is also negligible at \(X_\ell/(L\log y)\). The chosen beta is smaller than 1/2 and a, so these budgets and excluding group primes from the low y-range are consistent. A separate extraction manuscript/verification is required for the full positive assertion, and is being handled independently.

If that positive extraction check is combined with this graph input, it would yield the actual **new** parity-carrier true prime and yrough opposite-neighbor supply at the displayed explicit subpower scale. Unlike the prior fixed-ell R90 statement, this is not the old weight A; the new carrier has moving group-mark multiplicity and the genuine mass (5). Even in that case \(\log y=o(L)\), and the usual true two-prime upper at scale \(X_\ell/L^2\) is smaller than \(X_\ell/(L\log y)\). Composite false neighbors remain compatible. No twin-prime lower or direct transfer to the old carrier is claimed.

