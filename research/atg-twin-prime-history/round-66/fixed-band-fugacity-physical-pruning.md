# R66: fixed-band prime exemption, full physical pruning, and the legal weighted proxy

This combines the R65 actual prime-exempt multiplicative comparator
with the R65 ordinary phase-specific centering. The new simplification
is that exemption only on the fixed physical prime band eliminates
every composite override, and under finite terminals a small FIXED
leaf fugacity then gives an absolutely summable base. This yields a
strong positive pruning of the entire actual Type II square. The
surviving signed prime-prime comparison is still not proved.

## 1. Fixed physical band and an elementary summable base

Let P=2u+1, Q=2u+3 and a_x=A Psi be the unchanged R45/R48/R65
full actual candidate, u in [x,2x]. Use X~x, L=log X and a fixed
admissible class C as before. Denote the physical P band by
[c1 X,c2 X] with c2/c1<3 (the actual ratio is about 2). All P
are odd. Define N_leaf(p) as the number of terminal leaf occurrences
in the real stopped prime history of p>3, extended completely
additively on units of six. For fixed 0<c<1 let

    g(n)=c^N_leaf(n)

on these units, a positive completely multiplicative function.
The following elementary convergence under finite E (the actual
terminal endpoint set) is useful; it is also part of the R63 dilute
leaf-fugacity analysis.

For s>=0 with T(s)=sum_(t in E) t^-s finite, choose c sufficiently
small depending on T(s) and s. Every actual root with k leaves has
a plane representation of its literal stopped tree with at most
2k-1 vertices: every internal node has at least two children.
Given the shape and the ordered terminal leaf labels, the signed
recurrence determines each numeric parent uniquely if it exists
as an actual prime. There are at most O(16^k) such plane shapes,
by the elementary Catalan upper for all plane trees with <=2k vertices.
For the pure integer weight p^-s, at each internal node the
parent differs from the absolute child product by two, so
p^-s <= (7/5)^s times the product of child weights
(p>=5, D(p)/p<=7/5). There are at most k-1 internal nodes.
Summing the independent terminal labels in this upper gives

    sum_(p:N_leaf(p)=k) p^-s << (16 (7/5)^s T(s))^k.

It is a majorant, not a claim that formal trees yield primes.
Consequently, for c sufficiently small,

    sum_(p>3) g(p)p^-s < infinity,
    Z_s := sum_((n,6)=1) g(n)n^-s < infinity.              (1)

The second assertion is the actual Euler product, since
each local factor g(p)p^-s<=c<1 and their first powers
are summable. Repeated leaves and prime powers are included.
Under finite E use s=0 in (1), giving sum g(n)<infinity.
Under power-sparse E use any fixed s<1 with T(s)<infinity,
and choose c after it. These are elementary conditional
bounds without the primitive-root theorem or uniformity in c.
Alternatively one may use the fixed-temperature R59 history
weight w_lambda and its stated external input, obtaining the
same (1) at some fixed s_lambda<1, not necessarily zero.

Now define the moving CMF f_X by its actual prime-label rule

    f_X(p)=1        for p in [c1 X,c2 X],
            g(p)    otherwise,

and extend completely multiplicatively. Values at 2,3 may
be set arbitrarily positive <=1 outside the tested unit rows.
For a genuine prime P in the physical band f_X(P)=1.
For EVERY genuine composite P in the band, its largest prime
factor is <=P/3<c1 X since P is odd. Thus f_X(P)=g(P)
on all such composites, without any hard roughness selector,
even on repeated prime factors. The same holds for the other
physical endpoint of any actual square. Also

    sum_p |f_X(p)-g(p)|/p <= sum_(c1 X<=p<=c2 X)1/p
                                               = O(1/L),

by ordinary PNT reciprocal summation on a fixed-ratio band.
This prime-label perturbation is smaller than the broad
near-top override in R65; it is still of exactly the scale
of the desired prime atom on the physical rows.

In the notation of the R65 sieve稿 keep dT=a_x 1_C
1_(Q prime) I_w(P), dM=a_x 1_C I_w(Q)/(L V(w)) I_w(P),
the same nonnegative high-only square U_R(P), and S=X_A/(phi(C)L^2).
Its established model prime atom Pi_M>=c0 S is retained,
since U_R(P)=1 and f_X(P)=1 on every true prime P in both
measures. Denote Z_i=sum d i U_R(P) f_X(P). The positive
false contribution under finite E is now immediately

    0<=Z_i-Pi_i <= X^o(1) sum_(P~X, composite) g(P)
                                             <= O_{E,c}(X^o(1)),

for i=T,M: P determines u; A is log-power bounded, and
the original square with its bounded divisor coefficients
is X^o(1) pointwise by the divisor bound. All remaining
positive masks only reduce this upper; the model normalizer
1/(L V(w))<=1 for large X. Likewise under power-sparse E
(1) gives X^(s+o(1)). This is an additional CONDITIONAL
upper, not a replacement for R65's unconditional o(S)
false-square estimate. In particular under finite E true
Pi_T=0 eventually and even Z_T>=X^-gamma Z_M for fixed
gamma<1 along unbounded dyads would contradict the above
bound, since Z_M>=c0 S=X^(1-o(1)). No such lower is
asserted by this argument.

## 2. Conditional pruning of the actual unseparated quadratic

Consider the Q extraction, Q=mn=2eh+3, P=mn-2=2eh+1.
Use the ACTUAL nonnegative pre-Fourier allocation weights
W_{d;m,(e,n)} of R32/R42, retaining the real A, its actual
profile, powers and fixed class, and the actual original
P interval as a row cutoff. This is crucial: do not infer
the physical band restriction after freely removing the
original size cutoffs. The nonnegative inner Cauchy square
can retain it exactly at this pre-Fourier stage.
In a separated calculation one may subdivide m,n into
fixed short-ratio subintervals: any such cell meeting the
original band then has maximum P less than 3 c1 X, so even
its broadened odd composites have no overridden factor.
Alternatively keep the original exact support; the present
pruning proof itself needs no Fourier separation.

The actual allocation ranges are U V~X, d~D,
e~E=U/(D S_slack) up to the original fixed log powers,
and nonzero off-diagonal |k|<=K0 ~ D S_slack. The same
actual Q differences give

    m'-m=2ek, h'-h=kn, P'-P=2ekn, gcd(P,2en)=1.

In case a common d|P,P' is included, d|k. Use f_X(P) at
both actual endpoints of the expanded square. If P is
composite its weight is g(P), and the other endpoint
weight is bounded by one. For fixed P,k, the actual
factorization of Q=P+2, choice of e divisor of u=(P-1)/2,
and possible d divisors of P give only X^o(1) options.
The remaining h,m',h' are fixed. The actual coefficients
and any prescribed bounded phases have this same
divisor-bound cost as in R57/R61; no new virtual labels
are counted. Thus (1) implies

    composite-involved absolute off-diagonal
                 << K0 X^(s+o(1))                       (2)

in the unweighted Cauchy inner, counting both orientations.
At finite E this is K0 X^o(1) because s=0. In the de-weighted
inner multiply by O(U/S_slack) (with fixed log factors),
obtaining U D X^(s+o(1)). Relative to the respective
natural X S_slack or X U scales (with their fixed log
profile factors), the ratio is

    D X^(s-1+o(1)).                                      (3)

This is power-small for D<X^(1-s) with fixed margin.
For a Selberg square at R=X^b, d<=R^2, choose b positive
but sufficiently small AFTER the conditional s so that
2b<1-s with a margin. The model true prime atom of the
square is unaffected. In particular under finite E (s=0)
the pruning holds throughout any fixed D<X^(1-epsilon).
No hard J_delta is needed, unlike the broader override in
the R65 comparator. Naturally the diagonal m=m' has its
own original allocation bound, not a k!=0 estimate.
The old natural outer coefficient norm and d-weight are
unchanged: we did not put a false-prime condition on every
outer e,n independently.

This subtracts all composite-involved off-diagonals of
the SAME real weighted square to negligible power
precision under the stated sparsity hypothesis. It is
stronger than merely knowing false-composite removal in
the final pair of linear measures. The remaining off-
diagonal has BOTH actual P,P' primes in the physical band,
so f_X(P)=f_X(P')=1; the weight supplies no cancellation
there. For these primes d=1 in the high-only small
Selberg square. Their N-like extracted row products Q,Q'
are composite in Type II (both m,n>1), not genuine
twins. The prime-prime neighbor residual is still the
one that needs a signed comparison.

## 3. The legal weighted Type II and the arithmetic cross-mask

For the extracted variable P=mn, multiplication by f_X(P)
really separates as f_X(m)f_X(n). On every polynomial
factor range of the original Type II (upper exponent
strictly below one) the factors themselves are below
the exempt prime band. Thus f_X(m)=g(m), f_X(n)=g(n).
Under (1), for any bounded alpha_m supported on the
actual Wrough rows, its new coefficient g(m)alpha_m
has arbitrary-log character-Mellin discrepancy, even
without re-centering: uniformly on m>=X^b_*,

    sum |g(m)alpha_m|/m <= Z_s O(X^(-b_*(1-s))).

The bound also holds for arbitrary interval restrictions,
characters and phases. Hence incorporating a bounded
companion beta_n f_X(n) into the actual original §05
for P=mn is legal under the conditional hypothesis, and
so is any ordinary phase-centered alpha of R65 multiplied
by this g(m). If only a fixed class or previously validated
logrough mask is added, it remains subject to those same
earlier restrictions.

More generally a weighted full-cell proxy is also possible
with the earlier broader override T=X^(1-delta/2),
if needed. Put J_S=I_W 1_(Omega in S) and let I_test be
a prime or rough test subset of J_S. Define the ratio

    c_{f,S}(cell)= sum_cell f_X I_test / sum_cell f_X J_S,

taking zero if the denominator is zero (then numerator
is zero). The signed coefficient is f_X(I_test-c J_S).
It is bounded by one and has exact zero full-cell mean.
For its nonprincipal log-modulus character sum, split
m~U into those with no exempt prime (weight g(m),
power-small by (1)) and the others. At the relevant
m<=O(X) there is at most one exempt prime q>T. Write
m=q r with r<=O(X/T), so f_X(m)=g(r). The Omega
and rough restrictions simply impose a true prime
interval for q and fixed conditions on r. Siegel--
Walfisz for q at polynomial height and the harmonic
sum of g(r)/r give arbitrary-log accuracy, uniformly
in the set S. Full-cell ratios are constant and <=1,
so split cells and use partial summation for the
Mellin parameter as in R65. Principal cancellation
is exact on complete cells because Wrough factors
are units at the tested log-moduli. This proves the
legitimate weighted recentering without assuming
equidistribution of the actual genealogy weights.
No such assertion is needed for the simpler fixed
physical-band Type II ranges in the preceding paragraph.

In the N/Q extraction that matters for the comparator,
however, P=mn-2. Its CMF f_X(P) does NOT factor as
f_X(m)f_X(n), and multiplying alpha by g(m) would change
the very positive model atom being kept. There is an
exact algebraic way to see why also the raw graph
dilation does not repair this. In the genuine +3
change of variables z=m'h,z'=m h'=z+3k, lift by a
group product D to positions Z=Dz,Z'=Dz'. The homogeneous
values of the extracted variable satisfy

    D Q = (Z'-(m/m')Z)/k,   D Q'=(m'/m) D Q.

That is the factorization ratio of the SAME extracted
mn variable. But the desired neighboring values are
D P=D Q-2D and D P'=D Q'-2D. They satisfy

    m D P' - m' D P = 2D(m'-m),

which is nonzero off-diagonal. Dividing a CMF by f_X(D)
can recover the raw actual P when the relevant dilation
is genuinely shared; it gives no such multiplicative
ratio for the neighboring P values. On comparison
patterns the affine combination depends jointly on the
free D and both row/position variables, not solely on
the invariant one-end core or the label-only K_nu of
the actual §03 theorem. The parameter D here is the
graph dilation, distinct from the small sieve conductor
in (2),(3).

One can also write f_X(P) by its exact divisor convolution
f_X=1*mu*f_X. The local nontrivial coefficients are
-(1-f_X(p)) f_X(p)^(j-1) on p^j. Below the exempt band
they are not small on prime labels in general; in fact
the sum of their absolute prime values divided by p on a
fixed polynomial log band tends to its ordinary harmonic
mass, since the base prime harmonic sum is finite.
Thus this is not a truncation to a few fixed log-period
characters. The rare weight by itself does not give a
legitimate cross-coefficient insertion.

## 4. Reverse +3 true-prime residual and the existing unsigned budget

For the remaining true P,P'-prime residual on the actual
strict R42/R45 free-e stratum, the reverse +3 variant
has the same five roots as the forward variant, with
their names interchanged. Namely in Q=mn=2eh+3,
P=2eh+1, the free e roots outside the fixed exceptions are

    0,  -3/(2h), -3/(2h'), -1/(2h), -1/(2h').

The true CRT conditions are 2eh=-3 mod n, 2eh=-1 mod d,
the fixed class 2eh=r-3 mod the odd class modulus, and
odd e. They give the same ndC progression length
O(E'/(VdC)), with the same strict free margins. The
two class masks give the same C d | k condition.
The cross collisions are divisors of 3h-h' and 3h'-h,
as in R45. The zero cases h'=3h or h'=h/3 cannot occur
on a genuine distinct-row pair with n true prime >3:
h'-h=kn and n cannot divide h or h' in mn=2eh+3.
They are also excluded in the common fixed-ratio row
dyad used in the usual R45 count.

The positive upper-sieve count therefore has precisely
the R45 five root factors. Its positive singular
divisor average in the real h,h',n relation also has
the same proof: this relation is unchanged by the
constant in the original mn, and cross slopes are
the same. True P,P' primality imposes all of the
neighbor small-prime exclusions, rather than the old
class-supported power-rough test, so does not weaken
that upper. The original h,h' ordinary/group profiles
are retained. This is an upper in the strict free
geometry only, as in R45. On the actual retained
true prime neighbors d=1; no fake prime factor in a
virtual position has been introduced.

With the R45 notation the natural de-weighted inner
bound is therefore

    Q_off^abs(E') << X U H_h^2 H_P^2/(C^2 L^8).

The outer norm is V H_e/L^2, with no independent Pprime
factor in it. Thus the unsigned per e-dyad linear
bound is X sqrt(H_e) H_h H_P/(C L^5); after the
O(L) e dyads and H_e H_h~H_Q it is
X H_Q H_P/(C L^4) per factor-dyad. The O(L) factor
dyads then give

    O(X H_Q H_P/(C L^3)) = O(S).

This is EXACTLY the natural square comparator scale
S=X_A/(phi(C)L^2), since C is fixed and X_A~X H_QH_P/L.
There is no extra prime log weight in this final
unweighted comparator. Inserting the two true Pprime
roots gains the two factors relative to a mask that
omits them, but those factors are already needed to
reach S; they do not constitute a fixed small relative
signed gain or any surplus. To use this budget in a
true-neighbor prime extraction the additional signed
cancellation, or a genuinely positive one-sided
comparison, remains necessary, and other factor
ranges must still be paid.

## 5. Scope and normalization limitation

A fixed small base fugacity under finite terminals is
particularly useful for (1)--(3): it needs no primitive-
root theorem and prunes all composite actual pairs
even before the final square statistic. Its tiny
harmonic prime-band perturbation preserves the model
prime atom. The weighted phase-specific proxy can be
inserted legally when weighting the extracted mn
itself. Neither statement evaluates the real affine
cross-mask mn-2 in the other extraction.

One might instead tune a history temperature to zero
so that dividing by the graph group product has only
a log-sized cost. For fixed graph marks D with
log D=O(H L^.4), a temperature lambda=L^-a,
.4<a<1, makes exp(lambda F(D)) bounded under the
usual F(D)=O(log D) height bound. With K=L/H^A,
lambda K >> H, so the R65 rare-label positive final
square estimate can still split F(q)<=K and the
exponentially damped remainder. But the fixed-
temperature Ford or fixed-fugacity power bounds
do not justify a uniform power exponent at that
moving temperature. More importantly the homogeneous
cross identity in §3 remains nonfactorable even if
this dilation-weight cost is removed. No additional
signed comparison has been established by tuning it.

Thus the top-exempt construction genuinely shrinks
the physical quadratic to its true-prime residual,
and has a legal full-profile ordinary discrepancy
family on the factorable side, but a positive lower
on the true adjacent prime atom (and twin infinitude)
is still unproved.
