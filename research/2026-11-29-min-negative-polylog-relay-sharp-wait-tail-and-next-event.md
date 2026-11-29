# Averaged mixed-cutoff tail after polylogarithmic positive relays

2026-11-29 JST. Issue #10. Continue 82cb1a62 and 4ffe0ecb. On the NEW .272685--.272700 plus HIGH cohort with a label-three gateway and fixed J positive log-power relays, sharpen the upper of the final waiting tail by averaging singular factors over all actual label variables. Combine with the preceding lower to obtain a positive population with both a lower AND an upper on the final full wait, followed by an actual additional event whose prime label lies between explicit log-power cutoffs. A new sparse twin test follows on the same family. No late survival lower to a polynomial height is obtained.

## 1. Family and mixed upper at fixed label tuple

Use the root family of 82cb1a62 sections 3--4, with L=log R, ell=log L. The short r is a prime in [R^a,R^A], a=.272685,A=.272700; v is a long prime, and rv-2 is rough to 4R^b, b=.272702. After the actual first HIGH at X=r(v-1), h=r, the actual plus 3 gives y=X-2, h=r+1. Then the J prescribed plus labels t_i in [L^Bi,2L^Bi] (fixed positive B1<...<BJ), t_i=1 mod fixed base, fire with positive increments as in that note. Put P0=prod t_i, g_j=sum_(i<=j)(t_i-1), g_0=0. At each of the J relay source centers y-g_j (0<=j<J) both neighbors are rough through Z=L^B except their one designated prime pin; retain exactly these conditions and the two old forms v,rv-2. All pinned-prime units are enforced in the lower; for an upper we may omit every prime dividing r P0 and any fixed base. Fix J,B and the B_i with B>BJ (J=0 is allowed, P0=1). The last landing is z=y-g_J.

Suppose a true path with these labels has no further move for at least T ticks after its arrival at z. Both z+-1 have least prime factor >T/2 (every spatial factor has an eligible calendar within 2p). We count such roots, not distinct endpoints. Fix r,t_i. The spatial pins are a single residue of v modulo P0, since r is invertible at every t_i for sufficiently large R. Upper-sieve in this progression for the two old forms through a small fixed power R^eta, the 2J intermediate forms through Z, and the two last forms through min(T/2,R^eta). Take T>=Z and eta sufficiently small. After multiplying the first form v by r at primes other than r, the distinct shift list is
    0, -2, -r-g_j-3, -r-g_j-1   (0<=j<=J).
All differences are nonzero for sufficiently large R because each gain gap is much larger than 2 and r dominates all polylogarithmic gains.

Use a clipped integer Selberg square upper at fixed root exponent u>0 with eta sufficiently small in terms of u,J. The normalized mean ratio is bounded: log-jump mean <=4eta+o(1) since the intermediate cutoffs are polylogarithmic; coefficients are bounded by the positive normalization. Uniformly over T>=Z the upper is
    O( R S(r,t)/(r P0 L² (log Z)^(2J) (log min(T,R^eta))²)
         + R^(2u+o(1)) ).
Here S can be taken as the product, over all nonzero pairwise differences D of the displayed shifts, of
    S_D=prod_(q|D)(1+C_J/q).
Indeed at primes beyond a fixed small base not dividing the difference product or pins, the active bad roots are distinct; the omitted determinant primes inflate the local product by at most this factor for fixed C_J. The omitted r,t_i factors are bounded uniformly because their number is fixed and they tend to infinity. The constant and remainder are uniform for T>=Z, including T near sqrt R, since only min(T/2,R^eta) is used. Choose A+2u<1; number of raw tuples is polylogarithmic, hence summed remainders are power-small.

## 2. Average singular factors without a log-log loss

Let J be fixed. We claim
    sum_(r,t_i) S(r,t)/(r P0) << ell^(-J).
We may drop all fixed AP and label-conflict restrictions for this upper; use the full separated prime bands. The short prime reciprocal mass is bounded above and below by constants, and each dyadic t_i band has reciprocal mass comparable to 1/ell. Thus use their normalized product probability measure. By Holder with a fixed exponent equal to the number of nonconstant differences (or larger), it suffices to bound each S_D to this fixed power in mean. For any such power m0, use
    S_D^m0 <= sum_(d|D) mu²(d) K_J^omega(d)/d
with a fixed K_J (the local binomial expansion is bounded by 1+K_J/q).

Differences fall into the following exact classes.
1. Fixed nonzero difference 2 or its negative: bounded.
2. r+g_j+c up to sign, c in {-1,1,3}. Here the shift is polylogarithmic and independent of r. For d<=R^(a/2), BT on dyadic r boxes gives sum_(r=-g_j-c mod d)1/r <<1/phi(d), since the band has O(L) boxes and each box contributes O(1/(L phi(d))). A nonreduced class contains no prime r in the band (r>d). The Euler sum sum_d mu²(d)K_J^omega(d)/(d phi(d)) converges. For d>R^(a/2) the divisor bound gives the tail R^(-a/2+o(1)) for each r and each choice of smaller shifts. This is uniform in the tuple.
3. g_j-g_i+c up to sign, i<j, c in {-2,0,2}. Condition on all labels except t_j. The difference is t_j plus a fixed shift of magnitude o(t_j), because all earlier label exponents are strictly smaller. It is nonzero and comparable to t_j. For d<=L^(Bj/2), BT in the t_j dyadic band bounds the conditional reciprocal sum in the class by O(1/(phi(d) ell)); dividing by the band mass gives O(1/phi(d)). The same convergent Euler sum applies; larger divisors contribute L^(-Bj/2+o(1)) uniformly by the divisor bound at the polylogarithmic size of the difference.
All prime weights are positive, so conditional averaging over the other variables and then Holder proves the claim. It is important that the t_i range over dyadic bands of distinct fixed log-power exponents. For a fixed predetermined tuple without this averaging, a factor depending on log ell could remain.

Summing section 1, for every T>=Z,
    N_J(T) << R/[L² ell^(3J) (log min(T,R^eta))²] + R^(1-delta)
for some fixed delta>0. This upper includes twin endpoints and is uniform in T with all other parameters fixed. It concerns the retained intermediate roughness family, not all paths on the large HIGH.

## 3. Two-sided waiting scale and actual next event on the same roots

Use the actual lower of 82cb1a62 section 4 with the same fixed J,B_i,C0,B (if necessary choose B>C0+BJ+sum B_i+10). It gives at least
    c R/(L² ell^(3J+2))
roots with the actual relay word, all intermediate and terminal neighbor conditions, and final quiet time >=L^C0. The terminal pair is Z-rough, so its next label exceeds Z. Its full wait need not exceed Z/2 because the height is already large. We use ONLY the proved actual quiet time L^C0 from the first-discrepancy deletion.

Take a fixed D>B sufficiently large relative to the lower c and the uniform upper constant in section 2. Then T=L^D and log T=D ell, so
    N_J(L^D) <= C D^-2 R/(L² ell^(3J+2)) + power-small
is less than half the lower. This removes all roots waiting past L^D, including twins; the comparison is entirely unconditional. On the remaining positive population the true next event after the final landing occurs at a full wait in [floor(L^C0)+1,ceil(L^D)] (adjust integer endpoints by 1). Its label q exceeds Z because the two terminal neighbors have no prime divisor <=Z, including the older t_i. Original r is also impossible at this subpower displacement. It is a genuinely new prime relative to the prescribed labels.

Delete any next q>L^(D+10) (increase 10 if necessary). At each fixed r,tuple the terminal height is determined by the exact calendar, and during <=L^D ticks each possible clock factor is a nonzero odd integer of size O(r+L^D). There are O(L) prime divisors per tick. A new q not dividing P0 or r imposes a single spatial v pin independent of P0, costing O(R/(r P0 q)+1). Sum using bounded reciprocal r,tuple mass; raw tuple count is a log power. This deletes
    O(R L^(D+1)/L^(D+10) + R^A L^(sum B_i+D+1)),
which is o(R/(L² ell^(3J+2))). Consequently a positive population of order R/(L² ell^(3J+2)) executes the entire positive word, then an actual last wait in the displayed window, and then an ACTUAL further event with
    Z<q<=L^(D+10).
The event need not have positive net height increment, but its time and gain are polylogarithmic. This is a true same-root continuation; there is no substitution of another source after the quiet interval. Physical prefixes remain pairwise noncontacting after the same near-r deletion of 82cb1a62. For J=0 this proves a two-sided tail of order R/(L² ell²) for the actual waiting scale after label3, followed by a genuinely new log-power prime event. The lower and upper constants depend on the specified exponents; no universal exact asymptotic constant.

The suffix fresh-prime product through the newly guaranteed event is at most (prod 2 L^Bi)L^(D+10), hence polylogarithmic. In particular for any fixed beta>0 the cap exp(L^beta) persists through an actual elapsed time at least L^C0 on this sparse near-density population, not just through the earlier typical time c L^(2beta). A sufficiently slow diagonal makes C0,J grow without bound, with R L^(-2-o(1)) roots, all gains/times/prime products subpower (and log product=o(L^beta) for each fixed beta, by selection of thresholds). This lower is for a different .2727 cohort, not the .2856 source; it does not contradict Round5's much later subpower rank/product exit. The roots explicitly retained here do eventually move and are not the no-further-move near-square successes.

## 4. Direct terminal test retaining the intermediate roughness

For any fixed 0<xi<1 set H_xi=floor(sqrt R exp(-L^(1-xi))). Ask for a true first H_xi after the entire prescribed word, with no additional event before H_xi. The terminal idle has length (1-o(1))H_xi since r<=R^.2727 and prescribed gains/times are polylogarithmic. Both final neighbors are H_xi/5-rough. If not a twin, one neighbor has a prime divisor t in [H_xi/5,sqrt(2R+1)]. This prime is distinct from r and all prescribed t_i and gives an extra independent v pin. Use the same mixed upper with cutoff R^eta at the terminal pair, and extra factor 1/t. The omitted t-local factor is bounded uniformly; singular differences are unchanged. Sum reciprocal t over the narrow near-square interval, O(L^-xi), and use the averaged bound of section 2. With A+.5+2u<1 the summed error including t remains power-small. Thus
    all near-square stationary successes << R/(L^4 ell^(3J)),
    non-twin near-square stationary successes << R/(L^(4+xi) ell^(3J)).
This improves a crude determinant-factor estimate and keeps the log-log loss of the whole actual word. In particular an actual lower omega(R/(L^(4+xi) ell^(3J))) along unbounded slabs suffices for infinitely many twin primes. Relative to a selected population of size comparable to R/(L² ell^(3J+2)) at the guaranteed quiet scale, the required continuation fraction is omega(ell²/L^(2+xi)). For xi=.6 the absolute threshold is omega(R/(L^4.6 ell^(3J))). At H=floor(sqrt R/L^C1), C1>0 fixed, the non-twin reciprocal sum becomes O(ell/L) and the threshold omega(R/(L^5 ell^(3J-1))) (equivalently omega(R ell/(L^5 ell^(3J)))). No actual lower of these late stationary successes is proved. The finite wait exit in section 3 is on a selected positive family and does not exclude the rare exceptional roots at this smaller threshold.

## 5. Status

This note is a fixed-dimensional CRT upper and a composition with the actual lower of 82cb1a62. The above-quarter lower inherits Zheng's preprint and its sieve decomposition, not a new proof of the distribution theorem. The averaged singular-factor argument uses only elementary divisor expansion, BT, and the fixed positive polynomial/log-power band separations. The exact clock and pin arithmetic was exercised in 7df57d4f; no new finite experiment is represented as an asymptotic verification. No independent specialist review or Lean build. .2856 polynomial waiting, .35, M85 and twin proof remain open. Main/core/siblings unchanged.
