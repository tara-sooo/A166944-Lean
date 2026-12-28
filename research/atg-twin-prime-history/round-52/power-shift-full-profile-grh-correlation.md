# Polynomial shifts of the full marked correlation: a GRH total-major-arc bound

R52. We extend the companion's signed shifted-correlation estimate, with its actual full endpoint profiles, to a restricted polynomial-shift range under Dirichlet GRH. The new ingredient is exact orthogonality over **all** rational centers above k theta, and the log-sharp Mellin estimate for the actual centered row. This is an **absolute arbitrary-log** shift estimate, not the required polynomial 1/|k| relative estimate. The fixed-log-shift range gives the relative input for the rough model; the large-shift summation remains open.

Use the official companion *Weighted dilation graphs, smooth shifted primes and totient fibers*, September 24, 2026, [§02 transference](https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/02-transference.tex), [§03 ideal kernels](https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/03-ideal-kernels.tex), [§04 lifted correlations](https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/04-shifted-correlations.tex). In this note the group damping parameter is denoted q_gbl, and a rational arc denominator q_arc; the whole reconstructed neighboring integers are Q,Q'. Logs use L=log x.

## 1. Precise endpoint and shift hypotheses

Keep the source group geometry, the same full group mark weights, factorial normalizations, ideal kernels and raw-plus-comparison patterns of §02–04. In particular D_R,D_C are their genuine shared/free products. The raw ordinary/rough endpoint is that of §04 lines 41–67 (including the R47 near-disjoint version), with an actual row m in [U,2U), U>=x^u0 for fixed u0>0, and coefficients bounded by a fixed log power. The whole first endpoint uses a **centered actual fixed-power rough row coefficient** alpha, not an uncentered prime count and not an independently sampled cofactor. Assume its normalized sums over every subinterval have, for polynomial modulus and polynomial imaginary height,

    |sum_m alpha(m) chi(m) m^(-1+it)| <= L^C / sqrt U
                                      (chi nonprincipal),       (1)
    |sum_m alpha(m) m^(-1+it)| <= L^C (U^-1/2 + (1+|t|)^-1),    (2)
    |sum_m alpha(m)/m| <= x^-c0 L^C.                            (3)

These estimates apply on the actual intervals also after bounded-variation height weights where their centered principal mean is preserved. The row is supported on m all of whose prime factors exceed x^sigma, sigma>0 fixed. The source endpoint may carry a fixed extra multiplicative character chi_0 of polynomial modulus, provided every supported row m is a unit at that modulus. The other endpoint's row coefficients may be arbitrary bounded (and interval restricted), as in the source theorem. Products and phases use the same actual m factorizations.

For the actual continuous fixed-power centered proxy I_gamma-(D_gamma/D_sigma)I_sigma, (1),(3) are R31 fixed-power-proxy-and-switched-allocation.md eqs. (1)–(6), (4), and the conditional actual cofactor and height decomposition of R49. For clarity the log-sharp version (2) follows from the same finite prime cycle-index polynomials: use the R28 curved Perron contour with real part max(1/2,1+(1-log(1+|v-t|))/log U). The time-twisted GRH prime estimate is inserted in each P_1 before real partial summation; on Re s>=1/2 its error is a fixed log power, while its principal main integral is O(U^(1-Re s)/(1+|v-t|)). The contour makes this main bounded on the remote part. The higher P_a are bounded absolutely by a fixed log power at Re s>=1/2. Near |v-t|<=1 the contour is to the right of 1; finite degree and the majorant bound give a fixed log power. The vertical integral is at most L^C(sqrt U+U/(1+|t|)); division by m and real bounded-variation partial summation give (2). This is the log-sharp version, essential because a fixed U^epsilon loss would not be paid by the subpower free-product length. The fixed grouped B and separately fully centered residual of R49 satisfy these same estimates by their prime/cofactor product or finite rough-density representation. Arbitrary prime-tag coefficients z_P at polynomially many tags are **not** asserted to obey (1) with the sharp sqrt U bound; the R49 triangle estimate alone is weaker. We require (1)–(3) for the particular actual marked test to which the theorem is applied. Dirichlet GRH is the previously used external input.

Let Z have polynomial height, Z>=x^z0 and Z<=x^z1 for fixed positive bounds. Let 0<|k| be integral, polynomially bounded, with

    gcd(k, all group primes)=1,
    |k| <= x^(sigma-eps),
    |k| <= U x^-eps,
    |k|^3 <= Z^2 x^-eps,                                      (4)

for some fixed eps>0, and the ratio |k|/Z power-small. The second condition guarantees m unit at every modulus |k| times a fixed log power; it is not a group-coprimality assertion (the group primes are subpower). The last margins apply to the skew physical cells under consideration, e.g. k below U by a power when Z has the strict high-h margin. All endpoint supports are in the genuine fixed-ratio windows, all logarithmic frequency and smooth cutoff bounds in §04 are fixed log powers. If an additional e,n cutoff is pulled back, it must have the original such separation bound; for instance retain k comparable to U/E and the compatible raw position dyad.

We prove the same as §04 shift bound, for every fixed D0:

    sum_w Psi(w/Z)/w * w^(ia1)(w+k)^(ia2)
           conj(F0(w)) G0(w+k) W_ell(w) W_ell(w+k)
       = O(L^-D0).                                            (5)

Here the damping weights are the original ones; §2 also includes q_gbl=0, interpreted as **exact distinct group counts** with group prime powers permitted. No whole-prime mask or arbitrary hard high conductor is inserted in (5). The estimate holds with an arbitrary fixed-log-power periodic factor of w (and separated fixed-log-power residue restrictions on the row labels); §6 spells out the actual neighboring logrough pin. This is an absolute fixed-shift estimate.

## 2. Audit of k and damping in the transference/stripping proof

In §02 the only substantive uses of a bound on k, aside from graph displacement locality, are the physical compatibility of active labels at lines 375–381 and the dirty promotion bound at lines 851–893. The former needs p|kD=>p|D for group prime p, exactly the first condition of (4). In the latter the small omitted product has size exp(O(ell T L^b))<p for a big prime p, and the promotion congruence determines its residue after inversion of k, D_B and the permitted denominators. All those inversions remain valid when p does not divide k; the size of k is immaterial. The small omitted product uniqueness and both orientation arguments are unchanged. Root residue replacement §02 lines 212–307 works with arbitrary integer offsets: incompatibilities are exact residue equalities, the active modulus and the Bonferroni term count depend on the number and heights of labels, not on k. The return integral has the same uniform real theta. The memory, ghost, rank, clean-ideal and absolute path estimates use translation by kD, with the arbitrary ideal parameter Theta; none requires its size. §03 ideal norm is uniformly over all real Theta, with no shift-size condition. We do not modify its probability measures or kernel family.

For the physical pairing corollary (§02 lines 1260–1339), replace its physical intervals of length |k|D_max by blocks in each integer coset modulo |k|, of O(D_max) consecutive sites in that coset index. The graph preserves these cosets and changes their indices by at most D_max. There are O(D_max) sites per block and a bounded overlap of neighboring blocks. The PSD trace and spectral Holder proof is now identical: sum every block/coset by Holder BEFORE bounding the aggregate trace over the original whole root interval. That trace is exactly the global root moment already proved. No residue replacement on a short individual coset and no factor equal to the number of cosets is used. The pointwise f and norm bounds of the source are unchanged, and log D_max=o(R), R=L^0.52. This establishes the same arbitrary-log physical signed residual for every k in (4), on the original marked endpoint vectors.

We use the actual q_gbl=0 projection only with the following uniformity argument. Fix 0<q_ref<1. The physical row bound (source lines 143–155), initial list mass, root Bonferroni, memory expansion (q_i either q_gbl or sqrt q_gbl, eta_i=1-q_i), and ghost/Schur ratios at lines 442–476, 681–702 are uniform for 0<=q_gbl<=q_ref. Choose rho^2>sqrt(q_ref) and the memory Schur v once; A_i=q_i/rho^2 and the birth/death coefficients remain bounded with a fixed gap in the visit ratio. The clean small-map bound at lines 924–951 is likewise bounded by its q_ref version. The baseline b_p and measure perturbations are uniform because 0<=eta_i<=1. At a compatible active path if deterministic damping vanishes, its weight is zero in both models; otherwise the same relative CRT proof applies. Exact identities at zero use 0^0=1 (empty damping), or finite positive-q limits with these uniform bounds. Distinct-birth restoration, the other memory and edge bounds and the §03 ideal estimate have no inverse power of q_gbl.

In §04 raw stripping, the only displayed singularity as q_gbl->0 is the overlap error at lines 201–218, estimated there by q_gbl^(-2Ms). Repair this bound by first bounding every actual overlap contribution at q_gbl<=q_ref by its absolute positive q_ref contribution (physical/endpoint damping exponents are nonnegative). Apply the printed overlap estimate at that fixed q_ref, including q_ref^(-2Ms)=L^{O_J(1)}. The reference **unrestricted** overlap term is also dominated at q_ref. Thus the error is still L^{O_J(1)} exp(-L^a), uniformly down to zero, without dividing by zero or choosing q after x. Away from overlap the stripping identity is exact at q_gbl=0: w endpoint weight W_t(0) is the falling-factorial normalized indicator of exactly t distinct group primes with powers allowed. The free-label exclusions and comparison L2 and endpoint sup bounds are similarly uniform by q_ref domination. Optional exclusion of group-prime squares has the ordinary negligible reciprocal-square upper cost; not needed for the stated exact distinct-count projection.

All remaining §04 lift steps (Mellin cutoff n/(ZD), shared reciprocal draws, fixed log-power coefficients/splits) are valid for polynomial Z: the only needed position height for the root/damping and divisor estimates is positive polynomial, and kD_C remains o(Z D_C) by |k|/Z power-small. The comparison scales are now Y=ZH' of polynomial height, where H' is the product of the lower free-cell endpoints and

    exp(L^c_group) <= H' <= exp(O(T L^d_group))=x^o(1).

We retain the original ideal kernel and raw-minus-comparison identities. Compared with the original proof, the remaining change is precisely the major-arc endpoint energy of §04, addressed next.

## 3. All rational centers above the multiplied frequency

The comparison multiplier for the two independent free products is
M(theta)=E b_1(D_A)b_2(D_B)e(-k theta D_A D_B).
The normalized bilinear estimate in §04 lines 308–332 applies to k theta itself with its same denominator bound H'/L^C and no change of k. Hence except for arbitrary-log-small multiplier size, theta belongs to major arcs satisfying

    dist(k theta, u/r) <= L^C/H',   r<=L^C.

For each such r the lifted centers are contained in a/q_arc for ALL a mod q_arc=|k| r, with width at most 1/B, B=|k| H'/L^C (enlarging fixed exponents harmlessly). We must not pay each of the q_arc centers separately using a worst Fourier bound. Within each r family, the arcs are disjoint for large x (q_arc/B << L^C/H'); overcounting between the polylog many r families is harmless. We will prove

    sum_(a mod q_arc) integral_(|beta|<=1/B)
                    |Uhat(a/q_arc+beta)|^2 d beta <<_A Y L^-A   (6)

uniformly in r. Here U is the actual first endpoint comparison sequence, and V is the other. Then the union's total U energy is arbitrary-log-small, and Cauchy with the global L2 bound of V bounds the comparison main. No cardinality factor polynomial in k is taken outside (6).

Collapse only the non-m factors in the original U endpoint:

    U(w)=Psi_1(w/Y)w^(iv) sum_(m v0=w) A_m C_(v0),
    A_m=alpha(m)chi_0(m)m^(i sigma_0).

Because m is group-free, the group weights depend on v0 only. The full original remaining slot weight, long rough predicate, phases, and bounded big-mark coefficients are kept in C_(v0); its crude bound |C_(v0)|<=L^C tau(v0)^C follows by the original finite divisor convolution and bounded mark weight. No assertion of independent h and h' profiles is made. On this support v0~N0=Y/U, and all m are units modulo q_arc. Thus d=gcd(w,q_arc)=gcd(v0,q_arc) is determined entirely by the residual factor.

There is exact orthogonality between different d sectors AFTER the sum over a: if w=w' mod q_arc, then their gcds with q_arc are equal. Therefore for every beta,

    sum_a |Uhat(a/q_arc+beta)|^2
       = sum_(d|q_arc) sum_a |Uhat_d(a/q_arc+beta)|^2.          (7)

No Cauchy factor tau(q_arc) is needed. In the d sector put q_0=q_arc/d, v0=d v1, with gcd(v1,q_0)=1. Use normalized unit character coefficients

    c_a(chi)=1/phi(q_0) sum_(r in units mod q_0)
                                e(ar/q_0) conj(chi(r)).

Then Uhat_d(a/q_arc+beta)=sum_chi c_a(chi) Uhat_(d,chi)(beta), with the exact factors chi(m) and chi(v1) inserted in the two genuine sequences. Complete additive orthogonality gives

    sum_(a mod q_arc) c_a(chi) conj(c_a(psi))
                      = q_arc/phi(q_0) * 1_(chi=psi).         (8)

This is valid also for imprimitive and principal characters, q_0=1, and nonunit residuals (they were already split). Thus (7)–(8) give the precise normalized total arc energy as a weighted sum of zero-centered character local energies.

## 4. Character local energies at the actual shortened time scale

Use the actual local Fourier-to-Mellin lemma in §04 lines 420–470 with H replaced by B. The error for each (d,chi) is

    O((B/Y)^2 sum_w |U_(d,chi)(w)|^2)
          << Y L^C tau(d)^C (B/Y)^2/d.

The latter follows from the divisor moments on w divisible by d. B/Y is power-small; the summed error will be paid below. Fourier-separate the smooth cutoff in w/Y, inserting w/Y to work with reciprocal factor polynomials as in the source. The resulting normalization after division by Y is a smooth Mellin integral of the product of

    A_chi(t)=sum_(m~U) alpha(m)chi_0(m)chi(m) m^(-1+i(t+fixed phase)),
    R_d,chi(t)=sum_(v0~N0, gcd(v0,q_arc)=d)
                      C_(v0)chi(v0/d) v0^(-1+it).

The Mellin effective time is T0=Y/B. The source smooth logarithmic cutoff has Fourier integral norm L^C. Its polynomial-height tails, and the tails of the local Mellin kernel past a sufficiently large polynomial height, are power-negligible by taking fixed integration-by-parts orders sufficiently large. For the retained shifts in t the mean-value bounds below are valid on arbitrary intervals, and the principal small term is integrated over the whole real t range; hence no loss from a possible large polynomial Mellin shift under the cutoff. Equivalently choose the outer polynomial truncation larger than all support, modulus and T0 powers, then use the usual Schwartz tail with the trivial divisor-moment endpoint sup. The errors may be taken smaller than every required fixed power, even before summing q_arc characters.

On writing v0=dv1 the reciprocal coefficient square bound is

    sum |C_(dv1)/(dv1)|^2 << L^C tau(d)^C/(d N0).

The actual Dirichlet mean over a time interval of length T', including any translation and its fixed phases, is therefore
O(L^C tau(d)^C (T'/(d N0)+1/d^2)),
since the polynomial v1 has scale N0/d; also its pointwise absolute value is <=L^C tau(d)^C/d. The same statements hold if the polynomial is empty (e.g. d>2N0). After the local time weight (1+|t|/T0)^-j, j fixed sufficiently large, this bounds the weighted integral by the displayed mean with T'=T0 (dyadic summation).

For any character whose product with the existing chi_0 is nonprincipal, (1) gives a squared factor L^C/U uniformly over all retained times. Hence, after the normalization in the local Mellin lemma,

    (1/Y) integral_local |Uhat_(d,chi)|^2
       << L^C tau(d)^C [ 1/(d B) + 1/(U d^2)
                                     + (B/Y)^2/d ].          (9)

Indeed T0/(U N0)=1/B. The logarithmic factors include the harmless smooth Fourier integrals and the fixed phases.

For each d there is at most one chi mod q_0 making the product with chi_0 principal on the common unit group (reduction between unit groups is surjective). For that character, (2)–(3) give the same bound (9), plus L^C tau(d)^C x^-c1/d^2 for some fixed c1>0. To see this, (3) and partial summation give |A(t)|<=x^-c0 L^C(1+|t|) at low time; split at M=x^(c0/4). The integral of this squared low-time bound is O(x^-c0 L^C), while the nonconstant term (1+|t|)^-1 in (2) contributes O(1/M) to the high-time squared integral. Use the residual pointwise bound L^C tau(d)^C/d for these extra terms. The U^-1 term of (2) is already in (9). This argument uses the true centered principal row, not merely nonprincipal GRH.

Combine (7)–(9). For the nonprincipal bound the character number phi(q_0) cancels its denominator in (8), leaving q_arc. For the single principal extra term the weight q_arc/phi(q_0)=d q_0/phi(q_0) is <=d L^C. The divisor sums

    sum_(d|q_arc) tau(d)^C/d <= L^C,
    sum_(d|q_arc) tau(d)^C/d^2 <= C'

are bounded by their Euler products: at p the series is 1+O_C(1/p), respectively 1+O_C(1/p^2), and q_arc has polynomial height. Critically no unrestricted tau(q_arc) is in front of these sums, due to (7). We obtain uniformly

    (1/Y) sum_a integral_local |Uhat(a/q_arc+beta)|^2
       << L^C [ q_arc/B + q_arc/U
                    + q_arc (B/Y)^2 + x^-c1 ].              (10)

Now q_arc/B <= L^C/H', q_arc/U<=x^-eps L^C by (4), and q_arc(B/Y)^2 <=L^C |k|^3/Z^2. The first is smaller than every negative log power, and the others are power-small. This proves (6). If q_arc is multiplied by an additional fixed-log-power modulus, exactly the same bounds hold, since m remains a unit by (4).

## 5. Full profiles retained; what the absolute estimate buys

The major-arc comparison term is now arbitrary-log-small by (6), global endpoint L2, and the O(log-power) r families. On minor arcs the original normalized bilinear multiplier bound is unchanged. The original ideal signed physical residual in §2 and the same shared-label removal therefore prove (5) with its full source and target profiles and exact count projection as stated. This did not approximate the opposite high ordinary profile by a rough residual; that relaxation is needed only for positive upper counts such as R51. The long rough factor and all genuine endpoint coefficients remain in the residual factor sequence C_(v0) on which a simple divisor-moment bound was enough because of the sharper GRH row and the shortened arc times. The original large-arc proof is only *replaced*, not coupled to a separately presumed density of the full product.

The new energy bound is uniform over all q_arc centers, not over arbitrary endpoint-dependent high-conductor selectors. Moreover the arbitrary-log shift bound (5) remains absolute: in counting normalization it is O(Z L^-D0). For a true e-integrality fixed-shift cell, the natural positive size can be Z/(|k| L^C) times the retained harmonic/profile factors. At polynomial |k|, arbitrary fixed log gain does NOT imply o(Z/(|k| L^C)); summing polynomially many shifts remains unpaid. The physical ideal residual only had arbitrary log accuracy. In (10) the q_arc/B term is subpower-small rather than any fixed power, and is likewise not sufficient for a polynomial relative conclusion. Thus this proof does not solve the power-scale Type II comparison or the R51 strict relative problem. The group-coprimality condition on k is explicit; it is not automatic from a small reciprocal mass of group primes dividing a fixed k. Removing those exceptional actual prime labels in a relative k-sum would require its own weighted upper. We make no such claim here.

## 6. Exact finite raw neighbor pins, and polynomial e-residue relation

At the unlifted raw positions w=a h, w'=w+k=b h' the true original determinant gives

    a-b=2ek,   n=(2eh+1)/b,   Q=2eh+3,   Q'=2eh'+3.

Take a fixed-log-power modulus d (e.g. the lcm of two logrough divisor pins). For the actual e integer and fixed e residue e0 mod d, impose

    a == b+2 k e0 mod 2|k| d.

This is exactly the necessary integer condition on e and its residue, for either sign k. Since a is a unit, its indicator is the normalized unit-character average

    1/phi(2|k|d) sum_chi chi(a) conj(chi(b+2k e0)).

The zero convention makes it identically zero if the second argument is not a unit. The first alpha multiplicative twist is allowed by (1)–(3) and its unit-support condition; the second is merely a bounded actual row coefficient, which the original theorem allows. There is no factor 2|k|d from this normalized character average, and no need to treat a nonmultiplicative twist as a first-endpoint GRH test. The finitely many remaining residues a,b mod d, w mod d and e0 mod d suffice to evaluate every log-power Q,Q' pin (and log-power n/e residue mask) exactly, h=w/a and h'=(w+k)/b on the d-unit support. Their expansion count is only a fixed log power. The smooth e,n size factors are pulled back and separated as in the original Type II setup.

To include an arbitrary fixed-log-power periodic factor rho(w mod d), without claiming it is invariant under group multiplication, lift it as rho(n_phys D^(-1) mod d) on the physical operator, all D-primes being units. Expand this bounded finite function in n_phys,D residues. Its D additive character is an endpoint gauge since n_phys'-n_phys=kD:

    e(jD/d)=e(-j n_phys/(kd)) e(j n_phys'/(kd)).

Thus the first endpoint remains independent of selected marks; the transference bound applies to each finite Fourier term. After stripping, the periodic factor is rho(w D_C^-1 mod d) on comparison patterns. Split D_A,D_B by their fixed residue classes modulo d, which only changes their separated bounded weights in the minor-arc argument; the remaining w periodic character moves rational centers to denominators dividing |k| r d. Bound them by (10), with unchanged B and fixed-log factors. On raw D_C=1 the mask is precisely the literal one. This argument avoids using the literal reconstructed Q on nonraw edges; it uses only the well-defined comparison periodic gauge and the exact raw congruence after stripping. Other coupled finite residue masks of a,b,w are reduced by fixed residue splits.

This proves the absolute arbitrary-log signed correlation for genuine raw **polylogarithmic neighbor pins** with the full original profiles, including the exact-count version, under (4). It also explains why the whole-prime-tag matching may be used for positive counts but is not a harmless projected signed comparison (projecting literal whole values can annihilate all nonraw terms). The original raw true n prime mask, or any true whole neighboring prime, is NOT a finite-logpower periodic pin; (5),(10) do not estimate it. A true n restriction on an original linear sum can only enter as its actual outer Cauchy support and legal nonnegative inner enlargement, or through a distinct proved filter. We have not used an illegitimate termwise omission of a signed prime-conditioned correlation. For fixed-log-power k, the arbitrary-log estimate is at arbitrarily high relative log precision on the rough-model natural scale; the separate positive rough-gate approximation handles its replacement by full logarithmic roughness. For polynomial k the unresolved 1/|k| scale persists. Twin-prime infinitude remains unproved.
