# A sharp lattice count for the actual two-row thermal quantity

This is a paper argument on actual adjacent integers in the Round-16
stable matrix. It uses only a fixed supplied finite set of **genuine**
twin endpoints and ordinary congruence counting, not a model for the
primes. It supplies no new twin endpoint.

Fix a nonempty finite set S of r distinct true endpoints (>3). We
always let B tend to infinity with S and r fixed. Write L=log B, W=prod
S, and use the actual dyad B/2<n<=B, n=5 mod 6. Since gcd(n,n+2)=1,
put
```
x_q(n)=log(q) v_q(n(n+2)),     a(n)=sum_{q in S} x_q(n),
A_S(n)=exp(a(n))=[n(n+2)]_S,
D_S(n)=sum_{q in S} f(x_q(n)/L),
f(u)=log 2-log(1+exp(-u)),   u>=0.
```
D_S is exactly the restricted finite-place deficit on the same
physical stable matrix; the true all-place quantity is at least D_S
and equals it if S is the entire terminal set.

Define
```
d_r^*=r f(1/r),       s_r(d)=r f^{-1}(d/r)
   = -r log(2 exp(-d/r)-1),       0<d<d_r^*.
```
In particular s_r(d)<1. For fixed 0<d_0<d_r^*, uniformly in all real
0<d<=d_0 (including d varying with B), the following stronger form of
the fixed-temperature CRT supply holds:
```
# { n in the dyad: D_S(n)>=d }
  asymp_{S,d_0} B^(1-s_r(d)) (1+min(d L,sqrt L))^(r-1).     (1)
```
For fixed d>0 the logarithmic exponent is **(r-1)/2**, not r-1.
The curved constraint eliminates most of the unrestricted simplex
of exponents. For r=1 the factor is interpreted as 1.

## 1. Sharp upper estimate

Write s=s_r(d) and w_q=log q. For any counted row Jensen gives
D_S<=r f(a/(rL)), so a>=sL. In fact f''(u)=-exp(u)/(1+exp(u))^2.
Since a<=log(n(n+2))<=2L+O(1), its curvature is bounded away
from zero on the required compact interval [0,3] for all large B.

Split into shells a in [sL+j,sL+j+1), j>=0. For a vector in such
a shell, use Taylor around its mean a/r to get, with an absolute
m>0,
```
d<=D_S<=r f(a/(rL))-m/(2 L^2) sum_q (x_q-a/r)^2.
```
Because 0<f'<=1/2, r f(a/(rL))-d <=(j+1)/(2L).
Consequently
```
sum_q (x_q-a/r)^2 <= L(j+1)/m.                 (2)
```
The first r-1 coordinates range on fixed lattices w_q Z_{>=0}
and each is bounded by a and by a/r+O(sqrt(L(j+1))). The last
coordinate lies in one interval of length 1 after those are fixed.
Thus the number of vectors in the shell is at most
```
C_S (1+min(sL+j+1,sqrt(L(j+1))))^(r-1)
 <= C'_S (1+j)^(r-1) (1+min(sL,sqrt L))^(r-1).
```

For each vector, the positive prime-power factors of A_S can each
be assigned to n or n+2. Coprimality gives at most 2^r assignments,
each a single progression modulo A_S. Discarding conditions of exact
exponents only enlarges the count. The dyadic upper bound is therefore
O_S(B exp(-sL-j)+1) per vector. Summing the first term over j gives
the upper estimate in (1), as s is comparable to d on [0,d_0].
All +1 terms together are O_S((1+L)^r): there are only that many
fixed-palette vectors with a<=2L+O(1). Since s_r(d)<=s_r(d_0)<1,
this error is absorbed, uniformly in d.

## 2. Matching lower estimate on the actual dyad

Here are explicit choices ensuring uniformity as d tends to zero.

Let h=1+min(sL,sqrt L), choose a small fixed eta>0 depending only on
r, say eta=1/(100r^2), and put w=max_{q in S} w_q. Fix a distinguished
prime q_r. Take a fixed large constant C0 (chosen below), and set
mu=(sL+C0)/r. For each of the first r-1 coordinates choose an integer
exponent independently so that
```
|x_q-mu| <= eta h + w .
```
If C0 is sufficiently large in terms of r,w then every one of these
coordinates is positive, and there are >>_S h choices in every such
lattice interval. Set the last exponent by a ceiling, so that the
total mass lies in
```
a in [sL+C0,sL+C0+w_{q_r}).
```
Its positivity follows from mu-(r-1)(eta h+w)>0 for large fixed
C0, since h<=1+sL. There are therefore >>_S h^(r-1) distinct vectors.

The variance of these vectors satisfies
```
sum_q (x_q-a/r)^2 <= K_S h^2
```
for a constant independent of C0 and d: centering at (sL+C0)/r
makes the residual rounding at most w_{q_r}, independent of C0.
Since h<=1+sqrt L, this is O_S(L). Also |f''|<=1/4 globally, so
```
D_S >= r f(a/(rL)) - (1/8L^2) sum_q (x_q-a/r)^2
    >= d+c_{r,d_0} C0/L-O_S(1/L).
```
In the last step, f' is uniformly bounded below on a fixed interval
containing s_r(d_0)/r, for all sufficiently large L. Choose C0 once
to dominate the variance constant, and then let B grow. Thus every
vector satisfies D_S>=d.

Fix any assignment of the r primes to the two actual integers.
For each positive exponent e_q impose the single residue
```
n = q^{e_q}      mod q^{e_q+1}   (if assigned to n),
n = -2+q^{e_q}   mod q^{e_q+1}   (if assigned to n+2).
```
The opposite integer is automatically a unit at q. With n=5 mod 6,
the CRT modulus is exactly 6W A_S, of order_S B^s, uniformly o(B).
So each vector gives >>_S B^(1-s) actual physical rows in the
specified dyad, with precisely those S-valuations; different vectors
are disjoint. This proves the lower estimate in (1).
If r>=2 a fixed nonempty assignment to each side and d fixed (or
dL tending to infinity) makes both adjacent integers composite,
since every selected exponent grows to infinity. More generally
C0 may be enlarged once to make every exponent >=2 even when dL
is small, again making both composite for a nonempty split.

## 3. The exact critical window on every dyad

At s=1 the previous +1-error argument for the entire level event
no longer applies. However, a sharp result is available in a fixed
window on the actual mass. Fix constants c,C with
```
c > log(12W),      C-c > w_{q_r}+1.
```
Then for sufficiently large constant K depending only on S,c,C,
```
# { n in the dyad: L-C <= log A_S(n) <= L-c,
                    D_S(n)>=d_r^*-K/L }
       asymp_{S,c,C,K} L^((r-1)/2).              (3)
```
Both integers may again be required composite if r>=2.

For the upper estimate, Jensen and the same curvature inequality
as (2), now with a<=L-c, show that every accepted vector has
sum_q(x_q-a/r)^2<=2KL/m. There are O_{S,K}(L^((r-1)/2))
lattice tuples, since the last coordinate now lies in a fixed-width
interval. A vector gives O_{S,c,C}(1) physical rows by CRT
because A_S>=B exp(-C).

For the lower estimate center the free r-1 coordinates at
(L-C)/r and let them vary independently within fixed multiples of
sqrt L. Choose the final exponent by a ceiling so that total mass
a in [L-C,L-C+w_{q_r}), inside the required window. All exponents
are positive and grow linearly in L; the variance is O_S(L).
Taylor gives D_S>=d_r^*-K/L once K is chosen large enough:
the loss from the total mass shortfall is <=C/(2L),
and the variance costs O_S(1/L). The exact-valuation CRT modulus
is <=6W exp(-c)B<B/2, ensuring at least one actual row in
**every** physical dyad per tuple. The tuples are disjoint,
giving the lower order in (3).

This is a critical-window result, NOT an upper estimate for rows
of mass larger than L-c, and NOT a claim for an arbitrarily small K.

## 4. The curvature gap, and what it does not prove

For fixed r, as d/r tends to zero,
```
f^{-1}(v)=2v+v^2+v^3+O(v^4),
s_r(d)=2d+d^2/r+O(d^3/r^2).
```
The inverse formula also shows s_r(d)>2d exactly for d>0.
For the certified r=204 endpoints and d=1/4, direct evaluation gives
```
s_204(1/4) = 0.50030674850474217844...
1-s_204    = 0.49969325149525782156...
s_204-1/2  = 0.00030674850474217844...
d_204^*    = 0.49938725551545090476...
```
The corresponding lower count is B^0.499693... times L^101.5,
on every sufficiently large dyad. All implied constants depend on
the supplied 204 endpoints; there is no simultaneous growing-r
assertion.

If S is the entire finite terminal set, (1) is its true two-row
level-count asymptotic order, not just a construction. If the
terminal set is infinite, for every fixed R large enough one can
choose R actual endpoints and (1) gives a lower for the full D.
Since s_R(d) decreases to 2d at fixed d<1/2, this proves
```
liminf_{B->infty} log(# {D>=d})/log B >= 1-2d
```
conditional upon infinite terminals, by first fixing R. It does
not prove that lower inequality unconditionally or that the full
count is >>B^(1-2d). The fixed-r lower falls short by a real
power of B; its logarithmic factor cannot bridge that gap.

Formula (1) also quantifies the small-d window without moving r:
```
log( # {D_S>=d} / B^(1-2d) )
 = -L(s_r(d)-2d) + (r-1)log(1+min(dL,sqrt L)) + O_{S,d0}(1).
```
In particular if d=c0 sqrt(log L/L) with fixed c0>0, this equals
```
((r-1)/2 - c0^2/r) log L + o(log L).
```
The polynomial compensation changes sign at
c0^2=r(r-1)/2. For d sqrt L=O(1), the curvature penalty has
only constant magnitude and the apparent gap is not a new endpoint
signal. If d >> sqrt(log L/L) but d<=d0, the curvature penalty
dominates every fixed logarithmic factor for the fixed palette.

The continuous saddle/curvature calculation has thus already been
converted into exact actual exponent-lattice counts, with the sharp
rounding and CRT margin. It cannot by itself supply the missing
fixed positive power: under a finite complete palette (1) is a
matching upper bound. A lower reaching 1-2d for one fixed d must
use genuine terminal mass beyond every fixed finite palette;
the existing ordinary residue laws or newly arriving terminal
labels within F^h do not suffice, since D measures original
terminal divisors of n,n+2. No such independent analytic lower
has been established here.

If the temperature is prescribed separately as 1/log n instead of
1/L, (1) has the same order with the same exponent. On this dyad
the resulting deficit is at least D_S, and exceeds it by O(1/L):
use f'<=1/2, log n=L+O(1), and a<=2L+O(1). For the upper bound
replace d by d-O(1/L) in (1), when this is positive. The inverse
f^{-1} is uniformly Lipschitz on the fixed allowed range and the
factor 1+min(dL,sqrt L) changes by at most constant multiples. If
d=O(1/L), (1) is already of order B and the trivial upper suffices.
The same reasoning applies to (3) after changing its fixed K.
