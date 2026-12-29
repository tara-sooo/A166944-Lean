# Independent scope complement: a necessary lower bound for the original asymmetric ideal comparison family

R90 strengthens the source contraction by moving its probe count and exploiting actual dirty auxiliary congruences. There is, however, a direct obstruction to obtaining a positive-power saving in x from the **same class of uniform ideal operator norm estimates** at polynomial physical height. It is an exact lower bound on the original ideal operator at a single frequency, using its actual reciprocal prime measures and slot symmetry. It does not assert a lower bound for actual centered-row pairings, for the physical residual, or for arbitrary alternative comparison designs.

Primary input: original Weighted Dilation Graphs companion §02 ideal operator definition, §03 comparison source/target asymmetry and Hoeffding decomposition (OpenAI/math fixed 0364b3e06d1c3b91010358658966a9ae79491f15). We keep the exact source product probability law. Let there be \(J+\ell=M\) ordered active slots in each big group, with ell>=1 the fixed final unshared count and J auxiliary shared-list parameter. The symmetric test space uses the genuine probability \(\mu_g(p)=1/(V_g p)\) on actual group primes. The raw pattern keeps the first J coordinates in each group and independently refreshes the last ell coordinates; its coefficient is 1.

The source comparison family has nonempty freed probe sets A and B in its two disjoint blocks of big groups. Its coefficient has the source asymmetry
\[
    K_A(D_A,X_A)\,K_B(D_B,X_B)
\]
times a fixed scalar, where X_A uses the **target** freed slots in A and X_B the **source** freed slots in B. Arbitrary bounded replacements for these two kernels, arbitrary scalar combinations of patterns, and rotating the chosen probe slots are allowed in this lower bound, provided the following two exact structural properties are retained:
* no coefficient or displacement depends on the source final ell genuinely unshared slots;
* in every nonraw comparison at least one freed first-J **source** slot in a big group is absent from the coefficient, the target active list and the displacement. In the source this is any slot in its nonempty A, since B uses disjoint groups.

The separation of the freed endpoint variables is the one that the original comparison-kernel proof uses to preserve two independent free products. This hypothesis would not automatically hold for a new comparison design coupling both endpoints.

## 1. Exact true symmetric test

In each nondegenerate big group choose a real \(u_g\) with
\[
                    \mathbb E_{\mu_g}u_g=0,\qquad
                    \mathbb E_{\mu_g}|u_g|^2=1 .
\]
Such a function exists on the actual finite prime measure; indeed all individual harmonic atoms are tiny and the group has reciprocal mass bounded below, so one may split it into two subsets each of mass bounded away from zero and one, and choose a bounded normalized two-level function. No artificial uniform prime measure is needed.

Define on its M independent active labels
\[
 F_g(p_1,\ldots,p_M)
     =\binom{M}{J}^{-1/2}
            \sum_{\substack{S\subset[1,M]\\ |S|=J}}
                    \prod_{i\in S}u_g(p_i).
\]
Distinct S terms are orthogonal in the genuine product probability space, because some factor belongs to just one of the two products and has mean zero. Each individual product has squared norm one. Hence \(F_g\) is symmetric and has norm one. Its average over the last ell coordinates is *exactly*
\[
                \overline F_g(p_1,\ldots,p_J)
                     =\binom{M}{J}^{-1/2}\prod_{i=1}^J u_g(p_i).
                                                               \tag{1}
\]
Every other S has a mean-zero coordinate among the averaged last ell. This is an explicit high-order Hoeffding test in the actual group-prime Hilbert space, not an asymptotic estimate.

Take \(F=\prod_{g\in\mathcal B}F_g\), of norm one and symmetric independently in every big group. If the original two blocks are fixed, it suffices to take this test only over the first block (and constant 1 on the second). For a family rotating the blocks between comparisons, take it over every big group; the argument is uniform to the slot permutations.

## 2. All the asymmetric comparisons vanish at this test

Work at ideal frequency \(\Theta=\zeta=0\). The external source and target symmetrization averages do not affect the bilinear test with F on both sides, since F is already symmetric and the true product measure is permutation-invariant. Thus one can use the original canonical shared/free slots for each pattern.

Integrate the source final ell unshared variables first in a nonraw term. They appear neither in its coefficient, the target, nor the displacement, by the stated source structure. Formula (1) shows that after their integration the surviving source test is a product of mean-zero factors in **every** first-J coordinate of each tested big group. Choose a freed source first-J variable which is absent from the comparison coefficient, target and displacement; one exists in the original pattern via its nonempty A. Its independent marginal integration now kills the term exactly, since its remaining single factor is \(u_g\) of mean zero. No comparison estimate, character Gram approximation, cell threshold or bound on K_A,K_B is used here. In particular arbitrary scalar changes of coefficients, or rotations preserving this asymmetry, do not avoid the test.

For the raw term at \(\Theta=\zeta=0\), the source and target final ell labels are independent, conditional on the same first J labels. Hence its quadratic pairing with the symmetric F equals the squared norm of the resulting conditional expectation:
\[
       \langle F,\mathcal T_{\rm raw}(0) F\rangle
                      =\|\mathbb E_{\rm last\ }\ell F\|_2^2
                      =\binom{J+\ell}{\ell}^{-g},
\]
where g is the number of tested big groups. If the family retains fixed blocks, g can be the number of groups of its first block as above (and by interchanging source/target one may take the other block if smaller). With rotating arbitrary blocks g=|\mathcal B| suffices.

Since every nonraw term vanishes, the actual signed ideal residual obeys the necessary lower
\[
       \boxed{\displaystyle
       \|\mathcal T(0)\|\ \ge\
       |\langle F,\mathcal T(0)F\rangle|
                     =\binom{J+\ell}{\ell}^{-g}.}              \tag{2}
\]
This also works with the source reciprocal tilted product law, if the same independence and nonzero mean-zero test property are used. Formula (2) is a lower of the ideal norm itself, not a lower from an absolute row sum or a restriction of a synthetic line-incidence matrix.

## 3. Size consequence and limits

With the original group count \(g=O(\log\log x)=O(H)\), ell fixed, and any polynomial logarithmic shared-list count \(J\le L^C\), \(L=\log x\), (2) gives
\[
                         \|\mathcal T(0)\|\ge \exp(-O(H^2)).
                                                               \tag{3}
\]
In particular, to claim a uniform ideal estimate \(\|\mathcal T(\Theta)\|\ll x^{-c}\), or even \(\exp(-L^\eta)\) for fixed \(\eta>0\), in this asymmetric family, (2) would require \(\log J\gg L^\eta/H\). That is far beyond polynomial J.

There is a genuine reason that polynomial J is necessary within the current **polynomial-height** physical lift. If an actual positive integer position N of size at most \(x^{C'}\) supports J+ell distinct active labels per small and big group, each ≥exp(L^a), their product divides N. Since the total group count is \(\asymp H\), one needs \(J\,H\,L^a\ll L\), even before considering the high-moment active CRT capacity \(JNHL^{d_g}=o(L)\). Thus a superpolynomial logarithmic J cannot simply be inserted into the current physical graph at its original polynomial heights. Allowing entirely different superpolynomial physical scales or a different ideal operator is not ruled out by this statement; it would require a different transference argument and is not the existing theorem.

Consequently the R90 moving-probe gain \(\exp(-cH^2)\) is at the natural order of the uniform ideal norm ceiling for the existing auxiliary-slot/source-asymmetric design, after accounting for its genuine polynomial-height state capacity. It is not merely that the printed parameter choices happen to be insufficient. Changing scalar inclusion-exclusion weights or rotating probe blocks within this asymmetry cannot create an arbitrarily smaller uniform ideal norm.

This test uses actual group-prime laws but is an arbitrary symmetric tuple vector. It is **not** the true invariant endpoint core of #011; no claim that its direction is attained by the true centered prime row alpha is made. A proof of deeper cancellation could exploit the actual endpoint structure to avoid this high-degree direction, or change the comparison kernel so that both freed endpoint variables are coupled, or establish a different physical normalization. The necessary lower (2) should not be mistaken for impossibility of the full fixed-gap prime comparison.

