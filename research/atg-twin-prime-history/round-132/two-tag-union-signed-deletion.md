# A signed comparison of the entire two-small-tag union

Keep the fixed R124 W''=W'-X, both physical orientations, the same actual prime/weighted-semiprime partner P,A, the same squarefree x^delta-rough parent set Dcal and H=Pi_2 x/L, L=log x. Put delta=1/3650 and h=.001, as in R130's two-pin compensation theorem. Define the **unweighted union**

    U={ m in Dcal: at least two distinct prime factors r of m
                            satisfy x^delta<r<=x^h }.

The number of pairs dividing a row does NOT multiply its weight here. We prove

    limsup_x | sum_(m,y in U) W''(m,y) | /H < .052.       (1)

All sums include both actual orientations of the original half-dyad. This controls all degrees and both signs simultaneously. U is disjoint from the pinned family Pcal (its cofactor primes are >=x^.17). In particular it does not delete the existing negative pin-family lower I. The earlier R130 two-pin incidence result is a different assertion and is not used as if it were a union estimate.

The idea is to compare three directly sifted short-score sums rather than approximate the union by the product of all its tiny-tag indicators. The original high Möbius variable disappears on every row in U before we apply distribution. No extra fixed-shift correlation input beyond R121's actual P/A product distribution and the classical dimension-one linear sieve is used.

## 1. Exact arithmetic reindexing before comparison

Use u=.48, v=.01, and the original short Vaughan sums

    T1(m)=sum_(d|m, d<=x^u) mu(d) log(m/d),
    T2(m)=sum_(d*l|m, d<=x^u, l<=x^v) mu(d) Lambda(l).

On U, m is squarefree and composite, has at least three factors (its two small factors alone have product <=x^.002), and a prime factor below x^v. The exact Vaughan identity in R121 short-divisors §2 gives B=-T1+T2 there. In fact when P^+(m)>x^.52 the higher sum equals -1_(m/P^+>x^v) Lambda(m/P^+), which is zero because the two small factors remain in that cofactor. Thus the largest-prime gate introduces no discrepancy on U.

Define the auxiliary short score on general odd m by

    Phi(m,y)=(-T1(m)+T2(m))(A(y)-P(y))
                          - Z_A A(y)-Z_P P(y)-Y-X,

where all corrections retain their literal original definitions. For the short-score applications below we may impose that the selected primes in any mark and d are pairwise coprime, that T2 uses a prime l coprime to d, and that the mark primes remain distinct. This changes no squarefree parent row. The difference on the actual sifted sets is o(H): repeated prime factors, all >=x^delta, have total count O(x^{1-delta}+sqrt x), and each short score has magnitude <=L times a fixed divisor power. Use the usual x^{o(1)} bound for that fixed divisor power. The same argument remains valid with one distinguished r (it adds a fixed divisor power to the error).

Write S_z(m)=1_(P^-(m)>x^z), for the fixed exponents z=delta,h. For a prime r in (x^delta,x^h], let S_(h;r)(m) be the test r|m, with every prime divisor of m other than r exceeding x^h. Excluding r from the rough sieve is intentional. After deleting squareful parents, the exact identity of indicators is

    1_U = S_delta - S_h - sum_(x^delta<r<=x^h) S_(h;r).

Indeed the right side is one exactly when a rough parent has at least two actual tags, and zero on every other row. We may apply the short score Phi to each of these three sums (including parent primes and semiprimes if they occur in the auxiliary sums); only their literal difference matters, and on U Phi=W''. Hence

    sum_U W'' = sum S_delta Phi - sum S_h Phi
                       - sum_r sum S_(h;r) Phi + o(H).       (2)

No primality or parity condition of a free cofactor has been introduced in place of an actual row.

## 2. Actual short-coefficient sieve transfer with a variable pin level

The R121 short-divisors §3 theorem gives for any fixed rho<1/2 an arbitrary inverse-log bound on the weighted total reduced-class progression discrepancy of the actual P(y) and A(y) sequences. It permits any subinterval and fixed divisor powers of the modulus. Initially the reduced-class theorem has the principal total over y coprime to the modulus. R121 removes that restriction in its last paragraph. To check the removal at all our combined moduli q: any common prime p of y and q is at least x^v=x^.01 on the true P/A partner support. The weighted partner count with p|y in any relevant interval is <=O(x/p), and for each fixed divisor power C the reciprocal module sum over p|q<=x^.4999 is <=L^{O_C(1)}/p, by writing q=p^a q' and using the fixed divisor-moment reciprocal sum. Thus summing the deletion cost with all divisor powers and an extra L is O(x L^{O(1)} sum_(p>=x^.01) p^(-2))=O(x^{.99} L^{O(1)})=o(H). Small sieve primes themselves cannot divide y. The unconstrained total used below is therefore legitimate after aggregation, not an approximation at an arbitrary single reduced class. We use this exact theorem, not a presumed correlation with parent roughness.

For an individual monomial of Phi, first fix the mark slots, the short divisor d, and the possible T2 prime l. Let b be their squarefree product (or its lcm with r if a singleton is pinned). The monomial requires b|m; every prime in b other than a possible r must exceed x^z on the target sifted population. If it does not, its contribution is zero. The correction cutoffs/d tests give two cases:

* T1, Z, lower Y and lower X have unpinned product b<=x^.48.
* T2, upper Y and upper X have unpinned product b<=x^.49.

For z=delta or h without a pin use sieve level x^.0199 or x^.0099 respectively in these two cases. For the singleton r with exponent t in a fixed strip a<t<=b_1<=h, use x^(.0199-b_1) and x^(.0099-b_1) respectively. Every progression modulus, including the sieve divisor, has exponent at most .4999. The prime r is omitted from the sifting set for a singleton, and no other selected divisor has a small prime in that set.

For odd small prime p the conditional divisibility density from the actual partner's progression main term is g(p)=1/(p-1): the partner y lies in the reduced class +2 or -2 modulo the combined modulus. The dimension-one product is

    V_z=prod_(3<=p<=x^z) (1-1/(p-1))
          ~ 2 e^(-gamma) Pi_2 / (z L).

Omitting the pin r changes V_z by a uniform factor 1+o(1), since r>=x^delta. If b is fixed, the ordinary progression main term carries 1/phi(b). The only extra restriction on y from Z_P is the physical subinterval m/q>x^.96; keep that subinterval in its progression main term. Other mark weights depend on their slots only. All short-coefficient pieces can be split into nonnegative magnitudes, taking their sign outside the sieve. In T1, log m=L+O(1) uniformly on the dyad. Replacing it by L in the main terms costs o(H), as follows from the same positive upper sieve below and the bounded rough reciprocal sums.

Apply the dimension-one Rosser-Iwaniec upper and lower sieve on each of these nonnegative sequences. The theorem used is the ordinary (not well-factorability) linear sieve, e.g. H. Iwaniec, *Rosser's sieve*, Theorem 1, (1.4)-(1.9), [primary PDF](https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf). Its prime-density dimension condition here follows from Mertens with an absolute constant, uniformly if r is excluded; the weights have absolute value at most one and divisor support up to the stated level. For fixed s=log(level)/(zL) the two main bounds differ by F(s)-f(s)+o(1). Here

    0<=1-f(s), F(s)-1<=F(s)-f(s)
              = (2 e^gamma/s) rho(s-1) <= 4 rho(s-1)/s,     (3)

where rho is the Dickman function. The equality follows immediately by subtracting the standard defining differential equations for sF and sf and using their initial functions through s=3. The usual f<=1<=F also follows by comparison to a sequence having the exact product law. Set g_*(s)=4rho(s-1)/s; it is decreasing for s>=1.

To justify aggregate error, each individual modulus determines all fixed mark primes, d, l, r (when present), and sieve divisor as divisors of it. Their representation count is at most a fixed power of its divisor count. All coefficient magnitudes are bounded by O(L) per representation (the finite numerical mark caps are fixed). The possible progression subinterval is handled by the exact maximum in R121. Thus the total progression error on all monomials, both sign parts and both orientations, is o(H) by that theorem; it is NOT multiplied by their number. The linear-sieve relative o(1) also sums to o(H), because for each fixed z>0 the reciprocal sums of the selected rough factors are bounded, as made explicit below. There are only finitely many strips and the possibly excluded r has a uniform dimension bound.

Consequently we may compare every actual sifted monomial to V_z/phi(b) times its own genuine opposite-sequence total, with total absolute error bounded by the corresponding fork of (3) times its absolute reciprocal main. The error in the *signed sum* is dominated by this aggregate error over nonnegative monomial magnitudes; we never apply a one-sided sieve directly to a signed coefficient.

For both orientations the opposite-sequence total of A+P is <=(2+o(1))x/L. Indeed in one orientation the prime term is ~x/(2L); the ordinary A total has coefficient int_v^.48 da/(1-a)+int_.48^.5 da/[a(1-a)]<.73 in units x/(2L), by PNT and the prescribed weights. Thus after including L, V_z, and dividing by H, a safe common multiplier for all our reciprocal caps is 4/z. This deliberately drops e^(-gamma)<1.

## 3. Principal terms: the common T1 constant cancels exactly

For fixed z>0 set

    D_z(w;x)=sum_(d<=x^w, P^-(d)>x^z) mu(d)/phi(d).

Uniformly on fixed bounded ranges of w>=0 this tends to rho(w/z). One elementary derivation is to expand the squarefree d into its prime slots: Mertens gives the finite alternating simplex series with integrals over t_i>=1, sum t_i<=w/z and measure prod dt_i/t_i, divided by the slot factorial. It equals one through w/z<=1. Differentiating the finite integral on each successive interval gives the differential equation a D'(a)=-D(a-1), hence the Dickman function. Compact uniformity follows from boundary approximation of the finite integrals, including at their endpoints. Omitting any fixed number of prime labels >=x^delta from the d sum changes the uniformly bounded reciprocal series by o(1), by the reciprocal of the omitted prime times the positive reciprocal sum. This also applies with a varying mark prime or the tag r.

For unpinned T1 the principal factor (after division by L) is, by ordinary partial summation,

    (1-u)rho(u/z)+z int_0^(u/z) rho(a) da.

Since int_0^infty rho(a) da=e^gamma, this is z e^gamma up to a very small explicit constant. The integral identity follows for instance by taking the Laplace transform of the defining differential equation: if J(s)=int exp(-sa)rho(a)da, then s J'(s)=(e^(-s)-1)J(s), and J(s)~1/s as s tends to infinity yields J(0)=e^gamma. Multiplying L V_z gives the common principal 2 Pi_2, independent of z. Thus the total T1 signed main, on S_delta and on S_h, has the same common value (with its minus sign and the same actual opposite A-P sequences). It cancels in (2).

On a single pinned r with t=log r/L, split d into d' and r d'. Their reciprocal factors in lcm(r,d) are identical apart from the common 1/phi(r); the Mobius signs are opposite. The two T1 limits after division by L are

    (1-u)rho(u/h)+h int_0^(u/h) rho(a) da,
    (1-u)rho((u-t)/h)+h int_0^((u-t)/h) rho(a) da.

They have opposite signs. Thus their identical leading h e^gamma also cancels, now within the same singleton term. This exact overlap handling is important: treating the d containing r as an independent extra reciprocal prime would give a wrong main constant.

In all T1 cases u/z (even after a singleton pin) exceeds 100 by a large margin. Using rho(a)<=1/floor(a)! and int_100^infty rho<=2/100!, the residual T1 principal error, including both terms in a singleton, is safely at most 6/100! times the prefactor and, when present, the pin reciprocal. The factorial bound follows from monotonicity and a rho(a)=int_(a-1)^a rho(s)ds.

T2's prime l and the marks Z,Y,X have a fixed rough d sum, with upper exponent equal to the original divisor cutoff minus that of its marked prime product (for T2 the d cutoff is .48 itself). When r is present but not in the mark, d may include r or omit it, giving at most two such sums with endpoint reduced by at most t; if r is a mark only the other d is used. All coprimality exclusions of rough labels have the uniform o(1) just proved. The T2 endpoint has ratio >=100, so its main is tiny as well. For Z, lower Y and lower X the remaining exponent is at least .02, or .02-t with an extra pin in d; for upper Y and upper X it is at least .01, or .01-t. Thus the principal values of these short corrections themselves are small Dickman remainders, not an assumed exact zero. Their original nested sharp cutoff, omission table and middle-slot test need not be changed. For upper bounding the residuals we can discard these mark restrictions after obtaining the stated endpoint gaps.

## 4. Absolute reciprocal coefficients: use the upper marks' thin range

Write B_z for a generous upper bound on the harmonic mass of primes exceeding x^z in (1,x]. We take B_delta=9 (log 3650<9) and B_h=7 (log 1000<7). A fixed unordered j-mark product has absolute reciprocal mass at most M(j)=B_z^j/j! before imposing restrictions. With a singleton r, after extracting 1/phi(r), the bound is

    M(j)=2 B_h^j/j! + 1_(j>=1) B_h^(j-1)/(j-1)!.

The first factor two allows d containing or omitting r (when it is not a mark); the second term is the alternative that one of the unordered marks is r, and then d does not contain it. All mark/d labels on the true rough population are distinct. This estimate deliberately ignores further coprimality and support restrictions in the positive upper.

For upper pair/triple marks the mark product has exponent in (.46,.48]. Reserve the largest mark slot, whose height is at least .46/j. For fixed other slots its permitted logarithmic interval has width <=.02, hence its reciprocal harmonic mass is at most .02 j/.46<.15 by Mertens, uniformly on these fixed compact ranges. If one marked slot is the pin r, the largest residual slot is >=(.46-h)/(j-1), so the same .15 bound is valid. Denote these sharper mark-mass caps by

    T(j)=.15 B_z^(j-1)/(j-1)!        (no pin);
    T(j)=.15[2 B_h^(j-1)/(j-1)!+B_h^(j-2)/(j-2)!]  (pin),

for j=2,3. After application of this range restriction the d sum for an upper mark is over d<=x^.03. Its absolute squarefree rough reciprocal mass is <=(.03/z)+o(1) by the Euler product prod_(x^z<p<=x^.03)(1+1/(p-1)). For the other d sums use .48/z. These **smaller actual coefficient ranges**, rather than the original huge pointwise divisor-count cap, are the reason a meaningful union comparison is possible.

Let a,b denote the total absolute reciprocal coefficients for respectively the .48 and .49 maximum modulus groups. We used the original pointwise mark caps Z=1,Y_lower=4,X_lower=30,Y_upper=1,X_upper=6, after removing L. These caps bound both original partner coefficients, since P and A are disjoint. T2 has one prime mark l of weight log(l)/L<=.01. T1's coefficient has absolute cap 1. It follows that, for the two respective groups,

    a=(.48/z)[M(0)+M(1)+4 M(2)+30 M(3)],
    b=(.48/z)*.01 M(1)+(.03/z)[T(2)+6 T(3)].                (4)

For the principal errors in §3, after applying the Dickman remainder, the corresponding mark factors are only

    c=M(1)+4 M(2)+30 M(3), d=T(2)+6 T(3),

with no absolute d Euler factor. Add the very small T1/T2 error (6+.01 M(1))/100!. In particular on the pinned side (4) gives a=2114880, b=1651.5, c=4404, d=52.65, before the r reciprocal and prefactor 4/h.

## 5. Explicit outward budget and the direct signed conclusion

For an unpinned z, the total error, as a limsup in units H, from the common T1 main of §3 is bounded by

    (4/z)[a g_*(.0199/z)+b g_*(.0099/z)
              +c rho(.02/z)+d rho(.01/z)+(6+.01 M(1))/100!].

For the singleton sum, split delta<t<=h into fixed strips [l,u] of width <=10^-6. In each strip use reciprocal sum <=(u-l)/l+o(1), the same a,b,c,d on the pinned side, and s=.0199/h-u/h or .0099/h-u/h according to the two groups. Replace the principal rho arguments by (.02-u)/h and (.01-u)/h. All these upper functions are monotone in the direction of the chosen endpoints. The fixed finite strip count and the aggregate progression estimate from §2 ensure that summing these bounds is valid on the actual cohort.

The companion Python verifier uses only integers and Fraction arithmetic. To compute rigorous outward bounds for rho it uses monotonicity and the identity u rho(u)=int_(u-1)^u rho(s) ds, with grid spacing 1/1000. At i/1000, round the upper rectangle sum of the preceding 1000 stored upper values divided by i upwards at denominator 10^60, with initial values rho=1 through argument 1. Recursion proves every grid value is an upper; between grid points use the value at the lower endpoint. At argument >=100 the factorial bound 1/100! suffices. Use 4rho(s-1)/s for g_* exactly. This is an outward rational computation, not a numerical ODE solver. It gives:

    727 singleton strips,
    total reciprocal strip upper 1.296053181140,
    no-pin delta error < 1e-40,
    no-pin h error <= .001724358783,
    all exact singletons error <= .049977885162,
    total <= .051702243944 < .052.

The two no-pin leading T1 constants cancel in (2), and every singleton leading constant vanishes locally. Consequently (1) follows. The same proof of the error budget applies separately to either orientation or subsets of singleton primes, although the asserted union is the full one in (2).

## 6. Effect on the original full signed ledger

This is a whole actual union, not an incidence count and not a new positive mass postulate. The R130 two-pin negative core in r130-two-pin-six-plus-compensation-final.md §3 has EXACTLY two selected prime tags of the present band, for each physical orientation. After removing its degree-six part it supplies genuine negative mass >2.6254 H already at degree <=5, on U itself, counted once. This lower is not an extrapolation from the incidence-weighted high-degree net. Hence by (1) the actual all-degree positive mass inside U is > (2.6254-.052)H in the liminf. Neither side is credited separately in the new comparison.

For the R124 truncated ledger J=41, its existing absolute degree-tail estimate costs <.000755 H for W''. Therefore

    limsup (1/H) sum_(U, Omega<=41) W'' < .052755,
    liminf (1/H) sum_(U, Omega<=41) (W'')_+ > 2.5726.      (5)

In the full outside signed comparison one may now use

    O_41(W'') <= sum_(Dcal outside Pcal union U, Omega<=41) W''
                                           -Q_AA+.052755 H+o(H),

with all other signs retained. Here “outside Pcal union U” means Dcal minus the union of those two disjoint families. This uniformly controls both signs on all degrees of the deleted family. In any former positive-only envelope which paid all U positive terms without subtracting its negative core, replacing that part by .052755 H improves the upper by more than 2.5198 H: any such positive upper had to cover the actual positive mass >2.5726 H in (5), and the replacement constant is .052755 H. The actual positive mass minus its actual signed sum equals its negative mass >2.6254 H; this is a different, exact comparison, not the guaranteed difference between the two upper bounds. If a different estimate already retained the same U negative terms, it cannot add this full improvement a second time. The previously obtained R130 pair-weighted compensation and the R131 short-profile exclusions are not extra negative credits on U.

We do NOT yet have an upper for the remaining full signed outside sum on Dcal minus (Pcal union U), nor a strict bound on R-Q_AA by itself. This comparison removes an entire multi-tag family from that unresolved signed budget, preserves all pinned negative mass, and is quantified using only the natural H scale and existing unconditional AP/linear-sieve input. It is not a local sign classification or a new equivalence of the conjectures. The paper analytic arguments are distinct from the exact finite rational budget verification; no Lean formalization or twin-prime lower is being claimed.

Replay:

    python two-tag-union-rough-sieve-budget.py
