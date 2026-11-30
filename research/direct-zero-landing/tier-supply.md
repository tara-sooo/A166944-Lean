# Hierarchical clock supply, local potentials, and forced lower-scale repeats

Independent direct-zero lane, continuation of reverse-height-debt.md. Paper proofs, exact finite capacity computation and independent tick audit. No Lean verification or proof of twin infinitude. All event labels are odd primes, displacement q-1, wait d, fixed full cutoff p. Canonical root H=t+x/2=3, q_1=p(A)=p, and closed word A=sum(q_i-1).

## 1. Exact local-conductor potentials

For any finite set S of permitted odd primes let P_S=2 product_{r in S} r (empty product allowed). The autonomous MIN restricted to S is periodic in both x and t modulo P_S, on even x. A multiple of P_S cannot be crossed downwards by labels in S, and has no eligible label in S. Hence each uninterrupted S-block has displacement <=P_S-2, clock supply <=3(P_S-2), and its actual events are an initial segment of the autonomous S-MIN at its entry state: deleting other eligible labels cannot change an already winning label in S. The block can be truncated early by a label outside S. These observations apply to arbitrary clocks, including negative ones.

For lambda>=0 define V_S^lambda(z)=maximum of T-lambda D over all prefixes (including empty) of autonomous S-MIN from state z=(x,t). Define K_S(lambda)=max_z V_S^lambda(z), B_S=max_z full autonomous displacement. Periodicity and spatial descent give a finite triangular recurrence on even x in [0,P_S), t mod P_S. At an S-terminal V=0; otherwise with next S-event (r,d) to z_r,
    V_S^lambda(z)=max(0,d-lambda(r-1)+V_S^lambda(z_r)).
K_S(0) is exact maximal clock supply, K_S(1/2) maximal height gain, K_S(2) maximal clock excess T-2D. B_S is the exact maximal displacement. In particular K_S(0)<=3B_S<=3(P_S-2). Write subscript w for S={odd primes<=w}.

In the full MIN define Phi_S^lambda=t+lambda*x+V_S^lambda. On every actual S-event, Delta Phi<=0. If an outside event q>w wins where a w-eligible prime exists, let (r,d_w) be the next autonomous w-event to z_w, and z_q actual successor. Since r<=w<q, d<=d_w-1 by actual priority. Then
    Delta Phi_w^lambda <= -1-lambda(q-r)+V_w^lambda(z_q)-V_w^lambda(z_w)
                       <= K_w(lambda)-1-lambda(q-w).
If no w-label eligible, V_w^lambda(z)=0 and
    Delta Phi_w^lambda <= 2q-lambda(q-1)+K_w(lambda).
For lambda=1/2, q>w+2K_w(1/2)-2 yields strict negative modified height change at every contested source. This is a true amortized potential bound, accounting for the small-prime future supply rather than merely the single wait.

For a v-autonomous block with v>w, sum the event inequalities. They bound V_v^lambda(z) by V_w^lambda(z) plus the maximum prefix sum of the above outside-event charges; w-events have nonpositive charge. Thus these are valid recursive capacity inequalities with the actual event counts and competitive status. A simpler clock-only capacity bound for an interval with n outside events is T <= K_w(0)(n+1)+sum_{outside} d_i. Both formulas retain the fact that each uninterrupted small block contributes at most one capacity, not one capacity per tick.

For nonnegative weights alpha_w summing to1 over thresholds w<p, use H+sum alpha_w V_w^(1/2). At canonical birth all these potentials vanish (no smaller allowed factors), and at endpoint0 they vanish as well. Summing gives the necessary global inequality
    sum_w alpha_w sum_{q>w, contested at w} [(q-w)/2+1-K_w(1/2)]
    <= 3 + sum_w alpha_w sum_{q>w, uncontested at w} [(3q+1)/2+K_w(1/2)].
Use signed terms, even if a small contested label has negative displayed cost. This uses H_final>=0 and A=total displacement. It combines the levels without charging the same height balance several times. It is not a contradiction: high uncontested events can supply positive height. Also V_w is NOT pointwise monotone in w. Example x=4,t=5: cutoff3 gives q3,d6 then q3,d1, maximum height gain5; cutoff5 instead gives q5,d5, gain3. So switching cutoffs requires potential differences; no monotone telescoping of raw capacities across changing cutoffs is justified.

## 2. Computed exact capacities

tier_potential.cpp at commit 3a863c1e6c7b10f465d96a78c4d149a4cb7a2af0, blob 9029d6e81740f7274a4d2007997b9135e3e68a21. Local git hash equals remote readback. Build:
    g++ -O3 -std=c++17 -Wall -Wextra -Werror tier_potential.cpp -o tier_potential
    ./tier_potential 13
Exact results (w,P_w,B_w, 2K_w(0),2K_w(1/2),2K_w(1),2K_w(2), independent tick audits):
    3 6 4 14 10 8 4 12
    5 30 14 38 28 20 8 420
    7 210 34 112 84 58 14 21840
    11 2310 104 266 192 128 18 26
    13 30030 178 402 292 188 20 4508
Rolling storage of (w+1)/2 even-position layers; no full square table stored. Independent gcd tick oracle compared displacement and all four prefix maxima at 26,806 states, including all nonzero-position phase states at w<=7 and systematic samples at11,13. No discrepancy. Computation covers all x,t via local periodicity, not all unbounded cutoffs. At w=13, contested q>303 strictly decreases modified height; this bound is conditional on presence of a <=13 competitor.

## 3. Hierarchical gap accounting and a lacunary-support exclusion theorem

Between consecutive occurrences of the maximum prime q>=5 in a block, the two landings have spatial shift D=2qm+e_i-e_j with m>=1 (because D>=q-1>2). Their elapsed time T is a positive multiple of2q on the same side, and >=q-2 on opposite sides. Removing the final q event, the intervening block I contains only smaller labels, so
    D(I)>=q-1, or >=q+1 on same side;
    T(I)>=2q-d_next (same side), or >=q-2-d_next (opposite).
Consequently if the actual lower support is S, necessarily B_S>=q-1 and K_S(0)>=max(0,required clock), hence P_S>=q+1 and sum_{r in S} log r>=log((q+1)/2). For a fast same-side repeat with d_next=o(q), the lower block must supply (2-o(1))q clock. The conditions remain exact at every recursive split. Decompose a word into maximal-label events and gaps (including two exterior gaps); recurse independently on each gap. The identities D=m(q-1)+sum D(gap), T=sum d(q)+sum T(gap) count each event once. Interior gaps satisfy the displayed lower bounds. Nested gap demands cannot simply be added because the same events can meet more than one ancestor demand.

Theorem (no clock or twin-finiteness assumption needed). If the distinct moving primes in an admissible spatial word are q_1<...<q_k=p and q_(i+1)>=3q_i, then total displacement is <3p. More generally allow an arbitrary base support with maximum uninterrupted displacement B, followed by q_1>B+1, and a ratio >=3 between successive high labels. Then the same conclusion holds.

Proof: for a single label q>=5, consecutive repeated q impossible since displacement q-1 cannot be 0,+/-2 mod2q. For q=3 at most two consecutive moves, displacement <=4. Thus base max for single q_1 is <3q_1. In a word whose largest q_i is followed only by lower support in the gaps between its occurrences, two q_i would require a lower gap displacement >=q_i-1. By induction the entire lower-support displacement is <=3q_(i-1)-1. Since q_i>=3q_(i-1) and q_i is prime, actually q_i>3q_(i-1), so q_i-1>=3q_(i-1). Contradiction. There is at most one q_i; the two remaining smaller blocks have displacement at most the previous bound M_(i-1). Hence
    M_i <= q_i-1+2M_(i-1) <3q_i.
For the more general base, q_1>B+1 prevents any repetition, M_1<=q_1-1+2B<3q_1, then same induction. This proof uses admissibility only, hence includes actual MIN. A non-twin canonical closed word with p>=5 needs A>=p^2-1>3p; all such lacunary supports are excluded. The condition can hold with arbitrarily many distinct labels. It does not cover dense support and is not an upper bound for arbitrary histories.

## 4. Quantized clock excess and loop erasure

Consider a segment with labels <=w or >=Q>w, Q>6, no middle labels. Put K=K_w(2), n=number of high events, k=number of distinct high labels. Define E=T-2D cumulatively from the segment start; high landing indices i have E_i, and E_0=0. Any low block has E increment <=K; any one high event has E increment d-2(q-1)<=2. Thus E_i-E_(i-1)<=K+2. If the same high prime r occurs at two landings i<j with sides e_i,e_j, the spatial and clock CRT relations give
    E_j-E_i = 0 mod2r (same side),
    E_j-E_i = r+3(e_j-e_i) mod2r (opposite sides).
If (K+2)n<Q-6, the same-side difference cannot be a positive multiple of2r; opposite-side difference must be <=-r+6. In either case no repeated label can set a new maximum of E. Only first occurrences can set such a maximum, increasing it by at most K+2 each. The trailing low block adds <=K. Hence
    T-2D <= (K+2)k+K.
This sharpens the event-count bound to a distinct-label bound under the stated size condition, using actual low clock capacity and both CRT phases. If an opposite-side repeat of r occurs, splitting at its two landings also gives
    T-2D <= (K+2)n+K-r+6.
For the lower supply gap between minimal-distance same-side q repeats (D_total=2q), D_gap=q+1 and T_gap>=2q-d_next, so its excess is >=-d_next-2. Under the no-middle and size assumptions above, an opposite-side high repeat r in that gap therefore requires
    r <= d_next+8+(K+2)n+K.
In particular impossible for r>=Q when d_next+8+(K+2)n+K<Q. These are constraints on clock supply, not a general length bound.

## 5. Forced descent in the scale of repeated labels

Theorem (terminal linear window). Fix C>=1 and gamma>0. Suppose a segment has every source/landing in [0,Cq] for a parameter q->infinity, displacement D<=Cq and elapsed time T>=gamma*q. Choose a fixed K0 sufficiently large, for example K0>max(sqrt(C+1),8C sqrt(C+1)/gamma), and Q=K0 sqrt(q). Then either a high event r>=Q has a twin-prime source, or the segment contains Omega_(C,gamma)(sqrt(q)) repeated occurrences of intermediate labels w<r<Q, where w=floor(log q/(10 log log q)) for large q. Some such label occurs Omega_(C,gamma)(log q) times. In particular both q and the forced smaller label r are unbounded along a sequence satisfying the second alternative, with r=O(sqrt(q)). If twins are finite, the first alternative is excluded for all sufficiently large q, since a source of r>=Q has x>=r-1.

Proof: without twin sources for high events, one adjacent odd integer at each such source is composite (x>=Q-1>2). Its least factor <=sqrt(Cq+1)<Q<=r is an eligible competitor. Thus all high waits <=2sqrt(Cq+1). Number n_H<=Cq/(Q-1)=O(sqrt(q)); high clock supply <=2sqrt(Cq+1)Cq/(Q-1)<gamma*q/4 for sufficiently large q. Choose w as above; P_w<=2 w^w=q^(1/10+o(1)), so C_w=K_w(0)<=3(P_w-2)=o(sqrt(q)). Assign every maximal <=w block to its preceding nonlow event, or to the initial boundary if none. These bundles partition the segment. Initial block and all low blocks assigned to high labels supply at most C_w(n_H+1)=o(q). For middle labels w<r<Q, first occurrences supply at most 2 sum_{prime r<Q} r=O(Q^2/log Q)=O(q/log q) clock, using the classical Chebyshev bound pi(z)=O(z/log z). Their assigned low blocks supply <=C_w*pi(Q)=o(q). Therefore middle repeated events together with their assigned low blocks must supply >=(3gamma/4-o(1))q, in particular >=gamma*q/2 for large q. Each such bundle supplies <=2Q+C_w=(2+o(1))Q, so the number of repeated middle events is Omega(sqrt(q)). There are O(sqrt(q)/log q) distinct middle labels, hence some has Omega(log q) multiplicity. No assumed independence. For any FIXED w instead, the same proof gives a displacement cost for the repeated middle events alone:
    D_repeat_middle >= (gamma/2)q / [2+(2+K_w(0))/(r0-1)]
where r0 is the next prime after w. Indeed each bundle's time <=2r+C_w <=[2+(2+C_w)/(r0-1)](r-1). For growing w, that denominator may grow, so do not claim a fixed positive displacement fraction while simultaneously taking w->infinity.

Applications:
- Between any two q landings in a terminal window [0,Cq], T>=q-2 (or >=2q same side), so use gamma=1/2 (or1). This forces unbounded lower labels with repeated clock supply in absence of unbounded twin sources. It is stronger than a lower bound on total low displacement.
- At a lowest-height final zero anchor t=0 with q-2 composite, d<=sqrt(q-2)-2. The earlier anchor divisibility (c=1,u=0,e=0) is r|(d+T+eta), positive. Thus any earlier r>=epsilon*q with z<=Cq requires intervening T>=epsilon*q-d-2, and the same theorem applies to that intervening block (gamma=epsilon/2). This applies without a repeated q. For general anchor u,c, the exact identity still mixes L and T and does not necessarily force a large clock supply by itself.
- General window X instead of Cq, with X>=q and displacement <=Cq, Q=K0 sqrt(X), X=o(q log q), large K0 as above, and w chosen with K_w(0)=o(sqrt(X)), e.g. log q/(10 log log q). High time remains <=gamma*q/4. First middle time O(X/log X)=o(q); their assigned low blocks are also o(q) with this w because X=o(q log q). High assigned low time o(q). Repeated middle bundles then number Omega(q/sqrt(X)), and some label has multiplicity Omega(q log X/X). These bounds are for the same absolute spatial window, not a displacement-only bound.

## 6. Integrating anchor divisibility with support capacities

From reverse-height-debt.md the earlier r landing relative to an anchor with x=cq+e-1,t=uq+e satisfies
    r | E=u+(c-u)(e-eta)-c(d+T)-uL.
If the intervening block has support S, then L<=B_S, T<=K_S(0), and T-2L<=K_S(2). For E!=0 this gives
    r <= |u|+2|c-u|+cd+cK_S(0)+|u|B_S,
and also r<=|u|+2|c-u|+cd+(2c+|u|)L+cK_S(2).
For bounded c,u, comparable r~q and d=o(q), this forces P_S=Omega(q) and sum_{s in S} log s>=log q-O(1). Exact capacities improve the previous conductor-only estimates. Resonances E=0 must still be treated as in reverse-height-debt.md; no general exclusion for growing anchor quotients.

## 7. Why the scale descent does not yet close

The new descent theorem forces a repeated r<=K0 sqrt(X), but its sources may still be at absolute positions of order X. The ratio required for another application, r log X/X, is then <=K0 log X/sqrt(X)->0. A small displacement of a subblock does not imply a small absolute position; composite competitors are bounded by sqrt(position), not sqrt(displacement). A repeated r can also receive its clock from a slow uncontested event in its own scale. Thus neither an infinite recursive descent nor a superquadratic total cost follows. To use the theorem iteratively would require a mechanism locating lower suppliers near their own terminal scales, or a stronger bound on clock supply at large absolute positions. Nor has an arbitrary non-twin closed word been shown to contain a high repeat in a linear terminal window (global multiplicity alone does not imply that). Weighted potentials avoid double-counting nested resource inequalities but do not bound uncontested sources. No extension of the all-A p<=107 exclusion claimed; no asymptotic contradiction or Lean check. Mass route untouched.
