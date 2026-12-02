# Five-assumption research on the unconditional MIN routes

2026-12-02 JST. Independent branch from 30100960f2072618db11099e8567a8cc40277dd8. Goal: conditional twin-prime infinitude, not a continuation of the GRH-specific route. No changes to the previous branches. Paper-level derivations; no Lean certification or literature-priority claim. The twin-prime proof remains open.

## 0. Assumptions and provenance

Use only the existing GRH lane's five assumptions: (G) Dirichlet GRH; (C) ordinary fixed-shift two-point Chowla; (E) corrected ordinary two-point Elliott for fixed bounded multiplicative functions, fixed nonproportional affine forms, and uniform strong nonpretentiousness; (D) Erdős–Pomerance joint Dickman distribution for consecutive integers at fixed exponents; (J) Jacobsthal h(k) << k²/(log log(3k))² for arbitrary intervals with at most k distinct prime divisors. In particular C/E/D provide no quantitative convergence or growing-shift, growing-modulus or prime-conditioned correlation.

Pinned assumption and input sources:
- https://github.com/openai/math/blob/main/lean/docs/007.md
- https://github.com/openai/math/blob/main/lean/docs/012.md
- https://github.com/openai/math/blob/main/lean/docs/021.md
- https://github.com/tara-sooo/A166944-Lean/blob/b2d87df5de13a14d7ec3b0075ef3aac51bfaa0a5/research/grh-prime-leaves/omega-residue-gates-and-adaptive-marks.md (XVIII, strong aperiodicity of nontrivial root-of-unity Omega functions, corrected Elliott).
- https://github.com/tara-sooo/A166944-Lean/blob/b8c47657509d16002e7ebef3208d1add960e2ba2/research/grh-prime-leaves/short-cutoff-and-single-parity.md (33.7: GRH coprime Möbius sums in reduced APs, uniform for polynomial conductors, O_epsilon(X^epsilon sqrt(Y)) for intervals up to Y<=CX).
- Standard Dirichlet GRH prime AP error O(sqrt(Y) log² X), and ordinary fundamental lemma of sieve theory, dimension 1 and 2, with relative error E(s) << exp(-c s log s) for large s and level s=log D/log z; see Ford, Sieve Methods, theorem 3.6, https://ford126.web.illinois.edu/sieve2023.pdf, as used in previous research. We use these inputs, not a conjectural distribution of primes to moduli near X.

Unconditional base sources:
- https://github.com/tara-sooo/A166944-Lean/blob/30100960f2072618db11099e8567a8cc40277dd8/research/independent-route-shortening/README.md (heavy physical repeat current, single-cut far pairs).
- https://github.com/tara-sooo/A166944-Lean/blob/bcc656c95c51cfaa0b720931d65350363e876e4f/research/critical-displacement-current/transport-recurrence.md (stage insertion and W0, Sw).
- https://github.com/tara-sooo/A166944-Lean/blob/ec323b9a95d64172aa4ace93dfacc3820ee8da88/research/direct-zero-landing/README.md (chronological own-cutoff direct zero).
- https://github.com/tara-sooo/A166944-Lean/blob/9332b4a972c7cd67e1b58f596f5e9428783b49df/research/time-reversal/canonical-quiet-forests.md (time reversal).
- https://github.com/tara-sooo/A166944-Lean/blob/80f9879c06587740ac0faa0a8275b3d7997a6832/research/uncertified-component-rank/README.md (rank and light/heavy merging).

Notation: lpf(1)=infinity. Positive 6-centers have p(x)=min(lpf(x-1),lpf(x+1)); greedy edge x -> x-d(p), d(p)=p-1 if p=1 mod 6, p+1 if p=5 mod 6. Chronological MIN is a different map on (x,n), x even, with arrival t=n+1; even t requires q|x+1, q|t; odd t requires q|x-1, q|t-2. The least eligible odd prime wins, and x decreases by q-1. Cutoffs may restrict q. The canonical initial n=3-A/2. Keep physical trajectories, cutoff-stage trajectories and phase ensembles separate.

## 1. Uniform marked-factor transfer for growing periodic phases [G]

Let I=[uX,vX], 0<u<v fixed, L=log X; fix 1/2<a<1, B>0 and 0<c<min(a/2,1-a). Let Q<=X^c have all prime factors <=CL. For residue b mod Q write d=gcd(b,Q), Q'=Q/d, b'=b/d. For n in this residue class, if P+(n)>BX^a, that prime q=P+(n) is unique and q does not divide Q. Write n=dmq, (m,Q')=1. For any moving cofactor color F_b with |F_b(m)|<=1, define
    w(m)= integral from max(BX^a,uX/(dm)) to vX/(dm) of dt/log t,
with zero weight for empty intervals. Then
    sum_{n in I, n=b mod Q, P+(n)>BX^a} F_b(n/(dP+(n)))
    = (1/phi(Q')) sum_{(m,Q')=1} F_b(m) w(m)
      + O(X^(1-a/2) L²/d).
Indeed q runs through the reduced class b' m^{-1} mod Q'. GRH counts these primes with error O(sqrt(X/(dm)) L²). Sum over m<=vX^(1-a)/(dB). Dividing by |I|/Q makes the error O(Q' X^(-a/2)L²)=o(1), uniformly. This is a weighted cofactor transfer, including nonunit residues b; it is not a transfer of arbitrary weights depending on q as well.

For F=1 it follows uniformly that
    P(P+(n)>BX^a | n=b mod Q, n in I)
      = log((1-log d/L)/a)+o(1).                       (1)
Here and below probabilities are arithmetic counts divided by the specified ensemble size. To see the asymptotic, first restrict m>=X^eta for fixed small eta>0. The coprime counting function is M phi(Q')/Q'+O(tau(Q')), with tau(Q')=X^o(1). Partial summation (w is decreasing, <=O(X/(dmL))) gives a relative power-saving error in this part. Small m contribute O(eta)+o(1) after normalization: for H=X^eta,
    sum_{m<=H,(m,Q')=1}1/m
      <= e zeta(1+1/log H) prod_{r|Q'}(1-r^(-1-1/log H))
      << eta L phi(Q')/Q'.
The product ratio is bounded uniformly since sum_{r<=CL} log r/r=O(log L). The continuous integral of w over m>=1, by exchanging integrals, is
    (v-u) X/d log((1-log d/L)/a)+O(X/(dL)).
The omitted small-m integral has normalized size O(eta), and eta can be sent to zero after the X limit. The restrictions on c ensure the range of m extends to a fixed positive power.

The same formula with F_b(m)=lambda(m) has normalized limit zero. From the coprime Möbius bound (33.7) and lambda(m)=sum_{h²|m}mu(m/h²), one obtains the coprime Liouville bound O_epsilon(X^epsilon sqrt(M)) (absorb the logarithm in epsilon); partial summation above X^eta and the same small-m estimate prove the assertion. Thus on the marked large-factor event, each sign of lambda(n) contributes half its mass plus o(1), uniformly even in nonunit phases. No two-marked sign estimate follows.

For any fixed r, the normalized mass of P+(n)>BX^a and Omega(n)<=r is o(1), uniformly. Indeed the cofactor has Omega(m)<=r and its reciprocal sum is O_r((1+log log X)^r) by the prime harmonic sum, while Q'/phi(Q')=O(log log X). The normalized main term is O_r((1+log L)^(r+1)/L). In particular the large-factor event does not isolate primes or semiprimes in this ensemble.

## 2. Exact transfer to actual low-prefix ensembles [G]

For cutoff V, take Q0=6 prod_{5<=q<=V} q. A greedy V-edge cannot cross below a boundary multiple of Q0: q divides one neighboring integer, and the closest allowed positive source residue modulo q is 1 or -1; using x in 6Z, an edge of length d(q) can land on the boundary but cannot cross it. Thus T_V(x) has displacement <Q0 and T_V(x+Q0)=T_V(x)+Q0. This is the genuine initial prefix of the full greedy path. For a fixed-cutoff chronological MIN path the analogous spatial barrier holds with step q-1 and period Q=2Q0, because shifting A by Q shifts its canonical clock by -Q/2, preserving parity and all residues. The same period applies to actual unrestricted chronological prefixes of age u with 2u+7<=V, by the existing canonical winner bound; it does not apply to the entire unrestricted continuation.

Take V=kappa log X, kappa sufficiently small, Q<=X^c by the elementary upper bound for log primorial (one may also choose the largest V with Q<=X^c). On each phase of initial tags A=a0 mod Q, the endpoint y is a fixed translate of A. Its displacement is <Q. At a fixed early observation age, the clock is also a fixed translate. An initial macroscopic slab produces endpoint progressions differing by O(1) terms per phase from the common macroscopic slab. Hence (1) and its weighted/sign forms apply to y+1,y-1 and to y/2+i for fixed integer i, the latter with modulus Q/2. Summing phasewise, the same uniform estimates hold for ANY nonnegative possibly moving phase weights (including counting original tags with multiplicity after the true low prefix). There is no requirement that distinct phases have distinct endpoint classes. This is an actual inherited weighted law; it excludes weights varying between translates within one phase, such as general late ancestor mass.

## 3. Stopped-waiting route: relative tail and prime-side law [G]

Consider the selected actual phase population for which y±1 are V-rough, at reset or after the low prefix. Let T>V, with log T=o(L), or T=X^delta for sufficiently small fixed delta; require T/V->infinity and log T,log V->infinity. Use sieve level D=X^gamma with c+gamma<1/2, s=gamma L/log T. In each phase, all r<=V already excluded, so the dimension-two fundamental lemma gives uniformly
    P(p(y)>T) = (1+O(E(s))+o(1)) prod_{V<r<=T}(1-2/r).
This formula is relative, not just a bound on density lost under selection. CRT counts each squarefree sieve divisor with at most 2^omega(d) residues, with total rounding O(D log D) per phase; compared to X/Q and the polylogarithmic sieve product this is power-small. The dimension-one sieve for the other side with one prime side, using the GRH prime AP estimate for every term, yields
    P(y+1 prime, p(y)>T)
      = (1+O(E(s))+o(1)) Q/(phi(Q)L)
                         prod_{V<r<=T}(1-1/(r-1)).
The same holds on the minus side. The residue for the prime variable is 2 mod r (or -2), hence reduced. Total error O(D sqrt(X)L²) is negligible by c+gamma<1/2. Both statements hold under arbitrary nonnegative phase weights in section 2. The relative prime-side fraction among rough endpoints is therefore
    (1+O(E(s))+o(1)) (1/L) prod_{r<=T}(1-1/r)^(-1)
      ~ e^EulerGamma log T/L                              (2)
when s->infinity; for fixed delta retain the O(E(s)) error. The product identity uses that Q includes exactly the primes <=V (small V exceptions immaterial).

A signed variant: replace the rough indicator by the upper sieve polynomial, with signed replacement error bounded by the unsigned upper-minus-lower gap. For each divisor d of (y-1)(y+1), split d=d1d2 by the two sides (odd primes cannot divide both), and write y+1=d1k in the reduced AP modulo Qd2. Liouville multiplicativity and (33.7) with the square-divisor expansion above bound the signed term by O_epsilon(X^epsilon sqrt(X/d1)); total O(X^(1/2+gamma+epsilon) log D) suffices. Thus
    E[lambda(y+1) | p(y)>T] = O(E(s))+o(1)
and likewise on the minus side, uniformly in the same actual phase weights. This is one-side parity conditional on polynomial roughness, not joint parity or prime-conditioned parity.

For the first future firing wait W in unrestricted chronological MIN at state (y,n), put H=2n+y>=0. Every possible winning q divides H+2W+1 (even arrival) or H+2W-5 (odd arrival); both are nonzero odd integers. Hence p(y)<=q<=H+2W+5, while W<=2p(y). Consequently
    {p(y)>2T+H+5} subset {W>T} subset {p(y)>T/2}.
For H=o(T), the upper and lower sieve products have ratio 1+o(1) by Mertens. At reset H=6; at a fixed early observation age H is bounded by 6+2u; for a completed fixed-cutoff chronological prefix the existing wait<=3(q-1) bound gives H<=6+5Q0. Thus in the appropriate ranges (T much larger than the height, and T/2>V), on these actual phase ensembles:
    P(W>T) = (1+O(E(s))+o(1)) (log V/log T)^2.
For subpower T the relative error is o(1). Squeezing prime-sided counts gives the same prime-side fraction (2) conditional on W>T. The sign claim for W>T also follows in the subpower regime from the negligible mass between the two rough thresholds; for fixed power retain O(E(s)).

These are relative first-future-wait estimates on actual early/low-cutoff states. They do not estimate the cumulative stopped waiting W(A) in the existing direct-zero criterion, or the near-square-root waiting tail with s small. First wait and total stopped wait are distinct. Even with balanced marginal lambda, opposite signs can be perfectly anticorrelated.

## 4. Time-reversal: Jacobsthal isolated pairs of ticks [J]

For an arbitrary fixed even position y>=4, pair arrivals 2s and 2s+1. Forward and possible moving reverse gates are:
- even: q|y+1 (forward), or q|y (moving predecessor y+q-1), and q|s;
- odd: q|y-1 (forward), or q|y-2 (moving predecessor y+q-1), and q|(2s-1).

For every q>=5 dividing (y-2)(y-1)y(y+1), at most one of the four integers is divisible by q. Therefore exactly one residue of s needs exclusion for q. The prime 3 excludes at most two residues (0 and 2), so fix one allowed class s=s0 mod 3. Write s=3u+s0; for each remaining prime only one residue of u is forbidden. CRT converts simultaneous avoidance to coprimality with the product of these primes. If k is their number, the assumed Jacobsthal bound shows that in every interval of 3h(k)+O(1) paired slots there is a pair at which y has no forward gate and no possible moving predecessor. This implies the actual MIN maps on both arrivals fix y and have y as its unique predecessor, since an actual moving predecessor must satisfy the listed necessary gate. The statement holds simultaneously for every cutoff, including unrestricted MIN, and arbitrary signed clocks. If k=0 use h(0)=1.

Since (k+1)! <= product of the k distinct primes <= (y+1)^4, k << log y/log log y. For sufficiently large y the bound on the gap becomes
    O((log y)^2 / ((log log y)^2 (log log log y)^2)).
This is an unconditional-in-clock, conditional-in-Jacobsthal local isolation result. It does not prevent an edge crossing over y, ensure y is occupied at the isolated pair, or control the sum of occupied incoming mass at the other times. In particular it is not a bound on the duration of long quiet intervals and does not imply the stopped waiting criterion.

## 5. Direct zero and prime refiring: cofactor sparsity

This subsection uses the existing chronological own-cutoff slow-event lemma (slow means wait tau>(q-1)/4, implying p(x)>(q-1)/8). A direct zero from A has slow displacement >=(A-12)/11. The portion with source above A/22 must therefore have displacement >=A/22-O(1), since the total below A/22 is <=A/22.

In a macroscopic spatial interval [uX,vX], for fixed q>=X^delta, q<=sqrt(vX+1), a slow source x has one of x±1=qm and the other equal to qm±2. Both m and qm±2 avoid primes below (q-1)/8. Dimension-two upper sieve in m (interval length O(X/q), choose a fixed small polynomial sieve cutoff and level, excluding 2 and q) gives at most O_delta(X/(q L²)) possible sources per q. The same estimate holds for greedy sources with least label q. A strictly decreasing actual path visits each source at most once, so each q contributes at most O_delta(X/L²) displacement on that macroscopic interval. Consequently any macroscopic slow displacement carried by q>=X^delta requires >>_delta L² DISTINCT high slow labels. This estimate is unconditional; the direct-zero lower bound does not guarantee that a positive fraction is carried by these high labels.

When q>C X^(1/3) for a suitable fixed C and x is in the macroscopic interval, the slow cofactor m satisfies 1<m<=vX/q<((q-1)/8)^2, so m is prime. On the additional contradiction hypothesis that twin primes are finite, two slow visits with the same q cannot have equal m (possible sources are only 2 apart, less than q-1) or cofactors differing by 2 (large prime twins). All m here are odd. Thus their source separation is at least 4q-2. For greedy high-label sources the analogous prime-cofactor and separation conclusion uses m with lpf(m)>=q. This rules out the shortest high-label refiring spacings under the negation of the target. It gives no prohibition on longer returns or a lower bound on the fraction of high labels. No new conjectural hypothesis is used in these two conclusions.

Section 3 applies to initial canonical resets and completed low-cutoff prefixes at rough endpoints, giving genuinely conditional waiting and single-side parity statistics. However, the own-cutoff terminal direct-zero set has no proven phase-uniform sampling law. Neither the relative waiting law nor the cofactor sparsity proves a uniform upper bound on its p(A).

## 6. Reverse forest protection [G, independently D on the unweighted chronological ensemble]

Put a=101/200, beta=1-a=99/200, c=1/200, and w<=C sqrt(X) with C fixed. For n in a macroscopic interval with n<=X (or constant times X), mark n when P+(n)>B X^a for a suitably large fixed B, so that the marked prime exceeds w and its complementary cofactor is less than X^beta. No prime q in [X^beta,w] can divide a marked integer.

For a chronological moving predecessor at y=2n, the even gate requires q|n and the odd gate q|n-1. Thus marking both n-1,n protects y against every possible high moving predecessor, regardless of clock. The Erdős–Pomerance conjecture (D) at exponent a gives the limiting ordinary density
    (1-rho(1/a))² = log²(1/a)
of this protection in the unweighted even-position macroscopic ensemble. The constant B and the fixed interval endpoints are handled by squeezing between nearby fixed exponents and subtracting cumulative asymptotics; rho is continuous. This is not a claim conditional on an AP or on an occupied state.

For greedy incoming edges, q=1 mod 6 requires q|y or q|y-2, and q=5 mod 6 requires q|y or q|y+2. All three channels y/2-1,y/2,y/2+1 marked imply no high physical incoming edge, even before the least-label restriction.

Use the GRH law (1) in actual low-prefix phase ensembles of section 2, including multiplicities. Each of the three marginal mark probabilities is at least
    p0=log((1-c)/a)=log(199/101)>2/3.
By the union bound, the protected fraction for chronology is >=2p0-1-o(1), and for greedy >=3p0-2-o(1)>0. No joint distribution in a moving AP has been assumed: three marginal lower bounds suffice. These positive constants apply to any nonnegative phase weights, not only to the flat origin measure. This gives a protected subset of actual reachable low-cutoff roots, rather than arbitrary ambient integers. It excludes only high incoming *physical* edges into those roots, not high edges followed by low relays, nor high incoming edges at later positions.

Similarly y-1 and y+1 both have a marked large factor on at least a 2p0-1-o(1) fraction of the weighted ensemble. Section 1 shows that on all but o(1) of this mass both have Omega greater than any prescribed fixed r. Each individual marked sign is balanced. This is an actual many-factor pair lower bound, not a prime-pair lower bound.

## 7. Entropy and uncertified rank: arithmetic marks on actual phase fibers [E, G for the prior aperiodicity input]

Fix V and an integer M>=2. Each genuine low-cutoff fiber in a period has a finite set of distinct original tags a; translate the fiber by kQ. Give tag a the arithmetic mark
    I_a(k)=1_{Omega(kQ+a-1)=1 mod M}.
Use the nontrivial Fourier characters z^Omega from the earlier lane XVIII, whose uniform strong nonpretentiousness is established there. Corrected Elliott for fixed nonproportional affine forms (distinct a) and the one-point mean give
    E I_a=1/M, E I_a I_b=1/M² (a!=b).
Here E denotes the Cesaro limit in k. These are actual arithmetic marks on tags in actual fibers, not externally imposed independent marks. For unconditioned fixed shifts at M=2 the authorized Chowla statement gives the same pairwise sign calculation directly; applying Chowla alone to AP-conditioned tags would require an additional argument, so E is used here.

In a fiber of m original tags let S=sum I_a. Then
    E S=m/M, E S²=m/M+m(m-1)/M²,
    m/(M+m-1)<=P(S>0)<=min(1,m/M).
The lower bound is Cauchy-Schwarz. For the rank r=S-1_{S>0},
    max(0,m/M-1)<=E r
      <=m(m-1)/(M(M+m-1)).
Also E r<=binom(m,2)/M², by r<=binom(S,2). The assertions involving P(S>0) should be interpreted as lower/upper Cesaro limits if higher correlations do not converge; the first two moments do converge. For M=2, Var(S)=m/4 asymptotically; the fraction of translates with all marks identical is <=1/m by Chebyshev.

For an actual binary merge with disjoint child tag sets of sizes a,b, the rank increment is the indicator that both children contain a mark. Its mean (upper/lower Cesaro bounds) is at most min(1,a/M,b/M,ab/M²) and at least
    max(0, a/(M+a-1) - (M-1)/(M+b-1))
as well as the analogous swapped bound. If a<=M and b>=4M²/a, the latter is >=a/(4M). This forces arithmetic rank production at merges with sufficiently large receivers, without higher correlations. It does not yield an upper bound on the cumulative uncertified heavy receiver current.

Sharp warning for the regime a<=M<=b with b comparable to M: pairwise moments do not determine the joint occupancy of disjoint groups. For prime M let U,V be independent uniform field elements; mark t in F_M when Ut+V=0. Each marginal is 1/M, each distinct pair joint probability 1/M², but two disjoint nonempty groups are both marked only when U=V=0, with probability 1/M². This abstract example is not a counterexample to Elliott or to actual arithmetic marks; it proves the limitation of using only pairwise moments to recover independent-mark occupancy. No higher-order assumption has been inserted.

A diagonal argument extends these estimates to some arbitrarily slowly growing V,M: for every finite choice there are finitely many phases, tags and pairs, so choose a translation threshold at which all finitely many one-/two-point Cesaro discrepancies are sufficiently small, then advance the finite choice. The error tolerances can absorb the finite number of tags and pairs. There is no resulting prescribed rate for V or M, in particular not M=log^2.9 X as required by the existing quantitative rank approach. Neither actual late adaptive fibers nor polynomially growing pair shifts are covered.

## 8. Critical displacement: strengthened new-stage current (no extra assumption)

Use X=6 floor(w²/48), N=X/6+1, L=log X, with the existing critical forest and insertion stages (increasing p, descending source at fixed p). An original tag's stage block equals the part of its final path for which the running maximum label is p. Let H_{a,p} be this block's displacement; its newly inserted edges are precisely the p-labeled edges. Let n_{a,p} count those edges. All have distinct cofactors m=(x±1)/p: equal cofactors give source separation at most 2, impossible for distinct 6-centers. All m are p-rough, including 1, and lie in a common interval of length <=H_{a,p}/p+O(1).

Set B=floor(L), z=B^(1/20). For p>z the cofactors are z-rough. In any B consecutive integers the number of z-rough integers is O(B/log B), uniformly in interval position, by dimension-one upper sieve with level B^1/2 (s=10) and rounding O(B^1/2), or the usual upper-bound sieve. Partition the cofactor interval into such blocks. Then
    d(p)n_{a,p} << (H_{a,p}+B d(p))/log B.
Summing over all tags and stages p>z gives
    J_{>z} << (D + N B Sw)/log B,
where D=sum H_{a,p}<=NX/2 and Sw=sum_{p<=w}d(p)<<X/L. For all stages p<=z combined, every tag stays in its original cell of the primorial Q_z, so J_{<=z}<=N Q_z, with Q_z=exp(O(z))=X^o(1). Therefore
    J << NX/log log X,   R=D-O(NX/log log X).
Under the contradiction hypothesis of finite twins the established critical collapse gives
    R=(1/2+o(1)) NX.
Thus almost all transport in a collapse would have to be through previously inserted lower edges, strengthening the old J<=(1/2+o(1))R+o(NX) contraction. This new bound is on J, not an upper bound on R. It is distinct from heavy repeated physical current: an edge reused at a later insertion stage need not repeat its label on a given tag's physical path. No such identification is made.

## 9. Heavy physical repeats and the single-cut far-merger criterion

Keep the physical heavy threshold M_H=ceil(sqrt(X)L^1.5) and the existing decomposition
    D=R_H+O(NX/L)
where R_H is heavy physical repeat current. Sections 1-6 do not control R_H: the terminal weight of a heavy edge need not be constant on low-cutoff phases. Section 8 forces lower-edge reuse, but not necessarily physical prime-label repeats of the same tag, so it cannot serve as the missing upper bound on R_H.

There is, however, a new actual marked sample for the other residual. Select the cut in [X/4,X/3] with K<=C sqrt(X)/L³ crossing edges from the existing W0 bound. If K=0 there is a positive terminal witness. Otherwise consider the U upper original tags. By sections 2 and 6 with V approximately a sufficiently small constant times log X, at least kappa U of them, for any fixed 0<kappa<3p0-2, have low-prefix endpoints protected against all incoming physical edges q in [X^beta,w]. Greedily select 2K+1 such tags with spacing at least g=floor(kappa U/(4K)) in upper-tag index: each selection rules out at most g subsequent candidates, and (2K+1)g<kappa U for large X. Their physical separations are >>sqrt(X)L³. Since low-prefix displacements are <Q0<=X^c, the protected endpoints are still above the cut and retain this order of separation.

The stopped endpoint type at the later cut is identical whether the original tag or its actual low-prefix endpoint is used. Thus the old exact single-cut rank criterion applies to this restricted arithmetic sample: if rank r<=K, there are >=K+1 endpoint types, forcing at least one positive terminal (a twin center). Under complete collapse r>=K+1. This sample has the additional property that every starting endpoint has no incoming physical edge from the entire high-label band. Direct high-edge mergers into one of these endpoints are excluded. This does NOT exclude a high edge into another vertex followed by a low relay, nor control the merging of their later trajectories.

This changes the admissible sample without solving its far-rank estimate. The remaining needed statement can be formulated concretely: control the rank of the genuine far-separated protected sample up to a cut, allowing high-to-low relays and all later phases, or show R_H has liminf R_H/(NX)<1/2. Merely applying the unweighted EP density, or multiplying early one-point marked probabilities at later adaptive states, would not prove either.

## 10. Status and reproducibility

Dependencies: sections 1-3 use G, section 4 J, section 5 established unconditional MIN arithmetic and sieve bounds, section 6 G for weighted protection and D alone for the separate unweighted chronological protection, section 7 E with the prior G aperiodicity input; C gives the unconditioned fixed-shift sign special case, but is not needed for the strongest new positive bounds. Section 8 is unconditional; section 9 uses G for the protected sample and the unconditional cut theorem. All five are authorized; none has been silently strengthened. No joint moving-AP law, prime-conditioned Chowla or higher correlations are used.

Audit: run node research/five-assumptions-unconditional-routes/audit.mjs. It verifies finite combinatorial and arithmetic identities, not the conjectural asymptotics or Lean proofs. Initial finite slow-event check incorrectly used lpf(1)=0 at x=2; corrected to infinity before commit. Final audit executed and independently reread/executed from GitHub commit db4e5f39d1be7f5ba3e59719929fac75d139047f (blob 1744adb6460ac6e000c1c4bb568bd3cf7dff7030).
- 1,499 positions and 301,299 paired-clock tests, 114,293 isolated pairs, 113,455 actual moving predecessor occurrences.
- 446,025 large-factor marks matched cofactor switching, 22,950 weighted cells checked, 29,898 phase checks.
- Stage versus physical ledger checked independently by following paths and DSU at X=12,000,48,000,120,000. (J,R,D)=(103944,89466,193410),(770862,731976,1502838),(2741760,2431560,5173320); 4,128,19,176,51,078 new-stage events. Finite cutoff/scale controls are not an asymptotic test of section 8.
- Protected sample tests: 39,207,692 original tags protected at the three finite scales; finite cut controls had (K,marks,rank)=(2,5,2),(2,5,0),(3,7,1). At the smallest scale low-prefix endpoints are not all distinct (the finite spacing is too small versus Q0); no asymptotic conclusion is inferred.
- 1,000 direct-zero own-cutoff origins; 3,184 chronological events, 3,009 slow, 389 high-slow finite checks.

The cumulative stopped-waiting inequality, exclusion of all large own-cutoff composite direct zeros, full reverse-basin mass, actual late arithmetic rank, heavy repeated current upper bound and far protected-sample rank all remain unresolved. There is no completed conditional twin-prime proof. Future work: exploit the exact cofactor weight transfer for actual incoming histories beyond a fixed prefix, or derive a genuinely quantitative upper bound on high-to-low relay-mediated far merging rather than replacing inherited weights by ambient density.
