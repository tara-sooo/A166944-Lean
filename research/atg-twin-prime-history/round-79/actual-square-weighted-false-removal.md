# R79: actual Selberg-weighted composite removal and its precise level cost

The real long-column composite pins of R78 can be measured in the OPTIMAL conditional Selberg square itself, not just in the unweighted rough population. Here we prove the weighted factorial law outside the square's support and an explicit reproducing-kernel formula inside it. Both give genuine positive false-row deletions on the actual conditional prime source. For the uniform-band moment schemes considered here the gain is smaller than the additional progression-level cost. This is a concrete optimization limitation, not a claim about arbitrary adaptive or signed comparisons.

## 1. Two exact positive conditional bases

Use either (a) the R78 actual full e/h/h' slot cylinder with one genuinely free designated Q_0 prime r, all other labels fixed, or (b) the R76/R77 actual free-e first-row-prime cylinder. We use their SUBPOWER low masks in this statement: all previous rough cutoffs <=W=exp(sqrt L), compatible fixed class and subpower pins, and the strict prime progression margin. In (a) the entire e ordinary slot product is kept, so no fixed-power e rough enlargement is needed. We do not assume the same relative moment estimate after multiplying by a fixed-power e sieve without further proof.

Write M for the positive actual base mass on a full comparable interval in the prime variable of height X_0=x^a (in (a), a=log r/L; in (b), a=u). Its fixed reduced progression modulus q0 has exponent c_0, and the external Dirichlet GRH AP error is O(sqrt X_0 L^C) per reduced class. Let

    Delta=a/2-c_0>0

with a fixed strict margin; any fixed remaining low-power costs must be subtracted separately (we do not use them here). In (a) c_0=log n/L+o(1) and M is the actual true-r count of R78 with the other masks; in (b) c_0=1-u+eps+o(1) and M is the genuine first-prime base. For comparable intervals these are of natural size X_0/(phi(q0) L) times the exact low-root factor. A narrower free interval would require its correspondingly smaller AP margin.

The target F is either one remaining row (nu=1) or the product of the two rows (nu=2, as in the R78 true-r full-slot cylinder). Read primality as the one or both literal row prime conditions. The rows themselves have polynomial height comparable to U=x^u. For p>W, outside exceptional primes, the local forbidden root event

    X_p=1_(p divides F)

has conditional probability g(p)=nu/(p-1). The roots are those of R75/R76/R78 in the actual free variable, and they are distinct units for the true prime progression. Primes dividing the actual slopes, progression modulus, determinant, or the nonzero cross-collision factors form an exceptional set of reciprocal mass O(L/(W log W)); omit them from the new sieve and pin bands. All retained moduli are reduced (incompatible roots give no rows). The low masks are disjoint from these new p>W tests. For a squarefree set of retained p the independent CRT pin product is exactly prod g(p); there is no assumed independence beyond this arithmetic main, whose summed error is justified below.

Take R=x^b, b>0 fixed, and the standard optimal conditional Selberg square

    U_R(F)=f_R(F)^2,
    f_R(F)=sum_(d|F, d<=R) rho_d,   rho_1=1,

using squarefree d from the retained p>W. The independent-model quadratic main is 1/G(R), where

    G(R)=sum_(d<=R) prod_(p|d) g(p)/(1-g(p))
           (squarefree retained d).

The usual finite Selberg minimum is attained, with coefficients bounded by prod_(p|d)(1-g(p))^-1=x^o. For nu=1,2 and every fixed b>0,

    G(R)=(1+o(1)) (V(W) log R)^nu / nu! .             (1)

This is the one- or two-dimensional rough reciprocal harmonic estimate of R77, with the same negligible local corrections O(p^-2) and exceptional missing-prime sum. Its relative error can be taken O(L^-c) uniformly for log R/L in any fixed compact positive interval: on heights >=exp(L^(3/4)) use the ordinary one-dimensional growing-level rough estimate, and in dimension two use the two-factor simplex; the lower part costs O(L^(1/4)) in a one-factor reciprocal sum versus total asy sqrt L. The high-prime overlaps cost their convergent squared reciprocal sum. This also verifies uniform ordinary denominator estimates with a bounded number of further omitted p>W.

If 2b<Delta with a strict margin, the ACTUAL base weighted mass is (1+o(1)) M/G(R). More generally joint observations of a fixed j additional primes in a band <=x^q have the exact independent-model joint moments, at natural M/G(R) scale, when

    2b+j q < Delta                                  (2)

with a fixed margin. To justify this, expand f_R^2 and the additional pin sums into actual residue tests on the same genuine prime variable. Their combined squarefree modulus is at most R^2 x^(j q); repeated pins contribute only one modulus factor. All absolute root choices, sieve coefficient costs and subpower low-mask terms contribute x^o beyond that bound. Thus the GRH AP errors sum to a power-small contribution relative to M/G(R). For the low-mask truncation error, one can use the original nonnegative Bonferroni gap times the absolute expansion. Its relative model error is exp(-cH^2 log H). The needed absolute harmonic sum of the square terms is only L^C: group the two divisors by their lcm, bound multiplicity by tau(lcm)^2 and g(lcm)<=nu^omega(lcm)/lcm up to bounded corrections. For the extra pin bands, pins coprime to the current square lcm cost fixed powers of H by reciprocal summation. Pins already dividing that lcm cost at most its number of prime factors, O(L/log W), per observed prime. Since the observation order is fixed this still gives only a fixed power of L, and no spurious reciprocal saving is used on overlapping pins. This pays the low-model gap even though the square expansion is signed. The argument covers pins inside or outside the square support; the joint main inside is NOT generally the product of the unweighted pin probabilities times 1/G(R).

Every target true-prime state in this base has U_R=1, provided R and the extra pin bands are below its actual row heights, which follows on the stated margins. Thus actual weighted mass outside that prime state can be subtracted from the square upper. We evaluate two concrete such subtraction schemes.

## 2. New high-factor deletion OUTSIDE the square support

Take q>b (below the rows' height and with strict margin (2)), and let X count the distinct retained primes R<p<=x^q dividing the actual F. Because these primes are outside every divisor in the square, the independent-model cross moment factorizes exactly. Therefore for every fixed j>=0 satisfying (2),

    sum_base U_R binom(X,j) =
          (M/G(R)) (lambda^j/j!+o(1)),
    lambda=nu log(q/b).                              (3)

Prime harmonic partial summation proves the constant lambda, and the repeated-pin issue is absent in the elementary symmetric j sum. The same first two moments give a TRUE positive false-row deletion by Paley-Zygmund on the U_R-weighted actual base, in the sense that actual positive U_R weight on X>=1 is at least (lambda/(1+lambda)+o(1))M/G(R). On every such row at least one target factor is composite, since the pin prime is strictly smaller than that polynomial-height row. This uses the genuine conditional prime source, not a probabilistic prime surrogate.

More generally take even J>=2, fixed, with 2b+J q<Delta. Bonferroni is a pointwise upper on 1_(X=0); multiplying by the nonnegative U_R and (3) proves the actual prime-state upper

    #target true prime states <=
       (M/G(R)) (P_J(lambda)+o(1)),
    P_J(lambda)=sum_(j=0)^J (-lambda)^j/j!.           (4)

This is not merely an upper model subtraction: both the positive weights and the parity-truncated moment terms have been counted on actual conditional prime rows. However its parameters must include the ENTIRE extra pin level, not only 2b. Relative to M/(L V(W))^nu, the leading factor of (4) is nu! b^-nu P_J(lambda). Write t=q/b>1. Since even Taylor truncation P_J(lambda)>=e^-lambda=t^-nu,

    b^-nu P_J(lambda)
       > Delta^-nu (2+J t)^nu P_J(nu log t)
       >= Delta^-nu (J+2/t)^nu
       >= (2/Delta)^nu.                             (5)

The last factor is exactly the optimistic pure-square optimum using b approaching Delta/2 without the extra pins. The inequality applies to every fixed even J and arbitrary uniform new band upper exponent with this absolute progression budget; the PZ first-two upper also has 1/(1+lambda)>=e^-lambda and gives the same no-improvement inequality with J=2. Thus the genuine false-row deletion (3)-(4) does not improve the leading supported-square constant under this particular uniform higher-prime moment scheme.

This is a budget comparison only, not a lower bound for the true-prime count. It does not constrain an adaptive Rosser support coupling different divisor/pin sizes, stronger dispersion estimates, or a new signed correlation. The independent exponent inequality (5) is why simply removing a positive actual fraction of false rows, in the style of R78, is not enough: the support loss required to measure that fraction already outweighs it.

## 3. Exact true weighted pin law INSIDE the optimal square support

For completeness there is a different possibility: pin a prime already within the optimal square support. It does not have the same weighted probability g(p), so applying (3) here would be wrong. We compute the exact law and transfer it to the genuine conditional base under (2).

In the independent local reference let

    Y_p=(X_p-g(p))/sqrt(g(p)(1-g(p))),
    Y_d=prod_(p|d) Y_p.

For squarefree retained d these are an orthonormal tensor family. The squarefree divisor monomials of support d<=R and the Y_d span the same finite space (downward closed under divisors). The constant-term condition rho_1=1 is exactly evaluation at every X_p=0. The minimizing polynomial is its normalized reproducing kernel

    f_R(X)=G(R)^-1 sum_(d<=R) Y_d(0)Y_d(X),
    Y_d(0)^2=prod_(p|d) g(p)/(1-g(p)).

Indeed Cauchy bounds evaluation squared by norm squared times G(R), and this formula attains equality. For its divisor coefficients, expand Y_p(0)Y_p(X)=(g(p)-X_p)/(1-g(p)); the coefficient of a fixed squarefree e is

    rho_e =
       mu(e) prod_(p|e)(1-g(p))^-1
          * G_e(R/e)/G(R),

where G_e omits primes dividing e. Thus the coefficient bound used in §1 is explicit.

When p<=R is fixed and X_p=1, its factor Y_p(0)Y_p(1)=-1. Pair the terms indexed by d and dp in the kernel. They cancel if d<=R/p, leaving only the orthogonal d with R/p<d<=R and p not dividing d. Therefore the normalized local U_R law has the exact identity

    Pr_U(X_p=1)=g(p) [G_p(R)-G_p(R/p)]/G(R).           (6)

Similarly for two distinct p<=q<=R, fix both X's to 1. Group the four d,dp,dq,dpq terms. Their remaining coefficient (for d coprime to pq) is

    1_(d<=R)-1_(d<=R/p)-1_(d<=R/q)+1_(d<=R/(pq)).

It is +1 on (R/p,R], -1 on (R/(pq),R/q], and zero elsewhere. Squaring the two disjoint orthogonal ranges gives

    Pr_U(X_p=X_q=1)
       = g(p)g(q) [ G_pq(R)-G_pq(R/p)
                         +G_pq(R/q)-G_pq(R/(pq)) ]/G(R).     (7)

Intervals with no retained integer are empty; no issue if R/(pq)<1. This is not an assumption of independence between the pin events. The square has actively changed their law. Both identities are finite model algebra and transfer in aggregated first/second moments to the ACTUAL base by §1 with 2b+2q_level<Delta, where q_level is the exponent of the largest allowed observed prime (not the prime q in (7)).

For an explicit useful comparison, observe all retained p in (W,x^(theta b)] with fixed 0<theta<1/2. Let X be their number in F. The ordinary G ratios from (1) are uniform for the arguments R/p,R/q,R/(pq) by their fixed positive exponent margins. Even summing their errors over p or p,q remains negligible, since the power-log error pays the O(H^2) harmonic cost. The extra missing p or q factor has negligible effect. Set s=log p/log R, t=log q/log R. Formula (6) gives integrand nu [1-(1-s)^nu]/s; formula (7) on 0<s<=t<=theta gives integrand

    nu^2 [1-(1-s)^nu+(1-t)^nu-(1-s-t)^nu]/(s t).

The primes below the fixed subpower lower endpoint have limit s=0; these integrands are integrable there (the second is O(min(s,t)/(s t))). Prime partial summation and the uniform denominator errors justify their ordinary log-coordinate integrals. We get the following true weighted moments (normalized by the actual square mass):

   nu=1: E_U X=theta+o(1), E_U X(X-1)=4 theta+o(1),
         E_U X^2=5 theta+o(1);

   nu=2: E_U X=4 theta-theta^2+o(1),
         E_U X(X-1)=32 theta-12 theta^2+o(1),
         E_U X^2=36 theta-13 theta^2+o(1).              (8)

For nu=1 the two-point numerator above is 2s. For nu=2 it is 4s-2s(s+t). Integrating over the ordered triangle and doubling gives the stated factorial moments, including the genuine correlation due to the square. In particular there is again measurable positive false square weight on X>=1, now INSIDE support rather than the previously unweighted outside part. These pin probabilities are not the bare CRT 1/p: the first conditional factor is 1-(1-s)^nu, small for the very low p. This quantitatively describes the suppression of already-paid prime divisors by the optimal square.

Apply PZ to these two moments. In the nu=1 case the certified removable fraction is theta/5; in the nu=2 case it is

    f(theta)= theta(4-theta)^2/(36-13theta) <= theta.

To measure them by absolute prime progression errors requires 2b+2 theta b<Delta. The upper-bound leading factor relative to the optimistic pure square b=Delta/2 is therefore at least

    (1+theta)(1-theta/5)>1   (nu=1),
    (1+theta)^2(1-f(theta)) >=(1+theta)^2(1-theta)>1
                                        (nu=2, theta<1/2).

Thus this actual within-support weighted-moment deletion, too, costs more progression level than the resulting certified constant gain. Nor can the same first two moments alone yield an arbitrarily better general certification: for any given positive mean mu and second moment v, put k=floor(v/mu) and take a nonnegative integer random variable with positive probabilities confined to k,k+1,

    P(X=k)=mu(k+1-v/mu)/k,
    P(X=k+1)=mu(v/mu-k)/(k+1),

and the remaining mass at zero. These have exactly the two moments (when v/mu is integral use the single nonzero atom). For the limiting nu=1 moments k=5 and the positive mass is exactly theta/5. For nu=2, v/mu is between 8 and 9 for theta<1/2, so its positive mass is at most (4theta-theta^2)/8<=theta/2. These are just two-moment counterlaws, not alternative actual prime distributions. They show why a first/second moment inference alone cannot circumvent the expenditure by declaring nearly all residual weight false.

The present theorem deliberately uses the safe absolute progression budget 2b+2 theta b. Cancellation or support-adaptive estimates for the conditioned kernel can conceivably improve that budget (its exact cancellation in (6)-(7) suggests where to look); they have not been asserted here.

## 4. Relation to original signed comparison

In case (b), combining the real one-corner normalization of R77 with either false-weight estimate still does not certify Q_11-Q_00 small at its natural scale. In case (a) the full actual e slot is preserved, but the genuine additional one- or two-row prime residual conditional on that slot has an even smaller available progression margin Delta=a/2-c_0. There is no second independent true-prime progression. The two positive false-row deletions and the inside-support kernel response are actual mathematical results on these conditional prime cylinders. They only rule out a particular uniform-band/finite-moment route to improve the standard supported-square upper, not every false subtraction or a genuinely signed solution. Stronger adaptive weighting using the actual surviving kernel supports, or new averaged prime correlations for the literal common column, remains open. No full-A true-prime covariance estimate or twin-prime lower is obtained.

Inputs: R78 same-column genuine free r and composite pin counts; R76/R77 actual mixed prime corner and conditional level; standard finite Selberg quadratic minimization (also derived by the reproducing kernel above); external published Dirichlet GRH specialization of #384 for the summation of actual prime AP errors. No new Lean replay.
