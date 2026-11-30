# Closed-word arithmetic and terminal gateways

Continuation of height-excursions.md, independent direct-zero lane. Paper derivations, finite executable certificates; no Lean verification or proof of twin infinitude.

## Exact endpoint CRT criterion

Fix cutoff p, nonempty word of odd primes q_i<=p, positive integer waits d_i, and optionally prescribed sides epsilon_i in {0,2}. Let D_i=sum_{j<=i}(q_j-1), T_i=sum_{j<=i}d_j, D=D_N, Y_i=D-D_i. Use D_0=T_0=0. For a nonnegative even terminal B, canonical birth A=B+D has landing x_i=B+Y_i, clock t_i=3-(B+D)/2+T_i, height H_i=3+T_i-D_i/2. Thus H_i is independent of B. Put a_i=0 for epsilon_i=0 or q_i+2 for epsilon_i=2. Winning gate equalities are precisely
    B+Y_i = epsilon_i mod 2q_i,
    B = 6-D+2T_i-2a_i mod 4q_i.
The second also fixes arrival parity. If consistent, these equalities fix one class B mod 4 product_{distinct fired q} q; a repeated q must give consistent residues. This is endpoint translation rigidity for a prescribed timed and sided word, not a statement about the number of possible words.

For tick j=1..d_i at source x=B+Y_(i-1), put g=H_(i-1)+j, t=3-(B+D)/2+T_(i-1)+j. Since x=2(g-t), exact gate gcds are
    gcd(t,x+1)=gcd(t,2g+1)   (t even),
    gcd(t-2,x-1)=gcd(t-2,2g-5) (t odd).
In either case the odd height expression is nonzero. Fix B mod4 (determined by any winning gate). At an even tick, eligible competing primes r are among prime divisors <=p of 2g+1, and such an r fires iff B=-Y_(i-1)-1 mod r. At an odd tick, eligible competitors are among prime divisors <=p of 2g-5 and fire iff B=1-Y_(i-1) mod r. Exclude these residues for every tick j<d_i, and at j=d_i for r<q_i. This is exactly the earliest-event and least-label condition, with no period enumeration. Intersect all conditions per prime; CRT reconstructs admissible endpoint residues. If B>0, additionally forbid B=+/-1 mod r for all odd primes r<=p to make the endpoint terminal. B=0 automatically terminal. To enforce canonical retirement-root status also require B+D>0, B+D=0 mod6, q_1=p, and B+D!=+/-1 mod r for r<p. These conditions together are necessary and sufficient; A and all positions are recovered from B, and induction through the ticks proves sufficiency.

For direct zero set B=0, so A=D is no longer a choice. The equalities become Y_i=epsilon_i mod2q_i and D=6+2T_i-2a_i mod4q_i; all forbidden residue tests must admit 0. This makes the distinction between free endpoint CRT realizability and closed word exact. Given an untimed spatial word, canonical clock and the earliest gate of each prescribed q uniquely determine its waits; no arbitrary initial phase is left to solve for. Still no bound on number of admissible words.

Equivalently with final height L=t_N=3+T_N-D/2 and remaining elapsed time R_i=T_N-T_i, a closed word has
    Y_i=epsilon_i mod2q_i,  L=R_i+a_i mod2q_i.
For all i simultaneously, the latter fixes at most one class L mod 2 product_{distinct q}q, or is inconsistent. Canonical nonnegative height and d_i<=2q_i imply 0<=L<=3+5D/2. If the modulus exceeds 3+5D/2, there is at most one candidate L in that interval. It must also equal 3+T_N-D/2 and pass all competitor tests. This is a necessary uniqueness filter, not a contradiction. For the known spatial-only word at A=390,p=17 (49 labels in reverse-invariants.md), summing labels gives D=390 and choosing the next designated gate at every step gives endpoint0 and t_N=238 in the relaxed rule. Actual competition fails at step5: x=362,t=-153, designated q11,d21 vs actual q3,d3. Rechecked in this turn.

## Multiplicity budget from global closure

For multiplicities m_q and S(p)=sum_{odd prime q<=p}(q-1),
    A=sum_q m_q(q-1)
on a closed word. Non-twin implies A>=p^2-1, so N>=p+1. First occurrences contribute <=S(p); repeat occurrences contribute >=A-S(p). By PNT and partial summation S(p)~p^2/(2 log p). Thus for any sequence of non-twin direct zeros with p->infinity, repeat occurrences supply at least (1-o(1))A, at least p+1-(pi(p)-1) repeats occur, and max_q m_q >= (2-o(1)) log p. These inequalities also apply to the final suffix truncated at first backward crossing of p^2-1 (its displacement is in [p^2-1,p^2+p-2]); they require no cap on A or height. Even elementary S(p)<(p^2-1)/4 for p>=11 gives max multiplicity >=5. In particular the previous arbitrary-length construction with distinct labels can never give a non-twin direct zero. This does not preclude heavily repeated words.

## Terminal gateway and last-high competition theorem

For w>=3 define P_w=2 product_{odd prime r<=w}r. A jump q<=w cannot cross a multiple of P_w downwards: a source B+h with 0<=h<q-1 and even h cannot satisfy h=+/-1 modq. At that multiple no low prime is eligible. Thus a suffix consisting entirely of labels <=w and ending at0 has initial position y<=P_w-2.

In a closed word, take any event q>w after which all labels <=w (last high event). Its landing y<=P_w-2 and y=0 or2 mod2q. If y>=4 then q<=y/2, hence its source x=y+q-1<=3y/2-1. In particular if q>(P_w-2)/2 the event necessarily lands at 0 or2. In the latter case the rest is exactly the single event 3 from2 to0. This is a suffix-record obstruction: for a strict right-to-left record q whose following maximum is r>=3, either P_r>=2q+2 or its landing is 2 (unless it is last). No arbitrary translation is allowed.

Theorem (all clocks). Suppose P_w<=p/2 and a closed word with cutoff p contains a label>w. If its last such event has exactly one eligible prime at the source (among all <=p), then its label is p, its landing is2, and p+2 is prime.
Proof: for y>=4, x<=3(P_w-2)/2-1<p-1 and x>=4. Both neighbors are odd >1 and <=p, with distinct eligible prime factors, contradicting uniqueness. For y=0 the same holds since x=q-1>=4 and x+1=q<=p. For y=2, x=q+1, and if q<p then both q and q+2<=p have distinct eligible factors. If q=p and p+2 composite it has a prime factor <=sqrt(p+2)<p, again contradicting uniqueness. Therefore q=p,y=2,p+2 prime. Converse at that source is immediate. No clock hypothesis is needed.
Corollaries: if all events have unique eligible prime, take last event and penultimate directly (or w=3 for p>=12). Last event must q=3; penultimate must q=p with p+2 prime. For p=5,7,11 same reasoning directly: at y=2 source q+1, q<p has competitor; at y=0 q>3 has competitor. A canonical retirement-root word with all unique eligibility and all distinct labels must consist exactly of (p,3), hence A=p+1 a twin center. Also choose w=floor(log p/(3 log log p)) for large p; elementary P_w<=2w^w<=p/2 and w->infinity. Under finite twins any closed word of unbounded p with first label p has a competitive final high event of label>w (unbounded). In the y>=4 case the source is <=3P_w/2, much smaller than p; otherwise source is q+/-1. This is stronger than requiring merely some competition anywhere in the word.

## Slow terminal gateway implies twins; height debit otherwise

At a gateway landing y=0 or2 with label q>=5, source is respectively q-1 or q+1. Its opposite neighbor is q-2 or q+2. If that neighbor is composite, it has a prime factor r<=sqrt(q+2)<q (and <=p). Since r is eligible and wins ties against q, actual wait d<=2r-1. Thus
    H_before-H_after=(q-1)/2-d >= (q-1)/2-2sqrt(q+2)+1.
Consequently any gateway with d>2sqrt(q+2)-1 proves that q and its opposite neighbor are twin primes. Arbitrarily large such gateway labels would suffice for twin infinitude. If no such twins for unbounded q, the gateway consumes (1/2-o(1))q height.

Parity sharpens the landing heights at these endpoints: for y=0, H_after=t is an even multiple of q (0 or >=2q for nonnegative height); for y=2, t= q+2 mod2q, so H_after=t+1=q+3 mod2q, and nonnegative H_after>=q+3 for q>=5 (q=5 has q+3=8 and previous=-2). Therefore a composite-opposite gateway into2 requires
    H_before >= 3q/2+7/2-2sqrt(q+2).
If q=p and p+2 composite, for sufficiently large p this exceeds p+3, all four canonical first landing heights. In particular a later p gateway into2 needs a genuine height excursion. This does not show such excursions cannot occur, or that large gateway labels must occur. Twin-center word (p,3) has H_after=p+3 at first jump, consistent.

## Cutoff deletion for a suffix

If last occurrence of p lands at y, all subsequent labels are <p, and deleting p from eligible set cannot change an actual winner that was smaller than p. Consequently y with its inherited clock reaches zero at the previous-prime cutoff p^- (not necessarily canonical). If p appears just once in a non-twin direct zero, y=A-p+1>=p^2-p. Therefore an arbitrary-clock basin bound B(p^-)<p^2-p would exclude any such word; proving that bound at all large p would be stronger than needed. This provides a precise distinction between sole and repeated occurrence of the retirement prime. It is not a new unconditional asymptotic bound.

## New finite all-A certificates

closed_suffix_certificate.cpp (commit cef6e4568424a81419ce350e488bb1e70caa0d7f, blob ac245237bb25f7c1defcf51dd49b83def8972b02) represents reverse spatial reachability at half-position n. For every reached n, mark n+(q-1)/2 if n=0 or1 mod q (covers n=0,1 correctly). A blockwise sieve supplies the label mask and a packed bitvector stores reachability. Increasing scan is exact; after (p-1)/2 consecutive empty half-positions beyond last reached, no later position can be reached, since maximal step is (p-1)/2. Code conservatively detects closure at the following position. Only reached positive 6Z members with exact p(A)=p and A+1>=p^2 are tested by actual event calendar. Sampled endpoints also independently checked by gcd tick oracle (first1000 roots and every1000th thereafter). Thus closed=1 proves all-A exclusion for the stated exact retirement prime if bad=0.

Compiled locally g++ -std=c++17 -O3 -Wall -Wextra -Werror, remote readback matched local git blob. Executed:
    ./closed_suffix_certificate 101 1000000000
    ./closed_suffix_certificate 103 1000000000
    ./closed_suffix_certificate 107 800000000
Outputs (p,closed,max,positions,candidate roots,bad,max gain,tick checks):
    101 1 26168866 12231279 9227 0 1170 1008
    103 1 115839718 54243692 35911 0 1638 1034
    107 1 769949638 361224365 258778 0 1848 1257
p101 closure size and max agree with previous checker (previous candidate count included p(A)<=101, now exact p). Combined with existing p<=101 result, all non-twin direct zeros with p<=107 are excluded for every A by finite computation. p109 and above not closed/verified in this turn (multi-run timed out). No claim beyond107.

## Open

Endpoint residue criterion eliminates the free translation used in prior realizability construction; terminal competition and multiplicity are genuine necessary constraints. They do not yet rule out repeated competitive trajectories where endpoint residue0 is admitted. Need a uniform mechanism forcing unbounded gateway labels with slow waits, or some other global contradiction at B=0. No proof of retirement-prime boundedness; mass route untouched.
