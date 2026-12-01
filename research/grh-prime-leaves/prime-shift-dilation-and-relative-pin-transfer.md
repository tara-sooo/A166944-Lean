# Expanded-hypothesis lane XXII — polylogarithmic prime-shift averages and relative divisibility-pin transfer
2026-12-01 JST. Continues lane XXI (821d630d96461252c3d0fa5863b1195e063e6480) and XX's signed rare gate. Goal: twin infinitude under the five authorized inputs (Dirichlet GRH, ordinary binary Chowla, corrected ordinary binary Elliott, consecutive-integer joint Dickman, specified Jacobsthal bound). No EH/GEH, higher Chowla, or unapproved conjecture. This lane derives a GRH averaged prime-pair asymptotic over prime multipliers as small as a fixed power of log X, calibrates a dilation pin-removal comparison at the relative twin scale, and gives a separate large-multiplier lattice-sieve product law. The new positive analytic estimates use GRH and known results, not the new conjectures. The two-point pin discrepancy is open. No twin theorem, Lean check, or claim of novelty.

## 1. Verified analytic inputs
- D. A. Goldston and C. Y. Yildirim, Primes in Short Segments of Arithmetic Progressions, Canadian J. Math. 50 (1998), 563–580, doi:10.4153/CJM-1998-031-9, https://www.cambridge.org/core/services/aop-cambridge-core/content/view/2A642B29431D84EB19FB1FD635998E51/S0008414X00019465a.pdf/div-class-title-primes-in-short-segments-of-arithmetic-progressions-div.pdf . First page image and eqs (1.1)–(1.4) inspected 2026-12-01. Use ONLY the Prachar GRH bound I(x,h,q)<<hx log^2(qx) summed over reduced residues, for 1<=h,q<=x. Do not use their Theorem 1, which assumes a strong twin conjecture.
- Standard Vinogradov–Vaughan exponential-sum bound for Lambda, verified theorem 4.1, https://kokunoyumeto.github.io/open-math-courses-public/courses/NT-DIRL/NT-DIRL-14.html (2026-12-01): for (a,q)=1, |alpha-a/q|<=q^-2, sum_{n<=x} Lambda(n)e(alpha n)<< (x/sqrt(q)+x^.8+sqrt(xq)) log^4(2x). This is an established classical bound. A candidate journal source at doi:10.1093/imrn/rnae234 was inaccessible in the HTML retrieval; the displayed theorem was verified from the accessible notes. The same standard bound is used in classical minor-arc arguments.
- Standard GRH prime AP estimate, Mertens, and fixed-dimension fundamental lemma as in XX. The latter applies also to dimension 3; choose sieve level/cutoff ratio large enough for a desired fixed relative error. No new source assumption.
- Motivation from Tao, Forum Math Pi 4 (2016), e8, doi:10.1017/fmp.2016.6, https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/logarithmically-averaged-chowla-and-elliott-conjectures-for-twopoint-correlations/48514F53D73B2C1277BD7232630F0694 , abstract inspected 2026-12-01, and XX/XXI's previous full theorem checks: multiplicativity at primes and entropy decrement are central there. We do not import its ordinary-density or relative sparse-event version; neither is furnished by that theorem.

## 2. GRH prime-shift average at a polylogarithmic scale
Let L=log X, H=floor(L^200), Y=XH, I=(Y,2Y], L_Y=log Y=L+O(log L), P={p prime:H<p<=2H}. Rounding endpoints is harmless. Define
    T_p^0 = # {n,n+2p in I: both prime},
    S = sum_{p in P} 1/p ~ log(2)/log H,
    W = Y S / L².
Then GRH implies
    sum_{H<p<=t} (log p) T_p^0
         = (2 C2 (t-H)+o(H)) Y/L_Y², uniformly H<=t<=2H,  (22.1)
    sum_{p in P} T_p^0/p = (2 C2+o(1)) W.                (22.2)
C2=prod_{r>2 prime}(1-1/(r-1)^2). The proof works also for H=X^kappa, any fixed kappa>0, with L_Y replacing L in the count normalization; we use polylog H so L_Y/L->1. No individual twin or gap-2p asymptotic is assumed. The deliberately large exponent 200 leaves ample room for log factors.

Proof. Use e(t)=exp(2pi i t) and
    A(alpha)=sum_{n in I} Lambda(n)e(n alpha),
    B_t(alpha)=sum_{H<p<=t} log p e(2p alpha).
The integral of |A|² B_t on R/Z counts the weighted pairs at shifts 2p with BOTH endpoints in I. Let Q=L^20 and major arcs |alpha-a/q|<=2Q/H (mod 1), reduced q<=2Q. These arcs are disjoint for large X since H>>Q³. On the complement, Dirichlet approximation of 2alpha with denominator at most floor(H/Q) gives a reduced fraction with Q<q<=H/Q and error <=q^-2. Indeed a denominator <=Q would place alpha within a major arc of denominator at most 2Q. The Vinogradov–Vaughan bound on the two prefix sums at H,t, and removal of prime powers, yield
    sup_minor |B_t| << H Q^-1/2 log^4(2H)+H^.8 log^4(2H)
                    +sqrt(H) log^C H.
Parseval and the PNT give integral |A|² << Y L_Y. Thus the minor contribution is o(HY), uniformly in t.

For each major arc write alpha=a/q+beta, c_q=mu(q)/phi(q), and V(beta)=sum_{n in I}e(n beta). We claim that A can be replaced by c_q V on these arcs, with total squared error E=o(Y/Q²). Set h=H/(10Q), and a_n=1_I(n)(Lambda(n)e(an/q)-c_q). For real x define C_h(x)=sum_{x<n<=x+h}a_n. Fourier-Plancherel applied to convolution with the interval of length h gives
    integral_{|beta|<=2Q/H}|A(a/q+beta)-c_q V(beta)|² d beta
        << h^-2 integral_R |C_h(x)|² dx,
because the absolute value of the interval Fourier transform is >=c h on this frequency interval. For x in [Y,2Y-h], apply Prachar (1.4), and Cauchy over reduced residues with the Ramanujan sum sum_{r mod q}^* e(ar/q)=mu(q). This bounds the interior mean square by O(q h Y L_Y²), apart from O(Y L_Y^C) for prime powers on nonreduced residues and rounding the interval length. In fact the latter contribution can take C=4: total Lambda mass of powers of primes dividing q in any such interval is <=omega(q) log(2Y), and rounding contributes O(1). The two boundary segments of length h contribute O(h³ L_Y²) by the trivial bound on Lambda. Therefore the error per arc is
    << q Y L_Y²/h + Y L_Y^4/h² + h L_Y².
Summing over O(Q²) arcs gives
    E << Y Q^4 L_Y²/H + Y Q^4 L_Y^4/H² + Q H L_Y²
      = o(Y/Q²)
at our chosen H,Q. With the trivial major-arc main squared norm <=O(Q² Y) (each |c_q|<=1), Cauchy yields total L1 error between |A|² and |c_q V|² equal to o(Y). Since B_t is O(H), the replacement costs o(HY).

Write q'=q/gcd(q,2), so 2a/q has reduced denominator q'. On |beta|<=R/Y, R=L^80, the GRH prime AP estimate at H,t gives uniformly
    B_t(a/q+beta)= (t-H) mu(q')/phi(q')+O(Q sqrt(H) log^C H + H² R/Y),
where C can be fixed (e.g. C=3), because the phase change from 2p beta is O(HR/Y). This error is o(H/Q²). The omitted part of each arc costs O(H Y/R) after integrating |V|², using |V(beta)|<=min(Y+1,C/||beta||); total O(H Y Q²/R)=o(HY). The narrow region lies inside the major arc since R*H/Y=R/X=o(Q). Its integral of |V|² is Y+O(1+Y/R) by Parseval. Therefore the main is
    Y(t-H) sum_{q<=2Q} mu(q)^2/phi(q) * mu(q')/phi(q') + o(HY).
For squarefree q odd, the summand is mu(q)/phi(q)^2; for squarefree q=2r with r odd it is the same expression for r. All other q contribute zero. Absolute convergence (or Euler product) gives the limit 2 C2. This proves the Lambda-weighted version of (22.1). Replacing Lambda on I by log-prime weights changes the total by at most O(H sqrt(Y) log^C Y), since for each p an exceptional endpoint must be a prime power. On I each log-prime weight is L_Y(1+O(1/L_Y)); use nonnegativity and divide by L_Y². The error remains uniform even for very short [H,t], at the absolute o(HY/L_Y²) scale. Partial summation with 1/(p log p) now gives (22.2); the uniform remainder contributes o(Y/(L_Y² log H)), while S~log 2/log H. This proves the claimed relative asymptotic.

An ordinary upper-bound sieve for two prime forms of difference 2p gives T_p^0<<Y/L² uniformly p in P: the only variable singular factor is (p-1)/(p-2)=1+o(1), and the free interval has length as order Y. By (22.1) and this upper bound, at least a fixed positive proportion of the primes in P satisfy T_p^0>=c0 Y/L² for an absolute c0>0. Call these GOOD multipliers. In particular for every fixed 0<rho<1 one can choose k=floor(rho L/log(2H)) good primes with product <=X^rho. This follows because #P as order H/log H vastly exceeds k; it permits a finite CRT-compatible subset of good multipliers. This is an existence choice from actual good primes, not an estimate for arbitrary preselected thin sets.

## 3. Exact small-prime dilation with p-exempted sieve masks
Fix sufficiently small delta>0, z=X^delta, eta=.1, so all p in P lie below z for large X. Use
    V1(z)=prod_{5<=r<=z}(1-1/(r-1)), V2(z)=prod_{5<=r<=z}(1-2/r),
where r runs over primes. Write e_s=O(exp(-c (eta/delta) log(eta/delta))) for the fundamental lemma relative error. For each p define two disjoint sets of n with n,n+2p in I and n=-p mod6:
    R_p^0: both n,n+2p z-rough (off-pin, so p does not divide n);
    R_p^1: p divides n, and both a=n/p,a+2=(n+2p)/p z-rough (pin).
In R_p^1 the p-adic valuations of both original dilated arguments are exactly 1. This is the precise exemption needed for multiplicative dilation; a rough mask which simply vanishes on p multiples cannot be used unchanged. Pin n corresponds bijectively to the ordinary gap-2 rough pair (a,a+2), with a in (Y/p,2Y/p-2], a=-1 mod6. The restriction on n mod6 in R_p^0 loses no prime pairs at gap 2p when Y large.

Write R_p^j also for the cardinality; A_{p,-}^j,A_{p,+}^j for the PRIME FLAGS of the two arguments in the j=0 case and of their quotients by p in the j=1 case. Write P_{p,e}^j for their counts and T_p^j for simultaneous success. T_p^0 agrees with (22.1), and T_p^1 counts actual twins at height as order X. Uniform in p,
    R_p^0 = [1+O(e_s)+o(1)] (Y/6) V2(z) (p-1)/(p-2),
    R_p^1 = [1+O(e_s)+o(1)] (Y/(6p)) V2(z),
    P_{p,e}^0 = [1+O(e_s)+o(1)] Y V1(z)/(2 L_Y) * (p-1)/(p-2),
    P_{p,e}^1 = [1+O(e_s)+o(1)] (Y/p) V1(z)/(2L).        (22.3)
For R^0, all primes r>=5 other than p exclude two residue classes; p excludes one, so the local factor is (1-1/p)/(1-2/p). For prime-side P^0 the forbidden class at p is absent on the reduced residues, giving 1/(1-1/(p-1)) which is the same ratio. Both pin counts use the original gap-2 sieve after dividing by p. Ordinary sieve level X^eta and GRH AP level X^eta in the prime-side count are uniform over p because their ranges are >=X/2 and <=2Y and the remainder is negligible versus X/polylog. In the GRH prime count the opposite form's forbidden AP modulo r is reduced for r!=p. At p no extra sieve restriction is needed for prime endpoints, because both n and n+2p have the same residue mod p. Fixed phase n=-p mod6 fixes one reduced prime residue. Equivalently the p-local densities modulo p² are (p-1)/p off-pin, (p-2)/p² pin, with ratio (p-2)/(p(p-1)). Endpoint shifts O(p) before division or O(1) after division are negligible. No two-prime conjecture enters (22.3).

Since L_Y/L->1, (22.3) implies
    sum_p (R_p^1 - R_p^0/p) = O(e_s delta^-2 W)+o_delta(W),
    sum_p (P_{p,e}^1 - P_{p,e}^0/p) = O(e_s delta^-1 W)+o_delta(W).
All individual differences obey the analogous bounds with W replaced by Y/(pL²); in these formulas the factor (p-1)/(p-2)=1+o(1) uniformly. The prime proportions in BOTH pin and off-pin sets are
    mu_{p,e}^j = [1+O(e_s)+o(1)] exp(gamma_E) delta,
where gamma_E is Euler's constant. The constants follow from V1~4 C2 e^-gamma_E/(delta L), V2~12 C2 e^-2gamma_E/(delta L), as in XX.

## 4. A signed divisor-pin transfer at the twin-count scale
Choose fixed m=ceil(1/delta)+1, mu=1/m, zeta=e^(2pi i/m). Since delta(m+1)>1 and Y=X log^200 X, on all arguments/quotients in section 3 the indicator G(n)=1_{Omega(n)=1 mod m} equals primality for large X. Set h(n)=G(n)-mu. It is a sum of ONLY nontrivial Fourier modes, h(n)=m^-1 sum_{j=1}^{m-1} zeta^-j f_j(n), f_j(n)=zeta^(j Omega(n)). Define
    C_p^0 = sum_{n in R_p^0} h(n)h(n+2p),
    C_p^1 = sum_{n in R_p^1} h(n/p)h((n+2p)/p),
    D_pin = sum_{p in P}(C_p^1-C_p^0/p).
The following is an exact identity:
    sum_p T_p^1 =
      D_pin + sum_p T_p^0/p
      + mu sum_p [(P_{p,-}^1+P_{p,+}^1)-(P_{p,-}^0+P_{p,+}^0)/p]
      - mu² sum_p (R_p^1-R_p^0/p).
Use (22.2)-(22.3), with mu~delta, to get
    sum_p T_p^1 = D_pin + [2 C2+O(e_s)+o_delta(1)] W.      (22.4)
Choosing delta small so fixed error is much smaller than C2, a lower D_pin>=-C2 W on unbounded scales would prove sum_p T_p^1>>W and hence twin infinitude. In fact each twin in [X/2,2X+O(1)] can occur in at most #P slabs, yielding a quantitative >=c X/L² distinct twins there because W/#P as order X/L². Finite twins imply T_p^1=0 for every p for large X and force D_pin=-(2 C2+O(e_s)+o_delta(1))W.

The averaged FREE signed sum is itself explicitly positive, not a vanishing ordinary correlation:
    sum_p C_p^0/p =
       [2 C2 (1-e^-gamma_E/(m delta))²
                  +O(e_s)+o_delta(1)] W.                 (22.5)
Indeed subtract mu times the two prime marginals from (22.2) and add mu² the rough mass using (22.3). This is why a plain zero-correlation model on polynomial rough sets is not the right transfer. It is now the DIFFERENCE between two calibrated correlations which is required.

In terms of nontrivial multiplicative modes, the entire open quantity is exactly
    D_pin = m^-2 sum_{j,l=1}^{m-1} zeta^(-j-l) sum_{p in P}
      [ zeta^(-j-l) sum_{n in R_p^1} f_j(n)f_l(n+2p)
                        - p^-1 sum_{n in R_p^0} f_j(n)f_l(n+2p) ].
The first extra phase is from dividing each pinned argument by p. Replacing the rough masks in each cell by dimension-two upper sieve polynomials, in the pin cell AFTER division by p, gives total signed error O(e_s delta^-2 W)+o_delta(W) by upper-minus-lower gap as in XX. Choose delta small if using that approximation. Thus the target can also be expressed as a signed sum of differences of divisor-conditioned affine correlations. A proof that the divisor-pin centering gives o(W), or even the indicated limited lower, suffices. It has not been obtained. Ordinary Elliott for fixed forms or Tao's nonasymptotic logarithmic Elliott only gives absolute estimates, not relative to W at the changing sieve cutoff. The proof of (22.1) uses average over the unpinned shifts, not the same shift average with n restricted to multiples of p; applying the minor-arc bound to the latter would discard its essential divisibility restriction. No independence of p|n from the two signed values is assumed.

## 5. Information-theoretic size of the remaining pin dependence
Fix a GOOD p. Sample uniformly from R_p^0 union R_p^1 and let B=1 on R_p^1, 0 otherwise. Let A_- and A_+ be the corresponding prime flags (corrected by division in pin). Put rho_p=Pr(B=1) as order 1/p, by (22.3). The one-sided conditional flag probabilities differ by O(delta e_s)+o_delta(1) uniformly and each is as order delta. Write D_KL for relative entropy and I for mutual information (natural logs). For either single flag, the bound D_KL(Ber(u)||Ber(v)) <= (u-v)^2/[v(1-v)] gives
    I(B;A_e) << rho_p delta e_s²+o_delta(rho_p).
This follows by expanding I as the mixture of the two Bernoulli relative entropies against their mixture and retaining the factor rho_p(1-rho_p).
If twins are finite, on B=1 simultaneous prime success E={A_-=A_+=1} is absent for all large X. On B=0, GOOD p and (22.3) give Pr(E|B=0)>>delta². Data processing for the event E, or log-sum, then implies
    I(B;(A_-,A_+)) >= rho_p [-log(1-Pr(E))] >> rho_p delta².
Taking delta sufficiently small so e_s²=o(delta) in the delta limit, under finite twins and for every good p,
    I(B;(A_-,A_+))-I(B;A_-)-I(B;A_+) >> delta²/p.         (22.6)
This quantifies a genuinely two-sided dependence of the pin even after the single-side distributions have been calibrated. It may be a target for an entropy argument on the corrected sparse measure. It is a lower bound under finite twins, not a bound contradicting available entropy budgets. A generic absolute decorrelation result for dense variables does not automatically control it.

## 6. Auxiliary large-dilation lattice sieve: complete free cofactor law, and why arbitrary label transfer fails
Separate regime. Fix small delta>0, narrow tau in (0,.1), z=X^delta. Set J=[X,(1+tau)X], A_-={a in J:a=5 mod6,z-rough}, A_+ similarly c=1 mod6. Choose a fixed very large K and H'=X^K; let D={d in [H',2H']: d=1 mod6, P^-(d)>2X}. Define supports G_-(n)=1 if n=a q for a in A_-,q in D, similarly G_+(m) using c,r. The split is unique because the small part consists precisely of all prime powers with prime<=2X; q,r have none. For bounded cofactor weights u(a),v(c), the FREE weighted average over d in D, m=n+2d is
    F(u,v)= sum_{a,c} u(a)v(c) K(a,c),
    K(a,c)= sum_{q,r in D, d=(cr-aq)/2 in D} 1/d.
If gcd(a,c)>1, K(a,c)=0 since any common (odd) prime divides d and is <=2X. For coprime a,c, the pair (q,r) ranges over a convex polygon inside [H',2H']² with the strip H'<=(cr-aq)/2<=2H'. The three congruences q,r,d=1 mod6 permit exactly two residue pairs modulo 12 for q,r, a density 1/72. Indeed q,r=1 or7 mod12; for each q precisely one r makes cr-aq=2 mod12. At primes 5<=p<=2X, require q,r,cr-aq nonzero mod p. The local good fraction is (1-1/p)(1-2/p) when p does not divide ac (three different lines through the origin; (p-1)(p-2) admissible pairs). When p divides exactly one of a,c, the third line is redundant and the fraction is (1-1/p)^2. Let V3=prod_{5<=p<=2X}(1-1/p)(1-2/p), as order L^-3. Local correction at p|ac is (p-1)/(p-2); product is 1+o(1) uniformly since a,c are z-rough with O_delta(1) factors.

The weighted geometric integral is
    J(a,c)= integral_{polygon} 1/d dq dr
            = (2 H' log 2 / X) [1+O(tau+1/X)].
Indeed change r to d, dr=2 dd/c, and for each d the allowed q length is H'[1+O(tau+1/X)] from intersecting [H',2H'] with [(cH'-2d)/a,(2cH'-2d)/a]. The estimate is uniform over a,c. For a squarefree sieve divisor l (primes 5..2X), the number of bad residue pairs is <=3^omega(l) l; counting each lattice residue in the convex polygon, with perimeter O(H'), has error O(H'/l+1). The same bound holds after further truncating the strip at d<=t. Partial summation in d for the weight 1/d thus gives total error per l O(3^omega(l)(1+l/H')). Use dimension-three fundamental lemma at level (H')^.1, so the sum of errors is O((H')^.1 log^C H'), negligible versus H'/(X L³) for K large. The sieve ratio is asymptotic to K/10 and its relative error e_K can be made arbitrarily small by choosing K large. Local dimension is at most 3 with uniform constants. Consequently, for every coprime pair,
    K(a,c) = [1+O(tau+e_K)+o(1)] K0,
    K0 = H' log 2/(36 X) * V3.                            (22.7)
Uniform over a,c, as X->infty with K,tau,delta fixed. Noncoprime pairs are negligible in total relative mass: their number is <=sum_{z<p<=2X}(O(X/p)+1)^2 = O(X²/z+X loglog X+X)=o(X²/L²), and #A_- #A_+ as order_{tau,delta} X²/L² by ordinary dimension-one fundamental lemma. Hence for arbitrary |u|,|v|<=1,
    F(u,v)/F(1,1)
       = mean_{A_-} u * mean_{A_+} v + O(tau+e_K)+o(1).
This is an actual relative product law for the FREE cofactor tests, with an explicit weight and arbitrarily small fixed error. It holds even for X-dependent bounded cofactor labels. For positive prime flags u=1_prime(a),v=1_prime(c), use (22.7) directly, noting distinct prime a,c are automatically coprime, to get a multiplicative relative error O(tau+e_K)+o(1) times the product of their prime fractions; by PNT and ordinary sieve the fractions are as order delta.

The PIN law for this auxiliary regime is exact: add condition d|n. Because d has no factor<=2X, gcd(d,a)=1 so d|q. Both in [H',2H'] and odd, so q=d; m=(a+2)d then forces r=d,c=a+2 by unique split. Normalized pinned law of a,c is therefore the actual uniform distribution on rough gap-2 pairs in J (whether using weight 1/d or unweighted, since every such pair has identical d mass). In particular PIN and FREE cannot be close uniformly over arbitrary bounded cofactor label tests: take u=indicator of the lower half of J, v=indicator of the upper half. FREE normalized expectation tends to 1/4 up to small fixed sieve/geometry errors (ordinary counts in equal-length halves), while PIN expectation is o(1) since only O(1) a have a<=mid<a+2 and the rough pair denominator is >>_{tau,delta}X/L² for small delta. This is an obstruction to a UNIVERSAL de-pinning theorem for cofactor labels; it is not an arithmetic countermodel to the authorized assumptions and does not determine the sign of the specific prime/Omega gate discrepancy. In particular the shared label geometry differs even after normalization. The prime-shift small-dilation test in sections 2–5 is preferable for continued work: its unpinned comparison needs only GRH at polylog shift, and its one-sided flags already match at relative precision.

## 7. Verification and next target
[prime-shift-dilation-audit.mjs](prime-shift-dilation-audit.mjs), commit 26f7c9de7e6cd8c5f5c5cae22ffba2cd83ec9d2c, blob 519a39c64ed2563b829024dd013b1fb49f1ec8c1, exact committed readback. Run node research/grh-prime-leaves/prime-shift-dilation-audit.mjs. Executed in chat ECMAScript runtime, not Node/Lean. Finite small dilation X=10000,30000,60000,H=11,17,23,z=2H+1,m=6 (not asymptotic H). Twelve prime multipliers, 8364 pin quotient reconstructions, 259850 off-pin memberships, 536428 rough gate checks, 41820 phase rotation checks, 12 exact local-density and signed identities, direct T_p^0 and pin counts agree independently. Summed pin twins 299,1034,2078 (counts across multiple multipliers, not distinct twins), weighted free counts and residuals recorded. Three zero-padded discrete Fourier sums verify orthogonality against direct prime-shift sums (874,2141,3815). Auxiliary lattice 1543 local finite field checks and four mod12 phase checks; X=100,H'=5000, 281 multipliers, 2100 free incidences,562 pinned incidences, all exact reconstructions agree, including weighted free sum. All checks passed. No test of the GRH asymptotic, entropy rate, or a claimed prime theorem. 
Next target: relative pin removal for the SPECIFIC two-mode gate in (22.4), using an actual additional analytic input, e.g. multiplicative correlation techniques adapted to sparse sieve masks. The new averaged-shift theorem gives the previously unavailable relative unpinned side, but the pin dependence is not a consequence of the average or of one-point GRH calibration. Avoid demanding uniform transfer for arbitrary cofactor labels, which section 6 disproves. If no effective route for the pin remains, pursue a different proof approach, including dynamic graph methods with the authorized hypotheses. No changes to main/unconditional branches.
