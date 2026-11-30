# Direct zero landing in reset-staged Negative MIN

2026-11-30 JST. Independent exploration, not a proof of twin-prime infinitude. Parent: Astra #14 checkpoint 80f9879c06587740ac0faa0a8275b3d7997a6832. No changes to previous research or Lean.

## Exact formulation and paper reduction

For positive A in 6Z let p(A)=min(lpf(A−1),lpf(A+1)). Start at x=A, n=3−A/2, fix cutoff p=p(A). At next arrival t=n+1, take least odd prime q<=p dividing gcd(t,x+1) for even t or gcd(t−2,x−1) for odd t; idle if none. On firing x decreases by q−1. Stop when neither neighbor has a prime factor <=p. Call terminal F(A); F(0)=0. The first firing has label p. At a nonterminal plateau, any allowed neighbor factor q gets a gate within 2q ticks, so the process terminates as x is nonnegative even and strictly decreases on firing. Terminal positive positions are multiples of 6 and satisfy p(F(A))>p(A). This is reset-staged MIN, not increasing-cutoff chronological MIN or the original A166944 record conjecture.

Let G={A>0:6|A,F(A)=0}. G contains sources with arbitrarily large p(A): start from P_w=2 product of odd primes <=w (w>=3); both neighbors are coprime to all primes <=w, so p(P_w)>w. Iterate F, resetting the clock each time; strictly descending positive positions must reach 0. The last positive B has p(B)>=p(P_w)>w. Thus G infinite unconditionally.

If A−1 and A+1 are prime then p=A−1, first move lands at 2 and the next moving label 3 lands at 0. Conversely, if either neighbor composite then p²<=A+1. Hence showing F(A)=0 implies A+1<p(A)^2 for all sufficiently large A is sufficient for twin infinitude. Even showing p(A) bounded on non-twin members of G suffices. The converse is OPEN. A bound A≪p^(2−epsilon) for all direct zeros would suffice but is stronger than needed. At full cutoff all positive terminal positions are twin centers, except boundary conventions; under finite twins there can be finitely many positive terminal centers, not necessarily none. The primorial iteration avoids those with bounded p and establishes the reduction without assuming all tags go to zero.

## Verified finite experiment

Compile and execute from repository root:
```sh
g++ -O3 -std=c++17 -Wall -Wextra -Werror research/direct-zero-landing/gateway.cpp -o /tmp/min-gateway
for R in 300000 1000000 6000000; do /tmp/min-gateway "$R"; done
```
Actual local re-run 2026-11-30, exact source blob c9f90917a48d1368bbf7f4e3e7576d3cbfd3178f (remote readback matched local Git blob). SPF table through R+1, every positive multiple of 6 <=R, event calendar selects earliest arrival then least label. GCD tick oracle checks terminal equality for A<=6000 (1000 roots, same SPF table). Also asserts first label p and nonnegative arrival heights.

| R | roots | twins | direct zeros | non-twin direct zeros | missed twin zeros | largest direct zero |
|---:|---:|---:|---:|---:|---:|---:|
|300000|50000|2993|2993|0|0|299700|
|1000000|166666|8168|8168|0|0|999960|
|6000000|1000000|37915|37915|0|0|5999922|

These finite observations do not establish the converse for any larger A; no Lean proof. Earlier first-pass experiment reproduced exactly. Code is a bounded exploratory audit, not an arbitrary-size integer engine.

## Height budget and local conductor (paper derivations)

At any arrival of label q with epsilon=0 (even t) or 2 (odd t), M=x−epsilon is divisible by 2q and S=2t+x=2qj+3epsilon. Initial S=6. S>=0 always: before a firing S>=0, so after waiting at least one tick S>=3−q; the negative residues allowed by S=0 or 6 mod 2q lie below that lower bound (including q=3). Idles raise S. For waiting time tau since previous move or initialization, delta S=2tau−(q−1); tau<=2q. Define fast if tau<=(q−1)/4. Fast displacement consumes >=(q−1)/2 of height, slow displacement produces at most 5(q−1) because q>=3. If G_f,G_s are the sums of q−1, then G_f<=12+10 G_s; at F(A)=0, G_s>=(A−12)/11. At a slow source every neighbor prime factor r>(q−1)/8, since a factor at most (q−1)/8 would force a gate within (q−1)/4 ticks.

Low-only block using q<=w has displacement <=B=P_w−2: multiples of P_w have no eligible low factors; jumps cannot cross such a barrier (a q jump would require its source congruent ±1 mod q and source even). Take Q=sqrt(p), choose w growing so B=o(Q), e.g. w=small constant times log p via Chebyshev. Let k_s count high q>=Q slow firings, k_m count w<q<Q firings, k_f count high fast firings. Low-only total displacement D<=B(1+k_s+k_m+k_f). High fast gain F<=12+10(Slow+Middle+D) by height; total A<=12+11(Slow+Middle+D), with Slow<=p k_s, Middle<=Q k_m, k_f<=A/(Q−1). Absorb 11BA/(Q−1) for sufficiently large p, yielding A<=24+22B+24p k_s+24Q k_m (the earlier stated 26 in place of 24 is harmless). Consequently non-twin direct zeros with A>=p²−1 require k_s≫p or k_m≫p^(3/2). This is a necessary condition, not an exclusion of those long histories. Last jump into 0 has source q−1 and even arrival t multiple of q.

## Open research direction

Target exclusion/bounded p of non-twin direct zero sources; or weaker contradiction via existence of nonzero terminal with unbounded least neighbor prime. Re-examine exact reverse reachability from 0 with canonical start height 6, least-winner timing and cutoff p(A). Seek an actual arithmetic obstruction to long paths, not just a count of possible words or static rough sites. Search for larger/constructed counterexamples and exploit special cases, including p near sqrt A and arbitrary A/p². Distinguish actual MIN from candidate reversal and generic descending repair. Do not assume the observed equivalence. Preserve earlier mass-inflow route as independent. Source of definitions: [Astra #14, actual clock and height](../uncertified-component-rank/README.md); general methods in ChatGPT-Context context/projects/ai-math-lean--dynamic-sieve-methodology.md.
