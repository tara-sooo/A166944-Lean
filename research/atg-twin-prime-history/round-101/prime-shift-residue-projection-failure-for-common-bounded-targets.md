# A genuine residue-selected prime-shift countercontrol for common bounded targets

The preceding common-profile averaged-prime-shift theorem cannot be extended to arbitrary q-dependent residue masks while retaining an arbitrary common bounded second endpoint. A true centered prime row supplies an exact arithmetic countercontrol at both modulus q and modulus q². The opposite endpoint constructed here is not claimed to be the full ordinary #011 profile.

Let X tend to infinity, W=exp(sqrt(log X)), and let f be the true prime-minus-Wrough exact-cell centered row supported on [X,2X], with its legitimate fine cells as in R99/R101. Thus |f|<=1, and on actual primes in this interval f=1-o(1) uniformly by the actual prime/Wrough cell density; in particular |f|>=1/2 there. Fix r=1 or 2, a=1, and an integer j≠0. Choose Q=X^delta for fixed 0<delta<1/(2(r+1)), with all counts and shifts below X by fixed power margins. For each actual prime q in (Q,2Q] put

    w_q=(1/q)/sum_{Q<ell<=2Q, ell prime}1/ell.

Thus w_q is asymp log Q/Q and its sum is one. On a fixed-ratio interval I inside [X,2X] at positive distance from its ends (e.g. [1.1X,1.9X]), define

    Tf(n)=sum_{q~Q prime} w_q 1_{n=1 (mod q^r)} f(n-jq),
    G(n)=Q Tf(n) 1_{n in I}.

Both sequences use the **actual** prime labels; G is a common bounded sequence defined once, not a different externally chosen endpoint for each summand. Each n in I has at most O_delta(1) of the admitted prime divisors of n-1, since their distinct product divides n-1=O(X); hence |G(n)|<<log X, and G has genuine polynomial-length support and squared norm at most O(X(log X)^2), compatible with the arbitrary other-endpoint envelope in R101. The identity

    sum_{q~Q prime} w_q sum_n conj(f(n-jq)) G(n)
                        1_{n=1 (q^r)}
       = Q sum_{n in I}|Tf(n)|²                                  (1)

is exact (complex f would also be allowed).

For each q consider genuine primes p such that n=p+jq lies in I and n=1 mod q^r. This is the actual reduced progression p=1-jq mod q^r, so external Dirichlet GRH gives uniformly

    #p asymp X/(phi(q^r) log X) asymp X/(q^r log X).

The positive power margin delta*r<1/2 pays the absolute GRH error. Delete the p for which n=1 mod q'^r for some OTHER actual prime q'~Q. For fixed q' this imposes a CRT progression of modulus q^r q'^r. If it is nonreduced, it contains no prime of size X (the offending fixed factors are only q and q'); otherwise GRH upper gives

    O(X/(phi(q^r)phi(q'^r) log X)+sqrt X (log X)^C).

Summing the positive bounds over q' gives o(X/(q^r log X)), since sum_{q'~Q}1/q'^r=o(1), #q'=O(Q/log Q), and Q^{r+1}=X^{delta(r+1)} lies below sqrt X by a fixed power. Polynomial moduli in these GRH estimates are legitimate even if a combined modulus itself exceeds sqrt X; the displayed summed ACTUAL absolute error is what gives the relative estimate.

The remaining good n have a UNIQUE selected q among all the admitted primes. At those n, Tf(n)=w_q f(p), so |Tf(n)|²>=w_q²/4. These good n for different q are disjoint, with their true prime counts just computed. Therefore

    sum_{n in I}|Tf(n)|²
      >> sum_{q~Q prime} w_q² X/(q^r log X)
      asy X/Q^{r+1}.

By (1) the corresponding averaged residue-selected shifted signed pairing divided by X is >>1/Q^r. This is the natural reciprocal modulus scale, NOT o(1/Q^r) and not that scale times the R101 exponential saving. No change of f's true centered row, fictitious residue law, or q-specific normalization of G was used. Equivalently the positive L2 norm of the masked average is at least of order sqrt(X/Q^{r+1}) on this true source.

This precisely limits a possible uniform extension of R101: having common endpoint profiles and a genuine average over q does not by itself control residue-selected shifts at the natural relative scale. The construction uses an adversarial common bounded target assembled from the actual prime-shift outputs. It does not show failure of the original full ordinary target's signed comparison, nor of the actual more restrictive q² common-row-label predicate of R100. That specific arithmetic structure may still give a new cancellation.
