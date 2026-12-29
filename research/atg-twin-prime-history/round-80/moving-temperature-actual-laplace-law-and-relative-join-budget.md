# R80: a wide moving-temperature Laplace law and its genuine relative near-full join budget

Paper supplement to R66, R67, R76 and R78--79. We use their stated external Hughes/GRH analytical inputs. The uncentered nonnegative history cost and the fixed compensated centered fluctuation are different weights throughout. This distinction is essential at temperatures above log-log over log height. No positive new terminal supply is assumed or inferred.

Write L=log X, H=log L, and use the original uniform true-prime and six-unit integer probabilities P_X,A_X on (X,2X]. Let W be a nonnegative completely additive literal-history cost of R66, with fixed positive slope c=c_W, W(t)=O(1) on true terminal primes t, and W(n)<=C log n. For example W=F_23. The uniform norm variant is also possible under the uniform bounds proved in R66 Section 6. Let E be the real terminal palette, and t_X=|E intersect P_X|/|P_X|. The cutoff convention for terminal pairs is the one in R66.

Separately, G denotes the **fixed** cutoff, slope-zero compensated completely additive fluctuation of R67, with the R55 fixed even moment bounds and nondegenerate Gaussian variance. Its full Gibbs tilt is in general not the Gibbs tilt of W.

## 1. A uniform raw Laplace comparison, extending into moderate temperature

Fix b>0 with bc>4, and any fixed 0<epsilon<1. Put s=lambda L. There exists a fixed delta>0, after shrinking the R66 exponents if necessary, such that uniformly in the entire range

    b H <= s,       0<lambda<=L^(-epsilon),                    (1)

the original populations satisfy

    Z_P(lambda)=E_P exp(-lambda W)=t_X+C_X(s)+O(L^(-1-delta)),
    Z_A(lambda)=E_A exp(-lambda W)=    C_X(s)+O(L^(-1-delta)), (2)

where the actual common mass is

    C_X(s)=L sum_{t in E, X^(1/2)<t<=X}
                     exp[-c s(1-log t/L)]/(t log t)
             << 1/(L s).                                    (3)

The case in which (1) is empty is vacuous. In particular this moving comparison includes lambda of order sqrt(H/L), on taking epsilon<1/2. There is still no independent positive lower of its signed difference at natural terminal probability scale 1/L.

**Proof, lower part of the temperature range.** In R66 (11),(17) we have, except at probability O(L^(-1-delta_0)), simultaneously: a unique high literal terminal leaf, if any; and

    1-W(n)/(cL)=h(n)+O(L^(-zeta)),

where h=log t/L for that leaf or zero if absent, with fixed zeta>0. The literal pair expectation is of the same power-saving order, not merely the probability of selecting two independent paths. Fix 0<r<zeta/2, decreasing r if needed. For bH<=s<=L^r the proof of R66 Section 7 extends uniformly: when h<=1/2 the full raw weight is at most exp[-cs/2+O(sL^(-zeta))]=O(L^(-bc/2)). When h>1/2 the mark

    Phi_s(h)=exp[-cs(1-h)]

has sup norm O(1) and Lipschitz constant O(s) on the accessible h-range enlarged by O(L^(-zeta)); this follows from s L^(-zeta)=o(1) and log n=L+O(1). Its per-root perturbation is O(sL^(-zeta)), on a population of probability O(1/L) by R66 (12). Thus the expectation error is O(L^(-1+r-zeta)). Exceptional rows cost O(L^(-1-delta_0)), since the weight is at most one and the number of literal leaves above X^(1/2) is uniformly bounded. Replacing the unique leaf by the sum over literal leaves uses the actual R66 pair expectation and has the same power-saving error.

The terminal mean comparisons (13)--(15) in R66 apply uniformly to any true target subset of each dyad, with the prime-root atom distinguished. Phi_s varies by O(s/L) on a target dyad, so the cost of this quadrature over all high targets is O(s/L^2). The remaining local and collar errors are multiplied by bounded marks. This gives exactly the common main (3). The root terminal contribution to the original prime pressure is its exact weighted probability; replacing it by t_X costs O(lambda t_X)=O(L^(-1-epsilon)), by the terminal upper sieve and bounded W(t).

**Proof, higher temperatures, including the raw moderate range.** Choose 0<kappa'<r such that the moving cut at 1-L^(-kappa') is within R66 (20). Its exact nonterminal false-root estimate gives some fixed d'>0:

    P{p nonterminal, W(p)<=c L^(1-kappa')}=O(L^(-1-d')),
    A{W(n)<=c L^(1-kappa')}=O(L^(-1-d')).                   (4)

Indeed R66 (18) yields the actual inherited terminal main over a log-window of width L^(1-kappa'), of size O(L^(-1-kappa')), plus its fixed power-saving error. Every prime terminal root has bounded W and enters this gate for large X, so subtracting it is exact. On the complement of the gate the raw pressure weight is at most exp[-c s L^(-kappa')]. For s>=L^r this is smaller than every fixed negative power of L. Hence in this entire part of (1)

    Z_P = t_X+O(L^(-1-d'') ),      Z_A=O(L^(-1-d''))          (5)

with d''=min(d',epsilon), after accounting for the actual terminal-root weights. Finally (3) follows by the classical twin upper bound in each log-height dyad u in [L/2,L], giving dyadic reference mass O(L u^(-3)), and summing with the exponential mark. Its effective log-width is O(1+L/s). In (1) we have s<=L^(1-epsilon), so this is O(L/s), proving (3) uniformly. For s>=L^r, (3) is O(L^(-1-r)) and so can reinsert the same explicit common term into (5). Taking delta smaller than the fixed savings proves (2).

The use of the moving gate, rather than continuing to approximate the fluctuation inside an exponential, is important: sL^(-zeta) is *not* small at the raw moderate temperature. We never use a moving Gaussian limit at these temperatures.

## 2. Weighted genuine terminal-label law and when its absolute error is relative

There is a measure version, preserving the actual leaf identity as well as the partition mass. Let the receiving space consist of a cemetery symbol, the actual prime terminal roots t in (X,2X] marked as originating roots, and actual high inherited terminal labels t>X^(1/2) marked as inherited (allow up to 2X). Map each original prime or integer row to its originating terminal root if it is a prime terminal row in P_X; otherwise to its unique literal terminal leaf above X^(1/2), if exactly one exists; otherwise to the cemetery. For the integer population a prime integer row is part of its original integer forest, not a separately normalized prime-root atom. Define mu_z(lambda) to be the pushforward of the unnormalized measure exp(-lambda W) times z=P_X or A_X. Give the common reference measure C_s at each inherited label X^(1/2)<t<=X mass

    C_s({t})=L exp[-cs(1-log t/L)]/(t log t),

zero elsewhere. Give the reference R_X at each originating prime terminal t in the root dyad mass 1/|P_X|, zero elsewhere. Then the preceding proof establishes in full variation norm

    ||mu_P-R_X-C_s|| + ||mu_A-C_s|| = O(L^(-1-delta)).       (6)

Here the norm of a signed measure is the sum of its absolute masses, equivalently the supremum against arbitrary real tests of magnitude at most one. All reference atoms are specified actual primes. There is no smooth replacement of the unknown terminal set.

For completeness, test (6) by any subset of the receiving space. The origin-root part differs from R_X by O(lambda/L). In the lower temperature range of Section 1, for any inherited-label subset the R66 target comparisons apply to precisely its intersection with each actual terminal dyad. The mark Phi_s has the same dyadic quadrature and perturbation bounds, independently of that arbitrary subset. Removing the exceptional or multiple-leaf cases and cemetery masses costs the same uniform error as before. Arbitrary bounded signed tests now follow from positive and negative layer-cake representations. In the upper temperature range, by (4),(5) the entire nonterminal/genuine-integer weighted mass is O(L^(-1-d'')); the common reference itself is O(L^(-1-r)); thus (6) follows even without identifying those tiny masses label by label. This also covers any boundary prime pair ignored at the dyad endpoints, using the exact label conventions of R66.

If the actual reference total M_z=||R_X+C_s|| for P, or ||C_s|| for A, obeys

    M_z >= L^(-1-delta/2),                                  (7)

then Z_z=(1+O(L^(-delta/2))) M_z by (6). Normalizing the two finite measures proves the relative probability-law comparison

    || mu_z/Z_z - (reference)_z/M_z || = O(L^(-delta/2)).    (8)

More generally the upper is O(L^(-1-delta)/M_z). This is a relative assertion about the leaf label and its provenance, not arbitrary conditional information on the remaining parts of the integer or prime tree. In the larger-temperature portion s>=L^r, if (7) holds for primes (equivalently t_X has the corresponding lower up to the explicit error), the **full actual prime Gibbs root distribution**, not just its mark, is within O(L^(-delta/2)) in variation of the ordinary true prime law conditioned on a terminal root: its nonterminal weighted mass is so small by (5), and on terminal roots W(t)=O(1) changes relative weights by 1+O(lambda). No corresponding relative assertion is made for an integer normalizer or prime normalizer below the error scale. If E is finite, the two reference masses vanish eventually, so (6) alone supplies neither a relative bound nor a positive terminal.

A related sharp distinction under the finite E alternative is useful. With its fixed compensation beyond all terminal labels, G=W-c log n has the R55 all-fixed-moment estimates. On either real population with lambda L/H -> infinity,

    E exp(-lambda W)=O_A(L^(-A)) for every fixed A>0.         (9)

Indeed split at W=cL/2: below that cutoff the actual centered variable has magnitude comparable to L and R55 fixed sufficiently high moments give O_A(L^(-A)); above it exp(-lambda W)<=exp(-c lambda L/2)=O_A(L^(-A)). Thus a raw Gibbs partition function at moderate or colder temperature need not have a polynomial lower in log height unless genuinely new low-cost sources are supplied. This cannot be repaired by normalizing an absolute power-small signed error.

## 3. Relative near-full weight transfer, with a polynomial likelihood-ratio budget

The R79 entropy theorem can be strengthened at fixed precision when the actual initial joint law eta has bounded likelihood ratio

    d eta/d nu <= L^C,                                      (10)

where nu is the product ordinary independent prime reference on finitely many initial polynomial-height dyads. This hypothesis allows arbitrary correlation of the actual source law. It is stronger than D(eta||nu)=O(H).

Use the fixed genuine join forest of R79. At any step the ordinary joint reference exceptional set is O(L^(-A)), for every fixed A after the corresponding marker constants are chosen. Under (10), its actual mass is O(L^(C-A)). Condition on success; the new source likelihood ratio to the same reference is at most 2 L^C for sufficiently large precision. For each retained input choose uniformly among the certified B_min>=cY_0/(L H phi(m)) genuine parents of R79. The parent and all other frontier coordinates recover at most k! old input tuples. Thus the new visible joint frontier likelihood ratio relative to the ordinary product reference is bounded pointwise by

    2 k! L^C * N_out/(N_in B_min)
       << L^C L^k H * g phi(m)
       <= L^(C+k+C3+1).                                    (11)

Here N_in is the product of the ordinary prime counts on the joined intervals and N_out the ordinary prime count on the containing fixed-ratio parent interval, as in R79; the unchanged coordinate counts cancel. Prescribed deterministic reduced residue states M<=L^C3 are allowed. This calculation does not require conditional independence of the old coordinates.

Induction over a fixed finite forest now gives, for each requested fixed D>0, a construction with actual joint-source failure O(L^(-D)), not merely arbitrarily small fixed failure. At each step choose the reference accuracy larger than the previously accumulated fixed exponent in (11) plus D+2. Each output parent contains the original prescribed children, and all other child factors are polylogarithmic. Therefore for an additive complete-history cost W or G with the stated shift and log bounds,

    W(root)=sum_i W(q_i)+O(H),  G(root)=sum_i G(q_i)+O(H).    (12)

The O(H) constants include the chosen precision and the fixed forest. On these realized trees any moving lambda with lambda H=o(1) preserves the corresponding multiplicative source weight to relative factor 1+o(1). In (1) the stronger lambda H<=H L^(-epsilon) suffices. The original joint input law restricted to successful construction draws differs from its initial law by variation O(L^(-D)); its actual tuple values are carried along as history variables, not replaced by independent new labels. This does not claim that the ordered tuple can always be uniquely reconstructed from the final unlabelled prime. This is a transport of the given weighted conditional law. It is not equality with the ordinary Gibbs measure on the entire parent dyad.

The following are three genuine instances of (10).

* At lambda<=B H/L, every nonnegative raw penalty bounded by C_0 log q has pointwise weight between L^(-O(1)) and 1, so its normalized full prime Gibbs law (even without a terminal lower) satisfies (10). The same conclusion holds for arbitrary fixed signed G with |G(q)|<=C_0 log q.
* For **raw** W at larger moving lambda in (1), if Z_P>=L^(-C) for fixed C, its full normalized actual Gibbs law satisfies (10) since exp(-lambda W)<=1. In particular (7) is sufficient at all these temperatures. It thus permits relative near-full transport of the actually supplied rare terminal-dominated laws from Section 2.
* For fixed compensated G at lambda=t sqrt(H/L), fixed t, restrict to a genuine event contained in |G|<=T sqrt(LH) for fixed T with ordinary probability at least L^(-C_0). Its restricted actual tilt again has polynomially bounded numerator and polynomial lower denominator, so (10) holds. This does not require or infer a bound on the full untruncated partition function.

There is also a direct comparison of ordinary pressure integrals on the certified join channels. For clarity one join of arity k, state M=1, suffices; write Z_i for the ordinary pressure mean on each original input prime dyad, using the same W and lambda. Assume b_bad is the actual bad probability under their normalized product tilt. The push of these weighted source tuples is a positive arithmetic channel inside the originally ordinary parent interval I_*. Write J for the set of all its certified genuine parents. The count of preimages is at most k!, and (12) holds at one join. Thus

    E_(nu_*)[1_J exp(-lambda W)]
     >= c (1-b_bad) L^(-k) H^(-1) exp(-O(lambda H)) product_i Z_i.
                                                                    (13)

For a joint input selection, insert its actual selection indicator (or bounded weight between zero and one) in the corresponding ordinary weighted tuple sum; do not assume its factorization or divide by its multiplicity without control. There is a useful opposite scale bound for this same raw channel, by Brun--Titchmarsh conditional on each product h: at most O(Y_0/H) parents can arise at the near-full height. The upper count is obtained by summing over all input tuples, and (12) bounds the weight of every certified parent. Therefore

    E_(nu_*)[1_J exp(-lambda W)]
      << L^(-(k-1)) H^(-1) exp(O(lambda H)) product_i Z_i.      (14)

For a fixed prescribed state one may use the corresponding g factor in the interval/counts as in R79. In particular if lambda is in the raw regime (1) at all the fixed-fraction-height input dyads (choose b sufficiently large depending on their finite positive fractions), then (2),(3), the genuine twin upper and s>=bH yield Z_i<<1/L. Formula (14) bounds the entire certified output raw pressure channel by O(L^(-(2k-1))/H), for lambda H=o(1). This is strictly below the natural 1/L signed terminal comparison scale for every k>=2. Every join root is genuinely nonterminal. Even if each input raw pressure is of natural terminal size, this particular combined channel does not provide a competing positive signed excess at the parent. These upper and lower statements concern the true prime-channel outputs; the ordinary A_X pressure is not a modeled output of this channel.

## 4. The centered moving temperature: hot, capped moderate, and a verified colder obstruction

Use the actual fixed compensated G of R67 and define

    Z_G(lambda)=E_P exp(-lambda G),   eta_G=exp(-lambda G) P/Z_G.

This is the full centered Gibbs law. It is equivalent on a fixed dyad to the positive compensated weight exp[-lambda (W+a_0 B_{Y_0})] up to a bounded likelihood ratio; B_{Y_0} is the fixed terminal mass compensation of R67. It is not in general equivalent to the raw weight of Sections 1--3.

**Hot range.** For every fixed B>0, uniformly 0<=lambda<=B H/L, there is the stronger full-law bound

    Z_G=1+O(lambda sqrt L)+O_A(L^(-A)),
    ||eta_G-P||=O(lambda sqrt L)+O_A(L^(-A)).                 (15)

To see this split at |G|=L^(3/4). On the smaller part lambda|G|=o(1), so the absolute deviation of exp(-lambda G) from 1 costs at most O(lambda E|G|)=O(lambda sqrt L). On the larger part the log pointwise bound gives exp(-lambda G)<=L^C for fixed C, while R55 all-fixed-moment estimates give P(|G|>L^(3/4))=O_A(L^(-A-C)) by choosing a sufficiently high fixed moment. This proves the first moment of the absolute weight deviation, hence (15) by normalization. In this range the centered Gibbs law is thus asymptotically ordinary, though raw W may be terminal dominated at its larger logarithmic temperatures. This is compatible with (2): the fixed compensation removes precisely the very large terminal charge difference responsible for the raw pressure.

**Capped moderate temperature.** R76 Section 2 yields, for every fixed rarity exponent B>0 and every allowed fixed selected height fraction kappa>0, true prime families with ordinary probability at least a fixed multiple of L^(-B) and with

    -C_B sqrt(LH) <= G <= -(1-omega) sqrt(2 sigma_G^2 kappa B LH)
                                                                    (16)

for any fixed omega>0 (and fixed sufficient C_B). The upper magnitude is also supplied by that construction: it selects m tags with the two-sided bound (6) there and removes the residual A-tail (3) on the same event. We do not use a Gaussian approximation at a growing threshold. Put lambda=t sqrt(H/L), with any fixed t>0. Then for a fixed sufficiently large cap T retaining (16),

    E exp(-lambda G) 1_{|G|<=T sqrt(LH)}
       >= L^{ t(1-omega) sqrt(2 sigma_G^2 kappa B)-B+o(1)}.   (17)

Optimizing the fixed B (take B=(1-omega)^2 sigma_G^2 kappa t^2/2) gives the lower exponent (1-omega)^2 sigma_G^2 kappa t^2/2. Thus the actual moderate capped law has polynomial pressure and is a genuine instance of the relative near-full transport of Section 3. It can preserve specified multiple source charges and their inverse-logarithmic density through fixed actual joins and exact residue states. The ordinary parent integral (13) still pays its explicit L^(-k)/H arithmetic normalization. The gain here is relative realization of the supplied capped actual source, not a new uncapped lower-tail order or an improved Gaussian variance.

The full tilt at this temperature is not controlled by this argument. For a cap T the fixed moments alone bound P(|G|>T sqrt(LH)) by arbitrary fixed negative powers of H, with constants depending on moment order; multiplying by the full possible weight exp(O(sqrt(LH))) overwhelms those bounds. The missing uniform input is a true exponentially weighted tail estimate, for example

    E[e^(-lambda G) 1_{G<-T sqrt(LH)}]/Z_G=o(1)             (18)

for fixed sufficiently large cap T (or a specified bounded likelihood-ratio tail replacement). Estimate (17) is a lower bound and cannot imply (18). For variable t on either side, the same pointwise/weighted-tail distinction must be respected.

**Colder moving range: genuine full-Gibbs entropy obstruction.** For every fixed 0<eta<1/2, uniformly

    L^(-1/2+eta) <= lambda <= 1,                            (19)

the actual full centered Gibbs law satisfies

    log Z_G >= c_1 lambda^2 L/H,
    D(eta_G||P)/H -> infinity,
    eta_G{d eta_G/dP <= L^B0}=o(1) for every fixed B0.          (20)

To prove the positive lower, choose a sufficiently small fixed k0>0 in terms of the c_4 of R67 (10), and put K=floor(k0 lambda^2 L/H^2). Throughout (19), K>=L^(2eta)/H^2 times a fixed constant, tends to infinity, and is below the R67 range L/(C H). The all-K family of actual roots in that theorem has ordinary probability at least exp[-K log K-O(K)] and G<=-c_4 sqrt(K L). Since log K<=H+O(1), its weighted contribution to Z_G is at least exp[c_4 lambda sqrt(K L)-K log K-O(K)]>=exp(c_1 lambda^2 L/H), for fixed sufficiently small k0. This uses the uniform proven count for actual selected-child progressions; no growing-accuracy near-full relative extraction is invoked.

Put v=c_1 lambda L/(2H) and E={-G>=v}. Its complement has centered Gibbs mass at most exp(-c_1 lambda^2 L/(2H))=o(1). But v>=c L^(1/2+eta)/H, so the original fixed even moments give P(E)=O_A(L^(-A)) for every fixed A (choose the moment after A and eta). Applying the binary relative entropy inequality and the likelihood truncation of R79 gives the last two assertions of (20), uniformly in (19). In particular any full compensated moving-temperature method in this polynomially colder range already meets the same **actual** entropy obstruction as fixed lambda in R79. This conclusion does not give a fixed-accuracy obstruction at lambda asymptotic to t sqrt(H/L): that temperature is outside (19), and the all-K argument there cannot produce the fixed polynomial power in the deviation scale needed for the last step. Nothing here asserts a growing-moment Gaussian approximation.

## 5. Scope of the progress

The signed raw pressure comparison at 1/L scale now extends uniformly from log-log over log height all the way to inverse fixed powers of log height, including the raw moderate temperature. It carries the actual terminal leaf identity, and converts absolute errors to relative probability-law errors when a genuine mass above those errors is supplied. The genuine near-full join theorem likewise transfers polynomial likelihood weighted sources with arbitrary fixed inverse-logarithmic relative precision through a fixed correlated forest, at an explicit arithmetic normalization cost. It neither compares the resulting conditional channel to the entire ordinary parent Gibbs distribution nor supplies the unknown signed lower in (2). The actual full fixed-compensated Gibbs law in the colder moving range provably falls outside that logarithmic likelihood regime; at moderate centered temperature its capped positive lower must not be extended to its entire tail. The finite-terminal alternative is not contradicted by these statements. No new twin-prime endpoint is proved.
