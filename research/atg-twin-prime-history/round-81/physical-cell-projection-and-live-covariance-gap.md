# R81: completing the high-incidence rank on the actual prime/proxy row space

R80 exhibited high primitive-character rank on an actual common-terminal-table cohort of genuine primes. That lower used only prime rows. In the older live/live problem the row sequence is the **signed** discrepancy of true primes and their actual full-cell rough proxy. This distinction matters quantitatively. Here we prove an arbitrarily small relative projection of that signed sequence onto a large genuine literal incidence dictionary, and then prove precisely why this projection does not pay the full actual sparse-slot covariance. The small part is measured in the original positive proxy energy of the same physical weights. The complementary obstruction uses actual divisibility of the original physical columns, not an arbitrary synthetic bad vector. No live/live removal or twin-prime lower is asserted.

Inputs: original #011 full-cell prime proxy and physical Type-II branch, the +3 raw identities of R44 and R79--80 arithmetic notes, ordinary Dirichlet GRH (as already stated), and ordinary positive inclusion-exclusion for the Wrough indicator. No new signed shifted-prime comparison is required for the dictionary theorem. Where we refer to W below it is the same weighted physical row/column matrix before a new class compression, with all retained actual slot coefficients, masks, phases and column normalization unchanged; a particular sector of columns can be selected by an actual divisor condition. No unrestricted replacement of the physical h support is made.

## 1. Exact full-cell signed AP cancellation

Use the original large parameter x, L=log x, H=log L, W0=exp(sqrt L), and an actual row dyad U of fixed positive polynomial exponent in x. (W0 denotes the rough-prime cutoff, not the matrix.) On each original complete full micro-cell C=(Y,e^Delta Y] in that row interval, Delta=L^-S1 with S1 fixed, let

     P_C=#actual primes in C,
     R_C=#actual W0-rough integers in C,
     c_C=P_C/R_C,
     B(m)=c_C 1_(m W0rough),
     alpha(m)=1_(m prime)-B(m).

These are precisely the original prime indicator and its full-cell proxy on the complete cells. In particular c_C is the *exact* ordinary full-cell count ratio; we do not replace it by a smoothed approximation or re-normalize it after a new row restriction. Every prime in this polynomial-height range exceeds W0. Write V0=prod_(p<=W0)(1-1/p), comparable to L^-1/2. Ordinary estimates in the full cells give c_C comparable to 1/(L V0) and R_C comparable to |C| V0. The ambient row space consists of these actual W0rough integers (alpha and B vanish off them). In particular

          sum_(m in C)|alpha(m)|^2=P_C(1-c_C),
          sum_(m in C)B(m)^2=P_C c_C,

by their exact counts. Over a complete-cell dyad this gives ||alpha||^2 comparable to U/L, and ||B||^2 comparable to U/(L^2 V0). These are the true prime and proxy scales.

Fix delta>0 and any modulus R<=U^(1/2-delta). Uniformly over every reduced residue a mod R and every full cell C, for any separately fixed A>0,

     N_(C,R,a)=#{m in C : m=a mod R, m W0rough}
                =(1+O_A(L^-A)) R_C/phi(R),
     |sum_(m in C,m=a mod R)alpha(m)|
                       <<_A L^-A P_C/phi(R).                     (1)

Here R may have any prime factors, including primes below W0, primes in the actual slot palette, or a power of a fixed known terminal prime. Its residue is reduced as stated. To prove the first assertion, count rough integers on this one genuine progression. The primes dividing R are automatically avoided. Apply the two consecutive positive ordinary Bonferroni bounds for the other primes <=W0, of orders nearest H^2. Their product divisors and number of terms are x^o(1) since W0^O(H^2)=exp(O(sqrt L H^2)); the lattice error per product is O(1) and the free progression interval is a fixed positive power of x. The independent sieve error is smaller than every fixed inverse log relative to its full product (the forbidden mass is O(H), whereas the Bonferroni order is comparable to H^2). The exact density is

     |C|/R * prod_(p<=W0,p not dividing R)(1-1/p)
       = |C| V0/phi(R) * prod_(p|R,p>W0)(1-1/p).

The last product is 1+O(L/W0) uniformly, super-logarithmically close to one. Compare with the same genuine full-cell rough integer count. This proves the first assertion, including the local totient factor at *every* small prime dividing the modulus. Similarly GRH on each reduced actual progression gives prime count Li(C)/phi(R)+O(sqrt U L^C2), and the full prime count P_C=Li(C)+O(sqrt U L^C2). Its error is power-small relative to |C|/(L phi(R)), since |C| is comparable to U L^-S1 and the fixed sub-half margin holds. Subtract the proxy term c_C times the actual rough count in the residue. The main P_C/phi(R)-c_C R_C/phi(R) is zero **exactly**, proving (1). No shift in the proxy coefficient or new comparison for a conditional prime profile was assumed. In particular arbitrary fixed accuracy from (1) does not cost a larger number of original microcells; their fixed log-power count is already harmless.

For clarity the statements below are on complete original microcells. An externally cut endpoint inside one original cell can be handled if its interval remains polynomial-height long, by the same AP/sieve estimates with the slowly varying log profile in that full cell. Otherwise one can discard the at most two incomplete original cells: their total ordinary row mass is O(U L^-S1), hence their alpha squared norm is at most this; for arbitrary precision on this discard one needs the original freedom to choose S1 sufficiently large in the stated order. We do **not** assert arbitrary inverse-log savings for a removed boundary of one previously fixed coarse S1. The main complete-cell conclusions use the exact original coefficients no matter how small the fixed micro-cell width is.

## 2. The common actual row dictionary for all small factors n

The physical +3 relation in the raw Type-II branch is

          mn=2eh+3.

Whenever a six-unit Q divides the actual e (or divides the actual h in a chosen raw sector), this implies m n=3 mod Q. Any actual integer row then has (m n,Q)=1. If the actual outside n range lies in an interval of scale V and length <Q, e.g. n~V with Q>2V, distinct such n have distinct inverses mod Q. Let J be any actual selected set of n from that interval (prime n if required by the branch), restricted to units mod Q. Let M be coprime to Q, e.g. the prime polynomial modulus, or the fixed-prime-power conductor of R80. Assume the fixed margin

                    Q M <= U^(1/2-delta).                        (2)

We may keep any set of reduced M residue states a. For every original complete cell C, n in J and such a, define the **actual full rough row cell**

     C(n,a)={m in C : m W0rough,
                       m=3 n^-1 mod Q, m=a mod M}.               (3)

These cells are disjoint for all (C,n,a) at once by the just stated injectivity of the n classes and by CRT. Their ambient row support includes the actual negative rough proxy as well as genuine primes. This is a single common dictionary, not a new unrelated coordinate system selected for each row or for each prime place. It uses the exact congruence necessary for the real columns with Q dividing their e, not a claim that every row in (3) satisfies the full h-profile. A literal opposite divisor pin P=mn-2 divisible by a specified Q instead gives the analogous unit class m=2 n^-1 (if Q coprime6); the same proof applies on that specific raw sector. We use the slot-pin mn=3 version for the column analysis, since it remains compatible with the opposite P being prime.

Let P_D be the Euclidean orthogonal projection on the span of all the indicators in (3), taking zero outside their union in the row space. Their genuine sizes are comparable to |C| V0/phi(QM) by (1), so each is nonempty on the margin (2). On one cell the projected alpha is its mean. Consequently (1) proves the **pointwise** uniform bound

                     |(P_D alpha)(m)| <<_A L^-A B(m),              (4)

since P_C/R_C is exactly c_C. This is stronger than just small unrestricted Fourier averages. In particular

       ||P_D alpha||^2 <<_A L^-2A sum_(m in union cells) B(m)^2
            <<_A L^-2A U |J|/(L^2 V0 phi(Q)).                    (5)

In deriving the last bound use (1), c_C~1/(L V0), the product phi(QM)=phi(Q)phi(M), and sum the at most phi(M) residue cells and disjoint complete microcells. The comparison with true ||alpha||^2~U/L is thus small by arbitrary fixed inverse log and the explicit density factor |J|/phi(Q). If Q is an actual divisor of the original e, its prime factors are in the genuine growing palette (in particular >=L^{20} in the original regime), so Q/phi(Q)=1+o(1) by the ordinary bound on their number. There is no additional prime-ratio singular loss in (5). This works even when |J| contains the entire allowed actual n range and the kept characters have genuine polynomial conductor. A primitive-character subspace constant on the same cells is contained in this larger projection space, and inherits the bound. The cell indicator rank itself can be large, number of complete cells times |J| times number of retained M-states. High rank and a small true signed projection are compatible.

One can also attach any one fixed log-power frequency phase m^{it} to a cell indicator: partial summation of the same actual AP counts with its log-power variation gives the same arbitrary fixed inverse-log bound after choosing precision larger. This is a statement about one such weighted piece, not a uniform norm comparison for an arbitrary ill-conditioned span of many close frequencies. The exact unweighted cell projections above suffice for the next decomposition and require no smoothing of the original alpha.

## 3. Literal high-incidence rank versus completion on the real signed support

The R80 actual prime-neighbor incidence is the fixed n=1 literal row pin m=2e mod q_i. Its genuine prime-only rows were selected to have common exact terminal tables. Such a prime-only selection has alpha(m)=1-c_C on its true prime rows, so the high row rank there says nothing about the missing negative B contributions. There is a rigorous contrast with its **completed** physical residue dictionary, without any need to speculate about a synthetic row vector.

For example choose distinct actual prime tags q_i~Q with Q=U^(beta+o(1)), an independent prime or fixed-six-unit-prime-power M of size U^(kappa+o(1)), beta+kappa<1/2 with slack and all q_i coprime to M. In the actual physical n application suppose Q>2V with fixed power margin (so this kind of palette requires the corresponding sufficiently unbalanced original branch). Take N tags with N V/Q<=L^-B0 for a sufficiently large fixed B0; for the n=1 version take N/Q<=L^-B0. They may be the genuine R80 history-tag family further sparsified; for a raw physical e/h tag role they must be in its actual permitted palette. We do not assert that all original Type-II branches contain such a high prime in a slot. For each tag i, genuine n in J, unit r mod M and complete cell C, use the literal possible physical congruences m=3 n^-1 mod q_i and m=r modM (or the R80 neighbor class with its n=1 interpretation). Delete rows that also match a different tag j and any other n' in J. For a fixed i,n,r,C, by CRT the number of these overlaps before primality or roughness is bounded by

           sum_(j!=i,n' in J) O(|C|/(q_i q_j M)+1).

The +1 is uniformly absorbed because 2beta+kappa<1 and the full-cell width is only inverse-log relative to U. Relative to |C|/(L phi(q_i M)) this is O(L |J| N/Q) (up to bounded singular factors here), <=O(L^(1-B0)). This also implies a negligible relative loss of the rough cell itself. Both the true prime and negative rough proxy rows are retained in the remaining **disjoint completed cells**, rather than only those prime rows in the common Phi table. The absolute cost in their alpha-sum is bounded by the actual raw overlap count (|alpha| bounded), so (1)--(5) remain valid at any separately fixed inverse-log accuracy by choosing B0 sufficiently large after that accuracy. Every complete cell still contains many true primes, by its GRH individual count and this same deletion. The assumption Q>2V ensures no collision among different n at one tag; for the fixed other row-neighbor pin n=1 this is automatic.

Selecting one genuine prime from each distinct cell at one original full microcell gives an actual primitive incidence matrix: columns (i,n,chi), rows those genuine primes m, entries 1_(m n=3 modq_i) chi(m) on the unique surviving tag/n pair (or the neighbor predicate in the n=1 case). For prime M its block Gram is (M-1)I-J as in R80; truncate to at most half states if conditioning is desired. At prime-power M the primitive-fiber version of R80 applies. Its rank is of order N |J| phi(M) (up to fixed constants for the primitive restriction at a fixed prime power). The column functions completed on the true rough row cells lie inside the disjoint-cell indicator dictionary just analyzed. Consequently their true **full prime-minus-proxy** projection is small by (4),(5), despite the rank of the genuine prime row evaluation. This provides a concrete failure of interpreting high incidence rank on the genuine prime-only table as a lower on the original signed vector's projection. In the all-n grid it refers to actual reduced congruences necessary for the physical branch; it does not infer that every cell has a full-profile nonzero W column there. Re-imposing a common exact Phi table on just the live primes would in general destroy this full-cell prime/proxy cancellation: no corresponding relative proxy count conditional on that history table was proved in (1). This distinction is why the R80 common-type rank and the present small projection are not phony conflicting statements about one matrix.

## 4. Exact column-mean component at the original positive proxy energy scale

We now work with the **original** actual physical weighted column vectors w_c of the unbalanced raw Gram, indexed as appropriate by actual (d,e,n) and the retained slot/phase data. On the sector Q|e with the stated (2) and n in J, and any retained r unit restriction at M, each column is supported in (3). All its actual entries, including sparse h-slot coefficient with h=(mn-3)/(2e), actual opposite masks, and any fixed positive column scaling such as the branch-aware c_(d,e) normalization, are left unchanged. We assert no uniform distribution of that coefficient in the row cell. Form the matrix W_cell with columns P_D w_c and W_rem with columns (I-P_D)w_c, so W=W_cell+W_rem on this same physical sector. Using the self-adjoint orthogonal cell projection and (4),

        |<alpha, P_D w_c>| = |<P_D alpha,w_c>|
                              <<_A L^-A <B, |w_c|>.              (6)

This is measured in exactly the positive **proxy** energy, not in a surrogate cardinality or a differently normalized matrix. In particular put N_B=|| |W|^T B || and N_+=|| |W|^T (I_pr+B)|| with the same column normalization and actual entrywise absolute values. Then

                       ||W_cell^* alpha||^2 <<_A L^-2A N_B^2,
      | ||W^* alpha||^2 - ||W_rem^* alpha||^2 | <<_A L^-A N_+^2. (7)

The second inequality follows from W=W_cell+W_rem, the first inequality, N_B<=N_+, and ||W^*alpha||<=N_+; apply the norm triangle and expand the squared difference. Any original outer positive Cauchy factor multiplying these energies multiplies both sides. Thus wherever the original weighted positive energy is available at the natural unsigned scale, the **cell mean component** is negligible there with arbitrary separately fixed logarithmic accuracy. No extra polynomial modulus or tag count multiplies this principal bound. In fact (6),(7) also hold for column-specific actual Q and per-column exact cell-mean projections if each satisfies its own uniform version of (2)--(4); in that version there is no asserted common orthogonal projection on the whole row space. This is why the estimate is compatible with the deterministic actual e partition and its genuine harmonic weights. The strict common-Q version moreover gives an actual spectral projection condition below.

The remaining W_rem energy is still a true centered within-cell live/live contribution. Equation (7) is an exact decomposition of the same physical row/column comparison, not a proof of the needed cancellation between two true prime indicators. It is consistent with R79--80 arithmetic's removal of a genuinely mixed prime/proxy term; that theorem pays the additional h' and mask comparisons separately. We do not reintroduce the proxy approximation after a nonperiodic h-profile filter and claim it was an exact full-cell mean.

## 5. Quantitative physical obstruction to a coarse cell-space replacement

The actual columns make visible why the preceding safe dictionary cannot simply be identified with the high spectral subspace of the real matrix. In the raw +3 sector, for a fixed actual column (e,n,d), six-unit e and its actual n necessarily satisfy (e,n)=1: any common prime divisor would divide 3. (The original e palette excludes 2,3.) Every nonzero entry therefore has the much stronger actual congruence m=3 n^-1 mod e; parity and other d-mask pins can only further shrink the support. If Q divides e and (e,M)=1, then inside a single cell (3) the number s of potentially nonzero entries of this column is at most

                            s <= |C|/(e M)+1.                    (8)

Here we keep the actual full W0rough support as row ambient but count an upper by ordinary integer congruence; the genuine sparse h-profile and weights only reduce its possible support. This is true for each fixed physical column before averaging over e,n, and after positive column scaling as well. The denominator size of that actual rough cell is, by (1), >=c |C| V0/phi(QM). Hence

       s/N_(C,QM,a) <= C_8 [(Q/e)+(QM/|C|)]/V0.                  (9)

This inequality is independent of cancellations or signs in h. On any cell with N actual row entries, a vector supported on at most s of them has

           ||projection onto constants of that cell||^2
                           <= (s/N) ||vector||^2

by Cauchy. Apply this to the actual w_c and sum its disjoint cells. In any fixed-Q sector with e/Q>=U^epsilon for fixed epsilon>0, (2), |C| comparable to U L^-S1 and V0~L^-1/2 imply a power-small bound epsilon_U=o(1), uniformly in the columns, for the right side of (9). Therefore

            ||P_D w_c||^2 <= epsilon_U ||w_c||^2,
            ||P_D W||_F^2 <= epsilon_U ||W||_F^2,
            ||(I-P_D)W||_F^2 >= (1-epsilon_U)||W||_F^2.         (10)

The full Frobenius mass of the actual physical weighted matrix cannot be captured by this coarse admissible cell dictionary in that sector. This is a support-size inequality on its real physical columns, not a claim about a random or adversarial replacement of alpha. Taking Q=e removes this particular congruence-support obstacle, but then the row comparison (1) requires eM<=U^(1/2-delta); the original top-conductor range e~U/(D S) with fixed-power small D S has e>sqrt U and is outside it. Even if e itself is small enough, the finer actual h-profile may still be nonconstant in its cells. So no large true covariance has been disproved by averaging only this periodic part.

For a common Q there is a precise sufficient projection condition. Let P_hi be an orthogonal high-positive spectral projection for the actual row operator under consideration. If a separate arithmetic proof establishes ||(I-P_D)P_hi||<=eta, then

            ||P_hi alpha|| <= ||P_D alpha|| + eta ||alpha||,      (11)

using the adjoint of (I-P_D)P_hi on the complementary part of alpha. This gives the required small relative alpha projection using (5) whenever eta is small at the required relative accuracy. But neither the high genuine rank of section 3 nor the finite-terminal table fiber of R80 implies that containment. Equation (10) is a concrete warning in the actual high-e geometry: nearly every column's energy lies outside this dictionary. It does not, by itself, locate an individual high eigenvector or disprove (11)'s possible use for some specially structured spectral subspace. For the positive uncompressed Gram W W^*, even the direct trace inequality gives only

          t tr(P_D 1_(WW*>=t)) <= ||P_D W||_F^2,

and for the off-diagonal G=WW*−diag(WW*) one may replace it by

          (t+mu) tr(P_D 1_(G>=t))
                     <= ||P_D W||_F^2+mu rank(P_D)

if mu bounds the positive diagonal being subtracted. The latter follows by applying the PSD domination P_hi<=(G+mu I)/(t+mu); it is not an alpha alignment theorem. All support/Frobenius statements are on the actual columns before a new class compression; if a previously established class projection is a subprojection of P_D, its removal can only reduce the P_D column part. With an unrelated noncommuting compression one must account for the changed column support before reusing (10).

In summary there is a genuine large high-conductor incidence rank on true prime rows, a small **completed prime/proxy** projection onto its literal reduced-cell dictionary, and a precise actual sparse-column energy gap that prevents identifying this safe space with the whole live/live operator. The computable mean component is negligible at the same positive-energy scale (7). The remaining arithmetic input is control of the centered within-cell covariance (or an actual high-space projection estimate for those nonperiodic slot profiles). We have not inserted a common Phi test on just one signed factor, extended a prime count beyond the stated sub-half margin, asserted a comparison at balanced dyads, or generated a new terminal.
