# R87: the ordinary orbit relation on a conull affine group action, and sharp finite repair entropy

Pure arithmetic dynamics continuation of the independently audited R83, R85 and R86. We prove a pointwise-anywhere-on-a-conull-invariant-set identification with a countable partial affine action; sharp repair-time and parity disagreement estimates for genuine deterministic arithmetic charts; an exact prefix entropy statement; and an elementary one-cylinder reduction and obstruction for the surviving positive-integer question. The probability results are on Haar cylinders and actual interval or prime input laws where explicitly transferred. They do not assert convergence of every positive integer or infinitely many twin primes.

Write T for the accelerated ordinary map x/2 on even x and (3x+1)/2 on odd x, on Z_2 or the positive integers. Its orbit equivalence relation R_T is eventual intersection, with possibly unequal times. Let Q(x) be its parity digit sequence. As verified by the actual affine word formula, Q is a Haar-preserving bijection onto {0,1}^N with the one-sided Bernoulli probability, with each length-N cylinder exactly one class modulo 2^N, and Q(Tx) the left shift. In particular two actual T iterates agree precisely when their remaining parity sequences agree, with their correct time offset. Our quantitative input is the actual arithmetic paired-state repair proof of R83 and the log-free holding-time lemma/Foster return-chain estimate of R85, not a stochastic approximation of a deterministic rooted orbit.

## 1. The exact affine orbit description on a conull invariant domain

Let

    G={g(x)=2^a 3^b x+r : a,b in Z, r in Z[1/6]}

act partially on Z_2, restricting each map to the clopen admissible domain where its value belongs to Z_2. These maps form a group on Q_2 and an invertible partial action on Z_2. Each partial map is nonsingular for Haar measure (its linear multiplier scales Haar measure by the fixed dyadic absolute value, on its admitted domain). Write R_G for the corresponding partial-orbit equivalence relation.

For every x,y in Z_2 one has R_T subset R_G: if T^s(x)=T^t(y), solving the two actual finite affine word equations expresses y=g(x) with multiplier 2^(t-s)3^(a_s-a'_t) and translation in Z[1/6]. The converse need not hold pointwise. But for each separately fixed g, R86 proves that on its domain the exceptional set of x for which (x,g(x)) is not in R_T is Haar-null. It is important that this classification holds for every admissible affine chart, with its actual domain, including charts whose rational offsets require finite clearing steps.

Let B be the union of these exceptional sets over the countable G, and saturate by all its partial maps. The saturation is still Haar-null, by countability and nonsingularity. Its complement X_* is a **G-invariant conull set** on which the exact equality of equivalence relations holds:

    R_T restricted to X_*  =  R_G restricted to X_* .       (1)

It is therefore also invariant under the actual forward and backward T edges. This is stronger than merely saying that each fixed affine comparison separately works almost surely: the single set works simultaneously for every point and all its actual compatible affine images.

There is a refined unit-slope subgroup

    G_0={g(x)=3^b x+r : b in Z, r in Z[1/3]}.

It acts globally on Z_2 by Haar-preserving affine bijections. On X_* its orbit relation is exactly the *synchronous* eventual relation, meaning T^n(x)=T^n(y) at one common time n. In one direction the same affine formula solves this equality with slope a power of 3 and rational translation with denominator a power of 3. In the other direction the R83/R85 odd-slope chart proof, including R86's finite odd-step denominator clearing when necessary, gives a synchronous affine merge. If needed saturate the additional countable null family of any exceptional synchronous cases as before.

For Haar-generic x there is no nonidentity affine relation fixing it: each g!=identity has at most one fixed point, or none. Remove the saturation of these countably many points as well. Also remove the eventually periodic parity sequences, a countable set (the one-sided shift has only countably many such sequences) and their G-saturation. Then affine g relating any two points of the same orbit is unique, and the time-offset cocycle is intrinsic. More precisely if g(y relation to x) has multiplier 2^a3^b, any eventual join T^s(x)=T^t(g(x)) must have

    t-s=a.                                                  (2)

Indeed its affine equation must be an identity on the generic orbit; otherwise solving it gives a fixed point for the quotient of its affine chart and g, contrary to freeness. Comparing slopes gives (2) directly. Equivalently, once the parity tails agree, this offset is independent of the chosen joining times, since otherwise the common tail would be periodic. Composition adds the integer offsets, as it adds the multiplier exponent a. The kernel of this cocycle is precisely synchronous equivalence on this generic invariant domain. This identifies the actual time-offset vs same-time structure of the orbit relation, not merely its number of components.

There is no conclusion that the whole positive-integer G-orbit lies in X_*. Indeed all positive integers lie in one G-orbit by ordinary integer translations. Equality (1) on that particular orbit would imply that every two positive integers have joining ordinary trajectories, hence all join 1. Conversely the classical Collatz conjecture gives equality on the positive integer domain. The positive integers are countable and that orbit is nonsingular-Haar-null; one is free to exclude its entire saturation when forming a conull set. A conull invariant equality of relations does not imply its correctness on this exceptional orbit. This is an exact statement of the remaining logical gap.

## 2. Sharp, heavy-tailed repair time for a compatible nonidentity chart

Fix any nonidentity compatible unit-slope chart y=3^D x+R, R in Z[1/3], x Haar. Define tau as the first synchronous time when the two actual affine word functions agree identically (the d,r relation is 0,0). This is a finite parity-prefix stopping time. By the R86 classification and R85 log-free bound, including finite denominator clearing if necessary, tau is finite almost surely and satisfies the upper P(tau>N)<<_{D,R} N^(-1/2). We now prove the **sharp lower of the same order**, so that

    P(tau>N) comparable_{D,R} N^(-1/2)                    (3)

for sufficiently large N. This statement concerns the actual affine-certificate time, not a simulated Collatz stopping time to the known 1-cycle.

If D!=0, absorption requires the paired slope exponent first to reach zero. The mismatch-embedded exponent walk is exactly the simple symmetric walk of R85 until that first hit. Its number J of changes before zero has survival tail comparable_D to N^(-1/2). Since every mismatch requires at least one synchronous step, tau>=J gives the lower in (3). This lower does not require independence of physical holding times. If D=0 and R!=0, the length of the initial shared parity prefix is exactly v_2(R): equality of the first ell words is equivalent to x=y mod 2^ell. During that shared prefix the two affine functions cannot become identical since their nonzero difference is multiplied by a nonzero affine slope. The next step is a true mismatch, leaving D=+1 or -1, and the same fair-walk lower applies conditionally on that prefix. This proves (3). In particular for every such chart,

    E tau^p < infinity exactly for 0<p<1/2,               (4)

and E tau is infinite. Here finiteness at small p and divergence at/above the threshold follow from the ordinary tail formula for nonnegative integer moments. For full compatible nonunit charts, the fixed initial time desynchronization of R86 reduces to this result if the normalized unit chart is nonidentity. If that chart is already the identity, bounded immediate desynchronized repair is possible and no heavy tail is asserted.

Let M be the number of actual disagreements of the paired parity bits before absorption. It is also finite almost surely. Since M<=tau, (3) gives its upper tail. The same initial nonzero-slope excursion supplies at least its J genuine mismatches before alignment, giving

    P(M>k) comparable_{D,R} k^(-1/2)                       (5)

for large k, and the same moment threshold. In particular exact repair uses a finite certificate for almost every Haar input but its expected disagreement count is infinite. This is a genuine null-recurrent mismatch effect, despite the bounded-state recurrence of the integer offset observed at its slope returns.

A corresponding operator consequence is elementary. On the countable nonabsorbed compatible affine relation states let K be the substochastic transition kernel of the paired state, killed at (0,0); each parity bit has its genuine conditional Haar probability. For any fixed nonabsorbed initial state s of this type,

    (K^N 1)(s) comparable_s N^(-1/2),
    sum_{N>=0}(K^N 1)(s)=infinity.

As an operator on bounded functions ||K^N||<=1, and the fixed-row lower implies spectral radius 1. In particular there can be no finite nonnegative potential V on these states obeying a uniform one-step expected additive drift E[V(s_next)-V(s)|s] <= -delta with fixed delta>0 at every nonabsorbed state (set V=0 after absorption): stopping and telescoping would give finite mean tau from that state. This does not contradict the valid Foster drift at the **embedded integer-offset return clock** of R83. Its return durations, not the embedded count, are responsible for the divergence.

## 3. Finite digit mismatch and exact prefix-record entropy

For N>=1 let H_N(x,y) be the number of parity disagreements among the first N simultaneous iterates of a fixed nonidentity compatible unit chart. The upper bound from (3) is

    E H_N <= sum_{j<N} P(tau>j) = O(sqrt N).

We claim the matching lower

    E H_N comparable_{D,R} sqrt N.                        (6)

At entry to any nonzero-slope excursion, start s=|D|>0. The R85 proof of the log-free alignment bound gives not just the tail: the expected *actual synchronous time* elapsed during the first J wedge k mismatch waits is at most C(s+1)sqrt k whenever k>=s^2. This was obtained by summing conditional holding costs along the killed simple walk. On the event J>=k and this elapsed time is at most N, at least k genuine parity disagreements have occurred by N. Therefore, for k sufficiently large,

    P(H_N>=k) >= c_s/sqrt k - C_s sqrt k/N.

For k<=delta_s N with a sufficiently small fixed positive delta_s this is at least c'_s/sqrt k. Summing k proves the lower in (6). If the initial chart has D=0 and nonzero offset, its finite deterministic same-parity wait followed by the first mismatch reduces this argument to s=1, with only a fixed time shift. This estimate counts actual simultaneous digit differences, not a fitted Hamming-distance model on independent trajectories.

There is an exact information-theoretic interpretation. For the fixed chart let the repair record be the actual initial x parity word through the first affine joining time tau. Each finite record is one cylinder of probability 2^(-tau), and the set of stopping words is prefix-free. The truncated record of length min(tau,N), ending either at a join or at depth N, is likewise a finite prefix-free partition. Its Shannon entropy (natural logarithms) is therefore exactly

    Entropy(record truncated at N) = (log 2) E min(tau,N)
                                  comparable sqrt N.       (7)

The full word record has infinite Shannon entropy, by (3),(4), although its length is finite almost surely. The integer **length variable** tau itself has finite Shannon entropy: its O(N^-1/2) tail gives E log(1+tau)<infinity, and comparison to the reference mass proportional to (1+n)^(-2) yields H(tau)<=C+2E log(1+tau). This cleanly separates the information in the random repair length from the cost of its genuine arithmetic word. Merely learning that a repair eventually exists does not imply a uniformly bounded amount of local digit information sufficient to certify it.

These statements give concrete finite-dimensional dynamics on integer residues as well. For an ordinary integer translation c!=0, both H_N(m,m+c) and the truncated repair word depend only on m mod 2^N, because all affine and parity tests through that depth are so determined. On the integers in (X,2X], their mean Hamming count differs from the Haar mean by at most O(N 2^N/X), since each residue's count has at most a constant rounding error and the test is bounded by N. Take fixed 0<kappa<1 and N=floor(kappa log_2 X). Then

    (1/X) sum_{X<m<=2X} H_N(m,m+c) comparable_c sqrt(log X).
                                                                    (8)

Thus for a genuine shift chart, the fraction of disagreement positions vanishes, but their number has a provably unbounded square-root growth. The analogous mean length of the truncated arithmetic certificate has the same order.

The same square-root order holds on actual prime inputs p in (X,2X] with a fixed nonzero ordinary integer shift c, using the external Dirichlet GRH character-L1 transport already proved in R85. Restrict the Haar reference to odd inputs. The initial common parity wait of length v_2(c) for c!=0 is deterministic, and after its first mismatch the actual paired relation has slope distance 1. Conditioning the first input bit to be odd preserves the fresh-Haar remainder; if that bit is itself the mismatch it merely fixes its direction. Thus the same lower proof and the R85 depth-one upper apply under this odd-prefix reference, and both truncated means are comparable_c sqrt N. Any bounded test F of the residue modulo 2^N with 0<=F<=N has normalized character L1 at most N sqrt(phi(2^N)). The GRH twisted-prime estimates therefore change its prime dyad average from its odd-Haar average by at most O(N L^C sqrt(2^N/X)). This tends to zero for the above fixed kappa. Hence (8) holds with the ordinary prime average and the corresponding truncated certificate expectation too. We do not require the shifted value p+c also to be prime.

There is a genuine upper bound when the shifted value is prime, at its natural much rarer scale, using only the elementary two-dimensional upper sieve. For example for c=2 take N=floor(kappa log_2 X) with kappa<1. In every odd residue class b modulo 2^N, primality of p and p+2 on the actual arithmetic progression tests two forms in the parameter of interval length X/2^N. Their odd-prime roots are distinct and the sole fixed exceptional prime 2 is already absorbed by the odd class. The fixed-dimensional Selberg upper with a small power of this interval's length gives uniformly at most C_kappa X/(2^N L^2) genuine twin lower endpoints in that class. Multiply by its actual H_N value and sum classes. Since (6) holds also under the odd-Haar prefix,

    sum_{X<p<=2X, p,p+2 prime} H_N(p,p+2)
                           <<_kappa X sqrt(log X)/L^2.     (9)

The identical argument bounds the sum of truncated certificate lengths. In particular if the true twin dyad has cardinality at least c X/L^2, its conditional mean digit mismatch/certificate length is O_{c,kappa}(sqrt L). This statement supplies an upper on the actual rare cohort and does not infer a matching lower there or a new twin-prime density. It uses no GRH for the prime-pair upper itself. The conditional entropy of its record distribution is not claimed to equal (7), since its residues need not be uniformly sampled.

## 4. Pointwise reduction to one cylinder and a finite-depth obstruction

The R86 inverse-ray construction established a genuine density property independent of Haar measure: every positive ordinary orbit equivalence class has a positive integer in every residue cylinder modulo a power of 2. Briefly, from any seed n choose a deterministic descendant q coprime to 3; for a given parity word w with a odd steps and exact image residue s_w modulo 3^a, s_w is a unit if a>=1; the powers of 2 run through the units modulo 3^a, so some sufficiently large 2^b q has that image residue. Its inverse along w is a genuine positive integer in the specified input cylinder, in the original orbit class. This uses actual affine integrality, not a postulated density of inverse prime factors.

It follows that the classical Collatz conjecture is equivalent to the following apparently weaker pointwise statement:

    Some nonempty 2-adic residue cylinder has ALL its
          positive integer members in the ordinary basin of 1.     (10)

Necessity is immediate. For sufficiency take any positive n; its actual component has a positive member of that cylinder, which by hypothesis reaches1. Hence n joins the known cycle. A related regularity criterion is that the positive-integer basin indicator of 1 has a point of continuity in the induced 2-adic topology: if another orbit class exists, both it and the good basin meet every cylinder, so the indicator is nowhere continuous. Continuity of this particular invariant at even one point would therefore settle the conjecture, but no such regularity is currently supplied.

There is a simple rigorous obstruction to the natural finite-depth closed-descent attempt at (10). Let C be *any* nonempty clopen subset of Z_2, and M>=1 fixed. We claim there are arbitrarily large positive integers m in C for which

    no 1<=j<=M has both T^j(m) in C and T^j(m)<m.           (11)

If -1 belongs to C, take a sufficiently deep cylinder around -1 fixing its first M all-odd parity steps and lying in C. Every positive member expands strictly through those steps. If -1 is not in C, choose a finite parity prefix representing any cylinder inside C and append an infinite all-odd tail. The actual 2-adic point x specified by that word exists by the parity bijection; after its prefix its orbit is the all-odd fixed point -1. There is a last visit z of that finite prefix orbit to C. Its next M iterates lie outside C. By continuity of T on Z_2 and the fact that C is clopen, a finite residue cylinder about z lies inside C and has those same next-M membership failures. Every such cylinder contains arbitrarily large positive representatives. This proves (11). The use of the negative fixed point here produces a finite congruence obstruction on actual positive integers; it asserts no negative input to the classical positive problem.

Thus the one-cylinder target (10), which is already sufficient for all integer convergence, cannot be established by a scheme giving bounded-length deterministic strict height descent **back into that same clopen set** for every one of its positive members. This excludes a specific bounded return/induction premise, even allowing arbitrary clopen unions of cylinders. It does not exclude an unbounded return rule, another well-founded arithmetic rank, or a proof that uses excursions whose intermediate heights and congruences are not constrained in that fashion. Density-one estimates, the exact group relation on X_*, and the inverse-amplification closure of R84 do not by themselves provide a successful such rule.

## 5. Comparison with the actual quenched prime-history row law

The simultaneous R87 sieve argument, actual-root-harmonic-variance-and-oriented-tv.md, works instead with the true log-size-weighted prime genealogy Markov chain, including its terminal two-cycles. On each actual prime root its eventual unordered-terminal-pair distribution pi_p is a genuine probability measure on the actual terminal palette, and the parity-adjusted orientation measure eta_p is a genuine signed measure. Its proved result is ordinary-source mean total variation E_p||pi_p-nu||_1+E_p||eta_p||_1=O_c((loglog X)^(-c)) for c<1/2, with a stronger inverse-log finite-palette rate. The second-moment proof uses fixed bounded harmonic eigenfunction tests and the actual source transfer, not independent choices of terminal colors.

The objects in Sections 1--3 here have a different interpretation: a single ordinary Collatz root has a deterministic orbit, and the Haar randomness is in a coherent affine pair of input cylinders. Its local repair time is a first **coupling** time, not a terminal-hitting law from that root. Its killed relation-state kernel has spectral radius 1, infinite mean absorption time and infinite expected full-prefix entropy even though it absorbs almost surely. Hence a quenched or average row limit in the prime source cannot be read as a uniform contraction of this actual local coupling clock; conversely a Haar confluence of ordinary affine charts cannot be treated as a proof that arbitrary prime terminal colors share a deterministic profile. In the actual prime genealogy every branch side factor stays in the full multiset, whereas our paired Collatz word equations compare two deterministic paths with no dropped child.

There is still a useful common mathematical principle: bounded harmonic comparison and average/tail concentration leave the cost of the exceptional **actual input** or entire continuation as a distinct task. In the Collatz setting (10),(11) isolate one precise all-point prerequisite and a finite-horizon obstruction; in the prime setting the quenched row results preserve the exact terminal labels and their actual relative source precision but do not create new labels. No common positive endpoint supply or all-integer convergence is inferred by conflating these different random objects.
