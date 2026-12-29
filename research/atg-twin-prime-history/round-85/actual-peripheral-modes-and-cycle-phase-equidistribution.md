# Round 85: actual peripheral eigenmodes and statistical equidistribution of cycle phases

Write T(n)=(3n+1)/2 for odd positive n and T(n)=n/2 for even n. We use the actual R83/R84 synchronous affine coalescence theorem, not independent symbolic parity sequences as a substitute for positive integers. In particular, for every fixed integer c, outside O_c(X sqrt(loglog X/log X)) integers up to a fixed multiple of X, n and n+c have an actual common-time ordinary accelerated image. No ordinary Collatz convergence assumption is made.

## 1. Exact phases under dilation, outside the actual coalescence exception

Let g be any complex function on the positive integers with |g|<=1 and g(Tn)=lambda g(n), |lambda|=1. Every common-time merge T^j(n+c)=T^j(n) implies g(n+c)=g(n). Hence the finite shift exceptional sets above work simultaneously for all such g, even if g depends on X. Also

    g(2n)=lambda^{-1}g(n)                         exactly,
    g(3n+2)=lambda g(2n+1) = g(n)                 off the shift exception.

The translations needed to replace 3n+2 by 3n or 3n+1 fail only on O(X sqrt(loglog X/log X)) integers: restricting a density-one global translation statement to a fixed residue class costs at most a fixed factor in this absolute error. Likewise at 2n+1. Consequently on each compact J in (0,infinity), with f_X(t)=g(floor Xt) and epsilon_X=sqrt(loglog X/log X),

    || f_X(2t)-lambda^{-1} f_X(t) ||_{L1(J)} <<_J epsilon_X,
    || f_X(3t)-f_X(t) ||_{L1(J)} <<_J epsilon_X.    (1)

The two inverse versions follow by change of variable. This is statistical information about genuine integer trajectories.

For every subsequential weak-* limit f of these bounded functions on compact positive intervals, even with varying g but fixed lambda, (1) implies the exact a.e. dilation relations. On writing H(y)=f(exp y), H has period log 3 and H(y+log 2)=lambda^{-1}H(y). The Fourier coefficients on the log-3 circle therefore satisfy

    (exp(2 pi i k log 2/log 3)-lambda^{-1}) H_hat(k)=0.

Since log 2/log 3 is irrational, at most one integer k can satisfy this equation. It follows that every weak limit is zero if lambda is not in this countable resonance group; if lambda is resonant, every weak limit is a constant multiple of t^(2 pi i k/log 3). This is a restriction on weak limits, not a construction of an eigenfunction or a claim of full convergence. The result includes lambda=1, with constant weak limits (R84 component homogeneity). For each fixed nontrivial root of unity lambda, all such weak limits vanish; hence each proportional-window average is o(1), uniformly over these g.

## 2. Quantitative phase homogenization for actual entire components

There is a stronger formulation that does not sum individual Fourier coefficients. Let r>=2 be an integer. Consider the set of actual eventual-cycle basins whose least accelerated period divides r. Assign each cycle an arbitrary origin; for every n in its basin define its phase j(n) in Z/r0Z, r0 its least period, by the unique offset from that origin satisfying j(Tn)=j(n)+1. This is well-defined using the actual future orbit, and any common-time equality preserves both actual component and phase. All states outside this set can be represented by one additional symbol * fixed by phases. Let b(C,j) be *any* map to the complex unit disk on the component-phase state space; its value at * is arbitrary. Let R_k b(C,j)=b(C,j+k) and R_k b(*)=b(*). For each fixed proportional window I the proof of (1), with phases rather than scalar lambda, supplies:

    f_{b,X}(2t) approx f_{R_{-1}b,X}(t),
    f_{b,X}(3t) approx f_{b,X}(t),                  (2)

in L1(I) with error O_I(epsilon_X), uniform over r, phase origins and all bounded b. Indeed doubling subtracts one phase, and 3n+2=T(2n+1) adds it back. The exact coalescence witness is independent of b and r. Inverse dilations hold with the reverse phase. For a combined word of at most K multipliers in {2,3,1/2,1/3}, with final multiplier s=2^a 3^c and all partial multipliers in a fixed positive compact range, telescope (2):

    integral_I |f_{b,X}(s t)-f_{R_{-a}b,X}(t)| dt <<_I K epsilon_X.    (3)

All intermediate b have the same bound one.

We can approximate the identity multiplier with prescribed phase change. Let k be any of 0,...,r-1. Set alpha=log_3 2 and choose integers 1<=h<=Q and m with

    0<delta=|rh alpha-m|<=1/Q.

This is elementary pigeonhole approximation. Since 2^(rh) and 3^m differ by a nonzero integer (and m=O(rQ)), delta>=exp(-C rQ). With a signed integer j of magnitude O(delta^-1), the exponents a=k+j rh and c (chosen via the integral parts of k alpha and j(rh alpha-m)) satisfy

    |a alpha+c|<=delta<=1/Q,   a==k mod r,
    |a|+|c| <= C rQ exp(C rQ).

In detail, choose j so that adding j(rh alpha-m) nearly cancels the fractional part of k alpha within delta, then take c=-jm minus the relevant integer part of k alpha. The sign of j may be negative. Thus s is within O(1/Q) of 1. As in R84, order positive and negative log increments greedily so all partial products stay in an absolute compact range; when either sign exhausts, the remaining increments move monotonically toward the small final log s. Choose K=L^(1/4), L=log X, H=log L, and Q=floor(c0 H/r) for a sufficiently small absolute constant c0. If r<=c0 H/2 then Q>=2 and the word length is at most K for large X. Every component period in this state space divides r, so R_{-a}=R_{-k}.

The integral of f(s t) over a fixed I differs from the integral of f over I by O_I(1/Q), for every bounded measurable f: change variables and use the interval symmetric difference; no pointwise regularity. Equation (3) yields

    | average_I f_{b,X} - average_I f_{R_{-k}b,X} |
       <<_I K epsilon_X+1/Q <<_I r/H.              (4)

The arithmetic integer-window version adds O_I(1/X). This is uniform in k. Average (4) over *all* k mod r. For a component of least period r0|r this averages b(C,j+k) exactly over its r0 phases. We have proved an actual total-variation estimate:

    || law_X(C,j) - law_X(C) times the uniform phase in C ||_TV
       <<_I r / loglog X,                           (5)

where * is a singleton and the component marginal is that of the very same integer-window law. The estimate is uniform in all chosen cycle origins, all unions of actual components, and every r=o(loglog X). In particular for fixed r the nontrivial root-of-unity modes of Section 1 have O(1/loglog X) average on such basins. For the known accelerated cycle {1,2}, the law of its actual arrival phase is balanced up to O(X/loglog X) in a window of length comparable to X, independent of the current unknown size of its basin.

These are absolute frequency errors; relative phase equidistribution within an individual basin follows only when its actual marginal is much larger than the displayed error. Neither existence nor infinitude of other cycles, nor absence of escape, nor basin-one density, is concluded. The component marginal has not been shown to be tight.

## 3. The parallel with the prime arrival operator

On actual prime genealogy the terminal two-cycles already have a finite-dimensional phase representation on every finite palette, and the normalized initial-arrival operator is determined by literal descent paths. On ordinary Collatz (5) is a statistical statement about genuine paths and their eventual finite cycles without having to classify them. The analogous question of how much mass reaches a particular unknown boundary is separate from this phase-rotation averaging. In ATG the essential norm of the nonterminal boundary operator is positive exactly for infinitely many pairs; in Collatz homogeneous and phase-balanced spatial averages do not rule out a zero-density nonbasin. This is a concrete common distinction between internal periodic phase information and support of the final invariant component law, not a logical implication between the original conjectures.

## 4. Raw (one operation per step) Collatz and the full three-cycle

The same theorems hold for the unaccelerated usual positive-integer map C(n)=3n+1 for odd n and n/2 for even n, with the following phase change. In the R84 synchronous repair of n,n+c, the affine slopes of their actual words of a common accelerated length N are equal, so they have the same number a of odd steps. Each corresponds to exactly N+a raw C steps, and hence the raw meeting is also at a common time. This is why the affine part of the certificate matters: an arbitrary eventual meeting would not suffice for a raw phase identity.

If g(Cn)=lambda g(n), then g(2n)=lambda^{-1}g(n) exactly and

    g(3n+2)=lambda^2 g(2n+1) approx lambda g(n),

since C^2(2n+1)=3n+2. The two L1 dilation errors now read f(2t) approx lambda^{-1} f(t), f(3t) approx lambda f(t). A weak limit is periodic in log t with period log 6; its nonzero Fourier modes can only satisfy lambda^{-1}=exp(2 pi i k log 2/log 6). Again at most one k, and no nontrivial root of unity occurs. The unrestricted peripheral characterization of Section 1 follows with log 3 replaced by log 6.

For the actual joint component-and-raw-phase law, the word 2^a 3^c induces phase rotation c-a. To approximate the identity with rotation -k modulo r while retaining the earlier O(r/H) precision, use the subgroup generated by 6 and 2^r: their phase shifts are zero modulo r. Set alpha'=log_6 2. Pigeonhole provides h<=Q with 0<delta=|rh alpha'-m|<=1/Q and delta>=exp(-C rQ) by distinct integer powers of 2 and 6. A multiplier

    s=2^k (2^(rh) 6^(-m))^j 6^b

with integers j,b chosen to cancel the fractional part of k alpha' modulo one has |log_6 s|<=1/Q, length O(rQ exp(C rQ)) when 6 is split into 2 and 3, and raw phase rotation -k modulo r. Order individual positive and negative log increments as before. The interval change-of-variable proof of (4)-(5) is unchanged, including the uniformity over all actual cycle components of raw periods dividing r, all bounded tests, and r=o(loglog X).

Thus on any fixed proportional window, the three arrival phases of the actual raw cycle (1,4,2) each occur with one third of its unknown basin mass, up to O(X/loglog X) counts. This does not assume or imply that the basin contains every positive integer. Both raw and accelerated phase laws refer to true orbits, not to formal cycle words.
