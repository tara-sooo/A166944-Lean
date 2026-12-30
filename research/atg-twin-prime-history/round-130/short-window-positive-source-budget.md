# Positive mixed-window source: which arithmetic lower is still absent?

This is a limited negative assessment of the attempted R130 direction, not another proof of the equivalence or a claim of impossibility. Keep R128--129's actual definitions:

    B(m) = [ordinary Collatz reaches 1],
    D(m) = [some actual lower twin label t divides m+1],
    S(m) = B(m) D(m),
    theta = 1 - product_{actual lower twin t}(1-1/t).

All products and labels here are genuine, not Chen substitutes. The R129 uniform small-label contribution to a window of length k is (theta+o(1))k, and a fixed upper excess in S would force eta*k distinct genuine twin divisors greater than k for some eta>0. The known R129 hyperbola upper already excludes excess when k >= X^(1/3+epsilon), X=N+k.

## 1. An attempted actual cofactor route in the remaining shorter windows

For n in (N,N+k], a large actual terminal hit has n=a t, t>k, with t and t+2 prime. Whatever the height N, the subfamily with a<=k^(1-epsilon) supplies only O_epsilon(k/log k) hits. Fix a. The permitted t are in an interval of length k/a >= k^epsilon. The ordinary two-form upper sieve for t,t+2 on that interval, with sieve level a sufficiently small fixed power of its length, has a location-independent upper bound O((k/a)/log^2(k/a)); both true prime values exceed the sieve cutoff because t>k, and the linear congruence rounding is uniform. Summing over a gives the assertion:

    sum_{a<=k^(1-epsilon)} k/(a log^2(k/a))
          <= (k/(epsilon^2 log^2 k)) * O(log k)
          = O_epsilon(k/log k).

This calculation is an upper only, but isolates where a hypothetical *positive* source from the cofactor switching must live: for every fixed epsilon>0, essentially the full excess must be provided by actual twins in the reciprocal intervals (N/a,(N+k)/a] with a>k^(1-epsilon). Their length is <=k^epsilon, often below one for a>k. This remains true at heights beyond the earlier cube-root cutoff. A direct short-prime-window lower, or a lower for a long range of ordinary prime cofactors, gives no simultaneous true-two-prime information on these narrow intervals.

At any fixed polynomial height X<=k^A the number of representations n=a q with q>k a genuine **prime**, ignoring its mate, is at most A k: one positive n<=X has at most A distinct prime factors >k. Therefore a positive excess would force at least eta*k actual twin successes among at most A k distinct-prime-divisor incidences on that same selected physical window. In particular this demands a nonvanishing conditional mate-prime fraction among those large-prime incidences. The usual natural-scale twin or Chen carrier estimates either concern total positive mass in long populations (with logarithmic ratios), or allow the mate to be composite; they cannot by themselves deliver this selected-window fraction.

For scale, over all N<=X with X>=k, the sum of the large-terminal-hit counts over windows is at most

    k sum_{n<=X+k} sum_{actual t>k, t|n} 1
       <= k(X+k) sum_{actual t>k} 1/t
       << X k / log k.

Thus the candidate excess locations already have upper proportion O_eta(1/log k) even with no restriction on height. This average is not a prohibition of existence of such locations; it identifies the rare-placement cost that a positive large-cofactor source would have to beat. The proof above makes no inference that the true success fraction inside an exceptional window is governed by a long-interval model.

## 2. Testing a direct transport using ordinary Collatz truth

An exact identity holds for actual odd m:

    T(m)+1 = 3(m+1)/2.

For every lower terminal label t>=5 the divisibility t|(m+1) is equivalent to t|(T(m)+1). Hence each actual label, not just a count, is preserved across this odd step. Moreover B(T(m))=B(m) for every m, so S(T(m))=S(m) on odd steps. In particular

    S(2u-1)=S(3u-1)        for every u>=1.

This is a genuine common recurrence, but it preserves an existing terminal label and cannot generate a new one. The even step changes m+1 to (m+2)/2, so it gives no corresponding fixed-label transport. Under ordinary Collatz truth B=1, the mixed signal becomes the terminal-divisor mask D, which already has the two scale invariances D(2u-1)=D(3u-1)=D(u-1) whenever the arguments are positive. Every finite palette of primes >=5 satisfies these same identities, including the known true label 5. Thus neither stepping relation rules out a finite palette.

Restricting to m=0 modulo the product P of any finite set of known actual labels eliminates their contribution to m+1. A new positive S observation there would certify a new actual twin label. However the attempted odd-step transport cannot take an old-label hit to this old-label-excluding progression while preserving its old label. The exact obstruction is divisibility, not a deficit of finite orbit words. Even with ordinary Collatz truth, no independent positive evaluation of S on that progression is provided by this recurrence or by arithmetic progression sufficiency.

## 3. Outcome

The attempted positive cofactor source requires a new lower or signed comparison for actual t,t+2 on the reciprocal lattice of a selected exceptional large-height short window (in particular not simply an unconditional sum over a). The attempted direct orbit transport only preserves already existing divisibility. Neither step supplies an unknown true terminal label. The cube-root upper result, the half-graph under bare infinitude, and the main R124 physical signed comparison do not provide that independent input. No new twin-prime lower or logical implication is claimed.
