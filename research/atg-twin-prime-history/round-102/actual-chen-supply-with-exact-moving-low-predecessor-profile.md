# Genuine Chen primes with an exact moving low predecessor profile

We prove a new positive supply on a **truncated** version of the actual moving marked predecessor carrier. It retains the entire moving group profile, with exact selected multiplicities and odd group parity, and all the original ordinary bands below a cutoff that removes only the highest O(logloglog x) geometric band levels. The remaining large ordinary slots and the untracked factors are not imposed. This distinction is essential: the preceding full moving carrier still lacks the weighted true-prime polynomial-pin comparison of R99.

Here the prior weights are expanded only into subpower predecessor congruences, allowing classical Chen subtraction with a power-saving level on the remaining ordinary prime and ordinary triple-product AP sums. Thus the result is a genuine lower for actual primes p with p+2 prime or balanced P2, while keeping an exact, growing low factor profile of (p-1)/2. It is not a model prime or a conditional weighted Cher hypothesis. We use the allowed external Dirichlet GRH (the public Dedekind ERH specialization used by this project), classical linear-sieve inequalities, and the ordinary Chen combinatorial criterion. We give the requisite moving-weight remainder proof, in particular a power-saving ordinary triple-product AP lemma under GRH. There is no local Lean formalization and no true-twin lower asserted.

Primary Chen input for the scalar criterion and its constants: Paweł Lewulis, *Chen primes in arithmetic progressions*, arXiv:1601.02873v4, Lemma 1.5 and sections 4--6, https://arxiv.org/pdf/1601.02873. We do not assume the theorem itself uniform over the moving predecessor masks; the proof below establishes that weighted extension for subpower masks.

## 1. Exact truncated physical profile and the positive theorem

Put L=log x, H=log L, ell=floor(L^beta). Use the R92 ordinary geometric bands Q_j with their fixed even r0 ordered multiplicity, and its disjoint group bands P_g, whose prime logarithmic heights lie between L^a and L^d, with beta<a and beta+d<1. The number of bands/groups is O(H), and all their primes are >=L^20. Keep only the ordinary bands whose **maximum** prime logarithmic height is <=L/H^3; all moving groups are kept unchanged, as they lie strictly below that subpower cutoff for large x. The geometric ordinary band spacing in logarithmic height means only O(log H) upper levels are lost by this truncation. Nothing below requires that precise number; their log sizes are bounded as specified. Sit also in the original six-unit predecessor class by requiring p==11 mod12, so u=(p-1)/2 is a unit mod6.

Let B be the union of these retained ordinary and group prime bands, together with all primes 5<=r<L^20, the latter forbidden to divide u. The bands of the original carrier are disjoint; these small forbidden primes do not overlap them. For each retained ordinary band choose precisely r0 distinct primes. For each group choose precisely ell distinct primes, except that if the total group count would be even, choose ell+1 in one designated group. (There is at least one group for large x.) Thus the prescribed group count is odd. Let d be the product of all these distinct selected primes; denote the support of these possible d by D.

For a fixed d require the exact physical profile on the predecessor u:

    d|u;
    every prime dividing d has valuation exactly one in u;
    no prime in B\{prime divisors of d} divides u.

Primes of u outside B are unrestricted. This is not the original all-slot parity carrier: in particular the untracked largest ordinary bands and other untracked primes can occur arbitrarily, and the parity of their total number is not asserted. Its tracked low factor count, including the factor 2 of p-1, is even, but total Omega(2u) need not be even.

On a row of this exact tracked profile give weight lambda_d, the original marked weight evaluated on the prescribed group counts and squarefree retained ordinary slots. More explicitly for each group with count k_g in {ell,ell+1} its factor is

    q0^(k_g-ell) (k_g)_ell / V_g^ell,

where V_g is its prime reciprocal mass and q0 in (0,1) is the original fixed damping; squarefree ordinary retained slot coefficient is one. Different d cells are disjoint (their tracked prime products are distinct), so the weight is uniquely defined on u. We prove that the actual log-prime weighted sum on p in [x/2,x-2], p==11 mod12, with this tracked predecessor profile and

    p+2 has at most two prime occurrences, and all of them >=x^(1/8),

is at least

    c x/L * sum_{d in D} lambda_d P_d/phi(d),               (1)

for a fixed c>0 and all sufficiently large x. Here

    P_d= product_{r in B,r not|d}(1-1/(r-1))
                    product_{r|d}(1-1/r).

Moreover this harmonic factor is >=L^-C for a fixed C. Thus the total weight on actual such primes (without log p) is >=x L^-C' and they comprise x^(1-o(1)) distinct genuine roots. In particular, under finite true twin primes, all sufficiently large survivors have D(p)=p+2 equal to a product of two genuine primes, with both polynomial heights. Without that hypothesis some can be true twins; we make no assertion of a composite-only lower when a true twin lower could already supply the union.

The subpower margins are uniform:

    log d = O(ell H L^d + r0 H * L/H^3) = o(L),
    #D=x^o(1),    max lambda_d = exp(O(ell log(ell+1) H))=x^o(1).

Every prime of B has logarithmic height <=L/H^3 for large x, and sum_{r in B}1/r=O(H). To verify the harmonic factor, the R92 exact ordered-group harmonic calculation gives sum over the ell-distinct selection of its group factor times reciprocal prime product =1+o(1), uniformly after all groups are multiplied, by the collision bound ell^2 exp(-L^a) per group. For the designated ell+1 group the corresponding sum is (q0 V_g)(1+o(1)), bounded below by a positive constant. The retained ordinary slots have their same reciprocal distinct-tuple mass V_j^r0/r0! times the negligible collision correction from R92. Their product is at least a fixed inverse log power: use the original ordinary harmonic lower and the bounded harmonic masses of the omitted geometric levels. Thus sum_D lambda_d/d>=L^-C. Since d is squarefree with all primes >=L^20, replacing 1/d by 1/phi(d) cannot hurt the lower. Finally P_d>=exp(-O(sum_{r in B}1/r))>=L^-C uniformly. This proves the lower for the harmonic factor. The log-prime-to-prime conversion divides by a scale comparable to L, and each actual root has the unique prescribed d, with weight at most x^o. This proves the asserted distinct count once (1) is established.

## 2. A power-saving ordinary triple-product AP lemma under GRH

The weighted Chen proof will select the actual triple function

    b(n)=1_{x/2+2<=n<=x} sum_{x^(1/8)<=q1<=x^(1/3)<q2<=q3,
                             q1,q2,q3 prime} 1_{n=q1 q2 q3}.

It is an ordinary unweighted triple-prime product function, not weighted by a true shifted prime indicator. The following power-saving remainder suffices for subpower-moving predecessor pins: for every fixed theta<1/2 there is eta>0 under Dirichlet GRH such that

    sum_{M<=x^theta} max_{(bclass,M)=1}
       |sum_{n==bclass(M)} b(n) -
                   (1/phi(M)) sum_{(n,M)=1}b(n)| << x^(1-eta).    (2)

We provide the proof to make the precision and its applicability to nonsquarefree pin products explicit. Decompose into ordinary dyads in the middle prime r=q2 and m=q1 q3. Both heights are polynomial, R,M0>=x^c and RM0~x; in particular r>x^(1/3) and r<=sqrt(x/x^(1/8)). The representation of m by q1,q3 is unique, since exactly the former is <=x^(1/3). For each modulus expand into primitive conductor f and complementary h with M=f h; coprimality of f,h is not required. An induced character equals the primitive value with the additional mask (n,h)=1, and phi(M)>=phi(f)phi(h). Thus the total sum is bounded by a harmonic sum over h and primitive character sums weighted by 1/phi(f).

For conductors f>=x^nu with a fixed sufficiently small nu>0, use the multiplicative large sieve on a conductor dyad F. The domain restrictions on r,m can be separated without any conductor-dependent frequency loss. In detail, the comparison q2<=q3 is 1_{(q3+1/2)/r>1}; slab membership is a difference of two ratios of rm against half-integer boundaries (choose integer slab endpoints first). All these ratios have distance >=c/x from 1 at an integer decision boundary. Truncated Perron integrals on a line sigma=1/L and height x^C, with C a sufficiently large fixed constant, represent these tests as a bounded product of separated factors in m and r, with total L1 coefficient O(L^C') and pointwise error O(x^-B) for any separately desired fixed B by the truncation choice. The twisted powers have bounded absolute value since all variables are polynomial height and sigma=1/L. In the q3 ratio the q3 value is a function of m, by uniqueness. Alternatively integer endpoint shifts enforce the equality q2=q3 in the exact same decision. The error summed over all integer candidates and moduli is negligible after choosing B large. This use of large heights of the Mellin factors is only in the **large sieve**, whose bound depends on coefficient absolute values, not its frequencies.

For each separated term fix h and put its coprimality masks in the two coefficients. The primitive multiplicative large sieve and Cauchy give

    sum_{f~F} 1/phi(f) sum_{chi mod f primitive}
           |sum_{r~R} alpha_r chi(r)| |sum_{m~M0} beta_m chi(m)|
      << x^o (x/F + x/sqrt R + x/sqrt M0 + F sqrt x).

Here each coefficient is bounded by a fixed divisor power (indeed bounded for the unique factor assignment), its l2 norm squared is O(R x^o) or O(M0 x^o), and f/phi(f) weights are those of the standard primitive large sieve. The displayed bound follows by multiplying the two square-root large-sieve bounds and dividing by F. Since F>=x^nu, F<=x^theta<sqrt x, and both heights are polynomial, this has a fixed power saving. Summing the O(L)^C separation/dyad costs and the (sum 1/phi(h) << L^C) primitive-induction cost still leaves a fixed power margin.

For f<x^nu, keep m fixed and do **not** use large-frequency separation. Its actual allowable prime r is a single interval after the slab and r<=q3 restrictions (intersect the r dyad), with the elementary (r,h) mask. Dirichlet GRH gives a nonprincipal prime-character bound O(sqrt R L^C) uniformly in f<=x^nu by explicit formula and partial summation, on any such interval. The mask excludes at most O(1) prime r since r is polynomial high and h<=x^theta. Sum the actual m (each representation unique); the result per character is O(x/sqrt R L^C), and R>=x^(1/3)/O(1). The total low-conductor weighted number of characters is O(x^nu), since for each f the count divided by phi(f) is <=1. Choose nu small relative to the height margin, e.g. nu<1/12. The remaining h and dyad sums are logarithmic, again a power saving. This proves (2).

Likewise for the log-prime count in [x/2,x-2], GRH gives O(x^1/2 L^C) error from its reduced-class main for each modulus <=x^theta; summing over these moduli yields a power saving. Removing prime powers in each error costs at most the same O(x^1/2 L^C). Thus both the ordinary genuine prime and ordinary triple-product AP remainders tolerate multiplication by x^o and still give a power-small total. We shall use exactly this fact, not an ordinary logarithmic BV bound divided by an individual moving weight.

## 3. Extra tracked prime masks and their exact local main

Given d, require the actual p prime with p==11 mod12 and p==1 mod d. The disallowed extra events are, for r in B\d, p==1 mod r; for r|d, v_r(p-1)>=2, i.e. p==1 mod r^2. For a set J of distinct such events let e_J=prod_{r in J}r. Together with the d pin they impose p==1 mod d e_J, also for r|d since the exponent then increases to two. Their exact exclusion mask M_d(p) is the indicator of zero such events. Use consecutive Bonferroni polynomials of degree K,K+1 to upper and lower bracket it, where K is an adjacent pair of fixed large multiples of H. Thus every extra-mask modulus e_J has log height at most (K+1)L/H^3=o(L), and there are x^o candidate products. The exact absolute approximation error is bounded by a positive sum over subsets of K+1 events (with the appropriate adjacent chosen degrees).

In the reduced-class main conditional on the d pin, the density of an extra event at r is

    u_d(r)=1/(r-1) if r not|d, and 1/r if r|d.

Its total over B is O(H), and its complete avoidance product is precisely P_d. For any subset of eligible events the factorial tail bound gives sum_{|J|=K+1} prod_{r in J} u_d(r) <= (C H)^(K+1)/(K+1)!. By choosing the large constant in K first, this is <=L^-A for any desired fixed A, uniformly even if some event primes are forbidden by a separate sieve residue. As P_d>=L^-C, the relative Bonferroni error may be taken arbitrarily-log-small.

We use also the z-roughness sieve on N=p+2. Let k be a squarefree divisor index in its lower or upper sieve. If (k,d)>1 the N pin is impossible (all these primes exceed 3). Otherwise simultaneous extra conditions and N pins require (e_J,k)=1 because the two p residues 1 and -2 are different modulo every prime>3. At primes 2,3 the N pin is already impossible in the base p==11 mod12. CRT for the reduced class modulo 12 d e_J k gives main proportional to

    (1/phi(d)) prod_{r in J} u_d(r) * 1/phi(k),

when k is coprime to 6d e_J. Thus after the extra-mask Bonferroni sum, the N pin main is multiplied by

    product_{r in B,r not|k}(1-u_d(r))
             = P_d product_{r|k,r in B}(1-u_d(r))^-1.

In other words the **conditional actual-model main** for the N sieve, after the exact tracked mask has been paid, is multiplicative with densities

    g_d(r) = 0                       for r|6d,
    g_d(r) = 1/(r-2)                for r in B, r not|d, r>=5,
    g_d(r) = 1/(r-1)                otherwise r>=5.          (3)

This is a CRT main for the positively weighted actual-count proof; it does not presume independence of the high prime events themselves. The extra mask polynomial approximation error can be evaluated separately using the positive next-degree term multiplied by the absolute N-sieve coefficients (<=1 for the conventional linear-sieve weights). Its main is at most P_d L^-A for each k, times the usual bounded local correction; summing 1/phi(k) contributes only a fixed log power. Choose A larger than every such power and the fixed exponent lower bound for P_d. The AP remainders in this error sum are power-small by section 2, as detailed next. This makes it legitimate to use a signed lower N-sieve polynomial under the exact tracked mask, not multiply two signed lower polynomials as a pointwise inequality.

Indeed every combined divisor in these sums has the form 12 d e_J k, with d,e_J=x^o and k below the chosen fixed-power level. For A2 below k can also include its one specified prime q, still within that level. The total modulus is <=x^(1/2-delta) for a fixed delta>0 by the chosen strict margin. The multiplicity of its representation by d,e_J,k and the specified one extra prime, and its weight lambda_d, are x^o: one may use the crude x^o counts of possible d,e_J, the usual divisor bound for a specified prime, and max lambda_d=x^o. Consequently the sum of the ordinary prime AP errors, or (2)'s triple-product AP errors in the switched proof, remains power-small. These errors are all negligible even relative to x/L times the total harmonic factor in (1).

For subsequent constants notice that all B primes are subpower and hence below z=x^(1/8). Define the common local constant

    K_B = product_{r in B} [(1-1/(r-2))/(1-1/(r-1))].

It is bounded above and below by positive constants, since each logarithmic correction is O(1/r^2) for r>=5. Selected d primes are all >=L^20, so removing their conditional densities in (3) changes this product by 1+o(1) uniformly: sum_{r|d}1/r=o(1) from the log d bound and minimum r. Therefore for any of our fixed positive-power cutoffs w>=z, Mertens yields, uniformly in d,

    V_d(w)=prod_{r<w}(1-g_d(r))
            = (1+o(1)) K_B * (4 Pi_2 exp(-gamma_E))/log w. (4)

Here Pi_2=prod_{r>2}(1-1/(r-1)^2) is the ordinary twin singular product and the constant 4 instead of 2 reflects removal of both r=2 and r=3 by the base congruence. The extra tracked small-prime ban can be non-negligible in K_B, but the exact same factor occurs in every Chen term. The g_d functions satisfy the usual uniform dimension-one product bound: the density differs from 1/(r-1) only by O(1/r^2) or is zero. For any prescribed fixed small epsilon in that bound, a sufficiently large fixed starting prime absorbs the summable correction, and omitting primes dividing d only reduces the product. Standard Jurkat--Richert sifted weights and their f,F estimates therefore apply uniformly.

## 4. Weighted Chen subtraction on this exact moving profile

Write X_0=x/2 for the main log-prime mass of the interval [x/2,x-2]. Let

    H_mark=sum_{d in D} lambda_d P_d/phi(d),
    Z= (X_0/4L) H_mark K_B * 4 Pi_2 exp(-gamma_E).

We have Z asy x H_mark/L. All four Chen quantities below include the actual log-prime root weight, the p==11 mod12 restriction, the actual d pin, its exact mask M_d(p), and lambda_d, summed over d. Define the first two as A1 (p+2 z-rough) and A2 (sum of the same rows with a specified prime q|p+2, z<=q<=x^(1/3)); define A3 as the actual p prime rows with p+2=q1 q2 q3 as in B(n) of section 2, and A4 as the corresponding z-rough square count for q²|p+2, z<=q<=x^(1/3).

Take sieve level D_0=x^(1/2-2delta), z=x^(1/8), with a sufficiently small fixed delta>0. The combined d,e moduli are subpower so the actual total is <x^(1/2-delta) for large x. Use lower linear-sieve weights for A1, upper ones at level D_0/q for each A2 pin. The exact tracked-mask main and its approximation from section 3, followed by the ordinary scalar f,F estimates, give

    A1 >= [8 f(4)-small] Z,
    A2 <= [8 J2+small] Z,
    J2 = integral_{1/8}^{1/3} F(4-8t) dt/t
       = (exp(gamma_E)/2) log6.

Here the "small" terms can be made as small as desired by choosing delta and the fixed sieve-accuracy constant small before x; the AP and Bonferroni errors are o(Z). Factors of q dividing d or B cannot occur in A2's q range because q>=z and B is subpower. The q pin density is therefore exactly 1/(q-1) in the main, and the usual prime reciprocal Riemann sum gives J2. The lower main has f(4)=(exp(gamma_E)/2)log3.

For A3 **switch the actual ordinary triple products before testing p primality**. Each counted value n=p+2 has b(n)=1 by its ordered triple pattern; the genuine root conditions guarantee n==1 mod12 and n-2 prime. Replace the latter prime indicator by the nonnegative ordinary upper sieve at w=x^(1/2-3delta) (less than all the actual p~x) and level D_0, whose s=log D_0/log w>1 tends to one for delta->0. Bound the log p weight by L. The new root congruences are n==3 mod d e_J and n==2 mod k for the P rough sieve divisor k, with n==1 mod12; all are reduced and pairwise CRT-compatible exactly when the moduli do not share a contradictory prime. Here every triple prime factor of n is >=z, whereas all tracked primes are below z. The AP main from (2) is thus B_total/phi(12 d e_J k), with the usual principal correction for (n,k)>1.

That principal correction is negligible even on the moving weight: for every n with three factors >=z, sum_{squarefree k<=D_0,(k,n)>1}1/phi(k)<< L/z, by choosing one of its three factors first. Sum the positive absolute extra-mask density weights over e_J, bounded by prod_{r in B}(1+u_d(r))<=L^C, and the selected d weights harmonically. The resulting principal error is B_total x^-1/8 L^C sum lambda_d/phi(d)=o(Z/L); it stays negligible after multiplying by L. No tracked prime divides n, so those are the only unit corrections. All genuine triple AP errors are paid by (2) with the subpower multiplicity margin of section 3.

In this switched calculation the extra lack-of-p-1 factors is n!=3 mod r and the shifted prime candidate zero is n==2 mod r. They are distinct reduced classes for every r>=5, so exactly the same conditional density (3) and tracked product P_d occur. Apply the model upper sieve F(s) near F(1)=2 exp(gamma_E) and the product (4) with w. The ordinary triple count is at most

    B_total <= (I+o(1)) x/(2L),
    I= integral_{1/8<=t<=1/3<s<1-t-s} dt ds/[t s(1-t-s)]
                                                          <=0.364,

the prime-product volume evaluated in Lewulis section 6 (both q2<=q3 and the single low factor condition are exactly this range). Therefore

    A3 <= [4 exp(gamma_E) I+small] Z.

Unlike the full moving carrier's unresolved weighted switched inequality, here B(n) is an ordinary triple-product function and **every retained moving weight has been expanded into subpower AP masks**; the power-saving theorem (2) precisely pays their actual remainder. This is why the ordinary switched constant is valid in this proof without asserting it for the original polynomial-slot carrier.

The square term A4 is power-small by raw integer multiples: q>=z, sum_{q<=x^(1/3)}(x/q^2+1)<<x^(7/8)+x^(1/3), up to log powers; every p has at most x^o summed d-weight even before the exact mask (number of candidate d and their max lambda are subpower), and log p<=L. Thus A4=o(Z).

Finally the elementary Chen combinatorial inequality on each z-rough N=p+2<=x gives the weighted at-most-two-factor lower A1-A2/2-A3/2-A4, with the same distinct-small-factor, repeated-square, and unique triple cases checked in R99. Our measure is nonnegative and its exact p-1 mask is retained in all terms. The limiting margin, expressed in Z, is

    8 f(4)-4 J2-2 exp(gamma_E) I
           = 2 exp(gamma_E) [log(3/2)-I] >0.

Choose the preceding fixed errors smaller than this margin. The resulting lower is >>Z, precisely (1). This completes the actual moving marked predecessor Chen supply.

## 5. What this changes and what it does not

The omitted largest ordinary slots are not a formal minor perturbation of the original carrier: they carry a polynomial fraction of the log height, and their unrestricted prime multiplicity contributes to the unknown full predecessor parity. However the true roots above exactly realize a polynomial-growing group mark count with odd group parity, together with the retained even ordinary slot multiplicities, no small prime factors of u, squarefreeness on all tracked primes, and a balanced Chen alternative at the neighboring N. All these properties concern the same actual primes; no signed prime test was inferred from a modeled residue population. Only the external GRH and ordinary scalar sieve inputs were needed.

Thus a real positive Chen-like source with substantial exact predecessor structure is available if the highest polynomial slots are removed from the mask. To carry it back to the **full** moving carrier would require controlling that remaining untracked polynomial-size factor product or prime-slot profile, and its parity, on this actual Chen-conditioned population. The present proof precisely uses every prescribed congruence being subpower, so reintroducing polynomial slots would destroy the stated level/multiplicity budget. Nor does a weighted Chen lower itself distinguish the true neighboring prime from its balanced composite alternative. These are independent remaining steps. In particular nothing here forces any endpoint outside a fixed finite genuine terminal palette. Neither the twin-prime nor ordinary Collatz conjecture is claimed.
