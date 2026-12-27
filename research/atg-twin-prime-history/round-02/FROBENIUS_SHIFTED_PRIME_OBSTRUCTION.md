# How much Frobenius information can encode a shifted-prime endpoint?

2026-12-27. New paper theorems about ordinary natural density on the actual complete set of rational primes. They quantify the obstruction to the particular route of replacing the full shifted-prime sieve by a small Galois-field Frobenius observation. They do not rule out other ATG constructions, or establish twin primes.

## 1. The concrete output in Eto's ATG reading

Tokuhiro Eto, [*A Riemann Hypothesis Inside OpenAI's BSD Rank Proof: Arithmetic Tensor Geometry and the Passage from Primes to Zeros*](https://hexagonmath.org/pdf/2612.05339v1), §5.2–5.6, pp. 10–13, explains the packet budget and the actual obtained numerical inequalities. The guaranteed collision saving (12) is, under its range/order hypotheses,

    m n log(p) mu(p^j A ∩ B),

for a **single** prime p and the j-th power of its Frobenius, transporting a spectral range A to p^j A; µ(A)=∫_A dr/r². The merged budget (13) bounds the sum of these nonnegative savings from above. Galois recolouring in (14) produces the combination c Σ_K+(1-c) Σ_Q of prime-power sums, not a product of two different primes. The one-sided form (15) and its two-range specialization (17) bound a kernel obtained from the explicit formula. These are genuine pre-RH arithmetic inequalities, but their prime arguments are Euler-product coefficients indexed by one place. In §7.2 Eto himself separates the axioms needed for the local savings and merging from the general budget.

Two direct substitutions do not give twins. Positioning two narrow ranges around p and p+2 with unchanged scale interpretation gives a ratio <2; once p is large and the ranges are sufficiently narrow, p^j A∩B is empty for every prime-power multiplier (with a distinct name for the multiplier prime). Re-encoding ordinary additive shifts as logarithmic location differences can produce overlap at a *fixed* prime-power multiplier, but then that multiplier is not the primality of the two integer positions. One needs a new, positive lower bound for the number of present tags whose two integer positions are prime. The existing budget is an upper bound on accumulated nonnegative savings; merely removing pairs with no twin makes such a bound easier to satisfy. The negative Galois parameters in §5.4 change coefficients of one-place prime-power sums and do not supply a shifted two-prime observation.

Eto's earlier [*Reading OpenAI's Proof of the Extended Riemann Hypothesis: An Introduction to Arithmetic Tensor Geometry*](https://hexagonmath.org/pdf/2612.01637v1), §6.2, equation (7), uses an excess of a one-variable weighted prime sum S(X,s;E) (weights (p-1)log p/p²). A deficit of pairs at a fixed additive shift is not that excess. The following theorems investigate whether one might first encode the actual missing shifted-prime condition into the very one-place Frobenius inputs used by these inequalities.

## 2. Set-up: a genuine shifted-prime predicate, not an independent-site model

For a fixed real Y≥3 put

    M=product_{3<=q<=Y, q prime} q,
    E=Q(zeta_M), G=Gal(E/Q)=product_{q|M} G_q,
    G_q=(Z/qZ)^*.

Let S⊂G be the product of S_q=G_q\{-2 mod q}. Write f=1_S. For an ordinary rational prime p∤M, p>2, f(Frob_p(E))=1 iff p+2 has no prime divisor ≤Y. If p is in [X,2X] and Y≥sqrt(2X+2) with Y<X, this is exactly the requirement that p+2 is prime. Fixing Y in the density arguments is crucial; even a theorem for every fixed Y is not a theorem about a finite X-slab with Y growing like sqrt X.

Let K/Q be an arbitrary finite Galois extension (not assumed abelian), F=K E, J=Gal(F/Q), and H=Gal(E/(K∩E))⊂G. The restriction map Gal(F/K)→G has image H. For a fixed element of Gal(K/Q), the E-components of all its lifts in J form one full coset aH, with equal multiplicity. By Chebotarev, averaging a class function of J over the actual rational primes in ordinary natural prime density equals averaging it uniformly over J. Thus all conditional probabilities below are genuine natural-density conditional laws on primes, for each fixed pair K,Y. No independence between p and p+2 is asserted.

The unconditional prime density of f is

    rho_Y= |S|/|G|= product_{q|M} a_q,
    a_q=(q-2)/(q-1),
    rho_Y ≍ 1/log Y.                                        (1)

The estimate follows from Mertens and the absolutely convergent correction product ∏_{q≥3}(1-1/(q-1)^2).

## 3. Exact representation requires the entire cyclotomic extension

**Theorem 1.** Suppose some conjugacy-invariant function of Frob_p(K) agrees with f(Frob_p(E)) for all but finitely many rational primes, or almost all rational primes in natural prime density. Then E⊂K. Conversely E⊂K suffices.

Proof. Apply Chebotarev to F=KE. Every conjugacy class has positive prime density, so the assumed exact or density-one agreement means that agreement holds on every element of J. The predicate f must be constant on every coset aH of G. Therefore each h∈H stabilizes S under multiplication. In any G_q, the complement of S_q is the single element -2. The only multiplicative translation stabilizing S_q is the identity. All component sets S_q are nonempty, so the stabilizer of their product S is the product of these trivial stabilizers. Hence H=1, E=K∩E. The converse follows by restriction of Frobenius.

In particular the full exact gate cannot be compressed by passing to a small nonabelian Galois extension. PNT gives

    log [E:Q]=log phi(M)=(1+o(1))Y.

With the usual cyclotomic discriminant formula,

    log |Delta_E|=phi(M)(log M-sum_{q|M} log q/(q-1))
                 =(1+o(1))Y phi(M).

If E⊂K, the relative discriminant formula gives log|Delta_K|≥[K:E]log|Delta_E|. Thus an effective Chebotarev bound with field degree / discriminant dependence cannot be replaced by a fixed-field uniformity assertion at Y≈sqrt X. This is a necessary field containment statement, not a claim that Chebotarev errors are always as large as their available upper bounds.

## 4. A one-sided sufficient selection also needs enormous degree

One might require only that accepting a Frobenius class guarantee the sieve, not that it accepts all sieve survivors. There is an exact tradeoff.

Let d_q=[K∩Q(zeta_q):Q]. For a conjugacy-invariant Boolean selector C on Gal(K/Q), suppose that C(Frob_p(K))=1 implies f(Frob_p(E))=1, for all but finitely many p or almost every prime p. Let rho be the natural prime density accepted by C.

**Theorem 2.**

    rho <= product_{q|M} (1-1/d_q),    [K:Q] >= product_{q|M} d_q.   (2)

In fact the first bound is attainable as the maximal one-sided certified predicate for this K and Y.

Proof. Again Chebotarev upgrades the sufficient implication to all J-elements. For a fixed K-element g, selection is possible only when its E-lift coset aH lies entirely in S. Project H to G_q. The projection H_q is exactly Gal(Q(zeta_q)/(K∩Q(zeta_q))) by Galois restriction, so its index is d_q. The local coset a_q H_q avoids -2 exactly when a_q is not in the unique forbidden coset (-2)H_q. (Here a_q in the coset notation is a component of an element of G, not the scalar density a_q in (1).) Therefore aH⊂S iff each component avoids that forbidden coset. The E-marginal of uniform J is uniform G, hence the density of such globally good cosets is the displayed product. This goodness depends only on the restriction to K∩E, which is abelian, so it defines a conjugacy-invariant K-selector and is attained. The fields K∩Q(zeta_q) for different q lie in linearly disjoint prime cyclotomic extensions, hence their compositum, of degree product d_q, is a subfield of K.

In particular if even one d_q=1, no positive-density sufficient Frobenius selection exists. For rho>0 every d_q≥2, so [K:Q]≥2^N, N=pi(Y)-1. If moreover rho≥Y^{-A} for any fixed A>0, (2) and -log(1-u)≥u give

    sum_{q|M} 1/d_q <= A log Y.

Apply AM-GM to the reciprocals. Then

    log [K:Q] >= sum log d_q
              >= N log(N/(A log Y)) = (1-o(1))Y.              (3)

Thus even **one-sided exact certification with merely polynomially small density** requires essentially the full exponential degree scale, not just exact recognition of all survivors. If Y is a fixed power of X and rho≥X^{-A}, the same conclusion follows with a changed constant A. A certificate of tiny density is not enough to assure any prime in a particular growing interval; (3) does not claim a finite-slab existence theorem.

## 5. Quantitative obstruction even to approximate Frobenius observation

The preceding results used zero false-positive or exact agreement. A quantitative density-norm lower bound also holds without such requirements.

Let d=[K∩E:Q]=|D|, where D=H^perp is the subgroup of complex characters of G trivial on H. Let C range over all complex-valued class functions on Gal(K/Q). Write the mean-square approximation error on actual primes as

    Err(C)= lim_{x->infty} (1/pi(x)) sum_{p<=x, unramified in KE}
                |C(Frob_p(K))-f(Frob_p(E))|².

Chebotarev ensures existence for these fixed finite data.

**Theorem 3.** Along any family Y→∞, K=K_Y with [K:Q]≤exp(Y^alpha) for fixed 0≤alpha<1,

    inf_C Err(C) >= (1-alpha-o(1)) rho_Y.                      (4)

For Boolean C, Err is the actual natural prime misclassification density. In particular for log [K:Q]=Y^{o(1)}, the best possible mean square error is (1-o(1))rho_Y, the error of the all-zero selection to leading order. A relative o(1) approximation in this norm requires degree at least exp(Y^{1-o(1)}).

Proof. On uniform J the conditional expectation of f given the K-element is the uniform average of f on its E-lift coset aH. This expectation is a class function because the restriction to K∩E is abelian. Orthogonal projection in L² minimizes Err, and the projected function on G is exactly the H-coset average of f. Its Fourier coefficients are those of f on D and zero off D. Parseval therefore gives

    inf_C Err(C)=rho_Y-sum_{chi∈D}|hat f(chi)|².              (5)

All Fourier measures are probability-normalized on G. The local transform of the deleted-one-point indicator is

    hat f_q(1)=a_q=(q-2)/(q-1),
    hat f_q(chi)=-conj(chi(-2))/(q-1) for chi nonprincipal.

Because the total local squared coefficient mass is a_q, the normalized squared-energy measure is a product distribution on characters: probability a_q on the principal character, and b_q=1/[(q-1)(q-2)] on **each** nonprincipal character. In particular

    (sum_{chi∈D}|hat f(chi)|²)/rho_Y = Pr(chi∈D)              (6)

for this explicit product measure. This is a finite Fourier-energy statement on the observed data; it is not an assumed probability model of primality of shifted integers.

Order q increasingly and project D to its first i character coordinates. Let k_q be the ratio of sizes of successive projected subgroups. For every extendible prefix the permitted next characters form an entire coset of size k_q. Thus k_q divides q-1, all k_q≥1, and product k_q=|D|≤[K:Q]. The greatest possible probability of a set of k_q characters under its local distribution is a_q+(k_q-1)b_q, since the principal character has largest mass. Sequential conditioning proves

    Pr(chi∈D) <= product_{q|M} [a_q+(k_q-1)b_q].             (7)

This upper bound does not presume that H is a product subgroup; it accommodates diagonal correlations across different cyclotomic factors.

For any fixed beta∈(alpha,1) put Z=Y^beta. The number of q with k_q>1 is at most log|D|/log2≤Y^alpha/log2. For q>Z each such factor differs from the principal factor a_q by a relative factor at most 1/a_q=1+O(1/q). Their product is at most exp(O(Y^{alpha-beta}))=1+o(1). All factors with q≤Z are at most one; thus (7) yields

    Pr(chi∈D) <= (1+o(1)) product_{Z<q<=Y, q prime} a_q
              = beta+o(1),                                  (8)

using Mertens and the convergent correction product. Let beta decrease to alpha after taking limsup. Equations (5)–(6) prove (4). For log [K:Q]=Y^{o(1)}, apply (4) for every fixed positive alpha and let alpha decrease to zero.

**Sharpness of the L² degree tradeoff.** For fixed 0<alpha<1 choose K=Q(zeta_{M_Z}), where Z=Y^alpha/2 and M_Z is the product of the odd primes up to Z. Then log[K:Q]~Z<Y^alpha, and D consists of the characters having only principal coordinates at q>Z. The captured energy ratio in (6) is exactly product_{Z<q<=Y} a_q→alpha. Thus the optimum over all allowed fields and complex-valued observations is (1-alpha+o(1))rho_Y. For alpha=0 the trivial field and the constant predictor rho_Y give (1-o(1))rho_Y. This is sharp for L² prediction, not a claim of sharpness for Boolean classification.

This shows an approximation barrier even if errors in both directions are allowed, provided one asks for relative o(1) error on the genuine prime natural-density population. It does not rule out predicting the predicate on only a chosen finite range of primes, or using other information besides one fixed field's Frobenius. A finite-height effective estimate for a rapidly growing K,Y is precisely additional information that would be required for such a claim.

## 6. Direct individual-character GRH summation: exact size of the error budget

At fixed Y every Dirichlet character mod M has nonzero coefficient in f's Fourier expansion, and

    ||hat f||_1=product_{q|M} 2(q-2)/(q-1)=2^N rho_Y.          (9)

The ordinary GRH prime-character estimate gives, uniformly in these characters,

    sum_{X<p<=2X} log p chi(p)
       = 1_{chi principal} X + O(sqrt X log²(XM)),

for Y<X and the usual handling of imprimitive characters. This is the standard explicit-formula consequence of Dirichlet GRH, not a prime-pair conjecture (for the primitive twisted bound see, e.g., [*Character Sums to Smooth Moduli are Small*, Proposition 2.1 proof](https://doi.org/10.4153/CJM-2010-047-9)). The error for the principal character and the small prime-power / ramified corrections fit the same bound. Summing against the **actual** coefficients in (9) gives

    sum_{X<p<=2X} log p f(p)
       = X rho_Y + O(sqrt X log²(XM) 2^N rho_Y).              (10)

Hence relative error in this particular termwise method is bounded by X^{-1/2} log²(XM)2^N. If Y=c L log L with fixed c<1/(2log 2), (10) has o(1) relative error by PNT. At Y≈sqrt X it is far too large; even replacing the character error by a hypothetical uniform X^{1/2+o(1)} would not overcome the exponential L¹ cost. This is not a lower bound for the *actual* summed error; cancellation among characters could be a powerful new input. Theorem 3 shows separately why a low-degree exact or relative-density-accurate Frobenius compression is not an automatic substitute.

The two-prime target at Y≥sqrt(2X+2) is precisely the left side of (10). Under finite twins it vanishes for all large X, whereas a relative o(1) improvement of (10) there would prove infinitely many twins with a quantitative lower bound. The numerical ATG/ERH inequalities described in §1 do not themselves estimate this simultaneous shifted-prime character combination. The containment, sufficient-selection and L² results are unconditional statements about the precise proposed reduction; a new two-place correlation or a different non-Frobenius tag transfer may still overcome them.
