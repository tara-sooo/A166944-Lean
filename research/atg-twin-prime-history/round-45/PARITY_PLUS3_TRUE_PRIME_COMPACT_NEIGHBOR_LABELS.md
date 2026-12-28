# R45 short supplement: a positive compact large-prime-label sector on the same true-prime cohort

Retain the true full-A +3 cohort of the main R45 note: N=2u+3 prime in the fixed class mod Q=6M, P=N-2 w-rough, w=L^a_w. Its weight B is comparable to X_A/(phi(Q)L log w) by R44 and the actual upper in R45. One may keep the original squarefree 2u condition; it only affects the actual lower B, already available. This note concerns factors of the actual P and imposes no primality or fixed-power roughness on P itself.

There are sufficiently small fixed delta, epsilon>0, depending on the original geometry and the positive R44 lower constant, for which

    sum_{true cohort, some prime q|P with x^delta<q<=x^(1-epsilon)}
                     a_x(u) >> B.                                  (1)

In particular this entire subpopulation has P composite. Many distinct actual prime labels in that compact power range are realized, although no prescribed individual high label is claimed.

## 1. Exclude the small-largest-factor sector

The proof of the R45 pointwise pin upper applies unchanged to a single prime power q^j<=x^{delta_0}, q>w, since the actual progression modulo Q q^j is still a reduced class and only its prime q is removed from the upper sieve. Thus its mass on the true cohort is at most C B/q^j. Choose 2delta<delta_0.

Among rows with every factor q<=x^delta, a row having q^j>x^delta for some q^j|P has a minimal such power with j>=2 and q^j<=x^{2delta}. Their union costs o(B): the reciprocal sum of all prime powers q^j>x^delta, j>=2, is O(x^-delta/2) by splitting at q=x^{delta/2} and summing the geometric tails. On the remaining rows all prime powers dividing P are <=x^delta. The exact identity

    log P = sum_{q^j|P, q prime, j>=1} log q

and the prime-power pin upper bound give their weight times (L+O(1)) at most

    C B sum_{q^j<=x^delta,j>=1} (log q)/q^j <= C B (delta L+O(1)).

Here P~x, the j>=2 reciprocal-log sum is bounded, and the prime j=1 sum uses the ordinary Mertens prime-log estimate. Taking fixed delta sufficiently small leaves, for example, at most a quarter of B in the whole small-largest-factor sector. No numerical smooth model on the true prime cohort has been assumed.

## 2. Exclude the near-size prime-factor sector

If a true prime q|P exceeds x^{1-epsilon}, write P=tq with 1<=t<=4x^epsilon; t is itself w-rough (including t=1). Use again the exact original designated-prime-slot deletion u=V_0 r, with r actual prime on its positive-power band and Y=x/V_0>=x^{c_0} on nonempty support. For a fixed t the condition t|2V_0 r+1 is impossible unless (t,V_0)=1, and t is coprime to Q because P is in its fixed unit class. It gives one reduced r progression modulo Qt jointly with the fixed class. The actual free interval has length comparable to Y/(Qt), still a positive power uniformly for fixed epsilon<c_0/4.

On that progression three true primes are tested:

    r,       N=2V_0 r+3,        (2V_0 r+1)/t.

The last is exactly q on the counted row, an integer on the progression. At p outside QtV_0 the three zero roots are distinct for p>=5. At primes of t or V_0 there are fewer necessary tests (which may be dropped for the upper estimate), and the fixed class already passes 2,3,M. Sieve all three forms to a sufficiently small fixed power of the free interval, less than the true r and q sizes; the elementary upper block sieve and lattice error are paid exactly as in the R45 main note. Uniform main per fixed V_0,t is

    << Y/(phi(Q) t L^3) prod_{p|t}(1+C/p).

The prime factors of V_0 contribute 1+o(1) correction, the fixed class factors are absolutely bounded; thresholds may depend on M. This also covers t=1 (true twins). Sum the original nonnegative residual coefficient b_0(V_0)/V_0 << H_Q H_P and use X_A asy x H_Q H_P/L. The actual mass for the fixed cofactor t is therefore bounded by

    << X_A/(phi(Q) t L^2) F(t),        F(t)=prod_{p|t}(1+C/p).

Finally the elementary Euler upper, for w-rough t<=4x^epsilon, is

    sum F(t)/t <= prod_{w<p<=4x^epsilon}(1+O(1/p^2))/(1-1/p)
                 << epsilon L/log w

for every fixed positive epsilon and all sufficiently large x. The t=1 term is included. Hence all near-size factors q>x^(1-epsilon) carry total weight O(epsilon X_A/(phi(Q)L log w))=O(epsilon B), with constants fixed uniformly for sufficiently small fixed epsilon. Choose epsilon after those constants so this is also at most a quarter of B.

Removing these two real bad sectors proves (1). This uses the whole original A and the actual prime N mass, not an auxiliary partial-band event. For completeness, the number of distinct q labels attained in (1) is at least x^delta L^{-C_1} for fixed C_1: a fixed q>=x^delta has at most O(x/q+1) roots P in the ambient interval and the original weight is bounded by a fixed log power. The lower B>>x L^{-C_2} then gives this pigeonhole count. One can also pigeonhole into any fixed finite partition of the compact exponent range, without promising which bin is successful uniformly in x.

The label q need not be the least prime factor of P, and other factors may lie anywhere above w. No lower is claimed for the full positive-power rough gate, a specified individual q, a specified cyclic all-factor class, or twin primes. This is a positive genuine composite-neighbor label distribution rather than a substitute for the missing signed comparison.
