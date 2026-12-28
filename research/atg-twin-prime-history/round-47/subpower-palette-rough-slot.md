# A near-disjoint rough slot with the original growing allocation bands

R47. R46 isolated the conflict between fixed disjoint bands (good endpoint norms) and the actual growing-band Type II/positive extraction theorem, and quantified the uncontrolled overlap in the original broad rough slot. There is a useful intermediate construction: preserve every original growing ordinary band and its harmonic geometry, but prohibit the rough slot from using the ordinary palette up to a carefully chosen **subpower** cutoff. This retains the analytic long-factor proof and positive shifted model while reducing the number of overlapping bands to O(log log log x). The same-source relative endpoint norm gain is a positive power of log x. It does not close the full neighboring-prime signed comparison.

## 1. New actual carrier, not a fixed-band theorem

Use the companion's genuine growing-band rough-integer-slot source (R46), with ordinary bands Q_j={p:c1 s_j<=log p<=c2 s_j}, s_j=s'2^-j L, the source c1=1,c2=6/5, fixed sufficiently large r0 slots in each band, and terminal s_jx~log L. Keep the original group palettes, W_1 and its full positive geometry, with no parity requirement. Write L=log x, H=log L. The exceptional integer slot in a fixed late band lies in [x^tau,x^eta], with 0<tau<eta fixed, eta<b_*/4. As in R46 its base rough cutoff may be W_r=exp(L^b), d<b<=1/2 where d is the upper group exponent; keep the original W=exp(sqrt L) for row proxies or strengthen the row rough support as in R30. The easier choice b=1/2 uses the source cutoff directly.

Let B be the union of the original ordinary prime palettes, and set

    Y_c=exp(L/H^4),
    S_x={p<=W_r} union {p in B: W_r<p<=Y_c}.

Require the designated integer r to have no prime divisor in S_x in its original height interval. All other actual labelled slots remain unchanged. For large x, W_r<Y_c<x^tau, and Y_c=x^o(1). The special slot is still group-free and disjoint from the entire lower ordinary palette up to Y_c. It may overlap the upper bands; only O(log H) of them remain. This is a condition on the actual integer r, not an independent replacement of its factors.

Call the new nonnegative whole carrier A_nr(u)=a_nr(u_*)W_1(u), with the original factorial normalizations but this actual substituted slot predicate. It is distinct from both #011's parity carrier and the unmodified companion rough carrier. In particular the source's terminal residual and next-band capacities are kept; we do not invoke the printed Type II theorem on a fixed number of bands.

## 2. True local mass and long-factor oscillation

For any fixed polynomial-height interval J subset [P',2P'], P'>=x^tau0, tau0>0, use ordinary consecutive Bonferroni truncations on the actual prime set S_x. Choose even h_s=2 ceil(H^2). Their divisor coefficients have modulus <=1, and select only squarefree d of at most h_s+1 primes <=Y_c. Thus their level is

    D=Y_c^(h_s+1)=exp(O(L/H^2))=x^o(1).

Since sum_(p in S_x)1/p=O(H), the consecutive gap in actual integer counts is at most

    P' (C H)^(h_s+1)/(h_s+1)! + O(D).

This follows by counting each actual divisibility progression with O(1) error and bounding the selected-prime reciprocal sum by its ordered factorial. The independent Euler model has the identical gap. Thus, uniformly on interval truncations as an absolute-error assertion, the true count differs from |J| V_S by a quantity smaller than P' times every fixed inverse log power, where

    V_S=prod_(p in S_x)(1-1/p) >= prod_(p<=Y_c)(1-1/p) >> 1/L.

On fixed-ratio windows this is a genuine relative asymptotic; partial summation gives reciprocal mass asymptotic to log(end/start) V_S. The global slot harmonic mass is H_r^nr~(eta-tau)L V_S.

Let V_0=log(6/5), rho=V_0/log 2 in (0,1). The prime reciprocal mass of each ordinary band at minimum p>=W_r is V_0+o(1), uniformly by the prime number theorem. The number of complete ordinary bands between W_r and Y_c is ((1-b)H-4 log H)/log 2+O(1). The incomplete boundary bands cost bounded factors. Thus the actual product is

    V_S ~asymp L^(-b) exp(-rho[(1-b)H-4 log H]),
    H_r^nr ~asymp L^((1-b)(1-rho)) H^(4 rho).                    (1)

The PNT errors for the O(H) bands with subexponentially large minimum prime and the sum of squared reciprocals are negligible. Thus (1) retains a positive log-power gain over a prime slot despite excluding almost all overlapping bands.

The companion §04 long-rough-polynomial lemma uses the upper polynomial for the actual W-rough indicator and its harmonic coefficient bound, then derivative tests on the long integer sum. Apply exactly that argument with the polynomial just constructed. Its normalized replacement error is smaller than every fixed inverse log power, and

    sum_d |lambda_d|/d <= prod_(p<=Y_c)(1+1/p) << log Y_c <= L.

For every retained d and character modulus q of fixed log-power size, the free progression variable still has size P'/(d q)>=x^(tau0/2). The original logarithmic derivative tests and partial summation therefore give arbitrarily prescribed log-saving cancellation for |t| beyond a sufficiently large fixed log power and |t+sigma|<=x^2. This is a proof for the specific subpower sieve S_x; no arbitrary coefficient on the long integer factor or polynomial-height forbidden-prime set has been inserted.

The slot still avoids all group primes and is a unit modulo fixed-log-power arc denominators. Thus the §04 comparison arithmetic has its same group-free long integer factor, with the needed oscillation estimate. The marked small-prime exceptional-time, sparse residual mean-square and low-time m discrepancy arguments are unchanged. The endpoint convolution remains bounded by a fixed log power times tau(n_*)^2. If b<1/2 and its crude pointwise bound is too large for source transference pairing, use the genuine fixed higher divisor-moment clipping of R46 §3: the discarded mark-independent endpoint L2 norm is arbitrarily log-small, the absolute Schur bound pays its insertion/removal, and the original full endpoint factorization is restored before stripping shared labels and comparison arithmetic. The original parameter order is unchanged. At b=1/2 the old sup bound is only improved by restricting the slot.

This extends the companion shifted-correlation proof to this actual extra subpower predicate. It does not assert the printed theorem for an arbitrary extra mask.

## 3. The prime model extraction survives on the new actual carrier

The companion §05 allocation depends only on ordinary logarithmic ranges and puts the whole exceptional integer into h. Its next-band capacity, last-scale residual, and Fourier separation are unchanged. The actual large-group-part tail counts rough m divisors with the original W; the exceptional slot is still group-free. Pointwise bounds a_Q(v)<=tau(v), a_h(h)<=L^C tau(h_*) remain valid by fixing the designated integer divisor and then ordinary band multiplicities. The total harmonic mass remains fixed-log-power. The modified §04 theorem from section 2 supplies the Type II shift input.

For +3 use the exactly verified R44/R46 amendment: retain 3-free e in the positive Cauchy enlargement, determinant shift 3k, character difference modulo 2|k| and 6|k|, and the original separated phases with the modified integer slot. All supported source primes, including those of r, exceed 3. The fixed unit-class and neighboring log-power pin twist proof is unchanged.

In companion §06, the candidate-mass proof uses a pure Q_0 prime as the free macro-localizing slot, with the special integer in the free small-height tail. This proof needs only the tail's actual range and its normalized positive harmonic choice; (1) supplies the harmonic mass. Hence

    X_nr ~asymp x H_Q^nr H_P/L,    X_nr>=x L^-C

with the entire actual new H_Q^nr. Type I extracts the same pure Q_0 prime and residual coefficient <=L^C tau(v), so the weighted fixed-class maximum remainder proof from R44/R46 is unchanged. The balanced micro assignment includes the complete new integer r as an actual pin entry. Its extra restrictions are already satisfied by that true entry; dropping omitted pure macro restrictions is the source positive upper only. The micro harmonic mass comparison uses the same H_r^nr in both totals. The +3 fixed-class initial/unbalanced roots -3/2,-1/2 and balanced products 0,3,2, prime-strict model constants, and logrough gate twists of R44 carry over. No parity condition is newly asserted.

Consequently with P=2u+1, N=2u+3, prescribed fixed primitive class modulo Q=6M as in R44, and the actual logrough model Lambda_w(P),

    T_B^nr := sum_(N prime,fixed class) A_nr(u)Psi(u/x)Lambda_w(P)
                 >= c_nr X_nr/(phi(Q)L)                        (2)

for all sufficiently large x after the fixed parameters, using the modified companion analytic proof and the audited R44 extraction. The positive constant is uniform for sufficiently large fixed M after the carrier geometry, thresholds depending on M. This is the prime N/model P atom, not two primes.

The R45 false-composite omission bound persists on the new whole carrier: its freely varying designated prime for the positive pin upper is a pure Q_0 prime, not the modified rough slot. That slot is merely another fixed actual factor in the positive sum; its true mass H_r^nr multiplies the pin upper and X_nr in the same way. All its prime factors exceed L^20. Thus on this distinct source and its actual R45 nonnegative G(N) class-supported rough mask, retaining the lead's false-cohort smallness choices, the same sufficient criterion is

    Z_A^nr >= Z_B^nr - eta X_nr/(phi(Q)L)
                 for arbitrarily large x, eta<c_nr/2.           (3)

Under finite twins the true actual two-prime atom is eventually absent, whereas (2) remains positive and the genuine false-composite upper has the chosen small relative size. This conditional sufficiency is not a proof of (3) and not a claim about the original all-prime parity source.

## 4. Exact repeated-factor overlap upper and a genuine norm gain

Use the strict R30 row geometry: actual m R=x^sigma-rough with sigma above the largest ordinary exponent and special slot top eta, and below the intended least-prime cutoff. All h ordinary and special-slot primes are below R and group primes are disjoint. Thus a graph position n=m t g determines m, the non-group h product t and the group integer g. Only the v,r splitting inside t is in question.

Fix one separated prefix branch. Its normalized positive ordinary coefficient a(v) in a band with r_j<=r0 slots and multiplicities alpha_p is 1/prod alpha_p! (the fixed high-band scalar is treated separately). Define b(t)=sum_(v r=t) a(v)1_(r obeys the new slot predicate); allowed phases are bounded by this positive coefficient. Write H_ord=sum a(v)/v, H_h=H_ord H_r^nr. We prove for fixed-ratio compatible t windows T_0<=t<=cT_0

    sum_(t~T_0) b(t)^2/t << (H_h/L) H^C.                       (4)

Expand two actual ordinary products v1,v2, g0=gcd(v1,v2), a=v1/g0, b'=v2/g0. Their common t representations have r1=b' s, r2=a s, t=lcm(v1,v2) s. Necessarily the mismatch factors a,b' avoid S_x. Every mismatching ordinary prime is >Y_c and <=the rough slot top. Thus only O(log H) bands admit mismatches; every lower ordinary band's prime multiplicities agree exactly.

The actual pair harmonic factor has an exact upper even with repetitions. In a band put gamma_p=min(alpha_p,beta_p) and u_p,v_p its two exclusive multiplicities. The denominator in the pair harmonic weight is p^(gamma_p+u_p+v_p), while

    1/(alpha_p! beta_p!) <= 1/(gamma_p! u_p! v_p!).

Relax the exclusivity in the positive upper only. For common slot count r_j-s and exclusive s at either end, multinomial sums give

    sum_(band pairs) a_j(v1)a_j(v2)/lcm(v1,v2)
       <= sum_(s=0)^r_j V_j^(r_j+s)/[(r_j-s)!(s!)^2]
       <= [V_j^r_j/r_j!] exp(r_j V_j).                       (5)

No squarefree approximation is needed. In a band with no mismatches v1=v2, its factor is <=H_j=V_j^r_j/r_j!, since a_j<=1. Hence the entire unrestricted pair harmonic weight under the genuine mismatch restriction is bounded by H_ord exp(r0 sum_(allowed bands) V_j)<=H_ord H^C.

To recover the actual t localization split into two cases.

* If max(a,b')<=x^(tau/2), then both r1,r2 in the slot imply s>=x^(tau/2); the t dyad restricts s to a fixed-ratio interval. It avoids S_x, so the short harmonic upper from section 2 costs O(V_S)=O(H_r^nr/L). Combine with (5).
* Otherwise choose a fixed ordinary tail cutoff J_1 so that all ordinary factors in bands j>=J_1 together have product <=x^(tau/4). A mismatching prime p must then occur in a band j<J_1, of fixed polynomial height. Take a union over its fixed-many possible bands, multiplicity roles and label choices. Hold all other factors and s fixed. The t dyad localizes this genuine prime (or its fixed power in the lcm) to a fixed-ratio interval. Its reciprocal prime sum costs O(1/L) by PNT; a higher power only decreases the bound. The other fixed-band prime sums are bounded constants relative to H_j. The unrestricted reciprocal mass of s avoiding S_x up to the slot top is bounded by its positive Euler product, namely

       prod_(p<=x^eta,p not in S_x)(1-1/p)^(-1)
          << L V_S ~ H_r^nr,

  since Y_c<x^tau. This supplies the same local factor H_r^nr/L, with only fixed geometry costs.

These two cases prove (4) with actual repeated-prime weights and no uniqueness assumption inside the h ordinary/rough decomposition.

For a physical position n~Z and fixed group integer g, the Rrough m dyad count is <=C U/L. Use the allowed t interval n=m t g, its reciprocal bound (4), and U<=C Z/(t g). For the original full lifted group state measure including squared damping, its total normalized reciprocal mass is

    H_(P,J+ell)=prod_g [ F_g(q)/V_g^(J+ell)
                    *sum_(ordered distinct J+ell lists) prod 1/(p-1+q)]
                  <= (1+o(1)) H_P,

where F_g(q)=prod_(p in g)(1+q/(p-1)). Indeed B_g=sum_p 1/(p-1+q)=V_g+O(sum p^-2), and the distinct-list sum is <=B_g^(J+ell). Their product differs from the ordinary H_P formula by at most prod (B_g/V_g)^(J+ell-1)=1+o(1) for fixed original J (or slowly growing J within the same negligible exponent budget). For an exact-count projected group measure the normalized reciprocal factor is <=1 instead, as in R40.

Thus the actual physical endpoint norm satisfies

    ||f||^2 << Z H_P H_h H^C/L^2                                (6)

in the original lift, and omit H_P under the exact-count projection. This holds for the actual bounded row coefficients, allowed phases and fixed profile; no independent replacement of the factors was used. The typical prime-slot profile at the same ordinary geometry has mass comparable to H_ord and corresponding separate norm budget without this rough-slot overlap. Here the actual source and natural two-endpoint product scale increase with H_r^nr, and the only extra multiplicity cost is H^C. Consequently the relative gap gains a factor

    H_r^nr/H^C = L^((1-b)(1-rho)+o(1)),

a strictly positive log power **at the original ordinary geometry**. We do not get a bounded ratio, because H_ord remains a small harmonic mass of O(H) prime bands and row roughness itself costs a logarithm. Uniformly scaling all coefficients multiplies their squared norms and two-endpoint product scale equally, so cannot create an additional gain.

## 5. Actual five-root normalization survives this source

For the R42/R45 positive expanded column comparisons, keep every labelled representation in the positive tuple sum, so overlap multiplicity does not cost the separate norm factor (5). The true designated-prime pair count becomes h=A r,h'=A' r', with r,r' avoiding S_x and of the genuine designated slot heights. For fixed other factors and r, the actual n,r' affine progression from h'-h=k n has nominal length V/A' times its gcd factor, still power-long if the designated slot height exceeds K_0 by a fixed power. The mixed two-form sieve now imposes n true prime (or positive-power rough) and the actual modified rough slot r'. It can include the entire set S_x in the r' conditions, since Y_c=x^o(1) is below the permitted fixed-power sieve level. Its local density at r' is V_S, giving the reciprocal sum at the same scale (V/H)g_0 V_S/L ~ (V/H)g_0 H_r^nr/L^2. The first designated r window gives H_r^nr/L.

In the real common-divisor pin sums, distribute each pin prime power between its actual ordinary/group A part and its rough r part; at most a fixed factor to Omega(a) is incurred in the choices. Any pin on r is <=|k|, below its height by a fixed power; the quotient r/(pin) remains power-long and avoids the exact same S_x. Its local reciprocal bound is O(H_r^nr/(L pin)). The original full group harmonic pin law and ordinary factorial pin law apply unchanged. Thus the R42 relation count retains the product H_h H_h' rather than a separate endpoint geometric mean. The R45 singular-factor average over C_-=3h-h' and C_+=3h'-h uses its same two linear pins and same mixed upper sieve; its absolutely convergent divisor expansion is unaffected. The actual e,m,m',N2,N2' roots, Q e/k class savings and both genuine G upper masks remain unchanged. Consequently on the same strict power margins the R45 unsigned bound retains exactly the natural form

    Q_off^abs(E') << U x H_h^2 H_P^2/(Q^2 L^8),
    sum_(d~D)|B_d| << x H_Q^nr H_P/(Q L^4).

This is for the true positive equality/weight tuples with the designated slot replacement, not a signed relative estimate. The target X_nr/(phi(Q)L) increases at the same new slot scale, which is why the relative improvement in (6) is meaningful but not a complete contradiction.

## 6. Alternative narrowing, and why complete disjointness is different

One could also reduce the original broad-slot overlap exponent by narrowing every ordinary band while keeping their number growing: c1=1,c2=1+epsilon with a small fixed epsilon after choosing r0, lambda=2 and the original separated group intervals. The next-band room inequality remains, the Q_0 log width is still a fixed positive-power interval, and the finite prefix/micro gap choices of the source remain available. Formula (5) then bounds the broad-slot overlap by exponent at most (1-b)r0 log(1+epsilon)/log 2, as small as desired. But shrinking each band increases the loss in the full ordinary harmonic mass across O(H) bands; its absolute density-gap cost can outweigh the relative gain. The construction above keeps the original ordinary geometry; the loss in the new slot harmonic is exactly the fraction rho in (1), not a change to every ordinary band.

Complete disjointness by excluding all ordinary primes up to the slot's top polynomial height is not justified by the long-integer proof here: the increasing-depth rough sieve polynomial would then exceed its long-slot range. Likewise a truly fixed number of disjoint ordinary bands still lacks the original terminal O(log L) allocation residual for its fixed-log-power shifted theorem. The actual subpower exclusions avoid both problems and supply a genuinely intermediate source with the positive prime model intact, rather than assuming either missing theorem.

**Status.** A near-disjoint rough-slot carrier preserving the original growing allocation and positive shifted extraction has been established at the paper level of the companion/R44 analytic inputs. Its ordinary overlap cost is only a power of log log x, while its new harmonic mass is a positive log-power gain at the original geometry. The unsigned natural five-root comparison transports to it. The full signed coupled neighboring-prime comparison and twin-prime conclusion remain open.
