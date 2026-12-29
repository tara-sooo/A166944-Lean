# R83: a common actual arrival-Hilbert spectrum theorem and a raw fixed-power weight obstruction

The project asks for a common mathematical theorem relating the genuine prime-history dynamics and ordinary Collatz, rather than identifying their conjectures by analogy. We give a diagonal Hilbert realization theorem for countable killed transfer kernels, its exact spectral/arrival and finite-section consequences, and a sharp obstruction to proving the ordinary Collatz part by a uniform gap in any of the usual fixed height-power weights. The resulting common formulation is logically exact, with opposite quantifiers over the specified cycles. It assumes neither conjecture. It also identifies the additional arithmetic input needed to turn the weight-existence criterion into a proof. No relaxed Collatz move is substituted into the deterministic Collatz orbit, and no prime-history leaf count is replaced by a probability count without indicating the normalization.

## 1. Actual kernels and the common diagnosis

Let a countable directed system have a nonnegative column kernel P=(P_yx), with sum_y P_yx<=1. A column of a Markov kernel has sum one; for a substochastic accounting one may add a separate absorbing cemetery for the lost mass. A deterministic map f is the special case P e_x=e_(f(x)). A deterministic terminal cycle has exactly one outgoing step from each of its vertices, of weight one, following the cycle. For a specified union C of disjoint such cycles, let Q be the kernel killed on entering C, on the complementary set X. Write B for the first transition from X into C and U_C for the cycle permutation on C, so in the natural terminal/transient decomposition

                   P = [ U_C   B ; 0   Q ].                       (1)

For substochastic P the cemetery, if desired, is a distinct cycle; arrival into a specified genuine cycle must not be conflated with leakage into the cemetery. We will use the exact stochastic normalizations below in applying (1). Powers of Q count actual survival outside C. In particular for starting x in X,

           s_k(x)=sum_y (Q^k)_yx  (s_0=1)

is the probability of surviving outside C to time k. The path law and all stopping notions refer to this same kernel.

**Prime history.** For actual primes p>3, e(p)=+1 if p=1 mod6 and -1 otherwise, and D(p)=p-2e(p). For a child q of D(p) with genuine multiplicity v_q(D(p)), use the exact probability

                  P_qp= v_q(D(p)) log q / log D(p).                (2)

Its sum over children is one by the true factorization. This is a log-mass sampling of a literal child occurrence in the actual branching tree, not the unweighted count of all leaves and not an independently sampled model product. One could instead use the earlier substochastic log b(p) accounting and include the resulting death state; we choose (2) so the arrival interpretation has no leakage. The completely additive terminal vector Phi still counts literal leaves: it is not asserted equal to the arrival probability of (2). For the study of which cycles are present the supports agree, which suffices here.

If D(p) is composite, every actual child q is at most D(p)/5<p, and for p>7 in this case q<=p/4. The nonterminal path thus strictly decreases until a first genuine terminal; no endless nonterminal branch exists. If D(p) is prime, the two actual mates form a deterministic two-cycle, with no outgoing path to any other orbit. These are exactly the cycles of this kernel. This is an integer and multiplicity statement for the actual history, not an approximation learned from residue-level closure. In particular all paths from any fixed start enter the complete terminal set after O(1+log p) steps. The complete set may be finite or infinite; its existence as a set here does not assume infinitely many twins.

**Ordinary Collatz.** On positive integers f(n)=n/2 for even n, f(n)=3n+1 for odd n, with P e_n=e_f(n). The specified known terminal cycle is C0={1,2,4}. The moves are deterministic at each parity; in contrast to the two relaxed-Collatz certificates discussed in R78, one may not choose the increasing operation at even input. A trajectory outside all eventual cycles, if it exists, visits distinct integer labels indefinitely; a repeated label would itself give a forward cycle. The ordinary Collatz conjecture is exactly that every actual start arrives in C0 in finite time. Neither a large quotient reachable set nor a formal transfer on relaxed paths establishes this event.

We need a spectral theorem referring to the actual arrival probabilities s_k(x), not just to numerical eigenvalues of truncated matrices. This gives a common framework without presuming either required arrival assertion.

## 2. Diagonal Hilbert realization of an exponential arrival certificate

Fix a real 0<rho<1 and suppose, for the moment, that at every individual start x in X the following actual discounted occupation is finite:

                h_x=sum_(k>=0) rho^(-k) s_k(x)<infinity.           (3)

There is no uniform-in-x upper in this assumption, and it has not been proved for Collatz outside C0. The statement is equivalent to a finite moment E_x rho^(-tau) up to the elementary geometric factor, with tau the exit time from X when the process is stochastic and exits almost surely. With our convention s_k=Pr(tau>k) at a transient initial start, sum_(k=0..tau-1)rho^-k=(rho^-tau-1)/(rho^-1-1); thus the precise finite-moment equivalence follows by nonnegative summation (and is also valid with infinity interpreted as infinite). We can instead work directly with (3) without any stopping-time integrability convention.

Choose a strictly positive source nu_x with sum_x nu_x h_x<infinity; for example enumerate X and choose nu_x bounded by 2^-index/h_x. Define the actual positive potential vector

                  m=sum_(k>=0) rho^(-k) Q^k nu.                   (4)

Its l1 sum is exactly sum nu_x h_x<infinity by Tonelli, and m_x>=nu_x>0. The two exact identities, from shifting the positive sums, are

                Q^* h=rho(h-1),      Q m=rho(m-nu).                (5)

The first star is the ordinary transposed (or conjugate transposed) action of the nonnegative column kernel on a function. In particular h_x>=1; h and m are actual potentials, not two unrelated test sequences.

Let H_X be the diagonal Hilbert space of sequences u with norm

                         ||u||_H^2=sum_x (h_x/m_x)|u_x|^2.         (6)

Every basis vector e_x is in this Hilbert space. It embeds continuously in l1 because

     sum |u_x| <= (sum m_x/h_x)^(1/2) ||u||_H <= (sum m_x)^(1/2)||u||_H.

For finitely supported u, weighted Cauchy--Schwarz on each row gives

     |(Qu)_y|^2 <= (Qm)_y sum_x Q_yx |u_x|^2/m_x
                  <= rho m_y sum_x Q_yx |u_x|^2/m_x.

Multiply by h_y/m_y, sum, and use (5). The resulting upper is rho^2 sum_x h_x|u_x|^2/m_x. Thus Q extends to a bounded operator on H_X with

                              ||Q||_H<=rho.                        (7)

The extension agrees with the actual kernel by the continuous l1 embedding and approximation of finitely supported inputs. It is not an artificial operator with changed transitions. The weights are diagonal and strictly positive, but depend on the true arrival potentials.

There is a converse which makes this a sharp criterion up to enlarging the decay parameter. If a positive diagonal Hilbert space containing all e_x embeds continuously into l1, and the actual Q extends with ||Q||<=rho<1, then s_k(x)<=C rho^k||e_x||_H. Consequently (3) is finite at every x for every rho' with rho<rho'<1. Existence of such a Hilbert contraction for some rho is thus equivalent to a common exponential-moment parameter of the actual exit times (with allowed dependence of their moment constants on the start). It is also equivalent to existence of a diagonal Hilbert realization with the same l1-embedding condition on which Q is bounded and merely has spectral radius strictly below one: the spectral-radius formula then bounds its powers by C_r rho_r^k for any fixed rho_r between that radius and one, giving the same converse. A finite lifetime at each start for a deterministic map, or an actual finite horizon for all branches at each start, implies (3) for *every* fixed rho. In a general stochastic chain almost-sure eventual exit alone need not imply (3): its tail may be heavier than every exponential. We use the finite-horizon property only in the two actual systems where it is justified under the stated arrival condition.

**Exact logical application.** For ordinary Collatz killed outside the prescribed C0, deterministic finite hitting at every start is equivalent to the existence of a diagonal Hilbert space as (6) or any one satisfying the converse conditions and a strict contraction for this killed kernel. In the forward implication, if each start actually hits C0 its lifetime is finite and (3) holds; in the reverse, exponential survival decay forces that hit for each integer start. No invariant measure on raw Collatz is assumed. For the genuine prime kernel (2) and any prescribed finite set C of known twin cycles, the same Hilbert criterion is equivalent to the assertion that C contains *all* twin cycles: if one cycle is omitted, a start on it has s_k=1, contradicting (3) or the strict norm contraction with l1 embedding; if none is omitted, the actual nonterminal descent bounds every path lifetime. Therefore twin-prime infinitude is equivalent to the **failure of this certificate for every prescribed finite palette of actual twin cycles**. For Collatz the desired assertion is existence for its specified cycle; for twin-prime infinitude the desired assertion is nonexistence for every finite palette. The underlying theorem is common, but the two conclusions are not claimed equivalent to one another. In each case the weight existence can be circular if constructed only after knowing the arrival condition.

## 3. Spectral splitting and the exact initial-arrival projection

Assume the actual prescribed C satisfies (3), so H_X as above is available. On C use ordinary l2 of its vertices (finite or countable), with U_C its unitary permutation. The cross map B in (1) is bounded from H_X to this l2 since ||B u||_2<=||B u||_1<=||u||_1<=C||u||_H. The full actual P is bounded on l2(C) direct-sum H_X. Define the bounded transfer

                  K=sum_(j>=0) U_C^(-j-1) B Q^j.                (8)

This series converges absolutely in operator norm by (7). Its exact identity U_C K-KQ=B implies the bounded similarity

   S=[I K;0 I],    S P S^(-1)=[U_C 0;0 Q].                        (9)

Thus the spectrum outside the closed rho-disk is precisely that of the permutation cycles outside that disk, and their isolated eigenvalue multiplicities there are unchanged by the bounded coupling to transients. For infinitely many cycles use the direct-sum spectrum, including accumulation points. There is no hidden reversible/normal assumption about the transient kernel; it is the diagonal weight (6) and the triangular similarity that give the separation.

Let J_C be the orthogonal projection onto the U_C-fixed subspace (constant vectors on each finite cycle, with each cycle's own average). The mean ergodic and Abel limits of U_C exist strongly, and Q has norm contraction. By (9) the full actual transfer has the common projection limits

     (1/T)sum_(k=0..T-1)P^k   ->  Pi,
     (1-t)(I-tP)^(-1)         ->  Pi       (0<t<1, t->1),

both at least strongly. They satisfy the exact formula

           Pi=[ J_C     J_C B (I-Q)^(-1) ; 0 0 ].               (10)

Indeed J_C U_C^(-j-1)=J_C, giving this simplification from (8),(9). The full P is power-bounded by (9), so the Abel series and strong Cesaro assertion are valid on this Hilbert space even when P itself is not a contraction. For any transient start e_x its **true probability of first entry into each terminal cycle** is the sum of the relevant coordinates of

                         B (I-Q)^(-1)e_x=sum_(j>=0) B Q^j e_x.

This expression enumerates disjoint actual first-entry times weighted by the original transition kernel. Equation (10) redistributes each such terminal-cycle probability uniformly over the vertices of that cycle. Thus the limiting projection remembers the actual initial-arrival distribution, not just the count of spectral modes. For the stochastic applications under (3) its total terminal mass is one, by telescoping the lost survival mass; with genuine leakage it may be less. Rank(Pi) is exactly the number of constituent cycles (dimension infinite if infinitely many), because on the cycle subspace it is J_C and all transient images lie in that same fixed subspace.

There is also a precise **norm convergence** distinction. If all cycle lengths are uniformly bounded, their nontrivial roots of unity are separated from 1 by a positive constant; the cycle Cesaro and Abel operators then converge in norm, at rates O(1/T) and O(1-t) respectively, and the Q estimate is geometric. Similarity gives the same orders for the full projection (constants depend on the cycle bound and S,rho). Conversely if finite cycles in C have unbounded length, their permutation spectra contain nontrivial roots tending to 1. For every fixed T or t<1, normalized nonconstant eigenvectors of sufficiently large such cycles make the Cesaro or Abel average arbitrarily close to their identity action while J_C vanishes on them. Thus these limits cannot be in operator norm, even if every transient path eventually arrives. This separates cycle multiplicity, period bounds and initial-arrival tightness as different spectral questions.

For the actual prime kernel choose C to be the set of **all** genuine terminal cycles, finite or infinite. Every start has finite nonterminal horizon, so the preceding diagonal Hilbert construction and similarity are unconditional, without deciding the number of cycles. Each terminal permutation is a transposition. For any fixed rho<1 we therefore get, on the resulting space,

            spectrum(P) outside |z|<=rho lies in {+1,-1},
            both eigenspace dimensions=#genuine terminal pairs.

The Cesaro and Abel limits are in norm because the cycle lengths are all two, even when their count is infinite. Both +1 and -1 are essential spectral points (in the Fredholm sense) exactly if infinitely many genuine twin pairs exist, since the transient block is spectrally separated and the cycle permutation has the two isolated eigenvalues with their actual multiplicities. In the finite case each is an isolated finite-dimensional spectral point and the other block is invertibly separated there. This recovers a true infinite-rank diagnostic with a spectral gap around the nonterminal block on the tailored arithmetic support. It is not an independent proof that the diagnostic is infinite. Unlike a fixed-power weighted estimate, this construction used the complete actual terminal set and actual survival potentials.

For ordinary Collatz, if all actual paths reach some genuine finite cycle (not necessarily the known cycle), use their entire cycle set C. The same argument applies because each deterministic arrival has finite time at each start, regardless of how large the times or cycle periods are. It counts genuine additional cycles if they exist and notes the period distinction above. If a path never arrives in any cycle, condition (3) fails for that start when killing on the genuine cycle set; the spectral splitting above is not then an unconditional statement for Collatz. If the conjecture is true the cycle block is precisely the three-cycle and the stated norm convergence and rank-one initial-arrival projection follow on the tailored space. This does not settle the conjecture by asserting that such a space can be made without verifying the arrival property.

## 4. Certified finite-section limits and the rank-limit distinction

Given (3), exhaust X by finite sets F_N and use their diagonal orthogonal projections E_N on H_X. Define Q_N=E_N Q E_N and B_N=B E_N, viewing them as operators on the same spaces with killed extension. A step leaving F_N is killed, not silently reconnected to known terminal states. We keep exactly the same terminal block U_C for the moment. Every finite section has ||Q_N||<=rho and Q_N converges strongly to Q, as do its adjoints. Therefore its resolvents on any closed radius smaller than 1/rho in the scalar Neumann parameter converge strongly, with uniform operator bound, by termwise convergence and geometric tails. In particular the finite-section arrival operator

                  J_C B_N(I-Q_N)^(-1) -> J_C B(I-Q)^(-1)         (11)

strongly. Its entries on an initial basis vector are the terminal arrival masses of paths that have not left the finite allowed transient set before arrival. They converge monotonically to the actual arrival masses by the nonnegative finite-path enumeration; no assertion of convergence of just finite eigenvalue counts was needed. The similarity transfers (8)--(10) to each section with uniformly bounded similarities and the same period bound, giving uniform-in-N norm rates for its own Cesaro/Abel limit whenever the periods are bounded. This part is an implication of the *already certified* norm gap on the actual full Q. Checking eigenvalues of more and more finite Q_N does not certify that gap in reverse.

If C is finite, B has finite-dimensional range. The convergence in (11) is in fact in operator norm: for each fixed k, B_N Q_N^k tends to B Q^k in norm since B_N->B in norm, and the adjoint powers Q_N^* converge strongly, hence uniformly on the compact image of the finite-rank B^*. The geometric tails in k are uniform. The same proof gives norm convergence of (8) and the whole spectral projection. If the terminal set is infinite, finite sections of that set as well yield projections with finite rank converging strongly, under increasing exhaustive projections, to the full initial-arrival projection. They cannot converge in norm to it: on any omitted finite cycle, a unit constant vector is killed by the finite terminal projection but fixed by Pi. For the actual prime kernel with interval truncations including both mates when present, this is the direct rank-limit distinction. In particular a large finite number of terminal modes, or period-two norm convergence of a full infinite operator, is not evidence for a finite palette. The missing finite-section **norm** convergence of finite-rank terminal projections is exactly the genuine infinite multiplicity issue, not a transient defect.

A finite-time quantitative version is also available when a bound on h is supplied independently. If the finite allowed set contains all nonterminal states reachable from a given start x in the first k steps, then the genuine and truncated terminal arrivals up to time k coincide. The missing total arrival probability is <=s_k(x)<=rho^k h_x by (3), or by the weighted l1 contraction. For a finite initial set this is a certified uniform rate once its actual h bound is known. For ordinary Collatz a crude full path-height bound through time k from n<=B is <=3^k B+(3^k-1)/2; for prime nonterminal histories every visited label is at most the start value plus two (terminal mates). These facts certify inclusion of the first k steps without assuming their eventual outcomes. In the prime case an explicit h bound for the complete terminal set follows from the log-height depth bound: h_p=O_rho(rho^{-C log p}) for fixed rho. In the Collatz known-cycle case no comparable actual arrival moment bound has been supplied; the finite reachability window itself does not establish it.

## 5. Fixed power Hilbert weights cannot solve the raw Collatz part

The preceding existential Hilbert criterion is exact, but its weights may encode the unresolved orbit lengths. We now give an unconditional counterobstruction to substituting a fixed, familiar arithmetic height weight. For ordinary Collatz outside the known cycle C0, consider the actual killed deterministic transfer Q on a diagonal Hilbert space with norm

                  ||u||_w^2=sum_n w(n)^2 |u_n|^2,
                  c n^s<=w(n)<=C n^s                              (12)

for some fixed real s and fixed positive constants c,C, all sufficiently large n. This includes any bounded nonzero multiplicative correction based on finitely many residue states, and any weight comparable to the indicated power. At the finitely many lower nonterminal vertices assume the weights positive finite. The transfer is bounded here: one-step n'/n for genuine raw Collatz is between 1/2 and 4, and each integer has at most two immediate predecessors, so the usual Cauchy bound on each row and the comparable weights give a finite norm. Killing the known terminal set only decreases its support.

We show actual whole circles of essential approximate spectrum, not just a poor estimate of a spectral gap:

          {z: |z|=2^(-s)} and {z: |z|=(3/2)^(s/2)}
                        lie in the non-Fredholm spectrum of Q.    (13)

The proof uses two explicit families of **genuine raw deterministic** Collatz paths avoiding C0. For the descending family start at 2^k b with odd b>=5, and follow k prescribed (hence actual) even halvings to b. All nodes are distinct and above four. For the increasing family put

                n_h=2^(k+1-h) 3^h b-1,   0<=h<=k,

with b a large positive integer (choose odd if desired). All n_h are positive odd numbers. For h<k,

                       3 n_h+1 = 2 n_(h+1)

and n_(h+1) is odd, so the actual ordinary two-step path is n_h -> 2 n_(h+1) -> n_(h+1). It uses exactly one even halving, without any relaxed move at an even input. The odd subsequence is strictly increasing; the intervening even nodes are distinct too and have different parity. All are outside C0 for b large enough. The entire raw path has length 2k. Its sizes obey

       n_h/n_0 comparable to (3/2)^h,
       (2 n_(h+1))/n_0 comparable to (3/2)^(h+1/2),

with absolute constants uniform in k and b (the odd/even half-step constant is bounded). The descending path's ratios are exactly 2^-j up to its chosen endpoint. The single raw image just past either path has height comparable to the last node; it may be outside that path but is an allowed actual output unless killed. It cannot spoil the norm bound below.

Here is the elementary tower argument including its normalization. Along either path x_0,...,x_m, Qe_(x_j)=e_(x_(j+1)) for j<m, with m=k or 2k. Choose a complex z of the corresponding radius in (13). For all j in that path the quantity w(x_j)|z|^-j is between fixed positive multiples of w(x_0), by (12) and the real height ratios. Take

       u=sum_(j=0..m) a_j z^-j e_(x_j),
       a_j=sin(pi(j+1)/(m+2)).                                   (14)

Its Hilbert norm is comparable to sqrt(m+1) w(x_0). In (Q-z)u the interior coordinate at x_j is z^(1-j)(a_(j-1)-a_j); the two boundary losses have sine coefficients O(1/m), including the possible last image, whose weight is bounded by the one-step comparable ratio. The sum of squared differences is O(1/m). Thus ||(Q-z)u||_w/||u||_w=O_s(1/m). Choose growing k and b so that the finite paths (and optionally their final images) lie beyond all prior chosen label ranges. The normalized vectors have disjoint support and hence tend weakly to zero. This is a singular sequence at z. If Q-z were Fredholm, its closed range and finite-dimensional kernel would give a uniform lower bound on the complement of that kernel; the weak-null normalized vectors contradict it. This proves (13). It does not depend on whether any other Collatz cycles or divergent trajectories exist.

In particular the raw operator spectral radius is >=(3/2)^(s/2)>1 when s>0 and >=2^(-s)>1 when s<0; for s=0 it is at least one and the whole unit circle is in the essential approximate spectrum. Thus no equivalent fixed polynomial height weight, including merely bounded finite-state local corrections to that power, can furnish the strict killed Hilbert gap (7) for ordinary Collatz. This is an actual obstruction, not a hypothetical spectral model. The existential space in section 2, if supplied for Collatz by a proof of its true arrival, must use substantively different orbit-dependent weights or dynamics; fixed height powers are not a universal common certificate for these raw transfers. For prime nonterminal descent the corresponding height decrease makes positive height penalties natural, so blindly transplanting that spectral gap method misses a genuine difference between the dynamics.

The same paths also yield path-only finite sections with **nilpotent** matrices and the same approximate modes. Compress Q to the span of their actual consecutive vertices, killing the last step on leaving. The matrix is a weighted finite chain with all eigenvalues zero (the last outgoing image of a chosen tower is not one of its earlier vertices; in the ascending case it is larger than those even images for b>0, and in the descending case choose odd b so its next image is not a previous power-of-two multiple of b). Formula (14) gives resolvent norm >=c_s m at the corresponding nonzero z, although the finite matrix has no cycle at all. In particular if the ordinary Collatz conjecture were true, every finite killed compression would be acyclic and nilpotent, while these large pseudospectral modes persist. This is a concrete explanation of why observing unit-circle pseudospectra or long actual approximate cycles in finite samples is not evidence for real periodic return. It is compatible with the true finite-section convergence theorem of section 4, which needs a different certified Hilbert weight.

A legitimate common way to remove the raw height obstruction is to consider **first genuine lower-arrival jumps** rather than change parity moves: for fixed 0<eta<1 and known base range, follow each actual trajectory until it enters C or reaches height <=eta times its starting height; if this never happens record a separate failure state. For the prime kernel use the corresponding stopping event on the true sampled descendant path. The kept internal lower-jump kernel automatically contracts positive height-power l1 weights by eta^s for s>0 (and admits analogous tailored Hilbert constructions). But its missing columns/probability mass include exactly the unproved lower-arrival event, not just successful boundary exits. For ordinary Collatz, if every integer above a base of finitely checked starts has a genuine lower exit or a hit of C0, iterating these actual lower jumps reaches the checked base or C0, proving the conjecture; conversely the conjecture supplies those exits. For prime history, terminal pairs outside the chosen known boundary create genuine nonexit failures at their starts while nonterminal steps descend. Thus this acceleration can align the geometry of the two actual systems, but treating its failure state as automatically empty would be a circular proof. It contrasts with relaxed Collatz, whose finite cover certifies a prescribed integer path rather than discarding unsuccessful trajectories.

The common theorem isolates an exact sufficient and necessary arrival-Hilbert certificate, its projection/rank meaning and the finite-approximation price. It also gives a direct fixed-power spectral counterobstruction in the actual ordinary orbit graph, with no existence assumption. To progress toward twin primes one still needs an arithmetic lower forcing an omitted genuine terminal cycle (or contradiction to the existence of the finite-palette arrival certificate); to progress toward ordinary Collatz one needs an independently established all-start lower-arrival estimate or suitable non-power weight construction. Neither R82's physical signed projection problem nor the twin-prime lower is solved by this common spectral reformulation alone.
