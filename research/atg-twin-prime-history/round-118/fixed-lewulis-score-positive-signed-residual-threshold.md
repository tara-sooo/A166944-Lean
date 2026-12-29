# A positive allowance for the actual signed residual of the fixed Lewulis score

The physical source, rough cutoff, and the three coefficients of the score are unchanged from R115. This note improves the *quantitative sufficient threshold* on the same unestimated true Möbius sum. It does not assume any Möbius cancellation, and does not prove twin-prime positivity. There are three independent stages: classical BFI on prime progressions with the original BV switched term; the classical Wu product extension; and modern Pascadi refinements. Neither Dirichlet GRH nor a varying predecessor congruence is used.

## 1. Exact signs and natural unit

Let L=log x, z=x^(1/8), y=x^(1/3), and take actual primes p in [x/2,x-2] with weight w_p=log p/L. Write N=p+2, impose squarefreeness of N and P^-(N)>=z, and denote this common true-row indicator by R(N). On that population let k(N)=#{prime q|N:q<=y}, and let t(N) indicate the sorted genuine triple N=q r s, z<=q<=y<r<=s. The fixed score is

    W(N)=R(N)(1-k(N)/2-t(N)/2).

Use the unweighted-by-log natural dyad unit S=Pi_2 x/L² where Pi_2=prod_(l>2)(1-1/(l-1)²). In this note define

    A1=sum_p w_p R(N),   A2=sum_p w_p R(N) k(N),
    T=sum_p w_p R(N) t(N),
    D0=sum_p w_p R(N) mu(N),   D1=sum_p w_p R(N) k(N) mu(N),
    H=D0-D1/2.

Here all sums are on the SAME true p slab. Then the actual fixed C=sum w_p W and D=sum w_p W mu(N) satisfy exactly

         C=A1-A2/2-T/2,
         D=D0-D1/2+T/2=H+T/2,
         C-D=A1-A2/2-T-H.                                  (1)

In particular the triple sign in D is PLUS, because t=1 implies mu(N)=-1 on the squarefree rows. This is not the sign of its coefficient in C. If k=1 and t=1 then W=0 exactly: the corresponding terms of H and +T/2 in D cancel. On odd composite squarefree N, W<=0: any N with >=4 prime factors must have at least two factors <=y; a triple has k>=1, and if k=1 then t=1. On a prime N, W=1. On even Omega squarefree rows, 1-mu(N)=0. Thus (1-mu(N))W/2<=1_(N prime), and w_p<=1. The true number of twin pairs in this slab is at least (C-D)/2. No equality between the score and exact P<=2 membership is used.

The primary source is Lewulis [Chen primes in arithmetic progressions, v4](https://arxiv.org/html/1601.02873v4), Lemma 1.5, (1.2)--(1.9), §§4--6. The numerical coefficients 4.394,7.168,1.456 are obtained respectively from (4.5), (5.6), (6.5)--(6.6) on natural unit S, after translating log-prime weights to w_p. There is a common factor-two discrepancy in the printed unit of (1.6)--(1.8): those lines give Pi_2 x/(2 phi_2(q)log x) while the displayed main-term formulae at q=1 give twice that coefficient normalization. Indeed log z=L/8 and (4.5), (5.6) give 4log3 and 4log6 times Pi_2 x/L in the log-prime version. The triple upper is 4*.364 in the same unit. We use the §4--6 formulae on S throughout, NOT a half-sized upper bound from the printed early units. This repairs normalization without altering the genuine positive C margin >=(.082-o(1))S. If one wants to use those three same bounds in C-D, (1) gives only

       C-D >= (-.646-o(1))S-H.                              (2)

Thus the old bound with a negative triple half left unpaid would not yield a positive residual allowance. The improvement below pays the full triple coefficient of (1).

## 2. Classical prime-side BFI improvements, without any switched-level improvement yet

In bounding the positive quantities A1,A2,T we may first drop squarefreeness and then remove squareful rows at O(x^(7/8)+sqrt(x)) total: on a z-rough row any square prime divisor is >=z, and k<=8 and the literal sorted triple has bounded representation count. This is o(x/L^A) for every fixed A, so the normalization in (1) is unaffected. The exact signed definitions themselves retain squarefreeness.

Put B=.5709<4/7. Use the classical Iwaniec well-factorable linear sieve, in the standard form quoted in Lichtman [A modification of the linear sieve, and the count of twin primes, v2](https://arxiv.org/html/2109.02851v2), Theorem 2.10. Its remainder is a fixed finite sum (for fixed accuracy) of well-factorable coefficients. Invoke BFI (Acta Arith. 156 (1986), Theorem 10), also stated in Maynard arXiv:2006.07088 and Wu (1990) Lemma 4. This is for prime APs to a fixed nonzero residue. The residue here is -2, moduli odd. Partial summation of the ordinary prime form applies to the slab with w_p=log p/L, giving density parameter x/(2L)(1+o(1)). The fixed slack in exponents allows the same estimates at both slab endpoints; arbitrary log precision pays the log factors from partial summation.

A1 uses level x^B without any macro prime label. The ordinary dimension-one product is

    V(z) ~ 2 Pi_2 e^-gamma/(log z).

For s=B/(1/8)>4, standard f(s) obeys (sf(s))'=F(s-1) and F(u)>=2exp(gamma)/u; hence sf(s)>=2exp(gamma)log(s-1) by integration from 2. This inequality, not a purported equality beyond s=4, suffices. The lower coefficient in units S is therefore at least

       c1= 2/B * log(B/(1/8)-1) > 4.4553546130.              (3)

For A2 first sum q in [z,x^(.2854)] over finitely many fixed fine exponent bins. For a bin theta'<=log q/L<=theta use the residual upper sieve at level x^(B-theta), with cutoff z, on the actual q-divisible rows. This fixes the residual coefficient independently of the individual prime q. Its convolution with the full prime-bin indicator in q is genuinely well-factorable at level x^B: in any split of capacities, the larger side has exponent >=B/2>=theta because theta<=.2854<B/2. Put the whole q prime slot on that side and split the residual coefficient between the remaining capacities. Convolving with the q slot costs only a bounded divisor count, because q has height >=.125 and the total modulus height is <=B. Thus the signed BFI prime AP error for qk at fixed residue -2 is O_A(x/L^A), including the actual bin. By construction any q>=z is coprime to the residual sieve k on primes <z, so the product totient density is exact. On the remaining q∈(x^.2854,x^1/3] use ordinary BV at total level x^.4999, with all actual q and residual k summed. Each modulus can appear only a bounded number of times as qk, q>=z. Uniform arbitrary log error also absorbs any fixed bounded divisor factors by the usual truncation and divisor moments.

For precision about notation in the well-factorable remainder sums: if the individual summands of Theorem 2.10 are not already restricted to squarefree odd residual k with all prime factors below z, the completely multiplicative support mask for the odd/primes-below-z part preserves factorability. Impose squarefreeness by mu²(k)=sum_(e²|k) mu(e), treating e<=L^B0 via the exact valuations 0,1 exclusion as a finite Fourier expansion on a cyclic group of length >1+log_2 x (coefficient absolute sum <=3^omega(e) for each e). Each Fourier multiplier on k is completely multiplicative and preserves the indicated independent convolutions. Summing the divisor e and coefficient costs is a fixed log power. For e>L^B0, use the raw counts x/(qk)+1 (or x/k+1 in A1) and the bounded sieve weights. Since q harmonic mass is bounded and sum_(e>L^B0) e^-2 small, the reciprocal term is O(x L^C/L^B0) and the rounding contribution is x^(B+o(1)). Choose B0 and the log precision in that order. This is the same squarefree remedy used in R108/R110. No arbitrary squarefree mask is asserted to preserve factorability automatically.

The model upper coefficient for a pin q of exponent t and total level exponent b(t) is 2/[t(b(t)-t)] integrated with the correction factor

    F(s)/(2exp(gamma)/s) <= 1 + (s-3)_+²/4,     s=(b(t)-t)/(1/8) .     (4)

Indeed the exact ratio is one for s<=3, and for 3<=s<=5 it is 1+integral_2^(s-1) log(v-1)dv/v by the linear-sieve differential equation. Use log(v-1)<=v-2, v>=2. All s here obey 1<s<3.568. In particular we DO NOT use F(s)=2exp(gamma)/s when s>3. In the simple classical scheme b(t)=B for t<=.2854 and b(t)=.4999 thereafter. Thus (4) gives

    A2/S <= 6.1497716889 + epsilon + o(1).                     (5)

Here and below epsilon denotes an arbitrarily small fixed bin and scalar-sieve approximation cost, chosen before x grows. The exact rational certificate in §5 evaluates both the base integral and the positive extra in (4). The simple BFI improvement in (3)--(5) is unconditional and separate from all modern Pascadi use.

## 3. Classical switched T via actual triples, first BV then Wu

Before the root prime test, the genuine ordered triple source is

    b(N)=1_[x/2+2,x](N) sum_(z<=q<=y<r<=s, all prime) 1_(N=q r s).

There is exactly one smaller prime q and r<=s are the other two. This is not a Cramer surrogate for its root primality. The ordinary PNT for the largest factor and prime reciprocal sum over the first two yield

    sum_N b(N) = (I+o(1)) x/(2L),
    I=integral_(1/8)^(1/3) log(2-3t) dt/[t(1-t)].           (6)

To verify this formula, write log q/L=t, log r/L=u, and the remaining height 1-t-u. Integrate u between 1/3 and (1-t)/2 in 1/[t u(1-t-u)]. The prime-count main over the last factor interval has size x/(2qr (1-t-u)L). Near order/slab boundaries one may first bound by ordinary prime-product boxes with small positive volume excess; all prime heights are bounded below by 1/8,
so Mertens and PNT are uniform on the resulting compact ranges. Repeated primes may be included for the upper at power-small cost. Our certificate obtains I<.3631968325+10^-10, smaller than Lewulis's rounded .364.

The true upper for T is obtained by sifting N-2 at level x^b_s with cutoff x^(b_s/2) (s=2); every original prime N-2 in the slab survives. Since w_p<=1, the upper sieve counts can omit that weight. The dimension-one product is the same V, because the unit-class density of this true bare source at odd l is 1/(l-1). The removal of nonunits in the principal factor costs power-small error: for each shared prime a>=z, sums over bare triples involving a cost O(x/a) up to log factors, and sum_{d|sieve support:a|d} |lambda(d)|/phi(d) <= L^C/a, hence total O(x L^C sum_{a>=z}a^-2). Thus the normalized upper for T is

                     2 I/b_s + epsilon + o(1).             (7)

Two classical choices of b_s are distinct. With ordinary product BV (Lewulis Lemma 3.5, or its genuine prime-product version proved in R110) one may use b_s=.4999, giving T/S<=1.4530779456+epsilon+o(1). This needs no beyond-half switched theorem.

For the stronger classical choice b_s=B=.5709, we use the product extension of BFI in J. Wu, *Sur la suite des nombres premiers jumeaux*, Acta Arith.55 (1990), 365--394, [p.370 Lemme 7](https://matwbn.icm.edu.pl/ksiazki/aa/aa55/aa5546.pdf#page=4), which is also the exact earlier result referenced by Lichtman v2 Proposition 5.5. Wu's lemma states a signed well-factorable fixed-residue error O_A(X/log^A X) at X^(4/7-epsilon) for a product of r true prime factors in independent intervals contained in [X^epsilon_i,2X^epsilon_i), epsilon_i>=eta, sum_i epsilon_i=1. Explicitly both the congruence count and the corresponding unit count are counts of those actual prime products, with no shifted-prime indicator inserted. This is an extension of BFI, not an application of BFI's prime-only statement to a different sequence.

For our ordered/slab-cut source, partition each actual factor interval into multiplicative bins with small fixed ratio 1+xi<2, and take the disjoint boxes meeting the literal defining domain of b(N). This is a positive superset of the actual triple domain. All boxes have three true prime intervals independent of one another. Put X' equal to the product of the three left endpoints, so X' is comparable to x and the three corresponding exponent parameters relative to X' sum to one exactly; each is >=a fixed positive eta. The desired modulus level x^B is below (X')^(4/7-epsilon) uniformly with fixed slack. Hence each box satisfies Wu's exact hypotheses. There are O_xi(L³) boxes. Sum the signed errors on those boxes at appropriately larger log precision. The model total of the added boxes differs from (6) by O(xi)x/L+o(x/L): the product slab changes by a factor at most (1+xi)^3, order ambiguity implies r,s in the same or neighboring thin bin, and the separate factor cutoffs can change only a thin strip. Compact positive-exponent PNT/Mertens, or directly the ordinary last-prime interval counts on this positive enlargement, gives this bound. No prime estimate on the signed product-order difference is needed; use the actual positive superset for the upper, and its *ordinary* bare total. Let xi be sufficiently small fixed to absorb the main-model tolerance. Take the standard nonnegative upper sieve with well-factorable remainder on all such boxes. The same elementary squarefree-support remedy as §2 applies if needed; the genuine prime triple representation multiplicity is bounded. This proves T/S<=1.2723658522+epsilon+o(1). Neither Pascadi nor a Dirichlet GRH input is required for this extension.

Combining with (3)--(5), on the unchanged W we obtain the classical BFI+Wu bounds

        C >= (.74428-o(1)-O(epsilon)) S,
        C-D >= (.10810-o(1)-O(epsilon)) S - H.              (8)

By choosing fixed accuracy small enough, e.g. the sufficient condition H<=.107 S along infinitely many dyads now implies a positive natural-scale twin lower on them. This is a genuinely positive allowance on the **real signed H**, not a conjectured model expectation. With BFI on the direct terms but BV only for the triple, the analogous paid-full-T allowance remains negative, about -.07261; that weaker classical case is recorded separately rather than called positive. Wu's genuine product extension is the ingredient that turns it positive.

## 4. Independent modern refinement of the two positive estimates

A further refinement is available from Pascadi [On the exponents of distribution of primes and smooth numbers, v2](https://arxiv.org/html/2505.00653v2), Propositions 4.4,5.2,5.5 and proof of Theorem 5.4. This section is not necessary for (8).

First, on T choose q itself as the true SW small prime row, with q∈[x^1/8,x^1/3] and q in a genuine interval. The other row is the actual r s product with y<r<=s. It is divisor-bounded and independent of q; q<=y<r automatically, and the whole product slab separation is the standard one of Proposition 4.5. The upper linear-sieve support at level x^(.5999) factorizes into the exact three capacities (5.3) by Proposition 5.2, for all the q dyads (including the upper endpoint using fixed slack). Apply Proposition 4.4 to each finite interval-vector convolution. This is exactly the ordinary full true triple product with fixed forbidden residue +2. It would be invalid if we inserted the unknown true root prime condition into the coefficients. Use the upper weight from Pascadi Definition 5.1 with arbitrarily small fixed model error, or the independently audited R116 high-slot construction with a small low divisor appended within the slack. Nonunit overlap errors and the PNT mass are exactly those of (6)--(7). Hence (7) at b_s=.5999 gives

         T/S <= 1.2108579180 + epsilon + o(1).             (9)

This alone with the simple BFI A1,A2 already yields a positive fully paid residual allowance >.1696 S.

Second improve the *positive* A2 upper, not a signed mu term. Let t=log q/L and use fixed fine actual q bins separately on the following four pieces of total level function b(t):

    B=.5709        (.125<=t<=.143),
    (1+t)/2-.0002 (.143<t<=.25),
    (2-3t)/2-.0002 (.25<t<=.2855),
    .4999          (.2855<t<=1/3).                           (10)

The first and last are already justified by §2. On the central two pieces append q as the largest prime of every residual upper-sieve divisor k (all residual primes <z). Give each bin residual level exponent min b(t)- upper t over that bin. The combined support lies in Dwell at the total level: q²<=x^b(t) with fixed margin (on the top endpoint .2855, b=.57155>2t=.571); after the first slot every residual prime-square prefix follows by multiplying the original Dwell constraint by q. The upper linear support D^+ is contained in Dwell. Moreover b(t) is below vartheta(t)=min((1+t)/2,(2-3t)/2) by .0002, so Proposition 5.5 gives the required three-factor splitting for **every** relevant prime Type II row. This does not require t<=1/4 because we are using only the single-largest-factor version of that proposition. The fine fixed bins and an appended small low divisor cost arbitrarily small exponent slack; the first factor receives that low divisor. For every finite high-bin vector choose its representative factorization and the resulting fixed partition of the prime slots. After factorial correction of repeated interval slots and power-small removal of repeated prime values, the coefficients are genuine bounded convolutions. Then the Heath--Brown decomposition and Type I remaining cases used in Theorem 5.4 apply exactly as in the independently audited R116 derivation: before expanding Lambda retain the original subpower roughness of each factor, and nonprime prime powers cost power-small total. All moduli still have the single residue -2. The factorization is independent of the actual interval prime values and works with the chosen low weights, not merely an unsupported assertion about Dwell.

For the finite-bin residual upper weight, split off very small primes via an independent nonnegative upper fundamental-lemma polynomial at reserved small fixed level, use the ordinary upper Buchstab tree on larger primes with odd stopping constraints tested at upper bin endpoints, and append the low divisor as above. All omitted odd branches are nonpositive, so this is a pointwise upper. At fixed small high cutoff there are a bounded number of slots and hyperplane boundaries have zero prime-reciprocal model volume; refining bins makes the model error as small as required. On exact low-surviving rows the full ordinary upper polynomial equals its high restriction, and on the other rows it is nonnegative. Thus its upper expectation bounds the high upper times the low survival probability. This pays the combined positive upper model without losing a log power, exactly as in R116. At every bin the tagged AP density is again 1/[phi(q)phi(k)], since q>=z and the residual support is below z. The true actual prime AP remainder is arbitrarily inverse-log by the genuine programmable decomposition. The contribution of all endpoint and bin approximations is arbitrarily small fixed in units S.

Integrate the same upper bound (4) with b(t) in (10), using the upper Riemann limit for all the bins. Importantly, at t near .143 the residual upper parameter exceeds 3, and the extra positive term in (4) is still paid. The rational certificate gives

          A2/S <= 5.9054581361 + epsilon + o(1).             (11)

Combining (3),(9),(11) we now have, on precisely the fixed W in §1,

          C >= (.89719-o(1)-O(epsilon)) S,
          C-D >= (.29176-o(1)-O(epsilon)) S-H.              (12)

For example a new *actual* estimate H<=.290 S infinitely often would prove true twin-prime infinitude with positive natural-scale mass, but NO such estimate is proved here. Compared to (2), one need no longer prove a substantial negative bias of H to obtain the desired sign; a sufficiently small positive upper is adequate. T has been charged at FULL weight in (12), including its +T/2 in D. It has not been removed merely because the formal T sector has zero W.

## 5. Rational certificate and hierarchy of claims

Companion `verify-signed-chen-positive-threshold.py` uses fractions and outward rounding only for its bounds. For log(v)>=0 it uses u=(v-1)/(v+1), 40 positive odd terms and the geometric upper remainder 2u^(81)/(81(1-u²)). The base A2 integrals are log endpoint differences for 1/[t(a-bt)]. The positive F-correction for s>3 is integrated by 4096 upper left rectangles on each nonempty correction interval, with outward rational arithmetic; there s decreases and t(a-bt) increases, so the correction integrand is decreasing. The I integral uses 4096 upper left rectangles, justified because log(2-3t)>=0 decreases and t(1-t) increases on [1/8,1/3]. All level numbers and endpoints are fixed rationals. The certificate yields:

| analytic inputs | A1 lower | A2 upper | T upper | C lower | A1-A2/2-T lower |
|---|---:|---:|---:|---:|---:|
| BFI-prime + ordinary BV product | 4.4553546131 | 6.1497716889 | 1.4530779456 | .65392979585 | -.07260917695 |
| BFI-prime + classical Wu product | 4.4553546131 | 6.1497716889 | 1.2723658522 | .74428584255 | .10810291645 |
| BFI-prime + modern Pascadi product | 4.4553546131 | 6.1497716889 | 1.2108579180 | .77503980965 | .16961085065 |
| full Pascadi special pin and product | 4.4553546131 | 5.9054581361 | 1.2108579180 | .89719658605 | .29176762705 |

These are coefficient limits with arbitrarily small fixed approximation tolerance, not uniform finite-x inequalities with no error. Use strictly smaller thresholds as in (8),(12). The first two rows require no modern Pascadi estimate. All true sums H,C,D continue to have the same actual root, cutoff, squarefree restriction, weight, sorted triple and signs. The numerical improvement has paid a genuine part of the same pure-sieve residual ledger; it is not a new parity theorem, a prime lower bound, or a claim that the upper on H is available. No new Lean validation of analytic inputs is asserted.
