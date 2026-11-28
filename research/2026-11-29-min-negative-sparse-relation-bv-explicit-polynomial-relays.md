# Sparse-relation product distribution and explicit positive polynomial relays

Date: 2026-11-29 JST. Continuation of the negative MIN research lane, following 0b5e4203 and the parallel results 339a2f35 and d21b9b99. This note establishes a refined below-half product-distribution bound and applies it to positive post-HIGH polynomial increments with explicit exponent budgets and logarithmic-density populations. It does not raise the largest previously obtained initial HIGH exponent: 339a2f35 already handles p near R^.24992, with longer words at weaker density, and d21b9b99 handles p near R^.27205 with fixed-label relays via a different preprint-dependent argument.

## 1. Sparse relations in product Bombieri--Vinogradov

Put L=log R. Consider short primes p in a box of scale P and long primes v in a box of scale V, PV comparable to R, with R^a <= P <= R^A for fixed 0<a<=A<1/2. Let M=R^mu, D=R^(1/2-eps), F=R^sigma. For m<=M let B_m be a relation on reduced residue classes u,b modulo m, independent of the high modulus d. Allow divisor-boundedly many instances and coefficients, with row degrees <=tau(m)^C. In the two-sided version also require column degrees <=tau(m)^C. All stated exponent inequalities below are strict. For squarefree d<=D coprime to m, c a unit modulo d, write C_{m,d}(c) for the allowed prime pairs with pv=c mod d and P_m for the allowed pair count without d.

Claim: sum_{m,instances,d} max_c |C_{m,d}(c)-P_m/phi(d)| <<_B R/L^B for every fixed B, provided
- both versions: sigma<a, mu+sigma<(1-A)/2, D<V;
- two-sided sparse: mu<min(eps,a), sigma>0;
- row-only: 3mu/2<eps, mu<a/2, sigma>mu/2.

One may replace P_m by the reference sum pi(V-box)/phi(m) * sum_p |B_m(p mod m)| with the same summed error. The statement is for independent high moduli d; it does not allow a relation chosen separately for each high divisor d.

Proof. Expand in characters modulo d, using primitive conductors f|d. Temporarily extend the primitive character contribution to nonunits of d/f. Only p|d can cause an error since v>D. For a fixed p, the terms with d=pe are bounded, after summing over e, by O(V L/p + D/p^2), by counting v in a single class modulo e with weight 1/(p-1). Summing over p and m (divisor-bounded weights R^o(1)) gives a power saving under mu<a. This is the usual artificial primitive expansion; the principal term is P_m/phi(d).

For primitive f>F, write A_u(chi)=sum_{p=u mod m} chi(p), B_b(chi)=sum_{v=b mod m} chi(v). The bilinear expression for the relation is bounded by the product of their Euclidean norms times the square root of the maximal row and column degrees (Cauchy--Schwarz on edges). This costs R^o(1) in the two-sided case and m^(1/2) R^o(1) in the row-only case. The important refinement is to use the large sieve after reindexing each progression. The primitive Gauss-sum identity and Bessel's inequality bound the character-square sum for u by the additive-square sum over reduced fractions a/f; since (f,m)=1, the factor m in p=u+mj permutes the reduced numerators. The additive large sieve on j, of interval length O(P/m+1), therefore bounds the weighted primitive square sum over f<=2U by O((P/m+U^2) sum_{p=u mod m}|a_p|^2). Sum over u. The analogous bound on v has V/m in place of P/m. Cauchy--Schwarz and sum_{d<=D,f|d}1/phi(d)<< L/phi(f) now give, for U<f<=2U, per m, up to R^o(1),

sqrt(R)/U * sqrt((P/m+U^2)(V/m+U^2)),

with the additional sqrt(m) for row-only. The summed dyadic bounds, after summing m, are respectively

R L/U + sqrt(RP M)+sqrt(RV M)+sqrt(R) U M;

R sqrt(M)/U + sqrt(RP) M + sqrt(RV) M + sqrt(R) U M^(3/2).

All terms save a fixed power under the stated inequalities, using F<U<=D. Divisor-bounded relation instances are absorbed in R^o(1).

For f<=F, use the primitive orthogonality identity sum_{chi primitive mod f} chi(n) overline{chi(c)}=sum_{j|f} mu(f/j) phi(j) 1_{n=c mod j} on units. Fix p and each allowed v class b mod m. The long prime count in the simultaneous class modulo mj has uniform main term pi(V-box)/phi(mj); it cancels for f>1. The remaining error summed over f,d and p is bounded by P times a log power times sum_{m<=M,j<=F} w(m) E_v(mj), using sum_{f<=F,j|f} phi(j)/phi(f)<<L and divisor-bounded row degrees/instances. Here E_v is the maximal prime AP error for the long box. Ordinary BV applies since MF is strictly below sqrt(V). Divisor-weighted BV follows by Holder interpolation between arbitrary log-saving BV and the crude bound E_v(n)<<V L^C/n in this range, using sum_{n<=MF}tau(n)^C/n<<L^C'. The same estimate replaces the principal reference count. This proves the claim. All boxes may be taken with bounded endpoint ratios; the applications below use O(L) disjoint short-prime dyadic boxes with an interior long interval of size comparable to R/P.

The proof uses classical additive large sieve, primitive Gauss sums, BV and elementary divisor bounds, not a new above-half theorem. References checked: K. Kedlaya, Analytic Number Theory notes, chapter 16, Theorems 16.1--16.2, https://kskedlaya.org/ant/chap-largesieve2.html ; K. Ford, Sieve Methods lecture notes, part 6, https://ford126.web.illinois.edu/Sieve_methods_notes_part6.pdf (linear sieve formula and theorem). The relation bound improves the crude m^2 enumeration in 62550b4. The restriction that B_m depends on p mod m, rather than arbitrary actual p, matters: the reindexing argument does not by itself strengthen the exceptional-adjusted arbitrary-p result of 339a2f35.

## 2. Canonical source and positive relay phases

Take a fixed canonical prefix of at least two actual ascending HIGHs ending at Y, with Y=2 mod 4 and Y in a fixed reduced-neighbor class modulo Q, Q a multiple of 4. Such prefixes are constructed in the earlier fixed-prefix notes; one can choose all labels 1 mod 4 and modulo earlier pin primes, isolate them by a fixed CRT prescription excluding every competing factor up to their finite height bound, then choose the terminal class to have both neighbors units at Q. Enlarge the fixed small-prime base before choosing the prefix to cover all small primes needed below. The modulus and prefix are independent of R. Require p=1 mod Q and v=Y+1 mod Q, with p,v primes, p in [R^a,R^A], v comparable to R/p. Then Y+1=pv. Sift Y-1=pv-2 through 4R^b for fixed A<b<1/4. Since v>>p and the earlier prefix height is bounded, the next actual event is HIGH with label p and landing x=p(v-1), h=p, x=2 mod4.

Choose J fixed, distinct later prime labels t_i in increasing, disjoint, separated polynomial bands with upper exponents alpha_i<c, and lower exponents e.g. .99 alpha_i. Require t_i=1 mod Q. Put S=prod t_i, G_j=sum_{i<=j}(t_i-1). At intended source x-G_{i-1}, prescribe plus pin x=G_{i-1}-1 mod t_i, equivalently
v=1+(G_{i-1}-1)/p mod t_i.
Exclude p=0 mod t_i and the at most two nonzero classes making v or pv-2 zero modulo t_i. Future pins do not occur at earlier relay sources: the intervening positive even gap is >2 and o(t_i). Old pins at later relay sources (including the optional final source) are excluded by at most two classes for each subsequent t_j modulo each earlier t_i. Their reciprocal mass is negligible by raw counts in the separated polynomial bands. At p the even displacement o(p) gives no conflict. The fixed Q units are preserved.

Write Delta_0=0. The wait for the intended t_i is the positive representative of
(3t_i-1)/2 - p - Delta_{i-1} mod 2t_i,
where Delta_i=Delta_{i-1}+w_i-(t_i-1)/2. Given the earlier phase residues and p=1 mod4, choose p mod t_i so that 1.1 t_i<=w_i<=1.4 t_i. This allows at least (t_i-1)/10 reduced classes after the exclusions, for sufficiently large R. Each event then adds at least t_i/2 to height. These choices depend only on p modulo QS. The p class density is bounded below in aggregate over the t tuple: apply ordinary BV on QS, with weight 1/phi(S), since the number of selected classes is <=phi(S) and the disjoint bands make S identify its tuple. The strict condition 2 sum alpha_i<a puts these moduli below the short prime BV level. Prime reciprocal sums of t_i in fixed polynomial bands are positive constants; the bare reference mass, summed over short-prime boxes, is >> R/L. The v pins modulo QS have reduced classes and are incorporated in this count. This is a population construction, not an independence assertion about actual orbits.

## 3. Two-block lower with a clipped Selberg weight

At small primes <=4R^c impose roughness on pv-2 and the two neighbors of each relay source (except its own designated pin); optionally also both neighbors of the last landing. Thus kappa=1+2J+2e, where e is 1 for that optional pair and 0 otherwise. The fixed Q covers the small primes <=kappa+1; the t pins are excluded from the local sieve after the exact unit tests. At other small primes the forbidden set of reduced v residues for each reduced p residue has size at most kappa. Pad deterministically to exactly kappa reduced residues. This strengthens the actual conditions and makes the local density g_l=kappa/(l-1) independent of p. In particular the diagonal Selberg coefficients below are independent of p, which is necessary for the relation estimate. For J=1,e=0 the three original residue functions are 2/p,1-1/p,1+1/p; each nonzero function is injective on reduced p residues and degeneracies requiring padding occur in only boundedly many rows. The column degree is bounded (at most six suffices). The t pin is also injective. Thus this case is two-sided sparse, including products of local relations by CRT. General J or e uses only row-sparsity; some shifted constants can vanish modulo a prime, so no column bound is presumed.

Use the exact Selberg diagonal identity with zeta(s)=(1-s/u)_+, s=log divisor/L, at root level R^u. The square upper U_s of the normalized divisor sum and the lower L_s=(1-#bad primes)U_s enclose the true small indicator I_s. In the local reference law, write V_s=prod(1-g_l), A0=E zeta, B0=E zeta^2 and Pen=sum_l g_l(1-g_l) E_excluding_l (zeta(s)-zeta(s+log l/L))^2. Their means are E U_s=V_s B0/A0^2 and E(U_s-L_s)=V_s Pen/A0^2. The factor (1-g_l) comes from converting the diagonal sum over r coprime to l to the conditional Bernoulli expectation. Dropping it gives an upper bound on Pen, which is what all the sign budgets below use. This is the same exact diagonal identity as 86aec87e, now on reduced classes. The clipped function is 1/u-Lipschitz, so Mertens summation gives
A0>=1-kappa c/u-o(1), B0>=A0^2, Pen<=kappa c^2/(2u^2)+o(1).
Require u>kappa c. The normalized Selberg coefficients are bounded, by their positive diagonal construction and A0 bounded below. Each expanded small modulus is of the form QS lcm(d1,d2,l) with log exponent <=sum alpha_i+2u+c<mu; the prime l is the extra prime in the defect. Multiplicities are divisor-bounded (including the decomposition into S and low divisors). Padding leaves relations depending only on p mod the modulus. The sparse relation theorem applies to every expansion term, with arbitrary log-saving total remainder.

The high block 4R^c<l<=4R^b has density 1/(l-1) on reduced classes (the high condition is only pv-2), with p in the exceptional complementary-modulus case already covered in section 1. V_h is bounded below by a positive constant depending on c,b. Use linear sieve at D=R^d, 2<d/b<3. The usual uniform sieve product condition follows from Mertens; a removed initial interval does not worsen it. The pointwise inequality
I_s I_h >= U_s I_h - (U_s-L_s) I_h
allows the high lower on the first nonnegative sequence and high upper on the defect. The linear functions satisfy f(s)/F(s)=log(s-1)>=2(s-2)/s. Hence a sufficient strict sign condition is
4(d-2b)(u-kappa c)^2 - d kappa c^2 >0.
The exact positive margin ensures that the remainder and o(1) errors are absorbed. Since V_s is comparable to L^-kappa (removing the finitely many polynomial t pins is harmless), the resulting integer candidate population is >> R/L^(kappa+1). All prime AP lower and error uses are below their respective half-levels. No short coefficient with a polynomially varying imposed residue is supplied to an above-half dispersion theorem.

## 4. Actualness, distinctness and explicit rows

In each prescribed wait of O(t_i) ticks, an unexpected prime ell>4R^c would have to divide one of the clock factors 2h+3s at an intended tick and the corresponding spatial neighbor. The factor has magnitude O(p); there are O(t_i L) possible prime factors for fixed labels, a deliberately crude bound. It cannot be p, a t pin or a fixed pin by the unit tests. The extra spatial pin gives O(R/(p S ell)+1) possible v. Sum first over those factors, then the label tuples using bounded reciprocal sums. The total deletion is
O(R^(1+alpha_J-c) L + R^(A+sum alpha_i+alpha_J) L),
a power saving when the displayed exponents are <1. Earlier actual HIGHs are already isolated. Taking first discrepancy from the reference transcript proves that all retained paths really follow it. With the optional final pair, the same argument gives a further actual idle interval floor(R^xi) for any fixed alpha_J<xi<c with A+sum alpha_i+xi<1. At the last center, reverse the fixed number of t landings using their prime divisor pins (bounded choices since each has a fixed positive lower exponent), then recover p from x=p(v-1) and reverse the fixed prefix. Thus the distinct-center lower is also >> R/L^(kappa+1). These are genuine increments at height p, not necessarily new prefire records and not a larger height exponent.

Explicit audited rows. Columns: [a,A], b, d, c, u, mu, sigma, alpha-list, optional pair, sparse version. All numbers are exact terminating decimals.
- [.1897,.1898], .1899,.4009,.0056,.043,.097,.005,[.0045], no, both.
- [.2199,.22], .2201,.453,.0023,.0205,.046,.005,[.0018], no, both.
- [.2399,.24], .2401,.485,.00052,.0067,.0145,.005,[.0004], no, both.
- [.24985,.2499], .24991,.4999,.0000005,.000045,.000096,.001,[.0000004], no, both.
- [.1897,.1898], .1899,.4,.0021,.0295,.064,.04,[.0004,.0016], yes, row.
- [.2399,.24], .2401,.485,.0002,.0046,.0098,.006,[.00004,.00016], yes, row.
- [.24975,.2498], .24981,.4998,.0000007,.00006,.00013,.001,[.00000015,.0000005], yes, row.

One-relay rows give distinct populations >>R/L^4; the last three, two relays plus optional quiet pair, give >>R/L^8. All signs, strict support margins, BV inequalities, actualness exponents and residual pin budgets for a subsequent near-square prime were tested exactly. The general construction permits any fixed A<1/4 and any fixed J by choosing smaller positive exponents. The contribution here is the quantitative increment and stronger density, not a new maximum initial HIGH or a claim about typical members of an old cohort.

Audit: research/lean/negative_min_sparse_relation_positive_relay_audit.mjs @8b00224e9273bc69fddb2d43c58fd897407fa8a0, blob 9f4b4f84bd990982cb1c0541c0af47e7705e83cc. Seven exact rational parameter rows; 6276 padded rows, 1049184 local root checks, 156 exceptional rows, observed max column degree 4, 312 sparse bilinear checks, 4622 additive-frequency permutations and 4622 Gauss/Bessel checks, 96 phase parents, 20145 phase residues, 60435 pin checks, 240 positive calendars and 240 reverse checks. These finite checks validate identities and margins, not the analytic theorem or actual asymptotic population. All passed, pinned and live readbacks matched.

Status: paper-level derivation, independent analytic verification outstanding. No Lean build or change to core. The fixed-exponent transport from a previously occupied .1898 cohort, first-.35/M85, near-square cheap lower, and twin-prime infinitude remain open. Next use the explicit optional pair to force a further actual firing and combine its label with a relative terminal comparison; investigate growing compact prefix at logarithmic-density cost.
