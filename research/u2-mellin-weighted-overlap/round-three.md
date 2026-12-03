# U2 round three — least-factor capacity by largest-prime switching, first-record forced pairs

2026-12-03 JST. Continue branch research/u2-mellin-weighted-overlap-2026-12-03, round-two HEAD 88c2efd4513cb5f2d305f3b87580b24698b2f954 verified identical before writes. This round follows [round-three synthesis §U2](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/README.md) and [derivations §3](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/derivations.md). No conjectural input, no density assumption on twins, no new Lean formalization or twin proof. Inherit the synthesis's C1-based position bound (7); not an independent reproof of Pascadi/Iwaniec in this round. Use second-round G's actual-minimum/cofactor constraints, and V's distinction between actual counts and asymptotic replacements. No Mellin continuation: no estimate removing the moving upper endpoint and normalization has been found.

## 1. Correct first-record population and absolute scales

Let M(w) be first positive 6-lattice center with both adjacent minima >w; w prime, q next prime. If M(w)<q²-1, both endpoints are primes. Otherwise put X=M(w)-6, so X>=q²-7 and the entire physical prefix (0,X] intersect 6Z has no w-rough center. This last fact is the additional record-minimality constraint used below. By synthesis (7), M(w)<<_eps w^(16/5+eps). Fix eps small, e.g. .01. For all sufficiently large w on this alternative,
$$
X^{.31}<w<\sqrt X .
\tag{10}
$$
Consequently every w-rough n in [2,X+1] has Omega(n)<=3, multiplicity included. The first-record bound itself used a composite endpoint, and is not a twin supply. The conclusions below under complete coverage also apply to any specified macroscopic subinterval of the prefix. We use J=0 or J=6 floor(X/12), I=(J,X] intersect 6Z, K=(X-J)/6. Uniformity is for these intervals, not short windows. The same counting results apart from the no-survival premise apply on the critical prefix X=q²-7, where one w-rough center implies a twin with primes >w. Do not identify arbitrary w-rough centers at X>q² with twin centers.

Write p_e(x)=P^-(x+e), e=±1; R_T={x in I:min(p_-,p_+)>T}; S_e={x in R_T:p_e<=w}; O=S_- intersect S_+ (the preceding round's HH on this cohort). Every eliminated point is uniquely assigned to the smaller of its two distinct actual side minima. Each S_e is itself counted by its unique least prime, including a prime endpoint as its own witness. The exact capacity is
$$
|R_w|=|R_T|-|S_-|-|S_+|+|O|.
\tag{11}
$$
No LL or LH from outside R_T is subtracted again.

## 2. Switch lemma: exact side minimum through the largest prime

Define D2(T)=prod_{5<=l<=T}(1-2/l), P(T)=prod_{5<=l<=T}(1-1/(l-1)), all products over primes. Fix gamma>0, Z=X^gamma. Consider a class of integers n>1, J+e<n<=X+e, P^-(n)>Z, with any prescribed Omega(n) or allowed band for P^-(n). Denote its *actual unshifted count* by B_e. Let N_e(B,T) be the count of its n for which x=n-e is in I and P^-(n-2e)>T. In particular n=x+e is automatically T-rough when Z>T. We prove
$$
N_e(B,T)=\tfrac12 P(T) B_e+
O(\eta P(T)B_e)+O_{A,\gamma}(X/L^A),\quad L=\log X,
\tag{12}
$$
for T=X^beta with beta sufficiently small in terms of gamma and eta>0. For T=exp(sqrt L) (rounded), the stronger statement holds:
$$
N_e(B,T)=\tfrac12 P(T)B_e+O_{A,\gamma}(X/L^A)
\quad\text{for every fixed A}.
\tag{13}
$$
The implied constants in the relative error can be absorbed by choosing the fundamental lemma precision eta in advance.

Proof. Write n=a h where h=P^+(n) is prime and a=n/h. This is a unique representation even with repeated largest primes. For a>1, all its factors exceed Z and h>=P^+(a); the minimum of n is the minimum of a, Omega(n)=Omega(a)+1. For a=1 the minimum equals h itself. Thus the selected min-band and Omega constraints either decide membership by a or restrict h to an interval. For each a the remaining prime h lies in an interval contained in [Z,H_a], H_a=(X+1)/a. Only H_a>=Z contributes. A prime endpoint is exactly a=1. The requirement x=n-e in 6Z imposes h≡e a^(-1) mod6. For an odd prime l>=5 with l<=T, opposite-side divisibility imposes h≡2e a^(-1) mod l. These are reduced residues, since all primes of a are >Z>T. Hence for each squarefree d composed of primes 5..T there is exactly one reduced class mod 6d satisfying the lattice and all l|d divisibilities, with expected prime count B_{e,a}/(2 phi(d)), where B_{e,a} is the exact unrestricted prime count in this h interval.

Take D=X^(gamma/4). Since H_a>=Z, 6D is inside the classical Bombieri–Vinogradov level for every relevant a and all fixed log precisions. Use the maximal endpoint, prime-count version, with main term the actual prime count divided by phi(6d). It follows from the standard maximal psi version by removing prime powers and partial summation: even the total prime-power error at 6D<=O(H_a^1/4) is O(H_a^3/4 log^C H_a). The total remainder over d<=D for each a is O_A(H_a/log^A H_a); the residue may depend on a and e because the maximum over reduced residues is in BV. Sum over a (no distribution of a required):
$$
\sum_{a\le (X+1)/Z}\frac{H_a}{(\log H_a)^A}
\ll_\gamma X L^{1-A}.
$$
The fundamental lemma [F] with g(l)=1/(l-1) on 5..T, g(l)=0 otherwise, has uniform dimension bound (e.g. dimension 2); support d<=D, coefficients bounded by 1. Thus the summed main term is the exact count B_e/2 times P(T), within relative eta if beta sufficiently small. For T=exp(sqrt L), s=log D/log T~(gamma/4)sqrt L tends to infinity, and its relative error exp(-s log s+s log_3 s+O(s)) is smaller than any inverse log power. This proves (12),(13). No distribution theorem for two simultaneously prime forms, no assumed factorability of signed coefficients, no short-window transfer. For a band union sum disjoint classes or regard it as a single interval when applicable.

## 3. Capacity on the SAME R_T: use the true min in both pieces

Let T=X^beta, Z=X^gamma, 0<beta<gamma small. Split S_e by true minimum p<=Z and p>Z, keeping the actual other-side T-rough condition.

### 3.1 Small end of the high band with full selected-side veto

For T<p<=Z, pin the one physical residue of x/6 modulo p that makes p|x+e, and veto all primes <p on the selected side and all primes <=T on the other. On the progression, primes <=T (>=5) forbid two residues and T<l<p forbid one; p itself is not sieved. This is precisely the actual minimum condition, including n=p or p². With level X^1/4 and sifting bound Z, the dimension-2 fundamental lemma gives both upper and lower with relative eta if gamma sufficiently small. Total end-error O(Z X^1/4 L) is o(X/L^A) for each fixed A. Summing the local products telescopes:
$$
\sum_{T<p\le Z}p^{-1}\prod_{T<l<p}(1-1/l)=1-a,\quad
a=\prod_{T<l\le Z}(1-1/l).
$$
Hence the true-minimum contribution is
$$
S_e^{lo}=(1+O(\eta))K D2(T)(1-a)+o(X/L^A).
\tag{14}
$$

### 3.2 Larger minima by switching, no repeated marks

For p>Z apply (12) with B_e counting exactly the integers Z<P^-(n)<=w. This restores all true-minimum vetoes, not just the T-veto. The whole side upper (indeed both upper and lower with the indicated errors) is
$$
|S_e|=(1+O(\eta))K D2(T)(1-a)
+\tfrac12 P(T)B_e(1+O(\eta))+O_A(X/L^A).
\tag{15}
$$
Use absolute error eta times the nonnegative main terms; there is no need to approximate B_e if an actual one-variable count is available. This is the main shortening: instead of estimating each large pinned minimum with a two-form sieve and losing the high-veto factor, sum exact least-factor classes on the unshifted integers, then transfer just the opposite-side T-rough condition. One ordinary BV per cofactor suffices.

For a completely explicit bound, let V1(Z)=prod_{l<=Z}(1-1/l) (all primes). All primes n>w in the interval are excluded from B_e. The dimension-1 fundamental lemma at level X^1/2 for the unshifted Z-rough count and PNT give
$$
B_e\le (X-J)[(1+\eta)V1(Z)-(1+o(1))/L]+O(X^{1/2}).
$$
Use a->beta/gamma, V1(Z)~exp(-gamma_E)/(gamma L), and 3P(T)/D2(T)=1/V1(T)~exp(gamma_E) beta L, where gamma_E is Euler's constant (not the exponent gamma). Thus
$$
\frac{|S_e|}{K D2(T)}
\le (1+\eta)[1+\eta\beta/\gamma-e^{\gamma_E}\beta]+o(1).
\tag{16}
$$
Select gamma for (14) and the unshifted sieve, then beta for (12) and the overlap below. This replaces the previous logarithmically growing per-side upper (1+eta) log(b/beta), b=log w/L, by a bounded coefficient close to 1. It is an improvement on the entire high witness population on R_T, not another subtraction of low-low or low-high witnesses outside it.

### 3.3 Preserve the previous HH saving and compare with actual R_T

With b=log w/L in [.31,.5], fix delta=.1 and beta sufficiently small. The previous round's weight sum over actual p|x-1,r|x+1 on R_T, T<p,r<=w, pr<=X^(1-delta), with log p log r/log²(X+1), is <=|O| by the log-factor budget on each endpoint. CRT and the dimension-2 fundamental lemma at level X^(delta/2) give
$$
|O|\ge (1-\eta)K D2(T)J_b-o(X/L²),\qquad
J_b=(b-\beta)^2-\tfrac12(2b-1+\delta)_+^2 .
\tag{17}
$$
All pair remainders sum to O(X^(1-delta/2)L²). The log-weighted harmonic prime measure converges to Lebesgue measure in exponent coordinates by PNT; the area formula is uniform in b in this compact range (partition into a fixed fine rectangular mesh and bound boundary strips, then refine). This is the same HH population as in (15), no double subtraction. Consequently the upper capacity on R_T, normalized by K D2(T), is
$$
C_3\le 2(1+\eta)[1+\eta\beta/\gamma-e^{\gamma_E}\beta]-(1-\eta)J_b+o(1).
\tag{18}
$$
The actual comparator is |R_T|; its fundamental-lemma lower is (1-eta)K D2(T)-o(X/L²) at the same fixed beta. To prove a deficit using (18) we would need the RHS below 1-eta (or actual R_T divided by KD2(T)). In the small-parameter regime used for the estimates, even the ideal beta,eta->0 coefficient is 2-J_b, between about 1.755 and 1.904. Thus the new bound is much smaller than 2 log(b/beta)-J_b, but still does not force noncoverage. This is a failure of this combined bound, not impossibility of the method or a lower bound on true capacity. Do not use beta near b, which violates the level conditions.

## 4. Alternative shorter exact-count formulation, with arbitrary log precision

For T=exp(sqrt L), let B_e^w be the actual one-variable count of n in (J+e,X+e], n>1, P^-(n)>w. By (10) it belongs to the switch lemma (use e.g. gamma=.30). Set A_e=|{x in R_T:p_e>w}|. By (13),
$$
A_e=\tfrac12 P(T)B_e^w+O_A(X/L^A),\qquad
|R_T|=K D2(T)+O_A(X/L^A).
$$
The second estimate follows directly from the fundamental lemma at level X^1/2 on the 6-lattice, dimension 2, remainder O(X^1/2 L). Consequently each entire side S_e=R_T-A_e is now evaluated without a growing sequence of pin-sieves, to arbitrary fixed inverse-log power in absolute error:
$$
|S_e|=K D2(T)-\tfrac12 P(T)B_e^w+O_A(X/L^A).
\tag{19}
$$
This is a true marginal evaluation, with actual unshifted counts retained (V's precision principle). Exact overlap threshold from (11):
$$
|R_w|=|O|-\{|R_T|-A_--A_+\}.
\tag{20}
$$
In particular, on a completely covered prefix one must have
$$
|O|=K D2(T)-\tfrac12 P(T)(B_-^w+B_+^w)+O_A(X/L^A).
\tag{21}
$$
Here B_e^w=O(X/L) by the one-dimensional upper sieve at X^.30; hence the necessary overlap is |R_T|-O(X/(L log T)), asymptotically (1-o(1))|R_T|, much larger than the log-mark lower (17) alone. The full side-capacity unknowns can be removed in this regime. The remaining joint overlap must distinguish an integer deficit, not merely agree with the complete-cover threshold at leading order. Equations (19)-(21) are not an independent lower bound for joint survival: replacing O by its trivial inclusion-exclusion lower R_T-A_--A_+ merely gives zero. At X=q²-7, a strict integer excess in (20) along unbounded w is sufficient, but O_A(X/L^A) for any fixed A is still too large for a one-pair signal. No density or fixed asymptotic margin is required in the exact certificate.

## 5. Consequences of first-record minimality: specific actual factor pairs for G

The following statements are conditional only on being in the non-twin first-record position alternative (10), not on any external conjecture. They use the whole covered prefix before M(w), especially its upper half J=6 floor(X/12). Keep T=X^beta fixed, sufficiently small for (12); choose e.g. Z=X^.30 for this use. Let kappa=(log X)^C, C>0 fixed, v=w/kappa. On R_T the *top* actual-minimum band v<p_e<=w has much smaller capacity:
$$
|S_e^{top}|\ll_{\beta,C} X(1+\log\kappa)/L³.
\tag{22}
$$
Unlike earlier near-square shell (U2.8), this includes possible triples when the record exceeds w³. Proof: n=p h with p its true minimum, h=1 or P^-(h)>=p. Since p>v>X^.30 eventually (use a slightly smaller fixed exponent for Z if necessary), the unshifted count is bounded by sum over v<p<=w of rough h<= (X+1)/p at a fixed small power cutoff X^.01. The elementary upper fundamental lemma at level X^.1 gives O(X/(p L)+X^.1) per p (dimension 1, length >=sqrt X), so the unshifted count is O(X(1+log kappa)/L²+X^.6) by the prime harmonic bound in dyadic bands. Apply (12) to this actual least-minimum band, with cutoff Z below v and P(T)<<1/L. All endpoints, including primes and multiplicities, were included; the X^.6 and BV errors are absorbed. This removes the terminal polylogarithmic-width-in-ratio band from the mandatory witnesses below at negligible X/L² cost.

For k=1,2,3 define B_{e,k}^w as unshifted w-rough n in the upper half interval of Omega(n)=k. For every k with B_{e,k}^w>=c X/L for a fixed c>0, (12) supplies >=c' X/L² points in the same upper half with p_e>w, Omega(x+e)=k and p_{-e}>T. Because ALL earlier coordinates are w-covered by record minimality, each such point has opposite true minimum r=p_{-e}<=w. By (22) only o(X/L²) can have r>v. Therefore for each such k and each orientation there are
$$
\gg X/L²\ \text{distinct actual } x \text{ with }\ 
x+e=a h,\quad x-e=r c_0,\quad a h-r c_0=2e,
$$
$$
P^-(a h)>w,\ \Omega(a h)=k,\ h=P^+(a h),\
T<r\le w/\kappa,\quad c_0\ge r,\quad P^-(c_0)\ge r .
\tag{23}
$$
The opposite n=x-e is >w on the upper half, so if r<=w it is actually composite; c_0>=r follows. Its witness r is the global actual minimum. gcd(a h,r c_0)=1 (odd endpoints differ by 2). For k=1 a=1; k=2 a prime>w; k=3 a product of two primes>w, multiplicities allowed. These are actual simultaneous factor pairs demanded by a completely covered first-record prefix, not candidates from independent CRT lifts.

Unconditional one-variable supplies for the premise B_{e,k}^w>=cX/L:
- k=1 always by PNT and w<sqrt X.
- k=2 if X>=w^(2+xi) for any fixed xi>0, and k=3 if X>=w^(3+xi). Choose k-1 distinct disjoint fixed exponent intervals entirely between 1/(k+xi) and 1/k for their prime factors. Let their product a be fixed and choose the last prime h in (.6X/a,.9X/a]. It exceeds all earlier factors and w by a positive exponent gap. PNT supplies >>X/(a L) choices uniformly. The harmonic sums over the chosen fixed prime bands are positive constants, and ordered disjoint bands ensure each product n appears once. All n lie strictly within the same upper-half interval for either sign. Thus each applicable k has the required supply.
For X below these separated subranges no claim of positive supply of k=2 or 3, and near the actual q² threshold only k=1 is guaranteed. In particular, if X>=w^(3+xi), fully covered records force many real three-factor-vs-composite difference-2 pairs with the composite's true min in the middle band (23). This is a handoff to G; it neither proves any individual Hall deficit nor asserts that each of these factor pairs occurs at M(w) itself. A successful G step would have to use an actual window or the record's own factorization to exclude the required coverage. Macroscopic abundance cannot be proportionally allocated to a short adaptive window.

## 6. Reproducible validation and finite obstruction

Run node round-three-audit.js and node round-three-triple-control.js (no dependencies). Executed the same functions in V8. First audit: five macroscopic settings (three critical-scale, two further scales), four actual first-record prefixes, each with prefix/upper-half windows (18 rows). For each orientation separately, enumerate a and its admissible largest prime h, compare exact unshifted class totals and physical rough-side class totals with independent least-factor scan. Verify uniqueness even for repeated largest prime, exact min cofactor legality, union (11) and complement threshold (20). Actual record prefixes w=47,97,241,997, M=60,102,270,1020 all fully covered before M and endpoints at M both prime. These record controls lie below q², not evidence of a hypothetical large non-twin record. Example critical prefix w=997,X=1,018,074,T=13,Z=43: R_T=50,341, S_-=29,820,S_+=29,802,O=17,559,R_w=8,278,A_-=20,521,A_+=20,539. Complement threshold 9,281, excess 8,278. For upper half J=509034: R_T=25,168, O=9,463, threshold 5,779, excess 3,684. These are exact finite checks, not tests of asymptotic errors.

Triple control w=43,X=168690,T=5,Z=11 verifies 14 unshifted Omega=3 w-rough integers per orientation; physical counts 7 and 3 from both methods. In the actual fully w-covered short window (117042,117102] intersect 6Z there are six T-rough centers and two HH overlaps, and no w-rough survivor. At x=117078,
  x-1=117077=47²*53,
  x+1=117079=17*71*97.
The left side is w-rough, the right side actual global witness is 17, cofactor 6887=71*97. This is a finite example of the exact factor-pair pattern (23) together with full local coverage. It refutes an implication from presence of such a pair plus HH overlap to a local survivor without more conditions. It is not a counterexample to infinitude, not a full first-record prefix, and not a counterexample to a yet-unproved asymptotic inequality. Search tested w=31 first but its two T-rough triples both had w-rough opposite sides, so no covered short-window control there; w=43 was then used. Output records exact factors, including all six physical rough centers and unique witnesses.

## 7. Handoff and next resume

- G: use (23) with actual factor classes and x below M(w) in its upper half. The mandatory middle witness band excludes a polylogarithmic top band at o(X/L²) cost even when selected n has three factors. No implication of Hall shortage without a constraint tying these real pairs to a specified window or to the record itself.
- U2: (15)-(18) improve high-side capacity on the exact same R_T; (19)-(21) remove both entire marginal unknowns with superpolylogarithmic precision for subpower T, leaving the actual joint overlap at its integer threshold. Try a nonnegative *joint* certificate using the true minimum of one side and the ordered prime factors of the other, or exploit record-specific arithmetic constraints to exclude the mandatory pairs (23). A further marginal calculation alone cannot establish (20)>0. Do not require all basins finite, uniform repair width, or density. For single-point detection retain exact counts, not just a fixed inverse-log error. Mellin remains parked per round-three instruction.
- No unbounded strict deficit, no proof of twin infinitude, no independent reproof of the synthesis's input (7), no new Lean build or literature-priority claim. All new analytic estimates use ordinary BV, fundamental lemma, CRT, PNT and elementary factorization. No conjectural hypotheses.

## Sources / dependency scope

[P] Third-round synthesis at 748dbf1840d5905837550f075e3246d077936ba0, [derivations §3 (7)](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/derivations.md), read 2026-12-03. Supplies C1/Pascadi/Iwaniec-based first-record position exponent only. For the transferred theorem consult V's independent audit of this input when available.

[U2-2] [Previous U2 proof §§3–4](https://github.com/tara-sooo/A166944-Lean/blob/88c2efd4513cb5f2d305f3b87580b24698b2f954/research/u2-mellin-weighted-overlap/README.md): actual weighted HH and no-double-subtraction capacity. Re-derived (17) for b in variable record range.

[G2] [G's round-two §§1–5](https://github.com/tara-sooo/A166944-Lean/blob/2f0baf2bf9ec14bbb3ebf67af2efcdc1e1a65f3d/research/g-cofactor-hall/README.md), actual least-factor/cofactor necessary constraints and Hall's inequality, with saturation limits. No H-c or approximate cofactor candidates asserted to be actual factors in this study.

[F] Kevin Ford, Sieve Methods lecture notes, Spring 2023, p.38 Thm 3.6, https://ford126.web.illinois.edu/sieve2023.pdf ; original PDF page screenshot inspected 2026-12-03. Supplies bounded weights, dimension condition, quantitative relative error and remainder at specified levels. g(l)<=2/l for l>=5 in the pinned two-form uses; for switched primes g(l)=1/(l-1) <=2/l. Unshifted ordinary rough counts use g(l)=1/l.

[BV] K. S. Kedlaya, MIT 18.785, Spring 2007, Theorem 1, https://kskedlaya.org/18.785/bombieri.pdf ; page 1 screenshot inspected 2026-12-03; and maximal endpoint formulation Theorem 1, https://amellendijk.github.io/lean-bombieri-vinogradov/blueprint/sect0001.html , inspected 2026-12-03. Classical unconditional BV for psi; the maximal version and partial summation/removal of prime powers give the prime-count version used in (12), within polynomially smaller moduli. No assumption of GRH or unproved distribution level. Classical PNT and Mertens products also used.
