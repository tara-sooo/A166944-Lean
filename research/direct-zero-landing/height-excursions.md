# Height excursions, finite-pattern realizability, and height-support complexity

2026-11-30 JST. Independent direct-zero route, continuing phase-crt.md and reverse-invariants.md. Paper proofs (not Lean checked); explicit CRT certificate executed. No proof of twin infinitude.

## Local height race, intervals, and excursion budget

Use H=s+x/2 at even x with clock s. If event q occurs after d ticks, landing y=x-q+1 has height H'=H+d-(q-1)/2. At the landing H'=0 mod q for even gate and H'=3 mod q for odd gate. Thus if H' is neither 0 nor 3, q divides H'(H'-3). Heights 0 and 3 are singular for this divisor restriction.

For eligible q let a_q(x)=0 or q+2 mod 2q according as q divides x+1 or x-1. Define the gate heights G_q=a_q(x)+x/2+2q Z. At fixed x and current H the first gate g>H in the union of all G_q wins (least q on a tie), with landing (x-q+1,g-(q-1)/2). If g_- is the preceding distinct gate, the entire integer interval [g_-,g-1] has the same successor. This is an exact local synchronization partition at arbitrary height, not only near 0. Its lengths are at most 2 times the least eligible prime. On [0,K] it has at most 1+sum_eligible(floor(K/(2q))+1) pieces. Hence a reverse DP restricted to landing/initial heights [0,K] can use these intervals, evaluating each constant successor at one height, without a full conductor. This is an exact bounded-height representation, not an assertion that all trajectories remain bounded by a uniform K. No implementation in this turn.

For low band 0<=H<=h<(Q-1)/2 with Q>5, an event q>=Q entering the band lands at 0 or 3; an event q>=Q leaving it from within lands at q or q+3 (previous synchronization result). In the entry case the preceding H satisfies H<3+(p-1)/2 (strict, from d>=1). Any excursion with endpoint heights <=h and peak M>h has sum of displacements of height-increasing events >=(M-h)/c and of height-decreasing events >=2(M-h), with c=5/2 always, or c=3/2+2/(Q-1) if all increasing labels >=Q. This follows from d<=2q and d>=1. In the latter case total displacement >=(2+1/c)(M-h). This is a lower cost bound, NOT a displacement upper bound. A large peak does not itself preclude returning to low height.

## Constructive obstruction: arbitrarily high, long canonical excursions returning to zero height

Theorem. For every real C>0, there exist arbitrarily large retirement primes p and arbitrarily large non-twin centers A with p(A)=p whose actual fixed-cutoff MIN starts at H=3, first lands at H=0, then makes an excursion of peak >Cp and displacement >Cp before returning to H=0 at a positive terminal. Every label in this constructed history is distinct and >p/3, and is the unique eligible prime at its source. Thus no uniform O(p) bound on maximal height, excursion displacement, or total displacement can hold for all canonical histories, even with a low first landing and exact competition. Not a direct-zero counterexample.

Proof via finite normalized patterns. Let L be fixed, choose positive scales a_1=1, 1/3<a_i<1 for i>1, and nonnegative integer multipliers k_i with k_0=0. Put h_i=k_i a_i, h_0=0. Require strict inequalities
    0 < h_i-h_(i-1)+a_i/2 < 2a_i.
These give a nonempty open condition on a_2,...,a_L. We may first design scales allowing a_i=1 at some i>1, then perturb them slightly downward. Require all scales distinct, and avoid the finitely many equalities sum_{ell in J} a_ell = m a_i for nonempty consecutive blocks J containing some index other than i, with m a positive integer <=3L. These are proper affine hyperplanes in the free scales except when J={1}, i=1, which is excluded by the block condition. Their finite union has empty interior. Choose perturbations preserving the strict inequalities. (For J containing other indices and i=1, at least one free variable remains; for i>1, if J={1} the equality has the free variable a_i.)

Set M=product of odd primes <=2(L+1). For every label prescribe q_i=1 mod M and q_i=3 mod4 if k_i-k_(i-1) is odd, 1 mod4 otherwise. Choose q_1=p arbitrarily large in its prescribed reduced class. For each i>1 choose prime q_i in a fixed sufficiently narrow relative interval about a_i p, in its prescribed reduced class modulo 4M. Standard prime number theorem for arithmetic progressions (fixed L and fixed modulus; no quantitative uniform-in-L claim) gives these primes for all sufficiently large p in the q_1 class. Small intervals preserve all strict inequalities and hyperplane separations. All q_i distinct, q_i>p/3.

Let D_j=sum_{i<=j}(q_i-1), D_0=0, and x_j=A-D_j. For designated q_i prescribe A=D_(i-1)-1 mod q_i. This makes it eligible on the plus side at x_(i-1). At any other x_j, the condition for q_i to be ineligible is
    D_(i-1)-D_j != 0,2 mod q_i.
If j=i the difference equals -(q_i-1)=1 mod q_i, so it is ineligible. In all other cases j!=i-1 the unsigned difference is a consecutive block sum of (q_ell-1) containing another index. The scale separation keeps the corresponding signed sum of q_ell a distance proportional to p from all multiples of q_i; the O(L) corrections and forbidden residue 2 cannot change this for large p. Thus q_i is ineligible at every other source and at x_L.

For each undesignated odd prime r<=2(L+1), all D_j=0 mod r; impose A=0 mod r. For every other undesignated prime r<=p, avoid the at most 2(L+1) residues D_j +/-1 mod r, j=0..L. Such a residue exists since r>2(L+1). Together with A=0 mod4, all these constraints on A are compatible by CRT. Choose A arbitrarily large, A>max(D_L,p^2), in the resulting class. It is a multiple of 12 and p(A)=p. Its unique eligible prime at each source is q_i, and its final x_L>0 is p-rough.

All events are on the even gate. For y=x_i, y/2 is a multiple of q_i, and y/2 mod2 = k_i mod2 because A=0 mod4 and the prescribed q_i mod4 toggle the parity exactly when k_i changes parity. Consequently k_i q_i is an allowed landing height (mod 2q_i). The waiting time necessary to realize it is d_i=k_i q_i-H_(i-1)+(q_i-1)/2. The strict normalized inequalities guarantee 0<d_i<=2q_i for sufficiently large p; for the first event H_0=3 rather than 0, an O(1) difference. It is therefore the unique next gate. By induction actual H_i=k_i q_i, with exact MIN (no omitted competitors).

To construct a return excursion, take first k_1=0,a_1=1, then ascent with k=1,2,...,N and scales initially 1. Normalized heights 0,1,...,N obey the strict inequalities. Descend from N in steps 1/5 to height 3/5; at each target h set k=ceil(h), a=h/k (a>=3/5 on this part, including integer targets a=1). Then descend to 9/20 with k=1,a=9/20 and to 0 with k=0,a=49/50. Each wait is strictly positive and strictly below 2a; for the last step -9/20+49/100>0. Perturb the scales as above to distinct generic values <1 except first. With N sufficiently large the peak remains >C, and the number of excursion events and a_i>1/3 ensure its normalized displacement >C. Multiplication by p gives the theorem for arbitrarily large p. L is fixed for each C; construction does not imply an excursion of order p^2 or a root whose displacement equals A. The freedom to choose a large CRT representative is precisely why it does not prove anything about hitting x=0.

Simpler construction with all k_i=0 and q_i=1 mod4 yields arbitrarily many large consecutive zero-height landings as well. Thus a uniform constant bound on length of a low-height synchronous block also fails.

Explicit certificate, independent of the PNT-AP existence argument: height_excursion_check.py (commit d715aad85e9d04ebec00a7dd4d5d3bbc7f0e8fe5; blob 99ce555142277c110f60b53a5f4fe4b2993cb888; local git hash matched remote, python3 executed). p=92821, labels:
92821,91771,90931,81901,70981,60901,51241,83791,65101,47881,36541,88411.
Heights:
0,91771,181862,163802,141962,121802,102482,83791,65101,47881,36541,0.
Displacement 862260. The script constructs compatible residues for every odd prime <=p, verifies unique eligible label, exact canonical clock phase mod 2q, and no eligible prime at final position. All sufficiently large A in the CRT class have this orbit. It also directly verifies A=1021830,p=37: maxH=372, F(A)=1021380, displacement450, 56 firings. A separate exploratory scan over non-twin roots A<=6M found this example; the script checks the example, not the full scan.

## Height-support complexity theorem for quadratic displacement

Fix a small w>=3, B=P_w-2, and Q=p^alpha for any fixed 0<alpha<1. Low q<=w, middle w<q<Q, high q>=Q. Suppose a canonical trajectory (or a segment starting at H=O(p)) achieves displacement >=p^2-1. Truncate at first such event, so displacement D<=p^2+p-2. H nonnegative for canonical histories. Each rise <= (5/2)(q-1), so all landing heights in prefix are <=3p^2 for sufficiently large p.

Let U be number of high events landing at 0 or3, m number of middle events, and K number of distinct OTHER heights at high landings. For any such height H, every high label landing there divides H or H-3. Since each nonzero integer has absolute value <=3p^2, at most floor(2/alpha) distinct primes >=p^alpha divide each, for sufficiently large p: the next possible count has exponent >2. Hence the number k of distinct high labels at nonsingular heights satisfies k<=c_alpha K, c_alpha=2 floor(2/alpha). In particular c_(1/2)=8; for alpha>2/3, c_alpha=4.

Split at the U singular high events and m middle events. Every remaining block consists of low and nonsingular high labels only, with at most k distinct high labels. Use the repeated-pair CRT lemma from reverse-invariants.md: N_1=1; N_k+1=(4(k-1)(B/2+1)+2)(N_(k-1)+1) for k>=2, and N_0=0 for no high label. If Q>=N_k+1 and B<Q-1, each block has <=N_k high events. Hence n_high<=U+N_k(U+m+1), and low blocks contribute <=B each. In particular
    D <= (p-1+B)[U+m+N_k(U+m+1)] + B
      <= (p+B)(U+m+1)(N_k+1).
Consequences:
1. Bounded K and U+m=o(p) are impossible for such a prefix, uniformly for all sufficiently large p. Any non-twin direct zero necessarily contains such a prefix.
2. If U+m<=p^beta for fixed 0<=beta<1, then
    K >= (min(alpha,1-beta)-o(1))/c_alpha * log p/log log p.
Proof: log(N_k+1)=k log k+O_w(k). If k < (min(alpha,1-beta)-epsilon)log p/log log p then Q>=N_k+1 and the displacement bound is o(p^2), contradiction. Since k<=c_alpha K, the result follows. For alpha=1/2 this gives 1/16 in front of log p/log log p when beta<=1/2; for alpha>2/3 and beta small the constant is stronger, at the cost of counting a larger middle range. This theorem uses the first quadratic displacement prefix, so no assumed upper bound on A. Applies to a single excursion with few singular high landings and start height O(p) as well.
It does not bound the number of distinct heights in actual MIN or U+m, so not an asymptotic exclusion.

## Time-shear CRT for repeated spatial blocks

For two occurrences of the same spatial block (same ordered labels, sides, relative positions), matched landings have y'_i=y_i-D with constant D>0. Let T_i=t'_i-t_i, delta_i=T_i-T_1 (clock shear), E=H'_1-H_1=T_1-D/2. For each matched label q_i, identical side gives 2q_i|D and 2q_i|T_i. Therefore
    E+delta_i = H'_i-H_i = T_i-D/2,
    E = -delta_i-D/2 mod 2q_i.
In particular E=-delta_i mod q_i. All delta_i even. If a label repeats within the block its shear values must agree modulo that label. CRT over distinct matched labels yields one class E mod 2 product q_i, or inconsistency. If heights are bounded by K, this class must meet [-K,K], and there is at most one candidate when 2K<2 product q_i. This is a phase-sensitive filter without a global period.
If the two blocks have identical relative timings, all delta_i=0 and E divisible by product q_i. If |E|<product q_i, then E=0 and 4 product q_i divides D. Unlike the earlier small per-label height-gap restriction, identical timing permits height range as large as the whole product minus one. Repetition constraints do not bound number of unrelated blocks.

## Open

Uniform O(p) height or displacement is false, even on one excursion returning to low height, by explicit CRT realizability theorem. Future proof must use global position relative to total displacement (hitting zero), or a truly subquadratic bound with p-dependent complexity. Height-support theorem shows precisely what must be controlled: nonsingular height diversity, singular high event count, and/or middle event count. Neither that count nor the shear filter yet proves subquadratic displacement. Exact bounded-height reverse interval partition is a possible computational/analytic bridge; no uniform bound proved. All work independent of mass route.
