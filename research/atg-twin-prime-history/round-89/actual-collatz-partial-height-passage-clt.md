# R88: actual finite-height Collatz passage CLT on integers and true prime rows

Paper-level ordinary deterministic Collatz result, alongside the R88 actual prime-genealogy lifetime CLT and the R85--87 real local affine repair laws. No classical Collatz convergence is assumed. The passage is to a *growing specified integer height*, not to the known 1-cycle. We keep the exact ordinary deterministic orbit up to that passage, and transfer only a finite parity prefix to true primes under the external Dirichlet GRH. A genuine twin-prime pair upper application uses only the elementary two-dimensional upper sieve. This is an independent partial common-clock result, not a proof of either conjecture.

Write T(n)=n/2 if n even, (3n+1)/2 if n odd, L=log X, and

    mu=log 2 - (log 3)/2 >0,   sigma=(log 3)/2,
    eta_* = log 3/(2 log 2) = 0.79248125... .

For m in (X,2X] define the actual first-passage time

    tau_eta(m)=inf{j>=0: T^j(m)<=X^eta},                     (1)

with value infinity if that set is empty. We use the ordinary parity bit eps_j of T^j(m), and let

    R_j=sum_{i<j}(-log 2+eps_i log 3).

This is a genuine parity sum of the actual deterministic trajectory. Under Haar on Z_2 its finite bit prefix is iid fair, by the exact parity-residue bijection; that gives its comparison distribution but is not a stochastic assumption about a chosen integer m.

## 1. Exact first-passage calibration

For a positive ordinary integer v,

    log T(v)-log v
       = -log 2 + eps log 3 + eps log(1+1/(3v)),             (2)

with eps the actual parity. The correction in (2) is nonnegative and at most 1/(3v). Consequently log T^j(m)>=log m+R_j at all times. Until the first passage (1), including its final step, the accumulated correction is at most j/(3 X^eta), because every argument to those steps is greater than X^eta.

Put b=(1-eta)L. For every deterministic k=O(L), for sufficiently large X these pointwise inclusions on the actual initial population hold:

    {min_{0<=j<=k} R_j <= -b-log 2-1}
         subset {tau_eta(m)<=k}
         subset {min_{0<=j<=k} R_j <= -b}.                   (3)

For the second inclusion evaluate (2) at the actual first passage and use log m>=L. For the first, if passage has not occurred before the specified minimum time j then the corrections up to that time are at most k/(3X^eta)=o(1), while log m<=L+log 2; the resulting actual value must be below the threshold, a contradiction if it had not yet occurred. This argument does not use any recurrence beyond the first passage, nor any upper bound on the eventual cycle or lifetime.

Under the iid fair parity reference, R_j is the ordinary sum of bounded increments Z=-log 2+eps log 3, with mean -mu and variance sigma^2. The drawup

    R_k - min_{j<=k} R_j

has the law of the maximum over length k of the same walk started at zero (reverse the iid increments). Choose a small fixed a>0 with E exp(a Z)<1, possible because the drift is strictly negative. An exponential union bound gives a uniform bound O(exp(-a v)) for drawup exceeding v>0, even if the maximum is taken over all finite times. Thus at k=b/mu+O(sqrt L), hitting either of the levels in (3) is equivalent in probability, up to o(1), to the corresponding endpoint test at R_k. More quantitatively use v=C log L and the usual binomial Berry--Esseen and interval anti-concentration: the width O(log L) divided by sqrt k costs O(log L/sqrt L), uniformly on the central normalized time interval. It follows that for each fixed real z, with

    k=floor(b/mu + z sigma sqrt(b)/mu^(3/2)),

both reference probabilities of the two events in (3) tend to Phi(z), the standard normal CDF. The inclusions therefore give the desired hitting statistic whenever the finite parity reference is valid for the original input population. A fixed first odd bit on primes, or any fixed finite prefix, changes the bounded drift/level calibration by O(1) and does not change that limit.

## 2. Actual integer and prime partial-height CLT

Fix eta with eta_*<eta<1. Then b/mu < log_2 X by a fixed positive multiple of L: the exact inequality is (1-eta)log 2 < mu. All k in a fixed central-limit window satisfy 2^k <= X^(1-epsilon) for some fixed epsilon>0.

For ordinary integer inputs the first k parity bits are exactly one residue class modulo 2^k for each word, by the integer parity-cylinder bijection. A uniform integer on the given dyad differs from that finite uniform residue law by total variation O(2^k/X), since the rounding is at most one per residue. This transfers both reference events in (3). For prime inputs apply the actual finite-prefix GRH character comparison of R85 Section 6: among odd integers, the residue group modulo 2^k is uniform conditional on the first odd parity. For any prescribed subset A of its reduced classes, the normalized Fourier L1 of the indicator is at most sqrt(|A|) by Parseval. The uniform GRH twisted-prime sum bounds O(sqrt X L^C) give discrepancy from the conditional odd-Haar proportion at most L^C sqrt(2^k/X). This is power-small in the stated range; no one-class relative PNT beyond the half level is invoked.

Combining with (3) proves for both actual original populations (uniform integers, and uniform true primes in the dyad in the GRH case)

    (tau_eta(m) - (1-eta)L/mu) /
        (sigma sqrt((1-eta)L)/mu^(3/2))  => N(0,1).          (4)

Weak convergence here means the actual event with finite integer time cutoff has the stated limit at every fixed z. In particular P(tau_eta=infinity)=o(1) on the growing-height population in this sense; nothing about ever reaching a fixed bounded height follows. The initial dyad log offset O(1), the first fixed odd bit, and endpoint correction o(1) all vanish at the displayed scale. This is a classical integer result with an explicit true-prime counterpart under the external GRH theorem, not a model of all trajectories.

### Conditional actual parity prefixes and reduced prime AP

A uniform version retains a genuinely specified prefix of depth d=o(L), residue m=r mod 2^d. Let R_d be the exact step sum on that cylinder. No actual input in the dyad can already hit X^eta by time d for large X, since every T step is at least a halving. Conditional on the cylinder, the remaining parity bits have the ordinary uniform residue reference, and the remaining level for the comparison walk is

    b_d=(1-eta)L+R_d = (1-eta)L+O(d).

Replace b by b_d in (3) for the continuation after d; the accumulated error from the earlier steps remains bounded by the same positive O(L/X^eta) before passage, so the same endpoint proof applies. The appropriate central time and scale are

    d+b_d/mu,          sigma sqrt(b_d)/mu^(3/2).             (5)

The prefix shift R_d can be much larger than sqrt L if d is large; it is not legitimate to discard it in that case. When d=o(sqrt L) the original centering (4) remains valid.

For actual primes in a fixed reduced progression modulo q 2^d with q odd and d>=1, the refined length-k prefix has modulus q 2^k. The number of continuations is 2^(k-d), and their Fourier L1 bound gives relative uniform subset error

    O(phi(q 2^d) L^C sqrt(2^(k-d)/X)).

Thus a sufficient half-margin condition on the base normalization and character estimate is

    q^2 2^(k+d) <= X^(1-epsilon).                            (6)

Here k=d+floor(b_d/mu+O(sqrt L)), uniformly in that prefix. In particular q subpower and d=o(L) preserve (6) with fixed eta>eta_* and a fixed margin. For ordinary integer AP inputs the error instead is O(q 2^k/X) by rounding. All statements on odd residues or optional fixed odd congruence classes use their *actual* uniform conditional laws. If further selecting a rare input cohort with relative mass beta, its inherited error must be divided by beta; no arbitrary conditioned prime pair law is assumed.

This proves the conditional CLT centered at (5) uniformly over the specified finite prefix states and progression moduli satisfying the margin. The cutoff eta_* is a finite-digit supply threshold, not a conjectured threshold in the actual Collatz dynamics.

## 3. Actual functional CLT before the finite-height boundary

The same argument gives a process-level result. Fix 0<kappa<1/log 2 and consider the actual path for 0<=t<=kappa, with k=floor(t L). Define the centered, rescaled process

    (log T^k(m) - log m + mu k)/(sigma sqrt L).               (7)

On the iid parity reference, the law of large numbers uniformly through floor(kappa L) steps keeps R_k above -mu*kappa L-o(L) with probability 1-o(1). For example the maximal inequality for the centered bounded increments at scale epsilon L gives this directly. Choose a fixed positive height fraction eta'<1-mu*kappa. This number is positive (indeed the endpoint lower exponent 1-mu*kappa exceeds eta_*). On that high-probability event the lower inequality from (2) shows that all actual orbit values through the horizon are at least X^eta' for large X. Therefore their total log correction is O(L X^(-eta')) uniformly over the horizon. After division by sqrt L this is negligible. Donsker's invariance principle for the iid bounded centered parity increments consequently gives standard Brownian motion on [0,kappa] as the limit of (7) (with the usual step-process topology, equivalently its linear interpolation since jumps vanish).

The finite prefix length floor(kappa L) still satisfies 2^k<=X^(1-epsilon), so the actual integer residue coupling and the genuine prime GRH Fourier-L1 transfer of Section 2 apply to arbitrary path events. This proves the full functional partial-height assertion on those two original populations, not a resampling of the path after each deterministic step. The first prime odd bit has a vanishing normalized effect as before.

## 4. The critical height and the precise finite-digit obstruction beyond it

At eta=eta_*, the central time in (4) is exactly log_2 X. For each fixed z<0 the actual cutoff k=floor(log_2 X + z sigma sqrt(b)/mu^(3/2)) is below log_2 X by a positive multiple of sqrt L. The ordinary residue rounding and the GRH character bound both still vanish (their loss exp(-c sqrt L) absorbs every fixed log power). Thus the early-half distribution in (4) remains valid at every such z. By monotonicity its limiting lower CDF at z=0 is at least 1/2. No corresponding whole-law result at this critical point follows from the finite-digit coupling.

Indeed when k>log_2 X by a positive multiple of sqrt L, the actual parity prefixes on the integer dyad occupy at most X of the 2^k possible words. Their total variation distance from the uniform length-k word law is at least 1-X/2^k, tending to one. The same obstruction holds for prime inputs and the odd-conditioned reference, with even smaller possible support. For eta<eta_* this loss occurs already at the central time. It is a precise limitation of the **full prefix equidistribution** approach, not evidence that the eventual partial-height hitting distribution must fail to have a CLT beyond this boundary. Special low-dimensional tests on a sparse parity support could still converge; proving that would require new actual orbital information. Nor does (4) control an arbitrary iteration to a fixed terminal value.

## 5. Genuine twin pairs: synchronized partial-height times, with a rare-cohort upper

Let T_2(X) be the number of actual prime pairs p,p+2 with p in (X,2X]. Fix eta in (0,1), and a number 0<alpha<1. Use the R85 log-free shift-c repair for c=2, on the odd prefix: its Haar probability of lacking an affine synchronous merge of p and p+2 by M=floor(L^alpha) is O(M^-1/2). This event is one union of odd residue classes modulo 2^M. On every such class, including the bad ones, genuine twin primality is tested by two distinct linear forms in a variable interval of length X/2^M. The elementary fixed-dimensional upper sieve gives uniformly O(X/(2^M L^2)) actual pairs per class: all relevant odd-prime roots are distinct, the coefficient is a power of 2, the variable interval is polynomially long, and all test values are genuinely large. The same bound is valid for the finitely many shifted dyad endpoint issues. No GRH is needed for this upper.

Multiplying by the actual count of bad parity classes gives at most

    O(X/(L^2 sqrt M)) = O(X/L^(2+alpha/2))                  (8)

genuine twin pairs failing the synchronized affine certificate by M. For every other actual pair, T^M(p)=T^M(p+2), since simultaneous affine equality persists forward. Neither original orbit can hit X^eta before M for large X: each T step is at least a halving and M=o(L). It follows **exactly**, not just asymptotically on a modeled pair law, that

    tau_eta(p)=tau_eta(p+2)                                 (9)

for every pair except the count (8). Equal infinities are allowed. For a true twin dyad of natural size T_2(X) comparable to X/L^2, or more generally large compared to the explicit error in (8), this is a relative full-mass synchronized first-passage property. When the actual dyad is much sparser, no relative conclusion or new supply is inferred.

There is also tightness of the normalized passage times at the claimed central scale on natural-size supplied twin cohorts. Take eta>eta_* as in (4), and for fixed A>0 set k_- and k_+ to the central times with normalized coordinates -A and +A. By (3), the events tau_eta(p)<=k_- and tau_eta(p)>k_+ are contained in the corresponding early-crossing and late-noncrossing iid parity-reference events. Each is a union of odd residue classes of depths k_- or k_+, whose fractions tend to Phi(-A) or 1-Phi(A). Both depths are below log_2 X by a fixed positive margin. Apply the same two-dimensional upper sieve per residue class, now with variable length X/2^k still polynomially long. It yields

    # {actual twin lower endpoints outside the A-window}
       <<_eta X/L^2 [Phi(-A)+1-Phi(A)+o(1)].               (10)

This bound is genuine on the rare actual pair population, without falsely transferring a whole odd-prime CLT to the unknown twin distribution. If T_2(X)>>X/L^2, it proves tightness of the normalized passage time under its actual pair law (and (9) for both endpoints). It does not give the exact Gaussian limiting distribution on that pair cohort: the sieve provides an upper for every parity cylinder, not the matching true-prime-pair residue main term or the needed signed correlation. Nor is its positive cardinality input implied by (8)--(10).

## 6. Comparison with the actual ATG terminal clock

The R88 lead theorem on actual ATG log-size-biased genealogy paths has a quenched joint CLT for the literal first terminal hitting time, with the latent approximately log-uniform decrement mechanism and the actual finite-row law retained. Here the ordinary Collatz partial passage CLT has a different clock: deterministic real integer iterates, a fixed additive drift in logarithmic height, and a finite indistinguishability boundary exactly at the available prefix depth. Its fluctuations have square-root-in-L scale about a time proportional to L; the ATG renewal clock is of logarithmic-in-L scale and reaches its actual terminal set. Both proofs require the real law to carry the stopped-time event rather than replacing each actual step independently. In the genuine twin-pair application the two ordinary times synchronize because their real deterministic orbits coalesce, not because their prime genealogies share a simulated terminal.

Neither this finite-height ordinary CLT nor the ATG real terminal law proves the remaining pointwise ordinary reachability or supplies a signed positive lower of the unknown true twin population. Their common transferable principle is exact finite-path/event control, with explicit cutoff/rare-cohort precision, rather than an assumed unlimited random-walk continuation.
