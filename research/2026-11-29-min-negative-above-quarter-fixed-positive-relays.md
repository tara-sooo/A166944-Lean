# Above-quarter polynomial HIGH followed by prescribed positive relays

2026-11-29 JST. Paper-level consequence of the cited preprint and the previous squarefree-colored linear-sieve argument. Not independently reviewed or Lean-verified. Different population from the three-polynomial-pin long bridge in the exceptional-adjusted product note. The number of post-HIGH events can be any fixed integer, and grows arbitrarily slowly on a diagonal; no power-of-log word length is asserted here.

## 1. Direct product-row level

Use Zheng, *Primes in simultaneous arithmetic progressions*, arXiv:2512.22798v1, Condition 3.1 and Theorem 3.2, https://arxiv.org/html/2512.22798v1 , in the direct dyadic route of research/2026-11-29-min-negative-squarefree-prefix-simultaneous-progressions.md §§1–3. Use the squarefree-colored ordinary Iwaniec remainder decomposition of §2 there, with the enlarged-level slack. This does not use the ambiguous factorability notation of Theorem 1.2.

Set short-prime band [l,r]=[.27200,.27205], s=.27180, rho=.27330, absolute fallback d0=.49970, ordinary sieve level d=.54500, opposite cutoff b=.27230. All exponents refer to the slab scale R. The strict inequalities are
- s<l, d<s+rho, 2b<d, r<b;
- r+2rho<1;
- 3r+4rho<1+2d0;
- 7r+4rho<2+2d0;
- 6r+5rho<2+2d0.

Their respective positive margins in units 1/100000 are 20,10,40,25,18135,9005,185,60. For blocks above d0 use s'>d0-rho' as in the cited direct route; below d0 use absolute distribution. The fixed squarefree modulus Q is absorbed by strict power margins. Long variable is a prime v with a fixed residue modulo 4Q (equivalently modulo lcm(4,Q)); short variable p is the unrestricted prime coefficient in the above band. Impose pv=n0 mod Q, pv-2 sifted to 4R^b. Fix reduced classes P,V modulo Q with PV=n0 and n0-2 a unit; require v=V modulo Q, v=3 mod4. The short coefficient is NOT restricted to P: that condition follows from the product congruence. The long coefficient has bounded coefficients, and the fixed residue restriction is allowed there. This distinction preserves the short-variable Siegel–Walfisz hypothesis.

Partition the semiprime row into multiplicative boxes as in the prior note, with p in this band and pv in a fixed interior subslab. The fixed-class prime number theorem gives bare mass comparable to R/(L phi(Q)^2), L=log R; the 3 mod4 phase costs one half. The dimension-one lower sieve has positive coefficient because d/b>2. Removing primes of Q from the local product gives a lower of the form

    c R Q / (L^2 phi(Q)^3).

Here c>0 depends on the fixed band and exponent margins but can be taken independent of Q (the sufficiently-large-R threshold may depend on Q). Indeed the missing factors are product_{ell odd|Q}(1-1/(ell-1))^{-1}, comparable uniformly to Q/phi(Q), with the factor at 2 fixed. Errors are o_Q(R/L^2), using the colored remainder and direct theorem; the short-prime divisor correction is negligible as in the preceding squarefree-prefix note. This is conditional on the correctness/applicability of those analytic inputs, not a new proof of Zheng's theorem.

## 2. Prescribe the fixed word and residues

Choose a fixed preprefix of the earlier mixed-squarefree construction with at least two HIGHs in either parity phase, using ascending well-separated labels a_i and mod4 pattern 1,1,3,1,1. Let G be its total fixed gain, C_j the remaining gain after its j-th event, Y the last center. Prescribe Y+1=pv. The plus p event is HIGH, since v=3 mod4. Its new center x=Y-p+1=p(v-1) is 2 mod4 and height p. For large R the other side is rough through 4R^b>4p, and v>p, so p is the first actual event after the preprefix.

For an arbitrary fixed J choose ascending primes ell_i=1 mod4, congruent to 1 modulo every preprefix label, every earlier ell_j and a fixed small odd-prime base. Take them successively much larger than all previous gains and than the fixed number of forbidden residues. Write g_i=sum_{j<=i}(ell_j-1), g_0=0. At ell_i prescribe x=g_{i-1}-1 mod ell_i; this gives the designated plus spatial factor. Earlier postcenters have neither neighbor divisible by ell_i, by size separation; later gains are 0 modulo ell_i after its own firing, and the later centers are 0 there.

Choose P mod ell_i, P nonzero, so the reference wait at h=p+Delta_{i-1} is

    w_i = positive residue of (3ell_i-1)/2 - p - Delta_{i-1} mod 2ell_i,
    ell_i <= w_i <= 3ell_i/2,
    Delta_i = Delta_{i-1} + w_i - (ell_i-1)/2, Delta_0=0.

The actual p is odd, so varying its reduced residue modulo ell_i enumerates the corresponding odd residues modulo 2ell_i. At least floor(ell_i/4)-2 choices satisfy the wait bound. Exclude also the finitely many P for which either neighbor at a preprefix center x+p-1+C_j is zero modulo ell_i; this includes x+p and x+p-2, so pv is a unit and pv-2 is not zero there. Choosing ell_i sufficiently large leaves a choice. Each Delta_i is then a fixed positive increment of at least ell_i/2 relative to Delta_{i-1}. These phase choices are independent of the size of p once its residue is fixed.

At preprefix labels use x=0 and P=1. This reproduces the original preprefix pins because Y=x+p-1 is 0 there; later postgains are divisible by all these labels. At small odd base primes use x=0,P=1 and take every label 1 there, so all required source neighbors are units. Enlarge this base before choosing any labels so that all other unpinned primes exceed the number of source-neighbor forms (including the final pair). At every other odd prime ell<=Z choose P=1 and x avoiding all forbidden preprefix and postprefix neighbor forms, including x+p and x+p-2. There is a residue since the number of forbidden residues is smaller than ell. At each odd prime prescribe V=(x+P)/P modulo ell, a unit. At 2 use P=V=1. Take Q the squarefree product of primes <=Z, where Z is a fixed number greater than all labels, 4 times the last preprefix label, and the fixed postword time T=sum w_i. The construction allows Z to be enlarged after T is chosen. This yields a canonical birth A=Y+G=0 mod6, as all labels are 1 mod3 and x=0,p=1 mod3.

## 3. Actualness and uniform conditional deletion

The preprefix events are isolated by the spatial presieve and size separation, exactly as in the squarefree-prefix note. The subsequent large p HIGH is isolated by pv-2 roughness. After it, all prescribed postword events have the correct spatial pin and positive clock phase; all other prime factors <=Z are absent at their respective source. To ensure actualness at large height p, delete any trajectory with a first unexpected prime t>Z before the intended next event. For a fixed intended tick and sign, the necessary clock factor is 2p+C with fixed integer C, and the spatial condition is t|x-g_j +/-1. Thus t is O(p), and t is not p because g_j is fixed and even and p tends to infinity. For each p,t there is at most one v class modulo t (unless t=p, already excluded).

Count the candidate v by an elementary dimension-two upper sieve on v and pv-2 in the class modulo Qt. Truncate their cutoffs at a small fixed power R^xi0 below the source exponents and choose a sufficiently small sieve level R^xi. The local factors outside 2,p,Qt have two distinct roots; omission of Q gives at most a constant times (Q/phi(Q))^2, uniformly in Q, and omission of t costs bounded factor. The per-p,t upper is

    O(R/(pQt L^2) (Q/phi(Q))^2 + R^xi L^C1).

For t up to R^(.27200/3), use Brun–Titchmarsh in the fixed p class modulo Q and clock class modulo t: the p reciprocal sum across the fixed polynomial band is O(1/(phi(Q)(t-1))), uniformly in fixed Q for sufficiently large R. If the class modulo t is nonreduced there are no such p since p>t. Sum 1/(t(t-1)) over t>Z to obtain O(1/Z). For larger t, each fixed clock factor has boundedly many such divisors and their reciprocal sum is power-small; use the fixed-class PNT for the remaining p sum. The total remainder over p and its O(L) possible prime divisors, for the finitely many ticks, is power-small since r+xi<1. Consequently all unexpected firings cost at most

    C2 T/Z * R Q/(L^2 phi(Q)^3) + o_Q(R/L^2),

with C2 independent of Z. Enlarge fixed Z after the word is chosen to make this less than half the lower coefficient. The finite intended word is now actual on a positive fixed fraction of the lower population. All its J complete events have positive height increment, even though their labels are fixed rather than polynomial in R.

The final center z=x-g_J determines x=z+g_J; the prime p divides x and lies in a fixed positive exponent band, so boundedly many p are possible, and v and the canonical birth follow. The distinct final-center lower is therefore c_J R/L^2, c_J>0. A slow diagonal in J yields J(R)->infinity and a distinct-state lower R/L^(2+o(1)), with thresholds selected to ensure fixed gains and word times are R^o(1). No quantitative J(R) is provided. Heights during the postword remain p+O_J(1), so the earlier pre-firing height ~1.5p is not exceeded.

## 4. Direct terminal reuse on the same cohort

For a fixed J, keep the two source conditions v prime and pv-2 rough. At any offset d>=0 from z with d=o(R), the two terminal forms x-g_J-d +/-1 are distinct from each other and from the source shifts p,p-2. Require terminal height H=floor(sqrt(R)/L^B), B>0 fixed, and total gain after the large p landing <=.6(H-p). The completed-event wait inequality gives final idle >=(H-p)/40-O(1), hence both terminal neighbors have least factor >=H/100. If they are not both prime, one has a prime divisor t in [H/100,sqrt(2R+1)]. It cannot be p for large R. In the v variable the spatial pin is one residue mod t. An elementary four-form upper sieve with the fixed modulus retained has a positive power margin since .27205+.5<1; the pairwise shifts are distinct, and the determinant contributes at most a fixed power of log L by the standard divisor-product bound. Sum reciprocal p in the fixed band and reciprocal t in the near-square range O_B(log L/L). For any list of <=K offsets per original p (or a common list), this gives

    O_{J,Q,B}(R K (log L)^C/L^5) + power-small error.

Uniformly K<=L^(3-eps), this is o(c_J R/L^2) for fixed J. Along a sufficiently slow diagonal choose thresholds to preserve the same ratio. A fixed positive fraction of this actual cohort reaching H cheaply with such offset lists would imply twin infinitude along unbounded slabs. This is another sufficient condition only; the continuation lower is open. No exponent-.35 or M85 lower, no proof of twins. The input from Zheng is a preprint, and the colored decomposition and this application need independent specialist verification.

## 5. Finite checks

research/lean/negative_min_above_quarter_fixed_relay_audit.mjs checks all eight strict exponent inequalities with integers, 113424 phase-residue checks over 663 cases and 600 cofactor-phase checks covering both p residues modulo 4. The identical arithmetic was executed in the available JS tool and all assertions passed. These verify modular identities and numerical margins, not the distribution theorem, arbitrary-word prime existence beyond Dirichlet, or asymptotic lower. No Lean build was run.
