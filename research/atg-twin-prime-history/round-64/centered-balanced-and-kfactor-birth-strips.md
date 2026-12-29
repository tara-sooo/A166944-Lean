# R64: actual centered balanced tails and k-prime birth-strip upper bounds

This supplements the R64 medium-pin pre-sieve and thin-increment estimates of the tensor study. Work on the full original OpenAI/math #011 candidate a_x(u)=A(u)Psi(u/x), P=2u+1,Q=2u+3, X_A=∑a_x(u), W=exp(sqrt L), L=log x, with fixed admissible class (if desired). No new factorization of the candidate, no free-prime substitute for a true shifted prime, and no modification of its actual ordinary profile are used for the conclusions. We bound absolute contributions to certain signed expressions by a positive assignment-and-mask upper sieve. The bounds remove balanced and birth-threshold strips, not the compact interior signed residual.

Primary inputs are the original #011 §04 weighted mass and §07 assignment/mask and full-cell definitions, official source commit 0364b3e06d1c3b91010358658966a9ae79491f15, preprint Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex and 07-extraction.tex. We use its actual harmonic masses H_Q,H_P and X_A≍x H_Q H_P/L.

## 1. Envelope for the opposite side, including original full-cell proxy weights

Fix small b>0 and let s range over actual prime divisors of Q in (x^b,x^{1/2+o(1)}], with the quotient in the original polynomial-height factor ranges. Write I_s(Q/s)=1_{P^-(Q/s)>s} and B_s for its original ordinary full-log-cell proxy (ratio of exact rough count to W-rough count). If a bin cutoff replaces s, assume the cutoff is ≥x^b. The companion proxy coefficient has a simple positive uniform bound

    B_s(Q/s) ≤ C [b L V(W)]^−1 1_{P^-(Q/s)>W}.              (1)

Here V(z)=∏_{p≤z}(1−1/p). To prove this use a fixed much smaller power cutoff x^{b/C0}, for a sufficiently large absolute C0, in the ordinary upper sieve for the numerator; a full log-cell of polynomial exponent ≥b/2 has plenty of length for that upper sieve. For the denominator, W is subpower and the lower fundamental lemma gives a main bounded below by a fixed multiple of cell length times V(W). One-root densities give (1) independently of the actual cutoff above x^b, including high or threshold bins. All precisions and b are fixed before x grows. The actual cell denominator is not replaced by a cut subinterval. The original prime proxy has the same upper bound (and a stronger absolute C when the cell height is near x^{1/2}) because primality implies these small-power rough flags.

There are at most O(1/b) distinct prime divisors s≥x^b of Q. Also the literal sum over s of I_s(Q/s) is at most I_{x^b}(Q): if it is nonzero, s is the unique least prime factor and occurs only once. Repeated least prime factors yield zero terms; when using a bin cutoff instead, the literal least-factor identity is distinguished from a bin approximation. Thus for the exact dynamic-cutoff centered formulas and their original proxy terms, the following nonnegative envelope suffices (extra copies of a prime term or initial rough flag only cost a constant):

    J_Q := 2 I_{x^b}(Q)+ C [b² L V(W)]^−1 I_W(Q).            (2)

It dominates either the actual or proxy companion, or the sum of absolute values of their differences, up to the displayed constants. In the proxy sum, s>x^b>W and its quotient is W-rough, so Q itself is W-rough. We use (2) for true least-factor sums, not for a purported exact identity obtained from a bin whose lower cutoff differs from the actual least prime.

## 2. Direct positive k-factor box estimate

Here and throughout k≥2 is a fixed integer. Consider dyadic boxes of k integer variables m_i with product ≍x and each M_i=m_i's dyadic scale at least x^{b0} for some fixed b0>0 (constants in the scale comparison are fixed). Start with the #011 §07 micro assignment majorant (Lemma ex:mask). Choose its micro starting band sufficiently deep that its fixed exponent cutoff θ0 is arbitrarily small relative to b0. We retain the original tuple/mask normalization and do not introduce any new prime-slot geometry. The total prescribed micro/mark product D1 is at most x^{δ0}, where δ0 can be made arbitrarily small fixed relative to b0; the group marks are subpower. As in ex:assignment-masses,

    ∑_a λ_a/D1 ≪ H_Q,     ∑_a λ_a ≪ x^{δ0} H_Q,

with constants depending on that fixed choice. The non-group primes ≤x^θ0 outside D1 are banned; each remaining group prime is independently banned with probability 1−q0. Dropping the parity restriction and macro tuple factors gives the actual upper A(u)≤the positive assignment-mask expectation. Fixed class restrictions may be dropped in an upper bound; a desired comparison to X_A/φ(C) rather than X_A then has a constant depending on the fixed C.

For definiteness P=∏_{i=1}^k m_i=2u+1, so D1|u gives product≡1 mod D1. For each m_i impose roughness to a cutoff y_i, where either y_i=W or y_i is a sufficiently small fixed power x^θ1≥W; the latter is a valid upper test for true prime m_i. Also impose Q rough to y_Q, either W or a fixed power. It is permissible to replace the requested x^b cutoff of Q by a smaller fixed power if needed for the level budget. All these cutoffs and θ0 have max at most x^{δ0/10} after making the fixed choices suitably small; W does eventually lie below every fixed positive power. Let z be their maximum. Take block-sieve upper depth h=2, level D′=z^{10}≤x^{δ0}.

At ℓ≥5 outside D1 the tested bad conditions are: at least one m_i≡0 whose own cutoff tests ℓ; product≡1 if ℓ banned; and product≡−2 if the Q cutoff tests ℓ. The latter two products are distinct and nonzero. In k independent residue coordinates the respective densities are

    1−(1−1/ℓ)^{r(ℓ)},
    (ℓ−1)^{k−1}/ℓ^k for each tested nonzero product,

where r(ℓ) is the number of zero-coordinate tests. The events are disjoint (the union of zero-coordinate events has already been counted once). The total ν(ℓ)/ℓ^k is ≤1−η_k with η_k>0 uniform in masks and cutoffs: the remaining density is at least (ℓ−1)^{k−1}(ℓ−3)/ℓ^k for ℓ≥5. It is also O_k(1/ℓ), proving the imported block upper's density hypotheses. Primes 2,3 can simply be omitted from the sieve for an upper. At primes dividing D1, omit tests (this is a valid positive enlargement even if powers occur in D1). Uniformly in these choices the local product differs by a bounded factor from

    ∏_i V(y_i) · V(y_Q) · V(x^θ0)
      × ∏_{ℓ|D1}(1−1/ℓ)^−(k+2)
      × ∏_{ℓ∈mathcal P, ℓ∤D1, allowed}(1−1/ℓ)^−1.          (3)

Indeed the exact densities compare to the corresponding number of ordinary one-root factors with relative error 1+O_k(ℓ^−2), and all group primes are <x^θ0. The D1 correction is bounded since its prime divisors exceed L^20. The expectation of the last product under the independent mask is ≤H_P, exactly as in §07.

For the CRT count, modulo any positive D1, exactly φ(D1)^{k−1} residue k-tuples have product 1. For squarefree tested d disjoint from D1 the total # classes for the joint bad tests is φ(D1)^{k−1}ν(d), where ν multiplicative, ν(d)≤d^{k−1}(k+2)^{ω(d)}. Expand the k box counts M_i/(D1d)+O(1) in each selected class. The main mass is product M_i times φ(D1)^{k−1}/D1^k with local density g(d)=ν(d)/d^k, and the remainder is at most

    O_k(τ(d)^C ∑_{j=1}^k (D1 d)^{j−1}
                        ∑_{|I|=k−j} ∏_{i∈I}M_i).

Summing d≤D′ by fixed divisor moments bounds the total remainder by

    O_k(L^C ∑_{j=1}^k D1^{j−1}(D′)^j
                        ∑_{|I|=k−j} ∏_{i∈I}M_i).

Since each M_i≥x^{b0} and their product ≍x, the product in this error is O(x^{1−jb0}). Summing the assignment λ_a costs at most x^{δ0}H_Q; thus the error is O(x^{1−ε}H_Q L^C) for fixed ε>0 as soon as 2δ0<b0 with a margin. This is power-small compared to any fixed inverse-log multiple of X_A, since H_P≥1. All rounding estimates are independent of masks. Parity and interval-end rounding can only decrease the count or contribute the already included O(1) per coordinate.

Using (3) and the summed reciprocal assignment mass now gives the positive k-box upper

    ∑_{actual m_1⋯m_k=P in box; rough flags} a_x(u) class
       ≪_{fixed k,b0,cutoff choices} X_A ∏_i V(y_i)V(y_Q).   (4)

The factor V(x^θ0)≈1/L in the unnormalized main is exactly the one which converts x H_QH_P to X_A. This matters for the natural two-neighbor scale. For Q factor boxes instead, D1|u implies product≡3 mod D1 (a unit since all D1 primes exceed 3), and the opposite product P rough means product not≡2. The same proof works with the nonzero products 3,2 at ℓ≥5. None of these rectangle upper bounds estimates any signed cofactor correlation in the compact interior.

## 3. Entire centered balanced tail against the opposite-side envelope

Take the actual least prime divisor n of P in the high strip n>x^{1/2−κ} for small fixed κ<1/20, writing m=P/n. In the centered Buchstab sum the actual part I_n(m) forces m prime: otherwise m≥n²>x^{1−2κ}, incompatible with m≪x^{1/2+κ}. In fact the literal least factor in a composite P at this height implies exactly two prime factors. For the proxy part B_n(m), on the balanced full cells its coefficient is O(1/(L V(W))) uniformly in κ, by the ordinary one-root upper/lower argument of Section 1 using a fixed tiny power cutoff independent of κ,b. Thus use (4) with k=2 and each variable ∼x^{1/2±κ}. Here micro cutoff θ0 and prime sieve cutoff θ1 can both be fixed small **independently of b and κ**, and let 0<b≤θ0 so that the Q cutoff x^b itself fits the level. The four positive combinations of actual or proxy centered terms with (2) are paid per box as follows, writing V_*≈L^−1 for a fixed-power prime sift:

* I_n times I_{x^b}(Q): X_A V_*² V(x^b)≪ X_A/(b L³).
* I_n times the proxy envelope: X_A V_*² V(W)·C/[b² L V(W)]≪X_A/(b² L³).
* B_n times I_{x^b}(Q): X_A V_* V(W)V(x^b)·C/[L V(W)]≪X_A/(b L³).
* B_n times the proxy envelope: X_A V_* V(W)²·C/[L V(W)]·C/[b² L V(W)]≪X_A/(b² L³).

In each B term the prime n is genuinely prime; the other factor m is only W-rough as in the original proxy. These are actual positive upper bounds on exactly the widened physical box and are not products of model counts. Their uniform constants are independent of b,κ within the stated ranges, apart from the displayed powers of b. There are O(κ L+1) such dyadic boxes, since n is in the stated balanced band and product ≍x determines only O(1) m dyads for each n dyad. Consequently even with arbitrary signed companion weights of modulus at most one,

    ∑_{n>x^{1/2−κ} actual tag; balanced m=P/n}
          a_x(u) class |I_n(m)−B_n(m)| J_Q
       ≪ b^−2(κ+L^−1) X_A/L².                               (5)

This deletes the *entire centered balanced tail* in the double Buchstab product, not merely its true semiprime Q-rough part. One can choose κ small after b and the fixed class. The pure actual-positive version with opposite I_b alone is the b^−1 bound already proved in the tensor R64 note. The new point of (5) is its simultaneous control of the companion original full-cell proxy and both signed parts. The symmetric Q tail follows identically. This does not yield a relative estimate for the remaining high semiprime interior.

## 4. True k-factor threshold strata and small-volume portions of exponent space

For each fixed k≥2 consider P with exactly k actual prime occurrences all ≥x^{1/k−κ}, for small fixed κ<1/(4k). Since product ≍x, every occurrence is ≤C x^{1/k+(k−1)κ}. Sum the absolute contribution of this actual stratum against J_Q. In (4) sieve every true factor at a fixed sufficiently small power independent of κ and, with b below the fixed cutoff, impose Q rough exactly to x^b. The per-box bound for Q's I_b contribution is O_k(X_A/(b L^{k+1})). For its W-rough proxy envelope it is O_k(X_A V_*^k V(W)·b^−2/[L V(W)])=O_k(X_A/(b² L^{k+1})). There are O_k((κ L+1)^{k−1}) possible boxes: choose the first k−1 factor dyads and the product range determines O(1) last dyads. Ordering/duplicate prime factors can only overcount for this upper. We obtain

    ∑_{P actual k-prime birth stratum} a_x(u) class J_Q
       ≪_k b^−2(κ+L^−1)^{k−1} X_A/L².                      (6)

For k=3, in particular, the genuine three-prime contribution near the one-third threshold has quadratic shrinkage. This is an absolute positive upper of actual near-threshold Buchstab excess; no claim is made that the other, smaller-Ω terms on the same n-window vanish quadratically, or that all W-rough proxies have this actual k-fold factor structure. They must be charged on their own physical supports. Prime squares may be included in this bound; removing them is not needed for the positive overcount.

More generally for each fixed b0,k the same argument gives an upper C_{b0,b,k} X_A/L^{k+1} on each actual all-k-prime box in the exponent simplex log m_i/log x≥b0, multiplied by J_Q. Use the micro/level choice δ0≪b0 and if needed a fixed smaller sieve cutoff for the opposite Q test as in Section 2. Hence the absolute weight of any union of N_box such dyadic cells is ≤C_{b0,b,k} (N_box/L^{k−1}) X_A/L², with an o(X_A/L²) aggregate rounding over the polynomial number of boxes. In particular removing small-volume angular sections or threshold slivers is legitimate in the true distribution. Arbitrary signed coefficients of modulus ≤1 obey the same absolute loss. This provides a compactness/tightness upper for actual k-factor Buchstab strata; extending the R63 exact centered equality to a positive-volume medium/high interior still requires the unresolved signed arithmetic input or a new true-prime extraction. It does not follow from this bound.

## 5. Independent diagnosis of the one-root Jacobsthal theorem (#021)

Primary OpenAI/math source: preprints/A-quadratic-bound-for-Jacobsthals-function-September-25-2026/build/sections/introduction.tex (blob 9fbc0cb6a34f8b13f6973fe5e281a9f3f55b2dae), tree.tex (ff67712177b5ccfacbef14dfeb9e81a788e952e3), functions.tex (89b88ffe8c0873d28452621c37a2186761afe4b0), inputs.tex (0500d8dc33f8b23e2e3137f684bba8049aa416ab). These state the paper's actual quantitative theorem h(k)≪k²/(loglog(3k))² and, crucially, its stronger one-root survivor estimate (Theorem thm:survivors): for z large, Y=floor(z²/(log z)²), any **one** prescribed residue class at each p≤z leaves at least c Y V₀/B² survivors, with w=(log z)/(loglog z)², B=log z/log w, V₀=∏_{p≤w}(1−1/p). This covers arbitrary class positions by CRT for one residue per prime; it is not a polynomial-mask theorem. No independent Lean replay is claimed here.

The mathematical difficulty of the two-root transfer occurs before the hardest inverse comparison. In tree.tex, simultaneous hits on the decreasing-prime tuple of product d give exactly one class modulo d, and the reference normalization is μ_d=YV₀/d. Consequently each prime child has harmonic weight 1/p, all-prefix mass ≪B, and the lower root has ratio r/B≈2. The functions.tex reference model uses the one-dimensional delay laws (sf)'=F(s−1), (sF)'=f(s−1) on the stated ranges, with f(2)=0, f'_ext(2)=e^γ, F(1)=2e^γ. This boundary derivative is used to produce the critical B^−2 margin.

For the two distinct forbidden classes 0,−2 at p>2, the corresponding decreasing-prime tree has two choices per active prime, hence 2^{ω(d)} distinct residue classes (or an explicit owner-label tree), child main weight 2/p and unrestricted prefix mass ≪B², not B. A dimension-two reference benchmark would naturally scale as f_i(r/b)/b², and differentiating in b forces the different delay law

    s f_i′(s)+2 f_i(s)=2 f_{i′}(s−1)

where the child is admitted. Already at the lower starting ratio s=2, importing the old functions would give left side 2e^γ versus required right side 4e^γ: even the leading reference recurrence fails. The old critical boundary positivity and error scales are not transferable by merely assigning a second residue label. The fundamental lemma in inputs.tex is stated for dimension up to two, but only at sufficiently large sieve parameter; it gives no new lower margin at this critical starting ratio. The single-owner progression stop adaptation discussed separately can be positive on its specified blocks, but a global two-root reference/stops decomposition still needs a new margin and arithmetic control, including mixed labels.

If an analogous quadratic gap upper for the fixed admissible two-root mask were proved, it would indeed prove twin infinitude directly. For n∈[X,2X−2] sieve both n,n+2 by all primes p≤√(2X+2), using the identical zero classes where p=2 and distinct classes elsewhere. Every surviving row has both values prime. There are k=π(√(2X+2))≈√X/log X such primes, so even O(k²) interval length is o(X); partition this physical dyad into disjoint subintervals of that length to obtain ≫log²X distinct twin lower endpoints. The actual #021 result does not supply this two-root lower. Applying its one-root theorem to n(n+2) is also invalid: those polynomial values are not a consecutive integer interval, and a survivor in the intervening ordinary interval need not be a polynomial value. This pinpoints the substantive new obstacle rather than treating a one-root positivity theorem as proof of the twin mask.
