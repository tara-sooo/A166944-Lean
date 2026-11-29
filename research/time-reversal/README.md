# MIN time reversal: exact mutual-minimum forest and adjacent-quotient test

2026-11-29 JST · independent Issue #11, parent #1. Base c3a5498f7e57739c7b97c1cfd474ae8870e257ed (negative MIN live survival lane). The purpose is structural discovery toward the unchanged twin-prime infinitude and original A166944 objectives, which are not assumed equivalent. This is a paper-level first checkpoint with a finite audit, not a Lean-verified theorem or a literature novelty claim.

## 1. Exact two-layer formulation

Use the actual clock convention of `research/lean/NegativeMINCore.lean`: a state (x,n) with even x>=0 advances to clock t=n+1. Set
    a=-1 if t even, +1 if t odd; b=a+1;
    M=t if t even, t-2 if t odd.
An odd prime p is active at this tick iff p divides M (equivalently t=0 mod 2p for even t or t=p+2 mod 2p for odd t). Its directed moving candidate is
    x -> y=x-p+1, x=a mod p, y=b mod p.
Idle edges x->x are ALWAYS candidates of priority infinity. Each prime's candidate edges are a matching; on nonnegative even sites every eligible forward edge has nonnegative landing. F_t selects the least-priority edge at its source (exact actual MIN). Define B_t(y) by selecting the least-priority candidate edge at its target, so B_t(y)=y+q-1 if q is the least active odd prime with y=b mod q, otherwise B_t(y)=y. This is a reverse *candidate selector*, not in general an actual inverse; a candidate predecessor may have another smaller forward edge. At t=0 all odd primes are active; every nonempty priority set has a least element, so both selectors still exist. This is an exact statement on ordinary nonnegative even integer sites, not a new approximation to MIN.

For a finite prime set S, P=product S (odd, empty product1), take C,K even and C=K=1 mod P, e.g. C=K=P+1. Work on the periodic extension to all even integer sites or modulo 2P. Reflection of state (x,n) to (C-x,K-n) and edge reversal sends an edge with arrival clock t to an edge with arrival clock K+1-t. The parity flips. If t was even, the reflected source C-y=1 mod p and reflected target C-x=2 mod p, and the new clock is p+2 mod2p; if t was odd, the residues become -1,0 and the new clock 0 mod2p. Idle candidates are preserved too. Thus reflection conjugates the reverse selector to the forward selector in the opposite temporal direction. The shift of the arrival clock by +1 is essential. This is not an assertion that actual selected F edges are invariant under reflection.

At a fixed tick there is also a simpler spatial conjugacy: any even D=a+b mod P satisfies B_t=J F_t J, J(x)=D-x, for the periodic candidate model (now P can be the product of the active finite set). This holds at a single clock; D generally changes with parity and active primes, so it does not yield a single fixed reflection for an entire ordinary bounded canonical orbit.

## 2. Actual selection: adjacent integer quotients

Let a real moving F_t edge have label p. Put u=x-a, v=y-b. Then v=u-p, and p divides u and M. Write u=p j and M=p k. The integer j is odd. For any odd prime q<p, the condition for a forward competitor at x is q|k and q|j; the condition for a reverse competitor at y is q|k and q|(j-1). Indeed q is coprime to p and v=p(j-1). In particular, actual forward selection excludes the former, but not the latter. The two competitor sets are disjoint because consecutive integers are coprime.

For a height-local version define H=2(t-1)+x (twice the preheight), sigma=-3 at even t, +3 at odd t, C0=H-sigma=2M+u, and J=C0/p=j+2k. Then the exact condition for the actual p edge to be reciprocal is
    no odd prime q<p divides BOTH k and J-1.
Forward selection is equivalent (given the p pins) to no odd prime q<p dividing both k and J. This version remains valid for M=0, k=0 and for negative clocks or quotients, with the usual integer divisibility of zero. The adjusted postheight H'=2t+y satisfies H'=C0-p at even t and H'-6=C0-p at odd t. Thus the reverse competitor test is a least-factor test on the adjusted *actual landing height*, sharing the same clock.

Consequences:
- If |J-1| is a nonzero power of 2, every such actual moving edge is reciprocal. In particular J=3 (and also J=-1,5,9,... when attainable). This is an unconditional pointwise statement, not a density heuristic.
- If J=1, every smaller active odd prime is a reverse competitor; the edge is reciprocal precisely when p is the least active prime.
- If J is bounded in magnitude and J!=1, every mismatch is witnessed by a prime divisor of the fixed small integer J-1. More generally, no mismatch with a reverse label >|J-1| is possible when J!=1.
- When M!=0 and all primes in an alternating segment exceed R^alpha, |M|<=cR implies there are at most log(cR)/(alpha log R) distinct such labels. This is a bound at a single tick, not a bound on the number of moving events across time.

Explicit actual canonical counterexamples to unconditional inverse symmetry (birth(A)=(A,3-A/2)):
1. A=6, age6, t=6: x=6 idle, B_t(6)=8 via 3, not 6.
2. A=12, age3, t=0: x=12 -> y=0 by 13, B_t(0)=2 via 3.
3. A=36, age2, t=-13: x=36 -> y=32 by 5, B_t(32)=34 via 3. This shows the nonzero-clock failure without any exceptional all-prime clock.
Positive actual control A=6, age7, t=7: x=6 ->2 by p=5, H=18, J=3, reciprocal.

## 3. Alternating minimum descent and nested intervals

Consider the bipartite graph of left and right copies of the even sites at one tick; include every moving candidate and every idle edge. Direct a choice from each left vertex by F_t, and from each right vertex by B_t. Starting from either side, repeatedly follow choices. Every next chosen label is <= the preceding label because the previous edge is still a candidate at the shared vertex. If the label is equal, the unique incident edge of that label is the previous edge, so this is a mutual pair and the alternating walk stays on it. Otherwise priority strictly decreases. The initial idle label infinity may be followed by a moving edge or by the same idle; after a finite prime has been selected, strict descent of positive integers proves termination, even at t=0. In a finite active alphabet of size m, at most m+1 distinct selected priorities precede repetition.

The selected-edge graph is consequently a forest of rooted two-vertex mutual pairs with trees attached (ignore the duplicated arrow on the root edge). For any weakly connected component all vertices lead to the same pair: along any selected edge the two endpoints have the same eventual pair. An undirected cycle other than the two opposite arrows would force a longer directed cycle since every vertex has exactly one outgoing arrow, contrary to strict descent. This reasoning also holds for the infinite standard graph, where termination was proved individually.

There is an additional geometric fact on the integer lift. Every moving edge points from a left coordinate x to a smaller right coordinate y. If its successor is a smaller prime, the successor interval lies inside the preceding interval because the edges share one endpoint and their lengths are respectively p-1 and q-1. The same holds starting from a reverse edge. Thus every selected moving edge contains the interval of its mutual root, including the initial edge; no finite moving chain can end at an idle root. An initial idle can expand once into a moving interval, then all intervals nest. In particular the source and target of the mutual pair reached from a moving edge x->y lie in [y,x], not merely within a total distance bound. This does not imply that intervals belonging to distinct components are disjoint, nor that applying the projection at consecutive ticks commutes with F.

Potential application: defects of reversibility at a single tick may be replaced by a bounded-rank nested local rerouting. At polynomial labels the number of high-rank alternating corrections is bounded independently of R at nonzero clocks O(R); falling into smaller labels needs a separate charge. Crucial open issue is to obtain an across-time conservation, comparison, or cancellation estimate for actual canonical populations without replacing them by uniform space-time samples.

## 4. Exact CRT densities, including a uniform reciprocal fraction

Fix one clock, active finite set S, uniformly sample x over P even classes modulo 2P. For p in S, a mutual p edge requires x=a mod p and, for every q<p in S, x avoids a mod q and a+p mod q. These forbidden residues are distinct since q!=p. Thus
    Pr(mutual p) = (1/p) product_(q in S,q<p)(1-2/q).
The simultaneous idle probability is D=product_(q in S)(1-2/q). Summing the p probabilities telescopes to (1-D)/2, hence Pr(B_t F_t(x)=x)=(1+D)/2. Equality of composed coordinates forces equal labels, since different prime displacements (or idle) cannot coincide modulo 2P.

Now let S be a fixed finite alphabet, choose both x modulo 2P (even sites only) and arrival clock t modulo 2P uniformly, independently. Within either parity the clock residues modulo the odd primes are independent, and exactly one residue makes each prime active. Consequently
    Pr(actual selected p)=p^(-2) product_(q<p in S)(1-q^(-2)),
    Pr(mutual selected p)=p^(-2) product_(q<p in S)(1-2q^(-2)),
    Pr(mutual | selected p)=product_(q<p in S)(1-1/(q^2-1)) >= 3/4.
The last bound follows from product(1-a_i)>=1-sum a_i and the telescoping sum over ALL odd integers q=2j+1>=3:
    sum 1/(q^2-1)= (1/4) sum 1/[j(j+1)]=1/4.
Also Pr(BF(x)=x)=(1+product_(q in S)(1-2/q^2))/2. In the *restricted* model containing only labels >z, the defect fraction is at most sum_(q>z)q^(-2)=O(1/z); small labels in the full model cannot be discarded without accounting for them.

The full-period estimate can partly be replaced by a local integer rectangle without an exponentially large CRT period. Fix p and one parity, restrict x and t to intervals of lengths comparable to R, x even and nonnegative, and impose the p spatial and clock pins. Let m,n count the remaining x and t progressions. For each smaller prime q, either competitor requires one of two x residues and the one active t residue. Since p and q are coprime, at most (2m/q+2)(n/q+1) such pairs occur. The union bound gives
    reciprocal candidate fraction >= 1-2 sum_(3<=q<p, q prime)1/q^2
       - O((1/m+1/n) log p + p/(mn)).
For p<=sqrt R, m,n are comparable to R/p, the error is o(1) uniformly, and the main term is >=1/2 by the preceding odd-integer telescoping bound. This counts genuine mutual p transitions (both selectors use all primes, since only smaller ones can change either choice). It works in a full rectangle without independence assumptions between two different primes beyond counting each single competitor. It does NOT apply to a sparse set of occupied canonical states or a thin height line. It is not a replacement for the late near-square population lower bound in Issue #10.

## 5. Verification and next research

Audit `node research/time-reversal/audit.mjs` at da9a336ff30549f92d915d99b86cffefb8d153b8, blob 1f38f58aca03f1acb430e9fe7838e17ccb6c6fa7. Exact ECMAScript function executed in the chat tool before commit and exact source read back, all assertions passed. 32 subsets of {3,5,7,11,13}, 64,512 site/parity cases, 277,632 candidate reflection checks, 64,512 alternating walks, 2,690,100 joint site/clock cases over alphabets {3,5,7} and {3,5,7,11}. Actual canonical births A=6..2400 step6, 100 ticks each, 40,000 ticks, 2,287 moving events, 497 moving reversal mismatches, 9,943 idle reversal mismatches, 2,287 quotient/chain tests, 1,074 power-of-two cases including 627 J=3, 557 J=1 cases. 13,465 nested-interval checks across periodic and actual controls; maximum distinct descent length observed5. Finite counts are diagnostics, not a proof of any asymptotic distribution or actual survival claim. No standalone Node process, Lean kernel check, new literature verification, or independent specialist review yet.

Next steps: (i) check whether selected high events in the actual near-3/11 cohorts are dominated by J=3 or other reciprocal quotients, tracking reset J=1 separately; (ii) seek an exact telescope for forward/reverse discrepancies along whole trajectories, or a transport of dual mass across nested local forests with actual birth and terminal boundaries; (iii) prove or falsify a growing-scale occupation estimate using actual canonical sources, not CRT averages; (iv) formalize the elementary selector, quotient and descent statements in a narrow Lean module with no new axioms. The finite-twin contradiction and original record target are both open. No main or sibling branch edits.
