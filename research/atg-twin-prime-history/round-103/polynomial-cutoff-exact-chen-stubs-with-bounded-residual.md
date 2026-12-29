# Polynomial-cutoff exact moving Chen stubs with a bounded residual

The preceding positive truncated-predecessor Chen theorem (R100) imposed all moving group counts and all ordinary bands below a subpower cutoff. We now extend its exact predecessor mask to a **small fixed positive-power cutoff**, without losing the positive weighted Chen subtraction margin. Consequently the untracked residual contains only a bounded number of actual prime factors, and only a fixed number of the original highest geometric ordinary bands need be left unprescribed.

The extra idea is a joint vector-sieve lower bound with a blockwise predecessor mask. In the CRT product main, condition on all neighbor-sieve bad bits: the predecessor-extra indicators still have independent block probabilities bounded by the corresponding small-prime reciprocal densities. This yields the needed relative predecessor-mask approximation loss even against signed linear-sieve weights, instead of paying their absolute coefficient sum. This conditional-model observation was independently identified by the sieve research line and is used below. The proof continues to use only the external Dirichlet GRH, the ordinary scalar Chen/linear-sieve method, and the power-saving ordinary triple-product AP distribution proved in R100, not the unresolved full moving two-prime transfer.

## 1. Positive theorem and order of parameters

Use all notation and original physical group/ordinary band geometry of R100, including the moving ell=floor(L^beta), group maximum log height L^d with beta+d<1, and p==11 mod12, u=(p-1)/2 a unit mod6. We prove the following stronger profile for some sufficiently small **fixed** epsilon_0>0.

Set Z0=x^epsilon_0. Retain all original ordinary bands whose maximum prime is <=Z0, and all moving group bands (indeed their primes are subpower). Choose exactly r0 distinct actual primes in each retained ordinary band, exactly ell distinct primes in each group, except for ell+1 in one group if necessary to make the total group count odd. Let d be their squarefree product and lambda_d the original truncated marked group weight. Require in the actual predecessor u:

    v_r(u)=1 for every r|d;
    v_r(u)=0 for every other prime 5<=r<=Z0.

Thus we now forbid **all** other primes up to Z0, not only those in the selected bands. Because u is a unit mod6 the residual u/d is Z0-rough, and it has at most a fixed K0=ceil(1/epsilon_0)+1 prime occurrences. The ordinary band geometry is geometric in logarithmic height, so for fixed epsilon_0 only a bounded number of the top bands are omitted, and the sum of their retained log heights is O(epsilon_0 L) after multiplying the fixed slot counts. This contrasts with the prior subpower cutoff, which omitted O(log H) top levels.

Put B={r prime:5<=r<=Z0}. For each selected d define

    P_d=prod_{r in B,r not|d}(1-1/(r-1))
                        prod_{r|d}(1-1/r),
    H_mark=sum_d lambda_d P_d/phi(d).

Then H_mark>=L^-C for fixed C, as in R100: the moving group exact harmonic mass has the same ordered distinct selection normalization, the ordinary retained harmonic factor is bounded below by an inverse log power, and P_d>=L^-C by prime harmonic sum O(H). All selected tuples have the original positive harmonic weights; after imposing the exact mask on u the tuple d is uniquely determined. The max lambda_d is x^o. More precisely log d<=C_Q epsilon_0 L+o(L) with C_Q fixed by the geometric ordinary bands and their slot number; the group part is subpower.

We show that the actual log-prime weighted number of these p in [x/2,x-2], p==11 mod12, for which p+2 has at most two genuine prime factors all >=x^(1/8), is

    >> x H_mark/L.                                         (1)

In particular there are x^(1-o(1)) distinct genuine primes with the stated low profile, bounded residual and Chen alternative. If true twins are finite, all sufficiently high such roots have composite balanced P2 neighbor. No unconditional composite-only or genuine-twin lower is claimed.

The parameter order is important. First fix the strictly positive ordinary Chen margin, and a sufficiently small fixed delta>0 for the polynomial AP/sieve levels and scalar f,F continuity. Next fix a desired small extra-mask relative error eta_0>0, smaller than this margin after the fixed sieve constants. This fixes the block depths below. Only then choose epsilon_0 sufficiently small that the total selected-d and predecessor-sieve log support is <=delta L/2, say. This leaves a strict power margin in every combined modulus. None of epsilon_0,delta,eta_0 is taken to infinity or zero after x in the asserted lower.

## 2. Blockwise exact predecessor mask and polynomial support

Given d, and a root satisfying its d pin, the bad predecessor event at r in B is:

* if r does not divide d, p==1 mod r;
* if r divides d, p==1 mod r^2.

Write X_r for its indicator, and M=prod_{r in B}(1-X_r) for the exact mask. The second line excludes repeated occurrences of the selected prime r. Products of any subset of these X_r correspond to the single p congruence p==1 mod d e, where e is the squarefree product of the subset (so d e can have exponent two). These are still genuine congruence masks, not independent sampling assumptions.

Partition B into logarithmic blocks

    x^(epsilon_0 2^(-i-1)) < r <= x^(epsilon_0 2^(-i)), i=0,1,...

stopping with the last block containing all remaining primes >=5 when the endpoints become bounded. There are O(H) blocks. The sum of 1/(r-2) on each block is bounded by a fixed absolute constant (prime Mertens on a logarithmic factor-two interval, and a fixed small-prime bound for the final block).

For each block form the ordinary Bonferroni alternating polynomials U_i,L_i in its bad indicators X_r, with consecutive even/odd degrees 2h_i and 2h_i+1, where h_i is a fixed integer multiple of (i+1), chosen sufficiently large depending on eta_0 only. With M_i the exact zero-bad-event indicator on that block,

    L_i<=M_i<=U_i,     U_i>=0,
    U_i-L_i = sum_{distinct subsets of size 2h_i+1} prod X_r >=0.

Combine the blocks by

    U_M=prod_i U_i,
    L_M=U_M-sum_i (U_i-L_i) prod_{j not=i} U_j.

Then L_M<=M<=U_M, U_M>=0, and U_M-L_M>=0, pointwise. Indeed U_M-M telescopes by replacing the U_i with M_i one at a time; each nonnegative difference is bounded by the corresponding (U_i-L_i) times all other nonnegative U_j. This familiar vector upper/lower construction does not require the actual events to be independent.

The logarithmic support of every predecessor monomial e in these polynomials is at most

    epsilon_0 L sum_{i>=0}(2h_i+1)2^-i+O(H) <= C_h epsilon_0 L+o(L).

The fixed h_i grow only linearly in block depth, so the series is finite. Coefficients of U_M have absolute value at most one, and those of L_M at most O(H). Crucially, we do **not** pay their signed absolute sum when inserting them into the model main of the opposite sieve.

## 3. Joint model gap with the opposite linear sieve

We spell out the argument controlling that main, since this is what permits polynomial predecessor cutoff instead of a globally arbitrary-log Bonferroni error.

Fix d and the reduced base p==11 mod12, p==1 mod d. The AP model for additional distinct congruence masks is the product measure of uniform allowed residues at each involved prime (or at r^2 for the selected square pins). This merely expresses the ordinary CRT principal main for finitely supported monomials; it is not an assumption that actual primes' full residue vectors are independent. Power-saving AP remainders will separately pay each such polynomial.

Let Y be the entire vector of opposite-neighbor bad indicators, one for each prime in its sieve (Y_r=1 iff r|N for N=p+2, or r|p in the switched triple proof). Condition this finite product model on all Y bits at once. Then the predecessor extra bits X_r remain independent over r. Their individual probabilities are:

* for unselected r in B that is tested by the other sieve, zero if Y_r=1, and 1/(r-2) if Y_r=0, since the two forbidden residues 1 and -2 for p are distinct among the r-1 reduced classes;
* for unselected r outside that sieve, 1/(r-1);
* for selected r|d, the probability of the square-extra event is 1/r, independent of Y (the opposite bad root at r is impossible).

The switched CRT residues are n==3 for predecessor extras and n==2 for the P sieve; the same reasoning applies. Primes 2,3 are excluded by the fixed base congruence. In particular in every conditioning each extra-bit probability is at most 1/(r-2)<=1/3. Their sum over each block is bounded by an absolute constant, independent of that conditioning.

For independent Bernoulli probabilities with this bound, each block's exact mask probability E[M_i|Y] is bounded below by a fixed positive constant (product of 1-p_i, with sum p_i bounded and p_i<=1/3). The adjacent Bonferroni expected gap is at most

    (sum p_i)^(2h_i+1)/(2h_i+1)!,

which is at most eta_i E[M_i|Y], with uniform eta_i and sum_i eta_i as small as desired, by the stated growth of h_i. For the product construction, independence between blocks conditional on Y now gives

    E[U_M-M | Y] <= E[U_M-L_M | Y]
                            <= eta E[M|Y],                (2)

where eta<=eta_0 can be ensured by increasing the fixed depth constant. Indeed each expected U_i is at most (1+eta_i) expected M_i, so each term in the block-gap sum is at most eta_i prod_{j not=i}(1+eta_j) times expected full M. Sum the eta_i and use their small total. This bound is **uniform in all the opposite sieve bits**, regardless of low correlations among the actual primes.

Let R_N be the exact opposite roughness indicator, and L_N<=R_N<=U_N its ordinary linear-sieve weights with U_N>=0. The following combined lower polynomial is a pointwise valid lower for the intersection:

    M R_N >= L_M U_N + U_M L_N - U_M U_N.                  (3)

Indeed U_M U_N-M R_N=(U_M-M)U_N+M(U_N-R_N) is at most (U_M-L_M)U_N+U_M(U_N-L_N). The joint upper is U_M U_N.

To evaluate the lower's **model** expectation, use (2), noting that U_N,L_N depend only on Y and 2U_N-L_N>=|L_N|>=0. Its main differs below from E[M L_N] by at most

    eta E[M(3U_N-L_N)].

For the upper its main exceeds E[M U_N] by at most eta E[M U_N]. Under exact M, the conditional independent opposite densities are precisely g_d of R100: 0 for r|6d, 1/(r-2) for unselected r in B, and 1/(r-1) otherwise. Also Pr(M)=P_d. Hence the standard ordinary model f,F estimates, with their fixed s values, give

    E[M L_N] >= P_d (f(s)-small) V_d(z),
    E[M U_N] <= P_d (F(s)+small) V_d(z).

For the A1 lower s near 4 the first is nonnegative for sufficiently small fixed inaccuracies, so the extra lower loss is O(eta P_d V_d(z)). For every upper term its cost is multiplicatively at most 1+eta. This is the required joint relative precision. We did not approximate M by a polynomial with absolute error against every signed e coefficient; the conditional nonnegative block gap (2) was used with the ordinary opposite sieve. That avoids a bare logarithmic loss that would force the cutoff back to subpower.

For the A2 specified prime q>=z=x^(1/8), q lies outside B since epsilon_0<1/8, and its model pin density is the usual 1/(q-1). The same conditional argument works after that pin. For the switched A3 prime gate the residue labels change as stated above but the identical conditional probabilities and vector upper apply. Thus all three standard scalar sieve coefficients are preserved with arbitrarily small fixed relative or additive margins on **this actual moving exact predecessor profile**.

## 4. Actual remainder budget with polynomial selected and block masks

The product principal model just analyzed is the main from ordinary prime AP sums (for A1,A2) and ordinary triple-prime product AP sums (for switched A3). We use R100's power-saving results at any fixed modulus theta<1/2 under the permitted GRH. In the latter, the middle-prime split, primitive large sieve at high conductors with exact separation of height inequalities, and low-conductor GRH give power saving even for non-squarefree moduli. No new shifted weighted BV theorem is assumed.

All combined moduli have the form 12 d e k, where k is the ordinary N sieve divisor (and includes the specified prime in A2), or the switched P sieve divisor. They are at most

    x^(C_Q epsilon_0+C_h epsilon_0+o(1)) * x^(1/2-2delta)
                                              <= x^(1/2-delta)

by the fixed parameter choice in section 1. Contradictory CRT combinations give zero. It is now important that the number of possible d or e may be polynomial, not x^o. Nevertheless their **multiplicity at a fixed combined modulus** is x^o, which suffices for the summed AP error. Each allowed d,e,k is a divisor of that modulus, so the number of possible representations is at most a fixed power of its divisor function, x^o. A2 can designate at most another divisor as q. Coefficients of the block polynomials are O(H), and the moving truncated carrier coefficient lambda_d is x^o. This pays the signed coefficient multiplicity uniformly on the combined modulus, preserving a power saving in the whole weighted remainder. This is the relevant average control, rather than multiplying by the number of possible d.

In the switched triple main the genuine prime factors of n are >=z>x^epsilon_0. Hence d,e are coprime to n, and only k may cause a principal nonunit correction. For any triple product n,

    sum_{k:(n,k)>1} 1/phi(k) << L/z

over the index range, as in R100. The absolute precursor coefficient sum with reciprocal factors, conditional on d, is at most

    O(H) prod_{r in B}(1+u_d(r)) << L^C,

since every chosen subset appears once in U_M and at most O(H) times in L_M, and sum u_d(r)=O(H). Thus the principal nonunit correction remains power-small relative to the main after summing the actual harmonic d weights, even with polynomial e. The fixed p congruence modulus12 is unchanged. No claim of a separate actual polynomial-level Pprime-gated distribution is needed.

## 5. Ordinary Chen margin and bounded actual residual

We may now apply the exact same four-term Chen inequality and normalized model constants of R100. Define A1,A2,A3,A4 on the exact predecessor profile, with the true p prime log weight and lambda_d retained as there. The square term A4 is negligible: the raw integer multiples q²|p+2 with q>=z are x^(7/8+o), and each root supports at most one tracked d in the exact cells (even ignoring the mask, at most tau(p-1)=x^o) with coefficient x^o.

The product V_d(w) for fixed-power w>=z has the same common constant K_B as in R100, because all B primes lie below z and the selected d-prime correction is 1+o(1) (selected primes>=L20, log d=O(L)). In particular it is comparable to 1/log w and the common K_B is bounded positively. Under the CRT principal main, (3) pays A1's lower margin with arbitrarily small extra eta error; the two upper terms have the same controlled eta cost by (2). After section 4's power-small remainders, normalize as in R100 by

    Z = (x/(8L)) H_mark K_B * 4 Pi_2 exp(-gamma_E).

The genuine weighted A1,A2,A3 respectively have lower/upper coefficients as close as desired to

    8 f(4),   8 J2 where J2=(exp(gamma_E)/2)log6,
    4 exp(gamma_E) I with I<=0.364,

where f(4)=(exp(gamma_E)/2)log3, and I is the ordinary triple volume in Lewulis (the same switched upper proved in R100). This uses the chosen small delta and eta, not a postulated full-Pprime distribution. The ordinary Chen pointwise lower still applies on every row with its nonnegative *exact* profile weight. Its limiting coefficient

    8 f(4)-4 J2-2 exp(gamma_E) I
             = 2 exp(gamma_E)[log(3/2)-I] >0

has fixed slack. Choose all fixed errors smaller than that slack before the cutoff epsilon_0. We obtain (1). The exact tracked microprofile and bounded residual property were part of M, not restored after the positive sieve. This proves the claimed extension.

### A finite actual macro-pattern consequence (and its limitations)

The untracked factor residual u/d has at most K0=ceil(1/epsilon_0)+1 actual prime occurrences, all >x^epsilon_0. Partition their logarithmic heights divided by L into finitely many fixed real bands covering [epsilon_0,1+o(1)], and retain counts with multiplicity. This gives finitely many possible residual patterns, all on the actual surviving roots. At each sufficiently large slab the positive weighted Chen mass in (1) must give at least a fixed fraction to one pattern. By finite pigeonhole some fixed pattern, with its determined total residual multiplicity and hence total predecessor parity, has that much genuine weighted Chen mass on infinitely many slabs. A pattern is a description of actual macro prime slots on these roots, not a new synthesized factor product. No claim of positivity for a particular prescribed pattern follows, and the winning pattern may have the wrong total parity for the original #011 carrier. This is a rigorous route to an alternative finite family of full macro profiles with some genuinely positive near-prime supply, rather than asserting the original omitted slots can be filled arbitrarily.

The result improves the preceding truncated carrier by controlling *every* untracked macro factor to a fixed positive-power roughness and bounded total count while preserving exact moving low group structure. The unresolved steps are to select or validate a macro pattern of the desired parity/geometry in the known signed graph extraction, and, even with such a near-prime supply, to isolate the genuine neighboring prime from the balanced P2 alternative. We do not infer the former from a pigeonhole or the latter from Chen's theorem. Neither original conjecture is solved.
