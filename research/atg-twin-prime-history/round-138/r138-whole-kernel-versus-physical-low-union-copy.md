# The whole separated kernel law and the incompatibility of the old physical low-union copy

This note concerns the genuine retuned R138 ledger, with `u=.38,v=.025,h=.02,a'=log(195/76)`, its original `P,A',B'` functions, and the two true prime factors `y=qs` of an A'-source. Use one orientation `y=m+eps, eps=±2`; the other is identical. As in R126/R138 take the half-slabs of length x/2+O(1), L=log x and H=Pi_2 x/L. The statements below use the *same* explicit kernel G as R137 (1). They compare the already-defined nonliteral matched-block parity measure with the actual fixed shift, and do not assert a new prime or twin lower bound.

## 1. The unmodified parity measure passes every whole separated kernel law

Let C* be precisely the R126 §7 matched-block measure, with the localized parity perturbation `f=lambda 1_{P^->z0}`, `z0=exp(L^a)`, 0<a<1 fixed. The block length is x exp(-L^(1/4)); here it is important that the ordinary Liouville estimate gives the relative divisor law on every block. For each individual genuine A'-source y (both its primes are >x^v) write

    E_y(d)=sum_{m} C*(m,y) 1_{d|m},

where only the matching block of m contributes. The R126 §7 proof yields, uniformly in this y and all odd d<=x^(1-eta), eta>0 fixed,

    E_y(d)=1_{(d,y)=1}/phi(d)+O_{N,eta,v}(1/(d L^N)).       (1)

The error applies before summing over y. In particular a test on y may be *any* bounded function H_0(y), not just a fixed congruence or a product h_0(q)g_0(s). The two genuine prime labels are uniquely ordered, so an arbitrary bounded function of (q,s) is such a test.

For a fixed sigma in (0,1/2), expand R137's kernel:

    G_{x^sigma}(m)=2 Pi_2 sum_{t<=x^sigma, odd squarefree}
       1/prod_{p|t}(p-2) sum_{d|t} mu(d) phi(d) 1_{d|m}.

In the principal contribution of (1), the inner sum is now
`sum_{d|t,(d,y)=1}mu(d)`. This is exactly one if every prime of t divides y, and zero otherwise. The empty term therefore gives 2 Pi_2. Every other permitted t is supported on the two actual prime factors of y. Their total is bounded by

    (1+1/(q-2))(1+1/(s-2))-1 = O(x^-v).

This includes rather than discards the possible nonunit terms. The total absolute coefficient of the error in (1) is at most

    sum_{t<=x^sigma,odd squarefree}
       prod_{p|t}(1+(p-1)/p)/(p-2) = L^{O(1)},

by the elementary prime harmonic bound. We have proved the stronger conditional identity

    sum_m C*(m,y) G_{x^sigma}(m)=2 Pi_2+O_N(L^-N)           (2)

uniformly in y. This holds also for two fixed positive polynomial cutoffs and hence their difference.

The retuned T1'-T2' in R138 has the same conditional principal 2 Pi_2 with uniform arbitrary-log error. Here is the justification for that use of R126/R121 rather than a parity assumption: apply (1) to the expanded d and d*l (<=x^.405), whose fixed divisor and logarithmic multiplicities sum against 1/d or 1/(d*l) at log-power cost. The standard R121 coprime Möbius main and its logarithmic derivative give zero and -2 Pi_2, respectively, for the unsigned empty coprime restriction, and the R121 T2' main is zero (sum first over d coprime to the literal prime power l after splitting off its prime). Removing unit conflicts with either prime of y changes reciprocal totals by O(x^-v L^C); alternatively one can keep the exact unit mask in (1). Freeze log m at log(y-eps) on each matching block with error O(exp(-L^(1/4)) L^C). This proves the conditional short main. Both cutoffs have strict fixed positive height margins. The R138 exact Vaughan identity, squarefree-matching formula and largest-factor exception then allow replacement of T1'-T2' by

    F(m)=log m [P(m)+A'(m)]-B'(m).

The exceptional raw rows have total O(x^(1-c)L^C) for a fixed c>0; the model's nonnegative weighted source marginal on m is O(L^C), so replacing the short sum with F still costs power-small in the aggregate against any bounded H_0(y). We do not require this exceptional replacement to hold for each individual y.

Consequently, for every N>0 and fixed sigma in (0,1/2),

    sup_{|H_0|<=1} |sum_{m,y} C*(m,y) A'(y) H_0(y)
                                [F(m)-G_{x^sigma}(m)]|
           <<_N x/L^N.                                           (3)

This is stronger than the genuine R137 whole rank-one estimate: (3) permits even arbitrary matrix tests on the *two genuine prime factor labels of y*, but no test depending separately on m. It also proves the model's whole-cutoff-shell comparison at arbitrary log precision for every H_0 (no actual-character large-sieve or polynomial shell saving for the model is needed here).

The physical R137 proof of its whole formula remains valid after the retuning: replace its fixed slot lower exponent .01 by v=.025, use short level u+v=.405, and retain the same fixed sigma<1/2. The same primitive large-sieve estimate and low-conductor derivative yield its actual R137 (2) and, for two fixed polynomial cutoffs, its power-saving (4). This is a reapplication with strict margins, not an assertion about arbitrary tests on the physical two-factor matrix.

Thus the unmodified C* with zero PP and A'A' satisfies all these new rank-one whole laws as well as the earlier R138 ordinary data. Its actual one-coordinate arithmetic gives D'_high/H at least .207934186976 in the liminf (R138 §5). The newly required upper .05 does not follow from the whole G law and those ordinary inputs alone.

## 2. The old exact physical low-union copy FAILS the new law, at natural scale

Let T denote the literal fixed-shift measure. Let S_h(m)=1_{P^-(m)>x^h} (no need here for squarefreeness) and consider the R138 §5 copy: keep every physical row with either endpoint having a prime <=x^h, and use C* on the complement. On the A'-source, y itself always exceeds this least-prime cutoff. Hence the hybrid on this source is exactly

    M = T restricted to not S_h + C* restricted to S_h.

Select fixed reduced classes a,b modulo 3 with ab=eps mod 3; define the single legitimate rank-one test

    h_0(q)=1_{q=a mod 3},   g_0(s)=1_{s=b mod 3}.

Every literal physical row so selected has 3|m, and therefore S_h(m)=0. This uses the actual fixed shift, not the marginal law (1). Choose fixed 0<sigma1<sigma2<h, and put K_*=G_{x^sigma2}-G_{x^sigma1}. On every high m it is precisely the same scalar k_x, independent of m, with

    k_x=(sigma2-sigma1)L+O(1)>0

by the Euler convolution calculation in R137 (5). For this single test the discrepancy of the hybrid from the literal measure is *exactly*

    sum (M-T) A'(y) h_0(q)g_0(s) K_*(m)
      = k_x sum_{selected y} A'(y) sum_{m:S_h} C*(m,y).          (4)

The right is nonnegative. It has an explicit positive natural-scale lower from the actual prime m alone. These m are above the cutoff, have lambda(m)=-1, whereas the genuine squarefree semiprime y has lambda(y)=+1. The parity multiplier is exactly 2, the gcd restriction is automatic for large x (the primes dividing y are <x^{1-v}), and the other Euler weights equal 1+o(1). By the ordinary zero-free-region PNT, uniformly in the matching blocks,

    sum_{m prime} C*(m,y)=(4 Pi_2+o(1))/L.

Indeed the normalization of R126 §7 is 2 Pi_2/|J|, and the prime count in a block is asymptotic to |J|/L. By ordinary PNT in the two fixed classes mod 3, and partial summation with the literal retuned A' weight,

    sum_{selected y} A'(y)=(a'/8+o(1)) x/L.

The coefficient is a quarter of the original half-slab A' main a' x/(2L); the two fixed classes are taken independently in the ordered q,s product count. The same integral (R138 §1) and the bounded endpoint error justify this calculation, uniformly since both slots exceed x^v. Hence (4) is at least

    [(sigma2-sigma1) a'/2+o(1)] H.                             (5)

For example sigma1=.0005 and sigma2=.0195 give a lower coefficient >.00895 in a single orientation and single rectangle. The actual whole shell has power-small cut norm by the retuned R137 (4). Thus this hybrid cannot satisfy (3) even with the weaker error o(H). The small calibration in R138 §5 scales only the disjoint high-degree cells, not these mixed prime-semiprime pairs; all weights stay nonnegative. The same lower therefore applies to the calibrated copy.

This is a genuine incompatibility of *two simultaneously required* inputs, unlike just testing a fixed residue against the pure C*. Pure C* passes (3) including this particular residue test: its low and high parts cancel in the whole shell. Replacing the entire low part by the exact physical rows removes that cancellation. No claim is made that arbitrary nonliteral replacements must fail, nor that this produces the required signed upper.

## 3. Exact remaining boundary of the argument

One can remove the displayed obstruction by requiring the replacement high measure to be supported not only on S_h(m)=1 but also on the known arithmetic predicate S_h(y-eps)=1 for its visible y, and by retaining the literal *per-y* high marginal. On the A'-source this means its total weight for each y is exactly S_h(y-eps). For ANY nonnegative replacement meeting these two requirements, keeping the literal low rows gives

    sum (M-T) A'(y) H_0(y) G_{x^sigma}(m)=0   for 0<sigma<h,

even for arbitrary H_0(y): the kernel is constant on all its high parents and the per-y weights agree. This is just the exact finite empty-divisor expansion on a rough m. In particular all the smaller shell tests are now satisfied. Such a replacement cannot be inferred to retain the F comparison in (3).

More precisely, for this new type of replacement, the whole (physical) comparison at one sigma<h is equivalent, at its asserted cut-norm error, to the remaining high cut norm of (M-T)F; all other sigma<h are identical tests of that discrepancy. For larger fixed sigma>h there are additional high-only kernel discrepancies. These are not generally constant or covered by the per-y marginal: on a squarefree h-rough m the exact convolution calculation yields uniformly

    G_{x^sigma}(m)/L
       = sum_{d|m} mu(d) (sigma-log d/L)_+ + O_h(1/L),           (6)

where the sum is over the squarefree divisors (m itself is squarefree in this display). To verify (6), split t=d f in the expansion in §1 with d supported on m and (d,f)=1. The f-sum through x^sigma/d has the Euler-convolution value (2 Pi_2)^-1 log(x^sigma/d)+O(1) when its upper endpoint is >=1. Removing the primes of d from its Euler factor costs O_h(x^-h L) by direct multiplication, and phi(d)/prod_{p|d}(p-2)=1+O_h(x^-h). There are at most 2^{O_h(1)} possible d. The same argument works for nonsquarefree h-rough m with only its squarefree divisors. Formula (6) illustrates the actual high subset-log information that could remain; it is not a claimed arbitrary-log approximation at the precision of (3).

In the exact finite sense, after one small-sigma F comparison, requiring all larger sigma comparisons additionally requires their high cutoff-shell discrepancies to have the same tiny cut norm. These tests involve the *same* F and high population and are not reduced to a single marginal identity. In particular the present proof neither constructs a replacement satisfying those remaining conditions with a different D'_high, nor forces the new upper by them. It rules out the old independent high copy, while establishing precisely why the unmodified parity model still passes the whole G law. The unpaid issue is actual high-parent signed correlation or a quantitative constraint on high replacements that also preserves the new joint information.

All analytic inputs used are the existing R126 relative block law, R121 Möbius derivative, R137 whole separated comparison and its Euler convolution, the R138 retuned ledger and ordinary PNT. The conditional cancellation and hybrid diagnostic are proved above; no Lean verification of asymptotic arguments is claimed.
