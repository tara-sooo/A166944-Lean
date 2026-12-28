# Mixed oriented terminal characters: the paired pretentious classification

Paper argument, 2026-12-28, for Round 17. This uses only ordinary multiplicative functions, fixed-prime progressions, and the precise Hughes carrier comparison as already used in the project. No growing-modulus Fourier inference or new twin supply is asserted.

Write D(p)=p−2e(p), e(p)=+1 for p=1 mod6 and −1 for p=5 mod6. In the oriented terminal history, use the stable even-depth vector with its two endpoints distinguished for each genuine terminal pair. A character on any fixed finite quotient of this vector gives a completely multiplicative finite-image sign/phase g on (n,6)=1. Its dual g* is obtained by swapping both endpoint coordinates in every pair. The actual prime identities are
```
g(p)=g*(D(p)),       g*(p)=g(D(p)),       p>3.             (1)
```
All results below apply to any such completely multiplicative pair satisfying (1), whether or not the actual set of twins is finite. The conclusion of pretension is rigid:

**Theorem.** If either g or g* pretends to a fixed Dirichlet character (finite pretentious distance at t=0), then both are exactly restrictions to the units modulo 6 of even Dirichlet characters modulo 72. More precisely, with J(a)=2e(a)−a on U(72), their periodic characters have the form
```
g(a)=alpha(a),  g*(a)=beta(a),  alpha=beta ◦ J,
beta any even character modulo 72.                          (2)
```
Here the converse is within the available oriented character group: assigning these endpoint values produces the indicated exact functions; a particular finite quotient may contain only a subset of these characters. If neither is of this type, neither pretends to any fixed Dirichlet character, even with a real archimedean twist.

## 1. The dual nonpretentious-to-prime-cancellation transfer

Use the external Hughes paper [*Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1](https://arxiv.org/html/2612.15815v1), Theorem 12 (the second absolute-cofactor estimate), and Theorem 36 (the polylogarithmic low start), exactly the statements used in [audit-leaf-prime-support §5](../audit-leaf-prime-support.md). We use the printed preprint as an analytic input, not a new certification of its proof. Its product multiplier weight xi may be any product of unit-disc slot values and its fixed shift is nonzero. In particular, the cofactor sum is outside an absolute value on the multiplier sum, so bounded weights or restrictions on the **actual** cofactor itself are legal.

Suppose g* is nonpretentious to every fixed Dirichlet character with any fixed n^{it}. Extend g* by zero off the units mod6. Halasz's theorem and fixed-character orthogonality give mean zero of g* on each fixed residue progression within these units. For a nonunit progression modulo a larger fixed modulus, factor out the fixed gcd, reduce to a unit progression at the smaller modulus and use complete multiplicativity. This uses no growing-modulus Halasz estimate. The zero mean is uniform on intervals of length comparable to their endpoints, as those endpoints tend to infinity, for the finitely many fixed progressions in question.

We verify that the carrier argument in the preceding audit transfers this to g on true primes in **every fixed reduced residue class** (always refining the modulus by 6). Fix such a class p≡r mod M with one sign. Use K0 split-prime slots in the low-start bands (C^flat log L) of Hughes 36, all their primes q=1 mod6, and write D(p)=a h with a one prime from each slot. For lower p the shift is p=a h−2, h=1 mod6; for upper p use p=a h+2, h=−1 mod6. By (1)
```
g(p)=g*(a)g*(h).
```
Thus the permitted multiplier weight is precisely product_{q|a} g*(q) (as well as the split restriction), not g(q). The same external bound replaces Lambda(a h±2) by Lambda_w(a h±2), with arbitrary fixed log saving after choosing its fixed parameters.

The extra fixed output class p≡r mod M is handled without a non-product multiplier restriction: partition EACH prime slot by its residue mod M (there are only finitely many joint choices, and all slot primes exceed M eventually). On each joint choice a has a fixed unit residue, so restrict h to the corresponding fixed progression. Further short multiplicative boxes and the common h interval are chosen as in audit §5. Its high-prime Cramér variance bound applies with the slot restrictions just described: by fixed-class PNT each allowed slot has a positive fixed proportion of the primes of its box. In the truncated-divisor Brun–Titchmarsh average of that audit this only changes its fixed constants. The coefficients of the centered covariances still have modulus one, now being g*(a). For the low tests choose Y fixed exceeding all prime divisors of M and split the cofactors by the fixed modulus lcm(6,M,prod_{5≤q≤Y}q). The mean of weighted model multipliers on each such progression is constant up to the previous small error; the centered variance is O(1/Y)+o(1) relative to the normalized number of multipliers, with the same c_Y=O(log Y) factor. Multiplying by g*(h), this constant term has mean zero by the fixed-progression result above, while Cauchy–Schwarz bounds the centered term by O(log Y/sqrt Y)+o(1). Take X large first, then Y large, then the box-width slack small. As in the audit, prefix/fringe errors and the O((log log X)^K0) transfer errors are negligible. Thus the genuine carrier-weighted log-prime averages of g in this fixed output class vanish after division by X.

The same audit's carrier-removal argument also works on this very true prime progression: take b disjoint fixed slot collections, with primes eventually greater than M. Their means mu_j are uniformly positive, cross moments mu_j mu_k+o(1) for disjoint bands, and diagonal moments bounded, by the ordinary prime CRT counts in the one extra fixed reduced class p≡r mod M. Their mean normalized carrier differs from one by mean square O(1/b)+o(1). Cauchy–Schwarz and the weighted cancellation therefore give the unweighted conclusion as b→∞ **after** X→∞:
```
sum_{X<p≤2X, p≡r(M)} (log p) g(p) = o(X).                  (3)
```
All uses of periodicity and multiplicativity here refer to the correct dual g*, and the same actual prime p as in (1). No classification of g* has been presupposed beyond the stated nonpretension.

Now if g pretends to a fixed character alpha, its bad prime set outside the conductor has convergent reciprocal sum. Indeed both functions have fixed finite image there, so an unequal value has real-distance cost bounded below by a fixed positive constant. In a fixed reduced class p≡r mod lcm(6,cond alpha), g(p)=alpha(r) at every good prime. Equation (3), together with the prime number theorem in this fixed class, would require bad primes of log-weight mass ≫X in EVERY sufficiently large dyad: each bad value can change the constant alpha(r) contribution by at most two. Their reciprocal sum over the disjoint dyads would then diverge by the harmonic series in log X. Contradiction. Thus g* pretends to some character times n^{it}. Since g* has finite image on the units, necessarily t=0: raise g* and the character to a common fixed multiple m of their orders away from finitely many primes. The squared pointwise distance after raising is at most m² times the original, forcing 1 to pretend to n^{imt}. For nonzero t this is impossible by the prime number theorem and partial summation in the oscillatory integral sum_p p^{-1-imt}. Hence g* pretends to a fixed Dirichlet beta. The argument is symmetric if g* was originally assumed pretentious.

## 2. A harmonic tail lemma forces the actual residue identities

We record the arithmetic tail bound explicitly, since the pretentious bad primes need not form a known periodic set. For any set B of primes >3 with ∑_{q∈B}1/q<∞, on primes X<p≤2X of one fixed sign, the proportion (normalized by X/log X) for which some q∈B, q>T, divides D(p) tends to zero as T→∞, in the limsup over X.

Indeed for T<q≤X^(1−eta) Brun–Titchmarsh in the one reduced class modulo 6q bounds the relative total by O(eta^(-1)∑_{q∈B,q>T}1/q). For q>X^(1−eta) write D(p)=a q, a≤3X^eta, and discard membership of q in B in this upper bound. The two distinct forms q,a q±2 are actual primes in an interval with log scale ≍log X. Their elementary two-form upper sieve bounds the count per a by O(X F(a)/(a(log X)^2)), F(a)=prod_{ell|a}(1+C/ell). The convergent divisor expansion for F gives ∑_{a≤t}F(a)/a≪1+log t. Thus the normalized large-q contribution is O(eta+1/log X). Choose eta small first and then T large. No independence assumption between the prime and the bad factor is needed.

Let alpha,beta be the two pretending characters, and M=lcm(6,cond alpha,cond beta). Take any a with a,D(a) units mod M, defining the sign by a mod6. Work on the real primes p≡a mod M. By CRT and fixed-modulus PNT a positive fraction have D(p) not divisible by any of the finitely many beta-bad primes q≤T outside M. The lower fraction can be chosen independent of T: its conditional product is product_{q≤T,bad,q∤M}(1−1/(q−1)), uniformly bounded below by a positive constant from the convergent reciprocal sum. The bad primes dividing M are absent since D(a) is a unit. The tail lemma removes all larger beta-bad factors at arbitrarily small relative cost. Consequently on a positive fixed fraction in every sufficiently large dyad, g*(D(p))=beta(D(p))=beta(D(a)). If alpha(a)≠beta(D(a)), relation (1) makes all these primes alpha-bad, which contradicts their convergent reciprocal sum. The reverse argument proves the dual identity. Thus we obtain the exact necessary residue relations
```
alpha(a)=beta(D(a)),  beta(a)=alpha(D(a))
    whenever (a D(a),M)=1.                                 (4)
```
No characterization of their finite exceptions has yet been used.

Taking a=1 gives alpha(1)=beta(−1), and the reverse identity gives alpha(−1)=1. Hence both characters are even. Put J(a)=2e(a)−a=−D(a), so (4) says alpha(a)=beta(J(a)); on the admissible domain J preserves the sign and is an involution.

## 3. Strict conductor necessity: only 2^3 and 3^2 survive

Factor alpha,beta into their local characters modulo the prime powers ell^k||M. In (4) choose the sign a=1 mod6 and set all local components but the tested one to 1. The relevant local relation becomes
```
alpha_ell(a)=beta_ell(2−a)                                 (5)
```
for every allowed local a. At ell≥5 that means a not 0 or 2 mod ell. At ell=3 it means a=1 mod3, and at ell=2 it means a odd. These choices are independent CRT classes, and all admit a,D(a) unit as required. The evenness just proved permits using 2−a instead of a−2.

**Odd ell≥5.** If k≥2, vary a to a+ell^(k−1)t. Let c_alpha,c_beta in F_ell denote the exponents of the two local characters on the last-digit subgroup 1+ell^(k−1) Z, in the usual additive parameter t. Applying (5) to the ratio of these two a gives for every A in F_ell excluding 0,2
```
c_alpha/A = −c_beta/(2−A)  in F_ell.
```
Equivalently (2−A)c_alpha=−A c_beta. There are at least two distinct such residues A, so both c_alpha,c_beta vanish. The local characters factor through ell^(k−1); induct down to modulus ell.

At the prime level (5) implies
```
sum_{a≠0,2} alpha_ell(a) conjugate(beta_ell(2−a)) = ell−2.
```
After writing a=2x this is a unimodular constant times the Jacobi sum of alpha_ell and conjugate(beta_ell) (extend even the principal characters by zero at 0). If at least one is nonprincipal its absolute value is ≤sqrt(ell): this is the elementary Jacobi sum identity from Gauss sums when the two characters and their product are nonprincipal (each nontrivial Gauss sum has modulus sqrt(ell)); if one is principal or the product principal, its absolute value is one. Since ell−2>sqrt(ell) for ell≥5, both characters are principal. Hence no such prime divides their primitive conductors.

**At ell=3.** Work in the subgroup a≡1 mod3. If a,b are therein then (5), multiplicativity of alpha_3, and (5) at ab give
```
beta_3((2−a)(2−b)/(2−ab))=1.
```
Take a=b=4. The ratio is −2/7=1−9/7, with difference from 1 of 3-adic valuation exactly 2. By the elementary odd-prime valuation-of-powers rule it generates the entire subgroup 1+9Z modulo 3^k when k>2. Thus beta_3 is trivial on that subgroup and factors mod9. By the reverse relation so does alpha_3. For k≤2 this is already true. The possible sign character mod3 is included in modulus 9.

**At ell=2.** Work in the odd units. The very same discrepancy relation holds. Take a=b=3; its ratio is −1/7=1−8/7, with 2-adic valuation of the difference exactly 3. Repeated squaring, or the valuation-of-powers rule for units 1 mod4, gives order 2^(k−3) modulo 2^k. This generates 1+8Z there when k>3, so beta_2, and by symmetry alpha_2, factor modulo 8. Again k≤3 is automatic.

These arguments prove the claimed conductors divide 72, not just that some uncontrolled larger but finite modulus exists.

## 4. Exact pins: there are no exceptional sparse prime defects

After the conductor reduction all p>3 are units and the residue identities (4) hold at every such p. Suppose, for example, g(p0)≠alpha(p0) for some fixed prime p0>3. On actual primes q choose one fixed sign and the congruence making v_{p0}(D(q))=1 (a reduced class mod p0²; compatible with the modulus 72 used for signs). Exclude all other g-bad primes ≤T from D(q). Just as in §2 the conditional CRT density is uniformly positive as T grows; if a restriction was already forced by the fixed modulus it is either automatically met or, here, can be chosen as a compatible residue (all bad p0 and other bad primes are >3). The harmonic tail lemma then excludes all other bad factors >T while keeping positive density in every sufficiently large dyad. Finally choose q outside the g*-bad set: it has convergent reciprocal sum and cannot cover that positive density in all dyads.

For such a q, complete multiplicativity gives
```
g(D(q))/alpha(D(q)) = g(p0)/alpha(p0) ≠1.
```
But (1), the good value g*(q)=beta(q), and (4) give g(D(q))=beta(q)=alpha(D(q)). Contradiction. Repeat in the other direction to conclude g*(p)=beta(p) on all p>3 as well. Both exact identities extend to all integers coprime to six by complete multiplicativity. This pins every exceptional prime, rather than promoting finite pretentious distance to exact periodicity without proof.

## 5. Classification and fixed-profile consequence

On U(72) the involution J is multiplicative. Indeed e(a)=a mod6 as a sign, so
```
J(a)J(b)−J(ab)
 =2e(a)e(b)(e(a)a−1)(e(b)b−1) ≡0 mod72,
J(J(a))=a,   J(−a)=−J(a).
```
Both bracketed factors are divisible by six. Thus J induces an automorphism of U(72)/{±1}. Any even beta mod72 makes alpha=beta◦J an even character and satisfies the two exact relations on all units. Conversely §§1–4 proved this is necessary. Assign the corresponding alpha values to the actual terminal endpoints; the dual then assigns beta, and induction by genuine nonterminal descent with (1) makes the resulting leaf functions exactly alpha,beta. If a specified smaller quotient is imposed, simply retain the characters whose endpoint assignments factor through it.

There are twelve even characters modulo 72. The compatibility with the prior pure results is transparent: use the sign+ representative to identify U(72)/{±1} with U(8) times the order-three subgroup 1+3Z mod9. On the first J sends −1 to −5 and fixes 5; on the second it is inverse. For alpha=beta it forces beta(5)=1 and the order-three part trivial, leaving precisely 1 and chi_12. For alpha=conjugate(beta) it again forces beta(5)=1, but permits any character on the order-three part, leaving the six even characters mod36. Mixed directions allow all twelve, not only either of the two pure subsets.

There is a direct fixed-profile consequence. On a fixed finite oriented quotient V write K for the subgroup of its characters whose induced g are the periodic ones just classified. For a fixed unit class r mod72, each periodic character has value alpha_chi(r) on the actual prime profiles in that class, while every other character has zero prime mean by the dual transfer in §1 and the paired classification. The prescribed values on K are realized on a nonempty coset (there are actual primes in this class). Fourier inversion gives uniform distribution of the profiles on that coset, of cardinality |V|/|K|: each of its elements occurs with relative asymptotic frequency |K|/|V| among primes in this class, and all other profiles are excluded by the exact periodic characters. The whole quotient and all transfer parameters are fixed before the prime scale grows. This is a classification/positive support result for actual *fixed* profiles, not an asymptotic uniform in a growing quotient, and not a supply of a new terminal prime.

End of argument. Analytic inputs are the printed Hughes carrier theorem, the already proved model variance and carrier-removal estimates in the earlier audit, fixed-progression mean values, and ordinary prime distribution/upper sieves. The arithmetic conductor classification and exact-pin argument do not use any unproved lower bound for two prescribed primes.
