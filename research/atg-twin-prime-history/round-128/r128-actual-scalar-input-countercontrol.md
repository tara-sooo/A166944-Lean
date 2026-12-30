# The R127 scalar constraints together remain feasible without the prime-pair atom

This is a new check on the **actual list of positive and signed scalar constraints** in
R118, R126, R127. It uses the R126 matched-block localized parity countermeasure as
an input, not a new counterexample to genuine fixed-shift arithmetic.
In particular the countermeasure never asserts that its pair coordinates differ by
exactly two. The first moments and the arithmetic factor labels are genuine; the
joint placement is not the actual one.

Use the fixed R120 asymmetric A,P,F, the fixed R117/R118 W, and the exact R123
frozen g,w of R127. Write L=log x, H=Pi_2 x/L, M=H/L. The references are
R126 parity-countermeasure-for-the-fixed-chen-ledger.md §§6–9
(fixed R126 commit 7477142...); R127 global-mixed-chen-response.md and
r127-six-scale-frozen-response.md; and R118
fixed-lewulis-score-positive-signed-residual-threshold.md.
The external classical and modern distribution inputs of the latter papers are
not used to assert any different joint arithmetic in this model.

## 1. True factor data in the old positive measure

Use exactly the R126 matched-block measure C* with z_cut=exp(L^a), fixed
1/2<a<1, block lengths ell~x exp(-L^(1/4)), normalization 2Pi_2/ell, and
the localized factor 1-f(m)f(y). Here f=lambda times the cutoff-rough
indicator. Retain its actual integer coordinates, actual true prime and
semiprime tests, gcd exclusion, and logarithmic arithmetic weights.

For any m in a fixed-power-rough support and true prime y in its matching
block, the parity factor is 1+lambda(m). On the squarefree portion this
factor is 2 for even Omega and 0 for odd Omega. In that block w_R126(m)=1+o(1)
and w_R126(y)=1+o(1); the ordinary PNT with its zero-free-region error gives
ell/L(1+o(1)) genuine prime values of y, uniformly in the block. The possible
gcd exclusion removes at most a bounded number of those primes. Thus a
single actual m in that support has total prime-partner measure

    (2Pi_2/L)(1+lambda(m))(1+o(1)).

The estimate holds with the root log weight log(y)/L=1+O(1/L), and the
uniform relative error pays every bounded score on our rough supports.
These supports have ordinary size O(x/L) by the usual prime-product
integrals (or elementary rough sieve). No conditional prime-pair
distribution is claimed. The reversed orientation obeys the same formula.

For any fixed bounded piecewise continuous function G of the log-prime
coordinates and integer factor count on a fixed positive-roughness
squarefree support, its true bare ordinary half-slab mass in each degree j is

    (x/(2L))( I_j(G)+o(1) ),

where I_j is the ordered simplex integral with coordinate sum one and
density da_1...da_(j-1)/prod a_i. This is the same actual ordinary PNT
product evaluation used in R123/R124: fix all but the last prime, use the
PNT on its slab, then take reciprocal prime measures on the other slots.
All factor coordinates are bounded below by a fixed positive exponent.
Consequently, in either orientation, C* gives the prime-partner signed
mass normalized by M as 2 sum_{j even} I_j(G). This statement concerns the
specific weighted nonphysical measure, not the physical shift.

## 2. Exact R118 positive quantities, including the full Chen score

Here use the literal R117 score
W=mu^2 1_(P^->x^(1/8))(1-J/2-I_3/2), with J the number of factors at
most x^(1/3) and I_3 the specified three-prime pattern. Odd factor counts do
not occur on the model P partner, so I_3 and the R118 T term are identically
zero there. There is no twin term. The only possible squarefree even
degrees at this roughness are 2,4,6 (8 cannot fit, except at the
zero-volume threshold which cannot consist of distinct primes).
The weighted model A1 uses the indicator R, A2 uses RJ, and C_W=A1-A2/2-T/2.

For two factors, direct integration gives

    I_2(1)=log 7,
    I_2(J)=log(7/2),
    I_2(W)=log 2 + .5 log(7/2).

Indeed the smaller log-prime coordinate ranges from 1/8 to 1/2; the
score is 1/2 below 1/3, then 1. The other coordinate is necessarily
above 1/3 whenever the smaller is at most 1/3.

Here are inexpensive certified bounds valid without a numerical
multi-dimensional integral. Put z=1/8, U=1-jz,
V=U^(j-1)/(j!(j-1)!), D0=z^(j-1)(1-(j-1)z), D*=(1/j)^j. On the ordered
simplex set D=prod a_i. It is between D0 and D* by expansion in nonnegative
increments and AM-GM. Its uniform projected mean is exactly

    E D = sum_{k=0}^j binom(j,k) z^(j-k) U^k /
                              [j(j+1)...(j+k-1)],

the denominator for k=0 being one. To see this expand D in the excess
coordinates u_i=a_i-z and use the Dirichlet integral
E prod_{i in S}u_i=U^|S|/[j(j+1)...(j+|S|-1)] for distinct slots.
Symmetric averages are unchanged by ordering. Jensen and the inequality
1/D <= [1-(D-D0)/D*]/D0 give

    V/E D <= I_j(1) <= (V/D0)(1-(E D-D0)/D*) <= V/D0.

For j=4 this gives I_4(1)>.29053 and I_4(1)<.38942; for j=6 use merely
I_6(1)<.000988. Since J<=j, W=1-J/2>=-1 at j=4 and >=-2 at j=6. The
model's scalars therefore satisfy the following with strict slack:

    A1/M >= 2(log7 + I_4(1)) + o(1) > 4.4728+o(1),
    A2/M <= 2(log(7/2)+4 I_4(1)+6 I_6(1)) + o(1) < 5.6328+o(1),
    T=0,
    C_W/M >= 2(log2+.5log(7/2)-I_4(1)-2 I_6(1))+o(1)
            > 1.8562+o(1).                                  (1)

In particular all R118 modern lower/upper inputs (4.4553546, 5.9054581,
1.2108579 with strict model slack) are feasible simultaneously on this
specific measure; its strongest C_W lower .89719 is strictly satisfied.
The same is true of the earlier classical constants. In fact D_W=C_W
in this model, since on every surviving W row with P partner the parity
is even and the row is squarefree. Thus its actual Chen positivity does
not produce the odd-parity component. It violates the desired new signed
comparison C_W-D_W>0, while matching the positive scalar inequalities.

## 3. All R127 extra positive source constraints

Let g_* be the exact ordinary limiting integral of R123 response §3
for g=A²/w, already certified there as g_*<.325499496680.
Since g is supported on true squarefree semiprimes with smaller factor
exponent>.01, every such coordinate is even on our roughness cutoff.
Therefore

    sum_(one orientation) g(m)P(y)/M = 2g_*+o(1).

On .25<t<=.48 one has g=t² in the limiting integral. Hence already

    2g_* >= 2 integral_.25^.48 t/(1-t) dt
          = 2(log(.75/.52)-.23) > .272 .

This satisfies R127's true lower .09639317 (at its N_2=0).
The full positive response from R127 on both orientations is particularly
simple:

    L sum g(m)(P(y)+w(y))/H = 4g_*+o(1) < 1.302+o(1).

The g*w term vanishes exactly since both coordinates are actual
semiprimes, killed by the same-parity factor. Thus the frozen full
response bounds 2.797930, 2.810508, 2.827955432497 are satisfied with
room to spare; the symmetry upper for Q_AA is also satisfied (both sides
zero). No adjustment to g,w is made.

R127's further cut quantities C(a) count the actual P partner with m
prime or an actual squarefree semiprime with least exponent>a.
Their values in this model are explicitly

    C(a)/M = 2 log((1-a)/a)+o(1)

in either orientation, because the prime-prime atom is absent and the
two-factor bare integral on (a,1/2] is the displayed logarithm.
The R127 lower (2) is at most (2/B)log(B/a-1), since its I_3,U_4 costs
are nonnegative, B=.5709. On [.20,.27] the difference
B log((1-a)/a)-log((B-a)/a) is increasing: its derivative is
B(1-B)/(a(1-a)(B-a))>0. Its value at .20 is >.17 by the
positive log-series bounds, so all the cut inequalities hold, even
before their upper subtractions. (The special .25 lower .35876
is also strictly smaller than 2log3.) The simultaneous weighted
R127 inequality (3) continues to hold since its pointwise arithmetic
inequality has the identical P, A, W and g values on the supported
rows and we use a nonnegative measure. There is no need to assume
independence of its eight actual cut counts in this numerical check.

The companion rational script checks (1), the gP lower and the C(a)
comparison, with positive log series and explicit positive remainders.

## 4. Reconciliation of the whole ledger rather than a new feasible scalar chosen by hand

In this R126 model R120 gives exactly the old limit

    N2=0, Q_PP=Q_AA=0,
    R/H -> beta=2(1-log(33/16))=.5521623215... .

This uses its already verified arbitrary-log true rough-source divisor
moments (the short-divisor expansion is unchanged), not a choice of R
independent of P and A. All R126 finite coefficient formulas and signed
short-tag moment cancellations hold in the same model. Its extra
disjoint pinned-family negative credits follow from those same ordinary
and prime-conditioned sieve moments: their positive lower, product
moment bounds, and pointwise sign formulas remain true under this
nonnegative weight. Model rows on the complement carry the corresponding
compensating signed sums. Thus R127's improvement of the global upper

    R/H + (16/9) N2/M <= 3.157306+o(1)

also holds, by direct verification with strict slack. It does not
exclude N2=0 when taken together with *all* its extra mixed and
positive scalar constraints. This checks the new actual constraints
in one explicit measure, including the earlier full Chen score and
its A1,A2,T inputs; it is not merely the observation that an older
countermodel killed same-parity mass.

The exact physical relation y=m+2 is absent from the measure. A new
shift-dependent analytic inequality excluding it would constitute
additional information. The genuine small-cutoff parity and exact
cross-tag tests discussed in R126/R128 are examples of information
beyond some local moment classes, but their existing quantitative
bounds do not imply the needed signed upper for the fixed-power rough
R124/R127 residual. This witness is not an arithmetic counterexample
and neither asserts nor disproves such a shift-specific inequality.
