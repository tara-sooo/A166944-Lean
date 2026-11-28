# Forced buffer escape on the reverse macro HIGH population

Date: 2026-11-29 JST. Follow 8da7d458. This is a conditional dynamical consequence on the SAME optional-pair population, using its relative sieve. It is not a positive upward-transport estimate. No new distribution theorem is used.

Let L=log R, H=floor(sqrt(R)/L^B0) for fixed B0>0, Q=H/100, and K=floor(L^(3-eps0)) for fixed 0<eps0<3. Use a sufficiently large slab, and assume twin primes are finite. Let S_R and lambda=(r,q,long box) be those of 8da7d458, in either its fixed-word or adaptive-word version. Let z=n-q be the second HIGH landing. We count roots, not necessarily distinct terminal sites.

## 1. A rough-pair exclusion independent of actual reachability

For an even offset d in [0,K], consider both neighbors of z-d. If they are Q-rough then, under finite twins, at least one is composite and gives a prime pin t in [Q,sqrt(2R+O(1))]. This pin exceeds every old polynomial label and is distinct from all compact/base pins. With lambda and t fixed the v progression has modulus M_lambda t. The exponent budget A+B+.5 has a fixed margin in every row of 8ea7828a. The relative integer upper in 8da7d458, with the same truncation of old source factors, applies without any cheapness or trajectory hypothesis.

At d=0 both forms coincide with the optional pair, and we do not gain two extra roots. At d=2 precisely one form is new. At all d>=4 both are new: earlier source centers exceed z by at least q-1, and v=0 is the form n, also strictly above the relevant shifted constants. The extra roots are distinct except at determinant primes; their relative contribution is <=(log L)^C/L^j for j=0,1,2 respectively, with no log-log loss needed for j=0. Multiplying by the reciprocal sum of t, O(log L/L), and summing over lambda gives the total bound

    O(S_R log L/L) + O(S_R (log L)^C/L^2)
       + O(S_R K (log L)^C/L^3) + o(S_R)
     = o(S_R).

The error sum is power-small because K is polylogarithmic. In particular, all but o(S_R) of the actual optional-pair roots have no Q-rough center ANYWHERE in the spatial interval [z-K,z] of even sites, not just on their actual path. The same calculation works after the first medium event u of 8da7d458: use the pin u, start at z-(u-1), and take all even offsets d in [0,K]. Both forms are new even at d=0, since u>4R^eta. The residual exponent slack is .001. The resulting exceptional root count is o(S_R) summed over the entire medium branch, whether or not the medium branch has a positive proportion.

## 2. Actual exit time from those buffers

At every center in an excluded buffer there is a prime factor p<Q of at least one neighbor, so the next firing takes at most 2p<=2Q ticks. This is a calendar bound, not an independence or density assumption about the next winner. Every actual firing decreases the even center by a positive even amount. Thus the actual trajectory exits the buffer in finitely many firings. Let G<=K be the gain just before its first exit event. Apply the completed-event wait bound W<=17G/8+395/12 to those preceding completed events. Add the wait for the exit event. The actual exit occurs within

    17K/8 + 395/12 + 2Q

ticks of the landing. All heights up to and including that exit are at most the initial landing height plus this elapsed time, because h=h_initial+w-g/2. The second HIGH landing has height q<=R^B=o(H). The medium landing height is also O(R^B+R^Theta)=o(H), from the pre-event calendar upper and Theta<.5. Hence both buffer exits occur before first H, at elapsed time at most (.02+o(1))H from their respective landings. These arguments apply within the slab because the last jump is bounded by 2h_pre+3=O(H)=o(R) and all considered gains before the exit are small.

Consequently finite twins force a gain larger than K from almost every second landing, and also a further gain larger than K from almost every medium landing, BEFORE the near-square first-height record could occur. This is a statement about actual chronology, not about merely eligible edges or horizontal flux.

The same theorem gives a useful formulation of the relative sufficient condition: under finite twins, any proposed positive-proportion near-square transport from this source must go beyond the polylogarithmic spatial buffer even when its entire prefix is long and explicitly prescribed. It does NOT exclude a cheap total gain of order H, and cannot be iterated by recentering at arbitrary later sites without new information about their offsets or local factors. In particular it does not prove a positive proportion of large next labels or rule out the medium branch. No M85 or twin-prime proof. Paper deduction from the already recorded local-ratio checks and exact wait estimate; no new finite simulation or Lean verification.
