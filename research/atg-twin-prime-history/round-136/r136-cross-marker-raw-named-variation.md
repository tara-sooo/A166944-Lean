# Literal cross marker and actual raw named-variation reduction

Keep the exact R120 raw B, R132 scale a*=log(33/16), and original
two physical orientations y=m+eps, eps=+/-2. In particular the
difference D=R_A-a*R_P is uncorrected: none of Z,Y,X or the
R133 change of W'' is inserted. We first give an elementary
global crossed/noncrossed source separation, then an actual
signed transfer on selected prime-pin incidences of the
original R124 rough parent population. Only the latter uses
the new R136 improved named-product progression theorem
proved separately by the lead, with the same literal prime
product source. Its proof is not duplicated here.

The result is a new actual raw conditional comparison in a
specific range, not an independent global lower on twins.

## 1. The global cross source has a power-small false A incidence

On any actual prime or A-supported partner y, write s=P^+(y).
If r is a prime factor of m in the range r>x^eta,
eta=.001, define C=1_(s=eps mod r). For a prime y=s this
condition is automatic. For a genuine A partner y=q s,
q<s and q>x^.01, the exact shift and r|m give

    q s = eps (mod r),       (q s,r)=1.
    C=1 if and only if q=1 (mod r).

Hence in the A case C can be one only when r<q<=sqrt(x).
In particular rq<=x. For fixed actual r,q with q=1(mod r)
the possible s lie in one progression mod r and have
length at most x/q. Dropping their primality, the number is
O(x/(r q)+1)=O(x/(r q)). Thus the total number of these
actual crossed A incidences, allowing **every** r>x^eta
and both orientations, is

    << x sum_(r>x^eta) 1/r
                     sum_(q<=sqrt(x), q=1 mod r, q>1) 1/q
    << x (1+L) sum_(r>x^eta) 1/r^2
    << x^(1-eta)(1+L).

No independence of the two actual endpoints has been invoked.
The divisor-bounded weight |B(m)|<=L tau(m)=x^o(1)
and 0<=A<=1 give the same crossed A **absolute signed-weight**
bound O(x^(1-eta+o(1)))=o(H). This holds also for arbitrary
bounded further tests on these actual incidences.

For a whole-domain representation of D, choose a single actual
r(m)=P^+(m) wherever B(m) is nonzero and r(m)>x^eta.
The omitted possible rows, with r(m)<=x^eta, require a prime
power ell=p^k>x^.01 with p<=x^eta in a nonzero von Mangoldt
slot of B. The elementary multiple count of all such powers
is O(x^(1+eta-.01)L), using at most x^eta choices of p,
at most O(L) exponents and x/p^k <= x^(1-.01).
Their weighted contribution is also power-small. Therefore
with C evaluated at this one actual r(m), on exactly the
original raw full population,

    D = sum B(m)(A(y)+a*P(y))(1-2C) + o(H).             (1)

The same statement for R uses a*=1. On squarefree parents the
exception of no available large r(m) cannot occur when B
is nonzero: then the von Mangoldt slot itself is a prime
above x^.01. Equation (1) also holds with the original
R124 squarefree x^delta-rough parent set Dcal restricted on
both sides, without changing its cutoff delta=1/3650.
Equation (1) is an exact-source readout with negligible
contamination, NOT itself a signed estimate. It preserves
the coefficient B and its entire global constant term.

## 2. Actual arbitrary-name signed variation of the A channel

We use the independently proved R136 sparse primitive-conductor
extension of R135 (4) for the actual source

    G_r(y)=A(y) g_r(P^+(y)),       |g_r|<=1.

In the version needed here it gives aggregate divisor-weighted
arbitrary-log AP error over named r and moduli n<=x^nu with
r|n, uniformly for x^eta<r<=x^gamma, gamma<.01, nu<.5
with fixed strict margins. This improves the older restriction
nu+gamma<.5; it does not assert the corresponding arbitrary
function of the genuine prime y on the P source.

First consider unrestricted parents and r in
(x^.001,x^.009]. Insert the actual r pin and arbitrary
g_r(s). The raw short Vaughan expansion and its principal
cancellation on **nonempty marked divisors** in R121 (1)
apply with the largest moduli [r,d ell] bounded by
x^(.49+.009). Here r<=x^.009<x^(36 delta), so the
principal cancellation remains in its original range.
The arbitrary named array is exactly G_r. The improved
progression theorem therefore gives, for every fixed J,

    sum_(eps,r,s) | sum_(r|m, A(y)>0, P^+(y)=s)
                         B(m)A(y) | <<_J x L^(-J).         (2)

This is variation of signed cell totals, not the sum of
absolute values of their individual physical rows. Choose
g_r(s) independently to be each cell's sign, in the two
orientations, after applying the estimates uniformly in
all bounded arrays. Power-small ordinary exceptional
terms in the R121 expansion are unchanged, since an
integer has at most O_eta(1) such prime factors. This
does not require a relative estimate within one short cell.

## 3. Retain the original squarefree rough parent set, at a smaller range

Select r in (x^.001,x^.002] and restore exactly Dcal.
For arbitrary g_r(s) as above, use the product-cut proof of
R124 product-cut.md, with ranks B_j=26+4j and the original
bands delta 16^(-j), not a new raised rough cutoff. The
pin r is outside all low bands. Each monomial consists
of a low-band product a and the marked r dividing m.
Its total height is at most

    alpha = .002+delta(26*16/15+64/225)
          = .00967610350076... < 36 delta.

The same unused-tail inequality of R124 permits the
boundary product in the positive error. The largest
combined short Vaughan modulus has height
nu=.49+alpha=.49967610350076...<.5.
All moduli are multiples of the named r, so the improved
R136 AP estimate and the same R121 short principal
cancellation apply. This value of nu would **not** satisfy
the old nu+.002<.5 condition. No arbitrary g_r(s)
is inserted into ordinary one-source BV without the new
named-product theorem.

For the roughness cutoff error, discard g_r by positivity.
Since the raw coefficient bound is C_B L tau(m) with
C_B=1, the actual R124 positive cutoff fork is unchanged
except for the harmonic sum with the selected prime pin.
For a boundary low product a and m=ar v, the bound is
tau(m)<=2*2^omega(a) tau(v); the half-divisor split of
tau(v) and the exact small-prime suffix are exactly R124
and R130. All positive moduli ar d remain below x^.52.
Summing 2/r over the actual band of r gives 2 log 2+o(1).
The same factor pays the entire selected incidence sum
without a second count of the opposite names, because an
actual A partner has exactly one s. The variable-band
domination follows from the same summable factorial bound
as R124. Consequently the actual two-orientation error
divided by H is bounded by

    E = 2 log(2) * [4*.38/.01] * (16/delta)^2
                       * exp(-4*26+2*20.174)/(1-.0074)
      < 1.65e-16.

This is certified by the attached rational verifier.
Squareful deletion on the remaining rough part costs o(H)
by a fixed-power saving and the divisor bound.

Define the actual cell

    T^A_(eps,r,s)=sum_(m in Dcal,r|m,A(y)>0,P^+(y)=s)
                            B(m)A(y).

The preceding comparison, taking the sign array of these
actual cells, proves

    limsup H^(-1) sum_(eps,r,s) |T^A_(eps,r,s)|
                          < 1.65e-16.                  (3)

This is the genuine raw signed estimate. In particular it
is not just a restatement of the elementary marker in §1.
It uses neither the small-r corrected W'' mass of R135
nor its protected/exterior balance.

## 4. Where the actual scaled signed variation is now concentrated

On precisely the same pins, rough parent set and real named
cells, define

    J_(eps,r,s) = B(s-eps) * 1_(s prime in the proper slab,
                              r|s-eps, s-eps in Dcal);
    D_(eps,r,s) = T^A_(eps,r,s)-a*J_(eps,r,s).

The definition of J retains the actual named prime and its
unique physical partner; it is not an average over its
possible locations. In noncrossed cells C=0, J=0 exactly.
In crossed cells C=1, the A contamination has aggregate
absolute weight o(H) by §1, even before signed cancellation.
Together with (3), this gives

    limsup H^(-1) sum_(eps,r,s:C=0) |D_(eps,r,s)|
                         < 1.65e-16,                     (4)

    sum_(eps,r,s:C=1) | D_(eps,r,s)+a*J_(eps,r,s) | = o(H).

Thus in the actual raw incidence measure all the possible
large **named signed variation** on these pins is concentrated
on the crossed prime-only cells, not assigned to an artificial
A comparison. On a split by any actual parent degrees
or physical profile subsets, (3) bounds the variation of the
sum of their signed totals together. It is not a separate
bound for either part of a split.

There is a rigorous weaker P estimate. For each r choose
one partner interval I_r in the physical slab. The ordinary
prime BV theorem with its interval maximum, the fact each
short modulus contains only boundedly many possible r,
and the identical R121 principal cancellation apply to
the source P(y)1_(y in I_r). The same product-cut error
is bounded by E for arbitrary choices of the interval
and r signs. Therefore

    limsup H^(-1) sum_(eps,r) sup_(interval I)
                       |sum_(s in I) J_(eps,r,s)|
                         < 1.65e-16.                     (5)

The prime source in (5) does not have arbitrary unrelated
weights on all s labels: it uses the actual interval
maximum of BV. Equivalently bounded-total-variation tests
in the named real position have the corresponding integrated
bound by partial summation. This distinguishes the established
one-source signed estimate from the much stronger arbitrary
prime-name variation. Indeed the latter would amount to
the sum of |B| over individual true P rows, because each
such prime name has just one physical partner.

## 5. The remaining actual coefficient-dependent comparison

Equations (2)--(5) concern named **pin incidences**. A row
with several r in the band is counted several times; a
row with none is absent. There is no unauthorized disjoint
partition, and no inference from signed incidence
cancellation to cancellation on the union. The full
readout (1) can use r(m)=P^+(m), but that chosen r is a
high factor depending on the actual parent. The progression
theorem above permits b dividing a short modulus, and
bounded arbitrary functions of b and s on the partner,
not arbitrary constraints on the other parent factors.
It applies only below gamma=.01 with a strict margin:
a B-active squarefree parent is guaranteed a prime factor
above .01, NOT a pin in the proved small bands. For
instance the open three-factor coordinate region near
(.30,.33,.37) has B/L=1 on the limiting simplex and no
such small pin. This is an algebraic support observation,
not a claim of positive actual density of its opposite
prime partners.

In particular the global coefficient B cannot be projected
onto the selected r,s arrays using their cancellation
alone. A partition using one actual pin per parent must
retain its dependence on the complementary factor
profile, and the actual crossed prime contribution must
still be evaluated with that same coefficient. The true
Q_AA of R132 is unchanged. The original goal is the
strict whole-domain upper for D-Q_AA, not the variation
of a small subset after erasing the prime-only cells or
the unpinned constant term. We have proved no independent
upper on those remaining actual signed quantities.

The new estimates (2)--(5) are paper-level consequences
of the proved R136 named-product AP input, ordinary prime
BV, R121 short cancellation and the actual R124 positive
gate error. The coefficient certificate does not verify
the analytic inputs in Lean. There is no new lower for
twins, nor a claim equivalent to their proof.
