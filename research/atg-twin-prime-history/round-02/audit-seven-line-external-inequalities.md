# Independent external-inequality audit of the common seven-line

2026-12-27. Scope: the actual complementary roots from common-prime-both-local-lines.md, not an assertion that all possible ATG constructions fail.

Assume finite twins, so there are finitely many terminal colors. Let V_p(Z) be the actual integral polynomial on the seven-line for a nonterminal prime p, with degree d, leading coefficient a, and V_p(7) = +/-p. It is primitive irreducible, Eisenstein at 2, and all its complex roots alpha have |alpha|<4. Put x=alpha/7, y=1-x, and K=Q(alpha). The common set S of primes dividing 7 or terminal leading coefficients is fixed. Restrict throughout to p outside S and p>3. The degree d is unbounded (indeed comparable to log p under finite twins).

## Exact denominator and private-place calculation

Weil heights are normalized absolutely. At each rational prime ell, the Gauss norm of the primitive integer polynomial V_p is 1. Factoring into linear factors over an ell-adic algebraic closure, multiplicativity of the Gauss norm therefore gives

    sum_(all d roots) max(0, -v_ell(alpha)) = v_ell(a).

At 7, V_p(0)=V_p(7) mod 7 is a unit, so every alpha has v_7(alpha)<=0 (a root of positive valuation would contradict the unit constant term). Consequently passage from alpha to x adds precisely log 7 to the denominator height. Since every complex |x|<4/7, the ordinary height is exactly

    D := h(x) = log 7 + (log |a|)/d.

All finite denominator places of x and y agree, with the same valuations. Since V_p(7)=a prod(7-alpha)=+/-p,

    (log p)/d = D + (1/d) sum_(complex roots) log|1-alpha/7|
              in [D+log(3/7), D+log(11/7)].

At 2 all d roots have v_2(x)=1/d. At the private p, the first Newton segment for V_p(7+W) has length m=m_p and slope -1/m (the constant has valuation 1, and the first unit coefficient occurs at m). This segment belongs to one irreducible local factor of degree m: its slope denominator forces every irreducible factor on it to have degree divisible by m. Thus the corresponding place of K has e=m, f=1. Exactly m root embeddings have v_p(y)=1/m. With the absolute local degree weights, their total positive valuation is (log p)/d. All other rows at that place have y a unit. This normalized contact is not log p.

The field K is totally ramified at 2 by the Eisenstein condition. Its absolute logarithmic root discriminant has at least (1-1/d)log 2 from that place. The private p place contributes at least (m-1)log p/d from its different. These local terms remain even though denominators of the coefficients come from a fixed S.

## The three-mark Vojta theorem does not exclude these points

Primary source: OpenAI, Vojta's conjecture and strong Bombieri--Lang, 2026-12-11, Theorem A and Corollary Three marks, source lines 238--249 and 290--320:

https://raw.githubusercontent.com/openai/math/main/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex

The statement uses an a priori degree cap b and effective additive constant depending on it. It bounds h(x) from above by (1+eta) times the truncated three-mark count plus logarithmic root discriminant, with that constant. The proper-determinant variant also retains a bound on the degree of the base point (even though it allows an unbounded degree for the cotangent plane). The geometric-open and strong Bombieri--Lang finiteness statements do not give finiteness across varying unbounded degree fields.

In fact the present normalized input has *slack before* any unknown constant is paid. At every place over 2, x reduces to 0; at every place over 7, x reduces to infinity. At a contact place of ramification index e and residue degree f the truncated count contributes f log ell/d, and the different contributes at least (e-1)f log ell/d. Summing over those places gives at least log 2 and log 7 respectively. At the one private p-contact of the preceding paragraph, these same terms give at least m log p/d (with m=1 allowed), hence conservatively at least log p/d. Thus for the full three-mark count at x,

    N^(1)(0+1+infinity,x) + root-discriminant(K)
       >= log 14 + (log p)/d
       >= D + log 6 > h(x).

Other contributions are nonnegative. Even the stronger hypothetical version with eta=C=0 would therefore not be contradicted by this input. This is an issue of the direction and size of the arithmetic comparison, separate from the missing degree uniformity.

Nor is this a fixed-field fixed-S unit equation. The coordinates are S-integral outside S, not both S-units: y has the actual private p, and x may have the extra prime factors of V_p(0). The fields have unbounded degree. Bounded archimedean size and bounded absolute height alone do not give Northcott finiteness in that situation.

## Degree-free spectral comparison

Primary source: OpenAI, Absolute spectral height inequalities on the projective line, 2026-12-14, Theorem E, W-stability, V-relative, and opening two-layer theorem (source lines 660--687, 804--826, 1486--1493, 15692--15716, 270--308 respectively):

https://raw.githubusercontent.com/openai/math/main/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex

Theorem E removes any dependence on the number of conjugates, so the unbounded-degree objection to Theorem A is not a reason to reject this approach. Its stable global mark profile nevertheless supplies the same marks and orders to all places. The first-order isolated local integrand at a contact of valuation c has maximum c/2; noncontacts do not supply such positive readings. The two available disjoint contact totals for this root row are log 2/d and log p/d. Their summed first-order maxima are at most (D+log(11/7)+log 2/d)/2 < D (d>=2), while the standard metric h_2(x)>=D. This is a scale check for these particular raw valuations, not an impossibility proof after optimization of the metric or use of other flags/orders. Changing the coefficient field or selecting an embedding subset in V-relative does not permit independently choosing a different contributing mark at every finite place without paying the shared inputs/normalization.

The higher-order local measurements are not specified by the first Newton slopes alone. The source's opening theorem, for instance, requires the first Fontaine lift coefficient of the coordinate or its reciprocal, truncated against the contact. Even t^d=ell has positive coordinate valuation but first lift coefficient (d t^(d-1))^(-1), of negative valuation: the algebraic lift solves the equation with ell rather than its multiplicative lift, and the difference divided by xi=ell-<ell> gives this derivative. No positive higher-order gain follows just from the contact value. One would need actual higher jets or a nonflattening, genuinely shared comparison with a strict excess over its finite denominator and archimedean costs.

The present all-prime seven-line therefore has sound, precise shared contact data, but the checked external theorems do not exclude it. This does not preclude a new ATG inequality or different shared construction. It is not additional evidence against finite twins.
