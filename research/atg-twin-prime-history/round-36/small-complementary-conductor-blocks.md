# R36: the full pairwise-spacing cutoff and small complementary-divisor blocks

This continues the same physical weighted comparison of R34–35. In particular the actual adaptive allocation matrix is not Fourier-separated, and the exact unit-character components are those in R34, with the fixed-power R31 rough support. We use the same optional physical divisor trimming with arbitrarily small aggregate signed bilinear cost, ensuring τ(q) and its divisors are fixed-log-bounded; alternatively all such factors are x^{o(1)} in strict power margins. All bounds here are unconditional operator inequalities on these actual rows; no prime-discrepancy projection on an unspecified exceptional space is asserted.

Keep U,V,S,D,E=U/(DS), d~D, q=2ed≈U/(S L^{O(1)}) and M≪S L^C common phase modes. The power-small exact-operator Taylor approximation of each actual column from R34 is used throughout, so arbitrary weighted short AP columns are retained. As before use f>V. For fixed d, s=(f,d) is its character type, coprime to f/s. The coefficient-stack argument of R34 says, for any specified set of conductors F_s of the same type at fixed d, that its stacked B-map has squared norm at most

\[
             \|B_{F_s,d}\|^2\ll \frac{S}{U}\frac{s}{D}L^C,                \tag{1}
\]

provided all f>V. Indeed for each f the number of e at fixed n is O(E s/f), then the complete character orthogonality uses distinct n modulo f, as in R34. Stack over f with each column belonging to at most τ(q) terms. Here and below the log exponents are independent of the allocation slack S. The corresponding uncompressed stacked B-map costs S/U times a log power, also as in R34.

## 1. An improved all-intermediate-conductor cutoff, without smooth-divisor overshoot

R35's common-denominator/pairwise-spacing estimate gives, for any set of conductors with pairwise least common multiple at most H, the joint phase synthesis norm squared O((U+HM)L^C). Pairwise lcm control suffices because reduced rationals have spacing ≥1/H, and on adding the integer grid of phase modes the local multiplicity in a width 1/U bin is O(1+HM/U). This statement includes the actual Taylor monomial factors at a fixed log-power cost.

At fixed d and type s, consider **all** conductors V<f≤F. Any pair has form f=s a, f'=s a', hence

\[
                           [f,f']≤s a a'≤F^2/s.                  \tag{2}
\]

Thus the joint A-frame upper bound is O((U+F²M/s)L^C). Combining with (1) gives

\[
                   \|W_{F_s,d}\|^2\ll \frac{S}{D}
                                             (s+F^2 M/U)L^C.     \tag{3}
\]

Sum the type components at their **same actual column** by Cauchy; there are at most τ(q) components and τ(d) possible distinct types. Also ∑_{s|d}s≤d L^C. It follows that

\[
                  \|W_{(V,F],d}\|^2\ll S L^C+
                                     \frac{S}{D}\frac{F^2M}{U}L^C.
\]

Therefore the aggregate over d has the stronger bound

\[
          \boxed{\quad\sum_d\|W_{(V,F],d}\|^2
                  \ll L^C(DS+S F^2M/U).\quad}                  \tag{4}
\]

Since D≪V by a power and M≪S L^C, the original Cauchy threshold VS L^{-A} allows removal of the full interval

\[
                     \boxed{\quad V<f≤\frac{\sqrt{UV/S}}{L^B}\quad}          \tag{5}
\]

for sufficiently large fixed B after the desired accuracy. More explicitly compare the actual Gram and the Gram after subtracting these same components, use ||W_d||²≪(V/d)S L^C, Cauchy in d and (4), and then perform the original diagonal removal and separate d residue-constant compression. The resulting aggregate Hermitian difference is ≪VS L^{-A}. This is the same norm-removal argument as R34–35, not a separate estimate merely on α. In (5) the R35 greedy-divisor overshoot P_0 (and its small-d-prime geometry condition) is no longer needed: taking the entire type class as one pairwise group allows its larger synthesis bound F²M/s, which the **actual s/D coefficient factor exactly pays**. The result can also be seen uncompressed by taking one pairwise group with H=F², but the type split is what retains the correct d-average for H_Σ.

No assumption of prime support on n is needed here beyond the actual unit classes; the result is compatible with the prime-n cohort. At polynomial slack S=x^ε the cutoff exponent is (1−ε)/2, up to log factors, genuinely beyond R35's positive-power overshoot. The remaining high f are on scales above this; in particular all exact top values f=q/2 generally remain. Their actual complementary divisors now obey

\[
                         b=q/f\ll \sqrt{U/(V S)}L^C.              \tag{6}
\]

This is a true reduction of the conductor range for the same columns, not a high-mode projection of the whole exceptional eigenspace.

## 2. Factor the coefficient incidence by the complementary divisor b

Fix one integer b in the range of actual quotients q/f, and form the matrix W^[b] keeping exactly the primitive component with f=q/b>V at every column having that conductor. Thus there is at most **one** such component per given column in this b-block, and each f in the block determines q=bf exactly. As usual b=2 is the natural top conductor when q=2ed with e,d odd; b is not an independent new column index or a new arithmetic input.

For fixed f and b, there are only log-power many actual (d,e) pairs with q=bf even before fixing n (since d|q and e=q/(2d)). In R34's coefficient estimate one can use this count instead of the former O(U/(Sf))≈b range bound. The normalized phase interpolation coefficients have ℓ² norm L^C. Thus the squared coefficient mass at fixed (s,n) is O(φ(q)^{-2}L^C), and after the (s,n) unit-character transform with f>V the resulting squared coefficient-map norm is

\[
                   \ll \frac f{\varphi(q)^2}L^C
                      \ll \frac{S}{Ub}L^C.                        \tag{7}
\]

The possible type multiplicity is log-bounded as in R34. Stacking over actual f in the fixed b-block costs no multiplicity factor at columns, because each q prescribes exactly one such f. Their total conductor height is F_b≪U/(Sb). The pairwise-lcm synthesis norm squared is ≤O((U+F_b² M)L^C), so (7) proves the actual whole-block estimate

\[
                       \boxed{\|W^{[b]}\|^2\ll L^C(S/b+U/b^3).\ }          \tag{8}
\]

This gains one more factor of b compared to a crude full dyad treated as if every conductor in it appeared across all its possible multiple column moduli. It does not posit coefficient independence across the varying q.

The exact d-type at fixed outer d gives a further needed normalization. Since d is squarefree and coprime to e, its primes occur to exponent one in q. Therefore for f=q/b the type is fixed,

\[
                               s=d/(d,b).                           \tag{9}
\]

At fixed d and b the e is unique once f is given, (7) holds without different-type collisions, and all f are multiples of this same s. Their pairwise lcm is bounded by F_b²/s; the same synthesis argument gives

\[
                   \|W^{[b]}_d\|^2\ll L^C(S/b+U/(b^3s)).          \tag{10}
\]

Summing outer d, use ∑_{d~D}(d,b)/d≪τ(b), as follows by expanding the gcd in its φ-divisor sum and summing multiples of each divisor of b. Because b divides some actual retained q, τ(b) is log-bounded. Hence

\[
                \boxed{\quad\sum_d\|W^{[b]}_d\|^2
                           \ll L^C(DS/b+U/b^3).\quad}              \tag{11}
\]

These are actual primitive-character components, not unweighted AP indicators. The proofs use the R34 complete phase interpolation and its power-small approximation error, which stays power-small over all polynomially many b and columns. The polynomial slack is physical and no allocation-frequency invariant is changed.

## 3. Selected small-complement blocks and the precise remaining issue

A collection of specified b's need not have disjoint column supports. At each actual column, the eligible complement values among them are divisors of q, at most τ(q) log-bounded. Cauchy in that same column therefore gives, for every specified collection of complements C_b,

\[
       \sum_d\left\|\sum_{b\in C_b}W^{[b]}_d\right\|^2
                     \ll L^C\sum_{b\in C_b}(DS/b+U/b^3).          \tag{12}
\]

With the original ||W_d||²≪(V/d)S L^C, this yields the same off-diagonal Gram and separate residue-compression removal as R34. In a complement dyad b~B, let J denote the number of specified complement values. All these components may be removed at the actual VS L^{-A} operator threshold if

\[
                           J\ll \frac{VS B^3}{U L^{B'}},           \tag{13}
\]

with B' sufficiently large; the DS/b part in (12) is power-small relative to VS even when all O(B) such b values are included, since D≪V by a power. A log-power number of selected complement dyads can be combined by increasing the precision. In particular any individual b above (U/(VS))^{1/3} by an adequate log factor is removable, even though it might lie strictly **below** the all-block cutoff sqrt(U/(VS)). This is a new selected-family bound for the real remaining top conductors, as opposed to treating an entire f dyad by its size alone. If the actual complement set in some dyad is known sparse enough to satisfy (13), that whole dyad is removed. No sparsity assumption has been made about which actual complement values occur in general.

For comparison, including all b≥B in (12) costs ≪L^C(DS+U/B²), by the convergent inverse-cube tail and harmonic sum. This reproduces the full intermediate range (5) at B≈sqrt(U/(VS)) times a log margin; it is not a second independent gain of the same range. In the remaining top range b=O(1) (in particular b=2, f=q/2), (8),(11) still leave U/b³ far above the target VS when U/(VS) is power-large. This is not merely a bad choice of character count: at b=2 the complete top-conductor dictionary has phase/primitive synthesis norm of order the number of actual top conductor values times U up to log powers (R35's sharp lower bound). Improving the product A B in that range requires exploiting coefficient-map correlations rather than spacing of the whole synthesis dictionary. Nor does the small positive exceptional rank place its vectors in a specified collection of complement blocks.

The actual high-conductor comparison has accordingly been reduced to a shorter complementary-divisor family with quantitative control of specified subsets, but not to an already proved positive α-projection estimate. No full masked distribution, polynomial second-neighbor roughness or twin-prime lower bound is claimed.
