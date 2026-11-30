# Reverse height debt, terminal quotient divisibility and clock supply

2026-12-01 JST. Independent direct-zero lane. Continuation of closed-word.md and height-excursions.md. Paper proofs; Python 3 certificates executed and remote content checked. No Lean verification or proof of twin infinitude.

## 1. Exact terminal waiting windows and improved debt

For fixed cutoff p, a gate at source x has phase a_r(x)=0 mod2r if r|x+1 or r+2 mod2r if r|x-1, for eligible odd primes r<=p. For a designated gate q at absolute tick t, require the q congruence and no smaller simultaneous eligible r. Define
    delta_r(t)=1+((t-a_r(x)-1) mod 2r),  Delta=min_eligible r delta_r(t).
This is the positive gap to the latest strictly earlier gate at x. Exact possible preceding clocks s are [t-Delta,t-1]; intersect with s>=-x/2 for nonnegative height. In height coordinates, if landing height is H', preceding H lies in
    [max(0,H'+(q-1)/2-Delta), H'+(q-1)/2-1].
This interval is necessary AND sufficient for the single specified event.

For terminal y=0, q>=5, t=2kq, k>=0. Every prime r|q-2 is smaller and allowed; its opposite-side previous gate gap is [r+4k-2]_(2r), an odd positive residue. At lowest landing H'=0, d<=r-2, hence if q-2 composite, d<=sqrt(q-2)-2 and H_before >=(q+3)/2-sqrt(q-2). For y=2, t=(2k+1)q+2, H'=(2k+1)q+3, the opposite prime r|q+2 has gap [r-4k]_(2r). Whenever r<=p (in particular if q+2 composite), at k=0 d<=r. Thus H_before >=(3q+5)/2-sqrt(q+2) for composite opposite. Proof uses q=r+2 or r-2 mod2r respectively, since both primes and the difference by2 are odd. At these lowest heights, waiting larger than these bounds implies twins, sharpening the earlier 2sqrt(q+2)-1 criterion. For general k the residue may be as large as 2r-1.

## 2. General quotient/cofactor rule, including a low-only terminal suffix

Fix any designated high event q>=5, landing y=2m q+e, e in {0,2}, m>=0, H'=j q+3e/2, j>=0. Let c=2m+1, u=j-m. Its gate is t=u q+e, source x=c q+e-1; require u=e/2 mod2. The designated neighbor equals c q; the opposite neighbor is c q+(2e-2). For each smaller same-side prime r|c, simultaneous competition forbids r|u. This is equivalent to gcd(u,c)=1 when c<q. The strictly earlier gap for such an r is even and <=2r-2 after excluding ties. For an allowed opposite factor r, gcd(c,2r)=1 (since c odd and r|cq +/-2); its gap obeys
    c delta_r = r+2(u-c)(1-e) mod 2r,
with delta_r the positive odd representative after multiplying by inverse c. This recovers both terminal formulas at m=0.

If m>=1 and c<q, smallest prime r|c forces d<=2r-2<=2c-2, hence debt >=(q-1)/2-(2c-2). This does not need a twin-finiteness assumption. If q is last label>w in a direct-zero word, its suffix uses only <=w, so y<=B=P_w-2 by the established primorial barrier. In a sequence with q->infinity, B=o(q^2), and assuming finitely many twins, all these last-high events consume (1/2-o(1))q height: for m>=1, c<=B/q+1=o(q); for m=0 the opposite neighbor is eventually composite, d<=2sqrt(q+2)-1. This covers high events not directly landing at 0 or2. It does not ensure B=o(q^2) for every last-high event; q may be too small relative to the following cutoff.

## 3. Reverse clock-displacement divisibility (anchor lemma)

Keep the above anchor (x,t,q,m,e,j,c,u). Suppose an earlier firing of prime r lands at z=x+L, clock s=t-d-T, with landing side eta in {0,2}. Here d is the actual anchor wait, L>=0 is displacement of intervening events from z to x, T>=0 their elapsed time; L=0 iff T=0. The anchor starts at clock t-d. Both z and s are eta mod r at the earlier r landing. Therefore
    r | c s-u z-(c-u)eta
      = u+(c-u)(e-eta)-c(d+T)-u L.              (1)
This holds at EVERY earlier landing. No independence, height cap or chosen CRT translation is used. The anchored absolute x,t come from closed suffix arithmetic; q may itself be followed by small labels. Unless the RHS is zero (rational alignment), r is bounded by its absolute value. Since T<=3L (every wait <=2r<=3(r-1)), an intervening low-only block with L<=B0 implies
    r <= |u|+2|c-u|+c d+(3c+|u|)B0
unless exact alignment. In particular bounded c,u, d=o(q), B0=o(q) exclude preceding r comparable to q except alignment. If c,u grow, this estimate need not be small.

Terminal m=0 gives RHS E=j+(1-j)(e-eta)-d-T-jL. For all allowed j>=0 (j even for e=0, odd for e=2), its zero cases are EXACTLY these possibilities:
- e=eta=0, L=T=0, d=j with j>=2 even;
- e=2, eta=0, L=T=0, j=1, d=1.
Proof: for L>=4, j>=1, constant <=3j-2 while -jL<=-4j; for j=0, e=0, constant=-eta<=0. For L=2 (one displacement2 event), only e=0,eta=2 could have E=0, requiring d+T=j-2 even, impossible by opposite clock parities. For L=0, parity and d>=1 give the two listed cases. In first case earlier clock s=j(q-1)=j z; in second s=q+1=z. Both are even landings, so r divides z=q-1 or q+1 and r<=(q+1)/2. These are necessary alignment conditions, not sufficient for full MIN feasibility.

Thus for terminal anchors with bounded j, under finite twins, any earlier r> (q+1)/2 comparable to q must have intervening displacement
    L >= (r-d-j-2|1-j|)/(j+3)
    = Omega(q)
for large q; d=O(sqrt(q)). The same holds for smaller comparable r when there is at least one intervening event. If all intervening labels are <=w with P_w=o(q), no such pair can occur. This is a backward bottleneck stronger than just the q/2 height debit; it does not prohibit sufficiently long blocks of middle labels.

Special lowest heights:
- y=0,j=0: t=0, previous firing (if any) at source q-1 has s=-d, hence r'<=d+2. With smallest factor r of q-2, d<=r-2, equality r'=r impossible since q-1=1 mod r while landing residues are 0,2. Thus previous label r'<lpf(q-2). If opposite composite then r'<sqrt(q-2) or <=sqrt(q-2) with strict bound relative to lpf. If q=5 mod6, r=3,d=1, no previous label exists; source q-1 is 4 mod6, not a canonical birth. This eliminates all canonical histories using a q=5 mod6 terminal zero gate at absolute t=0, for every cutoff p>=q.
- y=2,j=1: E=1-d-T-L. For immediately previous label, d>=2 implies r'<=d-1; d=1 is exact alignment s=z=q+1. If q=1 mod6, opposite factor3 forces d<=3; previous label possible only at d=1 (d=2 gives odd clock q with gcd(q-2,q-1)=1, d=3 even clock q-1 with gcd(q-1,q+1)=2). Source q+1=2 mod6 is not canonical birth. Consequently any canonical such history must have a preceding even firing dividing q+1 at t=x=q+1. In particular if q+1 is a power of2 this gateway is excluded. Example local alignment is genuine: p=q=37, r=19 from x56 at prior clock37 fires at38, lands x38, then q37 fires at39 into2, then3 at42 into0. Not a canonical retirement root.

## 4. Repeated-label clock supply in a small terminal spatial window

Between two distinct landings of same q>=5, let D>0, T>0 be displacement and elapsed time, sides e_i,e_j. Spatial congruence forces D=2q m+e_i-e_j, m>=1 (D>=q-1>2). Same-side repetition requires T>=2q, so H_j-H_i>= (2-m)q. Opposite-side repetition needs T>=q+e_j-e_i and H_j-H_i >=(1-m)q+3(e_j-e_i)/2. In particular same-side repeated q landing finally at y=0,H=0 requires m>=2; at y=2,H=q+3, m=1 requires previous H=3 and T=2q. This quantizes height supply between repeats; fixed label and side cannot recur with an arbitrary clock shift.

Assume finitely many twin centers, and work in terminal window x<=X, high threshold Q exceeding the last twin center plus1, Q<=p and sqrt(X+1)<Q. At every high source label r>=Q, one neighbor is composite, so a smaller eligible factor <=sqrt(X+1) gives d<=2sqrt(X+1). Low labels r<Q have d<=3(r-1). Write kappa=2sqrt(X+1)/(Q-1); then for an interval between repeated high q landings in the window,
    T<=kappa D+(3-kappa)D_low.
If kappa<3, necessary D_low >=(T_min-kappa D)/(3-kappa), where T_min=2q for same side or q-2 otherwise. In regime sqrt(X)=o(Q), D=O(q), this is >=(2/3-o(1))q or >=(1/3-o(1))q respectively. Thus repetition in a short terminal window must get a macroscopic clock supply from small/middle labels. Does not apply to quadratic window X~p^2 with Q<=p and kappa=o(1); does not force every repeated high label into such a window.

## 5. Monotone reverse height debt operator and exact fixed-clock closure

Given x,q, y=x-q+1, desired landing H'>=b>=0, select earliest q gate t>=b-y/2 where q wins all ties. It exists: choose its quotient avoiding finitely many smaller same-side prime divisors via CRT, opposite parity cannot tie. Put u_prev(t)=latest strictly earlier gate among all eligible labels. u_prev is nondecreasing in t, so the minimum possible prior nonnegative height for this single event with H'>=b is
    B_(x,q)(b)=max(0,u_prev(t)+x/2).
It is nondecreasing in b. Iterate it backwards along any closed spatial word (A=sum(q-1)), b_N=0; the resulting b_0 is a rigorous lower bound on any initial nonnegative height realizing that word. If b_0>3, no canonical birth. One can also minimize over every spatial word without enumerating paths:
    b_p(0)=0,
    b_p(x)=min_eligible q B_(x,q)(b_p(x-q+1)),
with min empty=infinity and B(infinity)=infinity. This triangular scalar recurrence is a lower bound, not exact reachability: replacing a set of allowed heights by a ray discards gaps. All words of the old spatial A390,p17 counterexample require H>=127 under this bound; its specific 49-label word requires >=399. Exact arbitrary-clock reachability at p17 was already known to exclude A390, so this is a new certificate method, not a new exclusion range.

For exact closure of a fixed specified gate (q,m,e,j), initialize the source clocks with the exact interval of section1. At each reached (z,s), test all r<=p with landing residues z=eta mod2r and s=a_r mod2r, then lift to source z+r-1 with its exact predecessor window. Keep nonnegative heights throughout. This enumerates the entire reverse reachable set for the specified absolute event, not clocks modulo the global period; at position z any candidate clock is in [-z/2,t_anchor-1]. Strict spatial increase and maximal step p-1 imply a whole empty run of p-1 spatial width after the last reached position closes the set. Finiteness also follows from the next primorial barrier. For an anchor followed by a low-only suffix, simulate that suffix once at its prescribed clock; only use anchors with actual zero endpoint and intended suffix labels. This is exact for fixed anchor, not all unbounded j.

Executable reverse_gateway.py, commit fc862a1943bf7da8d4737b6f6bf27c7b45963334, blob 7728ab551e2c286734a694c92466eb21f8601319, local git hash matched remote readback. Ran python3 reverse_gateway.py. For q=p in selected primes and m=0, composite opposite, all j=0..20 of matching parity, 138 specified-gate cases all closed, no state with H<=3. Results (p,cases,max reached x across cases,min H across cases):
    17  11   22   7
    23  21   40  10
    37  21   86  15
    47  21  112  22
    53  21   86  25
    71  11   86  34
    97  21  142  45
   107  11  158  52
These are complete for those absolute events and all A, not all clocks, p or q. No extension of p<=107 canonical exclusion claimed.

Independent gcd tick oracle checked all nonnegative-height states in five specified-gate windows through a full spatial gap past closure (10,665 states): (p,q,m,e,j)=(17,17,0,0,0),(37,37,0,2,1),(47,47,0,2,1),(17,17,1,2,0),(47,43,1,2,2). The last has q43 landing at88 with clock45,H89; tail actually reaches0 using labels [3,3,5,3,11,3,5,7,3,5,3,7,41,3], all smaller than43. Reverse closure has four states at x130, minH106. The fourth has nonzero endpoint30, correctly not a direct-zero anchor.

Required height need not increase monotonically backwards: p=q47, y2,j1, target clock49, source48 requires H>=66; exact reverse closure includes x92,t=-18,H28. Actual prefix labels [3,7,5,3,11,3,5,7,3,5,3] supplies height66 at x48,t42, then q47 d7 lands y2,H50, then3 reaches0. Thus reverse debt can be repaid by a sequence of smaller events.

Scalar closure outputs (p,max finite position,max position with b<=3,non-twin exact-p canonical candidates with b<=3):
    17  568    34    0
    23  2248   1186  0
    29  2248   1288  0
    37  10708 10660  5
    47  10708 10708  6
    53  33346 33328 19
All closed. Ray false positive p29,x46,H0, b_p(46)=0 but actual terminal42. Scalar relaxation alone does not prove general exclusion.

## Open

Exact backward interval recurrence, terminal quotient anchor divisibility, and repeated-label clock-supply lower bounds constrain the last-high and preceding high labels. Under twin finiteness, large last-high events with small cofactor consume height; nearby repeated high labels need substantial low/middle displacement. No uniform bound on j or c, nor on the length of the required smaller-label supply blocks, nor proof that arbitrary large retirement p entails unbounded slow gateway. Fixed-clock closures and scalar tests cannot supply those missing asymptotic estimates. Need either prove that a reverse debt front cannot reach H=3 for all large exact retirement roots, retaining correlations, or establish a truly global constraint on supply histories. Mass-inflow lane unchanged.
