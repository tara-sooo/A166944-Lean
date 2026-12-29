# R87: actual-root harmonic variance and oriented terminal TV without Cesaro

This supplements R86 by an actual second-moment estimate, uniform over all bounded true terminal tests. It gives an averaged quenched (root-by-root) result, not just cancellation of the antiphase in the source ensemble. It uses the same external Hughes Theorem 3, with no new two-true-prime input.

## 1. The actual second moment of an additive history eigenfunction

Use the exact state space, chain P, actual D(p), and F(n) from R86. Fix 0<c<1/2. All constants below are uniform for real f with |f|<=1. Suppose

    Pf=f or Pf=-f;    mu(u)=sum_{5<=q<=exp(u)} f(q) log q/q
                                =O_c((1+u)^(1-c)).                  (1)

For the negative phase the second condition is precisely R86. For the positive phase it holds after subtracting R86's limiting constant C_f and scaling by at most two. Our result is

    (1/x) sum_{x<p<=2x} log p |f(p)|^2 = O_c(L^-c),
                            L=log x.                               (2)

The same bound holds for the unweighted true-prime dyad expectation.

First, as in R86, choose a fixed smooth 8-periodic real function equal to t^2 on [-2,2]. Its Fourier series has absolute coefficient sum finite. Each frequency evaluated at F(n)/L is completely multiplicative of unit-circle values, with the fixed characters modulo 6 selecting the eligible sign on the argument D(n). Applying Hughes, *Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1, Theorem 3 (primary HTML lines 63--67; x-dependent functions explicitly allowed in lines 40--43), and summing this fixed Fourier expansion, gives

    (1/x) sum_{x<p<=2x} log p F(D(p))^2/L^2
      = (1/x) sum_{x<n<=2x, (n,6)=1} Lambda_w(n) F(D(n))^2/L^2
                                      +O_c(L^-c).                  (3)

The cutoff is w=L^A with A fixed as in R86; H=log L. The source on the left is the actual ordinary primes, with one logarithmic weight. This is a second-moment identity on the same model argument n+/-2, not a two-shift true-prime correlation. Since Pf=+/- f and log D(p)=L+O(1), the left side of (3) equals the left side of (2) up to O(1/L).

We next prove a diagonal-only formula for the model side of (3). Write

    nu_2(u)=sum_{5<=q<=exp(u)} f(q)^2 (log q)^2/q.

We claim

    (1/x) sum Lambda_w(n) F(D(n))^2/L^2
                  = nu_2(L)/L^2+O_c(L^-c).                        (4)

All sums over n in this section have x<n<=2x and (n,6)=1. To justify (4), let

    F_1(m)=sum_{q|m} f(q)log q,
    R(m)=sum_q (v_q(m)-1)_+ log q,   Q0=x exp(-sqrt L).

Then |F-F_1|<=R and |F|+|F_1|<=2 log m. With Lambda_w<=C H, the repeated-power bound of R86 gives

    (1/x) sum Lambda_w(n) R(D(n))/L
      << (H/L) [sum_{q,j>=2} log q/q^j
                 + (1/x)sum_{q^j<=3x,j>=2} log q] << H/L.

Consequently replacing F^2 by F_1^2 costs O(H/L) in (4). This handling of multiplicity is before any signed cross-term expansion.

For the remaining distinct-prime literal expressions q|D(n), r|D(n), use their exact CRT model. If m=q for a diagonal term or m=qr for distinct q,r with m<=Q0, then for each eligible sign e the one progression n=e mod6, n=2e mod m leaves length >=exp(sqrt L) up to a constant. The R86 Bonferroni proof applies uniformly after removing both marked primes from the low cutoff:

    sum_{x<n<=2x,n=e mod6,m|D(n)} Lambda_w(n)
      = (x/(2m)) product_{ell|m,ell<=w} ell/(ell-1)
                                + O_B((x/m)L^-B).                  (5)

The primes in m exceed 3. The surviving small-prime sieve progression is handled by degree O(H^2) and support exp(O(H^3)), much less than the free length. The summation error in (5) has arbitrary fixed log precision. When summed with weights log q log r and divided by x L^2, these errors remain O_B(L^-B), since the total absolute harmonic double sum is O(L^2). The factors ell/(ell-1) can be replaced by one with error O(1/L): the cross-term correction is bounded after division by L^2 by

    (C/L^2) [sum_q log q/(q(q-1))] [sum_{r<=3x} log r/r]
         =O(1/L),

and the analogous diagonal correction is smaller. This keeps the exact signs on the literal q,r throughout; no separate independence of the bad masks on the actual n is assumed.

It remains to bound the cutoff edge where m>Q0, uniformly with absolute values. For the diagonal q>Q0, counting integer multiples by O(x/q+1) and using Lambda_w<=C H, the normalized contribution is at most

    (C H/L^2) [sum_{Q0<q<=3x} (log q)^2/q
                           + x^-1 sum_{q<=3x} (log q)^2]
      << H/sqrt L.

Here the harmonic interval of log-width O(sqrt L) contributes O(L sqrt L).

For distinct q,r with Q0<qr<=3x, the same absolute integer multiple count gives the upper bound

    (C H/L^2) [sum_{Q0<qr<=3x} log q log r/(qr)
                       + x^-1 sum_{qr<=3x} log q log r]
      << H/sqrt L + H/L.                                         (6)

Indeed, for every q<=3x the inner interval for r, intersected with r>=5, has log-width at most sqrt L+O(1). Mertens' weighted prime harmonic estimate bounds its sum log r/r by O(sqrt L); then sum log q/q=O(L). For the second sum use Chebyshev on the inner r<=3x/q, giving O(x sum log q/q)=O(x L). These are actual integer upper counts on the Cramer support, not a transfer of prime-pair correlations near the edge. All H losses are absorbed for c<1/2.

By the same harmonic bound the truncated main sum at qr<=Q0 can be extended to qr<=x at cost O(1/sqrt L), and the diagonal main from q<=Q0 can be extended to q<=x with the same normalized error. The distinct-literal off-diagonal main is now

    (1/L^2) sum_{q!=r, qr<=x} f(q)f(r) log q log r/(qr).

Adding the diagonal q=r inside this triangular double sum costs O(L^-2), because sum (log q)^2/q^2 converges. The resulting double sum is exactly

    (1/L^2) sum_{q<=x} f(q) log q/q * mu(L-log q),

which is O_c(L^-c) by (1) and sum log q/q=O(L). This cancellation uses mu over the actual SAME fixed eigenfunction for every inner cutoff, rather than separate bounds on arbitrary signed pair tests. With the diagonal term nu_2(L)/L^2 and the preceding estimates, it proves (4).

## 2. Positive diagonal recurrence closes at the same log-power rate

Let A_2(x)=sum_{5<=p<=x} f(p)^2 log p. Equations (3)--(4) give for every large x

    (1/x) sum_{x<p<=2x} log p f(p)^2
                          = nu_2(L)/L^2+O_c(L^-c).                 (7)

By Mertens' weighted estimate, nu_2(u)=O(1+u^2) and for v<=u,

    |nu_2(u)-nu_2(v)| <= C u (1+u-v).

As in R86, geometrically sum (7) over dyads, discarding the part below sqrt x by Chebyshev. The changes of the ratio nu_2(v)/v^2 on the retained dyads cost O((j+1)/L) for the j-th dyad. This proves

    A_2(x)/x = nu_2(log x)/(log x)^2+O_c((log x)^-c).               (8)

Partial summation with the literal weight log t/t (not the weight 1/t of the first moment) yields, for a fixed u0>1,

    nu_2(u)=u A_2(exp u)/exp u
              + integral_{u0}^u (v-1) A_2(exp v)/exp v dv+O(1)
            = integral_{u0}^u nu_2(v)/v dv+O_c(u^(2-c)).            (9)

Indeed the boundary term and the integral of nu_2(v)/v^2 are O(u), and the integrated error in (8) is O(u^(2-c)). Initial constants are uniform in f. With J_2(u)=integral_{u0}^u nu_2(v)/v dv, equation (9) gives

    (J_2(u)/u)' = (nu_2(u)-J_2(u))/u^2 =O_c(u^-c).

Integrate from fixed u0 to obtain J_2(u)=O_c(u^(2-c)), and therefore nu_2(u)=O_c(u^(2-c)) by (9). Substitute into (7) to conclude (2). The dyad log weights and unweighted uniform-prime expectation are equivalent up to bounded factors (indeed relative 1+O(1/L)), so the claimed unweighted bound also follows. All steps preserve uniform constants, including for centered positive-phase functions whose sup norm is at most two before scaling.

## 3. Actual root-by-root terminal distribution energy

For each genuine starting prime p, let pi_p be its probability distribution of the first reached unordered terminal pair. Let E denote the actual countable set of terminal pairs, nu the universal source limit from R86, and eta_p the signed measure on E given by

    eta_p(t) = E_p[(-1)^tau sgn(p_tau) 1_{Pair(p_tau)=t}],

where tau is the first hitting time and sgn is +1 on the lower and -1 on the upper terminal member. The absolute measure |eta_p| is dominated by the probability pi_p, pointwise on pairs. Let E_x now denote expectation over the genuine primes in (x,2x].

For arbitrary deterministic real data phi:E->[-1,1], the centered harmonic test

    f_+(p)=sum_t phi(t)(pi_p(t)-nu(t))

obeys Pf_+=f_+, has limiting mean zero, and is bounded by 2. The antiphase test

    f_-(p)=sum_t phi(t) eta_p(t)

obeys Pf_-=-f_-, and is bounded by 1. Both satisfy the hypothesis (1) with uniform constants by R86, after harmless scaling. Thus each has true-prime square mean O_c(L^-c) by (2), uniformly over ALL such data.

Take independent fair signs phi(t) on the actual pair set, in the ordinary probability space of countably many signs. The sums above converge absolutely since the measures have finite absolute mass; alternatively truncate and pass by dominated convergence. Averaging their squares over the signs gives the exact identities

    E_x sum_{t in E} (pi_p(t)-nu(t))^2 = O_c(L^-c),
    E_x sum_{t in E} eta_p(t)^2        = O_c(L^-c).                 (10)

No union bound over the number of true terminal pairs is incurred. The first line is the positive harmonic arrival-distribution energy (related to earlier quenched positive results); the second is the genuine parity-adjusted signed energy on the same root and terminal data. In particular ensemble cancellation in R86 cannot merely be cancellation between roots with large opposite orientation bias for a fixed existing finite list.

## 4. Mean total variation for actual late-time rows, uniformly in time

Recall from R86 that TV(E_x pi_p,nu)=O_c(L^-c) and

    nu{pairs with lower member>Y} <<_c (log Y)^-c.

Fix a constant 0<a<c and let T=L^a. The number of true terminal pairs with lower member<=T is at most T. Denote that set by E_T. By Cauchy--Schwarz and (10),

    E_x sum_{t in E_T} |pi_p(t)-nu(t)| <= sqrt(T O_c(L^-c)),
    E_x sum_{t in E_T} |eta_p(t)|      <= sqrt(T O_c(L^-c)).        (11)

For the omitted pairs the first absolute difference is at most pi_p(E\E_T)+nu(E\E_T), and the second absolute mass is at most pi_p(E\E_T). Taking genuine source expectations, both are bounded by

    O_c((log T)^-c+L^-c)=O_{c,a}(H^-c),   H=log L.

Since a<c, (11) is smaller than this error. Consequently

    E_x ||pi_p-nu||_1 + E_x ||eta_p||_1 = O_c(H^-c)                 (12)

(take e.g. a=c/2). If the terminal pair set is finite of cardinality M, one can instead use all pairs in (11), obtaining O_c(sqrt(M)L^-c/2) in the sense sqrt(M) times L^(-c/2); no tail cutoff is needed.

For each actual p in the source slab, and each integer t>=C log(2x), its Markov state at time t is guaranteed to lie on a terminal pair. Let rho_{p,t} be its distribution on the individual terminal primes. Conditional on a pair s, its signed lower-minus-upper mass is (-1)^t eta_p(s), and its total mass is pi_p(s). Let bar nu give half of nu(s) to each member of pair s. The elementary two-coordinate decomposition yields

    ||rho_{p,t}-bar nu||_1 <= ||pi_p-nu||_1+||eta_p||_1.

Combining with (12),

    E_x TV(rho_{p,t},bar nu) = O_c(H^-c),    uniformly t>=C log(2x). (13)

This is an actual averaged quenched statement on true prime roots: for every fixed tolerance, a proportion tending to one have their INDIVIDUAL late-time probability law close to the balanced limit, by Markov's inequality on (13); the same bound for each root and all sufficiently late t is available from its pi_p,eta_p, independently of t. No Cesaro average in time is used. It differs from merely controlling the orientation of the ensemble-averaged law in R86. The finite-depth deterministic path bound is crucial; (13) is not a claim that a deterministic single terminal orbit converges.

The earlier positive quenched arrival-law direction is not relabeled as novel here. The second line of (10), its simultaneous per-root antiphase estimate, and the resulting full oriented non-Cesaro typical-root TV law are the relevant strengthening. Rate (13) uses the logarithmic tail of nu; without an independently stronger tail, the log-power energy bounds alone do not yield the same log-power TV rate on a potentially infinite pair set.

All probabilities concern the true existing terminal pairs. The theorem is consistent with a finite terminal palette, supplies no independent new twin-prime mass, and does not resolve either Twin or Collatz.
