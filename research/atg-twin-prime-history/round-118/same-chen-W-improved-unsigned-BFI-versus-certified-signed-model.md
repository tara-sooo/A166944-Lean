# A stronger true-prime lower for the *same* Chen certificate, exceeding its ordinary signed model

This is a concrete improvement of the principal signed-comparison strategy. We keep the old actual Chen weight W exactly, including its negative one-half contribution on the switched three-factor class. No additional marked or low-profile restrictions are put on the mother population in this first result. We improve just one **ordinary upper coefficient** using the classical fixed-residue BFI theorem on a proper subinterval of the small-factor pin. The resulting actual unsigned positive lower strictly exceeds an independently certified upper bound for the ordinary Cramer-model value of the signed coefficient mu W.

Consequently, **one relative one-sided comparison of the actual signed W with its ordinary model, for the true parent prime on this same carrier**, with a fixed strict error allowance, would now suffice for a positive twin-prime lower. Neither a new beyond-half lower sieve nor zero Mobius correlation is necessary. That signed transfer is still unproved. The ordinary improvement and the certified model gap below are separate from it.

Analytic inputs for the unsigned result are the classical published two-sign linear sieve, BFI fixed-residue well-factorable theorem and ordinary half-level prime/triple-product distribution already used in R108/R110. The model calculation below needs only ordinary BV on prime variables at subpower moduli. No GRH is required for these ingredients in the unweighted carrier. There is no assertion of a polynomial predecessor profile extension, full signed comparison or new formal Lean proof of these analytic steps.

## 1. Exact common scalar and normalization

Let x/2<p<=x-2 be the actual true parent primes, N=p+2, L=log x and X0=x/2. The target scalar S0/W uses weight w_p=log p/L and the endpoint convention r<=y for the small factors, r1<=y<r2 for the special sorted triple. We work with counts and half-open cuts after the exact constant-scale alignment explained below. Put z=x^(1/8), y=x^(1/3). Let

    C2=prod_{l>2 prime}(1-1/(l-1)^2),  K=2 C2,
    M=K X0/L².

This is the ordinary twin singular-series count-scale model on this half-slab, not a presumed actual twin count. Define W(N)=0 unless N is squarefree and z-rough, and otherwise put

    W(N)=1 - (1/2) sum_{z<=r<y, r prime, r|N} 1
             -(1/2) B3(N),

where B3 is the indicator of the true sorted triple N=r1 r2 r3 with z<=r1<y<=r2<r3, all three actual primes. This is the original Lewulis/Chen certificate, with the same special triple price, not a new temperature or selected parity definition. On N<=x the squarefree rough integers of at least four factors have at least two of them below y. A three-factor integer has at least one small factor (except the impossible squarefree all-equal cubic boundary); with exactly one small factor the indicated triple subtraction makes W=0. Thus W<=0 on all squarefree actual Omega>=3, and W<=1 on actual primes and P2. In particular

    T1 := # genuine twin roots in the slab
      >= (1/2)(U-J),
    U=sum_{p true prime} W(p+2),
    J=sum_{p true prime} mu(p+2) W(p+2).                    (1)

Indeed W=0 on all square-containing integers, so multiplying by (mu²-mu)/2 is the literal nonnegative odd-squarefree selector. On prime N the contribution is one, whereas every other odd squarefree term is nonpositive. The signed triple price in J is **positive** (mu(N)=-1 on the specified genuine triple): J has +1/2 B3, and not a halved or omitted switched term.

The literal S0 convention with r<=y and r1<=y<r2 differs from the half-open cuts used in the displayed W only when a factor equals the one exact integer y (if it is a prime). There are at most O(x/y)=O(x^(2/3)) real rows divisible by that value; W is bounded on rough rows. The true root weight log p/L is 1+O(1/L) on the half-slab, so we may first prove the constant-margin inequalities for counts and then convert back to this exact weight. To justify the conversion on the natural scale (not merely on all primes), the ordinary two-form upper sieve on p,N with roughness z gives A1<<x/L². Hence the true weighted/unweighted W and Mobius-W differ by O(x/L³) plus the power-small boundary difference. The same conversion for the model uses its ordinary rough-product total O(M) as proved in section 4; a boundary integer count weighted by b_w is at most a log power times O(x/y), also o(M). In particular this comparison gives equality of the constant-scale conclusions, **not an arbitrary inverse-log absolute equivalence** of the weights. All signed comparisons below refer to the original w_p=log p/L and exact S0 endpoint version when used as a final sufficient condition.

Let A1 count the rough N of genuine p (temporarily including squares), A2 count the incidences of a specified actual prime r|N in [z,y) on those same rough rows, and A3 count the genuine p with B3(N)=1. The absolute square discrepancy costs O(x^(7/8)+sqrt x) times a bounded factor-count weight, since every possible repeated factor is >=x^(1/8). It is o(M). Thus

    U = A1 - A2/2 - A3/2 + o(M),

with no change to W. We shall keep A1,A3 and the rest of A2 at the old established ordinary estimates, improving only one interval of A2.

## 2. Ordinary lower and switched upper, unchanged

The standard lower and upper linear sieve for actual root primes, with their ordinary half-level progression distribution, use exact local density g(l)=1/(l-1) on odd primes. Its sieve product satisfies

    V(z) ~ K exp(-gamma_E)/log z.

The prime 2 is harmless, since all large true p and N are odd. Applying the old lower at level x^(1/2-small) gives A1/M >= 4 log 3-small, because f(4)=exp(gamma_E)*log(3)/2. The old weighted upper for A2 pins at that same total level is at most 4 log 6+small in units M; the derivation is the reciprocal prime integral from t=1/8 to 1/3 of 2/[t(1/2-t)]. This uses the upper F(s)=2 exp(gamma_E)/s on 1<=s<=3. All fixed sieve accuracy and level slacks may be taken sufficiently small before x.

For A3 one switches to the **actual** ordinary sorted three-prime product sequence N and upper-sieves p=N-2. The bare total is (I+o(1)) X0/L, where

    I=integral_(1/8)^(1/3) log(2-3t)/[t(1-t)] dt,
    I<=.364.

This is the ordinary three-prime exponent volume of Lewulis's proof (arXiv:1601.02873v4, Section 6), and the same upper used in R100/R102. The accompanying new rational script also independently certifies I<=0.3631764607<.364 by monotone left rectangles with outward rational rounding. The product-side distribution needed is only ordinary BV at x^(1/2-small): split into two actual polynomial-height prime-factor blocks, use primitive large sieve for high conductors and ordinary Siegel--Walfisz on the free prime for small conductors, with the exact slab/order cuts. This is the unweighted version of the independently audited proof in R110 section 3. No distribution of shifted semiprimes or triples beyond half is asserted. Sieve the root form N-2 at cutoff x^(1/2-small), and upper level slightly above that cutoff; F tends to 2 exp(gamma_E). The local product then gives 4 K/L up to a fixed arbitrarily small relative error. All factors of N exceed z; principal correction from a sieve modulus sharing one of them costs O(L^C/z) after summing reciprocal totients, hence negligible. This gives

    A3/M <= 4 I+small.

The old guarantee for U/M was consequently 2(log(3/2)-I) minus the chosen small errors. The new proof retains this actual switched term in full.

## 3. Improve the actual A2 upper only on r in [x^(1/5),x^(1/4)]

Choose a fixed total modulus exponent D1=57/100, strictly below 4/7. Divide the new r interval into ordinary dyads [R,2R), truncating the ends; there are O(L) dyads. In each dyad use the upper linear sieve on n=N/r to remove primes <z, with the genuine level

    P=2R,          K_R=x^D1/P.

Every fixed r in this interval is larger than z, so N z-rough is equivalent to n being z-rough. There is no ambiguous repeated r pin in the lower-prime sieve index k supported on primes <z. The exact progression test is p=-2 mod r k; in particular the residue never depends on r or the sieve index. The principal prime-count factor 1/phi(r k) is exactly 1/[(r-1)phi(k)] because r is outside the sieve prime set. Thus the local product is exactly the same V(z), without replacing any real p by a model.

Here we use the ordinary well-factorable upper sieve remainder sequences at fixed accuracy (Lichtman's 2025 Theorem 2.10, citing Friedlander--Iwaniec, Opera de Cribro, Theorem 12.20), and the classical BFI Theorem 10 for odd moduli, residue -2 and well-factorable weights (also stated as Theorem A in Maynard, arXiv:2006.07088). We verify their factorability after inserting the real r pin.

For a genuinely well-factorable sieve summand lambda of level K_R and the actual r-filter alpha in the dyad with |alpha|<=1, the convolution alpha*lambda is well-factorable of level P K_R=x^D1 up to a fixed scalar. For any split Q1 Q2=P K_R, put alpha on the larger side, say Q2. Indeed K_R>=P at all sufficiently large x since r<=x^.25 and D1=.57>.50. Hence Q2>=sqrt(P K_R)>=P. Factor the genuine lambda at levels Q1 and Q2/P and convolve the latter coefficient with alpha. Each integer at these levels has at most a bounded number of divisors that are genuine band primes >=x^.20, so the convolution costs only a fixed factor in the required sup norm. The opposite orientation is identical. This is actual convolutional well-factorability for every split, not just existence of a factorization of each individual modulus.

The usual notation restricts k to squarefree products of the sieve primes. Completely multiplicative restriction to odd primes <z costs nothing in the above factorization. If a well-factorable remainder convention requires imposing squarefreeness separately, the exact R108 device applies unchanged: expand mu²(k)=sum_{v²|k}mu(v). For v<=L^B the condition at each prime l|v that v_l(k)>=2 is the complement of its two exact values 0 and 1; represent each exact valuation by a normalized finite Fourier sum on a cyclic group of size greater than every occurring valuation. The twists are completely multiplicative and have absolute value one; the l1 cost for v is at most 3^omega(v). Multiplying a well-factorable sequence by each such twist preserves its factorization before the prime-filter convolution. Sum the small-v costs (only a fixed power of L) and invoke BFI at a sufficiently large arbitrary log saving. For v>L^B, bound the true AP discrepancy absolutely by the raw progression size x/(r k)+1 and its reciprocal-totient main. Summing the reciprocals over v²|k gives O(x L^C/L^B); summing the rounding over all r,k and their x^o square-divisor multiplicities gives at most x^(D1+o(1)). Choose B then the arbitrary log precision. This addresses the actual squarefree index without treating arbitrary square restrictions as automatically well-factorable.

Thus in each dyad the upper sieve remainder is O_A(x/L^A), uniformly in the actual bounded prime filter. The same theorem applied to the two slab endpoints gives the half-slab result, since the total level .57 leaves a fixed gap from 4/7 even at x/2. The O(L) dyad summation is absorbed into the arbitrary-log saving.

For r exponent t in [1/5,1/4], the upper parameter is

    s_R=log K_R/log z=(D1-t)/(1/8)+O(1/L),

lying strictly between 1 and 3; at the lower endpoint it is at most 2.96+o(1), so F(s)=2 exp(gamma_E)/s is applicable throughout. Using 1/(r-1) and prime Mertens on these actual dyads, the normalized A2 contribution of this interval is therefore at most

    2 integral_(1/5)^(1/4) dt/[t(D1-t)] + small.

The old large factor exponent outside this interval uses the earlier ordinary upper; no new factorization is assumed there. Subtracting the improvement from the old A2 whole bound gives

    A2/M <=4 log 6 - 2 Delta + small,
    Delta=integral_(1/5)^(1/4)
                   (1/[t(1/2-t)] - 1/[t(57/100-t)]) dt
          =2 log(3/2) - (100/57)log(185/128).

The sign is unambiguous: the larger genuine level reduces the upper subtraction. Combining all three actual estimates, the improved unsigned coefficient is

    U/M >= 2(log(3/2)-I) + Delta - small
          =4 log(3/2)-2 I -(100/57)log(185/128)-small.      (2)

The accompanying entirely rational certificate bounds the fixed limiting lower in (2) strictly above .247675. After the fixed accuracy, scalar half-level margins and o(1) errors are chosen appropriately, we therefore have the actual unweighted true-prime bound

                         U >= .24 M.                      (3)

This is a positive improvement for the **same W**, not a novel lower-bound theorem for the rare moving profile or a claim that another certificate has the same signed model. In particular it leaves the correction -A3/2 unchanged. Since the improved A2 arithmetic uses fixed residue -2, another polynomial/rare predecessor condition cannot simply be inserted into the BFI sum.

## 4. Ordinary arithmetic signed model of the same W

Let w=L^B for any fixed B>0 and use the conventional Cramer surrogate for actual parent prime counts,

    b_w(m)=1_{P^-(m)>w}/[L V_0(w)],
    V_0(w)=prod_{l<=w}(1-1/l),

on the same half-slab. This is the surrogate for the *unweighted* prime-count measure, not an assertion that it equals true prime counts on the hard-rough signed target. Define its ordinary signed sum by

    J_model=sum_{x/2<m<=x-2} b_w(m) mu(m+2) W(m+2).

For the literal S0 weighted comparison multiply the summand by log m/L and use the endpoint convention of section 1. The following actual ordinary product evaluation shows its total absolute rough model mass is O(M), so the weight change is O(M/L) and both displayed coefficient bounds remain unchanged.

We evaluate this genuine integer model using actual ordinary prime products N (not random prime factors). For k=1,...,7 let

    J_k = (1/k!) integral_{t_i>=a, sum t_i=1}
                              dt1...dt_(k-1)/prod t_i,
    A_k = (1/(k-1)!) integral_{a<=t1<y0, t_i>=a, sum t_i=1}
                              dt1...dt_(k-1)/prod t_i,

with a=1/8 and y0=1/3; J1=1 and A1=0 in this model notation (distinct from the actual old sieve quantity A1). Here the integrals are over the first k-1 coordinates of the simplex, the last being 1 minus their sum. J_k is the ordinary k-prime-product mass coefficient, and A_k gives its number of marked small factor incidences. Dividing by k! (or (k-1)! with the distinguished factor) is legitimate for the distinct true prime products: there are exactly that many ordered choices, and repeated high powers have a power-small raw count. The upper bound k<=7 follows from the roughness and N<=x.

For clarity, the ordinary local model factor on every fixed product region above is the common K used in M. Fix k-1 true prime factors with product A, count the remaining true prime in the actual interval allowed by x/2<N<=x, the factor bands and any ordering cut. Its polynomial height is at least x^a. On a reduced residue modulo an odd sieve index e made of primes <=w, the condition N==2 mod e is one genuine reduced class for the last prime (all product factors exceed w). Ordinary BV with maximum endpoint and residue gives arbitrary-log summed error for e<=x^o, uniformly on that polynomial-height interval. Sum over the fixed true prime factors with weight X/A: their total reciprocal mass in the fixed polynomial bands is bounded by a constant depending on k,a. Thus all these real AP remainders remain O_A(x/L^A). The ordinary PNT/Mertens calculation then gives the indicated simplex coefficient, by fixed exponent rectangles or the free last prime integral; a vanishing-width strip of a product/order boundary has o(X/L) mass by the same elementary positive prime bounds.

Expand the parent w-rough model mask by adjacent Bonferroni polynomials of rank C log L. Their exact CRT local density for every prime l odd <=w is 1/(l-1), because N is a true product of larger primes and occupies reduced classes. The corresponding product gap is arbitrarily inverse-log-small relative to the model scale (factorial tail with hazard sum O(log log L)); the actual moduli w^(C log L) are subpower, so the preceding ordinary BV estimate pays all remainders. The prime 2 is already excluded since N-2 is odd. The local ratio is

    prod_{3<=l<=w}(1-1/(l-1))/V_0(w) -> K.

Consequently multiplying by b_w on each genuine product pattern gives M times its simplex coefficient, with o(M) error. The model special triple coefficient is precisely I as above. None of this counts actual genuine parent primes on these product patterns; their signed transfer is the remaining analytic input.

Put W_k=J_k-A_k/2, except W_3=J_3-A_3/2-I/2. Then

    J_model/M -> j_* = sum_{k=1}^7 (-1)^k W_k.             (4)

The sign of the special triple term is correct: its contribution to j_* is +I/2. It is **not** dropped from the signed sum. In fact W_3=0 almost everywhere on the exponent simplex, directly by the pointwise Chen bookkeeping (three factors all at least 1/3 or all below 1/3 can only be on the null boundary or are impossible). Also W_k<=0 for k>=4. The k=1 term is -1, and the k=2 term is exactly (1/2)log14, since J2=log7 and A2=log(7/2). Hence rigorous enclosing inequalities are

    -1+log(14)/2+W4+W6 <= j_*
                       <= -1+log(14)/2+W4-W5-W7.          (5)

The first ignores only nonnegative contributions; the second ignores W6<=0. These identities and signs retain all genuine parity effects of the old W.

## 5. Independent rational coefficient certificate and the new strict gap

The accompanying self-contained script certify-same-W-margin.py proves the following strict rational inequalities, independently of floating-point quadrature:

    old guaranteed unsigned coefficient < .10;
    .12 < j_* < .21;
    new limiting guaranteed unsigned lower > .24;
    difference between certified lower and certified model upper > .03.

For reproducibility the grid is D=1200 (both 1/8 and 1/3 align), and B=10^6 is the rational rounding denominator. On a free-coordinate bin [j/D,(j+1)/D], replace 1/t below by floor(B D/(j+1))/B and above by ceil(B D/j)/B. For a tuple of k-1 bins with sum of indices S, the last coordinate lies between (D-S-(k-1))/D and (D-S)/D. Upper counting includes every box that can have a valid last coordinate and uses its smallest feasible value (at least a); lower counting includes only boxes wholly valid and uses its largest value. Products of the resulting positive rational bounds are summed by **integer discrete convolution of the k-1 free indices**. The volume division is D^(k-1) and the appropriate factorial. Marking t1<1/3 simply truncates its first free-bin list. Thus every returned J_k,A_k interval truly encloses the simplex integral; partial boundary boxes are never taken as full boxes in the lower.

The script then applies (5); for logs it uses the positive atanh series with an explicit geometric rational tail. To check the old guaranteed coefficient upper it lower-bounds I by monotone right rectangles and the even alternating log expansion; an independent finer monotone left-rectangle enclosure with outward rational rounding certifies I<.364 for the new unsigned bound. The new lower uses the already certified I<=.364 and the rational lower/upper series for the two logs in (2). Every inequality is a Fraction assertion. The illustrative enclosures from the run are

    .12866674586756 < j_* < .20088415356500,
    new fixed unsigned coefficient > .24767523741738.

The actual asserted bounds are the rational tests, not the printed decimal truncations. In particular, for large x after choosing fixed errors appropriately,

    true U >= .24 M,            ordinary J_model <= .21 M. (6)

This is a genuine improved gap absent from using only the old Pe/P2 Chen guarantee: that guarantee lies strictly below even the rigorously bounded ordinary signed model value. The new proof changes the real unsigned coefficient, not the model's W or the count of true twin rows.

## 6. The precise remaining signed comparison

It now suffices to prove any one-sided physical comparison such as

    sum_{p true prime in slab} (log p/L) mu(p+2) W_S0(p+2)
                         <= J_model,S0 + .02 M              (7)

for arbitrarily large slabs, with the **same exact ordinary W**, the same unweighted parent prime gate, and the same normalization. By (1),(6) and the just-proved natural-scale alignment, (7) would give a weighted true twin lower >=.005 M>0 for all sufficiently large such slabs (or a slightly smaller fixed margin if rounding all choices together); the weights are at most one, so this is also a count lower. This is a new explicit margin: an actual signed error merely controlled to a fixed natural fraction suffices. One need not demand arbitrary-log cancellation, exact P2 model law separately, or a new .61 lower sieve distribution theorem.

But (7) has not been established. In particular the hard N-rough mask and its special triple term belong to the complete signed scalar; a low-factor Mobius amplifier on N vanishes on its hard support, and transferring a rough-prime model in an ordinary unweighted test at its larger absolute error is insufficient. The model calculation is not an actual prime-parent sign calculation. The two-factor/three-factor genuine controls and positive Cartesian boxes likewise do not imply (7).

This result preserves the actual main arithmetic objective: improve the real unsigned W to a coefficient that would compete successfully against the ordinary model of **its true signed W**, and identify exactly one missing one-sided signed comparison. It neither asserts that comparison, nor solves twin primes, nor makes an ordinary Collatz convergence claim.

