# Actual fixed-prime-pin source with a polynomial-rough eligible cofactor neighbor

The preceding sign-correct factor-removal argument transfers small-prime exclusion unconditionally through a polylogarithmic primorial. Here we prove a different, stronger roughness result on the earlier genuine per-q GRH source of R107. We add a genuine polynomial-cutoff sieve condition to the eligible neighboring integer of the real cofactor n=(p+2)/q, while keeping the original true parent prime and the exact moving low predecessor weights. The residual n still has at most three prime factors, as in R107. We do not assert this extra condition for the stronger unweighted BFI P1/P2 residual theorem: its fixed residue theorem would not directly accommodate the new varying congruence.

## 1. Statement and genuine support

Use the same exact R103 predecessor d,a cells as in R107: p in [x/2,x-2] true prime, p==11(mod12), u=(p-1)/2 with selected tracked squarefree d through x^zeta, exact selected valuations one, no other prime <=x^zeta in u, and prescribed disjoint small polynomial pad a at valuation one. The selected d primes are >=L^20, L=log x, and all pad primes are polynomial-high. Its usual positive local mass factor is

    H_(d,a)= P_d/phi(d) * prod_{l|a}(1-1/l)/phi(a),

and M_a=sum_d lambda_d H_(d,a) uses the original genuine nonnegative profile weight.

Choose a true designated q in the fixed narrow band x^(1/8)<=q<=x^(1/8+delta), with sign sigma=e(q)=+1 or -1 modulo 6. On the actual divisible rows put N=p+2=q n. Then n has sign sigma modulo 6, so its eligible integer neighbor is D(n)=n-2sigma.

For some sufficiently small fixed eta>0, and sufficiently small fixed delta,zeta and pad exponent rho in the parameter order below, we obtain the following positive per-cell result for every compatible q,d,a:

    p is true prime in the original exact cell;
    N=q n squarefree, q is its unique least prime,
    1<=Omega(n)<=3, all prime factors of n greater than q;
    every prime factor of D(n) exceeds x^eta.

The actual count is

    >> x H_(d,a)/[phi(q) eta L^3].                         (1)

Here and below fixed positive constants may depend on eta and the other fixed sieve parameters. The compatibility restriction is just that for any selected prime l|da with l<=x^eta one does not have 2sigma q==3(mod l). It discards o(1) of the genuine reciprocal mass of the entire prescribed q-sign band, uniformly for each permitted d,a. Consequently summing the positive lower over all d and compatible q in either such band yields a genuine weighted root count

    >> x M_a/(eta L^3) * sum_{q in full sign band}1/(q-1). (2)

As before different q on these rows are their genuine unique least factor, and different d are the exact selected low product. Thus this is a distinct-root lower with the original positive weights, not an incidence lower for deliberately repeated prime labels. We do not claim the same relative lower for an arbitrary sparse q subfamily that concentrates on incompatible pairs.

External analytic input: the same Dirichlet GRH, ordinary linear sieve, and independently verified R103/R107 vector-mask and Richert-weight calculation. The new contribution is the actual extra CRT mask and its exact scalar margin; there is no new independent Lean or BFI verification.

## 2. Compatibility and the actual new congruence

For each prime l>=5 up to S0=x^eta, the new exclusion D(n)!=0(mod l) is exactly

    p != c_q(l) := 2sigma q-2 (mod l),

since q is a true prime greater than S0. The old opposite roughness test for n is p!=-2(mod l); the two residues are distinct since l does not divide q. The new residue may be 0, in which case it is already excluded by the true pprime gate; it may also equal 1, the old unselected predecessor bad residue. On an unselected prime where the old mask is present the coinciding bad roots are just one event, not two independent events.

If l|d or l|a, the selected exact base p==1 mod l makes the new exclusion automatic unless c_q(l)==1, in which case that particular base q,d,a has no compatible rows. This is precisely the stated compatibility condition. The restrictions at 2 and 3 are automatic, since n==sigma mod6 and D(n)==-sigma mod6. No large prime-model root has been introduced in this mask.

For a fixed d,a and selected l|da <=x^eta, the offending q are in one reduced residue modulo l (and the prescribed sign modulo 6). Ordinary Brun--Titchmarsh on the polynomial-high q interval, with fixed margin eta<1/8, bounds the reciprocal mass of this class by O(1/l) times a bounded constant, uniformly. For example split into dyads Y..2Y with Y>=x^(1/8), use the uniform upper O(Y/(phi(l) log Y)), divide by Y and sum over O(L) dyads. Therefore the union over selected l costs at most

    C sum_{l|da} 1/l = o(1),

uniformly: all selected primes are >=L^20 and there are O(L) of them. On the other hand ordinary fixed-residue prime Mertens gives a strictly positive fixed reciprocal mass for each full q-sign band. This proves the aggregate compatibility assertion independently of the actual pprime distribution. It is used only to sum the compatible per-cell lower; incompatible physical cells are never counted as positive.

## 3. Joint model mask with two genuine extra residues

Keep the ordinary target sieve on n, with its possible specified extra prime r as in R107. Condition the CRT principal model on all actual target bad bits Y (the p==-2 residues). The additional predecessor and D(n)-rough conditions can be expressed as a joint exact product mask M': for each small prime let X_l indicate the union of all required extra bad events at that prime.

For an unselected l in the common low range this union consists of at most two distinct reduced residues among p!=0, namely 1 and c_q(l), omitting either if absent or redundant. Both are distinct from the target root -2. Conditioned on Y_l=1, this union is impossible. Conditioned on Y_l=0, its Bernoulli probability is at most 2/(l-2), which is <=2/3 for all l>=5. For unselected l outside the target sieve the bound is even smaller. At selected l|da in a compatible cell the D(n) event is impossible, and the selected square-extra event still has its actual probability 1/l. Across distinct primes the CRT conditional bits remain independent. This explicit union construction is required: treating the two possible extra residues at the same prime as independent would be incorrect.

Take the logarithmic blocks down from max(x^zeta,x^eta) as in R103, with ranks increasing linearly in block depth. On every block the sum of the above conditional hazards is absolutely bounded, and each hazard is <=2/3. The corresponding exact avoidance probability on the block is bounded below by a positive absolute constant, since product(1-p_l)>=exp(-C sum p_l) for p_l<=2/3. The adjacent even/odd Bonferroni expected gap is at most (sum p_l)^h/h!, so the same choice of fixed base rank and increasing block rank makes the full block-product upper/lower gap as small as desired **relative to E[M'|Y] on every target bit vector Y**. Selected pad square conditions outside the block cutoff can be included exactly using their finite expansions, as in R107. Uniform vector lower and upper polynomials are thus available:

    L_(M') U_N + U_(M') L_N - U_(M') U_N
                 <= M' I_N <= U_(M') U_N.

The proof of the relative gap against the signed scalar sieve is exactly the earlier nonnegative block estimate; it applies because the bound on the conditional hazard, not its precise original value, was the only needed input. A new q-dependent root does not by itself permit any use of BFI, but the principal CRT products here are literal fixed q arithmetic progressions.

Let P' be the probability of the exact joint extra mask in the reduced selected base model. Independent local products give the uniform positive lower

    P' >= c * P_d prod_{l|a}(1-1/l)/(eta L).                (3)

Indeed in the compatible cell the extra D(n) root either is already excluded, is impossible, or costs at most 1/(l-2) in conditional probability after the original predecessor exclusions. Multiplying 1-1/(l-2) over l>=5 up to x^eta gives a positive constant times 1/(eta L). This is a lower only; overlapping exclusions can reduce the cost on some q.

Under the exact joint mask M', the true conditional target n density at an unselected l in the low range is 1/(l-1-nu_l), where nu_l in {0,1,2} is the actual number of distinct additional forbidden reduced roots. At selected l|daq and l=2,3 the n bad root is impossible; at remaining primes beyond the two small cutoffs the usual g(l)=1/(l-1) applies. Thus for all fixed polynomial sifting cutoffs used in R107, chosen larger than both small cutoff exponents, the dimension-one products are

    V_(d,a,q)'(t) ~ K_(d,a,q)/log t,

with the same positive local constant K_(d,a,q) for the different cutoffs t of that cell. The constants are bounded above and below uniformly: the possible O(1/l^2) density differences are summable (at l=5 the denominator still has at least two reduced classes), and the missing selected high prime Euler factors are uniformly harmless. The actual new prime q is beyond both small cutoffs. This product assessment also holds when the upper term with specified r has a shortened fixed-polynomial roughness cutoff, by choosing the extra cutoff eta below the minimum such exponent in R107.

## 4. Actual AP remainder and preservation of the old positive scalar sign

Each monomial of the block mask is supported on additional squarefree prime products of height <=x^(C_h max(zeta,eta)+o(1)), where C_h is fixed after choosing the desired relative block-gap accuracy. Expanding a union of two distinct congruence roots costs at most 2 choices per involved prime. Products of these literal congruences therefore produce at most 2^omega(e)=x^o different reduced residue choices at a given index e, and the usual O(H) block coefficient bound and divisor multiplicities are also x^o. Selected square events simply insert the designated extra prime exponent, and prescribed pad square expansion pays at most the additional exponent rho, as before. Incompatible combinations are zero. This carefully retains each real residue; it does not treat the union as a single arbitrary residue without paying its representation multiplicity.

Fix d,a,q. Dirichlet GRH gives the actual root true-prime log-weighted count in each reduced AP with error O(sqrt(x)L^C), uniformly. Use R107's scalar level D=x^(3/8-epsilon_1), and the same weighted sum over specified r, each upper's remaining index budget D/r. The total number of true residue/index terms is at most

    D x^(C_h max(zeta,eta)+rho+o(1)),

so their absolute error is

    O(x^(1/2) D x^(C_h max(zeta,eta)+rho+o(1))).

The main for this cell has the same fixed prime q divisor cost, true local factor P', and target V'(z), with z=q. By (3) it is at least the R107 main times c/(eta L), which is only an additional logarithmic loss. Choose the fixed cutoffs and pin-height margins so that

    delta + theta_d + C_h max(zeta,eta) + 2rho < epsilon_1,

where log d<=theta_d L+o(L). This leaves a strict fixed power margin on each true per-cell progression expansion. The order is: fix the positive limiting scalar margin below, fix sufficiently small scalar losses and epsilon_1, fix the block accuracy/rank constants, then choose delta,zeta,eta,rho sufficiently small. The exact predecessor profiles are still within their established parameter scope.

Use exactly the actual squarefree Richert weight of R107 on n:

    W(n)=6/5 - sum_{q<=r<q^(5/2), r|n, r prime, r!=q}
                         (1-log r/log(q^(5/2))).

After the same real square deletions, W(n)<=0 for Omega(n)>=4. The lower and weighted upper scalar estimates, with the genuine additional CRT mask, have all the same normalized ratios as there, because the common K_(d,a,q) and exact positive mask P' factor out. Thus their limiting signed coefficient is unchanged:

    (6/5) log(2)/3 - integral_1^(5/2)
                             (1-2v/5) dv/[v(3-v)]
                   = log(2^13/5^5)/15 > 0.

There is no cancellation of a negative leading term hidden in the new mask: its block approximation loss was relative to every target-sieve conditional model, and (3) only reduces the positive reference scale. With the chosen fixed small scalar and block errors, the actual signed lower remains a positive multiple of that genuine reference.

The raw integer deletions where q|n or some r^2|n, r>=q, have at most O(x/q^2+sqrt(x/q)) possibilities for each q before any d,a restriction. These are power-small after the same small selected pin choices, even with the extra logarithmic loss of (3). Removing their positive possible weight is safe. Dividing the log-prime lower by L proves (1). The resulting genuine rows have n as asserted and D(n) with no factors <=x^eta exactly, because the vector mask was the literal physical integer condition. Summation using the compatible harmonic lower of section 2 proves (2).

## 5. What is new, and what remains separate

This is a positive compound almost-prime statement on the *actual* parent prime support with moving exact low predecessor weights: after removing a genuine high least prime, the residual has at most three true prime occurrences and polynomial roughness, and **its correctly oriented other integer** is simultaneously polynomial-rough. The latter also has a bounded number of prime factors by size. The source provides a real next local arithmetic structure, not just a congruence compatibility model.

The original R107 n<=3 bound on the number of factors does not get weaker to accommodate this extra condition, because its exact positive scalar margin survives with only the additional logarithmic main loss. However it does not become n<=2, and we neither know that n itself is prime on a positive portion nor that D(n) is prime. The stronger uniform BFI one-pin P1/P2 residual supply uses a fixed progression residue, whereas the new p==2sigma q-2 mod l forbidden class varies with q,l. The GRH per-cell relative argument here must not be inserted into that larger summed modulus level just because its polynomial cutoff is small. An extra genuine beyond-half signed comparison with these simultaneous varying classes would be needed to make that combination. No new twin endpoint, prime-only extraction, or proof of ordinary Collatz is claimed.

