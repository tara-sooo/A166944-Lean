# R86: relative high-terminal antiphase, joint failed-terminal Hilbert rows, and actual large Collatz blocks

The new prime-side input is the R86 sieve uniform harmonic/antiphase entrance theorem; the new second-moment refinement of that theorem is being recorded separately in R87, not reproved here. We combine these with R62--63's actual relative high-terminal law and collar estimates and R85's actual Hilbert row construction. On ordinary Collatz we use the R85 routing log-free translation-repair theorem, not independent simulated paths. We distinguish the phase of a real terminal cycle from its existence, and the probability of reaching an actual component from its individual path's convergence. No conjecture is presumed.

## 1. Actual high-terminal antiphase relative at the natural dyad scale

Use the true prime path kernel K(p,q)=v_q(D(p))log q/log D(p), with terminal pairs continued as their deterministic swaps. Starting from p, let tau be its first visit to any genuine terminal pair; it is finite with deterministic O(log p) bound because all nonterminal edges shrink integer labels by a fixed factor. Use the same actual reciprocal-prime root dyad law nu_X as R62--63 for the estimates in this section.

Fix Y large, U=log Y, and any subset of the actual twin pairs whose **lower** member t lies in (Y,2Y]. Include both endpoints of each selected pair, obtaining a terminal set T. Let b_t be arbitrary real numbers of absolute value at most one on these selected pairs. Put a(t)=b_t at the lower member, a(t+2)=-b_t at the upper member, and a=0 at other terminals. Define the genuine harmonic and antiphase functions

        h(p)=Pr_p(stop in T),
        g(p)=E_p[(-1)^tau a(p_tau)].

Thus |g|<=h; Kg=-g on the whole actual chain, including terminal swaps. There is no independent assignment of a sign to a nonterminal p. The antiphase observable is exactly the difference between the two orientations of its terminal mass, adjusted by the actual stopping time.

Fix 0<gamma<1. Let alpha be the R55/R62 far-tag exponent with 1/2<alpha<1. In the full scope of R63,

       U+C_0 U^alpha <= v=log X <= L,        U>=L^gamma,          (1)

for sufficiently large fixed C_0 and the previously stated external inputs, there is r>0, uniform in the selected actual pairs and all b_t, such that

                       |E_(nu_X) g| << U^(-2-r).                (2)

This is stronger for moving high terminal windows than the absolute O(L^-c), c<1/2, global antiphase mean of R86 sieve. It is at the relative natural terminal-dyad scale U^-2. For a much sparser terminal population an additive error is retained.

### The signed collar and the relative induction

We use R62 (3)--(6) and the R63 uniform polynomial-log-height extension. They apply to the finite union of target endpoint subsets in a bounded number of adjacent numerical dyads (since T<=2Y+2); its parameters U and those of the adjacent dyads differ by O(1). Keep the same sufficiently wide collar endpoint v_*=U+C_0 U^alpha+O(1) on the translated log2 grid. The absolute h nonterminal collar source is

    Σ_(q<=exp(v_*+O(1)), q nonterminal) h(q)log q/q
                << U^(-1-(1-alpha)) (1+log U)^C.

In every individual collar dyad its mean is <<U^-2 (1+log U)^C. Above the collar the true h mean is <<U^-2, by R63 (1) and the elementary terminal twin upper sieve m_T=Σ_(t in T) log t/t <<1/U. All contributing labels lie at least Y, except for immaterial fixed endpoint shifts. These are upper bounds on actual full histories, not on a sampled marked part.

At the collar's actual terminal labels the g source cancels **pairwise**. It is exactly

           Σ_(selected lower t) b_t [log t/t-log(t+2)/(t+2)].

Its magnitude is <=O(U/Y²) times the number of possible lower labels, and in particular exponentially small in U. All other terminal source terms are zero, and the nonterminal collar terms are bounded by the preceding true h collar estimate. Thus the signed collar source S satisfies

                     |S| << U^(-1-d)                            (3)

for a fixed d>0 (decrease d below 1-alpha to absorb fixed log factors).

Now put a_g(v)=E_(nu_(exp v))g for the same translated grid. At v>=v_*, use the actual signed harmonic equation g=-Kg. For the far contributions q<=R=exp(v-2v^alpha), the R55 single-tag transfer used in R62 (6), applied separately to the positive and negative parts of g, gives the signed main

                    -(1/v) Σ_(q<=R) g(q)log q/q

with error bounded in absolute value by

     C v^(-xi) (1/v) Σ_(q<=R) |g(q)|log q/q + O_J(v^-J).

This follows from the uniform nonnegative bounded-tag estimates by subtraction, retaining both error terms. By |g|<=h and the existing h means, the weighted absolute sum here is <<v U^-2; the initial collar's size m_T=O(U^-1) is included. The exact log-neighbor normalization/repetitions have the same harmless errors as R62--63. Thus the far transfer error is <<U^-2 v^-xi' for a fixed xi'>0. All q>T's height near children have no terminal targets in the direct near band; the R63 genuine near-prefix bounds apply to the same actual physical contributions and upper bound the magnitude of the signed near term by the positive one for h. Uniformly throughout (1), this is <<U^-2 v^-xi'' for some fixed xi''>0, absorbing the collar log losses in fixed powers. We have kept both the far after a short prefix and the long near terms, as R63 does.

Consequently a_g is quantitatively controlled by its own signed far integral (with preceding complete grid dyads), source (3), and error O(U^-2 v^-d') with a fixed d'>0. There is a small technical distinction from the positive h recurrence: an incomplete grid dyad at the cutoff cannot be bounded by its FULL signed mean. Bound it instead by the actual absolute h mass O(U^-2) if above the collar, so its normalized cost is O(U^-2/v). Likewise in converting reciprocal-prime means to log-prime reciprocal sums the log-factor varies by O(1) on a dyad, costing at most the absolute h mean divided by its log-height. Summing these full-dyad errors and normalizing by v costs at most O(U^-2/v times 1+log(v/U)), within a fixed power saving. At the first upper dyads the far cutoff may truncate the initial collar itself. The R62 gap ensures that ALL selected terminal pairs lie below R (take C_0 sufficiently large also for the O(1) mate endpoint shifts); the retained nonterminal collar part, complete or not, is bounded by the full absolute collar source. Thus its signed source has the same uniform bound (3) for every such cutoff. These details are important because the argument uses signed means.

Choose fixed r0,r1>0 with r0<d and r0+r1<d', reducing d' if necessary and taking r1<gamma to cover all the older grid/near errors. For v>=v_* define the increasing barrier

       A(v)=K_0 U^(-2-r0) exp{K_1 (U^-r1-v^-r1)},

with fixed positive constants. We prove |a_g(v)|<=A(v) by induction on the grid. Its signed far main in absolute value is at most (|S|+integral_(v_*)^v A(w)dw)/v, up to the above errors. We have bounded the sum by the integral through the root's lower height, including any removed far-window part only as a positive upper on previous grid values; the induction does not require knowing the current root signed mean. The discrepancy of one grid dyad is bounded by one more fixed O(A(v)/v) term.

For v<=4v_* the margin v A(v)-integral A-|S| is at least v_* A(v)-|S| ≫ U A(v), by r0<d; after division by v it dominates the errors. For v>=4v_* the interval [v/2,3v/4] lies above the collar and yields an extra margin ≫K_1 v^(1-r1) A(v), since exp{K_1(w^-r1-v^-r1)} differs from 1 by a fixed multiple of v^-r1 for those w (equivalently A(w) is smaller than A(v) by this amount). After division by v the margin absorbs O(U^-2 v^-d') because U^r0<=v^r0 and r0+r1<d'. The source term is already paid by the v_* A(v) part. The elementary grid adjustments are harmless by the same inequalities, or are included in the retained O(U^-2 v^-d'). This closes the induction. Since the exponential barrier is uniformly bounded, (2) follows with r=r0. This proof invokes only the previously proved bounded positive h near-prefix comparisons and the signed version of the same ordinary far transfer; it does not assert a uniform relative anti-phase theorem for arbitrary sparse terminal supports.

### Actual late-time upper and tail comparison

Write h_X(t) for the true stopped endpoint law averaged over the reciprocal-prime root dyad. R63 (2) gives the l1 comparison to 1/t for its complete target numerical dyads. For any time n>=C v large enough that **every** path from this root dyad has already arrived at some actual terminal pair, the orientation of that pair at time n is (-1)^(n-tau) times the stopping orientation. Taking the supremum over all |b_t|<=1 in (2) bounds the l1 sum of signed orientation imbalances across the selected pairs. Combine with the positive R63 law: the two late-time endpoint probabilities of each pair equal half its pair stopping mass, up to that imbalance. The reference pair mass 1/t+1/(t+2), split equally, differs from the two separate 1/t,1/(t+2) values in total by O(1/t²). We obtain a uniform high-dyad comparison for the actual **unaveraged-in-time** endpoint distribution at every n>=C v:

   Σ_(terminal lower t in (Y,2Y])
       Σ_(q=t,t+2) |Pr_(root nu_X)(p_n=q)-1/q| << U^(-2-r'),

with r'>0 in the scope (1). This is a genuine relative natural-scale anti-phase improvement, not just the stopped endpoint law itself. In particular both orientations need not be reselected independently or Cesaro averaged.

A moving high tail is handled on numerical dyads. If U>=v^gamma, summing the above signed error over the dyads away from the top collar costs O(U^(-1-r')). In the remaining O(v^alpha) top log-height dyads for which (1)'s lower bound fails, the individual collar estimate R62 (3) for each target dyad bounds the nonterminal-source contribution by O(v^-2 (1+log v)^C). Sum it to get O(v^(-2+alpha) (1+log v)^C), smaller than v^-1 by a fixed power. For an initially terminal source in the top collar, the adjusted orientation average cancels on every full pair in the root dyad: the two reciprocal-root weights differ by O(1/t²) before normalization. At most O(1) pairs straddle the source dyad boundary, costing O(v/X) normalized mass. This uses complete pair selection at the high-tail cutoff. Thus the total true signed phase variation above the cutoff is O(U^(-1-r'')) for some r''>0, without deleting initially terminal roots. It concerns actual late terminal mass; labels above the root support contribute zero to this signed sum.

If instead the root source is conditioned to be nonterminal, the SAME phase result holds by the sieve upper terminal-source fraction O(1/v), and the positive reference comparison also extends through the top collar, with the direct terminal-root atom now absent. On terminal pairs of lower height in (exp U,2X], the total endpoint l1 error versus 1/q is O(U^(-1-r'')) after this conditioning. Away from the top collar terminal roots did not contribute there in the first place, so conditioning costs only O(1/v) times their positive high-tail mass O(1/U); the reference sum and actual nonterminal-source mass in the top collar are both O(v^(-2+alpha)polylog v). If a reference sum is extended beyond the root's possible support, the additional reference tail O(1/v) must be paid separately; it is not claimed to be present in the finite-root law. Nor does the unconditioned positive comparison across the top collar automatically eliminate the actual terminal-root atom.

## 2. Coupling to the old Hilbert row scale and an independent common arithmetic gate

The R86 lead manuscript true-prime-tuples-and-collatz-phase-repair.md supplies a fixed-dimensional relative cylinder sieve for actual affine prime tuples. For t~Y, ordinary Collatz t,t+2 have an actual synchronized finite affine certificate by N=floor(kappa log_2 Y) accelerated steps, 0<kappa<1 fixed, except in a set of residue classes modulo 2^(N+O(1)) of fraction O((log Y)^-1/2), by the R85 routing log-free bound. The class is in the *actual t variable*, not an independent mask on each prime. Equal accelerated lengths and equal odd counts in the two affine words ensure a common raw time at most 2N. On the retained pair all actual Collatz bounded unit-modulus eigen-observables have identical values at the two endpoints, if the phase is defined. The ATG pair itself instead has the exact sign swap.

For a reversed genuine prime ancestry of k steps from a terminal q~Y, with fixed actual cofactors a_i>=5 and (a_i,6)=1, the signed affine forms are those of R85: U_i=2-u(a_i)U_(i-1), U_0=u(q). Their roots and the extra terminal mate root U_0=2 are pairwise distinct. Applying the lead's relative cylinder upper to all these k+2 true prime forms, in the terminal q coordinate, pays the bad fractional residue size before normalization. For q an upper terminal use its lower partner q-2 for the repair event, which only translates the residue set. In either orientation one obtains

  #{true fixed-word chains ending at q~Y in a bad repair class}
                 <<_k J(Delta) Y/(log Y)^(k+2+1/2),

where J(Delta) is the usual bounded-dimensional bad-factor inflation (Delta is the product of the nonzero leading coefficients and resultants), bounded by a fixed power of 1+loglog(3 prod a_i). The tested forms are positive up to their known fixed signs, of size at least Y, and a nonprimitive form with fixed nontrivial content below a polylog bound has no true large-prime solutions. In each odd sieve prime the modulus 2^N is a unit; the retained progression has length a fixed power of Y. Thus this is an actual relative bad-cylinder upper, not a generic density-one statement applied to a thin twin subset.

Let E_Y^bad project onto these actual terminal outputs with the failed finite repair. In the same R85 power Hilbert coordinate w(p)=p^s, s>1/2, truncate all k true cofactors at A=(log Y)^D. Each true retained path from its parent to a q>Y is unique, because two retained children would force D(p)<=A²; squared row weights are bounded by C_(s,k)prod a_i^-2s. The singular factors sum absolutely since 2s>1. The omitted-cofactor norm error O(A^(1/2-s)) of R85, times the square root of the number of output rows, can be made smaller than the new target by fixed sufficiently large D. Hence the actual opposite-system gate yields the new simultaneous trace estimate

        ||E_Y^bad B Q^(k-1)||_HS² <<_(s,k)
                          Y/(log Y)^(k+2+1/2),        k>=1.   (4)

For s>=1, the exact bounded true resolvent and the Hilbert--Schmidt ideal property give all-depth first-arrival bound

        ||E_Y^bad B(I-Q)^-1||_HS² <<_s Y/(log Y)^(7/2).         (5)

The terminal-input part of the cycle-average projection on these paired bad rows has squared Hilbert--Schmidt O_s(Y/(log Y)^(5/2)) by the k=0 simultaneous two-prime and bad-cylinder upper. The weights on mates are uniformly comparable and the output projection is paired (expanding the dyad by two if needed). Thus all the original R85 actual arrival row-trace statements have an extra inverse-square-root logarithm on this genuine joint Collatz-failed terminal gate. This does not infer a lower bound for either the rejected or the retained terminal count.

The finite-root positive law of R63 also bounds the late-time expected mass of such failed-terminal pairs: in each numerical terminal dyad in scope (1), it is at most its actual reciprocal terminal mass plus O(U^-2-r_2), hence O(U^-5/2+U^-2-r_2). This is a saving in the absolute natural terminal-dyad scale; no relative statement for an arbitrarily sparse selected actual twin set. Likewise within a bounded root/terminal log ratio all paths and multiplicities used in (4)--(5) are the real signed-cofactor histories; no claim is made that these Hilbert upper bounds prove the still missing original live/live signed ATG comparison.

## 3. Quenched and essential-norm statements are different

The independent R86 sieve uniform mean transport gives a limiting actual pair law nu and signed orientation mean O_c(L^-c), any c<1/2, on ordinary prime root dyads of log-height L. The subsequent R87 second moment extension (sieve/auditor) strengthens this to the genuine per-root orientation and pair-law squared l2 estimate. We use its result, not a new proof here: if h_p is the actual per-root terminal pair distribution and g_p its signed parity-adjusted orientation vector, then E||h_p-nu||_2²+E||g_p||_2² <<_c L^-c (uniform bounded real terminal tests and the independent random-sign expansion proposed in that proof). It follows that for any finite set of M known pairs the expected row l1 error there is O(sqrt(M)L^-c/2). In contrast, the true terminal tail must be controlled separately: the old R28/R62--63 harmonic tail bounds are stronger than a crude tail obtained by applying the new absolute convergence error at a root just below the threshold. For clarity the O(1/log Y) limiting tail also follows by the already proved R63 finite-root tail upper at a log-polynomially larger root: set U=log Y and v=U^A for a fixed A with A c>1. R63's allowed U>=v^gamma (choose gamma<1/A) and R61's absolute tail bound give O(1/U) on that reciprocal-prime root law. Its conversion to the ordinary root law is harmless (the reciprocal and uniform dyad probabilities have bounded likelihood ratio, and the tail event is nonnegative), and the R86 uniform total-variation error O(v^-c) is smaller than 1/U. With e.g. Y=L^(c/2) and at most Y pairs below cutoff, the term sqrt(Y)L^-c/2 is power-small; using this O(1/log Y) true high terminal mass and the R86 total variation mean error gives an O(1/loglog X) average l1/tv late-phase-and-pair bound on the complete actual terminal law (or use just the new weaker tail O((log Y)^-c) for o(1)). At time n>=C L the actual per-root distribution is determined by h_p and (-1)^n g_p, so the bound is uniform in time after all paths have entered their terminal pairs. These are averaged *per-input* estimates with a positive rank-one reference, not a uniform norm bound on every actual input row.

There are exact spectral distinctions. On the power Hilbert terminal subspace the two normalized + and - cycle eigenvectors on a pair t,t+2 have inner product in absolute value O_s(1/t): the two coordinate weights are t^(2s) and (t+2)^(2s). Distinct pairs have disjoint support. Thus the high terminal plus/minus eigenspaces are asymptotically orthogonal even when the number of genuine pairs is infinite. This high-terminal phase angle and (2),(4) may coexist with an infinite actual spectral multiplicity. The Cesaro projection on the whole chain has essential norm at least one if there are infinitely many actual pairs, because it fixes orthogonal normalized cycle constants on them. It has finite rank if there are finitely many. No decay of dyadic normalized trace in R85 (6) or in (5) reverses this distinction.

On the nonterminal-to-terminal arrival map alone the Hilbert criterion differs from the unweighted l1 sup-column criterion. In the exact power Hilbert geometry s>1/2, B is compact precisely when for every fixed A there are only finitely many true edges p->q with q terminal and a=D(p)/q<=A. The proof is the same as R84 for Q: the cofactor tail norm tends to zero, each fixed-A large-input column has at most one such output, and any infinitely recurring bounded-cofactor edge has a nonzero limiting weighted coefficient at output heights tending to infinity. For s>=1 the all-depth entrance R=B(I-Q)^-1 is compact iff B is, by composing with the bounded invertible I-Q. Infinitely many true twin pairs by itself is not asserted to force such infinitely many bounded-cofactor true parents, an additional arithmetic condition. Conversely on the unweighted l1 transfer, under the already published Dirichlet GRH input, every genuine terminal q has actual large parents p~q^(2+epsilon) in its reduced D-divisibility progression, and their direct log-share into q tends to 1/(2+epsilon). If terminal q's are unbounded, these single-parent outputs have positive escaping l1 mass on arbitrarily large q; the compact-operator tail test in l1 therefore gives a nonzero essential norm for that entrance operator. The weighted Hilbert coefficient of the same edge tends to zero by (q/p)^s. These are two distinct choices of space, not contradictory spectral predictions.

For any prescribed finite palette C of known terminal pairs, the missed limiting pair probability is nu(E outside C). Earlier R28/R62--63 results give positive per-pair mass of every existing genuine pair. An independent weaker check follows by combining the uniform mean convergence rate with the small-child GRH AP lower: for h_t>=0 with unit boundary at one known pair, mu_t(u)=Σ h_t(q)log q/q satisfies dyadic increments >=(1-o(1)) (log2/u) mu_t(theta u) for fixed theta<1/2. This follows from the two reduced six-unit shifted-prime progressions with q|D(p), using the uniform GRH relative count for q<=exp(theta u) and reciprocal partial summation. Comparing on a log2 grid to a positive power barrier shows mu_t(u)>=C(log t/t)(u/U0)^beta for U0 comparable to log t and every beta<beta_theta solving beta=theta^beta; the initial barrier below U0 is paid by the actual terminal t. The increment comparison follows since beta<theta^beta and the strict relative GRH error is eventually small. Choose beta>.5 and c<.5 with beta+c>1. The positive lower for mu_t(u)/u then eventually dominates O(u^-c) for each fixed actual t. In fact with uniform constants this gives a weaker explicit nu(t)>>_epsilon t^(-3.542-epsilon), taking theta nearly .5, beta near its root .641185..., and c near .5. We state this only as an independent direct consequence, not an improvement of the older precise terminal-law estimates. In particular a missed existing t has positive limit mass, but no independent lower for the unidentified set outside every finite palette was obtained. A finite E remains fully compatible with these averaged and essential-norm phenomena.

## 4. Actual subexponential blocks of synchronized Collatz states

The R85 routing conditional-cylinder manuscript conditional-cylinder-pair-repair-and-relative-prime-transfer.md proves the log-free translation bound, uniformly for a genuine integer offset d and a Haar starting x:

   Pr(no synchronous affine join certificate for x,x+d by N steps)
                        << (1+log(1+|d|))/sqrt N.                (6)

The proof's return-state drift and expected number of embedded returns have this explicit dependence on the entering offset, and truncated expected excursion duration O(sqrt N); hence the uniformity in d matters. In particular for d allowed to grow, the length-N certificate still corresponds to a union of actual bad residue classes modulo 2^N, and the integer rounding error in a dyad of height X is O(2^N/X), independently of d. Take N=floor(kappa log_2 X), 0<kappa<1 fixed; for both ordinary starts in a dyad the exceptional actual pair count at any fixed d is

              << X(1+log(1+|d|))/sqrt L + O(X^kappa),            (7)

L=log X. On all remaining pairs the two actual accelerated histories meet at common time at most N, and the affine identity gives equal odd-step counts; thus the genuine raw histories also meet at the same raw time <=2N. This provides direct long-translation comparisons on the real starts, not a concatenation of many adjacent repairs.

On a dyad of N_0~X consecutive actual starts form the physical component incidence matrix A with column e_(component(n))/sqrt(N_0), where the components are the true eventual-orbit equivalence classes. Partition into consecutive blocks of length J, with shorter last block, and let P_J be the orthogonal within-block mean projection. The exact variance identity is

 ||A(I-P_J)||_HS² =
  (1/(2N_0)) Σ_blocks (1/|block|) Σ_(n,m in block)
                 ||e_(component(n))-e_(component(m))||².

For full blocks sum the pair differences by positive offsets d<=J. For every d the number of bad pairs lying inside these blocks is at most the count in (7); on good pairs the two actual labels are identical. The shorter last block costs O(J/X) trivially. Consequently

 ||A(I-P_J)||_HS²
                  << (1+log J)/sqrt L + X^(kappa-1)+J/X, 
 rank(P_J)        <= ceil(N_0/J).                               (8)

This replaces the earlier R85 adjacent-union loss J sqrt(log L/L). For any fixed 0<beta<1/2 choose J=floor(exp(L^beta)). Now the true incidence matrix has a rank O(X exp(-L^beta)) approximation in normalized squared Frobenius error O(L^(beta-1/2)). Equivalently, the average across full blocks of 1-Σ_c (fraction in component c)^2 is at most this error, and the predominant actual component in most blocks occupies a fraction tending to one (apply Markov and max fraction >=sum squared fractions). The same conclusion holds for the actual component-and-phase incidence on any genuine eventual cycle basins, since the certificate is synchronous in raw as well as accelerated time. No classification of those basins is used.

Replace each column now by the actual Abel entrance vector z^tau e_(cycle) if it reaches a genuine closed cycle set C, and zero otherwise, divided by sqrt(N_0). On a good pair the cycle labels agree and their hit times differ by at most 2N, even if one reached the invariant cycle before their common-time meeting. Thus their unnormalized vector difference is at most O((1-z)L). On a bad pair the difference is bounded by two. The same variance identity yields (8) for this actual arrival matrix with additional squared error O(((1-z)L)^2). Unlike the previous adjacent chain method, there is no factor J in this time error. These are genuine strong finite geometry and actual average comparisons but still allow arbitrarily many predominant components on different blocks, or a single sparse exceptional integer. They do not force the known basin to fill any particular block.

### What remains needed for time/scale tightness

The R85 finite-time proportional-window coupling and true fixed-length record renewal remain valid, with the new log-free repair input improving their elementary error terms. To identify a concrete extra precision requirement, suppose a sequence of increasingly high proportional windows has couplings of uniform genuine starts on successive scales j,j+1, with actual orbit coalescence times at most T_j except on probability epsilon_j. If the errors are summable, glue these couplings by conditioning on the common middle actual integer (the finite uniform marginals match exactly). Then, except on probability sum_(j>=j0)epsilon_j, every actual root sampled at any later scale is in the same component as its actual root on scale j0, and joins it within <=sum T_j over the intervening scales by finite-time transitivity. The scale j0 is finite, so this produces tight component laws on a fixed finite set of actual components as j grows. If the actual initial-scale component reaches a chosen cycle, its first arrival time on the finite initial set is finite and similarly controls the later arrival times, with the explicit sum of T_j and error. It only transfers the mass of genuinely successful components, not an assumption that all initial-scale roots succeed.

For example adjacent logarithmic-height steps X_j=2^j need a summable sequence of actual comparison errors. Neither current proportional-window errors nor (8)'s pairwise block error supply this: the latter comparisons cover subexponential physical separations within each height window, not successive entire lower-height populations jointly. The R85 stopped renewal estimate similarly has an actual finite-word tail and a finite-time repair error; iterating the fixed-k o(1) assertion without a summable cumulative error does not control all scales. A generic statistical countercontrol illustrates the exact logical limitation even if local comparison errors are of order 1/j: assign a probability on countably many labels by linearly interpolating from unit mass at label floor(log j) to the next label, using the fractional part of log j. Consecutive probabilities differ O(1/j) in total variation, even though the sequence escapes every fixed finite label set. This is not a proposed Collatz transition model or a real divergent orbit, just a proof that nonsummable small local law differences by themselves do not produce tightness. The actual results above are much more than local law differences (they certify concrete coalescences), but no proved gluing law with summable total defects for arbitrary descending scale sequences is yet available.

Thus the new relative anti-phase and joint squared-row estimates sharpen the actual boundary arithmetic, and the true long-block repair sharply improves the physical finite geometry. All remain compatible with a finite actual twin palette; no independent positive lower for an omitted terminal or a universal ordinary Collatz all-start arrival is established.
