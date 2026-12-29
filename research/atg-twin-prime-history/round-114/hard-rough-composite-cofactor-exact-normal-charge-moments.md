# Exact normal-scale absolute history moments on the genuine hard-rough composite cofactor

We improve the R74 raw actual-prime charge bound on the hard-rough composite cofactor itself. The earlier general AP bound has scale x/(L phi(d)), one logarithm larger than the hard-rough source scale. When the true cofactor is composite and all its prime factors are polynomial-high, its complementary cofactor in a factor incidence is itself hard-rough. Exploiting this in the real two/three-prime upper-sieve second moment gives the exact normal history-charge scale on the smaller actual carrier, without assuming true-prime conditional independence. The prime residual branch has no such free hard-rough cofactor and is treated separately.

This is a new upper, not a proved positive signed prime isolation. It specifies the exact conditional tail input that would distinguish the two genuine branches of the new hard-rough P1/P2 residual source.

## 1. Observable, parent and statement

Use the completely additive compensated zero-slope observable G of R55--R74, with |G(r)|<=C_G log r on actual primes and the external analytic moment inputs recorded there. In particular for each fixed even m, on actual prime dyads of log-height v,

    E_prime |G(r)|^(2m) <<_m v^m.

The statement below relies on this prime moment theorem only, not on distribution of G conditional on the current parent being prime. These are the same dependencies as R74, not a new unconditional prime central limit theorem.

For any six-unit integer n define its absolute literal-factor charge

    A(n)=sum_{r|n true prime} v_r(n)|G(r)|.

Fix alpha_0>0, theta<1, and D0<infinity. Let d<=x^theta be a six-unit positive integer with d/phi(d)<=D0 (in particular a product of one or a fixed number of polynomial-high designated genuine primes meets that condition). Consider actual positive integers n with

    p=d n-2 true prime in [x/2,x-2],
    P^-(n)>x^alpha_0.

The other fixed shift +2 is handled identically. No relative prime count on an individual d is assumed. Write L=log x and

    S_d=x/(phi(d)L²),

the natural hard-rough parent scale. For every fixed even m>=2,

    sum_{such actual p, n composite} A(n)^m
                       <<_{m,alpha_0,theta,D0,G} S_d L^(m/2).   (1)

This differs from the R74 arbitrary-cofactor bound x/(phi(d)L)*L^(m/2) by the full extra logarithm of the hard-rough condition. It holds on every actual composite residual n in this carrier, not merely on n=P2. Prime powers are allowed; bounded multiplicities follow from the polynomial rough floor. For n prime the same argument below does not claim (1); a simple high-moment estimate gives the weaker but arbitrarily small fixed exponent loss

    sum_{such actual p, n prime} |G(n)|^m
                       <<_{m,epsilon,...} S_d L^(m/2+epsilon)   (2)

for every separately fixed epsilon>0.

## 2. Real rough small factors in a second moment

Every actual prime factor r|n is >x^alpha_0. Since n<=2x/d, it has only a bounded number of literal factors, including multiplicities. Thus A(n)^m is bounded by a fixed constant times the sum of |G(r)|^m over its distinct true prime factors. For composite n, write n=b r. Then b>1 is itself x^alpha_0-rough, hence b>x^alpha_0. Split b into fixed ratio dyads [B,2B), and put Q=x/(d B). On a contributing block B and Q are at least fixed positive powers of x. Let F_(d,B)(r) count the actual hard-rough b in that dyad for which p=d b r-2 is a genuine prime in the slab, taking r true prime in a containing fixed-ratio interval of height Q.

We prove the raw bound

    sum_{r true prime} F_(d,B)(r)^2
                     << Q ( B/L³ + B²/L^5 ).                    (3)

Expand the square into b,b'. For b=b', the two genuine prime forms r,d b r-2 are tested; otherwise the three forms r,d b r-2,d b' r-2 are tested. All true primes are at fixed polynomial heights, and the elementary fixed-dimensional upper sieve on the free r interval gives respectively

    O(Q/L²) * J(d)J(b),
    O(Q/L³) * J(d)J(b)J(b')J(|b-b'|),

with a fixed J(t)=prod_{l|t,l>3}(1+C/l), by the distinct-root argument of R74. The actual coefficients d,b,b' determine these exceptional-prime factors; no averaged singular series applies to a different p variable. The assumed d/phi(d) bound implies J(d) bounded uniformly, since log(1+C/l) <= C'/l. Every hard-rough b has a bounded number of polynomial-high factors and hence J(b) is uniformly bounded too.

The upper for hard-rough b in the B dyad is O(B/L), by the elementary one-form sieve to a sufficiently small fixed power below x^alpha_0. This gives the asserted diagonal contribution.

For the offdiagonal, we need the following genuine mean over rough b,b':

    sum_{b,b' hard-rough in [B,2B), b!=b'} J(|b-b'|)
                                      << B²/L².                (4)

Expand the positive squarefree-divisor formula

    J(t)=sum_{e|t, e squarefree,(e,6)=1} C^omega(e)/e.

For e<=x^(alpha_0/2), all b in question are automatically units modulo e, since their prime factors exceed x^alpha_0. Fix each actual rough b. The number of possible rough b' congruent to b modulo e is

    << B/(phi(e)L).

The free progression length is at least B/x^(alpha_0/2), a fixed positive power; the same upper sieve removes one residue at each available prime below a suitably small polynomial height and its product is O(e/(phi(e)L)), giving precisely this bound. The total number of b is O(B/L), so the pair count at this e is O(B²/(phi(e)L²)). The sum over e of C^omega(e)/(e phi(e)) is finite by its absolutely convergent squarefree Euler product.

For e>x^(alpha_0/2) ignore the roughness and count the integer pairs with that nonzero difference, at most O(B²/e) since necessarily e<=B. The sum of their positive weights is at most

    O(B² sum_{e>x^(alpha_0/2)} C^omega(e)/e²)
                          << B² x^(-alpha_0/4),

by comparison with the convergent squarefree series of exponent 3/2. This is power-negligible relative B²/L². Formula (4) follows. Using it in the three-form upper proves (3). In particular it would not suffice to bound J(b-b') by its unrestricted ordinary mean, which would lose the two required logarithms.

## 3. Charge moments on the same hard carrier

On the actual prime r interval, since Q is polynomial-high,

    sum_{r true prime, r asy Q} |G(r)|^(2m)
                                      << Q L^(m-1).

Cauchy with (3) yields

    sum_{r true prime} |G(r)|^m F_(d,B)(r)
       << Q L^((m-1)/2) (sqrt(B)/L^(3/2) + B/L^(5/2)).

Relative to S_d>=QB/L², the ratio is at most a constant times

                  L^(m/2)/sqrt(B) + L^(m/2-1).

Since every contributing B>=x^alpha_0/2 up to constant dyadic endpoint choices, the first term is power-small when summed over all blocks. The second has O(L) blocks and so contributes O(L^(m/2)). Multiplying by the bounded literal-factor-multiplicity constant proves (1). We did not divide by an individual expected prime AP main or by an unproved lower on actual composite branches.

If n itself is prime, b=1 is the exceptional case for which no hard-rough cofactor density factor is available. The elementary actual two-form upper on n,p=d n-2 gives O(x/(d L²)) such rows. Apply Hölder on these real q prime rows with an arbitrarily large fixed power R (choose it so mR is an available even moment). The ordinary true-prime moment of G at height Q=x/d and this genuine pair upper give

    sum_{n true prime, p=d n-2 true prime} |G(n)|^m
       <= (sum_{n true prime}|G(n)|^(mR))^(1/R)
                    (#genuine pairs)^(1-1/R)
       << Q L^(m/2-2+1/R).

Choose 1/R<epsilon, proving (2). No true conditional normal order on the prime residual branch is claimed here.

The proof treats each fixed d uniformly. Therefore any nonnegative actual d weights may be summed, using their genuine hard-rough scale sum w(d) S_d; no independent random label law or cancellation of signed weights is needed. Marks of the new R108 two-band or R110 one-band sources meet the d/phi(d), exponent and hard-rough hypotheses. They are genuine supplied hard-rough positive sources on this same scale; an additional rare exact predecessor mask would reduce their normalization, and would require retaining those extra small-profile roots in the upper before asserting the same relative conclusion. We do not simply divide the unrestricted upper by the mass of an arbitrary rarer root mask.

## 4. Consequences for actual prime versus composite alternatives

On any of the supplied positive hard-rough sources with genuine lower mass at least c sum_d w(d) S_d, (1) implies

    mass(n composite and A(n)>T sqrt L)
                  <<_m T^(-m) sum_d w(d) S_d.              (5)

This is an exact conditional-scale normal-charge upper on the composite branch. Unlike the old R74 use on a hard source, it pays no extra factor L. In particular even a threshold T tending arbitrarily slowly to infinity gives o(1) of the actual natural hard-source scale for the composite branch. The simple prime residual bound (2) does not give that conclusion at arbitrarily slow T. This is a real quantitative difference in the proved bounds, not an assertion that the two actual distributions necessarily differ.

For a genuine hard-rough P1/P2 residual source, an independently supplied subset of natural comparable mass whose residual has |G(n)|/sqrt L tending to infinity would then force a positive proportion of the **prime residual** alternative; since |G(n)|<=A(n), the composite alternative would have negligible mass by (5). If the source is weighted more rarely, its needed positive tail must beat the explicit right side of (5) at that same absolute normalization. For a fixed power threshold T=L^delta, any fixed inverse-log density exceeding the sufficiently-high-moment upper would work. But existing moderate-deficit constructions use marked negative children, whose harmonic rarity and remaining positive mass do not automatically surpass this composite charge tail. Selecting a negative marked factor from a different branch is not an independent lower on the entire unknown cofactor G(n).

In particular the new componentwise upper is not a positive supply of that tail, and is not by itself evidence that the prime residual has larger actual fluctuations. If n prime in the one-pin source, the original N has two true prime factors, not necessarily itself prime. If d=1 is used on an original true Chen P1/P2 neighbor, a prime n is a true twin endpoint; the required independent positive hard-rough tail lower on that exact population remains missing. These distinctions are necessary when using a true-prime history observable whose value on a genuine terminal is itself constrained. The new estimate can also serve as a conditional composite-residual budget in a fixed genuine marked tree, but neither all residual labels nor all endpoint costs may be silently replaced by their marginals.

Thus the new gain is an actual absolute normal-charge moment bound **at the correct hard-rough composite mass scale**, using both rough complementary factors in the physical second moment. There is still no new positive prime-only mass, or proof of either conjecture.

