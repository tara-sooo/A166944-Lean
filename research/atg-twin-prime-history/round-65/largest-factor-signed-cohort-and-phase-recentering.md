# R65: an actual largest-factor signed cohort and a legitimate phase proxy

We obtain two genuine positive signed residual examples on the
R62 full candidate model with Q=2u+3 true prime and P=2u+1
COMPOSITE. We also check exactly what happens to the §05
discrepancy test under a phase or a change of profile. These
results delineate which cohort-relative and phase manipulations
are not legitimate applications of #011. They are not lower
bounds for true P-prime rows or for twin primes.

## 1. Refined actual cohort and largest-factor switch

Use a_x(u)=A(u)Psi(u/x), L=log X and H=log L, P=2u+1,
Q=2u+3 and the same fixed admissible class as R62. Put w=L^A
with its established fixed choice, W=exp(sqrt L). Denote by M0
the R62 true-Q-prime, P-wrough model scale
X_A V(w)/(phi(C)L). R62's model lower and actual deletions leave
a positive mass >=c M0 of full-profile rows on which P is
squarefree and composite, and its largest TRUE prime r lies in

    X^(b/2) < r <= X^(1-b),

with one fixed small b>0. In particular both r and P/r are
in the literal polynomial Type II factor ranges, after harmless
dyadic endpoint margins. Here the profile is the original A,
not a low-pin h model.

There is still a positive subset with
k=Omega_>(P):=sum_(p>W) v_p(P) <= K=ceil(C_* H),
for sufficiently large fixed C_*. Indeed R62's actual Pin bound
(2) gives mu(p|P)<=C M0/p for W<p<=X^kappa (fixed small
kappa). On the squarefree rows Omega_> counts distinct primes,
so the sum of contributions of those p is O(M0 H), by the
ordinary prime reciprocal upper. At p>X^kappa there are only
O(1/kappa) prime factors in any row. The resulting actual
weighted first moment is O(M0 H). Markov removes at most
c M0/2 upon choosing C_* sufficiently large AFTER the
fixed R62 data. Write U_* for this selected full-weight
positive cohort; it still has mass >=c' M0 >= X/L^C.

This is an additional actual selection made using the
factorization of P. It is not a condition already allowed in
the #011 shifted correlation theorem. In particular we shall
not claim that its signed sum agrees with the one over all
the unselected candidate rows.

## 2. A genuine positive SIGNED residual with the usual prime proxy

On the polynomial row heights let
alpha_m=I_pr(m)-B_pr(m) be the original exact full-cell proxy
difference. Uniformly in a polynomial-height cell,

    0<=B_pr(m)<=C_b/(L V(W)) * I_W(m) <<_b L^-1/2 I_W(m).

The upper follows by the ordinary prime count upper and the
W-rough full-cell lower (fundamental lemma at W=X^o(1) in a
polynomial-length cell). The prime count lower and W-rough
upper also give c_pr(cell)>>_b 1/(L V(W)).
These are ordinary integer estimates, not a statement about
conditional prime samples.

Fix z>1 sufficiently large, independent of X, with
C_* log(1+1/z)<1/2. Use a single bounded companion weight

    beta_n = z^(Omega_>(n)-K) 1_(Omega_>(n)<=K)

on the admissible polynomial n ranges, and zero otherwise.
The exponent cap merely keeps the coefficient bounded by 1;
on every selected P all of its actual factors meet this cap.
This is a companion-only weight, not a prime selector in n.

On one fixed P from U_* sum all its actual factorizations mn=P
in the polynomial Type II ranges, with W-rough m. In particular
m=r, n=P/r is present. Set beta_* = z^(k-1-K) for this P.
As r is a genuine prime, its contribution is >=beta_*/2 for
large X. Each negative term must have composite W-rough m
with j=Omega(m)>=2. The companion coefficient is exactly

    beta_(P/m)=beta_* z^(1-j).

The number of these divisors with given j is at most binom(k,j)
(equality on squarefree prime support if all such divisors
are allowed; restricting the factor height only decreases it).
Therefore all their absolute negative contribution is at most

    beta_* (C_b/(L V(W))) z sum_(j>=2) binom(k,j) z^-j
       <= beta_* O_b(L^-1/2) z (1+1/z)^K
       = o(beta_*).

Other true prime factors contribute nonnegatively. Thus the
SIGNED sum on every one of these selected P is >=beta_*/4.
Because beta_*>=z^-K=L^-O(1), we obtain the actual positive sum

    sum_(u in U_*) a_x(u) sum_(mn=P) alpha_m beta_n
                        >= c M0 z^-K >= X/L^C'.           (1)

All these factorizations satisfy the physical polynomial ranges
and Wrough first factor; a dyadic partition has O(L) pieces and
at least one such piece has signed sum >=X/L^C''.
The U_* true Q-prime and actual factor cap remain present.
No Q-prime model is substituted at this step. The first factor
prime in (1) is a largest PRIME FACTOR of the composite P,
not a genuine P-prime root.

A rank-source comparison is not proved by (1). It does show
that a hypothesis of arbitrary inverse-log cancellation on THIS
actual Q-prime plus selected factor cohort, with arbitrary bounded
companion coefficients, would be false. The model weighted scale
here is at least M0 z^-K, retaining only fixed log losses. In
contrast the unmodified #011 theorem gives arbitrary log
cancellation on the UNSELECTED A population and does not accept
the U_* factor cap or true Qprime as a multiplicative mark
coefficient. The discarded high-omega rows can cancel (1);
nothing in the above bounds their signed contribution on the
much smaller weighted scale M0 z^-K.

## 3. Why a direct fixed-phase separation loses the ordinary discrepancy

One might try to remove the selection problem by encoding
Omega_>(P) with finite Fourier phases, separating it across
the factors m,n. On Wrough m, Omega_>(m)=Omega(m). But
multiplying the *usual* alpha by xi^Omega(m), for a fixed
complex unit xi!=1, does not preserve its ordinary
discrepancy. Indeed on each complete full cell with
c=#prime/#Wrough,

    Re[conj(xi) sum_cell xi^Omega(m) alpha_m]
       = c sum_(m Wrough in cell)
                      (1-Re xi^(Omega(m)-1)).             (2)

This is nonnegative and at least
(1-Re xi)c times the number of Wrough semiprimes in the
cell. There are >> |cell|/L such semiprimes at any fixed
polynomial cell height Y: choose a true smaller prime in
[Y^(.2),Y^(.3)], then a true larger prime in the induced
interval (Y/p, exp(Delta_L)Y/p). Their factor intervals
are polynomial, PNT in the latter fixed-log-relative
intervals is uniform, and the reciprocal mass of the former
prime band is bounded below by a positive constant. They
are distinct with unique such ordering, and both exceed W.

Using the ordinary lower c>>1/(L V(W))>>L^-1/2,
the harmonic real part of (2), summed over all complete
cells in a fixed polynomial dyad, is >>_xi L^-3/2.
More explicitly replace 1/m by the inverse cell lower
endpoint; the aggregate weighting error is O(Delta_L/L)
since sum_cell |alpha_m|<=2#prime in that cell. The
chosen cell precision makes this error negligible. Thus
even at principal character and Mellin frequency zero
the phase-modified alpha has a nonvanishing fixed-log
discrepancy, not the required arbitrary L^-B.

The exact algebraic compensation is

    xi^Omega alpha = xi alpha + (xi-xi^Omega) B_pr.

The first term is legitimately the original centered
sequence times a constant, but the second term has precisely
the nonvanishing ordinary contribution above. This is why
a bounded Fourier phase on the *companion* coefficient is
harmless in the original theorem whereas the same phase
on its discrepancy-bearing prime proxy is not.

## 4. A legitimate phase-specific proxy (uniform in the phase classes)

There is a constructive repair to this particular ordinary
discrepancy failure. Let S be any set of nonnegative integer
counts containing 1, even depending on X, and define

    J_S(m)=I_W(m) 1_(Omega(m) in S),
    c_S(cell)= #prime in cell / sum_cell J_S,
    B_S(m)=c_S(cell) J_S(m),
    alpha_S=I_pr-B_S.                                     (3)

Prime and Wrough terms are restricted to the ordinary
polynomial ambient as in #011. Every prime in such a cell
is Wrough and has Omega=1, so the denominator is positive
for large X and 0<=c_S<=1. These exact full-cell ratios
are defined BEFORE actual interval restrictions.

The sequence alpha_S satisfies the same arbitrary-log
character-Mellin discrepancy hypothesis of §05, uniformly
in S. Here is a direct proof, which does not assume any
distribution of Omega residues. For a nonprincipal
Dirichlet character of modulus at most L^B and any
ordinary polynomial dyad Y, write each Wrough m exactly
once by its largest prime q, with m=q r and q>=P^+(r).
Repeats cause no multiplicity: the largest prime value and
m/q are uniquely specified. For fixed r, the condition
Omega(m) in S is just Omega(r)+1 in S, independent of q.
The remaining conditions on q, including any interval
restriction on m, are a single prime interval (or empty);
q>=W. Hence log q>=sqrt L and the character modulus is
bounded by a fixed power of log q. Siegel--Walfisz in
this true prime interval gives arbitrary-L-power saving
in its containing size Y/r, uniformly in r. The character
at r is bounded; summing Y/r over r costs at most L.
This proves

    sum_(m in any interval in the dyad) J_S(m) chi(m)
                                               <<_A Y L^-A

for every fixed A, uniformly in S. The prime indicator
itself has the same estimate. Splitting into the full
logarithmic cells, c_S is constant, <=1, and there are
only fixed log-power many cells. Partial summation on
each cell pays the prescribed bounded-log Mellin
frequency |t|<=L^B and the harmonic factor m^-1.
Choose the Siegel--Walfisz precision after these fixed
powers. The character-Mellin discrepancy follows.

For a principal character of such modulus, every Wrough
m (and polynomial prime m) is a unit modulo that
modulus. The exact cell sums of alpha_S are zero.
The two partial endpoint cells cost O(Delta_L) in the
harmonic norm, and the variation of m^-1+it across
complete cells costs only a fixed-log factor times
Delta_L. Choosing the usual cell precision S1>2B+3
proves the required arbitrary-L^-B bound. Actual interval
restrictions are again made only after forming these
ordinary full-cell ratios. Thus no estimate for an
arbitrary factor-dependent coefficient has been assumed.

In particular for an integer d>=2, even growing with X,
take S={j:j=1 mod d}. Every d-th root of unity xi satisfies
xi^Omega alpha_S=xi alpha_S pointwise. Hence this
RE-CENTERED proxy, unlike the naive phase on the ordinary
proxy in §3, really can be used in the original §03/05
discrepancy-bearing coefficient with the phase constant.
A similar proof permits a rough test I_t intersected with
S, with its exact conditional-count proxy on J_S, as long
as the numerator is a subset of J_S; the true largest-q
interval in the numerator just has the extra lower q
cutoff and roughness requirement on r.

This result gives a legally centered phase family. It is
not a comparison of full phase-restricted prime samples
on adjacent true-prime shifts: the actual Q mask is still
absent from the available §03/05 theorem.

## 5. Positive residual even with the legitimate growing phase proxy

Take now d=K+1, K as in §1, and
S={j:j=1 mod d} in (3). Uniformly on the ordinary polynomial
m cells, there are Wrough composites having Omega=d+1.
In fact the following crude explicit lower will suffice:

    count_(cell, Wrough, Omega=d+1)
        >= |cell| exp(-O(d log(d+1)+H)).                  (4)

To prove it, let Y be the cell lower height and
Z=Y^(1/(d+1)); log Z is comparable to L/H, much larger
than log W. Choose d true primes independently in the
band whose log-coordinate interval is

    [(1-1/(4d)) log Z, (1+1/(4d)) log Z].

Its reciprocal mass is >>1/d by uniform PNT and
partial summation. For every such ordered prime tuple
leave one last true prime in the induced cell interval
(Y/product, exp(Delta_L)Y/product]. Its log height lies
between (3/4)log Z and (5/4)log Z up to vanishing
endpoint corrections. The interval still has fixed
log-relative length Delta_L. The ordinary prime number
estimate here is uniform: the free prime's log height is
>>L/H, so its standard PNT error is much smaller than
Delta_L times the free height divided by L, for the
fixed cell precision. Thus the count of last primes is
>>Delta_L Y/(L product). Sum the independent reciprocal
weights of the d earlier true primes and divide by
(d+1)! for maximal overcount of the resulting integer.
All factors exceed W, repeats are allowed, and the resulting
integer has exactly d+1 factors counted with multiplicity.
This proves (4). It uses no assumed asymptotic for growing
Omega tails.

The ordinary denominator in (3) is at most O(|cell|).
By (4) it follows that

    1-c_S(cell) >= exp(-O(H log H))

uniformly on the stated polynomial heights for d=K+1=O(H).
Now on EVERY selected actual P in U_* any Wrough divisor
has Omega<=K<d. Hence alpha_S(m)=0 for every composite
divisor in the polynomial factor range: it has Omega>=2
but cannot be 1 mod d. Actual prime divisors instead
give alpha_S(m)=1-c_S(cell)>0. In particular the same
largest prime r is present. With beta_n=1 we obtain

    sum_(u in U_*) a_x(u) sum_(mn=P) alpha_S(m)
                     >= c M0 exp(-O(H log H)) = X^(1-o(1)).   (5)

Again a dyadic subdivision preserves this exponent-one
lower in at least one polynomial Type II block. This is a
signed positive residual on a concrete true-Q-prime model,
with a genuinely arbitrary-log-discrepant first sequence
and an ordinary bounded companion. The phase property of
§4 is exact, but does not remove the selected factor mask.
The scale in (5) is subpower below X, not necessarily larger
than X L^-A for every fixed A; taking an old absolute
error bound is therefore not a relative comparison on
this signed mass. It is distinct from the fixed-log lower
(1), which uses the ordinary proxy and a damped companion.

Could one encode the entire source selection by exact
separate Omega strata and apply the newly legitimate
phase centering? If one adds the required cap
Omega(m)<=K-Omega(n) on the class 1 mod d with d>K,
then that actual support contains ONLY Omega=1 primes.
Re-centering the prime numerator within that support
makes c=1 and alpha identically zero: the desired
prime atom has itself become the proxy. The signed
residual is no longer (5). If one does NOT re-center
the smaller support, its local ordinary discrepancy is
not the one proved in §4. Thus there is no demonstrated
selection-free relative comparison here. Unselected
high-k rows of the same full original A may still cancel
either (1) or (5).

## 6. The true largest-factor / two-slot switch and constant-shift issue

For completeness consider putting the actual Q-prime label
inside the original §03 endpoint core, while retaining all
group marks of h. On a genuine paired §05 representation

    mn=2eh+1=P, m'n=2eh'+1=P',
    m'-m=2ek, h'-h=kn,
    z=m'h, z+k=m h',
    Q=P+2, Q'=P'+2,

the seemingly natural prime-slot carrier w=m'Q,w'=m Q'
has w'-w=-4ek. A polynomial-shift extension would at best
cover that shift: it LOSES the actual marks, since a group
prime dividing h gives Q=3 at that prime and m' is Wrough.
It is not a divisor of w. Also Q~X is a large prime factor
of w~XU (well above the original designated prime-slot
range below its quarter power).

If we keep both the full marked h and Q-prime factor, the
carrier w=m'hQ,w'=m h'Q' satisfies the exact identity

    w'-w = k(PP'+2).

Indeed the difference is kQ'+z(Q'-Q), and
2 e n z=P'(P-1). This shift depends on both row values.
It is not the fixed translation of the original graph.

More generally suppose a common polynomial F(P) is used
in the two symmetric one-end carriers m' F(P), m F(P'),
with fixed coefficients for fixed e,n. Write a=P'-P!=0.
The shift numerator is

    P F(P+a) - (P+a) F(P).

If F has degree d>=2 with leading coefficient c_d, its
leading term is (d-1)a c_d P^d, nonzero. It cannot be
a constant translate in P. To retain both actual
numeric factors h (proportional to P-1) and Q=P+2 as
polynomial factors requires degree at least two.
This rules out precisely this symmetric common
polynomial carrier route to the old shift theorem,
not arbitrary nonlinear or phase-dependent representations.
One could tailor unequal polynomials to a particular
two-row shift; that does not provide the original
shared, one-end invariant mark cores without new work.

Thus the real largest-factor/phase switches yield the
signed residuals (1),(5) and a genuinely usable ordinary
phase-centering tool, but they do not furnish an existing
§03/05 application retaining the true Q prime and full
A profile on all rows. No new genuine low-rank prime
supply or twin-prime lower has been established.
