# Raw scaled-partner signs on the physical R128 closure

This answers the specific possible transfer of the R128 closed
negative credit into R132's whole-domain scaled contrast. It does not
invent another credit or change the original Chen weights. The
outcome is negative: on degrees 3 and 4 of that very same closed
population the raw coefficient has both signs, and its entire
possible negative contribution is smaller than the old signed
credit. The remaining global comparison is still open.

## 1. The exact population and the true global target

Retain the two orientations, half-slab, (P,A,B,L,H,M) and
(a_*=\log(33/16)) of R120 and R132. Write (u=.48). The
R128 closure population `C` consists of the squarefree one-pin
parents in Pcal whose least log-height t lies in a strip
(l,h] of width 1/4000 in (.012,.08], with all other factors' log-heights
greater than the original table value z for that strip. Their
opposite integer is the **actual** (A)-semiprime
(y=q s), with smaller factor (.01<\log_x q\le l-.001).
The parent pin is r. Therefore (r s>x) for large x and the two
cross-divisibilities of R128 really close the shift. All these rows
have (P(y)=0); no new prime condition is imposed.

Put (C_j=C\cap\{\Omega(m)=j\}).
On (C_2), (B=0). On (C_j), (j\ge3), the parent
has (A(m)=P(m)=0), so there is no (Q_{AA}) or (Q_{PP})
term attached to that physical pair. In particular, its contribution
to R132's (D=R_A-a_*R_P) is simply (B(m)A(y)).

Recall R132's independent whole-domain identity and actual bound,
where (T=N_2/M):

$$
 D-Q_{AA}=(1-a_*)S-a_*Q_{PP}+o(H),\qquad
 (D-Q_{AA})/H > .12384-1.58588T+o(1).
$$

An independent upper (D-Q_{AA}\le .12H) on unbounded slabs
would suffice. This target is about the unchanged full population,
not the sign on C alone.

## 2. Exact degree-three and degree-four signs on C

Use the log-height normalization by (L=\log x).
The total height is \(\sigma=\log m/L=1+O(1/L)\).
When the largest factor exceeds (x^{.52}), the stipulated
raw (B) is zero; otherwise keep all the literal terms.
All prime factors of these parents have height (>.01).
Consequently, in the retained part of C, the raw coefficient is

$$
 B/L=\sum_{d\mid m,\ \log_x d>u}\mu(d)
                  \sum_{p\mid m,\ p\nmid d}\log_x p.
 \	ag{1}
$$

In the limiting log-coordinate simplex we may take `sigma=1`
and disregard the subset-height equalities. The boundary
errors are (o(H)): by the same finite-box positive ordinary
source estimate of R128, the strips of width tending to zero at
any of these finitely many hyperplanes have limiting mass zero.
All factors here are above fixed positive powers, and the profile
weights in (1) are bounded. This argument also covers the possible
triple just below (u) when the largest height is within
(O(1/L)) of .52. No limit is inferred for the pointwise value
on a thin boundary.

For degree 3 write sorted heights (t,b,c). All double subsets
are long. Long single subsets give the only additional negative
terms. Hence (B/L) in the unit simplex is exactly

| Region | B/L |
|---|---:|
| b,c\(\le u\) | 1 |
| b\(\le u<c\) | c |
| u<b,c | -t |

This also follows from (1), since the long double subsets
alone contribute the sum of all three heights.

For degree 4 write (t,b,c,d), with d the largest height.
Both t+b and t+c are short, since t+c>.48 would make
(t+b+c+d>.96+z-t>1) throughout the original pin table.
The conjugate pairs c+d and b+d are therefore long. All
triple subsets are long, contributing (-1). The only possible
long singleton is d. Of the remaining conjugate pair t+d,
b+c, at least one is long. Summing (1) gives

| Region of pair heights | d\(\le u\) | d>u |
|---|---:|---:|
| t+d short, b+c long | 2t | impossible |
| t+d long, b+c short | 1-2d | -d |
| both long | 1+t-d | t |

Here the single long d contributes (-(1-d)), explaining
the second column change. In particular the only negative
degree-4 region is (d>.48, b+c<.48); its value is (-d),
and the last condition implies (t+d>.52).
Outside this region the pointwise coefficient is nonnegative.
These sector formulas use exactly the uncorrected B, not W'
or W''.

Both signs correspond to relatively open profile regions
on the original support. For instance at t=.0301, z=.185,
degree-3 profiles (.0301,.481,.4889) and (.0301,.471,.4989) give
opposite signs; at t=.063, z=.17, degree-4 profiles
(.063,.211,.226,.50) and (.063,.25,.28,.407) do also.
All their eligible smaller opposite partner heights can be
taken strictly between .01 and the corresponding l-.001.
This is a statement about algebraic profile regions, not
a claim that specified actual simultaneous prime-product
rows have a positive asymptotic density.

## 3. A single real shifted upper measure for both signs

Use exactly the ordinary shifted *restricted* (A) upper
proved in R128 true-high-label-closure-and-shift-localization.md
section 2. In a strip (l,h], its multiplier is

$$
 s_l=2\log\frac{.49}{.5-(l-.001)}.
$$

The proof in that note pins the genuine smaller factor q of y
and uses the allowed dimension-one upper square on its actual
prime cofactor, with exponent `log_x q+2c<1/2` and the actual
prime-product progression estimate. Hence it applies to
any bounded nonnegative finite-box parent profile weight, and
then its limiting Riemann integral, including the absolute
negative and the positive pieces of (1) separately. We do
not subtract two upper bounds to estimate a signed difference.

With the normalization of R128, the two-orientation factor
for the actual small prime r in this strip is
(2\log(h/l)s_l).
The remaining integrals have ordinary reciprocal-height
density, over sorted unordered macro factors at a fixed t.
The following four per-t envelopes are valid uniformly in
t in the strip:

* Negative degree 3: b,c>.48 imply
  ( .48<b<(1-t)/2). The integrand is (t/(bc)).
  Its integral is at most
  (h(.02-l/2)_+/.48^2).
* Negative degree 4: integrate d in
  ((\max(.48,.52-t),.52]).
  Its interval has length at most min(h,.04). As b+c<=.48,
  the sorted b interval has length at most .24-z.
  The factor d in the absolute weight cancels its reciprocal
  denominator, leaving (1/(bc)\le1/z^2). The bound is
  (\min(h,.04)(.24-z)/z^2).
* Positive degree 3: its weight is at most 1.
  On the largest-factor gate, (b\ge.48-t),
  (c\ge(1-t)/2). The b interval has length at most
  .02+t/2. The bound is
  ((.02+h/2)/[(.48-h)(.5-h/2)]).
* Positive degree 4: its weight is at most 1+h.
  Over the sorted simplex b,c,d>=z summing to 1-t,
  the two-dimensional coordinate volume is
  ((1-t-3z)^2/(2!3!)).
  Each product bcd is at least (z^2(1-t-2z)),
  by expanding the nonnegative increments over z.
  The bound is
  ((1+h)(1-l-3z)^2/[12z^2(1-h-2z)]).
  No largest-factor restriction is needed for this last upper.

Apply these bounds to nonnegative true weights (B_-/L)
and (B_+/L). Multiply by exactly the common factor above
and sum all 272 strips, with the original z table. Write

$$
 N_j=\sum_{C_j} B_-(m)A(y),\qquad
 P_j=\sum_{C_j} B_+(m)A(y).
$$

The accompanying rational script uses a positive logarithm
series, explicit geometric upper tail and upward rounding.
It certifies limiting upper bounds in H units:

| | Negative | Positive |
|---|---:|---:|
| j=3 | .0000733 | .09067 |
| j=4 | .0301842 | .32877 |
| combined | .03026 | .41944 |

For example the unrounded numerical enclosures from the script
are .030257450069 and .419419721844 for combined negative and
positive. These are **upper estimates on actual masses**, not
numerical predictions of their signs or a simulation of the
physical rows. Thus the whole low-degree closed raw contribution
satisfies

$$
 -.03026\le\liminf \frac{\sum_{C_2\cup C_3\cup C_4}B A}{H}
 \le\limsup \frac{\sum_{C_2\cup C_3\cup C_4}B A}{H}
 \le .41944.                                                   \tag{2}
$$

In particular even the entire negative raw mass in these
degrees is less than half of the old closed W' credit .06965H.
One cannot retain that credit as a negative raw D term from
these degrees. This does not exclude extra raw credit at higher
degrees, which have not been evaluated here. Nor does it assert
that W' credit arises only from these low degrees.

## 4. What the closure budget does and does not change globally

Let (D_{rem}) be the entire original D with exactly
(C_2\cup C_3\cup C_4) omitted from its (B A) term;
keep (Q_{AA}) unchanged, including any genuine semiprime
pairs in C2. To attain the whole target .12H with strict
margin, the remaining original signed expression necessarily
must satisfy

$$
              (D_{rem}-Q_{AA})/H\le .15026+o(1)
$$

on the selected sequence, even if the removed cohort attains
its maximally favorable value in (2). This is necessary, not
sufficient. Conversely the lower (2) provides no independent
negative contribution, and pairing its positive upper with a
remaining upper would require the latter below
(.12-.41944=-.29944). Neither sign estimate of the remainder
is available. In fact the R132 global identity stays unchanged;
it is not permissible to add the former corrected closure
credit to the new scaled contrast.

The exact shift closure distinguishes the R126 matching model
as an observable, but not the required sign on these raw rows.
The available progression lower for the pinned population in
R128 is for a rough complementary integer, not for the
particular three/four prime profiles of the negative region.
The actual upper envelopes in this note cover both signs and
give no independent positive lower of the negative part.
Evaluating the mixed true-prime source S with an upper less
than its existing Chen lower under finite twins would likewise
be precisely new shift-specific arithmetic, rather than a
consequence of closure. We have neither such an upper nor an
independent compensating whole-domain signed estimate.

The conclusion is a quantitative limit on this proposed
global transfer, not a new success of a local cap towards
the twin lower. Further splitting of this closed population
without new joint information cannot justify the needed
strict sign. The paper-level input is the already proved
R128 restricted actual positive response; the numerical
verification is exact rational arithmetic only.
