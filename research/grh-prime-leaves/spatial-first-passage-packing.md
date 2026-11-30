# GRH lane IV: prescribed first labels and spatial first-passage packing
2026-12-01 JST. Dirichlet GRH assumed throughout. Paper-level derivation only; no Lean verification, novelty claim, or proof of twin infinitude. Independent conditional branch. Builds on the GRH prime AP estimate and fixed-dimensional fundamental lemma sourced in README.md and lanes II–III (f94b628dd437f9c173aec1360412d5b42f9704f1 and 6a2d43407a48f1944fdd74e410d677ce1fa6519e). The new estimate avoids enumerating any post-initial label history.

## 1. Prescribed first-label population
Fix 0<epsilon<1/2 and an odd integer m=2k+1>=5. Let I subset [X,2X], length H>=X^(1/2+epsilon). Fix r0>2m+5 and P0=product_{r<=r0 prime} r. Choose one phase a mod P0 with a=12 mod30 and a avoiding 0,+/-1,+/-2 mod every prime 7<=r<=r0. Such a phase exists by CRT. In particular a-1 is a unit mod P0 and P0>2k.
Set D=X^(epsilon/4). Choose sufficiently small fixed beta>0 in terms of epsilon,m so beta<epsilon/4 and log D/log(X^beta) is sufficiently large for the fundamental lemma in every dimension through 2m+2. Fix 0<alpha<beta, z=X^beta, w=X^alpha/2.
For every prime q in [X^alpha,X^beta], define C_q by B in I, B=a mod P0, B=-1 mod q, B-1 prime, and every B+j, -k<=j<=k, free of prime divisors r0<r<=z except the forced q in B+1. For sufficiently large X, q>2k+1, so q divides no other form in the block. The fixed phase excludes all small prime divisors of B+/-1. Thus p(B)=q and B is non-twin (B+1>q and divisible by q), independent of the finite-twin assumption. All the C_q are disjoint.

For p=B-1, the fixed constraints p=a-1 mod P0 and p=-2 mod q are reduced classes. At each sieve prime r0<r<=z, r!=q, the m-1 non-prime forms forbid m-1 distinct nonzero residues of p. For squarefree d of these primes, the GRH prime-weighted count equals
  H (m-1)^omega(d)/(phi(P0)(q-1)phi(d))
  + O((m-1)^omega(d) sqrt X log^2 X).
All moduli P0*q*d are polynomial in X. The sum of the errors for d<=D is O_m(D sqrt X log^(m+1) X), negligible relative to H/(q log^(m-1) X), uniformly in q, by beta+epsilon/4<epsilon. The dimension-(m-1) fundamental lemma yields upper and lower bounds of order H/(q log^(m-1) X) for the prime-weighted count. Omission of q changes the Euler product by a bounded factor. Removing the log p weights,
  |C_q| asymp_{epsilon,m,alpha,beta} H/(q log^m X).
Summing the disjoint strata, Mertens gives sum_{X^alpha<=q<=X^beta} 1/q=log(beta/alpha)+o(1), and |C| asymp H/log^m X for C=union C_q.

## 2. Full reverse leaves in every prescribed stratum
No positive incoming label q'<=z is possible: the reverse pin is on B,B-2 or B+2 by lane I, ruled out by the phase and roughness, including the exceptional prime q (which divides B+1 and not these three forms). A larger incoming q' satisfies q'<=2sqrt X. Fix q' and its reverse pin. The compatible B form one AP mod P0*q*q', free length as order H/(q*q') >= const X^(epsilon-beta). Sieve the m initial forms and the two source forms B+d(q')+/-1 at r0<r<=w. All these m+2 offsets are distinct for large X; both pin primes exceed w. At good primes, the full m+2 local exclusions apply. Collision primes divide a nonzero product of differences of polynomial size. The loss against independent factors is <= prod_{r|Delta,r>r0}(1+A/r) << (loglog X)^A for a constant A depending only on m: split at log X, use Mertens below and at most O_m(log X/loglog X) large prime factors above. Apply the upper fundamental lemma at level D; remainder O_m(D log^(m+2) X) is negligible relative to free length/log^(m+2) X. Sum over two pins and q' using sum_{z<q'<=2sqrt X}1/q'<<_beta 1. The non-leaf count in C_q is
  << H/(q log^(m+2) X) * (loglog X)^A
  = o(|C_q|),
uniformly in q. Let C_leaf be the union after this deletion; it retains 1-o(1) of each stratum and of C. No assumptions about future merges.

## 3. Close first landings: exact distance energy without transcripts
Write S(B)=F(B)=B-d(q) for B in C_q. Define E_R as the number of ORDERED pairs of distinct seeds in C with |S(B2)-S(B1)|<=R, 1<=R<=X^alpha.
If q1=q2, the two seeds differ by a nonzero multiple of P0*q1, so the same is true of their landings and no such pair occurs.
For q1!=q2 set h=B2-B1. Necessarily h is a nonzero multiple of P0 and
  |h-(d(q2)-d(q1))|<=R.
In particular |h|<=3X^beta for large X. Because P0>2k, the two sets of m offsets j and h+j are disjoint. For fixed q1,q2,h the pins on B1 define one AP mod P0*q1*q2. Free length as order H/(q1*q2) is polynomially large. Sieve all 2m forms at r0<r<=w, so both exceptional q primes are above the cutoff and no omission is needed. Collision primes r>r0 divide
  Delta(h)=prod_{t=-2k}^{2k}(h+t),
which is nonzero. Choose a sufficiently large fixed A=A(m) and define S_h=prod_{r>r0 prime, r|Delta(h)}(1+A/r). The upper fundamental lemma at D yields
  #pairs with fixed q1,q2,h << H/(q1*q2 log^(2m) X) * S_h.
Indeed local collision factors cost at most (1-1/r)^(-2m)<=1+A/r and the remainder O_m(D log^(2m-1) X) is absorbed uniformly.
Crucial averaging step: uniformly over any interval J of h of length 2R within [-3X^beta,3X^beta],
  sum_{h in J, Delta(h)!=0} S_h <<_m,beta R+(loglog X)^A_m
for some fixed A_m. To see this, split the singular product at y=log X. Large factors have bounded product since log|Delta(h)|=O_m(log X) and each large prime is >=y. Expand the small factors as sum_{d|prod_{r0<r<=y}r, d|Delta(h)} A^omega(d)/d. For squarefree d the polynomial has at most (4k+1)^omega(d) roots mod d by CRT. An interval of length 2R contains at most that many times (2R/d+1) solutions. Thus the main terms sum to at most
  2R prod_{r>r0}(1+A(4k+1)/r^2) << R,
and the errors sum to at most prod_{r<=y}(1+A(4k+1)/r) << (log y)^A_m by Mertens. It is harmless to include polynomial zeros in each finite-divisor congruence count while the original singular product excludes them. This argument does not require d<=R, and has no dependence on actual event history.
Summing h using this average and q1,q2 with bounded reciprocal sums gives
  E_R << H/(log X)^(2m) * (R+(loglog X)^A_m).
The same estimate upper bounds close pairs in C_leaf. All implicit constants can depend on the fixed parameters, not on q,h,R,I.

## 4. Two distance-based packing consequences
For any fixed 0<eta<m and R=(log X)^(m-eta), E_R=o(|C|). Delete every seed participating in a close pair and every non-leaf. The surviving 1-o(1) fraction has mutually separated first landings by >R. Their full actual vertex paths clipped to the closed intervals [S(B)-R,S(B)] are disjoint, without any bound on number of events, labels, reused primes, or CRT transcript length. No path can hit another initial seed since those are full reverse leaves. The initial large jumps themselves may spatially overlap as intervals; no assertion of disjointness of drawn edges is made.
For general R in [1,X^alpha], including R=X^gamma with fixed 0<gamma<=alpha, form the graph on C_leaf with an edge when two landings are within R. If N=|C_leaf| and e is the number of unordered edges, the independent set lower bound N^2/(N+2e) follows by taking local minima in a uniformly random vertex ordering and applying Cauchy-Schwarz to sum 1/(1+deg). Hence there exists a subset with separated landings of size
  >= c H/(log^m X+R+(loglog X)^A_m).
For polynomial R this is >=c H/R. The associated disjoint spatial strips of length R cover a positive fraction of the slab (up to shifts by at most X^beta+R). This is the correct order in R for disjoint strips, not a claim about maximum vertex-disjoint paths without spatial separation.

## 5. Finite-twin transport consequence and limitation
Assume finitely many twins, and take X sufficiently large so their centers all lie below X-X^beta-R-2. Then every selected genuine tag descends through the bottom boundary of its strip before terminating. The monotone path clipped to the strip has exactly R of downward spatial displacement, counting the first-exit edge only up to the strip boundary. Its actual edge sources through that crossing all lie inside its own strip. Distinct selected strips thus have distinct edge sources, although first-exit edges may land outside the strip or jump over other strips. In particular the polynomial-R packing yields >=c H total clipped displacement from distinct actual edges. For any T>=1, either at least half the selected paths have a label >T before exiting (>=c H/R distinct large-label edge sources), or the remaining paths with steps <=T+1 require >=c H/(T+1) distinct edge sources. This is a distance-based first-passage dichotomy, not a contradiction.
The key unresolved issue is the distribution of large first-exit jumps and mergers *after* leaving these strips. The bound does not prove that the tags stay distinct along macroscopic total descent or that a large exit jump is improbable over a polynomial interval. For a direct union over the R possible shifts, the usual two extra rough forms give only a log^-2 saving, insufficient for R polynomial. Arbitrarily large fixed m permits arbitrarily large fixed logarithmic-distance windows with near-full population, but it does NOT permit m growing with X without a separate uniform sieve argument. Sparse polynomial packing costs a factor about log^m X/R in the retained population. No conclusion GRH=>twins is obtained. No changes to unconditional branches or Lean source.
