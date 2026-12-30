# The cubic-root critical-half filter cannot eliminate, or sign, degree three

Consider the lead's exact critical-half parity filter on odd
squarefree m. Write t_i=log p_i/log m, sum t_i=1 for the actual
prime factors. Let F be an odd polynomial with F(1)=1, and put

    f(t)=F(1-2t),
    W_f(m)=sum_(d|m, d<=sqrt(m)) mu(d) f(log d/log m).

The proposed positive source weight is A_f(rs)=1-F(1-2t)
on a squarefree semiprime with smaller log fraction t<=1/2.
We retain its ordinary normalized integral

    a_f=2 integral_0^1 (1-F(z))/(1-z^2) dz.

This note proves a universal obstruction to eliminating the
degree-three term by polynomial design alone. It is independent
of the analytic short-divisor estimate for W_f. In the monotone
class of actual proposed filters the negative ordinary
profile integral at this degree has a quantitative lower
bound independent of polynomial degree or endpoint slope.

No lower for simultaneous actual prime products is inferred.

## 1. Exact degree-three identity

If the total degree of m is odd, say n, the full subset sum
of (-1)^|S| F(1-2 sum_(i in S) t_i) is twice W_f: under
complement both the parity of the subset and F's sign are
reversed. At a dividing product exactly sqrt(m) the value
is zero since F(0)=0, so no boundary convention interferes.
For n=3 put z_i=1-2t_i, with sum z_i=1. The full subset sum
gives the exact degree-three formula

    W_3(z_1,z_2,z_3)=1-F(z_1)-F(z_2)-F(z_3).          (1)

This is the actual finite-coordinate coefficient of W_f,
not a truncation of the old R120 raw B.

Suppose this coefficient vanished on the entire degree-three
log simplex. By continuity, at (x,1-x,0) it would give

    F(x)+F(1-x)=1    (0<=x<=1).

At (x,y,1-x-y), 0<=x,y and x+y<=1, combining the same
boundary relation with (1) then gives F(x+y)=F(x)+F(y).
Continuity and F(1)=1 force F(x)=x on [0,1], hence
everywhere for a polynomial. Its integral is a_f=2 log 2>1.
It also has a simple instead of a cubic zero at zero.

Thus degree-three cancellation is incompatible with the
proposed critical-half cubic-root treatment and a_f<1,
even without the sign constraint on the source weight.
This is an obstruction to a pointwise design, not to a
possible genuinely signed average on actual prime products.

## 2. Under the positive source constraint, degree three has both signs

Assume F<=1 on [0,1], equivalently A_f>=0 for every
semiprime log profile. Write G(z)=1-F(z)>=0, and for
0<=x<=1/2 define

    g(x)=(-W_3(x,1-x,0))_+ = (1-G(x)-G(1-x))_+ .

Pair the two halves of the integral defining a_f.
Since 1/(1-(1-x)^2)>=1/(1-x^2) on this interval, we have

    a_f
      >= 2 integral_0^(1/2) [G(x)+G(1-x)]/(1-x^2) dx
      >= log 3 - 2 integral_0^(1/2) g(x)/(1-x^2) dx.     (2)

Consequently

    sup g >= 1-a_f/log 3.

If a_f<1, this is strictly greater than .08976. In
particular a nonnegative W_3 on the entire simplex would
require a_f>=log 3, stronger than the sign threshold
needed for a positive main. Since the boundary endpoints
have W_3=0, the negative value occurs with all parent
log coordinates positive, and continuity gives a
relatively open negative profile region with z_3>0
after a small perturbation.

For the opposite sign assume F has its stipulated
zero of order at least three at z=0 and F'(1)>0,
as required together with a_f<1 for the positive main.
Along z=(1-e,e/2,e/2) with sufficiently small e>0,

    W_3 = F'(1)e + O_F(e^2) > 0.

All three t_i=(1-z_i)/2 are strictly positive. Another
relatively open region therefore has the opposite sign.
Thus no admissible polynomial satisfying these positive-main
and nonnegative-source conditions gives a pointwise
one-sided sign of the degree-three coefficient.

This conclusion covers in particular any normalized
F'(z)=c z^2(1-k z^2+l z^4)^2 with a_f<1 and F'(1)>0.
It is not a numerical search over k,l.

## 3. A universal negative ordinary profile mass in the monotone class

For the proposed square-derivative class F is nondecreasing,
so 0<=F<=1 on [0,1]. This permits a stronger obstruction
to eliminating degree three even at the level of ordinary
positive profile envelopes.

Set G0=integral_0^(1/2) g(x) dx. By (2) and
1/(1-x^2)<=4/3 on this interval,

    G0 >= (3/8)(log 3-a_f),        0<=G0<=1/2.

Now move into the genuine balanced simplex with
z=(x,1-x-y,y), where 0<=x<=1/2, 0<=y<=G0.
All z_i are nonnegative in the rectangle. The increase
from W_3(x,1-x,0) to W_3(x,1-x-y,y) is

    F(1-x)-F(1-x-y)-F(y).

Its positive part is at most F(1-x)-F(1-x-y), by
monotonicity and F(y)>=0. Integrating this last difference
over x in [0,1/2] gives

    integral_(1-y)^1 F(t) dt - integral_(1/2-y)^(1/2) F(t) dt
       <= y,

because 0<=F<=1. Hence

    integral_0^(1/2) (W_3(x,1-x-y,y))_- dx >= G0-y.

Integration over 0<=y<=G0 yields at least G0^2/2 for
the unweighted negative integral on this subregion.

In the ordinary *unordered* three-prime log-coordinate
simplex the reciprocal profile measure is

    dmu_3 = (1/3!) dt_1 dt_3/(t_1 t_2 t_3),
       t_i>0, sum t_i=1.

This is the standard ordinary prime-product integral
in units x/(2 log x) on a half slab, before imposing
any opposite endpoint. The full symmetric integral
divided by 3! is equivalent to its ordered version.
Under t_i=(1-z_i)/2, the coordinate Jacobian is 1/4,
and t_1 t_2 t_3<=1/27. Thus restricting the positive
integral to the subregion just evaluated gives

    integral (W_3)_- dmu_3
       >= (27/24)*(G0^2/2)
       >= (81/1024)(log 3-a_f)^2.                        (3)

In particular this ordinary reciprocal-profile mass
is >.000769 if a_f<1, independently of degree, derivative
concentration, k,l, or F'(1). The possible zero-coordinate
boundaries have measure zero. In fact there is a uniform
fixed macroscopic improvement. In our integration rectangle,
t_1 and t_3 are both >=1/4, while t_2=(x+y)/2.
For 0<h<1/4 the removed triangle x+y<2h has area
at most 2h^2. Since (W_3)_-<=2 in this class, its
unweighted integral costs at most 4h^2. Use the same
lower density 27/24 only on the retained region.
This proves the fixed-domain lower

    integral_(min t_i >= h) (W_3)_- dmu_3
       >= (81/1024)(log 3-a_f)^2 - (9/2)h^2.            (4)

For h=.01 this is >.000319 whenever a_f<1.
Thus the ordinary negative coefficient mass cannot be
moved entirely into a vanishing-height corner or even
into the t_i<.01 region by increasing polynomial degree.
This is still an integral of the polynomial coefficient
over ordinary profiles, not a simultaneous true shifted
prime-pair lower.

The companion rational script certifies the numerical
constant and the strict maximal negative coefficient
bound in section 2 from the positive atanh series for
log 3. The mathematical inequalities above establish
the full parameter-independent statement.

## 4. Consequence for the signed comparison

The critical-half filter's desired main is positive
when F'(1)>0 and a_f<1. Equation (1) shows that this
choice cannot set the entire odd low-degree residual
to zero. In particular at degree three, on the negative
region a genuine A_f partner gives a nonnegative adverse
term in W_f(P-A_f); on the positive region a genuine
P partner gives a nonnegative adverse term. The two
actual partner populations and their weights are
different, and their real signed cancellation is not
supplied by (2) or (3). The ordinary positive profile
density is not the simultaneous true shifted density.

The degree-independent lower (3) means an ordinary
positive-envelope proof with a fixed positive response
coefficient charging the entire negative degree-three
profile cannot make that envelope vanish by shaping
a monotone F. It does not itself compare the resulting
total envelope to the proposed main
4 F'(1)(1-a_f), and it does not rule out a strict
upper for an actual signed residual using new joint
arithmetic. Even-degree terms and other odd degrees
remain in the original ledger.

Thus the new critical-half approach encounters an
unavoidable, genuinely mixed-sign degree-three
coefficient already in its polynomial design. The
old support cancellation for odd degrees above its
polynomial degree is not contradicted. A successful
proof must evaluate the retained real shifted
prime-product profiles, rather than assume the desired
pointwise sign or discard the entire odd sector.
No twin-prime lower is claimed.
