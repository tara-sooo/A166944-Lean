# Real prime and semiprime model profiles on the exact padded Chen carrier: proportionality and the prime-isolation budget

The positive genuine Chen supply with a prescribed polynomial predecessor pad (R101, `uniform-polynomial-predecessor-padding-on-the-exact-chen-source.md`, SHA34de3b8c..., independently approved) counts true roots P=p prime with N=p+2 either prime or balanced P2. This note addresses why even a sharp ordinary switched semiprime main is insufficient to isolate a genuine twin from that particular **positive Chen lower**. We prove an arithmetic proportionality of two real-integer conditional model measures, uniform on all permitted exact predecessor profile cells and prescribed pads. One measure uses actual prime N; the other actual semiprime N in a prescribed polynomial-height factor sector. Both use a small-prime surrogate, NOT actual P primality. The resulting obstruction concerns positive tests solely of those common profile data. It is not a counterexample about true prime pairs.

Analytic input: external Dirichlet GRH, the primitive multiplicative large sieve, ordinary scalar linear sieve, and the independently audited R100--101 Chen proof and its constants from Lewulis arXiv:1601.02873v4. There is no new Lean replay.

## 1. The exact common physical profile and two model measures

Work on N in [x/2+2,x], N==1 mod12, P=N-2, u=(N-3)/2. Put L=log x,H=log L. Use the same R101 moving groups and retained ordinary bands through x^zeta, with completed selected squarefree tracked product d, exact selected valuations one, and all other primes 5<=p<=x^zeta forbidden to divide u. This is the polynomial-cutoff tracked profile, not the complete original ordinary carrier. Keep a prescribed squarefree pad a of genuine primes >x^zeta, each >=x^tau, a<=x^rho as in R101, each pad valuation exactly one. The number of pad factors is bounded and d,a are coprime. Denote the resulting actual predecessor indicator (including the positive d,a pins) by ᵊ_(d,a)(u). The group weight lambda_d can be included or omitted; on a specified d it's a known constant.

For any fixed 1/8<=alpha<beta<=1/2 choose the nonempty sector

    C_[alpha,beta](N)=1{N=q r, q,r genuine primes,
                              q<=r, x^alpha<=q<=x^beta} .

The smaller prime determines the assignment uniquely, including the negligible squares. We also use C_1=1_{N prime}. Define W=exp(sqrt L), V(W)=prod_{p<=W}(1-1/p), and the common positive weight

    b(P) = 1{P^-(P)>W}/(L V(W)) .

The two actual sums on each physical profile cell are

    M_1(d,a)=lambda_d sum_{N in slab, N==1(12)}
                        C_1(N) ᵊ_(d,a)((N-3)/2) b(N-2),
    M_2(d,a)=the same sum with C_[alpha,beta](N).

These are sums of real integers N with their given real predecessor and actual roughness, not independent random factorizations. P's primality is not included in either measure. Let

    J(alpha,beta)= integral_alpha^beta dt/[t(1-t)]>0.

**Proposition.** For every fixed epsilon>0 the R101 cutoff/positive pad margins can be chosen sufficiently small (fixed before x) so that, uniformly in every permitted d,a,

    M_2(d,a) = [J(alpha,beta)+O(epsilon)+o(1)] M_1(d,a),        (1)

and M_1(d,a)>0 for every large x. More precisely each model has its actual principal AP mass within the relative error O(epsilon)+o(1), with the same positive local factor, given below. In particular (1) remains true after summing both measures against ANY common nonnegative weights depending on d,a (including nonnegative tests of the entire exact low profile); no regularity or independence of those weights is needed. On any fixed sector with J>0 choose epsilon sufficiently small relative J to get strictly positive comparable measures. The statement applies to the same permitted parameter choices as R101, shrinking their fixed margins if needed; it is not uniform at a previously fixed arbitrary polynomial cutoff as epsilon->0.

For weights of either sign bounded in absolute value by one, the difference of the sector model minus J times the prime model is at most O(epsilon)+o(1) times the positive M_1 total on the support of the test. This follows by the cellwise bound, not a claim of percentage error relative to a vanishing signed integral.

## 2. Genuine ordinary semiprime distribution at polynomial AP level

The actual unweighted semiprime function C_[alpha,beta] satisfies, for every fixed theta<1/2, under external GRH,

    sum_{m<=x^theta} max_{(c,m)=1}
       |sum_{N=c(m)} C(N) -
                1/phi(m) sum_{(N,m)=1} C(N)| << x^(1-eta)      (2)

for some fixed eta>0, all sums restricted to the stated slab. The proof is the simpler two-factor case of R100 routing's actual triple-product AP lemma, and is included to make the hypothesis explicit.

Split q,r into fixed-ratio dyads, Q R~x, both at fixed-positive-power heights. Expand Dirichlet characters by primitive conductor f and complementary modulus h, m=f h. The actual imprimitive characters carry the corresponding (q r,h)=1 masks; phi(f h)>=phi(f)phi(h). For f in a dyad F>=x^nu, impose the product slab and q<=r using a bounded number of separated Mellin integrals, e.g. half-integer shifts at the integer decisions and truncated Perron with sufficiently large polynomial time. The total L1 coefficient cost is L^C and the absolute truncation error is power-small with freely prescribed fixed power. The factors have bounded absolute value on a Mellin line 1/L; the needed large-sieve bounds are independent of their frequencies. Apply the primitive multiplicative large sieve to both true prime-variable sequences with the coprimality masks and Cauchy. This gives

    x^o (x/F + x/sqrt Q + x/sqrt R + F sqrt x).

Every term saves a fixed power when F∈[x^nu,x^theta]. Sum the complementary harmonic 1/phi(h) and the dyadic and Mellin costs. For f<x^nu nonprincipal, fix q (or either variable), and the other genuine prime has one actual interval given the slab, order and dyads. The standard Dirichlet GRH character bound on that interval is sqrt R L^C; excluding the extra imprimitive h primes costs O(1) since the interval is polynomial-height. Summing the fixed-variable coefficient and the normalized number of characters at f<x^nu gives x/sqrt R times x^(nu+o(1)), a fixed-power gain for nu small enough. This proves (2). It also proves the same assertion uniformly with an arbitrary subset tag on ONE of the prime variables, on fixing that tagged variable in the low-conductor argument; both-variable arbitrary tags are not covered by this proof.

For C_1 the ordinary prime-character GRH AP sum at theta<1/2 similarly has power-saving error; take eta common to both sequences. Their genuine total counts before moduli are

    B_1=(1+o(1)) x/(2L),
    B_2=(J(alpha,beta)+o(1)) x/(2L).                           (3)

Indeed fix the smaller q and use the ordinary PNT for r in [x/(2q),x/q] subject to r>=q. The actual count is (1+o(1)) x/[2q L(1-log q/L)] uniformly away from the terminal log strip of width O(1/L) at sqrt x; that strip and the possible squares contribute o(x/L) by ordinary prime bounds. Sum the actual reciprocal primes in the fixed log sector by Mertens/partial summation. The same statement holds with a half-open sector or slight slab endpoints changed by O(1). No N with a genuine factor below x^alpha contributes to B_2.

## 3. Exact arithmetic masks and uniformly proportional principal terms

Here the complete target P roughness consists only of literal primes up to W. All primes in any tracked/mask/pad product are <=max(x^zeta,x^rho,W)<x^alpha with fixed margin after the allowed small choices. Therefore in (2), and in the prime AP theorem, the unit principal terms for EVERY such combined modulus are exactly B_i; no coprimality correction is needed. The two AP sequences have the SAME local reduced-class main for all these masks, differing only in B_i.

Use the ordinary prime model on N under N==1 mod12 and N==3 mod da, all reduced. At an unselected tracked prime r the forbidden predecessor root is N==3 mod r; the P bad root is N==2 mod r. They are distinct reduced roots for r>=5. At selected r|da the extra forbidden lift is N==3 mod r² with probability 1/r, and the P bad root is impossible. Consequently the exact local profile mass factor, including P W-roughness, is

    G(d,a) = [1/phi(12 d a)] P_d prod_{s|a}(1-1/s) V_(d,a)(W),

    P_d = prod_{5<=r<=x^zeta,r not|d}(1-1/(r-1))
                              prod_{r|d}(1-1/r),
    V_(d,a)(W)=prod_{r<=W}(1-g_(d,a)(r)),

with g_(d,a) exactly (7) of R101. In particular it is positive and bounded below by 1/[phi(da)L^C] for a fixed C, because all the prescribed d primes have the original minimum L^20, selected pad primes are polynomial-high, and the local factors at r>=5 stay bounded away from zero. The conditional P density uses the genuine different P and predecessor residues; not the product of two unconditional roughness weights.

For the exact polynomial-cutoff predecessor mask take precisely the log-geometric block U_M,L_M of R101, degree R+2j, with any desired sufficiently small fixed conditional relative gap. On every vector Y of P sieve hit bits the independent local predecessor model gap satisfies

    E[U_M-L_M | Y] <= epsilon E[M | Y].

This is the actual model bound proved in R101 §2: each block has uniformly bounded conditional hazard and positive avoidance probability, the next-degree factorial gap sums over blocks, and the prescribed pad square-absence factor is exact. At P sieve primes <=W, use a global even/preceding odd Bonferroni U_Y,L_Y of degree H² (or the next even integer). Its model gap conditional on the exact predecessor is at most (C H)^H²/(H²)!, hence negligible relative to V_(d,a)(W)>=L^-C. The combined log modulus of any such target polynomial is O(H² sqrt L)=o(L).

The nonnegative upper U_M U_Y and pointwise vector lower L_M U_Y+U_M L_Y-U_M U_Y enclose the two exact masks together. Their modeled error compared with E[M I_Y] is at most O(epsilon) G(d,a) after including the selected base class: conditional-on-Y predecessor gap times the nonnegative 2U_Y-L_Y is integrated against the exact predecessor-conditioned Y model, just as R101. The tiny Y factorial gap is assessed relative to the same conditional model. This is the joint normalized error, not an absolute truncation error multiplied by the full target coefficient sum.

Every combined actual modulus is at most

    exp([2rho+(C r0+C_R)zeta+o(1)] L),

with the fixed mod12 harmless and the O(H² sqrt L) Y-mask log budget absorbed in o(L). The polynomial modulus proof and fixed divisor-factor representation multiplicity tau(M)^O(1) from R101 apply literally; even the number of outer gap blocks is subpower. Choose margins so this exponent is <theta with strict slack. The aggregate AP remainder for all the enclosed finite expansions is x^(1-eta+o(1)), with no multiplication by the potentially polynomial number of exact selected profiles. A fortiori this absolute error bounds each individual (d,a) expansion uniformly. If a positive coefficient lambda_d is factored out for its fixed cell, the assertion remains the same; λ_d never needs to be divided into an unweighted aggregate error.

For a uniform relative assertion choose the stronger small fixed d,a height budget C r0 zeta+rho<eta/4, where eta is reduced to the minimum of the power-saving ordinary prime, semiprime, and R100 triple-AP exponents at the final fixed Chen level theta<1/2 and its square-error margin. The joint modulus budget also leaves the fixed R101 sieve-index slack. With this stronger condition the same R101 absolute remainder estimate proves its genuine Chen lower cell by cell, not just after the d sum. Then B_i G(d,a) >= x/[phi(da)L^C] times a fixed positive sector constant, and is larger than x^(1-eta+o(1)) by a fixed power. The actual nonnegative enclosed arithmetic sums thus satisfy

    M_i(d,a) =
       [1+O(epsilon)+o(1)] lambda_d B_i
                                G(d,a)/(L V(W)).             (4)

This proves (1) and strict positivity. Arbitrary nonnegative common weights on all cells preserve the relative relation pointwise, including populations whose positive tests strongly bias the exact selected prime tuple. The signed error bound follows from the triangle inequality on individual cells as stated above.

For subpower exact tracked cutoff instead (the earlier R100 routing source, log cutoff L/H³) the ranks can be increased to growing ranks while retaining subpower modulus, making the relative epsilon error o(1) for fixed small polynomial pads. For fixed polynomial cutoff the asserted fixed epsilon and order of choosing parameters are essential; we do not extrapolate it to exact asymptotic at an arbitrarily preselected high cutoff. A further subpower fixed residue observation, if all its prime factors are below x^alpha and all compatible exact lifts are kept, can also be conditioned in the same principal calculation with its exact local root probabilities and adequate remaining modulus capacity; the theorem here needs only the displayed d,a cells.

In particular positive selection by exact low predecessor profile, the moving group counts, or prescribed small polynomial padding labels never gives a model prime-only witness on this cohort. For every nonnegative common selection of positive model mass, the genuine semiprime-sector model remains a fixed positive proportion of the genuine N-prime model. Different disjoint fixed sectors can be tested separately with their positive J constants. This is arithmetic model indistinguishability with real N factors; it does NOT assert (1) on the true Pprime subpopulation. Nor does it apply to a test of the actual high factors of N, or a signed two-prime correlation, which can of course distinguish the two supported models.

## 4. What the positive Chen margin actually pays

Use the full Chen P2 sector [1/8,1/2], for which

    J_* = log 7 = 1.945910...

Let T_1 be the actual simultaneous-prime count on this weighted profile/pad family, and T_2 the actual Pprime, N P2 count in this sector (including repeated-factor P2 if present; their contribution is already negligible). Sum the M_i over that family with the same nonnegative weights. For the exact component normalization write X_0=x/2, H_mark=sum_d λ_d P_d/phi(d) times its exact pad factor and aggregate pad weights as appropriate, and K_B the common correction for tracked primes in routing R100/R101. Standard local products, including the fixed mod12 convention and the uniformly negligible removal of the high d,a factors, give

    V_(d,a)(w) ~ K_B * 4 Pi_2 exp(-gamma_E)/log w

for w=W and for the fixed-power sieve cutoffs used in the Chen calculation. For w=W, omitted selected d or a primes above W contribute only O(L/W); the difference of 1/(r-2) and 1/(r-1) beyond W has summable O(1/r²) tail. Thus this same K_B works in both cases. By (3),(4) the prime model is

    M_1 = [1+O(epsilon)+o(1)] X_0 H_mark K_B Pi_2/L².

Routing's Chen log-prime normalization Z is X_0 H_mark K_B Pi_2 exp(-gamma_E)/L. Hence Z/L is exp(-gamma_E) M_1 up to the chosen small errors. We can take all the scalar parameters in the R101 proof small enough for an arbitrarily prescribed fixed final error (and the tracked masks' fixed margins accordingly). Its exact positive margin, expressed as an **unweighted-by-log** actual count, is therefore

    T_1+T_2 >= [K_Ch-small] M_1,
    K_Ch = 2[log(3/2)-I_triple],       0<=I_triple<=.364.       (5)

In particular K_Ch is at least .082930... and at most .810931..., by the stated bounds (the actual I is the fixed Lewulis triple volume). The L-conversion is legitimate uniformly because log p=L+O(1) throughout the slab. This is just the already proved Chen lower in the same model normalization, not a new assertion about actual twin count.

For comparison the ordinary switched upper for the actual Pprime semiprime sector may use (2) with the R101 predecessor masks and the dimension-one upper sieve for P at cutoff w=x^(1/2-3sigma) and level x^(1/2-2sigma). The same vector-mask bounds apply; any ordinary principal-unit loss at the P sieve divisor index k is negligible exactly as R101: N has two genuine factors >=x^(1/8), so indices sharing one of them have reciprocal totient sum O(L^C x^-1/8), whereas every tracked/pad prime is below them. The model upper coefficient is F(s) near F(1)=2 exp(gamma_E) times V_(d,a)(w), divided by the normalization V_(d,a)(W)/(L V(W)) used in M_2. By the displayed uniform product ratio it tends to 4, not 2:

    F(s) V_(d,a)(w) / [V_(d,a)(W)/(L V(W))]
              -> 2 exp(gamma_E) * 2 / exp(gamma_E) = 4

as sigma->0 after fixed margin choices. Thus this provides the concrete genuine upper

    T_2 <= (4+small) M_2,        M_2=[log7+small]M_1.          (6)

All positive-mask AP representation costs and level margins are precisely R101; no genuine Pprime model equality has been inserted. The same coefficient on a fixed subinterval of the semiprime sector follows by replacing the unweighted b(n) in (2); arbitrary single-factor tagged versions are available from §2. Narrow sector exceptional deletions are not the subject here.

The important quantitative point is that EVEN an exact model-sharp replacement of (6) by T_2<=(1+small)M_2 would not let one subtract it from (5) to obtain a positive T_1. The entire semiprime candidate model mass log7 M_1 exceeds even the theoretical maximum .810931 M_1 Chen margin in (5). To use this simple subtraction with an upper coefficient C would require a genuine total lower coefficient K>C log7. Therefore improvements that only sharpen the ordinary switched semiprime bound down to its conjectural-density coefficient 1, while retaining the existing Chen lower, cannot finish the proof. This is a statement about these specific sufficient inequalities and their actual common normalization, not a lower bound for the true semiprime count or a general impossibility theorem.

For a genuinely different positive comparison, define on the exact Chen subset the fixed cold scalar

    F_T(c) = c T_1 + c² T_2,        F_M(c)=c M_1+c² M_2,
                      0<c<1.

No growing-temperature c~1/H is needed to suppress arbitrarily many factors here, since the genuine Chen set has exactly these two factor-count possibilities. If one can prove a genuine one-sided F_T(c)>=kappa F_M(c) at a given fixed c and fixed kappa>0 with c(C-kappa) log7<kappa (strict margin, and C the actual upper coefficient available for T_2), then it implies a positive T_1 of order M_1. For instance c<kappa/(2 C log7) suffices when the other errors are small. However merely applying (5) gives F_T(c)>=K_Ch c² M_1 up to small errors, whose relative coefficient against F_M is only kappa_Ch=K_Ch c/(1+c log7). Substituting this in the required inequality reduces precisely to K_Ch>C log7. Taking c smaller without a new one-sided lower does not create a margin. The exact same obstruction holds for all positive low-predecessor-profile reweightings to which the preceding proportionality and common Chen bounds apply.

Thus on this real carrier the primary remaining task is a new signed/one-sided genuine Pprime comparison sensitive to the N-prime atom, or a quantitatively much stronger genuine total Chen lower. A profile-only positive model witness, more ordinary prime pins in the already available range, ordinary switched strengthening to coefficient 1 alone, or a low temperature with only the old union lower is insufficient. No twin-prime infinitude, full original A_ell top-slot parity extraction, or conditional pair-primality estimate is claimed.

## 5. Exact countercontrol of the actual Chen low marginals, by two real-integer false-root measures

There is a stronger concrete identifiability consequence on a fixed permitted pad a, for which the exact d cells are disjoint. Here T(d,a)=T_1(d,a)+T_2(d,a) denotes the actual genuine Chen total in that cell, with the full original moving weight for its selected group counts. By the same ordinary switched upper argument used in (6), also for the N-prime sequence C_1 via ordinary prime APs rather than (2),

    T_i(d,a) <= (4+small) M_i(d,a),   i=1,2,

uniformly on the per-cell height margins of §3. For i=1 the principal unit correction on the target P sieve is absent altogether: N is a single polynomial-large prime greater than every divisor index's prime factors. From the genuine Chen lower, sector ratio and these uppers, T(d,a)/M_1(d,a) is bounded above and bounded away from zero by fixed constants on the actual cells (use the full P2 sector J=log7).

Write b0=1/(L V(W))=O(L^-1/2). Since every genuine Pprime in the slab is Wrough, the part of model M_i supported on actual Pprime is exactly b0 T_i. This is o(M_i) uniformly by the preceding actual uppers. Thus the model masses

    M_i^false(d,a) = M_i(d,a) - b0 T_i(d,a)

are positive and equal to (1-o(1)) M_i(d,a); they are supported entirely on real **composite P** with P Wrough and, respectively, true prime N or true balanced semiprime N. Define a new model measure of each type by multiplying the original positive weight λ_d b(P), on these actual composite-P rows in cell d, by

    omega_i(d,a) = T(d,a) / M_i^false(d,a).

The multipliers are bounded above and below by positive constants uniform in x,d under the stated margins. By construction BOTH measures have exactly the observed T(d,a) as their mass on every physical low-profile cell. It follows that every bounded test of the complete tracked profile on the fixed prescribed pad has exactly the same value under the actual genuine Chen measure and EACH of these two real-integer model measures, despite the latter having mutually exclusive N primality types and neither containing even a true Pprime.

This is an exact positive countercontrol of the LOW PROFILE MARGINALS, not of the genuine prime-root support. It does not impose simultaneous consistency of the rescaling across overlapping distinct pad labels a; for fixed a there is one multiplier per disjoint cell and hence one well-defined physical weight. It is not a counterexample to an unweighted actual prime theorem. Instead it makes explicit why improving only measurements or profile selection in the allowed low data, while not transferring the actual Pprime gate, cannot identify the N-prime contribution even using the newly available genuine Chen positive supply.
