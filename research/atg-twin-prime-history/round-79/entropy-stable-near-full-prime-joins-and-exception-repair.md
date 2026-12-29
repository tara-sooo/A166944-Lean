# R79: entropy-stable near-full joins on actual prime tuples, with a genuine exception repair

This is a paper-level supplement to R78 lead Sections 3b,c, using the same external Hughes theorem and its GRH-conditioned residue extension, R74's raw absolute moment estimate, and the actual R55/R67 observables. It does not assume a finite terminal palette. It gives a simultaneous finite-depth near-full realization theorem for correlated true source laws of logarithmic entropy cost. The entropy cost of the genuine fixed-temperature pressure law is shown to lie strictly outside that range. These are results about the original true labels and complete side factor lists, rather than an independent model for the descendants.

Put L=log X and H=log L. All logarithms are natural, including entropy. There are a fixed finite number of leaf/source variables, each a true prime in a fixed-ratio interval with log-height w_i L+O(H), where the positive constants w_i are fixed. The intervals may coincide. Let nu be the product of the uniform true-prime laws on them. On each such interval the normalized reciprocal law is equivalent to the uniform law with likelihood ratio bounded above and below by constants; replacing finitely many such references only changes relative entropies by O(1). The actual law eta on the tuple may have arbitrary dependence. In particular, it may be a conditioning on a jointly specified subset, rather than a product of independently chosen prime histories.

## 1. Exact conditional loss budget

For any two probability laws eta,nu on the same finite space, write K=D(eta||nu). Let B be any exceptional event with nu(B)<=epsilon, and b=eta(B). By the binary relative entropy inequality (apply the data processing inequality to the indicator of B),

    b log(1/epsilon) <= K+h_2(b) <= K+log 2.                  (1)

If b<1, write eta_G and eta_B for the conditional laws on the good and bad events. Entropy disintegration relative to the *unconditioned* reference gives exactly

    K=(1-b) D(eta_G||nu)+b D(eta_B||nu)-h_2(b).              (2)

Consequently D(eta_G||nu)<=(K+log 2)/(1-b). These formulas require no independence of B and any source statistic. If K<=C H, a uniform reference bound nu(B)=O(L^(-A)) gives

    eta(B) <= (C+o(1))/A.                                   (3)

One may choose A as a large fixed number after the chosen tolerated loss; the bound does not assert o(1) for one such fixed A and arbitrary K=O(H). If K=o(H), any fixed A>0 does give o(1). The scale of (3) cannot be improved from the entropy and reference-size data alone: a law constant relative to nu separately on B and B^c with nu(B)=L^(-A) and eta(B)=b fixed has K=(b A+o(1))H.

A different sufficient condition gives fixed inverse-logarithmic *relative* accuracy. For a fixed s>1, assume the genuine likelihood ratio R=d eta/d nu satisfies E_nu R^s <= L^C. Then Hölder gives eta(B)<= L^(C/s) nu(B)^(1-1/s). If an actual tilted law has likelihood ratio R and no known moment bound, the exact alternative is

    eta(B) <= eta{log R>B0 H}+L^B0 nu(B)                    (4)

for any fixed B0>0. Neither inequality assumes that the actual arithmetic source weighting is independent of the exceptional event. A large fixed inverse-log precision cannot automatically pay an arbitrarily large source likelihood ratio.

## 2. Near-full join and its entropy cost

Consider a fixed group of k>=2 coordinates of an actual joint frontier. Its input reference is the product of the prime laws on fixed-ratio intervals I_i with lower endpoints Y_i. Put V=product Y_i, so each Y_i>=V^epsilon for a fixed epsilon>0, and log V is comparable to L. The other frontier coordinates are kept as actual, potentially correlated variables.

Use R78 lead Sections 3b,c with target reference error O(L^(-A)). Its absolute cofactor exceptional bound, applied to finitely many dyads, gives a bad set of these k-tuples with reference probability O(L^(-A)); choose the original accuracy beyond A+k+O(1) to pay the k ordinary prime-count denominators. This holds also for any fixed prescribed reduced residue state p=r mod M, (M,6)=1, M<=L^C3 and g=gcd(r-2,M), m=M/g. The state is deterministic at this step (but may vary with X). The same original exceptional set may instead be used for all these states, as in R78 Section 3c. If repeated labels among the k positions are declared bad, their reference mass is power-small by PNT and the polynomial-height margin. The repair below may allow their literal multiplicities.

Let Y_0 be the fixed logarithmic-power marker scale supplied there, comparable to (log V)^D0. For a good tuple h=product q_i, there are at least

    B_min = c Y_0/(L H phi(m))                              (5)

distinct true parents p=agh+2, p=1 mod 6, p=r mod M (the markers a have all factors polylogarithmic). Increase the fixed low-start and accuracy constants as necessary as in R78, so B_min tends to infinity. All these parents can be taken in a deterministic fixed-ratio containing interval I_* of size comparable to g V Y_0. Indeed the finitely many product dyads have endpoints comparable to V and the respective corrected marker scales are comparable to Y_0. The specified high prime factors of p-2 are exactly the input tuple as a multiset, with the required occurrences; their product exceeds the marker size by a fixed power of V. In particular each p has at most k! ordered input tuples. Every such p is nonterminal.

Given the current actual joint law eta, condition on the good event and for each retained input tuple choose uniformly among its certified parents. Denote the new joint frontier law by eta', replacing the group by that parent coordinate but leaving all other coordinates unchanged. This is a construction of actual primes; no assumption of independence of the resulting frontier coordinates is made. Let nu' be the old product reference on the other coordinates, times the uniform true-prime reference on I_* (without imposing the residue state in the reference). Write K_G=D(eta_G||nu), with nu the old full frontier product reference. If S denotes the other frontier coordinates, the joint Shannon entropy satisfies

    H(eta') >= H(eta_G)+log B_min-log(k!),                   (6)

since H(S,tuple,p)=H(S,tuple)+H(p|S,tuple), the conditional latter entropy is at least log B_min, and given S,p there are at most k! tuples. This remains true with additional randomization in the choice of parent set, provided (5) holds conditional on the full old frontier. All actual source label information can be carried as a separate history variable; (6) only uses the visible frontier law.

By PNT, the number of possible reference input tuples is comparable to V/L^k and the number of reference parents is comparable to g V Y_0/L. The entropy formula for relative entropy to a uniform product law therefore gives the quantitative upper

    D(eta'||nu') <= K_G+k H+log H+log(g phi(m))+O(1)
                  <= K_G+(k+C3)H+log H+O(1).               (7)

The O(1) constants depend on the fixed intervals, arity and analytic parameters, not on the actual source law. This is a near-full realized height, log p=sum_i log q_i+O(H), at an extra entropy cost O(H), rather than the fixed-factor log-height loss of the individual GRH join.

This entropy cost is not an entropy contraction. For any choice kernel supported on the same certified parent heights, Brun--Titchmarsh in the reduced class modulo h bounds the number of parents conditional on one input tuple by

    B_max << gY_0 / log(gY_0) << gY_0/H.

Here phi(h) is comparable to h uniformly, the containing interval has length O(gVY_0), and log(gY_0) is comparable to H. The bound remains true on either residue state, by ignoring further restrictions. Thus H(eta') <= H(eta_G)+log B_max, and the same reference cardinalities give

    D(eta'||nu') >= K_G+(k-1)H+log H-O(1).                  (8)

The two bounds (7),(8) locate the cost to within one extra H (and the optional state cost). The lower is for a fixed parent interval/state as above, not for shifts to unrelated heights or a different nonuniform reference. In particular the unavoidable arithmetic logarithmic scarcity is measured even for otherwise optimally randomized certified joins.

With the compensated completely additive G used in R55--76 and |G(n)|<=C_G log n, the exact genealogy of the new prime satisfies

    G(p)=sum_i G(q_i)+G(ag)+O(1)
        =sum_i G(q_i)+O_G(H).                              (9)

All additional factors, repetitions and the local charge are included. The constant in O_G(H) includes the fixed marker exponent and state size; no Gaussian assumption on those small factors is necessary. More generally for any nonnegative additive history penalty bounded by C log n, the same side cost bound holds. This gives a genuine transfer of the original selected profile, not merely a large number of new parent choices.

If the state is chosen adaptively as a function of the whole current frontier, the same one-step conclusion (1),(5),(6),(9) holds because R78 gives simultaneous state coverage. One may use a larger containing output reference interval extending by the factor L^C3, with the smallest value of (5) over states. This incurs at most 2 C3 H in place of log(g phi(m)) in (7). The sharp cost (8) and the fixed-ratio iteration below are stated for deterministic states.

## 3. A finite genuine correlated-tree lifting theorem

Fix a finite ordered rooted forest of prescribed joins, each internal node having at least two children. Leaf source heights have fixed positive logarithmic fractions and the input law on their actual primes has D(eta||nu)<=C H. At every internal node fix a quantity M<=L^C3 and reduced state r, as above. Then, for every epsilon0>0, a genuine implementation of all the joins exists on initial source mass at least 1-epsilon0, with the following properties:

* each prescribed tree edge is a direct actual parent-child occurrence in the real genealogy, each nonleaf is a genuine nonterminal prime, and each of its extra child factors is polylogarithmic;
* every node p_v has log p_v equal to the sum of log-heights of its original leaves plus O(H);
* the complete compensated root charge equals the sum of the original leaf charges plus O_G(H), and likewise at every intermediate node;
* the joint visible frontier distribution at every step has relative entropy O(H) to its product of ordinary true-prime references. Neither that distribution nor the original law is required independent.

To prove this, order the finitely many joins from bottom to top, and use Section 2 at each step. The old visible frontier remains a vector of true primes in deterministic fixed-ratio intervals, with log-heights equal to the prescribed sums of positive fractions of L up to O(H). This checks the uniform polynomial-height margin at each subsequent join. In the product reference the bad event depends on just the coordinates to be joined, and still has measure O(L^(-A)). In the actual law it may be arbitrarily correlated with all other coordinates and all previously retained histories. Apply (1) on the full joint distribution, then (2),(7). Inductively, if the current entropy is at most C_j H, choose a fixed A_j so large that the conditional bad mass is at most epsilon0/(2J) for large X, where J is the fixed number of joins. The next entropy bound may use, for example, C_{j+1}=2C_j+k_j+C3+3 (with a harmless initial enlargement). This fixes all desired precisions and marker-band parameters in order before sending X to infinity. The total probability of failure anywhere in the entire actual construction is at most epsilon0 by a union bound for sequential conditional laws. Retaining actual histories in the construction does not affect the visible frontier entropy inequality; in particular we are not sampling a fresh source distribution after a failure. Literal multiplicities between distinct subtrees need not be excluded, as each path's occurrence is counted in its real genealogy. Finally the fixed number of polylogarithmic extra factors and (9) give the height and charge assertions by induction.

There is also a precise non-effective strengthening at a fixed forest size. For each integer n>=1 run the preceding theorem at epsilon0=1/n and the same upper bound C. All its constants, including the finitely many cofactor exponents D0, are fixed for that n. Choose thresholds X_n increasing so that every relevant estimate holds for all X>=X_n, and so that the resulting total worst log-height and charge slack is at most L/n for X>=X_n. Taking n(X) increasing to infinity sufficiently slowly now gives a joint construction on initial source mass 1-o(1), with actual log-height and charge slack o(L), uniformly over the stated entropy class. This is a diagonal consequence of fully fixed-accuracy theorems, not a claim of a known error bound at an arbitrary growing accuracy. At a single fixed accuracy one instead retains O(H) slack with the specified fixed failure tolerance. For super-square-root deficit applications the same diagonal can preserve slack o(sqrt L), by enlarging X_n again, since every fixed slack is O(H).

As one straightforward positive application, any correlated inverse-log-density event E on the original prime tuples gives D(nu(.|E)||nu)=log(1/nu(E))=O(H). Thus the entire fixed tree can transport such a joint specified source, including simultaneous moderate-deficit histories, retaining a positive relative probability and changing the sum of their true charges by only O(H). From the output entropy bound there is also a count lower on its support: since there are N_* reference outputs at the root (or root vector), D<=C_* H implies at least N_* exp(-C_* H) distinct possible outputs. This is an actual inverse-logarithmic lower, not just an expectation over repeated representations; (6) already paid the bounded input multiset ambiguity. The result can avoid a fixed fractional loss of controlled child height at every one of these finitely many levels.

## 4. Genuine repair of individual exceptions, and the expectation budget

The near-full theorem does not certify every tuple individually. There is nevertheless a uniform actual exception repair, under the stated Dirichlet GRH and R74 absolute moment input. For any tuple of k high prime endpoints h=product q_i (repetitions permitted as specified literal multiplicities), take a fixed a0>2 and X_f=h^a0. In the reduced CRT class

    p=2 mod h, p=1 mod 6, p=r mod M,

there are asymptotically (Li(2X_f)-Li(X_f))/phi(6hM) actual primes in (X_f,2X_f]; here h and M are coprime and M is polylogarithmic. Indeed hM<=X_f^(1/2-delta) for some fixed delta>0. This is a genuine GRH individual relative count, even on an exceptional tuple for the near-full comparison. Its root p is nonterminal, has all the input occurrences in its real factorization, and log p=a0 sum_i log q_i+O(1).

For a fixed state modulus, these actual fallback parents can be chosen with A((p-2)/h)<=C sqrt(log X_f), where A is the actual literal absolute factor charge of R74. Apply R74 at pin h (h/phi(h) bounded), first without the extra M constraint, then divide its upper by the preceding real CRT lower, and use Markov with a large fixed constant. If M<=L^C3 grows, the unconditioned-to-CRT count ratio is at most O(L^C3); use a fixed even moment order m with alpha m>C3+1 to obtain A((p-2)/h)<=L^(1/2+alpha) on a relative 1-o(1) fraction for any fixed alpha>0. The same proof covers prescribed exact multiplicities of the high input labels: for any distinct input q, unwanted q|(p-2)/h requires the additional pin hq; hq<=h^2<=X_f^(2/a0), a fixed margin below one. Brun--Titchmarsh and the actual CRT lower bound the relative mass of this extra divisibility by O(phi(M)/q), which tends to zero uniformly in all input labels. Taking the finite union deletes o(1). Thus every tuple, not merely a modeled admissible residue state, has a repaired genuine join preserving its full input charge to O(sqrt L) for fixed state, or O(L^(1/2+alpha)) for the growing states. The constants in the fixed-state charge estimate are uniform in the input high tuples. Unlike a certified near-full join, the repair may have other large side labels.

For a single joint law of entropy K<=C H, use the certified near-full choice when available and this actual repair otherwise. The expected log-height overhead beyond log h, divided by log h, is at most

    O(H/L)+(a0-1)(C+o(1))/A.                                (10)

This follows directly from (3); log h is uniformly comparable to L. Given any fixed tolerance, the bad-state-dependent fallback is always a genuine prime and its expected fractional overhead can be made smaller than that tolerance. The slowly increasing diagonal accuracy described in Section 3 gives expected overhead o(L) uniformly, while keeping every input realizable (and all repaired side charge sublinear). One should not infer that every tuple has a near-full repair, or that the repaired outputs are in the original near-full reference interval. For a sequence of joins at fixed forest size, one may implement the full near-full construction until its first failure and then use strict-half GRH repairs for that and every remaining node on that sample. On the failure event the total log-height increases at most by a fixed forest- and a0-dependent multiplicative factor, and on success by O(H); the same expectation argument applies. No entropy bound relative to the successful near-full frontier is asserted after a fallback; the subsequent roots need not belong to those intervals. R75's fixed-theta rate bound is relevant to the repaired part, not to the certified near-full part.

## 5. The genuine fixed-temperature Gibbs law is outside the logarithmic regime

There is a mathematical obstruction, on the actual pressure measure, stronger than merely not having proved K=O(H). Use the fixed compensated observable G of R55--76, and any fixed lambda>0. On an actual prime dyad let nu_X be its ordinary prime probability, and

    Z_X=E_nu exp(-lambda G(p)),    eta_X(p)=nu_X(p) exp(-lambda G(p))/Z_X.

Equivalently, the Gibbs law from R60 employs the positive penalty lambda a0 log p+lambda G(p); its likelihood ratio relative to the centered law just displayed is bounded above and below by constants on the fixed prime dyad. R67 Section 4 gives, for each separately fixed j>=1,

    Z_X >= exp(c_(lambda,j) L/ell_j(L))

for large X, with ell_j the j-fold logarithm and c_(lambda,j)>0 (ordinary prime normalization absorbs polynomial-log factors). Fix just j=1 and c>0 in that lower. Put t=c L/(2 lambda H) and E={-G(p)>=t}. Then

    eta_X(E^c) <= exp(-c L/(2H)).                            (11)

R55's genuine all-fixed-even-moment bounds E_nu |G|^m <<_m L^(m/2) imply nu_X(E)=O_A(L^(-A)) for each fixed A>0: choose m>2A+2 and use Markov, since t is comparable to L/H. By binary relative entropy,

    D(eta_X||nu_X)/H -> infinity.                          (12)

In fact for every fixed B0>0, the polynomially bounded likelihood-ratio region has vanishing *actual Gibbs* mass:

    eta_X{d eta_X/d nu_X <= L^B0}
      <= eta_X(E^c)+L^B0 nu_X(E)=o(1).                      (13)

Both conclusions hold for the original positive-penalty R60 dyad tilt, by the constant likelihood comparison. The analogous argument would already follow from any proved fixed-temperature pressure gain at a deviation scale L/ell_j(L) and the stated fixed moments. It makes no claim about a freely growing j. A law conditioned on any fixed positive linear deficit G<=-delta L is even more directly superlogarithmically costly by the same fixed moments, whenever that conditioning event is nonempty.

Consequently neither the entropy budget (1) nor the truncation (4) at a fixed inverse-logarithmic precision yields a relative transfer of this full fixed-lambda pressure source into the near-full join. For the product of a fixed number of such Gibbs endpoint laws the same obstruction follows also by entropy additivity (or any one marginal). The actual bad tuples for the near-full theorem may or may not intersect these particularly rare sources; (12),(13) do not assert that they do. They establish that the present absolute analytic error is insufficient for that requested weighted comparison.

A direct positive pressure formula is available whenever the needed genuine weighted tuple retention is independently supplied. For example in a fixed state M=1 take the product of the actual Gibbs weights on the endpoints, and assume its normalized bad mass b is <1. Counting the distinct certified parents (5), using their actual cofactor charge bound (9) and paying at most k! representations, gives

    E_(nu_*) exp(-lambda G(p))
       >= c (1-b) L^(-k) H^(-1) exp(-C_G |lambda| H)
                         product_i E_(nu_i) exp(-lambda G(q_i)).   (14)

The ordinary normalization factors follow from N_in comparable to V/L^k and N_out comparable to VY_0/L. For prescribed M,r an additional factor 1/(g phi(m)) is sufficient. The same counting proof permits a correlated restriction or any joint extra weight between zero and one on the input tuples: replace the product of expectations by its weighted joint expectation under the product reference, and b by its corresponding normalized bad mass. Arbitrarily rescaled joint weights would require a separate multiplicity/maximum-weight factor and are not claimed here. A variable-temperature weight truncated on |G(q_i)|<=C sqrt(LH) and |lambda|=O(sqrt(H/L)) has polynomially bounded weights above and below on the truncated set; if that set has inverse-log-density in the ordinary product law then the normalized truncated tilt is polynomially bounded, so (1) or (4) really does supply the necessary relative retention. All charges in (14) belong to real arithmetic histories. For fixed lambda the full pressure has (12),(13), and the required b<1 bounded away from one is not supplied by R78. Nor do the repaired exceptional joins preserve the near-full height needed by a fixed leading-exponent argument.

In summary, a correlated fixed finite forest with logarithmic source entropy can be transported at nearly full height, with an explicit logarithmic arithmetic entropy increase and a genuine exception fallback. This lies outside the fixed retained-height fraction premise of R75 for the successful near-full part; it does not produce a competing leading linear-deficit rate. The already-proved positive fixed-temperature pressure enhancement places the actual Gibbs mass beyond precisely the range where the existing absolute cofactor comparison pays for that transport. No new twin-prime endpoint is proved.
