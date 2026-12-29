# Exact normal charge on nonterminal prime cofactors of actual two-prime incidences

The preceding hard-rough composite-cofactor estimate had the full logarithm of saving needed for the true hard carrier, whereas its direct high-moment bound for the prime residual lost an arbitrarily small exponent. We now use the actual *next genuine genealogy edge* of a nonterminal prime residual to improve that branch too. The crucial square expansion tests three actual prime forms on the diagonal and five off the diagonal. Potential cross-proportional forms contribute no genuine pair at all: one would be an integer composite multiple of the other true prime. This avoids assuming any prime-conditioned normal order.

The result is at the scale of an actual two-prime incidence, with a controlled extra local factor of the removed integer d. It identifies a sharper limitation, not a positive prime-only or twin lower: a compensated history observable satisfying the recursion may have normal-size charge on both alternative branches. It is the true terminal exception (or an independently established non-Gaussian positive tail) that would have to supply a genuine new signal.

## 1. Statement and the exact terminal boundary

Let p=d q-2 and q be actual true primes, p in [x/2,x-2], d>1 unit modulo six, d<=x^theta for fixed theta<1, and d/phi(d)<=D0. The prime q is the genuine prime residual of a q-pin (d is the removed actual factor product; its letter is distinct from the previous q-pin source's notation). We require q to be **nonterminal**, so D(q)=q-2 e(q) is a genuine composite and the actual history recursion through its factor occurrences is available.

Let G satisfy the compensated additive hypotheses and actual prime moments of R74/R113. In addition its actual nonterminal recurrence at these high labels has

    G(q)=G(D(q))+O_G(1).

This is exactly the fixed observable recursion in that setting (and is not asserted for arbitrary functions on prime labels). Define A(n)=sum_{r|n} v_r(n)|G(r)|. Write L=log x, S_d=x/(phi(d)L²), Q0=x/d, and use a fixed sufficiently large singular product

    J(v)=prod_{l|v, l>3}(1+C/l)       (nonzero integer v),
    J_d=J(d-1)J(d+1).

For every fixed even m>=2 we prove a uniform true-prime upper

    sum_{p,q as above, q nonterminal} A(D(q))^m
                       <<_{m,theta,D0,G} J_d^C S_d L^(m/2),    (1)

with a fixed absolute exponent C sufficient for the sieve constants. Consequently the same bound holds with |G(q)|^m on the left (including the harmless O(1) term by the elementary two-form upper for the underlying real pair). In particular it is the exact normal hard-source scale for d with bounded J_d.

We do not expand the history of a terminal q by pretending that terminal-swap edges are nonterminal children. If d=1 and p,q are both true primes with p=q-2, the residual q itself is a genuine twin endpoint (for large q), so the nonterminal branch is empty. The proof of (1) is for d>1; this terminal exception is not a counting nuisance.

## 2. Small actual child powers and repeated factors

Separate q into its two possible unit-six orientations and write delta=2 e(q), so q=D(q)+delta. The variable q is in an interval of length comparable with Q0; delta is fixed within the orientation.

Choose a sufficiently small fixed nu>0 so that every modulus h<=x^(m nu) leaves a fixed polynomial free interval Q0/h and all elementary sieve levels below that interval. The positive power of

    sum_{r^j|D(q), r^j<=x^nu}|G(r)|

expands into actual lcm pins h. A nonempty true event has q==delta mod h. Both p=dq-2 and q must be in reduced nonzero classes at primes dividing h, since those primes are smaller than the two actual prime values. If inconsistent there is no row. In the free variable sieve the two forms q,p have distinct roots at primes outside 2,3,d,h, and J(d) is bounded by the stipulated d/phi(d). Removing the h factors changes local products by at most a fixed constant since the tuple h involves no more than m distinct primes. The real two-form upper is therefore

    << Q0/(h L²).

Exactly as in R74, grouping repeated tuple primes gives sum_{j_1,...,j_a>=1} r^(-max j_i)<<_a 1/r, and the ordinary true-prime moment input gives sum_{r<=x^nu}|G(r)|^a/r<<_a L^(a/2) for each 1<=a<=m. The finitely many set partitions of the m indices prove the small-power contribution of order S_d L^(m/2), with no conditional independence.

Any child power r^j>x^nu, j>=2, can be removed by a raw integer count of the real q in the progression q==delta mod r^j, ignoring the extra pprime test. The sum of their reciprocal densities is O(x^(-nu/4)) as before, and since a contributes only when r^j<=O(Q0) the rounding is of the same size. Multiplying by the deterministic A(D(q))^m<<L^m gives a power-negligible term at S_d scale. It remains to bound the distinct first powers of true children r>x^nu.

## 3. Five genuine forms with no proportional-pair contribution

Write D(q)=b r, so the actual primes being tested are

    r,             q=b r+delta,          p=d b r+d delta-2.

Split b into dyads [B,2B) and write Q=x/(d B); the contributing r interval is of comparable height Q>=x^nu/constant. B may be small, including b=1 in an upper, but q,p,r all have fixed positive polynomial height. Let F_(d,B,delta)(r) count these b for which q and p are both genuine primes in their prescribed intervals and orientation.

On the diagonal b=b' we have three true forms (including r); on the offdiagonal b!=b' we have

    r, b r+delta, b' r+delta,
       d b r+d delta-2, d b' r+d delta-2.

Here d delta-2 is nonzero because d>1 unit-six. Within each type the rational roots are distinct on the offdiagonal. The only possible cross proportional form occurs, for example, if

    (d-2/delta)b = d b',

where delta=+2 or -2. But this gives the exact value relation

    d b' r+d delta-2 = (d-2/delta)(b r+delta).

Its integer multiplier d-2/delta is d-1 or d+1, and is greater than one since d>=5. If b r+delta is a true prime, its purported partner d b' r+d delta-2 would then be composite. Such a term has **zero actual contribution** and can be deleted. The opposite cross proportionality is identical. This is essential to the five-form upper; merely declaring nonproportional roots without checking these genuine terms would be wrong.

For all remaining terms the elementary fixed-dimensional upper sieve on the actual free r interval gives Q/L³ on the diagonal and Q/L⁵ off the diagonal, times positive singular factors. By checking slopes, intercepts, and root differences, a fixed choice of J bounds the diagonal factor by

    J(d) J_d J(b),

and the offdiagonal factor by a fixed product of

    J(d), J_d, J(b), J(b'), J(|b-b'|),
    J(|d b'-(d-2/delta)b|), J(|d b-(d-2/delta)b'|).

Indeed r versus the other forms accounts for delta and d delta-2; roots of same-type forms differ by the b-b' factor; a mixed q/p determinant is a fixed delta times the indicated linear integer; and the same-b mixed determinant is -2b. Constants and powers can be enlarged without affecting the argument. We have already paid the only zero determinants as genuinely absent. J(d) is bounded under the hypothesis; J_d is retained as an explicit outer factor.

## 4. Uniform mean of the variable singular factors, including large d

The diagonal mean of every fixed power of J(b) over a dyad is O(B), by its usual positive squarefree divisor expansion. The large d in the offdiagonal cross determinants needs a separate justification that does not use a rough average over fixed residues.

We use two elementary facts. For every fixed a>0,

    J(v)^a <= sum_{e|v, e squarefree} C_a^omega(e)/e
           and J(v)^a << (log log x)^C_a

uniformly for nonzero |v|<=x^C0, any fixed C0. The second follows by splitting the reciprocal prime-factor sum at L: the small primes cost O(log log L), and there are O(L) distinct factors in the upper range, each contributing at most 1/L. The divisor expansion has a uniform large-divisor tail bound

    sum_{e|v,e>U,e squarefree} C_a^omega(e)/e
              <= U^(-1/2) prod_{l|v}(1+C_a/sqrt(l))
              <= U^(-1/2) exp(O_a(sqrt L)).

For the last inequality, the sum of reciprocal square roots up to L is O(sqrt L), even over all integers, and the remaining O(L) prime factors cost at most L^(-1/2) each. No smoothness hypothesis on the determinant is assumed.

Choose a fixed gamma between 1/2 and 1, say 3/4. On large B>=exp(L^gamma), take U=B^(1/4). The displayed pointwise tail is negligible uniformly in all the linear determinants, whose sizes are bounded by a fixed power of x. For squarefree e<=U, each nonzero cross determinant is an integer linear form in b,b' with coprime coefficients d,d-2/delta, because 2/delta=+1 or -1. At every prime dividing e at least one coefficient is invertible, so its zero congruence has exactly e residue pairs modulo e. Hence in the actual dyad box the number of such pairs is at most O(B²/e) (e<=B). The same is immediate for the difference b-b'. Summing the small-e divisor expansion with the convergent coefficients C_a^omega(e)/e² yields an O_a(B²) mean for the fixed power of each cross factor, off its zero set. This is uniform in d. Hölder, together with the ordinary means for J(b),J(b'), gives an O(B²) mean for their entire fixed product.

For small B<exp(L^gamma) we may instead apply the uniform individual upper J(v)^a<<(log log x)^C_a to the whole offdiagonal product. Crucially there are only O(L^gamma) such dyadic blocks, not O(L), and their later weighted cost will save one full L. Thus this modest singular-factor loss will be negligible in the final moment budget.

Combining all pieces, the actual prime incidence second moment is at most a fixed multiple of J_d^C times

    Q [ B/L³ + B²/L⁵ ]                          (large B),
    Q [ B/L³ + B² (log log x)^C/L⁵ ]           (small B).   (2)

The diagonal mean remains O(B) for both ranges. Notice the three/five actual prime forms, not a set of independent prima facie integer rows, are what supply the two additional logarithms relative to the earlier one-parent cofactor F² estimate.

## 5. Exact normal moment and genuine label weights

The true prime moment input on the containing r dyad gives sum |G(r)|^(2m)<<Q L^(m-1). Cauchy with (2), compared to S_d>=QB/L², gives the block ratio, aside from a fixed J_d^C factor,

    O( L^(m/2)/sqrt B + L^(m/2-1) )

for large B, with an extra (log log x)^C multiplying only the second term on small B. The first term sums by the convergent geometric series in dyadic B, including B=1. The large-B second terms sum over O(L) dyads, giving O(L^(m/2)). The small-B second terms sum over only O(L^gamma) dyads, and

    L^(m/2-1+gamma) (log log x)^C = o(L^(m/2)).

This proves the desired large-child absolute charge contribution. The number of distinct children r>x^nu is bounded, so the usual positive finite-sum power inequality, then the small-power and repeated-power estimates, gives (1).

For completeness the extra fixed factor J_d can be kept bounded on a positive portion of the actual unweighted high-label band sources used in R108/R110. If d is one actual prime in a polynomial band, every fixed power of J(d±1) has bounded average in its true reciprocal-prime weight: expand the divisor series for d±1, handle e below a fixed small power of the band height by Brun--Titchmarsh in its reduced class, and handle larger e by the same pointwise Rankin tail (now the threshold is polynomial, stronger than in section 4). For d=q1 q2 with the two original polynomial-height prime bands, first fix q1 and use the unique reduced q2 class modulo e for e less than a fixed small power of the minimum band height. It is reduced because both target residues ±1 are units and q1>e. The reciprocal prime sum in that class is uniformly O(1/phi(e)) times the ordinary band mass. The same large-e pointwise tail completes the upper. Hölder combines d-1 and d+1. Thus every fixed power of J_d has bounded mean on these full true label families. Markov allows deletion of J_d>large fixed T with as small a fixed relative harmonic mass as desired. The uniform genuine lower on the full band sources then retains positive total mass. If an arbitrary rarer d weighting is imposed one has to verify its own J_d budget; the full-band mean alone does not give a uniform conditional bound on an arbitrary such selection.

Consequently (1) genuinely applies at the natural true hard-carrier scale on a high fixed relative portion of these supplied actual d families, and with its explicit outer local factor on each individual d. This is an upper on actual q,p pairs, not a positive conditional prime-pair supply.

## 6. Consequences and exact missing positive input

Together with the previous R113 moment upper for hard-rough composite residuals, (1) now supplies a normal-scale absolute history budget for both a genuinely composite residual and a **nonterminal prime residual** on the true parent-prime hard carrier (under the stated observable hypotheses and controlled J_d). The apparent weaker prime estimate from Hölder alone is therefore not evidence for a real distributional distinction of the nonterminal prime and composite cases.

The terminal exception cannot be paid by expansion through its swapped partner as if it had ordinary factor children. For a raw centered internal-history observable whose true-prime moment bounds are available under the finite-terminal hypothesis, the same proof applies in that hypothesis; a sufficiently high n=P1 or P2 residual then has no new true terminal factor/value. Hence a genuine hard-source positive tail of this observable beyond an arbitrarily slowly diverging multiple of sqrt L, comparable to the natural scale, would contradict that finite-terminal alternative. Equivalently such a tail must be explained outside the two nonterminal normal-budget branches, not conjured by an assumed conditional Gaussian. This statement is conditional on the actual moment theorem for that uncompensated (rather than terminal-compensated) observable and on preserving the same actual hard-source weight. It is not inferred just from the globally compensated moments.

No such independent genuine positive tail is proved here. The new fixed-tree lifts may supply specified negative marked factors, but that does not force an anomalous *unmarked* cofactor history conditional on the same actual parent prime; their label rarity can also be smaller than the explicit moment-tail upper. If the desired independent source were only at a rarer scale, the absolute upper would need to be compared to precisely that scale. Thus the theorem increases the rigor of the nonterminal alternative's conditional budget, without proving the required positive terminal signal, a true twin pair, or ordinary Collatz convergence.

