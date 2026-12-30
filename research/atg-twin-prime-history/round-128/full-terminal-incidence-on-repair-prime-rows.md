# Full actual terminal-incidence law on the same prime repair rows

This extension of the finite joint law was proposed by the independent auditor and checked/written by routing. It supplies a full countable-label law, whether the twin palette is finite or infinite. It concerns **direct** R125 ATG incidence R(p,t), not whole-history reach G(p,t); these are distinct.

Let L=log X, H=log L, fix the R125 grid and row S, and sample p uniformly among actual primes in [X,2X) satisfying the row condition p=2^K v+a_S, the orientation p=5 mod 6, and the actual grid repair vector F_d(p+y_i)=[i belongs to S]. Write this population size N_S. In the unconditional classical case take d=floor(c log_2 L), c>0 fixed. In the external Dirichlet GRH case take d=floor(c log_2 X), 0<c<1/2 fixed. The R128 symbolic row classes J=J_{S,d}, modulus Q0=3*2^(K+d), satisfy

    N_S  asymp  |J| X/(phi(Q0) L)
          asymp  X/(L sqrt(d))   when S is nonempty,

and N_empty asymp X/L. The genuinely isolated affine-equality exceptions are O_I((d+1)^2 2^d). For the classical clock these assertions are the previous Siegel-Walfisz argument. For the GRH clock the actual AP error is O(sqrt(X) L^C) per reduced class; summing |J| classes gives relative error O(phi(Q0) L^(C+1)/sqrt(X))=X^(c-1/2+o(1)). The isolated affine errors are negligible relative to N_S.

Let Lset be all actual lower endpoints t>3 of true twin pairs (t=5 mod 6). Define the full incidence array

    Z(p) = ( R(p,t) : t in Lset ),

where R(p,t)=[p>t and t divides p+2] on these oriented prime roots. Then Z(p) converges in total variation to the countable independent Bernoulli array with success probabilities 1/(t-1). Under the unconditional clock the error is O(1/log H)+o(1); under the GRH clock it is O(1/H)+o(1), with a high-tag contribution O(H^C/sqrt(L)). These are assertions about the actual distribution after conditioning on the finite repair state.

## 1. Low labels on the same physical prime population

The classical twin upper sieve gives pi_2(U) << U/(log U)^2. Partial summation implies

    sum_{t in Lset, t>Y} 1/(t-1) << 1/log Y,
    sum_{t in Lset, t<=Y} log t << Y/log Y.                       (4)

In particular the countable independent product measure is well-defined and almost surely has only finitely many ones. Use the low palette of **all** labels t<=Y, with Y=H in the classical clock and Y=L in the GRH clock. If P is their product, (4) gives P=L^o(1) in the first case and P=X^o(1) in the second.

For the classical clock, the full low-array law is exactly the R128 joint law, with arbitrary inverse-log error. For the GRH clock the same CRT count holds with the fine modulus Q=Q0P=X^(c+o(1)). For every prescribed low incidence bit pattern the main term equals its independent Bernoulli probability times the row prime main term. Sum the absolute reduced-class prime errors over all CRT classes, at most Q in total, and pay the isolated integer errors only once since the array categories are disjoint. Relative to N_S, the total error is X^(c-1/2+o(1)); this suffices for total variation of the normalized low law. It invokes external Dirichlet GRH explicitly and does not assert classical SW at polynomial moduli.

## 2. Moderate actual high labels

Choose any fixed alpha>0 with c+alpha<1 in the GRH clock; in the classical clock any fixed alpha<1 works. For Y<t<=X^alpha, t in Lset, the condition R(p,t)=1 and a symbolic repair class pins p to one reduced residue class modulo Q0 t. All t>3 are odd and coprime to Q0. Uniform Brun-Titchmarsh on the physical dyad, since log(X/(Q0t)) is at least a fixed positive multiple of L for large X, bounds the number of such actual primes by

    O( |J| X/(phi(Q0)(t-1)L) ).

Sum over the actual terminal labels t>Y by (4). Thus, on the actual row, the probability of any incidence in this medium range is O(1/log Y), plus the probability of an isolated affine exception (charged just once). This argument needs no independence between t and the prime predicate.

## 3. High actual labels: the indispensable three prime forms

For any remaining incidence t>X^alpha and p>t,

    p=st-2,   s=(p+2)/t >=2,   s<=(2X+2)/X^alpha.

All three values t,t+2,st-2 must be **true primes**. Their variable t is in an interval of length at most O(X/s), with the full allowed dyad interval of length X/s at least a fixed multiple of X^alpha. For s>=2 these are pairwise nonproportional affine forms. The standard three-dimensional Selberg upper-bound sieve with a sufficiently small fixed-power level relative to the interval length gives uniformly in s

    # { t in the permitted interval : t,t+2,st-2 all prime }
      <<_alpha X/(s L^3) * (loglog(10X))^C.                       (5)

To spell out uniformity: each squarefree modulus has at most 3^omega(d) forbidden residues and the root-count remainder has the same bound up to absolute constants, irrespective of the size of s. The forbidden roots of the three forms are distinct at primes not dividing 2s(s+1), and for primes dividing that nonzero integer the number can only fall. If a prime makes the tuple locally impossible, the actual count is zero (all three values are far above the finitely small local obstruction). Otherwise the singular upper-bound factor is at most a constant times product_{ell|2s(s+1)} (1+C0/ell), which is O((loglog(10X))^C) by the standard prime harmonic bound; the other large-prime factors are bounded by the convergent product 1+O(ell^-2). A modest power of X/s for the Selberg level absorbs the squarefree-root rounding with room to spare, and log(X/s)>=alpha L-O(1). This is the ordinary upper sieve for nonproportional linear forms, not a lower prime-tuple theorem. In particular it retains the actual twin conditions in the high label; replacing them by ordinary primes would lose the required extra logarithm.

Summing (5) over all s in the range gives O(X H^C/L^2) high incidences in the entire prime dyad, an upper bound also for our selected row. Relative to its actual N_S, this is O(H^C sqrt(d)/L), which tends to zero in both clock ranges. The row's orientation or repair class need not be imposed in this high tail upper estimate.

## 4. Total variation over all actual labels

Compare the actual full array to its truncation at Y padded with zeros. The TV difference is at most the probability of any high incidence, just bounded by O(1/log Y)+O(H^C sqrt(d)/L)+o(1). Compare the truncated actual law to its independent low Bernoulli law by Section 1. Finally compare the padded independent law to the independent law on all actual labels: the difference is at most sum_{t>Y}1/(t-1)=O(1/log Y). The triangle inequality proves the stated countable-label TV limit.

Finite or infinite terminal palettes are both compatible with this law; the leading distribution itself depends on the already-existing actual labels. It is not a lower bound for the number of labels, and in particular does not use or show a twin-prime density hypothesis. It also does not identify whole-history G or eventual Collatz outcomes from the finite repair classes.

## 5. Complete direct silence is overwhelmingly a false twin indicator

An immediate arithmetic obstruction now uses all actual labels, not merely a chosen finite palette. The mass of the all-zero independent array is

    kappa_E = product_{t in Lset} (1-1/(t-1)) > 0.

Indeed (4) makes the sum of the success probabilities finite, and each is at most 1/4; this even gives a positive absolute lower constant via the classical twin upper bound. Total variation in Section 4 implies that the number of actual prime roots on the specified repair row with no direct terminal incidence at all is (kappa_E+o(1)) N_S.

Every actual twin lower root p on this row has precisely this all-zero direct fingerprint: p+2 is prime and cannot have a proper lower-terminal divisor. However the true twin count on the **same** physical repair row is O(N_S/L), not just a global upper divided by a possibly small row mass. For each symbolic residue class of p modulo Q0, use the two-form Selberg upper sieve for Q0 n+b, Q0 n+b+2 in the progression interval of length comparable to X/Q0. At primes outside 2 and 3 the forms have two distinct roots; at 2 and 3 both values are reduced by the row's orientation and oddness. The cutoffs can be a fixed small power of X/Q0, and log(X/Q0) is comparable to L in both clock ranges. The singular factor is uniformly bounded because Q0 has only the prime factors 2 and 3. Thus each reduced class contributes O(X/(phi(Q0)L^2)), and their sum is O(|J| X/(phi(Q0)L^2))=O(N_S/L). Isolated affine accidents add O_I((d+1)^2 2^d)=o(N_S/L) in both ranges.

Hence the all-zero complete direct fingerprint together with any of the fixed R125 repair grid patterns has asymptotically a positive fraction of genuine **nontwin** prime roots; its conditional twin fraction is O(1/L). This is a same-population false-positive theorem independent of whether the palette is finite or infinite. It does not exclude a new filter using genuinely different information, such as the entire unclocked terminal-reach profile or a signed close-prime comparison.
