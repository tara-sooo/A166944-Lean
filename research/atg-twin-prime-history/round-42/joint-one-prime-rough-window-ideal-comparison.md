# R42: moving one endpoint from roughness to genuine primality in the joint ideal comparison

This is a restricted actual-prime strengthening of R41's joint-small-power-rough-window-ideal-comparison.md. The other endpoint remains a small fixed-power rough integer; there is no second true primality assertion. It uses Dirichlet GRH and a stronger long-cylinder margin, and no primitive s>1 mask. The determinant-dependent true n/e conditions of the original Type II comparison are still not imposed.

Keep the exact fixed groups, group normalization, fixed-Q ideal family, ordinary profiles, windows, k-unit requirement and notation of the R41 joint note. Strengthen U²/Z>=x^c to
\[
                       U^{3/2}/Z\ge x^c                                      \tag{1}
\]
for fixed c>0. We take both quotient windows in [U,2U], assume U is polynomial height, and require all ordinary/group primes below y=x^sigma for sufficiently small fixed sigma. At the first endpoint require m=z/(vg) to be an actual prime, at the second require m'=(z+kD)/(v'g') to be y-rough. These are honest exact-count states as before. Denote the corresponding signed graph pairing by B_{P,R}. The local baseline for even k is
\[
 \mathfrak W(k;y)=\prod_{q\le y,\ q\nmid k}(1-1/(q-1)),
\]
and it is zero for odd k, in which case both odd endpoint multipliers cannot be simultaneously nonzero. With the same localized ordinary harmonic envelopes B_h,B'_h we prove, for any fixed epsilon,eta>0 and sufficiently small sigma in a compatible choice of palette,
\[
 |B_{P,R}|\le(\epsilon+C_\epsilon\eta+o(1))
                  \frac{Z B_h B'_h}{\log U}\mathfrak W(k;y).                   \tag{2}
\]
The coefficient is relative to this explicit envelope, as in R41, not to an independently prescribed smaller main. In particular one endpoint in the actual signed pairing really is prime, not a Cramér model. Its log-weighted version has the same statement with 1/log U omitted and a harmless change of the endpoint window coefficient.

## 1. Actual one-prime progression in a common CRT cylinder

Fix actual group lists g,g', ordinary pins v,v', and the auxiliary labels from the pattern. For good ordinary pins gcd(v,v')=gcd(vv',k)=1 and physical group bans, set a0=vg, b0=v'g', h0=gcd(a0,b0). The actual common CRT class has parameterization
\[
 z=a_0m,\quad m=m_0+(b_0/h_0)t,\quad
 m'=m'_0+(a_0/h_0)t,\quad
 (b_0/h_0)m'_0-(a_0/h_0)m_0=kD/h_0 .
\]
Both slopes are positive integers and coprime. The first affine form is a **reduced** prime progression with modulus B0=b0/h0: if q|B0, then its residue m0 is fixed and a unit, since q does not divide kD/h0. This uses the group free-label ban and good ordinary pins, exactly as in R41. The prime value m(t) lies in [U,2U]. Let N0=Z/lcm(a0,b0) be the containing CRT parameter length, and N the actual interval intersection length after mapping the common windows. Equation (1) and a0,b0<<Z/U give
\[
                      N_0\gg U^2/Z\ge\sqrt U\, x^c .                         \tag{3}
\]
For the true interval N, count m prime with log weight. The Dirichlet GRH AP estimate for this interval has main B0 N/phi(B0), error O(sqrt U log^C x), even for a short window (subtract prefix estimates). Uniformity is required only for polynomial moduli, as here. Since the actual B0 consists of high ordinary and group pins, B0/phi(B0)=1+o(1) uniformly, using their bounded slot-count / min-prime budgets.

To sieve the actual second form m', inspect each prime q<=y conditional on the first unit condition. When q divides neither slope and q does not divide kD/h0, the zero of m' is a nonzero residue of m and the conditional bad density is 1/(q-1). When q divides neither slope but divides kD/h0, that zero is already excluded by primality of m; the density is zero. When q|B0, the first form remains a unit and t mod q is uniform in the prime progression, so the second root costs 1/q. When q divides the other slope, the second form is a constant unit for good pins and its bad density is zero. These facts also describe the small-prime exceptions q=2 exactly. At all q outside group/ordinary pins, q|kD/h0 iff q|k; at group primes dividing D but not the endpoint products the possible change in root density costs a negligible Euler ratio. At any prime in the pinned palette the total ratio to the baseline is 1+o(1), uniformly as in R41. Thus the product of conditional local densities is (1+o(1)) mathfrak W(k;y).

Use R41's block upper/lower polynomials for the second rough form, now with conditional local densities <=1/(q-1) (or 1/q), with q=2 handled exactly. For sufficiently many fixed Bonferroni terms m_0, the normalized model error is <=eta. Their support is y^{4m_0+6} times a fixed wheel, below x^b for b<c/4 by choosing sigma small after m_0. For any squarefree d in this expansion, the second-root pin is one t class modulo d (or impossible; a redundant local root is handled exactly). Where it makes the first form divisible by q there is no actual large prime. For an allowed class of t, the corresponding prime progression modulo B0 d is reduced; its main yields precisely the product of the conditional local densities just stated. In particular at q|B0 the increase to modulus B0 q is a legal progression and costs phi(B0)/phi(B0 q)=1/q. Summing remainders O(sqrt U log^C x) over all d<=x^b, even with divisor-moment upper bounds, costs o(N0 mathfrak W(k;y)) by (3) and mathfrak W(k;y)>>1/log y for even k. Prime powers, if one starts from Lambda, have total O(sqrt U log² U) over [U,2U], likewise negligible after weighting and counting. Hence the actual one-prime/other-rough count in a window I is
\[
 \frac{|I|\,\mathfrak W(k;y)}{vv'\operatorname{lcm}(g,g')\log U}
 + O\left((\eta+o(1))\frac{Z\,\mathfrak W(k;y)}
            {vv'\operatorname{lcm}(g,g')\log U}\right).                    \tag{4}
\]
Here I is an interval of the z-coordinate intersection. Removing log-prime weights costs relative O(1/log U) uniformly over m in [U,2U]; alternatively use partial summation for varying bounded-window cutoffs. Formula (4) remains an error relative to the containing interval if the true intersection is short.

For bad compatible ordinary pins, the first residue may fail to be reduced; in that case there is no true prime m because all prime factors of B0 are below y<U. If it is reduced, the same block upper argument applies with the local degeneracies omitted, at most a 1+o(1) Euler enlargement (all omitted primes belong to the high pinned palettes). Replace vv' by lcm(v,v') and eta by O(1) for this unsigned upper. This covers the bad shared ordinary divisor contribution before it is removed. No pair of true prime progressions has been evaluated.

## 2. Bringing (4) into the same ideal comparison

The bad ordinary pin sums, good-product restoration, and repeated-label exceptions of R41 are unchanged. In particular no divisor of v or v' can cost a new unbounded factor at the good-pin main. The exact label normalization times 1/lcm(g,g') is exactly the reciprocal probability on shared labels counted once, source/unshared target, and auxiliary labels; the constant integrated absolute K cost pays the relative pin error in (4).

After summation over the actual ordinary profiles and the same physical label distributions, the replaced main divided by mathfrak W(k;y)/log U is exactly (3) of the R41 joint note with its two harmonic-window tests F,F'. Thus position Fourier, conditional averaging of the small shared labels and uniform big-group ideal norm give epsilon Z B_h B'_h. The actual block-sieve and CRT error contributes C_epsilon(eta+o(1)) times the same scale. This proves (2). One may swap prime and rough endpoints (use reversed pattern and conjugated test); the same proof and local baseline work.

The primitive-signed high modulus is still not present. Choosing a prime condition by shrinking y alone to a primality selector in the *other* endpoint is not permitted by the support budget. The same argument would need an actual two-prime asymptotic in short affine progressions to treat the joint prime-prime endpoint; PNT in AP only handles the one-prime/rough count. For a difference of an actual prime indicator and a suitably weighted small-power rough proxy, the rough-rough and mixed prime-rough components of such a fixed unmasked graph window are now controlled by genuine relative signed comparisons. The true prime-prime component and the original full determinant n/e masks are not controlled. This is a narrower identified arithmetic obstacle, not a twin-prime proof.
