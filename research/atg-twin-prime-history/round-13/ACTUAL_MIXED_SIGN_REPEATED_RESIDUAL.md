# Actual opposite-sign branches with a common nonterminal residual, at one prime root

2026-12-28. This is a quantitative, genuinely multibranch **counter-supply**, not a twin-prime lower bound. It distinguishes exact shared history and signed occupation on one actual tree from upper-terminal content on that same tree. In particular it does not use lower bounds for a specified twin pair or for simultaneous fixed linear forms.

Use the actual R03 history, with sign e(v)∈{−1,+1}, eligible integer D(v)=v−2e(v), leaf degree d, envelope M, normalized polynomial G and additive statistic T_7. Write U={u≥7:u,u−2 are primes}. For any nonterminal prime v, of either sign, let

    C(v)=gcd(D(v),M(v))=∏_(u∈U)u^{v_u(D(v))}.

This is the same exact upper-content identity as round11/one-root-content.md, with the eligible neighbor for either sign; it follows because M(v)=M(D(v)), M(u)=u for upper terminals, and every prime factor of every M is in U. Write C(v) for clarity rather than reusing D for two different objects.

Fix a finite S⊂U, an exponent σ≥0, and β>0 with σ+2β<5/12. Let B→∞, L=log B, H=log L, Y=B^β, and let a range over S-supported products a≤B^σ, including a=1. Fix J=4 (or any larger fixed integer, with at least two indices of each sign). Choose either

    Z=exp(√L),

or a fixed power Z=B^α with α>0 so small that Jα/β<5/12. Set the prescribed signs ε_j so that both signs occur, and take all r_j in (Z/2,Z].

**Theorem.** Uniformly in the indicated a, there are at least

    ≫ B/(a Z^J L³ (log Z)^J) · (log Z/L)^J              (1)

DISTINCT true primes p∈(B/2,B], p≡23 mod30, with the following properties. (In the subpower case this is ≥(B/a) exp(−O_J(√L)); in the power case it is ≥B^(1−Jα−o(1))/a.)

* C(p)=a exactly, using the full actual U, not its projection to S.
* The actual children of p include distinct primes q_- and q_+ in (Y/2,Y], respectively 23 and 7 mod30. Both are nonterminal; C(q_-)=C(q_+)=1 exactly.
* There are J distinct actual nonterminal primes r_j∈(Z/2,Z], with their prescribed signs (23 mod30 for sign −, 7 mod30 for sign +), C(r_j)=1, which are each actual children of BOTH q_- and q_+. Thus there are two physical occurrences of every r_j, below different opposite-sign siblings of this SAME p. The complete recursive subhistories of the two occurrences of a given r_j are exactly equal.

Let R=∏_j r_j and b_±=D(q_±)/R. Both b_± contain 5. The exact common normalized polynomial of the repeated residual is G_R=∏_j G_(r_j), with

    gcd(R,M(R))=1,
    G_(q_±)(t)=G_R(t) G_(b_±)(t) + 2 e(q_±) t^{d(q_±)}/M(q_±).      (2)

Since d(r_j)≥2 for the nonterminal r_j, d(q_±)≥2J+1>7. Hence the same two opposite-sign, true-prime branches have exactly the two equal absolute residual occupation increments

    T_7(q_−)−T_7(b_−) = T_7(R) = T_7(q_+)−T_7(b_+).     (3)

No estimation or subtraction of nearby, different histories is used in (2) or (3). The two root closures have opposite exact signs. Furthermore d(p)>7 and T_7(p) contains twice T_7(R) by complete additivity on its actual children: if p+2=a q_-q_+ c, then T_7(p)=2T_7(R)+T_7(b_-)+T_7(b_+)+T_7(c), since T_7(a)=0. When U is finite, the r_j may additionally all be required to satisfy T_7(r_j)≫log Z, by removing the power-exceptional set of the genuine R03 signed transfer; the count (1) persists. In the power case the shared increment is then itself ≫_U L.

In particular a=1 already gives the counter-supply at zero upper content. For any fixed a including ones near the allowed cap, no upper colour outside S occurs in D(p), D(q_-), D(q_+) or D(r_j) at the specified exact levels, despite the full shared multibranch history and both signs on the same prime root. We do not assert absence of deeper unknown upper terminals without the finite-U=S hypothesis.

## 1. A common individual progression input with many variable prime factors

The following elementary extension of the already audited R11 one-missing §7 individual AP argument will be used twice. Use an auxiliary large X, l=log X, h=log l, a fixed modulus-height margin 0<γ<5/12, and a fixed finite allowed set of small prime factors. Let W tend to infinity (W≫every fixed power of l in the applications). Consider distinct prime labels r_i in (W/2,W] (the number of labels is fixed), and moduli

    m=A∏_i r_i≤X^γ,

where A is supported on that fixed finite set (possibly with large exponents). There exists a set of O(l^C) bad prime labels in (W/2,W] such that, when every r_i avoids it and the fixed set, all these moduli satisfy the uniform relative PNT on [X/2,X]:

    π(I;m,c)=li(I)/φ(m)+O(X/(φ(m) l^{1+c_0}))             (4)

for every reduced class and every interval I there. Constants c_0>0 and C are fixed given the exponent margins and the fixed set. The bad set may depend on X and the band. This statement is only for the admitted modulus family, not a general individual PNT at height X^γ.

Here are the precise density inputs, as in `round-08/progressions.md`: Klurman–Mangerel–Teräväinen, [arXiv:1909.12280, Lemma 7.3](https://arxiv.org/pdf/1909.12280), bounds the sum over primitive conductors f≤Q of zeros with β_0≥b and |Im ρ|≤T by O_ε((Q²T)^((12/5+ε)(1−b))). Thorner–Zaman, [arXiv:2108.10878v2, Theorem 2.1](https://arxiv.org/pdf/2108.10878v2), gives O_ε((mT)^((12/5+ε)(1−b))) for the sum over characters of one modulus m. Choose fixed ν,ε>0 with (γ+ν)(12/5+ε)<1 and γ+ν<1/2, and T=X^ν.

Use the global primitive-family density bound ONLY to exclude all prime labels r in the band that divide a primitive conductor f≤X^γ possessing a zero in the thin strip

    β_0≥1−D_1 h/l,       |Im ρ|≤T.

Here D_1 is a fixed sufficiently large constant. The global number of such zeros is O(l^C), since the width h/l cancels the logarithm of the polynomial-size conductor range. Each conductor f has at most O(l/log(W/2))≤O(l) prime factors in the band (eventually W>4); hence the total number of bad labels is still polylogarithmic. We have made no global weighted-error assertion requiring 2γ(12/5)<1.

For a good modulus m, separate the primitive ancestors of its characters according to whether their conductor contains any r_i. In the positive high part, induction preserves nontrivial zeros in the open strip, and all such zeros avoid the removed strip. The FIXED-modulus density bound at m gives, upon grouping 1−Re ρ in bins of width 1/l, an absolute weighted zero sum ≤O(l^{-D_1(1−ξ)}) for Re ρ≥1/2, where ξ<1 is any fixed upper bound for (log(mT)/l)(12/5+ε). This is the geometric series starting at D_1 h−1; choose D_1 to obtain a fixed log saving. Lower zeros cost O(mT l X^-1/2), negligible by the margin. The low primitive ancestors have conductor f|A. The small-smooth-modulus part of R08's explicit proof of (1) already bounds the absolute weighted zero sum over these f|A by O(l^-c): the fixed set eventually avoids the single excluded prime, the low-height strip gives its first bin ≫h, and high heights contribute their denominator gain. This is the zero SUM proof in R08, not an inference of an absolute zero bound from a signed character cancellation. The high and low ancestor sets are disjoint, so no character zero is counted twice. Use R08 §3's smooth endpoint explicit formula with height T and transition X^-ν/2; rounding, prime powers, and primitive induction costs are negligible after normalization by X/φ(m) because log m/l≤γ<1/2. Partial summation proves (4).

The same proof permits the fixed set to include any once-chosen finite additional sieve list. It is enough to choose that list before the bad prime labels; no varying list of large extra primes is required below.

## 2. An exact full upper-content lower bound in these progressions

We record the tail step explicitly to ensure that no finite-palette assumption is being used accidentally. At scale X, let K=a K'≤X^γ_0, γ_0<5/12 with strict margin below γ, where a is supported on the fixed S and K' is a product of actual nonterminal primes from the good variable band(s), coprime to 30 and containing no U primes. K=1 is also allowed. Use the reduced class

    p≡23 (mod 30),  p≡−2 (mod K),    for sign −,
    p≡7  (mod 30),  p≡+2 (mod K),    for sign +.

The correct eligible D(p)=p−2e(p) is divisible by K and by 5. Thus the prime is nonterminal for large X, regardless of U. We seek C(p)=a (in particular full C(p)=1 if a=1), equivalently no U prime divides D(p)/a. This last equivalence uses that K' has no U factor, so testing an extra u is precisely divisibility by K u, even if u|a.

Fix a large constant T_0. For each u∈U≤T_0, exclude the extra u by inclusion-exclusion, using (4) for moduli 30 K t where t divides ∏_(u∈U,u≤T_0)u. Enlarge the fixed small-factor set in §1 to include this list. As the variable labels tend to infinity they are outside it. The main term is

    li((X/2,X])/φ(30 K) · ∏_(u∈U,u≤T_0)(1−λ_u(a)),
    λ_u(a)=1/u if u|a, and 1/(u−1) otherwise.             (5)

This follows from the totient ratio after multiplying by the extra prime power; all classes are reduced by the ±2 residue and the chosen mod30. The product is bounded below by the positive constant ∏_(u∈U)(1−1/(u−1)), since Brun's upper twin sieve ∑_(u∈U)1/u<∞. The fixed finite sum of errors in (4) is negligible relatively, uniformly in K and a.

For omitted u>T_0, first suppose u≤X^ξ with fixed ξ=(1−γ_0)/2, or a slightly smaller positive ξ if needed. Then log(X/(30Ku))≫l. In the joint class modulo 30Ku, Brun–Titchmarsh gives an upper count O(X/(l φ(30Ku))), and thus a relative loss O(1/u) against X/(l φ(30K)). Summed over u∈U above T_0 this can be made as small as desired by taking T_0 large, uniformly in the scale. This selection does not require a catalogue of all U; it is a mathematical existence/counting proof.

For u>X^ξ, eventually u is outside the fixed S and u∤K. Write D(p)=K c u, so 5|c, c≤(X+2)/(K X^ξ). Now u,u−2 and K c u+2e(p) are three genuine primes. The coefficient C_1=Kc≥5, so all three distinct linear forms have distinct generic roots outside prime divisors of 6 C_1(C_1+e(p)). The usual three-form Selberg upper sieve (R09 §3, and R11 one-root-content's large-u tail) at variable scale X/C_1≫X^ξ gives at most

    O_ξ( X/(K c l³) · F(C_1)F(C_1+e(p)) ),

where F(t)=∏_(ell|t)(1+C_2/ell), with fixed C_2. Since |C_1(C_1+e(p))|≤O(X²), the factor is O(h^C): use reciprocals of prime divisors ell≤l and the elementary count of larger prime divisors. Sum c harmonically up to X; the aggregate is O(X h^C/(K l²)), negligible against X/(l φ(30K)). This also treats the plus sign: the exceptional factor is C_1+1 rather than C_1−1, and the chosen 5 divisor prevents a repeated-form case. No three-prime lower bound was invoked.

Take T_0 first large enough that the middle-tail upper error is below half the uniform lower constant in (5); then take X sufficiently large. We obtain, for both signs and all these good moduli,

    #{p in the class:C(p)=a} ≫ X/(K log X).                (6)

For K=1, the same proof uses only the fixed-conductor PNT for (5), with no variable labels. In particular each sign has ≫ X/log X primes in its indicated mod30 class with exact immediate content 1. For the two uses of the variable-band input, fix a common large T_0 from the two exponent margins and their absolute sieve constants before choosing any bad sets. We need only a positive lower bound, not a limit uniform in growing sieve lists.

## 3. Bottom and middle levels, both signs and all true histories

Use (6) at X=Z, K=1, to obtain ≫Z/log Z actual nonterminal primes of each sign in (Z/2,Z], with C(r)=1. If U is finite, the R03 seven-trace/signed-transfer bound shows that all but O(Z^{1−η_U}) primes in the band satisfy T_7(r)≥c_U log Z; remove those exceptions if desired. Both lower bounds survive. The choice of r labels is then made from this real bottom population.

At the middle scale X=Y, the modulus has K=R=∏_(j≤J)r_j. In the subpower case log R/log Y=o(1); in the power case log R/log Y≤Jα/β<5/12. Choose fixed γ_0,γ with these limits strictly below γ_0<γ<5/12. Apply §1 with variable band W=Z and fixed small factors 2,3,5 and the once-chosen finite U sieve list. The bad set contains only O((log Y)^C) prime labels, negligible versus Z/log Z in either choice of Z. Remove them from both bottom sign populations. There remain ≫(Z/log Z)^J ordered prescribed-sign distinct choices of r_j. Repetitions are excluded by choosing distinct labels even within each prescribed sign, and J is fixed.

For each such list R, use (6) twice at X=Y, K=R, a=1 to select the actual q_- and q_+ in their two disjoint mod30 classes. Their counts are each ≫ Y/(R log Y)≫Y/(Z^J L), uniformly in the bottom list. Both are nonterminal and have immediate content exactly 1. Their eligible integers are divisible by R and 5, so every r_j really occurs among both sets of actual children. The choices of q_- and q_+ are independent parameters at this stage; we are NOT claiming primality of two specified affine forms at the same parameter. The next level puts any counted pair on a single actual prime p.

## 4. Actual root p, exact full content a, and distinct-root count

At X=B use §1 for the variable band W=Y, with the two variable primes q_-,q_+ and fixed allowed factors including S, 2,3,5, and the fixed U sieve list. Choose σ+2β<γ_0<γ<5/12. The moduli for this use have K=a q_-q_+ and the fixed sieve multiples still satisfy the margin. This gives a polylogarithmic excluded set of q labels, simultaneously for all the indicated a and all q-pairs. Remove them from each middle sign set above. Since Y/(Z^J L) is a positive power of B or larger, this removal is negligible even for each fixed bottom list.

For each remaining q-pair and each indicated a, (6) with sign − at scale B gives ≫B/(a q_-q_+ L)≫B/(a Y² L) true roots p≡23 mod30 with p+2 divisible by a q_-q_+, and C(p)=a exactly. The middle q's cannot be upper terminal, as already established. Put c=(p+2)/(a q_-q_+). Then c contains 5, and the complete prime factor list of p+2 contains both q's. No independent model of the root history is involved.

For one fixed a, count incidences of (p,q_-,q_+,(r_j)_{j≤J}). The bottom population bound, the two middle bounds, and the root bound give

    ≫ (Z/log Z)^J · (Y/(Z^J L))² · B/(a Y² L)
     = B/(a Z^J L³ (log Z)^J).

For a fixed physical p there are O_β(1) choices for each distinct q≥Y/2 dividing p+2, by the product-size bound. Once q_- and q_+ are fixed, each r_j≥Z/2 divides the same actual eligible integer q_-+2≤Y+2, so the number of possibilities for the full ordered list is O_J((L/log Z)^J), regardless of repetition elsewhere in the tree. Divide by this multiplicity bound to obtain (1). We have counted distinct p, not just histories, and the exponent losses are exactly the scale of the large shared proper descendants. This is compatible with the earlier unconditional high-repeat rarity estimates; no positive density of polynomial-height repeated labels is alleged.

## 5. Exact signed comparison and what this counter-supply rules out

For every prime p just constructed, the tree is the actual one with all factors included; no pruning rule selects a preferred factor while omitting the others. Both q branches contribute the prescribed r_j subtrees. All these r_j are nonterminal, so none lies in U and gcd(R,M(R))=1. The identity (2) is simply the true closure recurrence from R03 after factoring D(q_±)=R b_±. Since there are at least two leaves below every r_j and at least one below b_± (which contains 5), the closure terms have degree >7. The R03 low-trace expansion hence proves the exact equalities (3), and the analogous additivity at p. If finite U is assumed, the optional T_7(r_j) lower bounds in §3 make this an equal, **positive** shared occupation signal, not a cancellation of two zero values. All equality statements are about the actual quantities, not approximate rounded traces.

In particular the following inference is invalid: a large co-occurrence of true prime branches of both signs, sharing an exact large residual polynomial/trace contribution in the same physical prime history, forces extra upper content at that root or its measured immediate branch levels. Even when all these observations occur simultaneously on the nearly full counting-exponent population of (1), those exact contents can be exactly a,1,1,1,..., with a=1 permitted, and the shared residual itself contains no upper prime. Under the finite-all-colour assumption U=S every terminal across the entire history is already in S. This construction does not manufacture an unknown upper colour as a hypothesis. It holds unconditionally, and therefore is compatible with that finite assumption if it were true.

This is a bounded-scope diagnostic: it does not rule out a genuinely new inequality using additional information at other places, a different statistic tying *distinct* residual subtrees rather than repeating the same true label, or an actual two-sided prime lower bound on a fixed gap. The positive residual-content surplus sought in the main project is not proved here. Ordinary individual prime distribution has been used to produce a real multivariable false population, not to assert a lower bound for the actual missing twin-pair event.
