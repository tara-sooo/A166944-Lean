# Opposite cofactor conditioning and the unpaid macroscopic prime-product switch

Keep the actual two orientations and the exact raw weights B, P, A,
H of R120, and D=R_A-a*R_P, a*=log(33/16), of R132. We checked
the suggested degree-three band on the true parent, with no parent
factor <=x^.003. There is a useful conditional short-sum identity,
but it does not yield a new favorable upper for that macroscopic
band or the full D-Q_AA. No corrected local credit is reused.

## 1. Conditional short identity at a genuine least A-factor

Fix a constant kappa>0 with .01<.02-kappa. For each actual prime
q in (x^.01,x^(.02-kappa)], consider precisely the y=q s rows of the
original A-support, where s is prime. The original weight is
A(qs)=log(q)/log(qs). Let

    R_A,q = sum_(eps, y=q s) B(m) A(qs),
    S_q   = sum_(eps, y=q s) P(m) log(m) A(qs),
    K_q   = sum_(eps, y=q s) A(m) log(m) A(qs),
    X_q   = sum_(eps, y=q s) A(qs).

Slab conditions and true primes are understood in all four sums;
X_q is just the actual unconditioned opposite source mass for the
indicated q, not an estimated simultaneous-prime count.

Here the raw Vaughan expansion in R121 is valid **before**
restricting by any parent factor profile. For a fixed q the prime s
has length comparable to X=x/q, with x^.49 < X^(.5-c) for a fixed
c>0 depending on kappa. Every short congruence d or d ell dividing
m=q s-eps is either impossible because q divides the modulus,
or is one unit class for s. Ordinary prime BV with its interval
and residue maxima at this strict level gives arbitrary-log error
O_A(X/L^A) for each q, including the fixed divisor weights and
partial summation for A(qs) and log m. q is a true prime in the
displayed range and is not an artificial additive label.

The principal term is the R121 Möbius sum with q excluded.
The log derivative factor is
c_q=(1-1/(q-1))^(-1), multiplying 2Pi_2; the other main is zero.
Indeed ell<=x^.01 cannot contain q, and the short sum in d
is over (d,q)=1. The uniform coprimality estimates R121 (2)
apply. The true U/B semiprime matching and the large-largest-factor
and prime-power exceptions are the same as R120/R121: after summing
over q their absolute weights have power-small total, since y has
at most one named least prime in this band.

It follows on the unchanged full parent population that for
every fixed N,

    sum_q |R_A,q - S_q - K_q + 2Pi_2 c_q X_q| <<_N x/L^N.   (1)

The main normalizer c_q can be replaced by 1 within the same
aggregate precision. The error from the actual s progression
is uniform per q and its sum has only a harmonic q cost;
no such uniform relative assertion about individual high
prime-power exceptions is needed.

This is an actual q-conditioned signed identity, not an assertion
about arbitrary individual opposite s name weights. Its value
for the global problem is restricted. For a fixed subband I let
a_I be the ordinary A mass coefficient of that band in
the normalization x/(2L) per orientation, namely
integral_I de/(1-e). Then 2Pi_2 sum_{q in I} X_q =
2a_I H+o(H). Put S_I=sum S_q, K_I=sum K_q and R_A,I=sum R_A,q.
Together with the full R132 identity R_P=Q_PP+S-2H+o(H),
the literal resulting partial scaled contrast is

    R_A,I-a_I R_P-K_I = S_I-a_I S-a_I Q_PP+o(H).          (2)

The mixed S_q uses the opposite orientation from the definition
of S in R132, with log replacement costing O(1) in the full
physical sum. K_I is the actual one-sided contribution to
Q_AA, restricted by the actual A factor band. Thus it is not
permissible to discard S_I or subtract an unrelated upper for S.
Even this conditional identity requires the same genuine
mixed-prime population in its right side; S_I is not
determined by BV. It does not by itself advance the desired
strict upper. The full A source can also be split by arbitrary
bounded functions of q in the ordinary product-box argument
of R121, with s as unweighted prime slot; (1) specifically
records the stronger fixed-q short-progression uniformity
in its small-power range.

## 2. Why switching on the degree-three macroscopic parent does not yet pay it

Use actual sorted prime factors m=a b c, with log-height
coordinates t_a<=t_b<=w=log_x c, all >.003. Keep the largest
gate w<=.52. In the interior all triple log heights sum to
1 asymptotically. The exact raw divisors give B/L=1 (or
1-t_a if a is below the von Mangoldt threshold), when all
three heights are <=.48. On the one-large-factor region
B/L=w, and on the two-large-factor region B/L=-t_a
if t_a>.01, otherwise 0. These follow by expanding the
long double subsets and the long singleton subsets on
each actual eligible logarithmic slot, with the usual
o(H) hyperplane boundary allowance. Thus on open broad
positive-weight regions the original scaled comparison
really asks for an upper for

    sum_(abc in region, y=q s genuine A) w_B(a,b,c) A(y)
     - a* sum_(abc in region, y genuine prime) w_B(a,b,c),

with the same w_B=B/L and the same actual physical pairs.
The parent gate here is not captured by the nonempty
short divisibility moment of (1).

In particular we have not transferred (1) to the raised parent
roughness threshold .002 used for the present residual. In the
conditional q progression proof, the worst short modulus already
consumes .49. The remaining ordinary BV exponent is at most
(.5(1-e)-.49)<=.005 for e>.01. On the .002 rough gate its
direct dimension-one sieve parameter can be at most 2.5; on
the requested no-parent-factor-below-.003 gate it is at most
5/3. Neither permits arbitrarily small relative absolute-error
brackets around that cutoff (the latter is below the positive
lower-sieve range). This is only the budget of this particular
joint short-modulus argument, not a claim that all other raised
gate comparisons are impossible. Specifying exact degree three
is a further restriction even if roughness were paid.


For the genuine semiprime partner fix actual a,b,q and let
e=log_x q. The remaining equation is

    (a b)c+eps=q s,    c=c0+q j,    s=s0+a b j,

in the permissible unit progression, with q s0-a b c0=eps.
Both c and s must be genuine primes. If e<w, the j interval
has length of order x^(w-e); if e>w with fixed separation,
there is at most one c for each such a,b,q, and one cannot
use an ordinary interval asymptotic for c. The same true
prime products must be retained in any switching to q or s.

There is a precise short-distribution budget even in the
favorable e small regime of (1). Pinning both a,b requires
s-modulus ab of height 1-w. A relative progression count
of s by ordinary BV requires

    1-w < (1-e)/2, i.e. w>(1+e)/2.

This can occur only when e<.04 in the retained window.
It counts the free c as an integer, not as a prime. To
force c prime on its literal range by a rough sieve needs
a cutoff just above x^(w/2); even the upper-sieve modulus
budget after a b is at most .5(1-e)-(1-w), far less than
needed for a prime-forcing lower. In fact even hypothetical
level 1 in the s variable leaves (1-e)-(1-w)=w-e
for this cofactor, strictly less than w, so the
dimension-one lower-sieve ratio at a prime-forcing cutoff
is below 2. For e>w, the initial pin is itself beyond this
direct BV range. Switching to the parent product with
a or b free preserves the ordinary prime-product
distribution but then the actual free s primality remains
an additional shifted test. No lower for that simultaneous
true two-line prime count follows from the ordinary product
AP theorem. For the P partner, fixing a,b directly
likewise leaves the genuine pair c and ab c+eps prime.

These are diagnostics of the direct pin/progression and
ordinary sieve method, not a theorem that other bilinear
or signed analytic techniques cannot prove the required
comparison. Neither an unrelated rough cofactor lower
nor a degree-three algebraic sign is an estimate for
this actual two-sided prime-product difference.

## Conclusion

The small-q conditional short identity (1) can be made
relative at the prime progression stage and retains the
real mixed and semiprime terms, but loses its short
principal cancellation once the requested macroscopic
parent degree/factor-profile mask is imposed. Even without
that mask its exact reduced target (2) contains the same
actual mixed-prime count. We found no verified favorable
whole-domain signed contribution from this switch, and
do not add an old local positive-envelope estimate as
new progress. The concrete independent missing input is
a signed comparison on the actual simultaneous prime
forms above, aggregated over their true a,b,q factor
profiles and paired with the true P-parent partner
population. No new twin-prime lower follows.
