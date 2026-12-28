# Macroscopic two-generation physical fibres and their finite-palette cost

Paper argument, 2026-12-28. This is a continuation of Round 12 on actual full residuals. It uses only the 102 verified upper colours and the analytic inputs already stated in Round 08. It does not prove a new terminal prime.

Let B=2^(6^(2n)), L=log B, Q=6^n, and fix an integer s≥1 with η=36^(−s)<1/20. Let W=B^η=2^(6^(2(n−s))) be the actual child scale. All roots at either scale are primes congruent to 23 mod30, so they are nonterminal lower-sign primes, never members of U. Use the true upper content E(p)=gcd(p+2,M(p)) and full residual R(p)=(p+2)/E(p). For an ordinary positive integer g let res_U(g) denote its U-free factor, so R(p)=res_U(p+2). Fix the original pair-height cap τ<5/12.

For constants 0<σ_0,σ_1 with
```
σ_0+η < 1/20,    σ_1 < 1/20,    max(σ_0,σ_1)<τ,
```
we will obtain, for every fixed ε>0 and all sufficiently large n, at least
```
B^(1−σ_0−ησ_1−ε)
```
distinct actual physical parent primes p with E(p)≥B^σ_0 and a true child prime q|R(p), W/2<q≤W, E(q)≥W^σ_1, with the following additional property. The child q has a set of greater actual prime partners q' in its full-R, same-degree, residue and short common log interval, with at least c log log W distinct reduced denominators exceeding W^δ_1, for a fixed δ_1>0. Each such child alternative is a true child of another actual parent fibre at scale B, and all these parent fibres have full residuals of the form res_U(g) q' for one and the same actual common integer g. The original q has such a parent fibre too, containing p. In each of them one can choose a parent minimum root with ≥c log log B distinct large denominators exceeding B^δ_0 at greater true parent partners with the same full R. We may require p to be such a parent minimum. Pairwise separation *among* the denominators, rather than from 1, is not asserted.

The constants δ_i can be any fixed positive numbers strictly below 4 σ_i/23. The exponent is power-sharp for the two content inequalities if U is finite, as §5 shows. This illustrates what two successive generations of positive physical fibre mass do **not** imply about new colours.

## 1. The exact structural restriction

If two parent roots share R, their children outside U, with multiplicities, are precisely the prime factor multiset of R. Every subtree below those children is literally the same actual subtree, not merely an isomorphic model. Their varying initial factors E are already terminal leaves. Thus persistence by reading the very same nonterminal child on both roots is automatic. If a collection of distinct child primes is required to occur simultaneously in this same R, their product must divide R. At macro scale W=B^η, with E(p)≥B^σ_0, the number of such distinct children is at most (1−σ_0)/η+o(1). This is a height constraint valid even if U is infinite.

At submacroscopic scale, the original Round 12 presieve A already includes the square of every nonterminal prime ≤L/(log L)^2 with at most one exception. Therefore simultaneous small child families can occur in every presieved R at no additional power-law cost. The construction below instead replaces a genuinely large nonterminal factor q between different parent residuals res_U(g)q. This is not the automatic common-subtree assertion.

## 2. Uniform mixed-modulus progression estimates, off a polylogarithmic bad prime set

We need an extension of the [Round 08 individual progression estimate](../round-08/progressions.md#1-statements). Fix 0<η and σ with η+σ<5/12, a fixed smoothness exponent D, and W=B^η. For all prime q∈[W/2,W] except at most O(L^ε0) of them, for any prescribed fixed ε0>0, one has uniformly in
```
a ≤ B^σ,    P^+(a)≤L^D,   (a,e)=1,   (b,aq)=1,
I⊂[B/2,B],
```
```
π(I; aq,b) = li(I)/φ(aq) + o(B/(φ(aq)L)).                 (1)
```
Here e is the single smooth-conductor exclusion of Round 08, independently of a,q. Values q=e may also be discarded. A harmless B^{o(1)} factor in the bound on a is allowed by choosing a strict exponent margin in advance.

**Proof.** Choose θ strictly between η+σ and 5/12. Any primitive character inducing a character mod aq has conductor f≤B^θ. Let c>0 be a small fixed constant to be chosen. Consider primitive characters of all conductors f≤B^θ with a zero β+iγ, |γ|≤L², 1−β<c log L/L. The all-moduli density estimate of Klurman–Mangerel–Teräväinen, Lemma 7.3, quoted in [Round 08 §2](../round-08/progressions.md#2-inputs-and-simultaneous-exclusion), bounds their number by
```
O((B^(2θ) L²)^((12/5+ε')c log L/L)) = O(L^(C c)).
```
Each conductor is divisible by only O_{θ,η}(1) primes q in [W/2,W]. Exclude all q dividing any conductor here, choosing c so small that C c<ε0. The excluded q set does not depend on a.

For remaining q, a primitive conductor f|aq containing q has no such zero. Any other inducing conductor divides a, so is smooth and obeys the Round 08 smooth zero-free bound (3) after the same exceptional prime e is avoided. Reduce c, if necessary, below that bound. Thus **all** low-height inducing zeros for the modulus aq have 1−β≥c log L/L.

Now use exactly the fixed-modulus density estimate of Thorner–Zaman and the explicit formula argument of [Round 08 §4](../round-08/progressions.md#4-individual-estimate), with exponent θ. Choose ν,ε'>0 such that (θ+ν)(12/5+ε')<1 and θ+ν<1/2. In its grouping by 1−β∈[j/L,(j+1)/L), zeros with |γ|>L² gain L^−2; the other zeros start at j≥c log L−1. Hence both zero sums are o(1) relative to the main scale, uniformly in aq. Smoothing and prime powers obey the same bounds since θ<1/2. This proves (1). This extension uses no assertion of smoothness of the macro prime q, no distribution hypothesis about the child-good subset, and no average over independently resampled primes.

## 3. Large-denominator rich groups on all scales from 102 fixed colours

Use 23 disjoint groups of four known upper colours for bit markers and ten more known colours for a filler cloud. The four-colour powered close pairs of [fixed-palette-gap §1](../round-12/fixed-palette-gap.md) give, for any fixed small α>0 and loss ζ>0, coprime operands at each bit of the same degree and residue, whose log heights lie in [(1−ζ) αL/23, αL/23], and log separation o(1/Q). In particular the 2^23 marker products all have equal degree and residue and log spread o(1/Q).

For the ten filler colours ℓ_i choose distinct fixed integers c_i. Take independent exponents 0≤a_i≤c L for small enough fixed c>0 to keep product height ≤B^β, where β>0 is arbitrary fixed. Pigeonhole by
```
sum a_i,   sum c_i a_i,   sum c_i² a_i,   residue mod Q,
and log bins of width 1/(16Q).
```
The three integer sums have O(L³) possible joint values, while the residue and log bins have O(Q · QL)=O(L²) possible joint values. Thus one cell has ≫L^5 distinct products. Retain N≍L^5 of them as a common cloud. Their support is disjoint from all marker bits. All slopes w z (marker w, filler z) have equal degree and residue, log spread ≤1/(4Q), height ≤B^a with a=α+β. They form a fixed finite list of polynomial size in L on every large scale, not only the certified indices.

**Filler denominator multiplicity.** For distinct cloud products z,z', their reduced numerator and denominator each involve at least two distinct filler colours. Indeed their signed exponent vector has zero sums against 1,c_i,c_i². If one side were supported at a single coordinate, normalizing the masses to a probability distribution on the other side would give both mean c_i and second moment c_i², hence zero variance. The distinct c_i would force the very same coordinate, contrary to reduction.

For fixed pivot z and fixed reduced denominator u of z'/z, the numerator is supported on at most eight colours and has prescribed three moment sums and a log interval of width 1/(16Q) about log u. If at least four colour coordinates remain, fix all except four exponents. The three moment equations on any four have rank 3 (Vandermonde), leaving one rational line with integer points in an arithmetic progression. The log changes by a fixed nonzero amount along its primitive integer step (unique prime factorisation); the shrinking interval therefore contains at most one such point for large L. For ≤3 remaining colours the moment equations already determine the exponents. Thus at most O(L^4) possible z' occur for any one u; if u=1 then z'=z by equal degree. This bound also applies to the full denominator for targets in any *one fixed different marker group*, since its marker part is fixed. It replaces the certified-area argument of Round 12 in this all-scale construction.

For true prime outputs use the common factor A of Round 09, including all small primes ≤y=L/(log L)^2 except e (and 2,3); choose A=25 times their squared product. Write Π_y=prod_{ℓ≤y,ℓ≠e}(1−1/ℓ)^−1, rho=Π_y/L. The forms are A(6(t+5x)+1)wz−2 with x=floor(B/(60 A min wz)), x≤t<2x. If we are at the parent scale with a specified good macro lower prime q, use instead
```
P_{q,w,z}(t)=A q(6(t+5x)+5)wz−2,                         (2)
```
where x is chosen with the minimum q across the specified child cluster in its denominator: x=floor(B/(60 A min q min wz)). The +5, rather than +1, ensures q times the bracket is 1 mod6. All outputs are 23 mod30, all slopes are coprime to their intercepts, and all lie in [B/2,B] for large scales because the child cluster has q_max/q_min=1+o(1). On the child scale there is no extra q. The bound a+η<1/20 guarantees log x≥(0.95-o(1))L in the parent case; the child bound a<1/20 does the same there.

For each fixed q,w,z the single prime probability is (1+o(1))rho, by (1) for the parent and ordinary Round 08 for the child. The two-form upper bound within one marker group, for the same q, is at most (8+o(1)) Π_y²/(log x)², by the Selberg calculation in [fixed-palette-gap §2](../round-12/fixed-palette-gap.md). Its proof uses presieving to y and log of the nonzero discriminant product O(L); these remain valid with the extra common prime q. The two forms here are not conditioned on independent child primes.

Call a marker rich if its cloud gives at least N rho/10 actual primes at this parameter. By Cauchy above this threshold, its probability is at least
```
(0.9-o(1))² (log x/L)²/8 ≥ 0.091−o(1).
```
Consequently a proportion exceeding 1/20 of parameters have at least 1/25 of the 2^23 markers rich, since (0.091−0.04)/0.96>0.05. These constants apply uniformly in the permissible extra q. Notice each rich marker has ≫L^4 log L actual primes.

If two rich marker words have Hamming distance at least 4, the reduced denominator between any two of their prime outputs before sorting contains ≥4(1−ζ)αL/23 in log mass from marker blocks alone; the filler cannot remove it. Given their two nonempty rich groups, the group with smaller median prime supplies a lower half of actual primes all below the other group's upper half. For any pivot in that lower half, the latter group has ≫L^4 log L targets. By the multiplicity bound on the denominator, these give ≫log L distinct denominators, all exceeding B^δ for δ<4(1−ζ)α/23. The same proof works if a fixed positive fraction of each rich group was retained. A set of >2048 binary words of length 23 contains a pair at distance ≥4, since the radius-3 Hamming ball has 1+23+253+1771=2048 words. For our density this is a very weak coding requirement.

For any fixed q, all actual primes in (2) lie over the same full R = res_U(A(6(t+5x)+5)) q, because q is nonterminal and wz is U-supported. Their U content is at least the marker mass B^{(1−ζ)α}. Equal degree, residue, short log width and the pair height cap give the original Round 09 cluster test; any unknown upper factors of the common multiplier are shared and cancel. The child version with no q gives the analogous full-R statement. We do not assume E equals the supplied marker and cloud product, only that the latter divides the actual E.

## 4. Simultaneous macro child replacement on the same physical parents

Choose α_i, β_i, ζ so close to the respective content thresholds σ_i that (1−ζ)α_i>σ_i, a_i=α_i+β_i satisfy the strict margins above, and a_0+η a_1<σ_0+ησ_1+ε/2. Apply the child construction at W with index n−s. At least a fixed positive proportion of x_child≥W^(1−a_1−o(1)) child parameters have ≥1/25 of the markers rich. Fix one such parameter. All child primes q in its rich groups share the same actual R(q), degree, residue and short common log interval. Discard the bad macro q of §2 for the parent scale (and q=e(B) if necessary). Choose ε0<1. Each rich child group contains ≫(log W)^4 log log W, far more than the entire O(L^ε0) bad set. Thus every rich child group retains a positive fraction; all retained q are real nonterminal primes with E(q)≥W^σ_1.

For this fixed child parameter construct the parent list (2), using the same parent marker and filler palette for all these retained q. Its t interval is common to all q. For every one of them, a proportion ≥1/20 of parent t give ≥1/25 rich parent markers, as in §3. Call that event parent-good for q. For any fixed retained child marker group, average over its actual q primes: the fraction parent-good at a uniform t has expectation ≥1/20. Hence at a proportion ≥1/40 of t, at least 1/40 of the retained actual q in that group are parent-good. We have used no joint lower bound for two specified forms or two specified q.

There are at least 2^23/25 rich child marker groups. By a further average, at a positive proportion of parent t at least 2^23/2000 such groups simultaneously have ≥1/40 of their q parent-good (the expectation is ≥2^23/1000). Since 2^23/2000>2048, select two of these child marker groups at distance ≥4. Take the lower half of the smaller-median group's parent-good q and the upper half of the other. Each lower q then has ≫log log W distinct large child denominators >W^δ_1 at greater parent-good q' by the filler multiplicity calculation. These are actual child primes sharing the same true full residual, not an independent sample.

For each of these q, and each of its chosen q', parent-good means that the same t supports a rich parent pair of marker groups at distance ≥4. Select a parent pivot from its lower half. The larger parent primes in that physical fibre supply ≫log log B distinct denominators >B^δ_0. Its root content is ≥B^σ_0. Crucially write the one actual common parent multiplier g=A(6(t+5x)+5). The chosen parent roots have p+2=g q wz, hence q is an actual immediate child of p in the prime genealogy, with q|R(p). The alternative parent fibres for different q' have full residuals exactly res_U(g) q'. Their nonterminal child collections differ by replacing the actual prime q with the actual q', all other common branches remaining identical. This gives the asserted physical two-generation persistence.

To count different parent roots, there are ≥W^(1−a_1−o(1)) good child parameters and, for each, ≥B^(1−η−a_0−o(1)) good parent t. From each such pair select one witnessed original parent pivot p. A fixed p can give only O_η(1) choices of the macro prime q|p+2. Given q the child parameter has at most polynomially many possibilities in log W: each of the fixed polynomially many child slopes fixes the affine parameter uniquely. Given the child parameter (and hence the parent x), q and p, each of the polynomially many parent slopes determines the parent t uniquely. Thus the total multiplicity of the selected p is B^{o(1)}, and their number is at least
```
W^(1−a_1−o(1)) B^(1−η−a_0−o(1))
    = B^(1−a_0−η a_1−o(1)).                                 (3)
```
This is the claimed lower count after choosing the slacks. The use of n−s makes the child's exponent η fixed; no assumption of simultaneous certified scales is made.

## 5. Finite terminal ceiling and what this persistence cannot show

Suppose U=S is finite, and count **all** actual prime roots p at scale B satisfying only E(p)≥B^σ_0 and that some q|R(p), W/2<q≤W, q≡23 mod30, has E(q)≥W^σ_1. Then
```
#{p} ≤ B^(1−σ_0−ησ_1+o(1)).                                (4)
```
Indeed the possible U-supported products D≥B^σ_0, D≤B+2 have reciprocal sum ≤B^(-σ_0+o(1)), since for fixed S there are only polynomially many in log B. Similarly there are ≤W^(1−σ_1+o(1)) actual child q, by the same integer-divisibility count q+2 multiple of E(q)≥W^σ_1. Their harmonic sum is ≤W^(−σ_1+o(1)). If q|R(p), q is coprime to E(p)=D. Thus Dq|p+2, and for Dq≤B+2 there are O(B/(Dq)) integer possibilities for p (rounding is absorbed). Summing these two reciprocal sums proves (4). This upper bound is on the broad physical content test, without any fibre or joint partner assumption.

Combining (3),(4), the cost  σ_0+ησ_1  is power-sharp under the finite-terminal hypothesis, even after imposing the much stronger macro two-generation fibre persistence above. The lower bound used only the 102 already verified colours, not finite U itself. More generally one can replace the finite reciprocal-sum bound by the convergent U-supported Dirichlet series for s>κ to obtain the corresponding ceiling 1−(1−κ)(σ_0+ησ_1). A genuine power surplus over (4) would exclude finite terminals, but the construction supplies no such surplus. The added mixed-modulus progression theorem only permits actual propagation across the macro nonterminal child; it does not create new upper primes. Repeating automatic descendants of a common R, or counting merely the two-generation sharp mass, cannot close the conjecture.

## 6. A marginal-to-genealogy law for arbitrary actual child populations

The mixed-modulus input also gives a direct extension of the full-E law in Round 12, without constructing the parent primes from chosen paired slopes. This is useful if a genuine new one-root distribution estimate becomes available at the child scale.

Take any actual prime q∈[W/2,W] congruent to 23 mod30 and good for §2. Thus q is not in U. For arbitrary U-supported smooth D≤B^σ, (D,e)=1, with σ+η<5/12, one has uniformly
```
#{p in P_B: E(p)=D, q|R(p)}
 = (1+o(1)) [li(B)−li(B/2)] / φ(30Dq)
       × prod_{u∈U}(1−λ_u(D)),                              (5)
```
where λ_u(D)=1/u if u|D and 1/(u−1) otherwise. This is an exact true-E and true-child incidence, not projection to the supplied palette. With the parent R12 presieve A consisting only of non-U primes (and 5²), one may add A|R(p), replacing the denominator φ(30Dq) by φ(6ADq), since the chosen q is macroscopic and hence q∤A for large B.

Indeed the proof of [Round 12 true-residual-fibre-transfer §1](../round-12/true-residual-fibre-transfer.md) applies as follows. Fixed inclusion-exclusion for u≤T in U uses the uniform mixed-modulus estimate (1) for smooth factor 30D times fixed factors (or 6AD times those factors) and macro q. For T<u≤B^γ choose γ>0 with σ+η+γ<1; Brun–Titchmarsh in the reduced class with extra modulus u gives relative error O(∑_{u∈U,u>T}1/u). For u>B^γ, write p+2=D q r u (or AD q r u), and use the upper sieve for the three actual prime forms u−2,u,D q r u−2 (or AD q r u−2). Their multiplier is >1, since q is already large, and the log of the exceptional product is O(L). Summing r harmonically gives O(B/(Dq) (log L)^C/L²), respectively with A in the denominator. This is o of the indicated first main scale. Convergence of the upper-prime reciprocal sum allows T→∞ as before. The formula is uniform off the single polylogarithmic-size bad q set, independently of the chosen child population.

For any actual set C of lower primes in [W/2,W], discard only these bad q and q=e. If |C|/L^ε0→∞, its harmonic mass is unchanged up to relative o(1) (one may choose ε0 in advance arbitrarily small). For any actual set of allowable D, (5) sums to a positive incidence law, proportional (uniformly) to
```
(B/L) · (sum_D D^−1 prod_{u∈U,u∤D}(1−1/(u−1)))
      · (sum_{q∈C_good} 1/(q−1)).
```
The omitted fixed factor 1/φ(30) and the interval length factor are those in (5); equivalently use (5) directly for the leading constant. Every selected incidence is a child in the genuine history tree of its own physical parent p, and one p supports at most O_η(1) such distinct macro q. Hence the incidence estimate is also a lower estimate for distinct parent roots up to that fixed factor. The child set may be defined by its exact true E(q), R(q), trace or fibre properties. These are not treated as independent predicates; the uniform progression law transfers their actual cardinality/harmonic mass.

With A|R included, for each good q the two-form upper bounds and Cauchy-energy argument of Round 12 apply to the *same* parent population with that fixed q. Replace X=B/(AY) in those arguments by B/(AqY), for D∈[Y,CY]. The single marginal is (5); the paired upper sieve is uniform because the common factor q changes the log of the exceptional product by O(L) only. In particular at the certified parent scales, use the fixed-S exponent box with small anchor coordinates from Round 12. A fixed positive fraction of its physical roots with this actual macro child q have ≥floor(sqrt(log L)) different large reduced denominators at genuine same-R greater parent partners, with exact true E(p) in the prescribed shell. The constants are independent of q in the good set. Summing over any sufficiently large actual child set C and dividing by O_η(1) is legitimate for this joint property. Unlike §4 this method need not use a shared base res_U(g) across *different* q; it is a direct marginal-to-marginal physical incidence bridge.

Thus a new positive distribution estimate on arbitrary actual child roots, if it exceeded the finite-palette law, would transfer quantitatively to their real parent histories without supposing independence of two generations. Presently the known fixed colours already saturate the finite power cost (4), and the new progression estimates do not prove a surplus in either generation.

## 7. Several coherent real macro children in one and the same parent

There is also a simultaneous-child version, distinct from the replacement of a single q between different parent residuals in §4. Fix k≥2 and choose s sufficiently large, still fixed, so σ_0+kη<1/20 (η=36^(−s)). Consider a single parent p required to have E(p)≥B^σ_0 and k **different physical prime children** q_1,...,q_k in [W/2,W], all nonterminal lower-sign primes, all E(q_i)≥W^σ_1, with the same exact full residual R(q_i), degree and cluster contacts at scale W. Thus they are actual siblings and also belong to one true cluster in their own right. We can realize this stronger requirement on at least
```
B^(1−σ_0−η(k−1+σ_1)−ε)                                   (6)
```
different actual parents at all sufficiently large scales, for every fixed ε>0. The parent can additionally have ≫log log B distinct large-denominator partners in its own full-R fibre, and the smallest child can have k−1 distinct large denominators to the other chosen children. These k children occur in every one of those same-R parents. This last inheritance is automatic *after* their joint physical occurrence is established.

For the analytic input, choose θ with σ+kη<θ<5/12. The bad q set in §2 can be defined once using primitive near-1 low-height zeros with f≤B^θ. The very same reasoning works for a modulus a·P where P=prod_{i=1}^k q_i and all q_i are good. Any inducing conductor involving at least one macro q_i would otherwise have excluded it; a conductor involving none divides the smooth factor a. The fixed-modulus density estimate therefore gives (1) with aq replaced by aP, uniformly for all these tuples. In (5) replace q by P, with product q_i|R(p); since all q_i are distinct and non-U, the inclusion-exclusion and large-extra-U-factor upper sieve are unchanged. This is a joint actual incidence law, not a product of independently selected parent events.

For example, if C is *any actual set of coherent k-tuples* of such child primes (possibly subject to extra true history tests), all components outside this polylogarithmic bad set, the physical parent incidence law for fixed D is proportional to
```
B/(D L) · prod_{u∈U,u∤D}(1−1/(u−1)) ·
       sum_{tuple∈C} prod_{i=1}^k 1/(q_i−1).
```
It retains the actual coherent set, not a Cartesian power of the marginal child set. Each parent can contain only O_η(1) different macro primes in this band, so it supports O_{η,k}(1) such unordered distinct tuples. With A|R included, the same fixed-tuple exact-E law supplies the Round 12 energy transfer to same-R parent partners on certified parent scales, with X=B/(A P Y), Y the parent exact-E shell.

To obtain (6) on **all** scales using the available fixed palette, use §3 on the child at W. At each of its ≥W^(1−a_1−o(1)) rich parameters select k actual child primes, the smallest in one of two rich marker groups at distance ≥4 and the other k−1 in the upper half of the other group with distinct large denominators from that smallest. All can avoid the bad q set, whose size is much smaller than the size of even one rich group. The denominator multiplicity estimate in §3 ensures arbitrarily many distinct choices for fixed k. There are ≥W^(1−a_1−o(1)) different tuples after discarding repetitions: one true child prime determines its parameter given its slope, and the number of slopes is polynomial in log W.

For each such tuple use the parent rich-marker construction in §3 with the common factor P in place of q, and bracket 6(t+5x)+1 if k is even, +5 if k is odd, to maintain p≡23 mod30. The modulus estimate just proved and the same paired upper sieve give ≥B^(1−kη−a_0−o(1)) parent parameters with rich groups and many distinct large-denominator partners. Fix a witnessed actual parent pivot in each. Every selected p has p+2=A P (6(t+5x)+e_k)wz, with e_k=1 or 5 according to parity, so **all the chosen q_i simultaneously divide its true R(p)**. They are not unrelated child samples. Multiplicity of this p across tuple/parameter incidences is polynomial in L, since p contains O_η(1) distinct macro child primes and only polynomially many parent slopes are possible; the parameter is then determined. Summing the incidences gives the exponent 1−a_0−η(k−1+a_1). Taking the positive fixed slacks small proves (6). If exact parent E on a fixed-S shell is desired instead, use the fixed-tuple exact law and R12 energy at the certified parent scales; the exponent is the same.

Under finite U the exponent in (6) is sharp already for the simpler content and child-coherence test. The smallest child belongs to the physical tail E(q_1)≥W^σ_1, which has cardinality ≤W^(1−σ_1+o(1)). Once its actual R(q_1) is fixed, each further child is R(q_1) times an S-supported product minus 2, leaving only polynomially many possibilities in log W. Thus the entire actual coherent tuple set has cardinality ≤W^(1−σ_1+o(1)), **not** the kth power of the one-root count. Summing the integer divisibility upper bound B/(D prod q_i), over D=E(p)≥B^σ_0 (coprime to the q_i), gives B^(1−σ_0−η(k−1+σ_1)+o(1)). This matches (6). The extra penalty η(k−1) is a genuine cost of coherence of simultaneous child branches under finite colours. The rich fibres, sibling co-occurrence and repeated identical lower subtrees can all saturate this cost using the existing 102 primes; no strict positive excess has been established.
