# R49: exact compact prime-tag model density, and an actual harmonic envelope for each high tag

We work on the same log-conditioned square of sieve R46 and routing R48, not a new carrier. The new conclusions are (i) an ordinary-density formula for the *entire compact prime-log-tag square model*, (ii) a summed individual q-pin law in the part where the true tag times the Selberg lcm is below the BV margin, and (iii) a uniform natural-scale \(1/q\) **positive upper for each actual compact prime tag in either population** after the hard rough gate that R48 already proved costs O(delta) in the square. This isolates exactly the additional relative pin cancellation needed to sum a fixed-q graph estimate. A generic inverse-log saving in an unscaled q pairing does not imply that cancellation.

## 1. Same physical weights and compact scalar

Use \(L=\log x\), \(P=2u+1\), \(N=P+2\), the original full #011 parity weight \(a_x=A\Psi\), fixed N class C of R44, \(Q=6M\). Keep the sieve R46 measures
\[
 dT(u)=a_x(u)\mathbf1_C\mathbf1_{N\ \mathrm{prime}}\mathbf1_{P^-(P)>w},\qquad
 dM(u)=a_x(u)\mathbf1_C\frac{\mathbf1_{P^-(N)>w}}{L V(w)}\mathbf1_{P^-(P)>w}.
\]
Their square prime-atom scale is \(\mathcal S_x=X_A/(\varphi(Q)L^2)\), and the exact R46 model scale is \(H'_x=S_Q K_Q(w)\mathcal S_x/V(w)\). These are the same measures and scales as routing's R48 `selberg-square-finite-phase-prime-atom.md`. Let \(R=x^b\), for b sufficiently small and fixed, and use the unchanged high-only Selberg square with its original signed lcm coefficients,
\[
                U(P)=\sum_{E\le R^2,\ P^-(E)>w}\ell_E\mathbf1_{E\mid P},
     \quad U\ge0,\quad \mu^2(E)=1,\ (E,Q)=1,\quad |\ell_E|\le3^{\omega(E)}.
\]
In particular every prime in an active lcm E is at most R. On a true prime P in the physical support, U(P)=1. Use \(J_\delta(P)=\mathbf1_{P^-(P)>x^\delta}\) for a sufficiently small fixed \(0<\delta<b\). By R48's actual square deletion in both measures,
\[
              \sum_u d i(u)U(P)(1-J_\delta(P))\ll_b(\delta+o(1))\mathcal S_x,
                           \quad i=T,M.                         \tag{1}
\]
This allows insertion of the hard gate at a charged absolute error for any bounded tag/phase multiplier. No positive lower on the unweighted hard-gate population is used.

For a fixed smooth real function F, \(|F|\le1\), supported in the compact exponent range \(b<t<1-\epsilon\) (fixed epsilon>0), define the actual log tag
\[
             Z_F(P)=\sum_{q\mid P,\ q\ \mathrm{prime}}v_q(P)\frac{\log q}{L}F(\log q/L),
             \qquad C_i(F)=\sum_u d i(u)U(P)Z_F(P).
\]
The multiplicity is literal. The log conservation bound is \(|Z_F(P)|\le\log P/L\le1+O(1/L)\). One may replace log q/L by log q/log P at error O(1/L) times total square mass, which is bounded at \(\mathcal S_x\) by the existing true/model upper. Thus (1) gives O_b(delta) normalized absolute error for the compact log tag. In the hard-gated measure we may in addition omit repeated primes at cost o_delta(\(\mathcal S_x\)): there are O(x^(1−delta)) such integers, the original weights have fixed log-power bounds, and on this gate U≤4^(2/delta). The same argument applies to all summed individual tagged scalars since the total tag weight of a row is bounded. We use this cutoff only where explicitly indicated.

## 2. Ordinary marked rough density, and its model proxy

Write D_{delta,j}(v) for the ordinary density from R46; D_delta is its finite sum at each bounded height v, with f_delta(t)=1_{t>=delta}/t and D_{delta,j}=f_delta^{*j}/j!. Define the marked density for v>delta by
\[
       \mathcal D^F_\delta(v)=F(v)+\int_{\delta}^{v-\delta} F(t)D_\delta(v-t)\,dt,                 \tag{2}
\]
with the integral zero for an empty interval. This is a genuine prime-factor log tag, not a prime sample weighted by a postulated conditional distribution. To see (2), at each exact factor count j≥2 insert the weight \(\sum_{i=1}^j t_i F(t_i)\) in the symmetric ordered-simplex integral. Symmetry selects one coordinate t, cancels its 1/t density and the factor j of j!, leaving the j−1 factor density for the other coordinates. The prime j=1 term is exactly F(v), since its log factor v cancels its 1/v density. There are only finitely many counts for fixed delta at the heights used below. Continuity of the marked density in compact v ranges above delta follows from these finite integrals and smooth F, including count thresholds. In particular it includes the case of a genuinely prime complementary factor; this term must **not** be omitted even when the targeted q is in a compact band away from 1.

The ordinary full-cell proxy of R46 works also for the literal test
\[
       J_F(m)=\mathbf1_{P^-(m)>x^\delta}\sum_{q\mid m}v_q(m)\frac{\log q}{L}F(\log q/L).
\]
Here and in this sum q is prime. Its boundedness on a fixed-height range follows from log conservation. We give the additional discrepancy checks, since this is more than the unmarked fixed-Ω test. For the ordinary count on any polynomial-size interval use R46's ordered prime-product calculation, inserting the bounded sum of coordinate weights above. A weighted prime-coordinate replacement by dt/log t has the same GRH square-root bound by partial summation (the smooth log-coordinate weight has bounded variation). Repeats cost O(U x^-delta) times a bounded weight, and the continuous integrals give (2) with the same power-small error. For a nonprincipal character, keep the finite homogeneous cycle-index prime polynomial of R31/R46 and formally multiply each prime term by exp(z times its log-tag weight); differentiate with respect to this formal variable at zero in each homogeneous coefficient, length bounded since delta is fixed. This inserts exactly the literal prime multiplicity times the desired tag. The differentiated linear prime polynomial has the same log-power bound on Re(s)≥1/2 as the undifferentiated one by the GRH prime character estimate and partial summation in the smooth real weight. The differentiated higher-prime-power terms remain absolutely log-bounded. Truncated Perron therefore gives the same square-root times fixed log-power bound as R46 on nonprincipal character/Mellin intervals. No character sum at the actual carrier was assumed in this ordinary calculation.

On log cells of width L^-S, divide its exact (possibly signed) full-cell sum by the ordinary W-rough count, W=exp(sqrt L), and multiply this ratio by the actual W-rough indicator. The denominator is positive and asymptotic to the cell length times V(W), with arbitrary log precision, exactly as R46. The ratio is bounded by a fixed constant by |J_F|≤O(1); nonnegativity is not required for the discrepancy. The full cell mean difference is zero, and the principal Mellin discrepancy on arbitrary interval truncations is paid by whole-cell cancellation and the two partial cells. The ordinary W-rough nonprincipal discrepancy is as in R46's growing-depth subpower sieve. Thus this proxy has the same permitted arbitrary fixed-log Type II discrepancy upon choosing cell precision last, including the usual fixed-log-power character twists. Its cell coefficient equals
\[
                \frac{\mathcal D^F_\delta(\log m/L)+o(1)}{L V(W)}                  \tag{3}
\]
uniformly on the compact height ranges separated from delta. The proof also applies with exact fixed Ω=j and to the corresponding homogeneous marked density; for nonnegative F both test and proxy are nonnegative. General signed F splits linearly into positive and negative parts by bounded variation approximation.

## 3. Full compact square model — without a half-height gap

The R48 model product-pin law (equation (1) of `half-divisor-parity-and-full-model-tag-law.md`) used the companion exact-Ω proxy and arbitrary bounded coefficients on actual squarefree D below any fixed power <1/2, on the same unaltered carrier. The marked proxy (3) satisfies the identical discrepancy and ordinary cell-height requirements, so that proof applies verbatim to J_F in place of the fixed-count test. For clarity the square case uses the original +1 Type II on P=Em and fixed N class: N-low rough pins give P=−2 mod their odd moduli (unit); E|P gives u=−1/2 mod E. All E under the hard gate are rough above x^delta≫W, so E is uniquely the entire >W part of the modulus after small sieve pins and the fixed class (removed). The ambiguity of the small bad-root allocations is at most tau(d_low), as in R48. Use upper and lower N low-polynomials separately, with the positive gap envelope for any signed lower multiplier. The high E pin contribution has the exact base mass 1/φ(E); sums of its harmonic weights are O_delta(1). Arbitrary bounded companion coefficients in the E sum, after fixing delta,b, are still covered. Thus in units of the normalized dM measure the summed L1 error in the marked tag pin/complement main over E>1, E≤R² in the hard-delta rough set, is o_delta(\(\mathcal S_x\)), for b below a fixed 1/2 margin.

The E=1 term has no factorization Type II with E as one of its factors. It instead follows by the marked version of the least-prime mesh proof of R46: partition by the actual least prime r, write P=r m, and on each exact count ≥2 use
\[
              Z_F(P)=(\log r/L)F(\log r/L)+Z_F(m).
\]
Apply the ordinary unmarked and marked proxies separately on m, with true r as companion and the previously proved N low gate sandwich. Two-sided mesh bounds with rough thresholds at the bin ends work for nonnegative F; the signed general case is by linearity. The limiting ordinary integrals partition each marked simplex according to its minimum coordinate. The omitted thin balanced sector is O(kappa) at the corresponding ordinary prime-atom scale, by the same positive box bound of R46/R44 since the mark is bounded. For the genuine prime P stratum the ordinary R46 extraction gives its coefficient F(1) (zero for this compact F). Repeats are negligible on hard delta as above. This proves the marked integrated model law with E=1. No fixed E expansion loses the prime-complement term of (2).

Now expand U in its original signed lcm coefficients. Since all tag primes selected by F are >R, none is a divisor of E and **Z_F(P)=Z_F(P/E)** exactly on E|P (including prime multiplicities). On the hard-delta gate, active E have P^-(E)>x^delta; their coefficients are bounded by the fixed constant \(3^{2b/\delta}\), so the summed L1 marked pin law absorbs them with o_delta error. We obtain
\[
 \boxed{C_M(F)=H'_x\sum_{\substack{E\le R^2,\ \mu^2(E)=1\\P^-(E)>x^\delta,\ (E,Q)=1}}
                 \frac{\ell_E}{\varphi(E)}\mathcal D^F_\delta(1-\log E/L)
          +O_b(\delta\mathcal S_x)+o_\delta(\mathcal S_x).}          \tag{4}
\]
Include E=1 with empty-product convention. The main is for the actual hard-gated model, and the displayed O(delta) is exactly the charged removal from (1). There is no gap of factor sizes near 1/2 in (4): the only fixed product tag here is the Selberg lcm E, which is always below R² in a small-power range. This avoids trying to evaluate q individually beyond the BV threshold. The lcm coefficients remain the original signed ones; no unsound positivity inference is made when summing their main terms.

One can take definite compact exponent windows by smoothing their endpoints. On the hard gate the square is bounded by a fixed 4^(2/delta); the actual ordered product box upper of R48 §3, interchanging the two factors if the tag exceeds sqrtP, bounds the total weighted tag multiplicity in each small transition window of width v by O_{delta,b,epsilon}(v+1/L)\mathcal S_x, on either measure. Here both q and P/q have fixed positive-power height, so the same box calculation works throughout the compact range. Taking transition widths to zero after x tends to infinity evaluates indicator windows, with the still-charged O_b(delta) soft-gate error. In particular the model compact scalar in the earlier sieve R46/R48 residual is now specified explicitly through ordinary finite density integrals, including prime complements and all classes.

## 4. Individual high-q model law in the part below the BV margin

Fix kappa>0 with \(b<1/2-2b-\kappa\). For true primes q in
\[
                        R<q\le x^{1/2-2b-\kappa},
\]
restrict to the same compact band if desired. Let \(C_{M,q}^\mathrm{hard}\) be the hard-delta model square scalar for the actual tag q, with log weight \(t_q=\log q/L\) (prime multiplicity may be included). Then the following individual main holds **in summed L1**:
\[
 \boxed{\sum_q\left| C_{M,q}^\mathrm{hard}-\frac{H'_x t_q}{q-1}
       \sum_{\substack{E\le R^2,\ P^-(E)>x^\delta\\\mu^2(E)=1,\ (E,Q)=1}}
            \frac{\ell_E}{\varphi(E)}D_\delta(1-t_q-\log E/L)\right|=o_\delta(\mathcal S_x).}        \tag{5}
\]
To prove this expand the lcm E, and apply R48 (1) to D=qE for the ordinary hard rough complement P/D (sum over its finitely many exact counts j). The bound on q makes D≤x^{1/2−kappa}; P/D is of true positive-power height so no unit-complement term is possible. Since q>R and all E primes≤R, **D determines the actual q and E uniquely**. Thus even after taking absolute errors for every q and summing all E, the R48 L1 remainder is multiplied only by the fixed coefficient bound 3^(2b/delta), not by #q or #E. Repeated large prime tag multiplicities contribute only o_delta as described in §1. This is stronger than the integrated formula (4) in this subrange. Section 7 below improves the individual range to every fixed exponent below 1/2 by putting the entire square in the companion cell test. Neither argument extrapolates to arbitrary individual q near x^(1−epsilon). Formula (4) evaluates that remaining range as a whole, using the other small product tag E.

## 5. A true individual positive envelope across the entire compact q range

The pointwise upper below is essential for interpreting a potential fixed-q cancellation as a relative statement. For every fixed delta>0, all true primes \(R<q\le x^{1-\epsilon}\), for both i=T,M,
\[
 \boxed{0\le C_{i,q}^\mathrm{hard}:=\sum_u d i(u)J_\delta(P)U(P)v_q(P)t_q\mathbf1_{q\mid P}
                 \ll_{\delta,b,\epsilon} \mathcal S_x/q.}          \tag{6}
\]
Use the **actual fixed-q cofactor progression** rather than first deleting one of the ordinary slots. Write P=q a, so a has height Y=x/q≥x^epsilon. Keep the elementary positive assignment/random-mask majorant from #011 §07, as in the R44 and R48 box proofs. Choose its micro-band gap sufficiently late so its assignment product bound D_1≤x^a and fixed banned-prime cutoff x^theta have \(a+10\theta<\epsilon/2\) and theta<b. These choices are possible by the original geometric bands; group mark products are subpower. Recall \(\sum\lambda_a/D_1\ll H_Q\), \(\sum\lambda_a\ll x^a H_Q\). Choose a further fixed z=x^nu with \(0<\nu<\min(\theta,\delta,\epsilon)/2\). The actual A assignment condition is now q a=1 mod D_1 (since P=2u+1), and the fixed N class gives a fixed product class q a=c_P mod Q'. The prime q>R is outside every prime of D_1 and Q' for large x, since the micro/group primes are below x^theta. Hence these determine one reduced progression of the actual cofactor a with modulus D_1Q'. Its containing interval length is O(Y/(D_1Q')), at fixed positive-power height.

In this one-dimensional true interval, hard roughness of P forces a to be z-rough. For i=T sieve the actual prime N=q a+2 to z, and for i=M require its actual w roughness. At a banned u prime the bad root is q a=1. Outside the fixed primes and D_1, the three roots q a=0,−2,1 are distinct, with q invertible at all sieve primes by theta<b. At primes of D_1 the first two roots are automatically passed (P=1, N=3). Modulo Q' both forms are units by the fixed class. The elementary upper block sieve at the usual fixed depth has divisor level ≤x^(10theta), and its progression remainder summed over actual assignment coefficients is O_Q(H_Q x^(a+10theta)L^C), power-small compared with Y times any prescribed inverse log power. In particular it stays negligible uniformly for these q, not just for a dyad average.

The surviving three-root Euler product and actual group random-mask expectation are bounded by O(V(z)^2 V(x^theta) H_P) in i=T (uniform bounded corrections at pins as in the original positive box), and O(V(z)V(w)V(x^theta) H_P) in i=M. The model normalization 1/(L V(w)) restores exactly the same O(H_P/L³) in the second case. The true bound already has O(H_P/L³), with its true N prime tested to z. The original class factor and the sum of assignment weights then bound the actual mass of this prime tag by
\[
                \ll \frac{Y H_QH_P}{\varphi(Q)L^3}
                  \asymp \frac{X_A}{q\varphi(Q)L^2}=\mathcal S_x/q.
\]
This uses the exact original source mass formula and the positive upper only; the possibly large fixed overcount from omitted macro assignments is absorbed in its constant, not asserted to be a near-exact coefficient. Finally on the hard-delta gate \(U(P)\le4^{2/\delta}\) and \(v_q(P)t_q\le\log P/L=O(1)\). This proves (6) with a constant uniform in q and x (threshold for x may depend on all fixed choices). Repeated q factors cause no issue for this upper. It works also far above sqrtx; in that range the free cofactor a is short but still a fixed positive-power interval, and the cutoff and micro geometry were chosen to fit that actual length. There is no assumed distribution of high tags across different q. The explicit hard gate in (6) is legitimate in the original square comparison by the *global* O_b(delta) omission (1); we do not claim the same pointwise envelope before that omission.

## 6. Precisely what a fixed-q contraction must provide

On the hard gate put \(\Delta_q=C_{T,q}^\mathrm{hard}-C_{M,q}^\mathrm{hard}\) with the same tag log weights and square in both, and fix the compact q-band. By (6), \(h_q=q\Delta_q/\mathcal S_x\) is uniformly bounded by a constant depending on all fixed gates. The harmonic mass \(\sum_{q\ in\ compact}1/q\) is O_{b,epsilon}(1), with its ordinary Mertens value. Therefore any of the following are sufficient to pay the absolute summed compact tag discrepancy at o(\(\mathcal S_x\)) on that hard gate:

* a uniform relative pin saving \(\Delta_q=o(\mathcal S_x/q)\);
* relative pin convergence in the actual harmonic measure, meaning for every fixed eta>0 the primes with \(|h_q|>\eta\) have reciprocal sum o(1) (uniform boundedness follows from (6));
* an averaged relative square bound \(\sum_q q|\Delta_q|^2=o(\mathcal S_x^2)\), by weighted Cauchy--Schwarz.

These need not be equivalent and the desired one-sided signed comparison may use a weaker sum without absolute values. Their usefulness is that the scaled pin quantities have a common verified model density and a bounded physical envelope; exceptional tag sets of small *harmonic mass*, not merely a small fraction of all possible integers, cost little. A fixed finite number of compact exponent windows can also be discarded at an error proportional to their log-ratio harmonic lengths, directly by summing (6). This gives a uniformly weighted upper for arbitrary actual sparse q palettes in the hard compact tag range, not only intervals. The soft-gate omission (1) is paid once globally, not anew for each tag.

By contrast \(\Delta_q\ll_A\mathcal S_x L^{-A}\) for each fixed q uniformly in the compact band, with arbitrary fixed A but **without** the relative 1/q, would add no information at all to (6): all q exceed a fixed positive power of x. Even taking the minimum of those two bounds leaves the summable harmonic upper of constant, not vanishing, size. This explains precisely why the independent fixed-q graph inverse-log contraction on an unscaled endpoint norm is not yet an arithmetic comparison at the compact log-tag scale. To use it one needs a relative pin normalization, a genuine average square-function bound over physical tagged endpoints, or directly the signed averaged arithmetic comparison. The positive envelope (6) is on the pre-Cauchy actual tag scalar, not on arbitrary enlarged post-Cauchy endpoint arrays; it may not simply be inserted as their norm. A separate two-sided tagged norm estimate would be required. Summing a common endpoint norm over all q is not justified by uniqueness of a tag on one source anchor.

There is also an orientation point when connecting the compact square to the determinant graph. The existing c=1,+2 neighbor homogeneous expression has local tag multiplier 3*(shift)/z at the appropriate endpoint. Here the true/model prime replacement concerns N=mn=2eh+3 and the tag is on P=N−2. In its +3 adapted determinant, with physical positions z,z' and z'−z=3kD_R D_C, the homogeneous P-tag is
\[
       D_R P_C^\mathrm{hom}=\frac{m'z'-(3m-2m')z}{3km'}.
\]
At unit residues q coprime to the denominators this gives \(m=m'(1+(z'-z)/(3z))\pmod q\), **not** the original 3-multiplier. The fixed-q graph analysis needs this proper affine root coefficient and its true unit sector, or the corresponding verified variant. On nonraw homogeneous comparison terms it is still not a literal independently tested adjacent prime. The tensor R48 fixed-high-tag fibre audit also checks that the local repeated-root proof extends to this coefficient 1/3 (forward root S+shift/3, adjoint reverse denominator S-2shift/3), with its stated polynomial-q and no-wrap conditions; it does not extend to arbitrary log-height q or supply the relative 1/q bound. No analytic fixed-q comparison at the required relative normalization is proved in this note.

## 7. Improved low-q L1 model law up to every fixed sub-half height

The restriction q≤x^(1/2−2b−kappa) in (5) can be removed: it arose only by pinning qE together before the BV step. There is another literal factor split that keeps **the whole original square in the tested companion**. This strengthening also gives the full phase-weighted compact model on the unaltered square. It uses a particularly simple fixed-factor prime-product discrepancy bound, as also independently checked in the parallel sieve R49 analysis.

Fix any positive kappa and true primes \(R<q\le x^{1/2-\kappa}\), within the compact band if desired. Write P=q a. On J_delta one has U(P)=U(a), and a is hard-delta rough. For a fixed exact complement count k≥1 let
\[
                   F_k(a)=J_\delta(a)U(a)\mathbf1_{\Omega(a)=k}.
\]
This is nonnegative and bounded by a fixed constant (depending on delta,b), since the actual hard-delta factor count is bounded. It is the **entire** square multiplier, not just an arbitrary subset of its coefficients. Expand the signed lcm terms only to prove the ordinary cell proxy. With E squarefree hard-delta rough and E≤R², multiplicativity of the actual factor count is exact even when a contains repeats:
\[
 F_k(a)=\sum_{\substack{E\mid a,\ E\le R^2\\P^-(E)>x^\delta}}\ell_E I_{\delta,k-\Omega(E)}(a/E).
\]
Here the term is zero for count ≤0 at the heights of a/E in question. Choose b sufficiently small at the start, so those heights are separated from x^delta: \(1/2+\kappa-2b>\delta\). The signed coefficient harmonic sum is bounded by a fixed constant,
\[
 \sum_{E\le R^2,\ P^-(E)>x^\delta}\frac{|\ell_E|}{E}
        \le 3^{2b/\delta}\prod_{x^\delta<q\le R}(1+1/q)=O_{b,\delta}(1).
\]
Thus R46's ordinary unweighted exact-count cell formula (using its actual quotient a/E) gives the full cell ratio on a-height U_a, v=log U_a/L as
\[
       \frac{V_k(v)+o(1)}{L V(W)},\qquad
       V_k(v)=\sum_{E\le R^2,\ P^-(E)>x^\delta}\frac{\ell_E}{E}D_{\delta,k-\Omega(E)}(v-\log E/L).          \tag{7}
\]
The function synthesis is uniformly bounded and uniformly equicontinuous on the compact v range, by the bounded absolute harmonic sum and the ordinary finite-count density regularity. The model cell ratio is defined by the actual full-cell F_k count divided by the actual ordinary W-rough count; (7) is its main, not its definition. Nonnegativity and boundedness of F_k give bounded nonnegative cell ratios.

For the required twisted discrepancy one may proceed even more directly than the homogeneous GRH argument. After fixing E and the other j−1 true primes of the exact j-fold complementary product, the final prime is of height at least x^delta. A nonprincipal character/Mellin prime interval sum for that last prime is \(O(\sqrt{U_a/(EB)} L^C)\) by Dirichlet GRH, with B the product of the other j−1 primes. Since \(B\le2U_a/(E x^\delta)\),
\[
              \sqrt{U_a/(EB)}\ll (U_a/E)x^{-\delta/2}/B.
\]
The sum over B has bounded reciprocal prime-product mass for fixed delta,j. Divide the ordered distinct prime tuples by j!, and bound repeated-prime integer errors by the same power-small ordinary count (multiplicity bounded for fixed j). The log-height Mellin twist is inserted in the final prime sum with its actual character; no absolute integration over the oscillatory factor is needed. Thus the nonprincipal exact-j reciprocal discrepancy on arbitrary quotient intervals costs \(O(x^{-\delta/2}L^C)\) after the factor a^-1, multiplied by the bounded harmonic sum of |ell_E|/E. This proves the required arbitrary fixed inverse-log discrepancy of F_k on actually restricted intervals. Alternatively R31's square-root nonprincipal bound summed over E gives \(O(\sqrt{U_a}R L^C)\) before reciprocation, which also has a fixed power margin when b<1/4. The W-rough proxy's nonprincipal discrepancy and the principal full-cell cancellation are exactly the ordinary arguments of R46. This proof does not require arbitrary coefficients on high prime products to be independent; the entire E expansion is paid by the genuine harmonic coefficient bound.

Apply the original +1 Type II with this companion a test F_k and arbitrary bounded true-prime q multiplier, including t_q. Insert the fixed N class and the N low-rough polynomial unit pins exactly as before. For complex weight on the actual tag count, first do each nonnegative exact k term (so the N gate pointwise sandwich is valid); then add the finite phase coefficients. The proxy q prime pin count now uses **q alone**, not qE: q≤x^(1/2−kappa), q>W, and the small N/P W-rough sieve products are x^o(1). The W/low-N product has at most tau multiplicity in the weighted unit law. The cell coefficient V_k(1−log q/L) can be inserted with a uniform o(1) error as in R46/R48 (pay the bounded signed lower-poly envelope). Thus the same arbitrary bounded q-weight duality gives a summed L1 main for the hard model tag, including the total phase z^{Omega(P)} for any fixed |z|=1:
\[
 \boxed{\sum_{R<q\le x^{1/2-\kappa}}\left| C_{M,q}^{\mathrm{hard}}(z)-\frac{H'_x t_q z}{q-1}
       \sum_{E\le R^2,\ P^-(E)>x^\delta}\frac{\ell_E z^{\Omega(E)}}{E}
          D_{\delta,z}(1-t_q-\log E/L)\right|=o_\delta(\mathcal S_x),}       \tag{8}
\]
where \(D_{\delta,z}=\sum_{j\ge1}z^j D_{\delta,j}\) and \(C_{M,q}^\mathrm{hard}(z)\) includes the corresponding literal phase of P. The extra z is the true tagged prime q. In this formula 1/E, not 1/phi(E), is the ordinary companion-density divisor weight, since the E expansion was only used in the ordinary cell test. On these hard E supports its replacement by 1/phi(E) incurs o_delta relative to the bounded harmonic sum, so z=1 agrees with the prior (5) on their common domain. Repeated tag occurrences on the hard gate are negligible as earlier; their removal is a positive total error, not a change in the main normalization. There is no qE BV-level restriction in (8).

For the upper compact segment q≥x^(1/2+kappa), the actual companion a=P/q has product at most x^(1/2−kappa+o(1)); the O(1/L) boundary can be trimmed using (6). It is bounded below by x^(epsilon+o(1)) on the fixed compact band. Use the R48 full-pin model law with a as its squarefree hard product tag and prime q as its exact one-factor complement. The rare repeated-prime rows may be omitted as before. The actual factor t_q=1−log a/L+O(1/L) cancels the ordinary prime complement density 1/(1−log a/L). Thus a smooth compact window F on this upper segment has the model phase-square main
\[
              H'_x\sum_{a\text{ in the corresponding hard product window}}
              \frac{U(a) z^{\Omega(a)+1}}{\varphi(a)} F(1-\log a/L)+o_\delta(\mathcal S_x).             \tag{9}
\]
For exact interval endpoints the O(1/L) changes of exponent are paid by (6) and the ordinary prime reciprocal sums in those small q intervals. Formula (9) is aggregated by the range of a; it is not an individual q law for q above the BV threshold. The balanced intermediate q-strip x^(1/2−kappa)<q<x^(1/2+kappa) on both physical populations has total upper mass \(O_{\delta,b,\epsilon}((\kappa+o(1))\mathcal S_x)\), directly by (6) and the prime harmonic sum. Choose kappa small after the fixed delta,b error constants. Therefore (8),(9) give an alternative whole compact phase-square model law with arbitrary small relative fixed-accuracy error, under the same actual hard gate, and removing it again costs (1). This improves the earlier Pin=qE argument specifically at the central tagged BV range. It does not evaluate the true preceding-N-prime signed phase discrepancy there. The true harmonic envelope and the fixed-q relative summation conditions of §§5–6 are unchanged.

**Status.** The model compact logarithmic tag law (4), improved low-q phase-tag individual L1 law (8), and upper tagged model integral (9) use the stated R46/R48 exact proxy and adapted TypeII/unit inputs. The real harmonic envelope (6) is a positive ordinary progression sieve on the original full carrier, at the correct per-tag scale for all compact high q and with the hard-gate omission controlled by (1). These are actual quantitative input/target refinements, not a proof of the missing tagged signed graph comparison or of twin-prime infinitude.
