# R92: a separate moving-mark carrier and stability of actual positive prime extraction

This note addresses the actual positive carrier and sieve side of the moving physical mark proposal. It does not change the original fixed-mark A, and does not prove the new moving ideal/physical graph contraction (that is a separate research input). We give a uniform carrier normalization, an independent Type I estimate under the allowed external Dirichlet GRH, balanced-box and parity stability, and an explicit sufficient moving Type II margin. Conditional on that margin, the original prime extraction gives genuine prime N1 with a higher rough composite-or-prime neighbor N2 on the SAME new carrier.

Primary source: OpenAI/math commit 0364b3e06d1c3b91010358658966a9ae79491f15, #011 build/sections/03-shifted.tex, 04-weights.tex, 05-type-ii.tex, 06-congruences.tex and 07-extraction.tex. The moving carrier is newly defined below; no fixed-parameter conclusion of those sections is naively asserted uniform. The external analytic input is Dirichlet GRH (project's public Dedekind ERH #384 specialization), the standard classical sieve/large-sieve/PNT inputs of #011, and the explicitly conditional moving signed Type II/graph estimate in sections 4--5. No new Lean replay or adjacent true-prime correlation is asserted.

## 1. Exact moving harmonic normalization and positive carrier mass

Keep the original ordinary bands Q_j, even fixed r0 labelled prime slots per band, original normalized coefficient a(v), disjoint group intervals P_g and fixed damping q=q0 in (0,1). Write L=log x, H=log L; there are O(H) groups with V_g=sum_{p in P_g}1/p bounded above and below by fixed positive constants. Their prime log-heights lie between L^a and L^d, for fixed 0<a<d<0.47 (the original a=1/10,d=2/5). Choose a new fixed small beta>0, let ell=floor(L^beta), and define

    W_ell(n)=prod_g q^(omega_g(n)-ell) (omega_g(n))_ell/V_g^ell,
    E(n)=(-1)^(sum_{p in union P_g} v_p(n)),
    A_ell(n)=W_ell(n) a(n_*) (1-E(n))/2,
    X_ell=sum_n A_ell(n) Psi(n/x).

Here (omega)_ell is the falling factorial, zero when omega<ell. This is exactly the marked weight formula of original sh:marked-weight, now as a separate moving sequence of carriers. The original fixed ell=1 weights are unchanged. Set

    H_Q=sum_v a(v)/v = L^O(1) with H_Q>=L^-C,
    H_P,ell=sum_{r:r_*=1} W_ell(r)/r.

We will take beta<a and beta<1-d, beta<1/2; these all hold for sufficiently small beta and will be useful below.

For a single group let

    Z_g(q)=prod_{p in P_g}(1+q/(p-1)),
    w_p=1/(p-1+q),    S_g=sum_{p in P_g} w_p.

Expanding a marked ordered list of ell DISTINCT prime divisors, its exact harmonic mass is

    H_{g,ell}= Z_g(q) V_g^-ell
                     sum_{distinct ordered p_1,...,p_ell} prod_i w_{p_i}.     (1)

Indeed the marked primes contribute 1/(p-1) via their positive exponents; the unmarked primes contribute 1+q/(p-1), and dividing these factors from Z_g gives w_p at a marked p. This agrees with the ell-th derivative of Z_g divided by V_g^ell. In particular there is no lost ell! in using the falling factorial rather than unordered subsets.

Uniformly S_g/V_g=1+O(exp(-L^a)); in independent ordered draws with law w_p/S_g the collision probability is O(ell^2 exp(-L^a)) by the pair union bound. Therefore

    H_{g,ell}=Z_g(q)(1+O((ell+1)^2 exp(-L^a))),
    H_P,ell=(1+o(1)) prod_g Z_g(q),       H_P,ell >= c>0,        (2)

with H_P,ell=L^O(1) and no moving factorial loss. In particular prod_g Z_g(q)<= (1+o(1))H_P,ell, a ratio needed in the positive balanced-box proof; the exact >= inequality used at ell=1 is not presumed at moving ell.

The normalized group law in (1) samples an ordered distinct marked list with the described harmonic law conditioned on distinctness. Given that list, the unmarked primes are present independently with probability q/(p-1+q), and given presence the exponent of each prime (including a marked prime) has law proportional to p^-k for k>=1, independently. In one group the unmarked harmonic mass remains bounded below, since deleting ell primes removes O(ell exp(-L^a)). Thus the probabilities of no extra present prime and exactly one extra present prime are each bounded below by fixed positive constants: the first is a positive product bounded below by exp(-C), the second is that product times a sum of q/(p-1) bounded below. Conditional on either such event, the probability all exponents are one is 1-o(1) (at most ell+1 present primes). These two events have opposite parity, independent of the parity of ell. Conditioning on the other groups proves the same fixed positive lower for the selected odd total group parity. The actual group multiplicity parity, not just distinct-prime-count parity, is used.

For group size control take delta=L^-d. Every group prime satisfies p^delta<=e. Repeating the identity (1) with p^-1 replaced by p^(-1+delta) bounds each tilted group mass by exp(O(ell+1)): the new unmarked Euler product is bounded and each normalized marked harmonic sum is bounded by an absolute constant to the ell power. Hence

    sum_{r_*=1} W_ell(r) r^-1+delta <= exp(O((ell+1)H)),
    sum_{r>x^sigma,r_*=1} W_ell(r)/r
          <= exp(-sigma L^(1-d)+O((ell+1)H))                  (3)

for every fixed sigma>0. As beta<1-d, the tail is exponentially small in L^(1-d). Since d<0.47, it also beats the original exp(O(sqrt L)) bound on the number of Wrough row divisors in the pre-Cauchy group-tail deletion.

Now use the actual harmonic-product identity

    X_ell=H_Q H_P,ell E[V R Psi(VR/x) 1_{E(R)=-1}],

where V and R are the independent normalized ordinary and group parts, respectively. The original #011 localization argument is uniform: for an upper bound leave one Q_0 slot free; conditional on the others its log must lie in an interval of fixed length, with harmonic probability O(1/L) at polynomial height. For the lower, retain the original fixed midpoint neighborhoods for a finite number of largest ordinary bands and a free Q_0 slot; the total lower ordinary height has the same geometric bound. Impose odd group parity and log R<=a fixed sufficiently small positive fraction of L. By the uniform parity lower and (3) this has positive probability uniformly in ell. The required fixed positive log interval for the free Q_0 slot then lies in its genuine band with uniform margin, exactly as the original mass proof. Thus

    X_ell asymp x H_Q H_P,ell / L,         X_ell>=x L^-C_A       (4)

with fixed constants independent of the moving ell. This is an actual positive weight on the supported integers, not a Cramer count.

Squarefree loss is also uniform. Ordinary repeated-slot probability is O(H L^-20), as before. In each group the conditional expected number of present primes is <=ell+C; the probability any exponent exceeds one is O((ell+1)exp(-L^a)) by the geometric exponent law. Multiplying the harmonic bad probability by x H_Q H_P,ell and using (4) gives

    sum_{u:2u not squarefree} A_ell(u)Psi(u/x)
       << X_ell L [H L^-20+(ell+1)H exp(-L^a)].                (5)

On the actual support u is a unit mod 6, the ordinary number of prime factors counted with multiplicity is the same even r0(j_x+1), and odd group multiplicity is selected. Hence Omega(2u) is even; after the genuine squarefree deletion that is also an even number of distinct prime factors.

Finally the pointwise bound really does grow. Since q^(omega-ell)(omega)_ell/V_g^ell <= (C(ell+1))^ell by maximizing the exponential times omega^ell, we have, with fixed C_W,

    sup W_ell <= exp(C_W (ell+1)log(ell+2) H)
                = exp((C_W beta+o(1)) ell H^2).                (6)

It is x^o(1), not a fixed power of L. This cost must be paid where the original argument used a pointwise carrier bound; it is NOT the harmonic normalization (2).

## 2. Actual Type I: uniform unit-class remainder, including low multiplicity

The original congruence theorem 06-congruences.tex deletes one designated Q_0 slot exactly, leaving the true coefficient b(r)=W_ell(r)(1-E(r))/2 a^-(r_*). Its bound is exp(O((ell+1)log(ell+2)H))=x^o(1) by (6); the two actual dyadic heights P,R after deleting that one slot satisfy P,R>=x^c, PR~x for a fixed c>0. Removing the slot changes neither group parity nor group weight. The original factorization identity includes repetitions.

For fixed vartheta<1/2, define r(d,c) on odd squarefree moduli d<=x^vartheta and any reduced class c by actual A_ell Psi count minus X_ell/phi(d). Split its exact character expansion into nonprincipal and explicit principal unit-content correction, as in cg:characters. Under the allowed external GRH, the nonprincipal sum is actually power-small:

    sum_{d<=x^vartheta squarefree odd} max_{(c,d)=1}
                    |nonprincipal part of r(d,c)| << x^(1-epsilon0)        (7)

for some fixed epsilon0>0. Here is the uniform argument. Decompose each induced character into primitive conductor f>1 and complementary coprime squarefree h; the outer sum over h with weight 1/phi(h) is O(L). For f>x^nu with any fixed sufficiently small nu>0, follow the original multiplicative large-sieve calculation after smooth Fourier separation. On a conductor dyad F it gives

    x^(1+o(1)) (1/F+1/sqrt P+1/sqrt R+F/sqrt x).

There are logarithmically many dyads and F<=x^vartheta with vartheta<1/2. This has fixed power saving for F>x^nu. The exp(o(L)) coefficient in (6) does not remove that saving. For 1<f<=x^nu, use GRH for the genuine long Q_0 prime interval with fixed r, by explicit formula and partial summation of the smooth cutoff: O(sqrt P L^C). The mask excluding primes dividing h deletes only O(1), since the Q_0 primes have fixed positive polynomial lower height. Summing r gives x^(1-c/2+o(1)) per character; conductor sum with weight 1/phi(f) is O(x^nu). Choose nu<c/4. The h sum, dyads and the x^o(1) weight bounds leave a fixed power margin. The triangle bound is uniform in the reduced residue, proving (7). No effective moving-modulus SW assertion is required.

The principal correction is counted, not approximated by the nonprincipal estimate. For the original needed multiplicity tau(d) one has sum_{h<=x^vartheta} mu^2(h)tau(h)/phi(h)<<L^2. The same union over actual p|u gives

    sum_{d<=x^vartheta squarefree odd} tau(d) max_c |principal correction|
       << X_ell L^2 sup_{u in support} sum_{p|u} 1/(p-1).

There are only O(H) ordinary slots, each prime >=L^20; distinct group primes, regardless of the moving mark count, are >=exp(L^a), and there are at most O(L/L^a) of them on u~x. Thus the supremum is O(H L^-20)+exp(-L^a+O(H)). In particular the principal correction is O(X_ell H L^-18). Since tau(d)=x^o(1) uniformly for d<=x^vartheta, (7) survives its insertion with a slightly smaller power saving. We conclude

    sum_{d<=x^vartheta squarefree odd} tau(d) max_{(c,d)=1}|r(d,c)|
         << x^(1-epsilon1) + X_ell H L^-18.                    (8)

This is precisely the multiplicity needed in the two-neighbor sieve of R27/R87. If a larger fixed tau(d)^C multiplicity is used the nonprincipal estimate still has power saving, but the same principal bound has H L^(2^C-20) instead; do not assert arbitrary-log accuracy for every such principal correction. The two-neighbor expansions below only need tau(d), and the separate balanced lattice remainders do not use (8).

## 3. Moving balanced pair estimate with the old uniform constant

Use the original micro split, 07-extraction.tex ex:micro-choice, fixed before kappa or b1. For an assignment take the full ordered micro tuples and now an ordered DISTINCT ell-mark list from each group. Let D1 be their product and lambda the original micro factorial weights times prod_g V_g^-ell. The micro product is <=x^(1/25), and the total group mark logarithm is O(ell H L^d)=o(L). Therefore, for all sufficiently large x uniformly for the moving sequence,

    D1<=x^(1/20),
    sum_assignments lambda/D1 <= H_Q^mic << H_Q,
    sum lambda << x^(1/20) H_Q,        sum lambda D1 << x^(1/10)H_Q.       (9)

Indeed the sum of distinct ordered marks' independent harmonic weights per group is <=1; never insert an ell! normalization instead of the falling factorial's ordered list. In the random mask ban every non-group micro prime <=x^theta (and other odd non-group primes that low) outside D1, and independently ban each group prime not dividing D1 with probability 1-q. Summing compatible micro multisets and actual mark lists recovers the W_ell damping q^(omega-ell s_P); repetitions of prime powers in the integer do not change the number of unmarked distinct hits. Dropping the macro-slot contribution only enlarges the weight, since its factorial coefficient is <=1. The positive mask majorant of ex:positive-majorant therefore holds literally for A_ell.

For each fixed assignment/mask, the original actual box CRT with base mn=1 mod D1 has phi(D1) residue pairs regardless of squarefreeness. At a prime l not dividing D1, the old product-zero and product-one forbidden residue counts are 2l-1 and l-1, disjoint, with density <=7/9 and <=3/l. The same uniform fixed-depth block upper lemma applies. Its product is bounded by

    C V(W)^2 V(x^theta)
        prod_{l|D1}(1-1/l)^-3
        prod_{allowed group l not|D1}(1-1/l)^-1.

The first correction is bounded uniformly because all factors of D1 exceed L^20 and log D1=O(L). The mask average of the final product is <=prod_g Z_g(q)<=(1+o(1))H_P,ell by (2). Hence the original main bound after summing (9) is

    C x V(W)^2 V(x^theta) H_Q H_P,ell << X_ell V(W)^2.

The exact lattice error of ex:box-error is unchanged; after (9) its total is <=L^C H_Q(x^.64+x^.20)=o(X_ell V(W)^2). This is a power-saving estimate from the actual D1d lattice, independent of the enormous moving pointwise maximum (6). No factor measuring the number of moving group marks is left in the balanced main constant. Thus the genuine balanced box constant is uniform in ell; this is essential to preserve a fixed balanced margin kappa and fixed b1 in the eventual extraction.

The same positive box calculation works with the R27/R87 upper polynomial U2 for N2=mn+2 roughness, at the new cutoff

    y=exp(xi ell H^2),    xi>0 sufficiently small fixed.            (10)

Since beta<a, y is smaller than EVERY group prime for sufficiently large x, and since beta<1/2 also y<W. At l<=y, l>=5, l not dividing D1, old product-zero and product-one exclusions leave (l-1)(l-2) residue pairs; product -2 forbids l-1 of these, density 1/(l-2). If l|D1 its new density is zero, and the ratio correction product is bounded as before. This dependence on actual assigned primes is not discarded. Split the old box upper polynomial into primes <=y at moving depth h_low and primes >y at the original h=2. Use h_low an even integer of order C_h (log y+H^2), where C_h is fixed large. If U2 uses the original fixed h2 and log-halving blocks, then its support and supremum are <= y^(4 h2+4). The imported block lemma's relative gap is O(exp(-h_low)); after multiplying by this supremum it is still negligible relative to K2(y)=prod_{5<=p<=y}(1-1/(p-2))~const/log y. The support of the moving low polynomial has log size O((log y)^2+H^2 log y)=L^(2beta+o(1))=o(L); all lattice moduli remain at combined level x^(10theta+o(1)). The actual lattice error after (9) is still power-small compared with X_ell V(W)^2 K2(y). The high old mask expectation is bounded by (2) exactly as above, and the new U2 expectation is at most a fixed multiple of K2(y). We obtain the genuine positive box upper

    sum_{actual box, mn=2u+1, m,n Wrough}
                   A_ell(u)Psi(u/x) U2(2u+3)
        <= C_box' X_ell V(W)^2 K2(y),                          (11)

where C_box' is fixed independently of ell,kappa,b1,S1,xi and the later h2 (for h2 sufficiently large). No marked profile has been replaced by an independent state. Dyadic summation over the balanced band costs O(kappa L+1) just as before.

## 4. Actual moving-cell proxies and a sufficient graph-margin inequality

The ordinary full-cell proxies I_pr,B_pr and I_gamma,B_gamma of #011 §07 do not depend on the carrier. Their coefficients remain bounded by one by exact full-cell normalization. We record the needed moving-range condition rather than silently insert a moving parameter into a fixed proxy theorem.

Let the required row-discrepancy modulus and Mellin height be <=L^{B_x}, where B_x H=o(sqrt L). Choose actual full log-cell width Delta=L^-S1, S1>2B_x+3 and S1 H=o(sqrt L); all cells in the same fixed polynomial factor-height ranges have lengths Y exp(-o(sqrt L))=Y x^o(1). The exact Wrough denominator is (1+o(1)) Delta Y V(W) by the ordinary degree-O(H^2) consecutive Bonferroni sums and true CRT rounding (total log level O(sqrt L H^2)=o(L)). For a nonprincipal character with modulus below W, the actual Wrough integer character sum on any interval of a dyad [Y,2Y] is O(Y W^-1/2 L^C) by separating repeated primes >W (cost O(Y/W)), fixing all but the unique largest prime and using GRH on its actual interval, then summing sqrt(Y/a) over a<=2Y/W. The same holds for the stronger I_gamma cutoff and for the prime test. The coefficients c_I<=1 are fixed on each full or partial cell. Summing across L^O(S1) cells and partial summation at times <=L^{B_x} costs exp(O((B_x+S1)H))=exp(o(sqrt L)); thus the nonprincipal discrepancy beats L^-B_x. Principal centering is exact on each full cell for unweighted differences, and inserting m^-1+it costs O((1+|t|)Delta) per normalized dyad, including the two partial-cell errors. Hence the true moving proxies have the same discrepancy as the original, at this explicit moving range. Their numerator density formulas are unchanged: GRH prime interval count in the moving full cell, and for fixed lower exponent gamma the finite prime-factor product integral, fixing all but the largest prime and summing GRH errors O(Y x^-gamma/2 L^C), which is negligible relative to Delta Y/L. These are the same ordinary fixed-gamma densities D_gamma and C_pr, with their original constants and strict bin margins. None involves ell. This is the earlier R86/R87 proxy argument with the stated general range, valid whenever the proposed graph's required B_x satisfies it.

For the signed Type II part, we give a sufficient concrete margin, NOT a proof of the moving graph hypothesis. Suppose an actual moving-mark full-profile raw shifted correlation theorem is proved for the ORIGINAL invariant cores with the new W_ell and common parity, the true centered proxies just described, all required subpower shifts, moduli and retained Mellin frequencies, with harmonic bound

    exp(-g ell H^2),     g>0 fixed.                                (G)

The bound must be uniform for the actual fixed-log ordinary coefficient sizes; the moving group W_ell is already in the harmonic correlation itself. It must admit the shifts and frequency/modulus range exp(C ell H^2) below, including the small second-mask allowance, and its required row B_x must satisfy the preceding o(sqrt L) condition. This is the precise external remaining moving graph input. The old fixed-ell theorem alone does not imply (G).

Set the original smooth allocation target instead to

    E=U exp(-K ell H^2),      K>0 fixed.

This is a subpower factor, so on the usual fixed polynomial factor ranges its available logarithms still suffice after discarding the large group part by (3). The original allocation invariant, complete ordinary slots, and final e-range E L^-C_s<=e<=E are unchanged (the target log E affects the separated phases only by a scalar). Branch count and allocation Fourier total variation still cost fixed log powers because ordinary slots number O(H). The pre-Cauchy tail can be truncated at frequencies exp(C_f ell H^2) with fixed-order smooth decay, paying (6) and the original divisor bound. The discarded group part is negligible by (3), since 1-d>1/2 and beta<1-d.

The Cauchy prefactor EV is x exp(-K ell H^2), up to fixed log constants (the ordinary outer a_e bound remains fixed-log). The original positive diagonal bound using the actual h coefficient and fixed divisor moments, now with (6) squared, contributes at most

    x^2 exp[(-K+2 C_W beta+o(1)) ell H^2]                         (12)

to the square of the linear sum, enlarging C_W for fixed geometry if necessary. This displays explicitly the new pointwise moving cost, rather than using the old L^C bound.

The actual nonzero off-diagonal shift and height satisfy |k|<=exp(K ell H^2+O(H)), Z<=x exp(K ell H^2+O(H)), as in #011. The fixed-dimensional pulled-back smooth derivatives at each fixed order have bounds exp(O(K ell H^2)) with the constant linear in the derivative order. They yield Fourier L1 separation cost exp(C_sep K ell H^2) for a fixed C_sep, and a cutoff at exp(C_freq ell H^2) with relative negligible tail by sufficiently many FIXED integrations by parts. The positive post-Cauchy absolute bound of the original divisor-moment argument now carries (6) squared, an additional exp(O(beta ell H^2)) accounted for in the tail precision. These errors can be made exp(-A ell H^2) for any desired fixed A by increasing fixed derivative orders and the allowed frequency margin; no moving-order derivative bound is used. Summing the actual shifts and Z cells and multiplying EV, hypothesis (G) gives the off-diagonal contribution to the square bounded by

    x^2 exp[(-g+C_off K+o(1)) ell H^2],                           (13)

for a fixed C_off depending only on the original smooth geometry and number of separated coordinates; the correlation already includes W_ell. Thus a sufficient strict condition is

    2 C_W C_off beta < g,       2 C_W beta < K < g/C_off.          (14)

With fixed margins in (14), the genuine original Type II sum on the moving carrier is O(x exp(-b_II ell H^2)) for some fixed b_II>0, absorbing the original fixed-log outer costs. The same applies to an inserted odd mask d|mn+2 with d<=exp(b_s ell H^2), for sufficiently small fixed b_s, if (G) and its moving row-discrepancy range cover those additional characters: expand that mask by the exact normalized unit character sum and retain its coefficient sum one. Neither the diagonal nor the positive carrier estimates then worsen. Equations (12)--(14) explain how a conjectured ideal gain proportional to ell times log(m/ell) in the L-exponent could beat the real O(ell log ell H) absolute costs by choosing beta small, PROVIDED its physical transfer actually establishes (G) with the required uniformity. We do not identify the ideal norm with (G).

## 5. Conditional actual positive extraction at the moving cutoff

For extraction assume the Type II conclusion just stated for actual tests and masks, whether obtained via (G)--(14) or another valid proof. We now use only (4),(5),(8),(11), the unchanged ordinary proxy density and centering input, and the original positive sieve argument, checking its moving errors.

Choose the uniform balanced-box constant of section 3 first, then fixed kappa sufficiently small, then fixed b1 sufficiently small, and a finite gamma mesh on (b1,1/2-kappa] exactly as original #011: the Riemann sum of D_gamma(1-t) is <=D_b1(1)-1+1/10 and D_b1(1)<=e^-gamma_E/b1(1+O(e^-c/b1)). Choose the fixed second upper block depth h2 sufficiently large after b1, making its O(e^-h2)/b1 error a small fixed fraction. Only after the moving Type II margin is obtained choose xi>0 in (10) so

    (4h2+4)xi < min(b_s,b_II/2).

Then the signed upper polynomial U2 on N2 has support and total term count <=exp((4h2+4)xi ell H^2); each squarefree coefficient has absolute value <=1. All actual I_pr or I_gamma proxy replacements, including the two consecutive replacements in the balanced pair sum, can be made with U2 inserted: each mask has the just-established Type II bound, and summing absolute terms leaves O(x exp(-b_II ell H^2/2)) times fixed-log dyad costs. This is o(X_ell/(L log y)) by (4). The aggregate U2 supremum is NOT inserted as a bounded Type II coefficient.

The initial joint positive sieve is literal in the actual unit classes of u: at p>=5 both N1,N2 zero classes are distinct units, at 3 the latter is impossible. The density product is V1(x^b1)K2(y); since y=x^o(1)<x^b1 for large x, its original fixed-depth block support remains below x^vartheta. Expanding each union term costs at most tau(d) in (8), so its whole remainder is o(X_ell/(L log y)), even with the growing y here. The initial sifted main thus has exactly the old lower coefficient times K2(y).

For the unbalanced subtraction, n is an actual prime in a fixed bin x^gamma<n<=x^gamma', n>W. Use the positive upper block U_W to replace exact W-avoidance of N1 in the upper bound with U2. Raise the even depth to h_W comparable to C_h(log y+H^2), C_h fixed large, to ensure exp(-h_W) sup U2 is negligible relative to K2(y). The full additional level is

    W^O(h_W) y^(4h2+4)=exp(L^(1/2+beta+o(1)))=x^o(1),

since beta<1/2. Thus nd stays below x^vartheta in the original strict unbalanced ranges, and n is uniquely recovered as the only prime factor exceeding W; nonzero union choices of the two zero predicates cost at most tau(d) just as R27. The remainder (8) again suffices. In the exact local model, replacing U_W by true W-avoidance now incurs the relative gap times sup U2 already paid; conditioned on W-avoidance the second bad density is exactly 1/(p-2) at p>=5 up to y. The expectation of U2 is at most (1+O(e^-h2)) K2(y). Thus the original fixed-bin integral upper coefficient for the unbalanced composite subtraction survives, multiplied by K2(y), with the same fixed h2 error as R27. No new distribution of a genuinely prime complement is presumed.

For balanced pairs, (11) and both valid proxy replacements bound their true composite weight with N2 rough by

    C_bal'(kappa+1/L) X_ell K2(y)/L + o(X_ell/(L log y)).

The constant was uniform before choosing kappa. This bounds actual semiprime composites of N1, including repeated factors. The original strict lattice power margins pay the new moving low levels; all assignments and their mask harmonic normalizers were summed in section 3, not estimated by the moving pointwise maximum.

Therefore the original subtraction of the unbalanced and balanced sectors, with fixed positive gap, yields

    sum_{u: N1=2u+1 true prime, P^-(N2=2u+3)>y, 2u squarefree}
          A_ell(u)Psi(u/x)  >> X_ell/(L log y).                  (15)

The squareful loss (5) is negligible at this scale since log y=O(ell H^2), beta<a<1/2. Every surviving predecessor has the actual even prime-factor parity. By (4),(6), this supplies x^(1-o(1)) distinct genuine prime N1 rows in each sufficiently large slab, under the stated signed Type II input. It is not yet a two-true-prime extraction: y remains subpower. Here is the explicit one-variable upper bound on the true two-prime weight. After the positive D1 assignment and random mask of section 3, write u=D1 v with v in a fixed-ratio interval of length O(x/D1). At primes l<=x^theta not dividing D1, the bad conditions are v=0 if banned, 2D1 v+1=0 and 2D1 v+3=0. For l>=5 these are distinct when present and all have unit leading coefficients. Ignore the finitely many small primes at fixed cost. Both true prime conditions force avoidance for these l. The local product is bounded by C V(x^theta)^3 times prod_{l|D1}(1-1/l)^-3 times the random allowed-group product of section 3 (at allowed l only the two affine zeros are required). Its average is <=C V(x^theta)^3 H_P,ell using (2). Each squarefree CRT count has main x/D1 times its local density and rounding O(3^omega(d)); the fixed-depth block upper has level D=x^(10theta), with theta from the strict micro choice. Summing its remainders gives O(D L^C) per assignment, and the absolute assignment total in (9) makes this O(x^(.05+10theta)L^C H_Q), power-small compared with X_ell/L^2. Summing the main via sum lambda/D1<=C H_Q gives O(x H_Q H_P,ell/L^3)=O(X_ell/L^2), uniformly in ell. Thus the true two-prime weight has this upper bound. Thus true twin rows are negligible compared with (15), since log y=o(L). This is a stronger actual rough-neighbor supply if the moving graph margin holds, not twin infinitude.

The existing fixed-mark carrier and its previously audited superlog extraction are unaffected. The nontrivial missing input for this separate moving carrier is (G), or an equivalent actual moving signed Type II theorem with the margin in section 4. All uniform positive mass, harmonic, parity, principal-correction and balanced constants above are proved without assuming such signed cancellation. In particular the positive gap itself does NOT degrade like the moving pointwise W_ell maximum; that latter cost is explicitly isolated in (12)--(14), to be beaten by a genuine physical graph gain, not merely an ideal norm.
