# A strict three-or-four-factor lower bound with two real least-prime bands at the hard roughness cutoff

This improves the aggregate ordinary two-band 3--5 output of R113, on narrower fixed bands. The improvement is obtained by increasing BOTH the directly sifted two-/three-pin levels and the genuinely switched prime-product level using Pascadi's fixed-residue convolution bounds. No GRH is used. Unlike R113, the argument does not allow arbitrary joint weights on the two pinned primes, so it does not claim near-full per-pair supply. It also does not retain the rare exact predecessor profile. In particular it proves neither a prime-pair lower bound nor either individual parity alternative of its conclusion.

## 1. The physical statement and positive bookkeeping

Let L=log x; count actual primes p in (x/2,x-2]. Choose the fixed exponent bands

    .125000000 < log q1/L <= .125000001,
    .125000002 < log q2/L <= .125000003,
    z0=.125000004, y0=.208333334, Q=.250000004.

All the decimals here are rational constants. Let z=x^z0, y=x^y0. There are >> x/L² distinct true p with

    p+2=q1 q2 n,   n squarefree,   P^-(n)>=z,   1<=Omega(n)<=2,   (1)

and with q1q2n squarefree. In particular the entire neighbor has exactly three or four prime factors and its two least actual prime factors are in the indicated disjoint bands. Their exponents exceed 1/8. The very small but FIXED band widths are chosen for a strict coefficient margin; the implicit lower constant is not claimed practical.

Write b=q1q2, H=sum_(q1,q2)1/phi(b), and K=lim_(t->infty) log(t)prod_(3<=l<t)(1-1/(l-1)), so H tends to a positive constant. Use

    M = x K H/(2 L²)

as count units. Let S0 be the real weighted-by-one count of the records p,q1,q2 for which n=(p+2)/b is z-rough; let S1 count on the same records the number of distinct actual prime factors v of n in [z,y). They are genuine prime-root counts, not Cramer model counts. For z-rough squarefree n, if Omega(n)>=4 then at least two factors lie below y, because z0+3y0>.75 and n<=x/b<x^.75. A sorted genuine triple n=r1r2r3 has positive residual weight (1-#{v|n:z<=v<y}/2)^+ equal to B(n), where B=1/2 if z<=r1<y<=r2, B=1 if y<=r1, and B=0 otherwise. Thus the desired count is at least

    S0 - S1/2 - T,                                            (2)

up to squareful error, with T the count of these same B-weighted triples with p actual prime. The squareful rows cost O(x^.875+sqrt(x)) before primality, times a bounded label multiplicity, since all surviving factors are >=x^.125. There is no 4+ positive remainder in (2); the sorted triple sector is paid explicitly. Desired rows have weight at most one, and b is unique on them.

## 2. Direct prime-AP remainder: actual convolution construction

We invoke the unconditional preprint of Pascadi, [On the exponents of distribution of primes and smooth numbers](https://arxiv.org/html/2505.00653v2), version 2, Definition 5.1, Propositions 4.4 and 5.5 and the proof of Theorem 5.4. We spell out the applicability to the present tagged sieve to distinguish it from ordinary BV alone and from a spurious support-only factorization.

The two capacity functions for the direct prime progressions p=-2 mod b k or b v k are

    B0=.62498, h=.18748,
    B1(t)=.62498   (z0<=t<=h),
    B1(t)=(1+t)/2-.00002  (h<t<=y0),
    g=B0-Q=.374979996.                                      (3)

Use g as the residual sieve-level exponent for S0. Partition [z0,h] and [h,y0] into finitely many fine exponent bins separately. On each bin [t',t] use residual upper level exponent D_v=min_(s in bin) B1(s)-Q-t. Do not span the discontinuity at h; the limiting coefficient is the corresponding piecewise integral. All the modulus residues are the same FIXED residue -2, and moduli are odd. We verify their support at the actual total level.

Write Dwell(D) for the support in Pascadi (5.1): every decreasing prime prefix ending in r satisfies (product preceding primes)*r²<=D. Both standard linear-sieve signs D^+ and D^- at residual level D_r belong to Dwell(D_r). Insert the independent two or three macro-prime labels into the ordered list of residual sieve primes. The resulting full integer belongs to Dwell(D_r times the product of the labels). For a prefix ending in a residual prime, the additional preceding labels multiply the existing bound by at most their entire product. For a prefix ending in a label a, if some residual primes precede it, let r>=a be the last such residual prime. Their product is <=D_r/r<=D_r/a by the original Dwell property, hence the augmented prefix-square product is <=D_r times the full label product. If no residual prime precedes the label, the prefix-square condition holds directly at the TOTAL exponent in (3): for S0 the maximum label exponent sum with one copy appended is <=.375000007, and for S1 it is at most max(2y0,y0+.375000008)<.584. The latter is below even the high-sector minimum total .59372. This checks the actual combined support, including positions of residual primes among the two narrow band labels.

Let t1>=t2>=t3 denote the largest three prime heights of this combined literal. For S0 the first two heights lie in [.125,z0], because of the two actual labels. Therefore the allowed exponent in Pascadi (5.8) is at least vartheta(t1+t2)>=.624999988, where vartheta(t)=min((1+t)/2,(2-3t)/2). If there are just two high prime slots, append a small dummy prime solely to exhibit the factorization (its prefix-square condition is trivial since the two actual labels have product <=x^Q); apply Proposition 5.5, and remove the dummy from its factor afterwards. It is not an extra divisibility requirement. For S1, the leading height is log v/L (unless tied at the endpoint z0), and the next two lie in [.125,z0]. If v is in the low sector up to h, use the term psi(vartheta(t2+t3),2t1+t2+t3) from the maximum (5.8). This term is available because

    vartheta(t2+t3)>=.624999988,
    2t1+t2+t3<=.624960008.

If v>h use just vartheta(t1)=(1+t1)/2. Also t1<1/4 throughout. Thus in every case (3) leaves a uniform fixed strictly positive slack for Proposition 5.5 including its small delta parameter. These are the actual exponents of each literal, not a level deduced from the total size alone.

Here are details of the required programmable variant of the *residual* sieve weights. They are included because merely knowing every individual modulus can be packed would not suffice. Choose a fixed auxiliary low-divisor exponent much smaller than the positive slack just described and a still smaller low-prime cutoff x^u. On the low primes use the ordinary fundamental-lemma upper, lower polynomials U_l,L_l, of that low divisor level. On the primes >=x^u take standard ordered upper and lower polynomials U_h,L_h using the residual level and cutoff, but test each respective odd/even stopping inequality on the upper endpoints of a finite height mesh (the initial square condition for the lower sign also holds). This preserves the pointwise signs by the ordered Buchstab recursion: omit negative branches for upper, positive branches for lower. At fixed u, letting mesh size tend to zero changes their expectations by arbitrarily little in the bounded high-prime reciprocal model, since the finite stopping inequalities are hyperplanes, and no model mass persists on their boundary. There are a fixed finite number of slots; the mesh is chosen after the low cutoff and slack. The lower sign at the initial prime is not an issue for S0 since 2z0<g. In S1 only the upper sign is needed.

Use U_l U_h for an upper and L_l U_h + U_l L_h - U_l U_h for a lower. These are pointwise valid: U_l,U_h are nonnegative and bound the respective indicators I_l,I_h; writing the lower as U_l U_h-(U_l-L_l)U_h-U_l(U_h-L_h) gives <=I_l I_h by (U_l-I_l)(U_h-I_h)>=0. The high-model comparison is especially simple. On the low-surviving rows the full ordinary standard polynomial at the residual level is precisely its high restriction, whereas the full lower is nonpositive on all other rows and the full upper is nonnegative on them. By model independence it follows that

    V_l E L_h >= V(z) f(s)+o_mesh(1)*V_l+o_x(V(z)),
    V_l E U_h <= V(z) F(s)+o_mesh(1)*V_l+o_x(V(z)).

Here V_l is the low-prime product and expectations for high primes obey the independent density 1/(l-1). The arbitrary small fixed low fundamental-lemma relative errors and mesh errors therefore give f(s)-epsilon and F(s)+epsilon at the full cutoff. For the lower, E L_h is positive in our range and one can drop the favorable (E U_l-V_l) E L_h term. Fix all approximation parameters small enough to consume the strict margin in section 4, before letting x tend to infinity.

For each fixed admitted high bin vector, including the displayed macro-label slots, choose a representative literal with those bin heights. At every Type II row height N in the range of Proposition 5.5, its witnessed factorization gives a partition of that vector's fixed slots. Use this SAME partition for the entire bin vector. The upper endpoints inflate its capacities only by x^(mesh times fixed slot count), absorbed by the strict (5.3) margin. Attach a low sieve divisor wholly to the first factor, again using the reserved strict margin. Thus each coefficient is a sum of genuine convolution terms whose factors are independently bounded by divisor powers and lie in three capacities satisfying the strong (4.15). If a bin is repeated, multiply the ordered slot convolution by the reciprocal factorial of its multiplicity in counting squarefree values; macro-label slots are distinguished and the residual slots alone are permuted. Equality of actual prime values across slots changes the estimates by only a power-small error. Indeed all such repeated high primes exceed x^u, and the raw count for a product modulus d is O(x/d+1); summing repeated-value terms gives O(x^{1-u+o(1)}+x^{.625+o(1)}), also for the density main. The independent low divisor factors contain no such high primes. This justifies converting the ordered-slot weights to divisor coefficients without an independence assumption on equality of prime labels.

Finally use precisely the prime decomposition in the proof of Pascadi Theorem 5.4 (which follows Lichtman Proposition 5.4 in arXiv:2109.02851v2). In that proof the finite-prime-interval coefficient sequences need programmable factorizations for each N; the other smooth-factor cases depend only on the total modulus height and divisor bounds. We have just supplied these factorizations for every such N, with room for the low divisor as in Lichtman Lemma 5.3. Equivalently first restrict the prime input to P^-(n)>=x^(1/(log log x)^3), which is automatic for the actual slab primes, and expand Lambda by the same Heath--Brown identity of order three (the restriction remains on EACH factor in a product split; prime powers cost a power-small total by the ordinary divisor bound). Place its factors on dyads, and apply Proposition 4.4 when one factor has height in [x^(2delta),x^(1/3+delta)] (the SW and rough cutoff conditions are those of the original proof). If all factors outside the tiny x^(2delta) range are larger than x^(1/3+delta), there are at most two of them and they are smooth factors of the identity. The one/two large smooth-factor estimates used in Pascadi Theorem 1.3/5.4 apply unchanged; the product of the remaining factors is x^O(delta). No new Type I/II input is assumed here. Summing the fixed bin vectors and the dyadic log losses with arbitrary prior log-saving yields the prime-AP signed remainder O_A(x/L^A). The same proof handles the two ends of the prime slab. In particular we did not replace the true shifted-prime count by an unchecked model or assert an individually uniform progression result at polynomial moduli.

For the totient main, the overlaps of q1,q2,v with a residual prime cost power-small error as above (they are polynomially large); otherwise phi(b v k)=phi(b)phi(v)phi(k). The same statement applies to b k. All labels are in disjoint physical ranges except the residual bin coincidence just paid. Thus the common model product is K/log z. Ordinary PNT and prime reciprocal sums over the fixed bins then yield, in units of 2exp(gamma) M,

    S0 lower -> log(g/z0-1)/g,
    S1/2 upper -> (1/2) integral_(z0)^y0 dt/[t(B1(t)-Q-t)].    (4)

Here g/z0 is in (2,4) and every S1 residual upper parameter is in (1,3). These are the exact linear-sieve f and F branches, respectively. Use the upper Riemann limit for the subtracted coefficient, with t at the upper bin endpoint in the residual level. All approximations in (4) have arbitrarily small fixed errors.

## 3. The improved actual switched triple price: do not fix b in the switched level

Before testing the primality of p=b r1 r2 r3-2, retain the actual q1,q2 and sorted true r1,r2,r3 and the genuine weight B(r1r2r3) of section 1. This is a true FIVE-prime product source, with q1 selected as the small variable of the switched convolution. The second sequence is the true q2 times triple product, including its order, cut, and bounded B weight. It is divisor-bounded; the weight is independent of q1. The small variable q1 lies in a full actual prime interval, has the SW property and is supported well above Pascadi's subpower rough threshold. On dyads the actual slab for this product is (x/2+2,x]. Its separation is exactly the one used in Pascadi Proposition 4.5. The fixed forbidden residue is +2 in the product modulus. Thus the ordinary programmable upper linear-sieve support of total level exponent b_s=.59998 is allowed by Pascadi Propositions 5.2 and 4.4, since the small row has height .125000000... and all fixed exponent inequalities have room. Use the genuine finite-bin linear upper construction of Section 2, now without extra macro primes in the moduli (or the standard Iwaniec form of Pascadi definition 5.1). This applies the convolution estimate on the actual bare source, not on an arbitrary weighted subset of the chosen SW row q1. Section 5 explains how to place an arbitrary weight on the OTHER band without changing this property. The principal unit corrections are power-small, because each of the five prime factors has fixed positive exponent: fixing a shared prime gives a factor 1/p in the bare product count, and the reciprocal modulus sum gives another 1/p. All multiplicities are bounded. Sieve the root p=product-2 to x^(b_s/3) with level x^b_s; every actual prime root survives. The upper coefficient for this step is (2exp(gamma)+epsilon)K/(b_s L).

For any fixed actual b let E=1-log b/L, Y=x/b. The ordinary PNT over the last genuine triple prime, with prime reciprocal integration over the other two on compact positive heights, gives the weighted bare cardinality (Y/(2log Y))(I(z0/E,y0/E)+o(1)), uniformly over E in [1-Q,.75]. As in R110,

    I(Z,W) = (1/2) integral_Z^W log((1-t-W)/W) dt/[t(1-t)]
                         + integral_W^(1/3) log((1-2t)/t) dt/[t(1-t)].

This is the actual sorted triple integral (the large prime height is 1-t-u, the medium height u is integrated from max(t,W) to (1-t)/2 in the corresponding weighted region). All exponents lie in a fixed compact positive region, and the order-boundary zero-volume strips can safely be removed in estimating the ordinary PNT main. The bare mass is summed over both actual label primes. That mass times the genuine switched sieve coefficient bounds T. Dividing by 2exp(gamma) M gives the normalized upper

                     I(z0/.75,y0/.75)/(b_s*(1-Q)) + epsilon.     (5)

Indeed I is nonincreasing in Z,W in its positive triple-volume formulation; use the maximal E=.75 for its numerator and minimal E=1-Q in the denominator. Also phi(b)/b=1+o(1). The key improvement over per-b ordinary BV is that the sieve level in the root variable now has logarithm b_s L, NOT (1/2) log(x/b). The actual small prime q1 is simultaneously averaged as the SW row to obtain this improvement. An arbitrary joint q1,q2 weight or a fixed b is not allowed by this argument.

## 4. Rational margin certificate and conclusion

For the first integral (4), note that the part below h has denominator t(g-t), and the high part has denominator t(a-t/2) with a=.5-.00002-Q. Thus the two pieces have explicit endpoint logarithms. The companion rational script `verify-two-band-four-factor-margin.py` verifies

    S0 normalized lower >= 1.8482775634
    S1/2 normalized upper <= 1.2730909400
    I normalized numerator upper <= .2575398673
    switched upper (5) <= .5723298970
    final margin >= .0028567264 > .0027.

The script uses the positive series for log v in u=(v-1)/(v+1), with 24 terms and simple geometric remainder, rounding the lower and upper results outward. For I's two integrals the respective integrands are positive decreasing on their ranges (logarithm numerator decreasing, denominator t(1-t) increasing); the 4096 left rectangles in each interval are therefore rigorous uppers, not numerical quadrature guesses. All constants and grid endpoints are rational in the script. Choose all fixed analytic bin and fundamental-lemma approximation errors strictly smaller than half the certified positive margin. Then (2) is >=c M-O_A(x/L^A) for c>0. Since H tends to a fixed positive number and every retained record is unique per actual p, this proves the claimed >>x/L² squarefree supply of (1).

The new result is exactly an aggregate genuine 3-or-4-factor supply at the original hard roughness threshold, with two prescribed very narrow disjoint bands of actual least factors. R108/R113 retain a stronger near-full per-pair quantifier on wider bands and so are not superseded as uniform results. R110's single-band 2/3 alternative is also a different population. Neither parity alternative here is separately bounded below; we have not assumed that a prime or semiprime residual has independently positive density. The remaining step to true twins on the full original rare predecessor carrier is still open. The proof takes Pascadi's unconditional theorem as a primary analytic input; it is not a Lean proof or an external novelty claim.

## 5. One-sided arbitrary weights and the genuine positive-degree pair graph

The proof is in fact uniform in either one of the arbitrary weights 0<=w_1(q1)<=1 or 0<=w_2(q2)<=1 separately. In section 2 place the chosen weight directly on that identified independent prime slot: the three-factor partition never separates a slot from its coefficient. The factorability and all signed remainder bounds are unchanged, and only the density measure H is changed to the corresponding weighted harmonic mass. In section 3 take the OTHER unweighted band as the SW small prime row; the weighted prime label lies in the remaining product coefficient along with the sorted triple. That coefficient is still divisor-bounded, independent of the SW row, and gives the same model bound (5) relative to the weighted harmonic mass. The uniform relative fixed-accuracy PNT model errors and absolute O_A(x/L^A) errors are distinct; in particular they apply even when the selected individual weight has very small support. Consequently the lower estimate takes the form

    at least c x/L² sum_(q1,q2) w_i(q_i)/phi(q1 q2) - O_A(x/L^A),

uniformly over either single chosen weight, with the same fixed c>0. Use the indicator of the actual exceptional q_i for which the number of desired records (summing the other label) is below c x/(2(q_i-1)L²) times the full other-band harmonic mass. The displayed inequality proves that those exceptional q_i have harmonic mass O_A(L^-A) for every fixed A after relabeling A. The two one-sided statements hold simultaneously as two separate conclusions. Neither permits arbitrary JOINT weights w(q1,q2): those two prime slots might land in different modulus convolution factors in the direct step.

There is also a genuine positive-degree pair graph on these same actual bands. Let the edge q1,q2 be present if the number of distinct roots (1) is at least c' x/[phi(q1q2)L²], with c' small fixed. For every individually fixed pair b=q1q2 the classical two-dimensional upper sieve bounds its number of such roots by C x/[b L²] uniformly. Indeed n varies over an interval of length comparable to x/b, n has no prime factor below z, and bn-2 is an actual prime. At odd primes below x^kappa, for sufficiently small fixed kappa<.125, the two forbidden affine roots 0 and 2/b are distinct, with b a unit; modulo 2 only the standard one-root restriction remains. Choose the elementary fixed-small-power Selberg upper level in this long interval, with the usual dimension-two product; the CRT remainder is absorbed in its polynomial length x/b>=x^(1-Q). There is no uncontrolled b-dependent singular factor, since its two prime factors exceed the sieve cutoff. Thus the one-sided lower for a nonexceptional q_i, compared with the uniform pair upper, implies that its adjacent edges meet a fixed positive FRACTION of the other band's harmonic mass: nonedges contribute at most c' in these units, edges at most C, while the row lower is bounded below independently. Both sides have all but inverse-log exceptional harmonic mass of such positive-degree vertices. This is stronger than aggregate existence, but weaker than R113's near-full PAIR estimate, and no all-pair positivity, fixed parity, or selected exact predecessor history is inferred.
