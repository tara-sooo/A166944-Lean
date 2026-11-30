# First complexity transitions across prime scales: sequential/fork sieves, phase moments and unamplified ancestral cohorts

2026-12-01 JST. Continuation of 6ab84f2c000833b5ebe16402c3c274f8c365a9c6 on the same independent branch. Previous displacement and formation papers retained. Clock-reset greedy map only, not chronological MIN. Paper deductions plus executed finite diagnostics, no Lean kernel verification, no literature priority claim, no complete twin-prime proof.

## 1. Setup and exact phase dictionary

Use X=6 floor(w^2/48), N=X/6+1 and initial unit tags 0,6,...,X. For positive x in 6Z let p(x)=min(lpf(x-1),lpf(x+1)), d(p)=p-epsilon_p with epsilon_p=1 for p=1 mod6 and -1 for p=5 mod6. Elementary edge x->x-d(p(x)); 0 absorbing. Only edges with p(x)<=w inserted, increasing label and descending source within a label. Each insertion merges disjoint current components, and its macro endpoint is T_<p(x-d(p)); previous formation paper section 1 proves this exact equivalence. All actual elementary paths are decreasing. Each original tag has total lifetime drift <=X.

Fix 0<alpha<1/2, X^alpha<=Y<=w=O(sqrt X), and a FIXED (for each X, not necessarily independent of X) base set B of primes below Y. Set P=6 prod_{r in B} r. Assume

    P <= X^kappa, kappa=min(alpha/100,1/1000).

T_B is the terminal map choosing the least eligible label in B only. The conductor barrier implies T_B preserves every lattice cell [jP,(j+1)P-6], is translation-equivariant by P, and max drift D0<=P-6=o(Y). Let C=P/6, b(r) be the number of unit lattice phases in a complete base cell with T_B endpoint phase r (r runs over the C lattice phases, zero counts allowed), and

    beta2 = (1/C) sum_r b(r)^2,       sum_r b(r)=C.                 (1)

This is the mean base-basin size seen by a uniformly selected initial unit tag. Unlike the maximum B0, it permits rare large base basins.

Say a tag prefix is B-compatible if every label in it is in B or >=Y (and <=w); omitted labels mean q<Y, q not in B. If such a prefix consists of base labels until a high source, that part is EXACTLY T_B on its starting point: all true least winners are retained and the high source has no B-eligible label. Similarly for an uninterrupted base segment ending at a high source or zero. Thus the full base phase dictionary is exact, even in an actual component containing other tags with omitted labels. No assumption that T_B equals T_<Y globally.

The fixed base may be the union of many small support sets, as long as its conductor bound holds: priority gives the same actual prefixes whenever all true winners are retained. No claim of a small common conductor for all actual low histories.

## 2. General first-two census, with unequal high scales and no low-length enumeration

Let S be the number of ordered positive high source pairs x,y in [0,X], p=p(x), q=p(y) both >=Y and <=w, with y=T_B(x-d(p)). Count all such pairs, an upper envelope of actual consecutive high moves. Let Q be the set of original tags whose actual elementary history has two high events before its first omitted label (later history unrestricted). We prove

    S + |Q| <<_alpha X (loglog X)^5 / log^4 X.                    (2)

The labels need not lie in one band and can be in either order. Until the second high source the prefix consists of an initial base segment, the first p edge and a base segment. With initial a phase mod P, the first high source x phase, initial drift, second high source y phase and gap delta=d(p)+L are determined by p and that phase, where L<=D0. For S use x phase instead. In both cases a is uniquely reconstructed from x and initial phase. p=q is impossible: two distinct p-bad 6-multiples have minimum distance 2d(p), while delta<2d(p).

### 2.1 Product room
For fixed p,q with pq<=X^.9, initial phase, and two signs, pin x=+/-1 modp, y=+/-1 modq. One AP modulo Ppq (or none). Four distinct neighbor forms x+-1,y+-1 avoid every prime <Y. Good small primes r do not divide Ppq or any nonzero difference of the forms; all omitted factors divide a polynomial-sized nonzero integer. The dimension-four upper sieve gives
    O(X (loglog X)^4/[Ppq log^4 X])
per phase/sign. Sum C phases cancels P. Chebyshev by partial summation gives sum_{Y<=p<=w}1/p=O_alpha(1). Hence the product-room contribution is O_alpha(X(loglog X)^4/log^4 X).

### 2.2 Top-product range
If pq>X^.9 then both p,q >> X^.4. Write x=pv+sigma, y=qu+tau, sigma,tau=+/-1. As in formation.md section 5,

    qu=p(v-1)+h, h=sigma+epsilon_p-tau-L.

h odd, 0<|h|<p. At r<Y the five exclusions q,u !=0 and qu !=h-p,h-p-2sigma,-2tau hold. Even a cofactor equal to 1 passes the roughness condition. The three product values are nonzero and distinct as integers for sufficiently large X, since L<=P=o(Y). Good r have exact forbidden count 5r-4.

For fixed p, dyadic q-band [Q0,2Q0] intersecting the top-product range, take rectangles of sides A~Q0 and B0'~X/Q0 for q,u. The modular hyperbola qu=h modp has N0=(p-1)AB0'/p^2~X/p main mass. The elementary Kloosterman estimate |K(a,b)|<<p^(.75) for nontrivial frequency is proved in formation.md section 5 (expansion of the square, orthogonality, Cauchy). On any AP of modulus m coprime to p, the nonzero normalized Fourier l1 is O(log p), and the zero coefficient is O(A/p+1) or O(B0'/p+1). Hence, for every residue pair modulo m, count equals N0/m^2+O(E), uniformly in rectangle translations, where

    E << p^(.75)(1+A/p+B0'/p) log^2 p + (A+B0')/p+1
      << N0 X^(-1/50) log^2 X.                                  (3)

Indeed A>>X^.4, B0'>>sqrt X, p=O(sqrt X), AB0'~X. This argument also permits very unequal p,q within the top-product range and long AP rectangles. The rounding term is from replacing AP zero counts by lengths/m. For q-band endpoints one may enlarge to the indicated rectangle and retain the original pin/roughness conditions as an upper bound.

Now fix the residue of q modulo P (coprime to P) in addition to the original a phase or x phase and signs. This determines L,h and y phase, hence u phase mod P via q inversion. Count on ONE residue pair modulo P, not on all possible low shifts. At small sieve moduli m coprime to Pp apply (3) at modulus Pm. The dimension-five upper sieve gives
    O(N0 (loglog X)^5/[P^2 log^5 X])
per pattern. At most O(P^2) patterns; initial phases count UNIT originals without a multiplier B0. Sum p and O(log X) q-bands, using the bounded harmonic sum over p. Contribution O(X(loglog X)^5/log^4 X), proving (2). No high-prime product-room restriction for (2).

### 2.3 Sieve parameters and uniform errors (used throughout)
Take z=X^kappa and good primes r<=z, r>=17, excluding specified bad factors (and fixed small primes if needed). For k distinct affine forms the root density is k/r; for the two-variable hyperbolas below it is k/r+O(r^-2). In both cases G(z)=sum_{squarefree d<=z} prod_{r|d}g(r)/(1-g(r)) >> log^k X/(loglog X)^k. Proof: restrict the Euler product to r<=z^c for sufficiently small fixed c; its subset distribution includes r independently with probability g(r); expected log d=O(c log z), so Markov retains a constant share with d<=z. Mertens and sum O(r^-2) errors give the unrestricted product ~log^k z. Removed primes divide a nonzero polynomial-sized integer; those <=log^2 X cost at most O((loglog X)^k) and larger ones negligible. Use the explicit Selberg diagonalization and weights |lambda_d|<=d of previous README section 4, valid since 1/(1-g(r))<=r for retained primes. On a progression the quadratic absolute error O(z^6) (k^omega(lcm)<=lcm); the main scale X/(Ppq)>=X^(.1-kappa) absorbs it. On hyperbola residues the error O(E z^8), since nu(lcm)<=lcm^2 and weight products <=z^2. From (3), P^2 z^8 X^(-1/50)<=X^(-.01), so the error is absorbed even after division by P^2 and by any fixed log power. All constants may depend on alpha and the fixed upper factor w/sqrt X. This uses actual integer upper sieves, not an independence assumption on the quadratic slab.

## 3. Fork census: two different high histories landing at the same root

Count unordered distinct high sources s,t in [0,X] with p=p(s)>q=p(t)>=Y, p<=w, and

    y=T_B(s-d(p))=T_B(t-d(q))>0,    p(y)>=Y.

Call the count F. This includes all actual mixed-scale short-base arrivals at a common stage root, even if the receiver already carries arbitrary heavy mass. For any single high label and y there is at most one source: both possible sources lie in [y+d(p),y+d(p)+D0], width <2d(p). Thus different arrivals have different labels. At y=0 a source with a base tail of size <=D0 must be a twin center s=p+1: if non-twin then s+1>=p^2, impossible since s<=p+1+D0. There are at most pi(w) such central sources; central pairs are NOT charged quadratically.

The key fork bound is

    F <<_alpha X [ beta2 (loglog X)^7/log^6 X
                    + (loglog X)^6/log^5 X ].                   (4)

The second summand handles an exact arithmetic resonance, not excluded by parity.

### 3.1 Product-room fork: six affine forms
For fixed p,q, the number of compatible phase pairs s,t modP is exactly sum_r b(r)^2=C beta2: the translation s->s-d(p) permutes the lattice phases, so each output phase r has b(r) inputs; same for q. For each pair, the two shifts delta_s=d(p)+L_s, delta_t=d(q)+L_t are fixed and y phase fixed. Pin s=y+delta_s=+/-1 modp and t=y+delta_t=+/-1 modq. In the product-room pq<=X^.9 use an AP modulo Ppq, and SIX forms s+-1,t+-1,y+-1, all rough below Y. These forms are distinct, since s,t,y distinct 6-multiples (if s=t, discard incompatible different minima). The upper sieve gives per phase/sign O(X (loglog X)^6/[Ppq log^6 X]). Sum compatible phases and harmonic sums => O(X beta2(loglog X)^6/log^6 X).

### 3.2 Top-product nonresonant fork: seven-dimensional hyperbola sieve
Write
    s=pv+sigma, t=qu+tau,
    j=sigma+epsilon_p-L_s, k=tau+epsilon_q-L_t,
    y=p(v-1)+j=q(u-1)+k, h=j-k.
Put b=u-1 (not the basin size b(r)). Then
    qb=p(v-1)+h.                                                (5)
h is EVEN, not necessarily nonzero. Both j,k=O(P) are even. First suppose h!=0; then |h|<p. At primes r<Y the following seven sets are forbidden in the (q,b) plane:

    q=0; b=-1;
    qb=h-p; qb=h-p-2sigma; qb=-k-1; qb=-k+1;
    q(b+1)=-2tau.                                               (6)

Reason: q prime, u=b+1 rough, v=(qb-h)/p+1 rough, s+sigma=pv+2sigma rough, y+-1 rough, t+tau=q(b+1)+2tau rough. For good r the four qb constants are nonzero distinct; as integers this follows from |j|,|k|,|h|=o(Y), p>=Y, and j,k even. Exclude primes dividing constants and differences, P,p and fixed small primes. Each axis has r points, each of the five hyperbolas r-1 points. Distinct sets intersect at most one point (the shifted hyperbola and qb=c give q=-2tau-c, then determine b or no point). Therefore

    nu(r)=7r+O(1), g(r)=7/r+O(r^-2).

No assumption of independence between the five curved conditions. Apply (3) to qb=h modp with sides q~Q0, b=O(X/Q0). For fixed p and q modP, choose compatible phases s,t, and signs. The shifts L_s,L_t and h fixed; b modP fixed via t=q(b+1)+tau. At most O(P^2 beta2) patterns, each count O(N0(loglog X)^7/[P^2 log^7 X]) by section 2.3. Sum patterns, p harmonic, and O(log X) q-bands. Contribution O(X beta2(loglog X)^7/log^6 X).

### 3.3 Exact resonance h=0
Now qb=p(v-1), p!=q, so
    b=p n, v-1=q n, y=pqn+j
with integer n>=1 (indeed even, but not needed). Both sources non-twin since y>0, so cofactors exceed 1. In the top-product case n<=O(X^.1). For fixed p,n, signs and q phase modP, both s=p(qn+1)+sigma and t=q(pn+1)+tau have determined phases, hence L_s,L_t,j,k fixed. Retain only j=k. Sieve the six affine forms in q:
    q, qn+1, p(qn+1)+2sigma, q(pn+1)+2tau,
    pnq+j-1, pnq+j+1.                                           (7)

All have distinct rational roots: constants other than q's zero are nonzero (j even). The v-root and s+sigma root differ by 2sigma/(pn); y+-1 roots are distinct and differ from those of v and s+sigma since |j|=o(p). The root of q(pn+1)+2tau cannot coincide with v or s+sigma for large p, by cross multiplication. Equality with a y root would require (j+-1-2tau)pn=-(j+-1), impossible since 0<|j+-1|=o(pn). Thus all bad root collisions or slope degeneracies divide a polynomial-sized nonzero product. The other cofactor pn+1 is not sieved; omitting it is safe for an upper bound.

q<=T=min(w,(X+O(P))/(pn)), and T>>X^.4 whenever the selected top-product range is nonempty. Six-form sieve on the residue q modP bounds count O(T(loglog X)^6/[P log^6 X]) per phase/sign; summing phases cancels P. Sum over p and n:
    sum_p sum_{n<=O(X^.1)} X/(pn) << X log X.
Contribution O(X(loglog X)^6/log^5 X), proving (4). Resonance is real: the finite audit finds p=199,q=73,s=58308,t=58182,y=58110,Ls=Lt=0,j=k=2,n=4. It cannot be silently discarded as in the odd h sequential case.

## 4. First mixed support and first-four component births

Call a component all-B-compatible if every inserted edge in its entire tree has label in B or >=Y. It can still contain arbitrarily many high labels. At the first time a component with >=2 distinct high labels is born from two components each with <=1 distinct high, if the new component is all-B-compatible, the insertion label p is high and at least one child has an earlier high q!=p (q<p). Choose such an edge.

- If it is in the moving child, follow its high source t to current root s. There can be no repeated q in that path with only base segments between (distance >=2d(q), base drift <=D0<d(q)). Thus t->s is a sequential pair.
- If it is in the receiver and the new shifted point z=s-d(p) reaches y using q, then the first high after p gives a sequential pair (base-only until that q).
- Otherwise the z->y path is base-only, and the chosen q source reaches y after q through base-only, giving a fork.

In the second case the receiver has <=1 distinct high, so any such q is the chosen distinct label. If a same-label p edge is present in either simple child, the above short-gap restriction prevents sequential p repeats; if two same-p sources with base-only tails reached one y they would coincide. For the witness choose q!=p in the child where it exists; if receiver has q!=p and z does not traverse it, fork. Central y=0 fork events are at most pi(w), by section 3. Each witness includes the new p source and can be charged at most once (p is the larger label, inserted once). Thus the number of all-B first mixed births is <= S+F+pi(w). Every all-B first-k birth, k>=2 (including first fourth distinct high spread across branches, not just a single path), contains an earlier or current first mixed birth in its genealogy. Such first-k birth cohorts are disjoint because support is monotone and components never split. Assign one contained first mixed birth; distinct cohorts have disjoint contained births. Hence

    # all-B first-k birth cohorts <= S+F+pi(w),   k>=2.           (8)

For a single path reaching a fourth distinct high before any omitted label, (2) already counts it in Q. Formula (8) is the additional component-union statement. No bound on a first-four component containing arbitrary omitted edges is claimed here.

## 5. Permanent marking of original tags, cap only the surviving simple cohort

The count bound (8) is not by itself a bound on mass. Use a second-moment base cutoff M (positive integer), and four marks, each a permanent mark on ORIGINAL tags, never on the entire component.

(i) At time zero mark any tag whose base basin b(T_B(a) modP)>M. At most N beta2/M+O(P) tags are marked, by (1) summed over full cells; a last incomplete cell costs <=P/6.

(ii) Mark tags at their second high event if their path until then contains no omitted label. At most |Q| tags, regardless of the component's mass. Equivalently premark the globally defined set Q.

(iii) At a positive current root y during high stages, a tag with B-compatible prefix and exactly one high must have come through an actual high source s whose subsequent repair is all B. Its first high was preceded by T_B on its original position, so among not initially marked tags this arrival cohort has size <=M. Root y satisfies p(y)>=Y (within a stage p(y)>=p). Remember the first such base-tail high arrival at y, and mark all unmarked one-high tags on any later such arrival at y. The prior source remains a geometric witness even if all its tags are marked. No two distinct arrivals have same p. Every secondary arrival has a unique fork pair with the first, so total new marks <= M F. Arrival at a root that will later move is handled the same way; after its outgoing edge is inserted that root is never a live root again. There is no reset of the mark or reuse of the same pair. It suffices to remember actual base-tail arrivals (even with no currently unmarked tags).

(iv) Mark one-high arrivals to 0; cost <=M pi(w). Zero never moves. Base-only unmarked tags there remain <=M.

For bookkeeping, when a tag first encounters an omitted label it leaves the B-compatible class permanently, whether or not it has other marks. Omitted tags are NOT treated as rare by these estimates. This distinction is essential.

Let Q_star be the union of the four arithmetic marks (do not include omitted-label marks). Then unconditionally

    |Q_star| <= N beta2/M + O(P) + |Q| + M F + M pi(w).           (9)

At every live root, the number of unmarked tags whose ACTUAL prefix is B-compatible is at most 2M: at most M have no high label, since they belong to one T_B basin (even before all base stages, their restricted future from the common root is identical); at most M have one high label, since only the first high arrival cohort can remain unmarked; no tag with two high events and B-compatible prefix is unmarked. At zero the analogous bound follows from (iv). This is NOT a cap on actual component masses. The component may be arbitrarily heavy and contain arbitrary mixed-scale or omitted histories. Proof is tag-by-tag, no deletions or artificial forest changes.

Useful concrete regime, for any fixed 0<e<3:
    beta2 <= log^(3-e) X,     M=floor(log^(3-e/2) X).
Equations (2),(4),(9) imply |Q_star|=o(N). More explicitly the normalized error is
    O(beta2/M + P/X + (loglog X)^5/log^4 X
      + M beta2(loglog X)^7/log^6 X
      + M(loglog X)^6/log^5 X + M w/X).
No maximum base basin bound B0 is assumed. beta2 is a deterministic full-period second moment; this hypothesis on beta2 is NOT proved for unrestricted bases or all actual low histories. For fixed finite B it eventually holds; for growing B it is a genuine conditional input, computable from restricted map. P may be a small power of X, not merely polylogarithmic.

Consequences:
(a) In disjoint all-B first-k birth cohorts, k>=2, every tag has B-compatible prefix. Count marked tags once globally, and at most 2M unmarked per cohort. By (8),
    total mass of all-B first-k births <= |Q_star|+2M(S+F+pi(w))=o(N)
in the regime above. This handles first-four even if the four labels occur on different branches, and arbitrary repeats and later motion. It does not include cohorts that have already encountered an omitted low edge.
(b) In ANY disjoint family of heavy cohorts with mass >=H (including actual first-heavy births with arbitrary histories, or all heavy components at one time), the number of B-compatible tags at the specified cohort times is <= |Q_star|+2MN/H. Thus for H=sqrt X log^4 X (or any H/M->infinity), this fraction tends to zero, no cap on total mass or restriction on other members. For a given family of disjoint first-exposure cohorts the same counting applies. This is a noncircular mixed-scale formation bound; secondary one-high cohorts on different branches are not confused with paths with two high labels.
(c) Globally, even if a marked tag is subsequently captured by a massive group or crosses arbitrarily many stages, its total actual distance is <=X, so all marked tags have lifetime current <=X|Q_star|=o(NX). No estimate multiplied by a later component size.

## 6. Long-repair amplification: two noncircular bounds and the precise residual

At a high macro p>=Y, s->z=s-d(p)->y=T_<p(z), let L=z-y. Fix ANY set W of original positive witness positions z. The formation paper's exact port bound is
    p | z(z-2)(z+2), and each z>0 is used at most
    C_alpha=3log(X+2)/log Y = O_alpha(1)
times across high stages (one s for each z,p). Also L<=z-T_w(z) by monotone cutoff-stage evolution of the original z tag. For every macro with z in W, consider only incoming tags whose prefix before s's edge is B-compatible; allow any other tags in its component and any receiver path. The unmarked portion is <=2M by section 5, and all marked portions throughout the process cost <=X|Q_star|. Thus their lower-repair current satisfies

    U_{B,W} <= X|Q_star| + 2M C_alpha sum_{z in W}(z-T_w(z))
            <= X|Q_star|+2M C_alpha X |W|.                       (10)

This is an actual weighted-current bound without an assumption of small total moving mass or small receiving mass. For W=Q (view original labels as positions), M |Q|=o(N) under the regime in section 5; hence even arbitrary later reuse of such exceptional witnesses by incoming B-compatible tags has current o(NX). For other rare witness sets the sufficient cardinality condition is |W|=o(N/M). Inequality (10) does not cover incoming tags that have already used omitted labels.

There is an even stronger no-amplification statement for a particular class, independent of beta2 or M. Suppose the lower repair from z has a high label, with all labels BEFORE its first high in B. Every incoming tag with B-compatible past either has already seen two high events before any omitted label, or will have seen two by the new p edge and that first high of the repair. In all cases it belongs to Q, since no omitted label occurs before the second high. Therefore the ENTIRE lifetime contribution of those tags, across all such macros, is <=X|Q|=o(NX). In particular this holds when the whole lower repair is B-compatible and L>D0, since a base-only repair cannot move >D0. This stronger statement needs neither a bound on source mass nor on how many times the old paths are reused.

This leaves a concrete omitted-label channel, not an unrestricted claim that all long paths are rare. For a high macro with L>D0, either its lower repair reaches a high through base-only first, or an omitted low label occurs before the first high (or without any high). For incoming B-compatible histories, the first type has just been paid by Q. In the second type, any tag already with a high sees its second at the new p edge and is in Q; the remaining previously base-only tags incur their first omitted label in this repair. The first omitted label may also arise during an initial low stage, long before high motion. Once an omitted label has occurred, future displacement of that tag is not bounded by (9) or (10).

For clarity, let O be the set of tags that encounter an omitted label before their second high (possibly with no second high). For a not in Q union O, the entire trajectory uses B with <=1 high, hence drift <=w+1+2D0. For O, split at its first omitted elementary edge (charge that edge to the remaining drift); preceding drift <=w+1+2D0. Thus
    D <= N(w+1+2D0) + X|Q| + sum_{a in O} remaining_drift_from_first_omitted(a).
All terms exact nonnegative or proven upper bounds. Under complete zero concentration, more strongly |O|>=N-|Q|-O(w+D0), since each other nonrare tag has a<=w+1+2D0. This is a necessary concentration of omitted-history tags, not a contradiction. No proof that this residual is small for a useful base or collection of bases; even a fixed small base omits many medium labels. Moving the threshold Y down without sufficient room for P, or assuming all actual low drift controlled by T_B, would invalidate the argument.

The previous critical sufficient target (U_K+E_{K,M_big})/(NX)<1/2 along an unbounded sequence is unchanged. Here M_big=sqrt X log^4 X is distinct from the auxiliary polylog M. The new results remove first high mixing and long receiver amplification for B-compatible ancestry, including mixed high scales and arbitrary contaminated receiver masses. They do not estimate the general omitted-channel mass/current. A possible next step is a multiscale first-omission ledger: choose consecutive base dictionaries with actual prefix-dependent support and bound the new medium label encounters without paying all past support products at once. A first-omission tag census is needed; counting internal positions alone would reintroduce circularity. No twin-prime proof or Lean kernel check.

## 7. Executed finite diagnostics

Run node first-complexity-audit.mjs. Actual V8 execution in this session, source/result exact remote readback at 40df4dfd49806b4f6b987cad74cb1b8f69292327. Source blob f3b469ff534d8812e7a3744668b215c50ab21454, results blob f68e277ed28ad379c0b2e2f6e1b685f261b0544b. Six controls; largest X=6000000,w=6929,N=1000001. Fixed finite bases {5}, {5,7}, {5,7,11}; Y=67..607, small finite caps M=3..10 (not the asymptotic P or beta2 parameter test). Exact complete base periods; largest P=2310,D0=60,B0=10,beta2=3.96103896. Independent elementary first-two path census and sequential/fork envelopes, positive-root/central separation, seven local exclusions, resonance identities, permanent tag mark partition, unmarked per-source cap, shifted-witness ports, and final mass histogram vs independent elementary reverse recurrence all passed. Same SPF labels used for both endpoint computations.

Example largest base, M=10: 962244 actual macro insertions, D=1279153332, |Q|=3585, S=1227, F=129 (6 resonant), initial large-basin marks0, actual second-high marks3515, secondary marks294, central369, omitted marks882802, remaining unmarked113021, max unmarked at high source17<=20. Marks in this execution are disjoint first-removal categories, including the separately recorded omitted removals; theoretical Q_star excludes omitted. Rare witness lower current294150, 72 ports, max port count3. M=5 control initial marks155846, max unmarked10<=10. Base {5,7}, Y251, X6M: F524 incl53 resonances, 5240 local exclusions. All 1296 local residue enumerations (960 good,336 degenerate), max |nu-7r|=14 on good. These are finite tests of identities/mark accounting and local density, not evidence for asymptotic beta2 or upper-sieve constants. The large omitted counts explicitly illustrate the unresolved channel rather than a global anti-concentration result.

Provenance: d5e9839e displacement README; 6ab84f2c formation.md sections 1,3,5,6; earlier direct modular hyperbola 14c6176473bd6b30599d06a02e49cc2679c227ae (elementary Kloosterman method). The present fork resonance, phase pair moment and actual tag marking are paper deductions in this checkpoint; no literature search or priority assertion.
