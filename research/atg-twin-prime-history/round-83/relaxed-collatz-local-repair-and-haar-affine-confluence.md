# R83: local deterministic repair of relaxed Collatz paths, and Haar-almost-sure affine confluence

Pure arithmetic dynamical-system paper, in response to the requested common-theory investigation. We use the positive relaxed reachability theorem supplied by the Price repository in R78 only for the conditional equivalence to the ordinary Collatz conjecture. The local repair, finite-residue obstruction, and probability theorem below do not use the conjecture or that relaxed theorem. The probability theorem is about Haar-distributed 2-adic initial values and finite arithmetic certificates, and implies a natural-density-one statement for positive integer pairs. It does **not** imply the conjecture for every positive integer.

## 1. Exact local criterion for transferring the relaxed proof

On positive integers define the usual deterministic Collatz map C and its accelerated version T by

    C(n)=n/2 if n is even, 3n+1 if n is odd;
    T(n)=n/2 if n is even, (3n+1)/2 if n is odd.

Write x~y for eventual intersection of their deterministic orbits. This equivalence relation is the same for C and T: T groups an odd step of C with its following guaranteed even halving, and all intermediate C values omitted by T have an included successor. Transitivity follows by advancing the two occurrences of the shared middle orbit to a common time.

The accessible Price repository (paper.tex, Theorem 1.1; lean/RelaxedCollatz.lean, reach_coprime and relaxed_collatz) proves reachability to 1 under the moves U(n)=3n+1 at either parity and D(n)=n/2 at even inputs. As recorded in R78, we take this as the stated external relaxed positive-integer theorem, not as a new independent replay of that repository. The only extra moves relative to C are U(2m)=6m+1. Its ordinary alternative is C(2m)=m.

**Exact reduction.** Under that relaxed theorem, the classical Collatz conjecture is equivalent to

    for every positive integer m,    m~6m+1.                (1)

Necessity is immediate if both ordinary orbits reach 1. Conversely if (1) holds, each relaxed edge stays within an ordinary eventual-orbit-equivalence class: ordinary edges trivially do; the extra edge from 2m uses 2m~m~6m+1. By induction along any finite relaxed path to 1, the initial n is ~1. Since the ordinary orbit of 1 is the 1,4,2 cycle, joining that orbit implies that n eventually reaches 1. This is a genuine local-to-global repair criterion. It is not the assertion that the relaxed system is confluent in its own relation, which already follows from reaching 1 and says nothing about confluence in C.

The accompanying RelaxedLocalRepair.lean proves the conditional equivalence with an explicitly defined relaxed reach relation and deterministic C; it does not assume the unverified Collatz conjecture or import the external relaxed proof. It also checks the arithmetic block identities of Section 3 and a concrete affine repair below.

## 2. Finite identity certificates and a real obstruction to a universal bounded menu

For either parity word of length s in T, on its valid residue cylinder the actual affine map is

    T^s(x)=(3^a x+S)/2^s,

where a is the number of odd steps and S the usual nonnegative affine word constant. Intermediate legality is exactly the fixed parity word. Each of the 2^s words occurs on one residue class modulo 2^s, by successive inversion through the branches with odd multiplier 1 or 3. Equivalently, integrality of this affine word at its final directed endpoint implies that all its earlier halvings had the required parity: a positive power of 2 in the intermediate denominator cannot disappear under multiplication by an odd integer and the next division by 2. This assertion applies to a fixed T word with its prescribed odd-addition and halving at each step, not to legal primality transitions.

A **finite affine joining certificate** for m and 6m+1 is a pair of valid words of lengths s,t whose affine function values agree identically on their common residue cylinder. Comparing slopes forces

    3^a/2^s = 6*3^(a')/2^t,
    hence t=s+1 and a=a'+1.                               (2)

Ordinary pairs which meet only at an isolated rational solution of unequal affine word functions are not asserted to carry such a certificate; a certificate is stronger than ordinary eventual intersection.

For example all positive m=64k+46 have the actual accelerated parity words EOOOEE and OEEEEEO of lengths 6 and 7, respectively. Direct evaluation gives

    T^6(m)=T^7(6m+1)=(27m+38)/64=27k+20.                 (3)

Thus a fixed nontrivial residue class is genuinely repaired (the ordinary join follows as well). This identity is Lean-checked.

There is nevertheless a sharp obstruction to replacing (1) by a finite bounded covering of local repair words. The accelerated integer map extends to negative integers, with two disjoint cycles

    -1 -> -1,        -5 -> -7 -> -10 -> -5.

If m congruent to -1 mod 2^R, then m and 6m+1 have the same first R respective parity steps as -1 and -5. This holds because the first R parity bits are determined by the residue modulo 2^R. For every s,t<=R the difference of the corresponding affine values, at m=-1, is nonzero of magnitude at most 9. Its slope is either zero, or a nonzero dyadic rational of denominator dividing 2^R and absolute magnitude at least 2^(-R) (the second slope includes the factor 6). Consequently these two actual positive orbits cannot meet at any such s,t whenever

    m congruent to -1 mod 2^R,    m+1 > 10*2^R.           (4)

For zero slope the difference is the nonzero negative-cycle value; for nonzero slope its magnitude times m+1 strictly exceeds that value. This excludes even isolated equalities on that positive tail, not just affine identities. In particular for fixed 0<epsilon<1 and R=floor((1-epsilon)log_2 X), all sufficiently large m in the progression in (X,2X] satisfy (4); their number is comparable to X^epsilon. Every fixed finite menu of bounded repair words therefore misses infinitely many true positive inputs. The obstruction does not disprove eventual repair, which allows longer words.

## 3. The integer-offset repair blocks

The key elementary positive result is a finite local repair for any two affine trajectories that already have *equal slopes*. Suppose their current relation is y=x+c with c an integer. A finite parity choice for x can force true affine joining. For c>0 the following elementary legal blocks reduce the positive offset, with both trajectories keeping equal slopes at the end:

* If c is even, prescribe x even, so both take E and c becomes c/2.
* If c=3 mod 4, prescribe x=2 mod 4. The two words EO and OE act on x and y. Their offsets become (3c-1)/4, positive and strictly smaller.
* If c=1 mod 4 and c>=5, prescribe x=1 mod 4. The words OE and EO give (3c+1)/4, positive and strictly smaller.
* If c=1, prescribe x=4 mod 8. The words EEO and OEE give exactly the same value: T^3(8u+4)=T^3(8u+5)=3u+2.
* c=0 is already joined. Negative c is handled by interchanging x,y, equivalently by prescribing one reduced residue class for x with the same fixed number of bits.

For example for the c=3 mod 4 case, T^2(x)=(3x+2)/4, T^2(y)=(3y+1)/4, giving the stated difference; the other case interchanges their constants. These identities, including the base block, are proved in RelaxedLocalRepair.lean for all positive arithmetic parameters. The general decrease is by at least a fixed multiplicative factor for c>=2 at the end of its one- or two-step block (at most 4/5 in the slower odd case). Hence the total prescribed word length is O(log(2+|c|)). Each prescription is a valid parity cylinder for the new x, and its inverse through the earlier prefix is again a nonempty cylinder. At any Haar-uniform state x the success probability of the specified finite repair is at least

    C (2+|c|)^(-C')                                       (5),

with absolute positive constants. This is existential in the choice of parity extension: it does not assert that the actual future of a fixed x follows the desired blocks.

## 4. Paired parity dynamics and quantitative slope alignment

Let x_0 have Haar probability on Z_2 (the normalized measure giving each class modulo 2^n mass 2^(-n)). For our original pair take y_0=T(6x_0+1)=9x_0+2. Thus their synchronous trajectories T^j(x_0),T^j(y_0) differ by an affine relation

    y=3^d x+r,     d in Z,    r in Z[1/3],

initially d=2,r=2. At later times d,r are determined by the current finite parity prefix and represent genuine arithmetic affine functions on its whole cylinder. Whenever d=0, the offset r is an ordinary integer: that cylinder contains positive integer representatives, and y-x at any such representative is that fixed offset. The state (d,r)=(0,0) gives an affine certificate for the original pair. Its two original lengths differ by one, as in (2).

The parity bits eps_j of x under T are independent fair bits. A short elementary proof is that fixing the first n bits is exactly fixing a residue class modulo 2^n, and T^n maps that class onto all of Z_2 by an affine bijection with odd multiplier after rescaling. Thus the state x at any fixed finite prefix, and at any finite stopping time in these bits, is again Haar conditionally on the prefix. This is an actual counting statement about residue cylinders; no independence is proposed for distinct ordinary Collatz orbits.

At a current paired state let eps,eta be the parities of x,y. Since 3^d is odd in Z_2,

    eta=eps+r mod 2,      d_new=d+eta-eps.

If r is even the parities agree and d stays. If r is odd the next mismatch changes d by +1 or -1 with equal probabilities, conditionally on every preceding prefix.

For d!=0, the probability that the next ell parities agree in both trajectories is at most

    2^(-max(0,ell-v_2(3^d-1))).                            (6)

Indeed equality of the length-ell parity words is equivalent to x=y modulo 2^ell, and this is the linear congruence (3^d-1)x+r=0 modulo 2^ell on a Haar x. The bound follows from the number of solutions of that congruence. The ordinary valuation formula for powers of 3 gives v_2(3^d-1)=1 for odd d, and 2+v_2(|d|) for even nonzero d, including negative d by multiplication by an odd unit. This can also be proved directly by using v_2(3^2-1)=3 and successive squaring. In particular every waiting time for a mismatch while d!=0 is almost surely finite, with an exponential tail beyond O(log(2+|d|)).

The mismatch-embedded d-process until it hits zero is therefore exactly a fair simple symmetric random walk, not an independent approximation. Starting from d=2 it hits zero almost surely. More quantitatively, over N synchronous steps the probability of not reaching zero is O(sqrt(log N/N)). To see this, take k=floor(N/(C log N)) with a sufficiently large constant and apply (6) at each of the first k possible mismatches, before hitting zero. All such |d|<=2+k. With probability 1-O(N^-2) none of those waits exceeds C log N, by the geometric bound and the finite union. For the mismatch random walk starting at 2, the probability of not hitting zero by k changes is O(k^-1/2), by the reflection principle or the usual binomial hitting-time formula. This proves the claimed original step-time bound.

Slope equality alone is not enough: the integer offset c at this hit need not vanish. The following recurrent-return theorem addresses this genuinely distinct remaining state.

## 5. Haar-almost-sure affine confluence: return drift of the integer offset

We prove the stronger assertion

    for Haar-almost every x_0, there is a finite affine joining
    certificate for x_0 and 6x_0+1.                         (7)

This is an actual paired-state probability theorem, not an assertion about only the relaxed orbits. The proof works with a Markov chain observed whenever d=0, using Section 3 to absorb its bounded states. We give all drift estimates because a casual assumption of stationarity of this chain would not suffice.

Start a state at d=0, so y=x+c with c an integer and x Haar. If c=0 set it absorbing. If c is nonzero even, the next synchronous step is still at d=0; the new offset is c/2 or 3c/2 with equal probabilities. If c is odd, the next step is a mismatch and d leaves zero. Let tau be the time until the **first return** to zero after this departure. It is almost surely finite because the embedded mismatch walk, starting at +1 or -1, returns to zero a.s., and all its intervening nonzero-state waits are finite by (6). Observe the new offset at the return. Inductively this defines a time-homogeneous Markov chain C_j on the integers: conditional on any finite parity prefix history, the next x state is Haar, and the return instant is a stopping time in those bits. The next-state distribution thus depends on c alone. This is true even if c was selected from an arbitrary earlier prefix.

### 5a. Uniform bounds for one odd-offset excursion

For odd c, the excursion time tau has bounds uniform in c:

    c0 /sqrt(N) <= P_c(tau>N) <= C0 sqrt(log(2+N)/N)        (8)

for sufficiently large N, with harmless absolute changes to constants at small N. The lower is the first-return tail of the fair mismatch walk starting at +/-1; elapsed synchronous time is at least the number of such changes. The upper is exactly the preceding waiting-time argument: before the first k changes |d|<=k+1; take k of order N/log N, use (6) and a union bound for excessive waits, and use the upper first-return tail O(k^(-1/2)). No information on the size of the simultaneous offset r is used in (6), which is why this bound is uniform in the starting odd c. The random walk first-return bounds on either sign follow, for example, by reflection from P_1(first zero>2k) comparable to the central binomial probability of a walk of 2k steps.

For the two parity sequences starting at x and y=x+c, write the actual affine expressions for their full iterates through any n synchronous steps:

    x_n=A_n x+B_n,     y_n=A'_n (x+c)+B'_n,
    A_n=product_{j<n} (3^eps_j/2),
    B_(n+1)=(3^eps_n/2)B_n+eps_n/2,  B_0=0,

and the analogous primed expressions for the y sequence. The offset B_n is nonnegative as an ordinary real affine constant, though the initial x is being considered 2-adically. Since x and x+c are each Haar, both parity sequences are marginally independent fair bits in time. We do not assert cross-independence of the two sequences or independence at tau.

At a return d=0 the odd counts of the two trajectories since the start agree, hence A'_tau=A_tau. The new integer offset is exactly

    c_new=A_tau c+B'_tau-B_tau.                              (9)

There are three relevant uniform estimates.

(i) A_n is a nonnegative mean-one martingale for the x parity filtration, since E(3^eps/2)=1. Doob's maximal inequality (or bounded stopping at the first crossing, followed by a limit) gives P(sup_n A_n>v)<=1/v for v>=1. Hence E log^+ A_tau<=1 for every excursion, without any assumption about its length.

(ii) For any fixed 0<p<1, strict concavity gives E(3^eps/2)^p<1. Using (u+v)^p<=u^p+v^p in the recursion for B_n and independence of the fresh parity bit yields sup_n E B_n^p<infinity. The same holds for B'_n under the marginal Haar law of y. Let J_tau=1+B_tau+B'_tau. Apply (8) and a union bound up to N=floor(R^(p/2)):

    P(J_tau>R)
      <= P(tau>N)+sum_{n<=N}(P(B_n>(R-1)/2)+P(B'_n>(R-1)/2))
      << R^(-p/4) sqrt(log(2+R))+R^(-p/2).

Thus E log J_tau is bounded by a fixed finite constant, uniformly in odd c. This estimate specifically justifies using affine intercepts at the random return, where fixed-time moment bounds alone would not suffice.

(iii) For the x parity walk the log increments log(3^eps/2) are iid bounded, with strictly negative mean -d0=(log 3)/2-log 2. The usual exponential Chernoff estimate gives P(log A_n> -d0 n/2)<=exp(-c1 n). For large M choose N=ceil(4M/d0), so if tau>=N and log A_tau>-2M, at some n>=N the above large-deviation event occurs. Its union probability is O(exp(-c1 N)). By the lower in (8),

    P(A_tau<=exp(-2M)) >= c2 /sqrt(M)                       (10)

for all sufficiently large fixed M, uniformly in the odd offset c. No conditional independence at the excursion return has been used. In particular rare long returns yield a very large contraction with probability at least of order M^(-1/2).

### 5b. A negative uniform return drift outside bounded integer offsets

Let V(c)=log(1+|c|). At a nonzero even c the exact one-step drift is

    E[V(C_(j+1))-V(c) | c]
      = (1/2) log [ (1+|c|/2)(1+3|c|/2)/(1+|c|)^2 ]
      = (1/2) log [1-(|c|/(1+|c|))^2/4].

This is at most a fixed negative constant for every such c.

At odd c use (9), which gives the deterministic upper

    V(c_new)-V(c)
             <= log(A_tau + J_tau/(1+|c|)).                (11)

The positive part of this right side has expectation bounded by a constant C*, independently of c, since it is at most log 2 + log^+ A_tau + log J_tau, using (i),(ii). Choose a sufficiently large fixed M for which M*(c2/(2 sqrt M)) exceeds C*+1. Then choose C0 so large that whenever |c|>=C0 the uniform polynomial tail of J_tau gives

    P(J_tau/(1+|c|)>exp(-2M)) <= c2/(2 sqrt M).

Together with (10), on a probability at least c2/(2 sqrt M) both terms inside the log in (11) are at most exp(-2M). The drift upper there is log 2-2M<=-M. Therefore the total expected increment is at most C* - M*c2/(2 sqrt M) < -1. All expectations exist: the negative part of V(c_new)-V(c) is bounded by the fixed number V(c), and the positive part by the bound just established.

Combining the parity cases, there is a finite set F={c:|c|<=C0}, containing zero, and an absolute delta>0 such that the return chain has

    E[V(C_(j+1))-V(C_j) | C_j=c] <= -delta       for c outside F.
                                                                    (12)

For clarity the recurrence consequence is elementary. Stop this nonnegative process at its first entry sigma into F and telescope (12) for any finite number of embedded steps; the expectations are finite by the positive-part estimate. It gives delta sum_{j<n}P(sigma>j)<=V(c). Let n increase, obtaining P(sigma<infinity)=1 from every starting integer c outside F (indeed E sigma<=V(c)/delta).

### 5c. Absorption, not only recurrence of the bounded set

At each state c in the finite set F, Section 3 supplies a finite prescribed repair word. Let R be a fixed maximum of their synchronous step lengths. The probability to follow such a word given the current state and actual earlier prefix is at least 2^(-R), since x's fresh parity bits are independent fair bits. Following it absorbs at zero by at most R **embedded** transitions as well: each embedded transition consumes at least one synchronous step, and a completed repair is itself a d=0 state. The chain thereafter remains absorbed. In case this trial fails, the state after R embedded transitions is a finite integer, and by (12) it returns to F a.s. unless already absorbed. Repeat using the strong Markov property of the return chain. The chance all first n trials fail is at most (1-2^(-R))^n. Hence absorption at c=0 occurs almost surely from every integer c.

For the original relation d=2,r=2, Section 4 reaches its first d=0 in finite time almost surely. The offset there is an integer and the conditional x state is Haar. The result on the return chain proves subsequent absorption almost surely. At a finite absorption instant the affine identity is valid on the whole finite parity cylinder of the initial x_0, so it is an actual finite certificate. This proves (7).

## 5d. Quantitative finite-time repair and an integer density error

The same return argument gives a quantitative result, rather than merely eventual almost-sure absorption. All constants in the following bounds are absolute for the original pair.

First observe that the number of embedded transitions to absorption has finite mean from each integer offset c, bounded by O(1+V(c)). Indeed (12) already gives expected entry time to F at most V(c)/delta. At any state in F, try the fixed maximum R embedded transitions of Section 5c (stop if absorbed). The positive drift part in (11), and the even-case exact formula, imply E V(C_R)<=max_F V+R C_* with one finite constant. Conditional failure followed by re-entry to F therefore has expected extra duration, *averaged with its failure probability*, at most E[V(C_R)1_failure]/delta, uniformly bounded. Each trial plus its possible re-entry has uniformly bounded expected number of embedded steps and conditional success probability at least 2^(-R). Summing the conditional expected costs against the geometrically bounded survival probabilities gives a common finite expected number of steps from F. Together with the expected first entry this proves the stated O(1+V(c)) bound. This uses no bound on the mean duration in synchronous time of one excursion, which can in fact be infinite.

At the original first slope alignment time tau_0 from Section 4 the synchronized initial y is 9x+2. Since its original slope is 9 times the other one, equality of slopes at that return gives the actual integer offset

    c_0 = (2/9) A_(tau_0) + B'_(tau_0)-B_(tau_0),

with the same marginal affine intercept definitions (the primed initial value here is 9x+2, also Haar). The bound P(tau_0>N)<<sqrt(log N/N), proved in Section 4, and exactly the stopped-intercept estimate in Section 5a(ii), give E V(c_0)=O(1), using also E log^+ sup A_n<=1. Thus the expected number of embedded transitions from the original first alignment until absorption is absolutely bounded.

Each nonabsorbed embedded transition lasts either one synchronous step (even offset) or an excursion with the uniform upper tail in (8). Its conditional truncated expected duration at N is consequently O(sqrt(N log(2+N))), by summing that tail up to N. If J is the random number of embedded transitions until absorption, apply this conditional bound only at the start of each existing transition (the event J>j is decided at that start). Tonelli's theorem and E J=O(1) give

    E sum_{j<J} min(duration_j,N) << sqrt(N log(2+N)).

If the untruncated cumulative duration of these transitions exceeds N/2, then their truncated sum at N also exceeds N/2. Markov's inequality, together with the tail of the original first alignment, therefore proves

    Haar{no affine merging certificate by N synchronous steps}
           << sqrt(log(2+N)/N).                            (15)

Here the original second orbit uses one extra initial T step. The estimate is in actual deterministic step time, not merely the number of parity disagreements.

The certificate event by N is a union of classes modulo 2^N of the original m, since its first N bits fix the whole simultaneous word for x=m and y=9m+2. Every such class either has the specified affine identity by then or lacks it throughout the class (isolated non-affine solutions are not being counted as certificates). For integer m in [1,X], the counting discrepancy of any such union from its Haar proportion is at most 2^N/X after normalization. Take N=floor((log_2 X)/2). It follows that

    #{1<=m<=X: lacking a finite affine certificate by this cutoff}
              << X sqrt(loglog X/log X).                   (16)

In particular the same rigorous upper holds for the positive integers which never have an affine certificate or whose two ordinary orbits genuinely fail to meet. The latter may still include exceptional individual positive integers. Neither (15) nor (16) asserts a uniform bound on the repair time of every residue class: the long positive progression in (4) continues to give a pointwise obstruction.

## 6. Precise interpretation on positive integers and the common-theory limit

Let U be the union of all finite parity cylinders carrying one of the genuine affine joining certificates of (7). It is an open subset of Z_2 of Haar measure one, hence dense. For any fixed epsilon>0, a finite union of such cylinders already has Haar mass at least 1-epsilon: take the event that absorption has happened by a sufficiently long fixed time. It is a finite union of residue classes modulo a fixed power of 2 and has exactly that natural density on the positive integers. Every integer in it has the corresponding finite deterministic joining certificate. Therefore

    #{1<=m<=X: m and 6m+1 have a finite affine certificate}/X -> 1.
                                                                    (13)

The same statement follows for actual eventual orbit intersection, which includes these certificates; (16) also supplies its quantitative density error. This proves a genuine density-one local repair theorem, with a constructive arithmetic mechanism in the equal-slope state and a recurrent-return entropy/contraction mechanism in the coupled state. It is separate from any claim that almost all original Collatz orbits reach 1.

There is still no implication that all positive integers lie in U. Its complement is closed, Haar-null and nowhere dense, but can contain individual integers; in fact the negative -1 is in the complement by the two disjoint negative cycles, and (4) shows that local repair lengths cannot be uniformly bounded even on positive inputs. Ordinary compactness or density does not replace the remaining exceptional-positive-integer problem. This is exactly why (13), together with the Price relaxed theorem and (1), does not yet solve Collatz: a particular relaxed path may require extra moves at exceptional bases.

Here is a general noncircular routing criterion describing what a proof of that last transfer would need. Let f be any deterministic orbit map with a target eventual-orbit class, and R a relaxed edge relation. Call a relaxed edge repaired if its endpoints have a genuine finite f-join certificate. For each starting state x suppose one actually constructs a probability law on finite relaxed paths from x to the target. If the expected number of unrepaired edges on that path is less than one, then with positive probability all edges are repaired; transitivity gives x in the target f-class. A quantitative sufficient version uses an a priori bound on each edge's failure probability under a reference law and a proven relative likelihood or entropy bound for the actual path's step marginal (as in R79). Summing these **actual path** conditional bounds below one suffices, with no independence of steps needed. For the present Collatz problem (7) bounds the failure of fixed repair lengths on ordinary residue populations, and (13) gives density-one successful bases. What is missing is a genuine relaxed routing law from each fixed positive starting x to 1 that avoids the possible exceptional bases or quantitatively spreads every used extra move relative to a reference law. The external finite strip reachability proof only certifies the existence of a relaxed path, not this spreading condition. An infinitely sparse exceptional set can still contain the forced edges from a particular input.

The analogous prime-genealogy point is a necessary distinction about what constitutes a repaired edge. In a deterministic orbit map, two outgoing deterministic paths from one state must coincide modulo time and eventual equivalence is transitive. In the actual ATG branching tree a genuine common parent need not identify the terminal profiles of separate children. For example the actual prime 277 has D(277)=275=5^2*11. The children 5 and 11 are lower endpoints of distinct genuine twin pairs. They have a common actual parent, but their directed stopped trees have distinct terminal profiles. One may prove local confluence instead for the actual rewrite of a **whole multiplicative multiset**, orienting both members of each terminal pair to its chosen canonical endpoint and expanding a nonterminal into all its children. The strictly decreasing nonterminal labels yield well-founded termination (or direct recursive construction), and expansions of distinct occurrences commute. Its unique full terminal multiset is preserved; removing sibling factors is not such a rewrite. Thus a rooted branch route or high-probability individual lineage cannot supply the required full-forest confluence or a new independent terminal color. This is the same requirement to retain the full state (and its actual repair certificate), not just a projection of its dynamics.

No new twin-prime endpoint, and no proof of the ordinary Collatz conjecture for all positive integers, follows here. The new result (7),(13) is specifically almost-sure affine confluence of the additional local move's two deterministic alternatives, with an explicit finite repair mechanism and a rigorous treatment of the rare exceptional regime.

## 7. Lean verification scope

The companion RelaxedLocalRepair.lean was replayed using Lean 4.33.1 (819816b2e0a3, release), with -DwarningAsError=true, exit code 0. The printed axiom sets for local_repair_iff_classical, affine_repair_46, translation_even, translation_mod3, translation_mod1, and translation_one were [propext, Quot.sound], with no sorryAx. Its SHA256 is 65d6636995308491f62059cab21181207296b002912d15f79ec0e9b58082873b. These checks certify the conditional classical equivalence, congruence-family identity and elementary natural-number arithmetic repair blocks. The Haar recurrence/drift theorem and negative-cycle quantitative obstruction are the paper arguments above; they are not part of that Lean verification.
