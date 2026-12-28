# R52: whole-tag matching removes every nonraw comparison, and saturates the numerical Schur norm

This is a scope refinement of R50--R51, not an estimate for the original unrestricted signed operator. In the strict high-tag/no-wrap regime, the homogeneous residue incidence may be used to extend *all* comparison patterns from the original physical operator. Yet once a numerical source is conditioned on its own compatible raw high tag, the comparison patterns disappear even before imposing a literal primality test on their homogeneous neighbor. On exact-count carriers the remaining raw operator on the corresponding numerical matching has an explicit norm, so a generic additional signed-operator contraction on this matching is not available.

## 1. Source hypotheses and all comparison patterns

Use the physical operator of the official companion, §02, Definitions of prime groups and the physical operator (source blob SHA 54c369cc5fc46508667b5f54b5cb81221edb46ef, lines 20--118):
https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/02-transference.tex

Every pattern forms a numerical D out of its shared and free auxiliary labels, with **exactly J prime factors counted with multiplicity from each group**. Every free auxiliary label is banned from both endpoint active lists. All group palettes are disjoint. Denote the full list size M=J+ell. At each source/target use the exact-count projection omega_g(z)=M and omega_g(z')=M. This only requires distinct prime support of cardinality M, not squarefreeness of the physical integer.

Take genuine integer row-factor readings a,b in [U,2U] for every edge under consideration, with z'=z+kD, fixed nonzero actual k, and all admissible numerical products D<=D_max=x^o(1). The homogeneous incidence at a high prime q is

    (b-a) z = 3 a k D mod q,

on its stated unit domain, as in R48. Whenever q>4 U D_max, q does not divide a, z, k, or D, the following holds. We do not assume the abstract nonraw b is a genuine arithmetic row with integer e unless indicated.

Let (z,a,q) be an eligible source state in the *actual raw* support: thus it has a witness D_0, b_0, e_0>0 with a-b_0=2e_0 k, gcd(e_0,D_0)=1, D_0 divides z, and q dividing the actual raw neighbor. Every raw D_0 has exactly J distinct group primes from each group. For this statement require either (i) gcd(2k,D_0)=1, which is automatic in the original log-power k and subpower group height arrangement for large x, or (ii) all comparison candidates under consideration have actual a-b=2ek with e an integer. These alternatives prevent losing a group factor of D_0 on reducing the integer slope.

## 2. No nonraw transition out of the conditioned source

Any comparison pattern with the same homogeneous q-incidence and actual numerical row-factor a at the source satisfies

    q | (b-a) D_0 - (b_0-a) D.

Indeed the two congruences have the same unit z. The integer difference has absolute value at most 4 U D_max<q. Hence it is zero. Under (i), gcd(a-b_0,D_0)=1, since a-b_0=2e_0 k. Under (ii), divide by 2k and use gcd(e_0,D_0)=1. Either gives D_0 | D. But D and D_0 have exactly the same total number J of prime factors with multiplicity in each group. Unique factorization forces

    D=D_0, b=b_0, z'=z+kD_0.

Now every prime of D_0 divides z and belongs to its group palette. Since the source list consists of M distinct divisors from a group with exactly M distinct prime divisors of z, the list exhausts the support. A free auxiliary label of a nonraw pattern must be a prime of D=D_0, but must not occur in the active list. This is impossible. **All nonraw patterns vanish, even if their homogeneous neighbor is not tested for primality or for being the literal neighbor**. Raw patterns survive with precisely the indicated numerical displacement. This argument uses the full physical support and the same numerical label degrees, not independence of group residues.

The argument uses only the forward own-source tag; imposing a compatible opposite true prime q' does not restore any comparison term. If one only projects to a freely specified q-residue without an actual raw witness or if one allows a factor of D_0 dividing 2k in case (i), the exclusion need not follow. Analogously the reverse own-target tag excludes all competing nonraw incoming edges. This is a stronger limitation of trying to obtain signed cancellation *after* conditioning on the matching support: the use of a homogeneous neighbor instead of the literal one does not by itself resolve it.

## 3. Exact raw norm on the matched constant-list subspace

Assume both endpoints are the actual raw-support augmented states with their own whole prime tags q,q' in the R50 uniqueness regime, and use their own tags (rather than keeping q at the target). Fix the actual k. Numerically each source has at most one target and each target at most one source, so the nonempty blocks are a partial matching. At a fixed numeric endpoint all exact-count list permutations are present. Their total physical mass is the same at each endpoint, namely

    W_0=prod_g M! V_g^{-M}.

Take the single raw pattern with coefficient 1 and no additional weights, or its scalar phase D^{it} of modulus one. Let F,G be constant on the lists at each augmented numerical endpoint, with counting measure on the extra tag label. For a matched edge, the source symmetrization selects the one shared J-subset with probability

    1/A,   A=prod_g binom(M,ell).

For that choice, the exact-count target has precisely ell remaining distinct primes from each group to fill the unshared slots; the row sum over these ordered slots is prod_g ell! V_g^{-ell}. There are no free labels and both damping factors are 1. Target symmetrization fixes constants. Consequently the compressed operator on the numerical constant-list subspace is exactly the weighted partial matching

    (M_raw G)(z,a,q) = (C_raw/A) D^{it} G(z',b,q'),
    C_raw = prod_g ell! V_g^{-ell}.

Its norm is C_raw/A as soon as the matching is nonempty. More explicitly, choose any finite nonempty collection of matched pairs with multiplicity one at each numerical endpoint, take a test G with arbitrary nonzero entries there and zero elsewhere, and take F at the matched sources equal to G at their targets times the same phase. Then

    |<F,M_raw G>| = (C_raw/A) ||F|| ||G||.

The identical statement holds if only a subset of numeric edges is retained by an extra mark-independent mask; row coefficients depending on the actual list values may change the norm, so the equality here is for the specified raw unit coefficient. The actual prime difference alpha may have cancellation against this matched subspace; the test just constructed is not asserted to be alpha or to satisfy its analytic constraints.

Thus the positive C_raw/A Schur norm of R50--R51 is sharp on this actual compressed support. A uniform mark-independent signed comparison operator using only the homogeneous incidence and these identical exact-count endpoint masks has exactly the same projected block: section 2 excludes the nonraw terms. This does not contradict the R48 absolute fixed-q graph moment (its unprojected endpoint norm budget is different), and does not prove a lower bound for the entire arithmetic Cauchy remainder. It identifies a concrete structural choice: a relative saving beyond the matched unsigned norm must use the signed arithmetic weights themselves, or a comparison that does not impose raw own-tag matching on both projected populations. One cannot simply combine the unrestricted pattern cancellation and the sharp postselection norm as if they were independent gains.

## 4. The exceptional shift-sharing anchors are negligible in the restricted R51 norm

There is also a useful quantitative way to impose gcd(k,D_0)=1 when a polynomial-height shift k is fixed but may contain group primes. Work in the physical norm range and hypotheses of R51 opposite-profile-three-root-tagged-norm.md, where the source group harmonic weights and the genuinely opposed profile are paid together. All group primes exceed exp(L^a0) with a0>0 fixed in the source palette. For a specified group prime p, the source group/anchor reciprocal law with p|D is at most O_J(1/p) times its original harmonic upper. In fact the exact-count group weight first selects M distinct primes with geometric reciprocal weights 1/(p-1), then a J-subset. Force p in one selected slot, bound the remaining elementary symmetric sum of M-1 factors by its positive unconditioned upper, and retain the same A number-of-anchor normalization. Removing the chosen p from the remaining slots changes V_g by o(1). The constants depend only on fixed J,ell,v_-,v_+; the other groups are unchanged. The same bound still holds with an extra pin u|g/D: selected-prime powers after the distinct support is fixed have the same geometric law; given p|D, the remaining fixed-degree distinct lists have the same bounded-degree pin ratios. Thus for a fixed p the source bounds used with the common-divisor identity of R51 §4 retain the extra O_J(1/p) factor. All target pin bounds remain uniform in D, so no p-dependent target equality is asserted.

Summing over p dividing fixed k (there are at most O(L) candidates for polynomial-height k) shows that the group/anchor upper in R51 §4 can be restricted to shared anchors D having a group divisor in common with k, with relative factor

    O_J( sum_(p|k, p in groups) 1/p )
       <= O_J( L exp(-L^a0) ).

Its free-product GRH/AP and sieve upper bounds, the reciprocal row-factor and target pin sums, and the common-divisor correction stay valid; the group/anchor restricted sum occurs at their last positive summation. The power-small rounding error and the existing super-log-small large-g tail in that proof remain negligible on the natural scale. Reversal gives the same estimate for the target endpoint. Therefore the contribution of these undesirable raw matching edges is smaller than every prescribed fixed logarithmic power of the restricted R51 natural unsigned scale, for bounded coefficients, after using the same C_raw/A atom. This conclusion is at the particular R51 norm scale, not at every fixed-k sharper scale one might want in a later aggregation. In the remaining raw matching support the condition gcd(2k,D_0)=1 is automatic, so section 2 excludes even abstract nonraw factor-residue transitions without asking that those comparison rows have a reconstructed integer e. It is a genuine averaged repair for one arithmetic exception; it does not supply signed cancellation.

The same restricted unsigned estimate in §4 in fact deletes a prime divisor of k anywhere in the actual group support of either raw endpoint, not just in D. On the source side force p|g rather than p|D: distinguish whether p occupies an anchor slot or an unshared slot, and use the same elementary-symmetric factor 1/(p-1) and fixed-degree ratios in the conditional pin laws. On the opposite side its full distinct support is exactly D union G', so impose p|D in the source calculation or p|G' in the opposite pin sum (R51 §3). In the latter case force the single actual unshared target label; its reciprocal cost is O(1/p). The gcd(C,T') correction can still be averaged, with one nuance: if the common divisor u contains that forced p, one should count its pin only once on the already-forced side. On the other side it still costs O(C^Omega(u)/u); consequently the local factor in (4) at this one p is bounded by a fixed constant instead of 1+O(1/p). If p appears in the group T' then its T'-exponent is at most 1, so there is no geometric tail of repeated u at p; if p is forced in a source distinct-support pin but u involves higher valuation in g/D, the extra powers after forcing retain their normal geometric costs, and on the target group pin u again has exponent at most 1. The external 1/p factor is retained. Thus the same union over polynomial-height k deletes the whole shared-with-k active endpoint support at the stated R51 restricted scale.

This can be useful in a fixed-k comparison with palettes pruned at the finitely many group primes dividing k: their total reciprocal weight is super-log-small. It does not alone justify replacing the original unrestricted signed graph by the pruned graph at a target relative error. Nonraw auxiliary-label changes and any extra states introduced by a changed exact-count projection must be accounted for in that comparison, as must the sum over k.
