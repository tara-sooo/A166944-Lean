# Uniform prescribed polynomial predecessor padding on the genuine exact-profile Chen source

We strengthen routing's exact tracked moving-predecessor Chen source (R100, `actual-chen-supply-with-exact-moving-low-predecessor-profile.md`, and its independently prepared polynomial-cutoff block extension). The new conclusion allows a **prescribed actual polynomial product** of untracked ordinary prime tags to divide the same predecessor, each with exact valuation one. We prove both a uniform relative lower for each sufficiently small allowed polynomial product and a weighted aggregate with a slightly larger budget. The proof includes the joint block-mask normalization needed for polynomial tracked cutoffs; it does not assume the new cutoff theorem as a black box. The full original top ordinary profile, or a prescribed total predecessor parity, is not obtained.

External inputs: the ordinary Dirichlet GRH consequence of the published ERH used in the project; classical linear-sieve lower/upper f,F bounds and the elementary Chen subtraction, with the constants and triple region in Lewulis, *Chen primes in arithmetic progressions*, arXiv:1601.02873v4, Lemma 1.5 and §§4--6. We use routing R100 §2's power-saving ordinary triple-product AP theorem under GRH, whose proof splits conductors and uses the actual polynomial-height middle prime, not a weighted shifted-prime distribution. The present argument does not invoke ordinary Chen as though it were automatically uniform in arbitrary predecessor weights. All moving-mask remainders are paid explicitly.

## 1. Actual profile, extra tag products and assertion

Write p in [x/2,x-2], p==11 mod12, u=(p-1)/2, N=p+2<=x. Set L=log x,H=log L, ell=floor(L^beta) with the existing moving carrier beta and group geometry. Choose a small fixed positive exponent zeta later. Keep precisely the original ordinary bands whose maximum prime logarithm is <=zeta L, the complete original moving group palette, and forbid all other primes 5<=r<=x^zeta. (If desired this includes the old small-prime ban below L^20.) The original ordinary and group palettes are disjoint. Since zeta is fixed and all group primes are subpower, every group is retained for sufficiently large x.

In each retained ordinary band choose r0 distinct primes, with r0 the original fixed even arity. In each group choose ell distinct primes, changing one prescribed group's count to ell+1 if needed to make the total group count odd. Let d be the squarefree product of all the choices, and D their actual collection. A real row has tracked profile d when all these valuations are one and every other prime 5<=r<=x^zeta divides u zero times. Let lambda_d be the original nonnegative moving group weight on these exact group counts (ordinary squarefree slot coefficient one), exactly as in routing R100. The tracked profile cells are disjoint.

Now prescribe an actual squarefree positive integer a, coprime to the tracked prime universe, with all its prime factors at polynomial heights

    x^tau <= r|a,       a<=x^rho,       0<tau<=rho<1/8.          (1)

We allow a=1 as a special case. The new primes can be chosen in specified omitted ordinary bands, or in any actual prescribed prime intervals satisfying (1) and the disjointness condition. In particular each r|a is >x^zeta, and the number of distinct padding factors is <=rho/tau, a fixed bound. Require v_r(u)=1 at all r|a, in addition to the exact d profile. Other primes >x^zeta are untracked. These are literal conditions on the SAME integer u, not new nodes obtained by multiplying a root after checking N.

Choose small fixed rho,zeta after the Chen margin, as quantified below. For every such prescribed a, uniformly, the genuine log-prime weighted count of these rows with Omega(N)<=2 and P^-(N)>=x^(1/8) is

    >= c x/L * H_(d,a),
    H_(d,a) = sum_{d in D} lambda_d P_d/phi(d) *
                   [1/phi(a)] prod_{r|a}(1-1/r),              (2)

where c>0 is fixed and

    P_d=prod_{5<=r<=x^zeta, r not|d}(1-1/(r-1))
                               prod_{r|d}(1-1/r).             (3)

Thus unweighted-by-log moving mass is >=c' x/(phi(a) L^C) for a fixed C, and the number of actual roots is >=x/(phi(a) x^o(1)). This is a positive relative statement for an individual prescribed padding product, not just an existence/concentration over choices of a. In all cases N is prime or is the product of two actual primes both at least x^(1/8).

For a prescribed family A of these padding products and arbitrary nonnegative coefficients w_a<=1, the summed marked lower has right side c x/L times sum_a w_a H_(d,a). In this aggregate version one may drop the small-individual-exponent error condition rho<eta/4 below, retaining the modulus-budget condition and assuming

    sum_{a in A} w_a/phi(a) >= x^(-eta/2),                     (4)

where eta>0 is a fixed power-error exponent of the selected ordinary AP theorem. The root multiplicity for distinct pad labels is <=2^(1/tau+O(1)): the same physical predecessor u contains only O(1/tau) prime factors at these heights. Therefore the aggregate positive mass, up to a fixed factor, is genuine root mass for the union (also with weight w_a<=1); no disjointness of different padding labels is assumed.

For the old harmonic normalization, sum_d lambda_d/phi(d)>=L^-C by R92/R100's ordered distinct group-prime reciprocal calculation and the ordinary per-band reciprocal factors. Also P_d>=L^-C by Mertens and (3). The exact pad-valuation factor is 1+o(1) uniformly (a has bounded arity, primes>=x^tau). The largest individual lambda_d is exp(O(ell log(ell+1) H))=x^o. These facts will pay every relative error in (2).

## 2. Block masks at polynomial cutoff, and uniform omission at the actual Chen scale

The selected positive predecessor congruences p==1 (d a), p==11 (12) are exact and have reduced classes. For each selected d prime the extra forbidden event is p==1 mod r²; at any other tracked prime r>=5 it is p==1 mod r. For prescribed pad primes s|a the extra event is similarly p==1 mod s². All these events must be absent. Write M for the predecessor exact-mask indicator given the selected positive pins.

Partition the tracked primes by their logarithm in the disjoint bands

    zeta e^(-j-1) L < log r <= zeta e^(-j)L,   j=0,1,...,

stopping at the bottom (merge any bounded initial prime range into the bottom block). Their reciprocal hazard sums under the AP local model are uniformly O(1), by Mertens. The number of blocks is O(H). On block j use consecutive even/odd Bonferroni upper/lower polynomials U_j,L_j of even degree R_j=R+2j and preceding odd degree, with R a fixed sufficiently large even integer. Let

    U_M = prod_j U_j,
    L_M = U_M - sum_j (U_j-L_j) prod_{i!=j} U_i .

These become multiplied by the exact nonnegative pad-square-absence factor, which is a fixed finite product of 1 minus a literal; its expansion uses at most one extra s for every s|a and has x^o coefficient multiplicity. Both are pointwise U_M>=M>=L_M and U_M>=0. Nothing is assumed about the sign of L_M.

We need a relative bound on the gap, not merely a small absolute predecessor probability multiplied by the absolute coefficient sum of a different sieve. The following argument is uniform in the actual selected d,a and also works in the switched ordinary triple-product AP model.

Let Y be the complete vector of target sieve hit bits (N==0 mod r in the prime-root AP model; p==0 in the switched n=N model, i.e. n==2). At r not selected in d,a and r>=5, the forbidden predecessor class and the target hit class are different reduced classes. Conditional on Y_r=1 the predecessor event is impossible; conditional on Y_r=0 its probability is 1/(r-2). Without conditioning it is 1/(r-1). At r|d or r|a the target event is already impossible and the extra forbidden predecessor lift has probability 1/r. In the switched model this is exactly the same calculation, replacing p==1 by n==3 and the target hit by n==2. The conditional predecessor events at distinct primes remain independent in this CRT model; this is a calculation of the AP MAIN, not independence assumed about the actual prime counts.

For ANY value of the full target hit vector, each predecessor block has total hazard <=C and its no-extra-event probability >=c_0>0, since each event has conditional probability <=1/(r-2) and r>=5. Thus its conditional gap expectation is at most C^R_j/R_j!, by the positive next-degree elementary symmetric sum. Let epsilon_j=c_0^-1 C^R_j/R_j!. Then sum_j epsilon_j becomes as small as desired by taking R large fixed. Independence across the distinct blocks gives, uniformly in all the target hit bits,

    E[U_M-L_M | Y] <= epsilon E[M | Y],                        (5)

for arbitrary small fixed epsilon (absorb prod_j(1+epsilon_j)). The same bound includes the pad-square-absence factor: conditional on all Y the selected-pad higher-lift events are independent of the other blocks, both sides multiply by their exact common avoidance factor. This handles the uniformly positive model errors at the natural target density, even if the tracked model mass is itself as small as an inverse power of L.

For the target roughness indicator I and its ordinary dimension-one lower/upper polynomials L_N,U_N (nonnegative upper), the elementary vector bound is

    M I >= L_M U_N + U_M L_N - U_M U_N.                         (6)

The right side is <=M U_N+U_M I-U_M U_N <= M I. In the model, the difference between M L_N and the right side is

    (U_M-M)(U_N-L_N)+(M-L_M)U_N
           <= (U_M-L_M)(2U_N-L_N) .

The last multiplier is a nonnegative function of the target hit bits. Thus (5) gives model error <=epsilon E[M(2U_N-L_N)]. For an upper use M I<=U_M U_N, with model excess <=epsilon E[M U_N]. These normalized errors are small relative to the genuine target reference after conditioning the tracked predecessor, rather than an absolute bound obtained by ignoring the other target sieve. This also covers the extra target q pin in A2, by conditioning that bit first; its prime q>=x^(1/8) is outside all tracked and padding primes.

The target local density after exact model predecessor conditioning is therefore

    g_(d,a)(r) = 0                       if r|6 d a,
                 1/(r-2)                 if 5<=r<=x^zeta, r not|d,
                 1/(r-1)                 otherwise r>=5.      (7)

The exact conditional predecessor factor is P_d prod_{s|a}(1-1/s). The model target sieve product V_(d,a)(w) for fixed-power w>=x^(1/8) equals the routing R100 main twin product times the fixed correction from the tracked primes. The correction excluding s|a, or selected d primes, is 1+o(1) uniformly apart from that common correction: all selected d primes are >=L^20, their log product O(L) gives sum_{r|d}1/r=o(1), and pad primes are polynomial-height. Relative dimension-one product conditions hold uniformly: the difference between 1/(r-2) and 1/(r-1) is O(1/r²), omitted primes only reduce the upper product. In particular the actual scalar linear-sieve upper and lower model bounds give E[M U_N], E[M(2U_N-L_N)] bounded by a fixed constant times the exact model predecessor factor and V_(d,a), for every sieve parameter in the fixed compact ranges used below. Here for A1 the usual f(s)>0 lower suffices to bound the latter difference; A2,A3 require only the upper. This verifies the needed natural-scale error in (6).

## 3. Genuine modulus capacity and summed AP errors

Let the ordinary Chen divisor level be D0=x^(1/2-2sigma) with fixed small sigma>0 and z=x^(1/8), so the classical positive margin persists as sigma decreases. For the combined maximum modulus choose theta=1/2-sigma. The true selected ordinary d product has log at most C r0 zeta L plus the group o(L), because the original band logarithmic heights are geometric. A nonzero monomial of either predecessor polynomial uses at most R_j extra distinct primes in block j, with squared selected prime events using exactly one additional exponent. Hence its total extra log modulus is at most

    zeta L sum_{j>=0}(R+2j)e^(-j) <= C_R zeta L.              (8)

There are O(H) explicit terms in the outer sum defining L_M. Combining the two positive selected products, pad squares, predecessor block expansions and target divisor index k (for A2 including its distinguished pin q) gives an actual modulus

    12 d a e k e_a,
    where e_a|a, e encodes the block-event subset, k<=D0.

All actual overlaps are literally merged; e may share a selected d prime for its square lift, e_a accounts for a square lift. Contradictory target and predecessor residues at a common prime give zero. Therefore its logarithm is bounded by

    [1/2-2sigma + (C r0+C_R)zeta +2rho + o(1)] L.

Choose zeta and rho so that (C r0+C_R)zeta+2rho<sigma with fixed strict slack. The entire aggregate progression modulus is <=x^theta. This is compatible with a genuinely fixed positive polynomial zeta and a prescribed macro tag product; it does not require the number of d or a choices to be subpower.

Indeed, for any actual modulus M0, each d,a,e,k,e_a is a divisor of M0. Block event subsets are determined by e (each prime has one extra event, its block is determined by its height) and the fixed d choice. The choices of d,a and all divisor factors, and if applicable specified A2 q|k, have multiplicity <=tau(M0)^C0 for a fixed absolute C0 independent of the number of blocks or prime slots. The O(H) choices of the gap block and fixed polynomial coefficient factors add x^o. The actual lambda_d and w_a are <=x^o. Incompatible systems are zero, and the remaining class count multiplicity is included in this divisor-index multiplicity. Thus the ordinary prime AP GRH sum and routing R100 §2 triple-product AP theorem at theta give aggregate absolute error O(x^(1-eta+o(1))) for fixed eta>0 (take the smaller exponent and also reduce eta below 1/16). This estimate is valid simultaneously for any fixed a, and for the whole prescribed weighted family. There is NO multiplication by the number (potentially polynomial) of candidate d,a or e products. The modulus cost and the representation cost are distinct.

In comparing triple AP principals with the total ordinary triple-product count, all triple factors exceed or equal x^(1/8), whereas d,a and the block-event primes are strictly below. A lost coprimality is thus only at k. The absolute harmonic sum of the target divisor indices sharing one of the three triple primes is O(L^C x^-1/8) by first selecting that factor and summing the remaining reciprocal totients. The absolute local harmonic sum of the predecessor polynomials, conditional on each d,a, is <=L^C by the total O(H) hazard; the extra pad-square expansion has fixed arity. Summing over d,a harmonically and multiplying by at most the factor L for the root's log prime weight gives a power-small relative error in the true main scale. This is the same principal-unit correction as in routing R100, now with genuine polynomial d and a and root patterns at their actual prime positions.

For the square term A4 in Chen's inequality the number of ordinary integer multiples q²|N for q>=z up to x^(1/3) is O(x^(7/8)+x^(1/3)). The actual p can realize at most tau(u)^2 choices of the ordered pair d,a satisfying the positive pins (a set of pad indices and a set of tracked indices); each has weight <=x^o, even before exact absence. Thus weighted square loss is O(x^(7/8+o(1))), also in the aggregate. We have reduced eta enough that this fits the same error envelope.

The main scale (2) is >= x/(phi(a) L^C) for every individual a. For uniform relative positivity choose additionally rho<eta/4, so the total absolute error is o(x/(phi(a) L^C)) simultaneously for all permitted a, not merely for almost all a. For a weighted aggregate the same comparison follows from (4), regardless of the individual a's lower main. This explains why the uniform and aggregate exponent budgets differ. The ordinary AP theorem is used only at its actual fixed positive level theta<1/2, never as a theorem on two already-prime affine forms.

## 4. Actual Chen subtraction with padding

In routing R100's notation, the normalization for log-prime weighted Chen on a fixed (d,a) is an absolute bounded positive constant times

    Z_(d,a) = (x/L) lambda_d P_d/phi(d) *
                        (prod_{s|a}(1-1/s))/phi(a),

with the same common local correction from the tracked small primes in all four terms. Sum this normalization over d, or over the positive a family. For A1 apply (6) to the lower N sieve at z; its exact conditioned model main is (8 f(4)-small) times the normalization. For A2 use the upper at level D0/q for each specified z<=q<=x^(1/3), and U_M U_N as the genuine positive predecessor upper. Its main is <=(8 J2+small) times that normalization, J2=(exp(gamma_E)/2) log6, since the q density is unmodified by any tracked or pad pin q >=z. The errors from §2 are bounded by a fixed multiple of epsilon times the main normalizations, uniformly in q's continuous sieve parameter. The true AP and square errors are those of §3.

For A3 switch to the ordinary genuine triple products q1 q2 q3 with x^(1/8)<=q1<=x^(1/3)<q2<=q3 and the actual slab; retain p=N-2 prime as an upper sieve at w=x^(1/2-3sigma), level D0. All true positive predecessor conditions are now N==3 mod d a and consistent extra k prime sieve conditions N==2. Thus (7) and the actual ordinary triple-product AP bounds apply verbatim, and the model upper is <=(4 exp(gamma_E) I+small) times the same normalization, where I<=.364 is Lewulis's triple volume. This is not an application of a switched GRH theorem on full polynomial-slot weights; every predecessor condition was expanded with the proved joint modulus and error budget. The log p factor is upper bounded by L as in the ordinary calculation. The model upper gap remains small by §2.

The literal nonnegative Chen measure satisfies the elementary counting inequality A1 - A2/2 - A3/2 - A4 <= its mass with Omega(N)<=2, N z-rough. The main positive margin in these normalizations is

    8 f(4)-4 J2-2 exp(gamma_E) I
       = 2 exp(gamma_E)[log(3/2)-I] >0.

Choose sigma (and the fixed linear-sieve constant errors) small first, then epsilon in §2 small relative to the margin, R large accordingly, and zeta,rho satisfying §3. The combined literal weighted Chen lower is a fixed positive fraction of the normalization. This proves (2) and the aggregate assertion, including the exact valuation-one padding. No additional prime condition on N was assumed.

## 5. A true designated high ordinary tag, and what remains for full allocation/parity

The theorem can be applied to a prescribed tuple of actual primes from omitted original bands whenever its total logheight satisfies the small rho budget. For instance if a fixed top Q0 prime satisfies c2 s'<rho, it may be a single actual designated prime of the original top band, rather than a surrogate real parameter or an independently redrawn tag. The independent inequality c2 s'<rho is needed (no change of the original fixed r0 is assumed). For any fixed admissible choices of additional tags, the same exact low/group predecessor Chen roots occur uniformly at their true reciprocal mass. Allowing a full band family gives the genuine reciprocal mass of those tag choices without losing a polynomial count. This reserves real high slot factors on the Chen cohort, not an assertion of a full padded A_ell coefficient.

With the positive cutoff x^zeta, after all tracked and pad factors are removed, the actual residual t=u/(d a) has all prime factors >x^zeta, and hence at most floor(1/zeta)+O(1) prime occurrences. For completeness, partition [zeta,1+o(1)] into any fixed finite exponent boxes and record the (sorted, with multiplicity) residual prime exponent box list and its factor parity. There are only finitely many such records, uniformly in x; by nonnegative pigeonhole one record carries a fixed fraction of the genuine positive mass on each slab, and one fixed record occurs on infinitely many slabs. This also remains true for a prescribed pad a on those slabs satisfying its actual budget. The record need not be a predetermined original ordinary profile; its parity need not be the desired one. No equality to a synthetic all-slot carrier is deduced by this observation.

The remaining allocation problem is substantive. Reserving one true Q0 slot and all tracked low slots does NOT imply that e can be assembled at every row target from the actual high residual factors; for example the permitted macro profile of a single giant residual factor has no intermediate-height subset of its factor list. The bound on residual Omega is only an upper, not an assertion that a specified number of individual ordinary slots in each omitted band is present. The full original ordinary product, if all r0 slots in all bands are pinned, has minimum logheight (10/11-o(1)) L by their geometric law. Even before the additional candidate Chen divisors, an AP modulus specifying this whole product lies outside the ordinary 1/2-level input. Keeping the old high product free leads back to the actual multifactor affine comparison with the already-true neighboring prime/Chen gate, not to independent padding by ordinary APs. Thus the new theorem does not justify imposing ALL remaining slots or the original smooth allocation invariant.

Finally tracked ordinary count is even and group count odd; since p-1=2u, the tracked count including 2 is even. On the genuine exact-padding rows, the desired full even parity of p-1 occurs precisely when Omega(t) has the same parity as Omega(a). The proof did not estimate the actual signed factor (-1)^Omega(t) on this Chen-conditioned population. Both residue parities are unexcluded by the tracked definitions and by bounded residual count alone. The original #011 one-prime extraction on its full multiplicatively separated carrier cannot simply be inserted after requiring the true Chen neighbor: that is an extra high affine two/three-prime support condition, not a fixed small residue mask. An independent parity comparison or a new allocation theorem on an appropriate subset remains necessary. Even a full genuine Chen supply would not by itself distinguish prime N from its balanced P2 alternative. This is a true prescribed polynomial-padding and exact-profile Chen lower, not a twin-prime proof or an assertion of full original A_ell support.
