# Global reverse transport: unique high ports, calendar-rank compression and a scale-gap twin criterion

2026-11-29 JST · Issue #11 · continuation of 7aebf95a03d7adc7cf8da1282247b460b41881d6. Paper deductions about the actual Negative MIN map, with finite actual integer audits; no Lean verification, independent specialist review, or mathematical literature priority claim. No change to the twin-prime or original A166944 target. The main new structure is an across-time reverse encoding of actual histories, not a conjectured cancellation of the raw reverse selector.

## 1. Exact high inverse at a nonreset landing

Retain state (x,n), arrival clock t=n+1, a=-1 even/+1 odd, b=a+1=0/2, M=t even or t-2 odd. Use label p=1 for idle, so all actual steps satisfy y=x-p+1 (the executable Lean winner uses 0 for idle instead). For a moving event, p is an odd prime, p|M and y=b mod p.

Let H'=2t+y be twice the actual postheight, and define D=H'-3b (H' for even t, H'-6 for odd t). For **every incoming candidate** q at (y,t), q|M and q|(y-b), hence q|D. This is exact for negative and zero clocks. For actual canonical histories, H'>=0 and H'<=2 age+6, by the inherited verified height/gain identity. More generally a seed of twice-height <=H0, continued for <=T ticks, has H'<=H0+2T and H'>=0 if it is an actual canonical state.

If an actual high incoming p>=Y>=5 has D!=0, then D>0: D is even, D>=-6 and a negative nonzero even multiple of p would be <=-2p<-6. If Y^2>H0+2T, no two distinct primes >=Y can divide D. Thus at this landing the ONLY high moving candidate is p; it is the largest odd prime factor of D. The exact high predecessor (conditional on the event being high and nonreset) is (y+p-1,t-1), without knowledge of the forward word or CRT distribution. Any smaller reverse competitor q<p divides D/p and satisfies q<Y, since q!=p. This includes the power-of-two cofactor result of the previous checkpoint as the stronger special case with no other moving candidate of any size.

This proves high-high injectivity at each nonreset physical state in the true time-dependent graph: if two different actual pre-states first coalesce with both incoming labels >=Y, then the landing must have D=0. At D=0, adjusted reset height is 0 (even) or 6 (odd); high-high collision is possible, e.g. actual births A=12 and A=18 enter y=0 at t=0 via p=13 and p=19. Even at a nonreset high landing an idle or low moving arrival may collide; the high event type is not recoverable merely from observing a state. Actual finite example A=5400 age98, t=-2599, x=5322 -> y=5306 via p=17, H'=108, D=102, Y=17, smallest reverse candidate q=3; the high inverse nonetheless uniquely recovers p=17.

## 2. Failure of a naive global signed discrepancy telescope (actual unbounded family)

For an integer T>=10 choose P=product of all odd primes <=2T+7 and actual canonical birth A=2P, n0=3-P (P odd). The first T ticks are all idle. Indeed on the stationary trajectory at age w, preheight H=2w+4; a forward candidate prime divides H+3=2w+7 at even t or H-3=2w+1 at odd t. Hence every such candidate p<=2T+7 divides A, contrary to p|(A-a). Inductively no forward moving event.

Let B_t denote the least incoming candidate selector (not the actual inverse), and delta_t=x_(t-1)-B_t(x_t). For this family t=3-P+w, so even t iff w even. If w even, the odd prime factors of gcd(A,t) are exactly the odd prime factors of w+3 (P contains all of them); the least one is lpf(w+3). If w odd, M=t-2=w+1-P, and gcd(A-2,M) has odd prime factors only among those of gcd(P-1,w), which is 1 because every odd prime dividing w divides P. Thus the reverse selector is idle at every odd w and
    sum delta_t = - sum_(2<=w<=T, w even) (lpf(w+3)-1).
All forward gains are zero, yet the absolute discrepancy is asymptotic to T^2/(2 log T): primes w+3 contribute their sum minus their count; odd composites contribute O(T^(3/2)). The PNT gives the stated prime sum. This is an unbounded family of ordinary integer canonical histories, not a periodic CRT pseudopath. In particular there is no uniform O(T+actual_gain+number_of_moves) bound on the absolute signed sum. This refutes the simplest global discrepancy-cancellation hypothesis (but not all possible weighted telescopes). The obstruction is the reverse candidate movement on actual idle segments. It occurs even without any actual forward merge or moving event.

## 3. A global reverse code that does not pay log(T/Y) per high event

Fix a spatial slab [R,2R] of seed centers, R large. Seeds are actual canonical states with twice-height in [0,H0]. At most B0 original root tags start from seeds at any one spatial center, across ALL seed clocks. Continue each for at most T ticks, with H0+2T<=R/2-4, so every visited center belongs to [R/2,2R] and y-2>0. Canonical births are the special case H0=6 and B0=1. Use one high threshold Y>=5.

In a high-only moving word (all non-idle labels >=Y), the number k of events satisfies
    k <= K=floor((H0+2T)/(Y-1)).
For any possible landing z in the spatial slab, the high incoming labels are among the distinct prime factors >=Y of z or z-2. Their number is <= D0=2 floor(log(2R)/log Y). No odd prime divides both z and z-2. Each such p has a UNIQUE incoming sign and hence one residue c_p=0 or p+2 for the arrival clock modulo 2p.

Starting at the actual terminal physical state (y,n), encode the previous moving event by:
1. its prime rank in the ordered incoming spatial factor list of y;
2. j>=0, the rank of its clock t among that prime's past eligible ticks, counted from the latest eligible clock t0<=n. Thus t=t0-2pj.
The recovered prior state is (y+p-1,t-1). Iterate. Each j charges at least 2Yj of actual elapsed time between t and n; those intervals at successive reverse steps are disjoint. Therefore sum j<=J=floor(T/(2Y)), not merely j<=J independently. After k reverse events, the seed center is known, and at most B0 original tags are possible at that center. There is no separate birth/seed clock cost; seed tags include their actual clock. Actual forward winner and intervening idle checks can reject invalid codes; counting all codes is an upper bound on actual histories.

Hence every physical terminal state (for arbitrary root-dependent prefix lengths <=T) has at most
    B0 sum_(k=0)^K D0^k binom(J+k,k)
    <= B0 (K+1)(2D0)^K 2^J
such source tags (assume D0>=1, otherwise k=0). The sum-of-calendar-ranks constraint removes a factor exp(Theta((T/Y)log(T/Y))) from the naive separate rank bound in the growing T/Y regime. When Y=R^(.5+o(1)), D0<=4 eventually and this is exp(O(T/Y)) times B0, instead of exp(O((T/Y)log(T/Y))). In particular T/Y=c loglog R gives polylog multiplicity exponent c(2 log 8+log 2/2)+o(1) when H0=o(T).

The code is valid even at reset high events; unlike section1 it pays the factor rank, so it does not need D!=0. It also works for Y below sqrt(H0+2T) if its stated factor-count bound is used. Distinguish this global ancestry bound from the one-tick high inverse.

## 4. Relay compression without recording the low-label word

Allow arbitrary low moving events (<Y) between successive high events, before the first and after the last. Assume only that the total gain of EACH such contiguous low block is <Q, where Q is a positive even integer bound (not necessarily fixed across R). Low block includes any intervening idle ticks, but not the next high step; the terminal low block includes the terminal idle. This assumption concerns actual histories, not a relaxed path.

Sufficient deterministic way to ensure the bound: if all low labels in a block divide an even integer Q', then no p-edge with p|Q' crosses a boundary b=mQ' downward. Otherwise the source x=b+j has j even and 0<=j<=p-2 while j=a=+/-1 mod p. There is no such even j. Hence floor(x/Q') is invariant during the block, and its total gain is <Q'. This is the inherited primorial wall mechanism (see prior direct/local crossing research), now used as a reverse code. If low labels are <=z, take Q=2 product_(3<=p<=z) p. A different block/root can have a different wall Q'<=Q: no common prime support need be identified, recorded, or encoded. In particular bounding the product of distinct low labels in EACH block suffices, not bounding the union across the entire history.

For actual last high p at t<=n, let z be its landing and y the current terminal center. The following low relay has displacement d=z-y in [0,Q), even. Encode just d, the rank of p in the incoming factor list of z=y+d, and the calendar rank j relative to the current n exactly as before. The predecessor of this high event is (z+p-1,t-1). Decode recursively. At the end, the initial low block supplies d0 in [0,Q), which identifies the seed center. The entire low word (including signs, prime labels and times) need not be recorded: for a given seed or high landing with clock, actual forward replay is deterministic. We need not identify or encode the wall modulus in the decoder. Between high events the calendar-rank charge still covers disjoint time intervals, including low relay ticks. The number of high events has the same K bound because low gains are nonnegative.

Thus the uniform actual prefix multiplicity bound is
    M <= B0 Q sum_(k=0)^K (Q D0)^k binom(J+k,k)
      <= B0 Q (K+1) (2Q D0)^K 2^J.                          (R1)
Counting all Q integers is deliberately loose, including invalid odd offsets. The initial and terminal low blocks are both included. Low-only history k=0 costs at most B0 Q. Variable seed clocks require B0 to count all original root tags per center, not merely physical seed states.

Alternative if the TOTAL low gain of a history is <=G, with no fixed per-block wall assumption: all d0,...,dk are nonnegative even and sum<=G. By stars and bars the offset tuples cost binom(floor(G/2)+k+1,k+1), giving
    M <= B0 sum_(k=0)^K D0^k binom(J+k,k)
                         binom(floor(G/2)+k+1,k+1).          (R2)
One may take the better bound if both hypotheses hold. Neither (R1) nor (R2) assumes uniform occupation, independence of residues, or separation of actual canonical seeds in clock.

## 5. A long stationary window follows from the same compressed history

Every completed moving event with label p has full wait w<=2p, even from an intermediate canonical seed: during a stationary wait, p's eligible calendar repeats every 2p ticks, and actual first-event competition can only make the wait shorter. Thus w<=3(p-1). Sum over all low events to get total completed low-event wait <=3 G_low, where G_low is actual total low gain. By section4 G_low<Q(k+1). For a complete horizon of T ticks, the remaining time is exactly the sum of the k complete high-event waits and the terminal idle duration. At least one of these k+1 durations is >=T/(k+1)-3Q. Removing the final high moving tick if applicable leaves at least
    T/(K+1)-3Q-1
consecutive idle ticks at one actual center. Alternatively use (T-3G)/(K+1)-1 under (R2). This does not require the terminal plateau itself to be long. At an even center y in [R/2,2R], every odd prime factor of y-1 or y+1 has an eligible tick each 2p ticks. An actual idle interval of length w0 therefore implies both neighbors have least prime factor >w0/2.

When H0=o(T), T/Y->infinity, Q=o(Y), the displayed lower is (1/2-o(1))Y. Use e.g. Y/5 idle ticks and Y/20 roughness for all sufficiently large R. To count distinct witness centers without paying all T possible clocks, place a grid of spacing g=floor(Y/10) in half-height h=n+y/2. While idle h rises by exactly 1 per tick, so choose one grid tick inside the certified interval. For a given center y, actual half-height is in [0,H0/2+T], hence the number of possible grid states (y,n) is O(T/Y) when H0=o(T). Every chosen witness prefix has the same hypotheses as section4, so at most M original roots map to each physical grid state. For N seeds followed through the complete horizon, the number of distinct visited Y/20-rough centers is therefore at least
    N / [ O(1+T/Y) M ].                                    (R3)
This is a true population transfer to distinct spatial centers, not just physical state counts or endpoint roughness.

## 6. Concrete near-square sufficient condition for unbounded twin primes

Let L=log R, ell=log L, fix 0<xi<1 and 0<c<xi/2. Set T=floor(sqrt R exp(-L^(1-xi))). Choose Q=Q(R)>=2 even with Q->infinity and log Q=o(ell), and define
    Y=ceil(T log(8Q)/(c ell)).
Then T/Y~c ell/log(8Q)->infinity, Q=o(Y), Y=R^(.5+o(1)), D0<=4 for large R, and all high nonreset moves are uniquely high-invertible by section1. A sufficient condition is: on an unbounded sequence of slabs there exist N>=R L^(-2-o(1)) actual canonical seed tags, with H0=o(T), seed-center tag multiplicity B0=L^o(1), each followed for T actual ticks, and every contiguous low-label (<Y) block has gain <Q. For example this last condition follows if the product of the distinct low primes in each block is <=Q/2, even if the products differ between all blocks and roots. A fixed growing low cutoff z with 2 product_(p<=z, p odd)p<=Q is a special case.

By (R1),
    log(M/B0) <= log Q+log(K+1)+K log(8Q)+J log 2
              <= (2c+o(1)) ell,
since K<=(2+o(1))T/Y and J=O(T/Y)=o(ell). By (R3), the number of distinct Y/20-rough centers is >=R L^(-2-2c-o(1)).

For completeness, the non-twin upper on this exact range follows by the ordinary two-form upper sieve. If y is Y/20-rough but not a twin center, one neighbor has a least prime divisor p in (Y/20,sqrt(2R+1)]. Write y+e=pv, e=+/-1, v>1; both v and pv-2e are Y/20-rough. Uniformly in p in this range the usual fixed-dimensional Selberg upper sieve on v<=O(R/p), using a small fixed polynomial cutoff R^delta <<Y/20, gives O(R/(p L^2)+R^epsilon) for any fixed small epsilon>0 by choosing delta sufficiently small. For each odd sieve prime q not dividing p there are two distinct forbidden classes (determinant 2), local product O(1/L^2); for d squarefree the remainder is O(2^omega(d)), so the sum of Selberg remainder terms at sufficiently small polynomial level is R^epsilon. Summing the error over p<=sqrt(2R+1) is power-small. Dyadic prime upper bounds give sum 1/p=O((1+log(sqrt R/(Y/20)))/L)=O(L^(-xi)). Thus
    # non-twin rough centers << R L^(-2-xi).                 (R4)
This uses the same ordinary upper-sieve mechanism as the inherited near-square non-twin capacity; no new distribution theorem is needed here. Since 2c<xi, the lower from (R3) dominates (R4), forcing an unbounded number of twin centers. The result is a conditional paper deduction: the actual seed-population lower with the relay-gain constraint throughout T is OPEN. Under finite twins the same reasoning yields an upper O(B0 R L^(-2-xi+2c+o(1))) on such a scale-gap seed population, on sufficiently large slabs (absorbing the grid factor).

An alternative budget target via (R2): take Y=eta T with fixed eta in (0,1), H0=o(T), K<=K0 any fixed integer greater than 2/eta, and total low gain G<=L^beta. Then M<=B0 L^(beta(K0+1)+o(1)), a long idle of length comparable to T is forced, and grid multiplicity is O(1). A near-density N and beta(K0+1)<xi again suffice. This alternative can allow fixed log-power low gains at the price of bounding the total, rather than requiring each block subpolylog. These sufficient conditions are different from a stationary-success lower at a prescribed terminal time, not asserted easier to establish.

Important limitation: the actual near-3/11 population of c3a5498 has prescribed polylog/subpower relays and later forced product-cap exits. The new low-block budget does NOT follow from that result and cannot be imposed on those same already-known early prefixes when they include medium labels in (Q,Y). A later suitable seed population, a more refined offset entropy bound for medium relays, or an independent actual scale-gap lower is necessary. No near-square source lower is claimed.

## 7. Verification

[global_reverse_audit.mjs](global_reverse_audit.mjs), exact remote commit b4ac958e778752f67be9d6fdb5b4bfc679294f75, blob 2b581f8168a9361bce93470cee23a62a812e80fd. Exact ECMAScript function executed in chat runtime and remote source read back. 2,624,896 actual canonical ticks on R=3000/12000/24000, T=128/256/512, 87,323 moving, 10,632 high port checks incl 4,835 high nonreset unique and 5,797 high reset. 222 high nonreset with strictly smaller reverse candidate. 18,825 high-only prefixes, 19,807 decoded events, max observed fiber3. 43 small reset controls. Six actual BigInt wall prefixes T10..3000, 4,440 literal gcd ticks; T3000 A has 2564 decimal digits, exact signed discrepancy -603806 (prime part -596390, composite -7416), actual gain0. Initial port audit incorrectly tested active(p,t) without checking that t's parity matched the port sign; fixed before final commit using t mod2p=c_p, all assertions then passed.

[relay_reverse_audit.mjs](relay_reverse_audit.mjs), exact remote commit 79fd9a11ef65a7d493561b16f304065d519dc686, blob 3b3c55c0661e2242d4423eb13e7902aa771ecbcf. Four finite slabs/cutoffs: (R,T,z,Y)=(3000,128,3,17),(12000,256,5,23),(24000,512,7,33),(24000,512,3,17). 913,541 actual ticks before first medium exclusion or horizon, 9,013 rejected root incidences, 56,504 accepted prefix samples, 23,156 high code steps, 69,666 low wall incidences, 11,084,581 independently replayed relay ticks, 56,504 exact wait-budget tests, 56,467 roughness-window checks, 1,491 full-horizon grid witnesses, 34,322 replay ticks checking grid positions. All assertions passed; sample counts include nested prefixes and overlapping slabs. Finite proxy only, no test of asymptotic density or sieve bound. The four full-horizon populations are 81,315,731,364; distinct witness centers 66,172,278,273, max observed grid fiber3,6,17,3. These numbers cannot be extrapolated.

Run: node research/time-reversal/global_reverse_audit.mjs and node research/time-reversal/relay_reverse_audit.mjs. Both actual ECMAScript functions executed, exact source readback, no separate Node process or Lean kernel run. No main/sibling mutations.

Next: test the real near-3/11 seed geometry for high/medium/low relay budget distribution; replace worst-case Q offset cost by an average code or joint count for actual occupied relay offsets (R2 is a first global alternative); try to derive an actual near-square scale-gap lower or use this reverse bound as a cheap-survival component rather than imposing an impossible sparse support hypothesis. Formalize section1 and the disjoint calendar-rank budget with narrow Lean modules. A raw signed discrepancy telescope is ruled out by section2; an event/relay-level transport remains viable. Twin infinitude and original conjecture remain open.
